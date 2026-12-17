import {
  VerifikSnowfallComponent
} from "./chunk-XL2GFR7P.js";
import {
  shouldDeferCompanyVerificationDeepLink
} from "./chunk-HPJISMXF.js";
import {
  COUNTRY_CENTROIDS,
  ChartComponent,
  NgApexchartsModule,
  anglesForLocation,
  countryName
} from "./chunk-VRQYS7HQ.js";
import {
  UsageApiService
} from "./chunk-UHF6QQQU.js";
import "./chunk-UCDOSNT2.js";
import {
  AppNotificationsService,
  openNotificationCta,
  shouldShowNotificationCta
} from "./chunk-4JJN3IVI.js";
import {
  QuickChatService
} from "./chunk-V37WPL2Y.js";
import {
  OnboardingService
} from "./chunk-7C6ZEA2B.js";
import {
  SeasonalThemeService
} from "./chunk-WFJ5BSWS.js";
import {
  getVerifikDocsUrls
} from "./chunk-DCUT7NRX.js";
import {
  FuseConfigService
} from "./chunk-AUXCCXGL.js";
import "./chunk-7PU5MXA7.js";
import {
  MatCheckbox,
  MatCheckboxModule
} from "./chunk-WHLWPUT4.js";
import "./chunk-KEYNDOVH.js";
import {
  AuthModalComponent
} from "./chunk-KYSZ2X3I.js";
import "./chunk-CZGV5BIJ.js";
import "./chunk-BMRKNOZU.js";
import "./chunk-EWT2CZE3.js";
import "./chunk-H7FI7BE5.js";
import "./chunk-X3UUREAC.js";
import "./chunk-NOINB7C5.js";
import "./chunk-CF4IDGAL.js";
import "./chunk-HJZ4SAGZ.js";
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
} from "./chunk-HPXEVPSN.js";
import "./chunk-CIQS5UYJ.js";
import "./chunk-HBAA5N5A.js";
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoPipe,
  TranslocoService,
  takeUntilDestroyed,
  toSignal
} from "./chunk-6OLU52GS.js";
import "./chunk-PGNMFAPX.js";
import {
  UserService
} from "./chunk-26JZGUXI.js";
import {
  AuthUtils,
  SessionService
} from "./chunk-P3KVGDMC.js";
import "./chunk-PIXJR42P.js";
import "./chunk-67MX4CI5.js";
import "./chunk-M3252ONK.js";
import {
  ActivatedRoute,
  Router,
  RouterLink
} from "./chunk-7WWERYGF.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef
} from "./chunk-72TCHCHO.js";
import "./chunk-WFFCZIAA.js";
import {
  MatAnchor,
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-DECLK5W6.js";
import "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
import {
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  DOCUMENT,
  DatePipe,
  DecimalPipe,
  DestroyRef,
  HttpClient,
  Inject,
  Injectable,
  NgClass,
  NgIf,
  ViewEncapsulation,
  afterNextRender,
  catchError,
  computed,
  effect,
  finalize,
  forkJoin,
  inject,
  input,
  map,
  of,
  output,
  setClassMetadata,
  signal,
  switchMap,
  tap,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵcomponentInstance,
  ɵɵconditional,
  ɵɵdeclareLet,
  ɵɵdefer,
  ɵɵdeferOnViewport,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction4,
  ɵɵqueryAdvance,
  ɵɵreadContextLet,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeStyle,
  ɵɵsanitizeUrl,
  ɵɵstoreLet,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuerySignal
} from "./chunk-H6CGBOPK.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/home/bring-back-offer-modal/bring-back-offer-modal.component.ts
var _c0 = (a0) => ({ multiplier: a0 });
var _c1 = (a0) => ({ expiresAt: a0 });
var _c2 = (a0, a1) => ({ multiplier: a0, exampleReceived: a1 });
function BringBackOfferModalComponent_p_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "addCredits.promo.bringBack.bodyTriple", \u0275\u0275pureFunction1(4, _c0, ctx_r1.offer.multiplier)), " ");
  }
}
function BringBackOfferModalComponent_ng_template_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "addCredits.promo.bringBack.body", \u0275\u0275pureFunction2(4, _c2, ctx_r1.offer.multiplier, ctx_r1.exampleReceived)), " ");
  }
}
var BringBackOfferModalComponent = class _BringBackOfferModalComponent {
  constructor() {
    this._dialogRef = inject(MatDialogRef);
    this._data = inject(MAT_DIALOG_DATA);
    this.offer = this._data.offer;
    this.exampleReceived = 50 * (this.offer.multiplier || 2);
  }
  close(reason) {
    this._dialogRef.close(reason);
  }
  static {
    this.\u0275fac = function BringBackOfferModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BringBackOfferModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BringBackOfferModalComponent, selectors: [["home-bring-back-offer-modal"]], decls: 41, vars: 32, consts: [["doubleBody", ""], [1, "flex", "max-w-lg", "flex-col", "bg-white", "dark:bg-zinc-900"], [1, "flex", "items-start", "justify-between", "gap-4", "border-b", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "px-6", "pb-4", "pt-6", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900"], [1, "flex", "min-w-0", "items-start", "gap-3"], [1, "flex", "h-11", "w-11", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-indigo-200/80", "bg-indigo-100/80", "text-indigo-700", "dark:border-indigo-800/70", "dark:bg-indigo-950/80", "dark:text-indigo-300"], [1, "!h-5", "!w-5", "!text-[20px]"], [1, "min-w-0", "space-y-1"], [1, "inline-flex", "rounded-full", "border", "border-indigo-200/90", "bg-white/85", "px-2.5", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-[0.16em]", "text-indigo-800", "dark:border-indigo-800/70", "dark:bg-indigo-950/70", "dark:text-indigo-200"], [1, "text-lg", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white"], ["mat-icon-button", "", "type", "button", 1, "!-mr-2", "shrink-0", "!text-zinc-400", "hover:!text-zinc-700", "dark:hover:!text-zinc-200", 3, "click"], [1, "space-y-4", "px-6", "py-5", "text-sm", "leading-relaxed", "text-zinc-600", "dark:text-zinc-300"], [4, "ngIf", "ngIfElse"], [1, "text-xs", "font-semibold", "tabular-nums", "text-indigo-700", "dark:text-indigo-300", "sm:text-sm"], [1, "flex", "flex-col", "gap-2", "border-t", "border-zinc-200/85", "px-6", "py-4", "dark:border-zinc-800", "sm:flex-row", "sm:flex-wrap", "sm:justify-end"], ["type", "button", 1, "order-3", "sm:order-1", "inline-flex", "min-h-[38px]", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3.5", "py-2", "text-xs", "font-semibold", "text-zinc-600", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-300", "dark:hover:bg-zinc-800", 3, "click"], ["type", "button", 1, "order-2", "inline-flex", "min-h-[38px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3.5", "py-2", "text-xs", "font-semibold", "text-zinc-700", "shadow-xs", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]"], ["type", "button", 1, "order-1", "sm:order-3", "inline-flex", "min-h-[38px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"]], template: function BringBackOfferModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div", 3)(3, "div", 4)(4, "mat-icon", 5);
        \u0275\u0275text(5, "local_offer");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 6)(7, "p", 7);
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "h2", 8);
        \u0275\u0275text(11);
        \u0275\u0275pipe(12, "transloco");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(13, "button", 9);
        \u0275\u0275pipe(14, "transloco");
        \u0275\u0275listener("click", function BringBackOfferModalComponent_Template_button_click_13_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.close("maybe_later"));
        });
        \u0275\u0275elementStart(15, "mat-icon");
        \u0275\u0275text(16, "close");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(17, "div", 10);
        \u0275\u0275template(18, BringBackOfferModalComponent_p_18_Template, 3, 6, "p", 11)(19, BringBackOfferModalComponent_ng_template_19_Template, 3, 7, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementStart(21, "p", 12);
        \u0275\u0275text(22);
        \u0275\u0275pipe(23, "date");
        \u0275\u0275pipe(24, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(25, "div", 13)(26, "button", 14);
        \u0275\u0275listener("click", function BringBackOfferModalComponent_Template_button_click_26_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.close("maybe_later"));
        });
        \u0275\u0275text(27);
        \u0275\u0275pipe(28, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "button", 15);
        \u0275\u0275listener("click", function BringBackOfferModalComponent_Template_button_click_29_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.close("view_plans"));
        });
        \u0275\u0275elementStart(30, "mat-icon", 16);
        \u0275\u0275text(31, "credit_card");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(32, "span");
        \u0275\u0275text(33);
        \u0275\u0275pipe(34, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(35, "button", 17);
        \u0275\u0275listener("click", function BringBackOfferModalComponent_Template_button_click_35_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.close("accepted"));
        });
        \u0275\u0275elementStart(36, "mat-icon", 18);
        \u0275\u0275text(37, "payments");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(38, "span");
        \u0275\u0275text(39);
        \u0275\u0275pipe(40, "transloco");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        const doubleBody_r3 = \u0275\u0275reference(20);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 9, "addCredits.promo.bringBack.badge"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(12, 11, "addCredits.promo.bringBack.title", \u0275\u0275pureFunction1(28, _c0, ctx.offer.multiplier)), " ");
        \u0275\u0275advance(2);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(14, 14, "home.bringBackModal.maybeLater"));
        \u0275\u0275advance(5);
        \u0275\u0275property("ngIf", ctx.offer.tier === "triple")("ngIfElse", doubleBody_r3);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(24, 19, "addCredits.promo.bringBack.deadline", \u0275\u0275pureFunction1(30, _c1, \u0275\u0275pipeBind2(23, 16, ctx.offer.expiresAt, "medium") || "")), " ");
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(28, 22, "home.bringBackModal.maybeLater"), " ");
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(34, 24, "home.bringBackModal.viewPlans"));
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(40, 26, "home.bringBackModal.okLetsDoIt"));
      }
    }, dependencies: [CommonModule, NgIf, DatePipe, MatDialogModule, MatButtonModule, MatIconButton, MatIconModule, MatIcon, TranslocoModule, TranslocoPipe], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=bring-back-offer-modal.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BringBackOfferModalComponent, [{
    type: Component,
    args: [{ selector: "home-bring-back-offer-modal", standalone: true, imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule, TranslocoModule], template: `
		<div class="flex max-w-lg flex-col bg-white dark:bg-zinc-900">
			<div
				class="flex items-start justify-between gap-4 border-b border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-6 pb-4 pt-6 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900"
			>
				<div class="flex min-w-0 items-start gap-3">
					<div
						class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-200/80 bg-indigo-100/80 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/80 dark:text-indigo-300"
					>
						<mat-icon class="!h-5 !w-5 !text-[20px]">local_offer</mat-icon>
					</div>
					<div class="min-w-0 space-y-1">
						<p
							class="inline-flex rounded-full border border-indigo-200/90 bg-white/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-indigo-800 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-200"
						>
							{{ 'addCredits.promo.bringBack.badge' | transloco }}
						</p>
						<h2 class="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">
							{{
								'addCredits.promo.bringBack.title'
									| transloco: { multiplier: offer.multiplier }
							}}
						</h2>
					</div>
				</div>
				<button
					mat-icon-button
					type="button"
					(click)="close('maybe_later')"
					class="!-mr-2 shrink-0 !text-zinc-400 hover:!text-zinc-700 dark:hover:!text-zinc-200"
					[attr.aria-label]="'home.bringBackModal.maybeLater' | transloco"
				>
					<mat-icon>close</mat-icon>
				</button>
			</div>

			<div class="space-y-4 px-6 py-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
				<p *ngIf="offer.tier === 'triple'; else doubleBody">
					{{
						'addCredits.promo.bringBack.bodyTriple'
							| transloco: { multiplier: offer.multiplier }
					}}
				</p>
				<ng-template #doubleBody>
					<p>
						{{
							'addCredits.promo.bringBack.body'
								| transloco
									: {
											multiplier: offer.multiplier,
											exampleReceived: exampleReceived,
									  }
						}}
					</p>
				</ng-template>
				<p class="text-xs font-semibold tabular-nums text-indigo-700 dark:text-indigo-300 sm:text-sm">
					{{
						'addCredits.promo.bringBack.deadline'
							| transloco: { expiresAt: (offer.expiresAt | date: 'medium') || '' }
					}}
				</p>
			</div>

			<div
				class="flex flex-col gap-2 border-t border-zinc-200/85 px-6 py-4 dark:border-zinc-800 sm:flex-row sm:flex-wrap sm:justify-end"
			>
				<button
					type="button"
					class="order-3 sm:order-1 inline-flex min-h-[38px] items-center justify-center rounded-xl border border-zinc-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
					(click)="close('maybe_later')"
				>
					{{ 'home.bringBackModal.maybeLater' | transloco }}
				</button>
				<button
					type="button"
					class="order-2 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
					(click)="close('view_plans')"
				>
					<mat-icon class="!h-4 !w-4 !text-[16px]">credit_card</mat-icon>
					<span>{{ 'home.bringBackModal.viewPlans' | transloco }}</span>
				</button>
				<button
					type="button"
					class="order-1 sm:order-3 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
					(click)="close('accepted')"
				>
					<mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">payments</mat-icon>
					<span>{{ 'home.bringBackModal.okLetsDoIt' | transloco }}</span>
				</button>
			</div>
		</div>
	`, styles: ["/* angular:styles/component:scss;b616e13b2656ec99dc516df519609620e8bb87e202697bc6ec9c90b4c20dc80a;/private/tmp/verifik-sync-dev/frontend/src/app/modules/home/bring-back-offer-modal/bring-back-offer-modal.component.ts */\n:host {\n  display: block;\n}\n/*# sourceMappingURL=bring-back-offer-modal.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BringBackOfferModalComponent, { className: "BringBackOfferModalComponent", filePath: "src/app/modules/home/bring-back-offer-modal/bring-back-offer-modal.component.ts", lineNumber: 118 });
})();

// src/app/modules/home/bring-back-offer-modal/bring-back-offer-storage.ts
var normalizeBringBackExpiresAt = (expiresAt) => {
  const date = expiresAt instanceof Date ? expiresAt : new Date(expiresAt);
  if (!Number.isFinite(date.getTime())) {
    return String(expiresAt);
  }
  return date.toISOString();
};
var bringBackModalDismissKey = (clientId, expiresAt) => {
  return `bringBackOfferDismissed:${clientId}:${normalizeBringBackExpiresAt(expiresAt)}`;
};
var isBringBackModalDismissed = (clientId, expiresAt) => {
  if (!clientId || !expiresAt || typeof localStorage === "undefined") {
    return false;
  }
  return Boolean(localStorage.getItem(bringBackModalDismissKey(clientId, expiresAt)));
};
var dismissBringBackModal = (clientId, expiresAt, reason) => {
  if (!clientId || !expiresAt || typeof localStorage === "undefined") {
    return;
  }
  localStorage.setItem(bringBackModalDismissKey(clientId, expiresAt), reason);
};

// src/app/modules/home/get-started/get-started.component.ts
var HomeGetStartedComponent = class _HomeGetStartedComponent {
  constructor() {
    this._transloco = inject(TranslocoService);
  }
  get docsHome() {
    return getVerifikDocsUrls(this._transloco.getActiveLang()).docsHome;
  }
  static {
    this.\u0275fac = function HomeGetStartedComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _HomeGetStartedComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomeGetStartedComponent, selectors: [["app-home-get-started"]], decls: 98, vars: 74, consts: [["aria-labelledby", "get-started-heading", 1, "get-started"], [1, "get-started__header"], ["id", "get-started-heading", 1, "get-started__title"], ["target", "_blank", "rel", "noopener noreferrer", 1, "get-started__docs", 3, "href"], [1, "get-started__docs-icon"], [1, "get-started__grid"], [1, "get-started-card"], [1, "get-started-card__badges"], [1, "get-started-card__badge"], [1, "get-started-card__title"], [1, "get-started-card__body"], [1, "get-started-card__list"], ["mat-flat-button", "", "routerLink", "/smart-enroll/projects", 1, "get-started-card__cta"], ["mat-flat-button", "", "routerLink", "/smart-access/projects", 1, "get-started-card__cta"], [1, "get-started-card__links"], ["routerLink", "/settings/api-key"], [1, "get-started-card__inline-links"], ["routerLink", "/postman"], ["target", "_blank", "rel", "noopener noreferrer", 3, "href"], ["routerLink", "/smart-monitor/webhooks"]], template: function HomeGetStartedComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "header", 1)(2, "h2", 2);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "a", 3)(6, "mat-icon", 4);
        \u0275\u0275text(7, "menu_book");
        \u0275\u0275elementEnd();
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "div", 5)(11, "article", 6)(12, "div", 7)(13, "span", 8);
        \u0275\u0275text(14);
        \u0275\u0275pipe(15, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "span", 8);
        \u0275\u0275text(17);
        \u0275\u0275pipe(18, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(19, "h3", 9);
        \u0275\u0275text(20);
        \u0275\u0275pipe(21, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "p", 10);
        \u0275\u0275text(23);
        \u0275\u0275pipe(24, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "ul", 11)(26, "li");
        \u0275\u0275text(27);
        \u0275\u0275pipe(28, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "li");
        \u0275\u0275text(30);
        \u0275\u0275pipe(31, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(32, "a", 12);
        \u0275\u0275text(33);
        \u0275\u0275pipe(34, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(35, "article", 6)(36, "div", 7)(37, "span", 8);
        \u0275\u0275text(38);
        \u0275\u0275pipe(39, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(40, "h3", 9);
        \u0275\u0275text(41);
        \u0275\u0275pipe(42, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(43, "p", 10);
        \u0275\u0275text(44);
        \u0275\u0275pipe(45, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(46, "a", 13);
        \u0275\u0275text(47);
        \u0275\u0275pipe(48, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(49, "article", 6)(50, "div", 7)(51, "span", 8);
        \u0275\u0275text(52);
        \u0275\u0275pipe(53, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(54, "h3", 9);
        \u0275\u0275text(55);
        \u0275\u0275pipe(56, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(57, "p", 10);
        \u0275\u0275text(58);
        \u0275\u0275pipe(59, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(60, "a", 12);
        \u0275\u0275text(61);
        \u0275\u0275pipe(62, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(63, "article", 6)(64, "div", 7)(65, "span", 8);
        \u0275\u0275text(66);
        \u0275\u0275pipe(67, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(68, "h3", 9);
        \u0275\u0275text(69);
        \u0275\u0275pipe(70, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(71, "ul", 14)(72, "li")(73, "mat-icon");
        \u0275\u0275text(74, "vpn_key");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(75, "a", 15);
        \u0275\u0275text(76);
        \u0275\u0275pipe(77, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(78, "li")(79, "mat-icon");
        \u0275\u0275text(80, "terminal");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(81, "div")(82, "p");
        \u0275\u0275text(83);
        \u0275\u0275pipe(84, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(85, "div", 16)(86, "a", 17);
        \u0275\u0275text(87);
        \u0275\u0275pipe(88, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(89, "a", 18);
        \u0275\u0275text(90);
        \u0275\u0275pipe(91, "transloco");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(92, "li")(93, "mat-icon");
        \u0275\u0275text(94, "link");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(95, "a", 19);
        \u0275\u0275text(96);
        \u0275\u0275pipe(97, "transloco");
        \u0275\u0275elementEnd()()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 26, "home.getStarted.title"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("href", ctx.docsHome, \u0275\u0275sanitizeUrl);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 28, "home.getStarted.docsLink"), " ");
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 30, "home.getStarted.smartEnroll.badgeStart"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 32, "home.getStarted.smartEnroll.badgeNoCode"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 34, "home.getStarted.smartEnroll.title"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(24, 36, "home.getStarted.smartEnroll.body"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(28, 38, "home.getStarted.smartEnroll.bulletId"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(31, 40, "home.getStarted.smartEnroll.bulletLiveness"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(34, 42, "home.getStarted.smartEnroll.cta"), " ");
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(39, 44, "home.getStarted.smartAccess.badgeNoCode"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(42, 46, "home.getStarted.smartAccess.title"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(45, 48, "home.getStarted.smartAccess.body"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(48, 50, "home.getStarted.smartAccess.cta"), " ");
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(53, 52, "home.getStarted.humanAuthn.badgeNoCode"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(56, 54, "home.getStarted.humanAuthn.title"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(59, 56, "home.getStarted.humanAuthn.body"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(62, 58, "home.getStarted.humanAuthn.cta"), " ");
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(67, 60, "home.getStarted.smartCheck.badge"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(70, 62, "home.getStarted.smartCheck.title"), " ");
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(77, 64, "home.getStarted.smartCheck.token"), " ");
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(84, 66, "home.getStarted.smartCheck.explore"));
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(88, 68, "home.getStarted.smartCheck.postman"));
        \u0275\u0275advance(2);
        \u0275\u0275property("href", ctx.docsHome, \u0275\u0275sanitizeUrl);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(91, 70, "home.getStarted.smartCheck.docs"));
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(97, 72, "home.getStarted.smartCheck.webhooks"), " ");
      }
    }, dependencies: [CommonModule, MatButtonModule, MatAnchor, MatIconModule, MatIcon, RouterLink, TranslocoModule, TranslocoPipe], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.get-started[_ngcontent-%COMP%] {\n  margin-bottom: 2rem;\n}\n.get-started__header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 0.75rem 1.25rem;\n  margin-bottom: 1rem;\n}\n.get-started__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.125rem;\n  font-weight: 600;\n  letter-spacing: -0.015em;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .get-started__title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .get-started__title[_ngcontent-%COMP%] {\n  color: #ffffff;\n}\n.get-started__docs[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  color: #2563eb;\n  text-decoration: none;\n}\n.get-started__docs[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.dark[_nghost-%COMP%]   .get-started__docs[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .get-started__docs[_ngcontent-%COMP%] {\n  color: #60a5fa;\n}\n.get-started__docs-icon[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  font-size: 16px;\n}\n.get-started__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 0.875rem;\n}\n@media (min-width: 768px) {\n  .get-started__grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (min-width: 1100px) {\n  .get-started__grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(4, minmax(0, 1fr));\n  }\n}\n.get-started-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-height: 100%;\n  border-radius: 16px;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n  padding: 1.25rem 1.25rem 1.35rem;\n  transition: border-color 150ms ease, box-shadow 150ms ease;\n}\n.get-started-card[_ngcontent-%COMP%]:hover {\n  border-color: #d4d4d8;\n  box-shadow: 0 4px 12px rgba(9, 9, 11, 0.05);\n}\n.dark[_nghost-%COMP%]   .get-started-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .get-started-card[_ngcontent-%COMP%] {\n  background: rgba(24, 24, 27, 0.9);\n  border-color: #27272a;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.dark[_nghost-%COMP%]   .get-started-card[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .get-started-card[_ngcontent-%COMP%]:hover {\n  border-color: #3f3f46;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.32);\n}\n.get-started-card__badges[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.4rem;\n  margin-bottom: 0.85rem;\n}\n.get-started-card__badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  padding: 0.2rem 0.6rem;\n  border-radius: 999px;\n  border: 1px solid rgba(228, 228, 231, 0.9);\n  background: #fafafa;\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n  color: #52525b;\n}\n.dark[_nghost-%COMP%]   .get-started-card__badge[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .get-started-card__badge[_ngcontent-%COMP%] {\n  background: #27272a;\n  border-color: #3f3f46;\n  color: #d4d4d8;\n}\n.get-started-card__title[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem;\n  font-size: 1.0625rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  line-height: 1.3;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .get-started-card__title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .get-started-card__title[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.get-started-card__body[_ngcontent-%COMP%] {\n  margin: 0 0 0.85rem;\n  font-size: 0.8125rem;\n  line-height: 1.55;\n  color: #52525b;\n}\n.dark[_nghost-%COMP%]   .get-started-card__body[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .get-started-card__body[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.get-started-card__list[_ngcontent-%COMP%] {\n  margin: 0 0 1.25rem;\n  padding-left: 1.15rem;\n  font-size: 0.8125rem;\n  line-height: 1.55;\n  color: #3f3f46;\n}\n.dark[_nghost-%COMP%]   .get-started-card__list[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .get-started-card__list[_ngcontent-%COMP%] {\n  color: #d4d4d8;\n}\n.get-started-card__cta[_ngcontent-%COMP%] {\n  margin-top: auto;\n  align-self: flex-start;\n  border-radius: 0.75rem !important;\n  background: #18181b !important;\n  color: #ffffff !important;\n  font-size: 0.8125rem !important;\n  font-weight: 600 !important;\n  height: 2.375rem !important;\n  padding: 0 1.05rem !important;\n}\n.get-started-card__cta[_ngcontent-%COMP%]:hover {\n  background: #27272a !important;\n}\n.dark[_nghost-%COMP%]   .get-started-card__cta[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .get-started-card__cta[_ngcontent-%COMP%] {\n  background: #f4f4f5 !important;\n  color: #18181b !important;\n}\n.dark[_nghost-%COMP%]   .get-started-card__cta[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .get-started-card__cta[_ngcontent-%COMP%]:hover {\n  background: #ffffff !important;\n}\n.get-started-card__links[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.get-started-card__links[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.65rem;\n}\n.get-started-card__links[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  margin-top: 0.1rem;\n  width: 18px;\n  height: 18px;\n  font-size: 18px;\n  color: #52525b;\n}\n.dark[_nghost-%COMP%]   .get-started-card__links[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .get-started-card__links[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.get-started-card__links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  font-size: 0.8125rem;\n  font-weight: 600;\n  line-height: 1.45;\n  color: #2563eb;\n  text-decoration: none;\n}\n.get-started-card__links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.dark[_nghost-%COMP%]   .get-started-card__links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .get-started-card__links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #60a5fa;\n}\n.get-started-card__links[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 0.25rem;\n  font-size: 0.8125rem;\n  line-height: 1.45;\n  color: #3f3f46;\n}\n.dark[_nghost-%COMP%]   .get-started-card__links[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .get-started-card__links[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #d4d4d8;\n}\n.get-started-card__inline-links[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n}\n/*# sourceMappingURL=get-started.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomeGetStartedComponent, [{
    type: Component,
    args: [{ selector: "app-home-get-started", standalone: true, imports: [CommonModule, MatButtonModule, MatIconModule, RouterLink, TranslocoModule], template: `<section class="get-started" aria-labelledby="get-started-heading">
    <header class="get-started__header">
        <h2 id="get-started-heading" class="get-started__title">
            {{ 'home.getStarted.title' | transloco }}
        </h2>
        <a
            class="get-started__docs"
            [href]="docsHome"
            target="_blank"
            rel="noopener noreferrer"
        >
            <mat-icon class="get-started__docs-icon">menu_book</mat-icon>
            {{ 'home.getStarted.docsLink' | transloco }}
        </a>
    </header>

    <div class="get-started__grid">
        <article class="get-started-card">
            <div class="get-started-card__badges">
                <span class="get-started-card__badge">{{
                    'home.getStarted.smartEnroll.badgeStart' | transloco
                }}</span>
                <span class="get-started-card__badge">{{
                    'home.getStarted.smartEnroll.badgeNoCode' | transloco
                }}</span>
            </div>
            <h3 class="get-started-card__title">
                {{ 'home.getStarted.smartEnroll.title' | transloco }}
            </h3>
            <p class="get-started-card__body">
                {{ 'home.getStarted.smartEnroll.body' | transloco }}
            </p>
            <ul class="get-started-card__list">
                <li>{{ 'home.getStarted.smartEnroll.bulletId' | transloco }}</li>
                <li>{{ 'home.getStarted.smartEnroll.bulletLiveness' | transloco }}</li>
            </ul>
            <a mat-flat-button routerLink="/smart-enroll/projects" class="get-started-card__cta">
                {{ 'home.getStarted.smartEnroll.cta' | transloco }}
            </a>
        </article>

        <article class="get-started-card">
            <div class="get-started-card__badges">
                <span class="get-started-card__badge">{{
                    'home.getStarted.smartAccess.badgeNoCode' | transloco
                }}</span>
            </div>
            <h3 class="get-started-card__title">
                {{ 'home.getStarted.smartAccess.title' | transloco }}
            </h3>
            <p class="get-started-card__body">
                {{ 'home.getStarted.smartAccess.body' | transloco }}
            </p>
            <a mat-flat-button routerLink="/smart-access/projects" class="get-started-card__cta">
                {{ 'home.getStarted.smartAccess.cta' | transloco }}
            </a>
        </article>

        <article class="get-started-card">
            <div class="get-started-card__badges">
                <span class="get-started-card__badge">{{
                    'home.getStarted.humanAuthn.badgeNoCode' | transloco
                }}</span>
            </div>
            <h3 class="get-started-card__title">
                {{ 'home.getStarted.humanAuthn.title' | transloco }}
            </h3>
            <p class="get-started-card__body">
                {{ 'home.getStarted.humanAuthn.body' | transloco }}
            </p>
            <a mat-flat-button routerLink="/smart-enroll/projects" class="get-started-card__cta">
                {{ 'home.getStarted.humanAuthn.cta' | transloco }}
            </a>
        </article>

        <article class="get-started-card">
            <div class="get-started-card__badges">
                <span class="get-started-card__badge">{{
                    'home.getStarted.smartCheck.badge' | transloco
                }}</span>
            </div>
            <h3 class="get-started-card__title">
                {{ 'home.getStarted.smartCheck.title' | transloco }}
            </h3>
            <ul class="get-started-card__links">
                <li>
                    <mat-icon>vpn_key</mat-icon>
                    <a routerLink="/settings/api-key">
                        {{ 'home.getStarted.smartCheck.token' | transloco }}
                    </a>
                </li>
                <li>
                    <mat-icon>terminal</mat-icon>
                    <div>
                        <p>{{ 'home.getStarted.smartCheck.explore' | transloco }}</p>
                        <div class="get-started-card__inline-links">
                            <a routerLink="/postman">{{
                                'home.getStarted.smartCheck.postman' | transloco
                            }}</a>
                            <a [href]="docsHome" target="_blank" rel="noopener noreferrer">{{
                                'home.getStarted.smartCheck.docs' | transloco
                            }}</a>
                        </div>
                    </div>
                </li>
                <li>
                    <mat-icon>link</mat-icon>
                    <a routerLink="/smart-monitor/webhooks">
                        {{ 'home.getStarted.smartCheck.webhooks' | transloco }}
                    </a>
                </li>
            </ul>
        </article>
    </div>
</section>
`, styles: ["/* src/app/modules/home/get-started/get-started.component.scss */\n:host {\n  display: block;\n}\n.get-started {\n  margin-bottom: 2rem;\n}\n.get-started__header {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 0.75rem 1.25rem;\n  margin-bottom: 1rem;\n}\n.get-started__title {\n  margin: 0;\n  font-size: 1.125rem;\n  font-weight: 600;\n  letter-spacing: -0.015em;\n  color: #18181b;\n}\n:host-context(.dark) .get-started__title {\n  color: #ffffff;\n}\n.get-started__docs {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  color: #2563eb;\n  text-decoration: none;\n}\n.get-started__docs:hover {\n  text-decoration: underline;\n}\n:host-context(.dark) .get-started__docs {\n  color: #60a5fa;\n}\n.get-started__docs-icon {\n  width: 16px;\n  height: 16px;\n  font-size: 16px;\n}\n.get-started__grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 0.875rem;\n}\n@media (min-width: 768px) {\n  .get-started__grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (min-width: 1100px) {\n  .get-started__grid {\n    grid-template-columns: repeat(4, minmax(0, 1fr));\n  }\n}\n.get-started-card {\n  display: flex;\n  flex-direction: column;\n  min-height: 100%;\n  border-radius: 16px;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n  padding: 1.25rem 1.25rem 1.35rem;\n  transition: border-color 150ms ease, box-shadow 150ms ease;\n}\n.get-started-card:hover {\n  border-color: #d4d4d8;\n  box-shadow: 0 4px 12px rgba(9, 9, 11, 0.05);\n}\n:host-context(.dark) .get-started-card {\n  background: rgba(24, 24, 27, 0.9);\n  border-color: #27272a;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n:host-context(.dark) .get-started-card:hover {\n  border-color: #3f3f46;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.32);\n}\n.get-started-card__badges {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.4rem;\n  margin-bottom: 0.85rem;\n}\n.get-started-card__badge {\n  display: inline-flex;\n  padding: 0.2rem 0.6rem;\n  border-radius: 999px;\n  border: 1px solid rgba(228, 228, 231, 0.9);\n  background: #fafafa;\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n  color: #52525b;\n}\n:host-context(.dark) .get-started-card__badge {\n  background: #27272a;\n  border-color: #3f3f46;\n  color: #d4d4d8;\n}\n.get-started-card__title {\n  margin: 0 0 0.5rem;\n  font-size: 1.0625rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  line-height: 1.3;\n  color: #18181b;\n}\n:host-context(.dark) .get-started-card__title {\n  color: #fafafa;\n}\n.get-started-card__body {\n  margin: 0 0 0.85rem;\n  font-size: 0.8125rem;\n  line-height: 1.55;\n  color: #52525b;\n}\n:host-context(.dark) .get-started-card__body {\n  color: #a1a1aa;\n}\n.get-started-card__list {\n  margin: 0 0 1.25rem;\n  padding-left: 1.15rem;\n  font-size: 0.8125rem;\n  line-height: 1.55;\n  color: #3f3f46;\n}\n:host-context(.dark) .get-started-card__list {\n  color: #d4d4d8;\n}\n.get-started-card__cta {\n  margin-top: auto;\n  align-self: flex-start;\n  border-radius: 0.75rem !important;\n  background: #18181b !important;\n  color: #ffffff !important;\n  font-size: 0.8125rem !important;\n  font-weight: 600 !important;\n  height: 2.375rem !important;\n  padding: 0 1.05rem !important;\n}\n.get-started-card__cta:hover {\n  background: #27272a !important;\n}\n:host-context(.dark) .get-started-card__cta {\n  background: #f4f4f5 !important;\n  color: #18181b !important;\n}\n:host-context(.dark) .get-started-card__cta:hover {\n  background: #ffffff !important;\n}\n.get-started-card__links {\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.get-started-card__links li {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.65rem;\n}\n.get-started-card__links mat-icon {\n  flex-shrink: 0;\n  margin-top: 0.1rem;\n  width: 18px;\n  height: 18px;\n  font-size: 18px;\n  color: #52525b;\n}\n:host-context(.dark) .get-started-card__links mat-icon {\n  color: #a1a1aa;\n}\n.get-started-card__links a {\n  font-size: 0.8125rem;\n  font-weight: 600;\n  line-height: 1.45;\n  color: #2563eb;\n  text-decoration: none;\n}\n.get-started-card__links a:hover {\n  text-decoration: underline;\n}\n:host-context(.dark) .get-started-card__links a {\n  color: #60a5fa;\n}\n.get-started-card__links p {\n  margin: 0 0 0.25rem;\n  font-size: 0.8125rem;\n  line-height: 1.45;\n  color: #3f3f46;\n}\n:host-context(.dark) .get-started-card__links p {\n  color: #d4d4d8;\n}\n.get-started-card__inline-links {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n}\n/*# sourceMappingURL=get-started.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomeGetStartedComponent, { className: "HomeGetStartedComponent", filePath: "src/app/modules/home/get-started/get-started.component.ts", lineNumber: 16 });
})();

// src/app/modules/home/home-notification-banners/home-notification-banners.component.ts
function HomeNotificationBannersComponent_Conditional_0_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const banner_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(banner_r2.content.summary);
  }
}
function HomeNotificationBannersComponent_Conditional_0_For_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 13);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-checkbox", 14);
    \u0275\u0275listener("change", function HomeNotificationBannersComponent_Conditional_0_For_2_Conditional_11_Template_mat_checkbox_change_3_listener($event) {
      \u0275\u0275restoreView(_r3);
      const banner_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.toggleLegalAccepted(banner_r2, $event.checked));
    });
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const banner_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("href", banner_r2.legal.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 4, "appNotifications.inbox.legalLink"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r3.isLegalAccepted(banner_r2));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 6, "appNotifications.inbox.legalAcceptCheckbox"), " ");
  }
}
function HomeNotificationBannersComponent_Conditional_0_For_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 9);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "appNotifications.inbox.errors.action"), " ");
  }
}
function HomeNotificationBannersComponent_Conditional_0_For_2_Conditional_13_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 17);
    \u0275\u0275listener("click", function HomeNotificationBannersComponent_Conditional_0_For_2_Conditional_13_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const banner_r2 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.openCta(banner_r2));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const banner_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", banner_r2.cta.label || \u0275\u0275pipeBind1(2, 1, "appNotifications.inbox.ctaDefault"), " ");
  }
}
function HomeNotificationBannersComponent_Conditional_0_For_2_Conditional_13_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function HomeNotificationBannersComponent_Conditional_0_For_2_Conditional_13_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const banner_r2 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.acknowledgeBanner(banner_r2));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const banner_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r3.isBusy(banner_r2));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "appNotifications.inbox.actions.acknowledge"), " ");
  }
}
function HomeNotificationBannersComponent_Conditional_0_For_2_Conditional_13_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function HomeNotificationBannersComponent_Conditional_0_For_2_Conditional_13_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const banner_r2 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.acceptBanner(banner_r2));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const banner_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r3.acceptDisabled(banner_r2));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "appNotifications.inbox.actions.accept"), " ");
  }
}
function HomeNotificationBannersComponent_Conditional_0_For_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275template(1, HomeNotificationBannersComponent_Conditional_0_For_2_Conditional_13_Conditional_1_Template, 3, 3, "button", 15)(2, HomeNotificationBannersComponent_Conditional_0_For_2_Conditional_13_Conditional_2_Template, 3, 4, "button", 16)(3, HomeNotificationBannersComponent_Conditional_0_For_2_Conditional_13_Conditional_3_Template, 3, 4, "button", 16);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const banner_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.showCta(banner_r2) ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.showAcknowledge(banner_r2) ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.showAccept(banner_r2) ? 3 : -1);
  }
}
function HomeNotificationBannersComponent_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 1)(1, "div", 2)(2, "span", 3);
    \u0275\u0275element(3, "mat-icon", 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 5)(5, "span", 6);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "h2", 7);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, HomeNotificationBannersComponent_Conditional_0_For_2_Conditional_10_Template, 2, 1, "p", 8)(11, HomeNotificationBannersComponent_Conditional_0_For_2_Conditional_11_Template, 6, 8)(12, HomeNotificationBannersComponent_Conditional_0_For_2_Conditional_12_Template, 3, 3, "p", 9)(13, HomeNotificationBannersComponent_Conditional_0_For_2_Conditional_13_Template, 4, 3, "div", 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "button", 11);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275listener("click", function HomeNotificationBannersComponent_Conditional_0_For_2_Template_button_click_14_listener() {
      const banner_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.dismissBanner(banner_r2));
    });
    \u0275\u0275element(16, "mat-icon", 12);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const banner_r2 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("data-category", banner_r2.category);
    \u0275\u0275advance(3);
    \u0275\u0275property("svgIcon", ctx_r3.categoryIcon(banner_r2.category));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 11, ctx_r3.categoryLabelKey(banner_r2.category)));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(banner_r2.content.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(banner_r2.content.summary ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(banner_r2.interactionMode === "accept" && (banner_r2.legal == null ? null : banner_r2.legal.url) ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.actionErrorId() === banner_r2.notificationId ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.showActions(banner_r2) ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.isBusy(banner_r2));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(15, 13, "appNotifications.banners.dismissAria"));
    \u0275\u0275advance(2);
    \u0275\u0275property("svgIcon", "heroicons_outline:x-mark");
  }
}
function HomeNotificationBannersComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275repeaterCreate(1, HomeNotificationBannersComponent_Conditional_0_For_2_Template, 17, 15, "section", 1, \u0275\u0275componentInstance().trackById, true);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.banners());
  }
}
var HomeNotificationBannersComponent = class _HomeNotificationBannersComponent {
  constructor() {
    this._notifications = inject(AppNotificationsService);
    this._session = inject(SessionService);
    this._router = inject(Router);
    this._quickChat = inject(QuickChatService);
    this.banners = signal([]);
    this.dismissingId = signal(null);
    this.actionErrorId = signal(null);
    this.legalAcceptedIds = signal(/* @__PURE__ */ new Set());
    effect(() => {
      const items = this._notifications.activeBanners();
      if (!this._canUseApi()) {
        this.banners.set([]);
        return;
      }
      if (!items)
        return;
      this.banners.set(items);
    });
  }
  ngOnInit() {
    this.loadBanners();
  }
  loadBanners() {
    if (!this._canUseApi()) {
      this.banners.set([]);
      return;
    }
    const cached = this._notifications.activeBanners();
    if (cached)
      this.banners.set(cached);
    this._notifications.getActiveBanners().subscribe();
  }
  dismissBanner(item) {
    this._closeBanner(item, this._notifications.dismissAndForget(item.notificationId));
  }
  acknowledgeBanner(item) {
    this._closeBanner(item, this._notifications.acknowledgeAndForget(item.notificationId));
  }
  acceptBanner(item) {
    const version = item.legal?.version;
    if (!version || this.acceptDisabled(item))
      return;
    this._closeBanner(item, this._notifications.acceptAndForget(item.notificationId, {
      legalVersion: version,
      accepted: true
    }));
  }
  showCta(item) {
    return shouldShowNotificationCta(item.cta);
  }
  showAcknowledge(item) {
    return item.interactionMode === "acknowledge" && !item.receipt?.acknowledgedAt;
  }
  showAccept(item) {
    return item.interactionMode === "accept" && !item.receipt?.acceptedAt;
  }
  showActions(item) {
    return this.showCta(item) || this.showAcknowledge(item) || this.showAccept(item);
  }
  isBusy(item) {
    return this.dismissingId() === item.notificationId;
  }
  acceptDisabled(item) {
    if (this.isBusy(item) || !item.legal?.version)
      return true;
    return Boolean(item.legal?.url) && !this.isLegalAccepted(item);
  }
  isLegalAccepted(item) {
    return this.legalAcceptedIds().has(item.notificationId);
  }
  toggleLegalAccepted(item, checked) {
    this.legalAcceptedIds.update((current) => {
      const next = new Set(current);
      if (checked)
        next.add(item.notificationId);
      else
        next.delete(item.notificationId);
      return next;
    });
  }
  openCta(item) {
    openNotificationCta(item.cta, {
      router: this._router,
      quickChat: this._quickChat,
      openBell: () => this._notifications.requestOpenBell()
    });
  }
  trackById(_index, item) {
    return item.notificationId;
  }
  categoryIcon(category) {
    const map2 = {
      billing: "heroicons_solid:credit-card",
      security: "heroicons_solid:shield-check",
      legal: "heroicons_solid:scale",
      maintenance: "heroicons_solid:wrench-screwdriver",
      product: "heroicons_solid:sparkles",
      system: "heroicons_solid:bell"
    };
    return map2[category] ?? map2.system;
  }
  categoryLabelKey(category) {
    return `appNotifications.inbox.categories.${category}`;
  }
  _closeBanner(item, request$) {
    this.dismissingId.set(item.notificationId);
    this.actionErrorId.set(null);
    request$.subscribe({
      next: () => {
        this.dismissingId.set(null);
        this.banners.update((list) => list.filter((banner) => banner.notificationId !== item.notificationId));
      },
      error: () => {
        this.dismissingId.set(null);
        this.actionErrorId.set(item.notificationId);
      }
    });
  }
  _canUseApi() {
    if (!this._session.isTokenValid())
      return false;
    const payload = AuthUtils.getJwtPayload(localStorage.getItem("accessToken") || "");
    if (!payload)
      return false;
    return Boolean(payload["clientId"] ?? payload["staffId"] ?? payload["superAdminId"]);
  }
  static {
    this.\u0275fac = function HomeNotificationBannersComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _HomeNotificationBannersComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomeNotificationBannersComponent, selectors: [["app-home-notification-banners"]], decls: 1, vars: 1, consts: [[1, "home-banners"], [1, "home-banner"], [1, "home-banner__main"], ["aria-hidden", "true", 1, "home-banner__icon"], [3, "svgIcon"], [1, "home-banner__copy"], [1, "home-banner__pill"], [1, "home-banner__title"], [1, "home-banner__summary"], ["role", "alert", 1, "home-banner__error"], [1, "home-banner__actions"], ["type", "button", 1, "home-banner__dismiss", 3, "click", "disabled"], ["aria-hidden", "true", 3, "svgIcon"], ["target", "_blank", "rel", "noopener noreferrer", 1, "home-banner__legal", 3, "href"], [1, "home-banner__legal-check", 3, "change", "checked"], ["type", "button", 1, "home-banner__cta"], ["type", "button", 1, "home-banner__primary", 3, "disabled"], ["type", "button", 1, "home-banner__cta", 3, "click"], ["type", "button", 1, "home-banner__primary", 3, "click", "disabled"]], template: function HomeNotificationBannersComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, HomeNotificationBannersComponent_Conditional_0_Template, 3, 0, "div", 0);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.banners().length ? 0 : -1);
      }
    }, dependencies: [MatCheckboxModule, MatCheckbox, MatIconModule, MatIcon, TranslocoModule, TranslocoPipe], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.home-banners[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  margin-bottom: 24px;\n}\n.home-banner[_ngcontent-%COMP%] {\n  --banner-border: rgba(199, 210, 254, 0.9);\n  --banner-bg:\n    linear-gradient(\n      \n      90deg,\n      rgba(238, 242, 255, 0.9) 0%,\n      rgba(239, 246, 255, 0.75) 55%,\n      #ffffff 100% );\n  --banner-icon-bg: rgba(224, 231, 255, 0.85);\n  --banner-icon-border: rgba(199, 210, 254, 0.9);\n  --banner-icon-color: #4338ca;\n  --banner-pill-bg: rgba(255, 255, 255, 0.85);\n  --banner-pill-border: rgba(199, 210, 254, 0.9);\n  --banner-pill-color: #3730a3;\n  --banner-accent: #4f46e5;\n  --banner-ink: #18181b;\n  --banner-summary: #52525b;\n  position: relative;\n  isolation: isolate;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 36px;\n  align-items: start;\n  gap: 8px;\n  overflow: hidden;\n  width: 100%;\n  padding: 16px 14px 16px 16px;\n  border: 1px solid var(--banner-border);\n  border-radius: 16px;\n  background: var(--banner-bg);\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n}\n.home-banner[data-category=billing][_ngcontent-%COMP%] {\n  --banner-border: rgba(167, 243, 208, 0.9);\n  --banner-bg:\n    linear-gradient(\n      \n      90deg,\n      rgba(236, 253, 245, 0.92) 0%,\n      rgba(240, 253, 250, 0.75) 55%,\n      #ffffff 100% );\n  --banner-icon-bg: rgba(209, 250, 229, 0.85);\n  --banner-icon-border: rgba(167, 243, 208, 0.9);\n  --banner-icon-color: #047857;\n  --banner-pill-bg: rgba(255, 255, 255, 0.85);\n  --banner-pill-border: rgba(167, 243, 208, 0.9);\n  --banner-pill-color: #065f46;\n  --banner-accent: #059669;\n}\n.home-banner[data-category=security][_ngcontent-%COMP%], \n.home-banner[data-category=legal][_ngcontent-%COMP%] {\n  --banner-border: rgba(254, 205, 211, 0.9);\n  --banner-bg:\n    linear-gradient(\n      \n      90deg,\n      rgba(255, 241, 242, 0.92) 0%,\n      rgba(255, 241, 242, 0.55) 55%,\n      #ffffff 100% );\n  --banner-icon-bg: rgba(255, 228, 230, 0.85);\n  --banner-icon-border: rgba(254, 205, 211, 0.9);\n  --banner-icon-color: #be123c;\n  --banner-pill-bg: rgba(255, 255, 255, 0.85);\n  --banner-pill-border: rgba(254, 205, 211, 0.9);\n  --banner-pill-color: #9f1239;\n  --banner-accent: #e11d48;\n}\n.home-banner[data-category=maintenance][_ngcontent-%COMP%] {\n  --banner-border: rgba(191, 219, 254, 0.95);\n  --banner-bg:\n    linear-gradient(\n      \n      90deg,\n      rgba(239, 246, 255, 0.92) 0%,\n      rgba(238, 242, 255, 0.78) 55%,\n      #ffffff 100% );\n  --banner-icon-bg: rgba(219, 234, 254, 0.85);\n  --banner-icon-border: rgba(191, 219, 254, 0.95);\n  --banner-icon-color: #1d4ed8;\n  --banner-pill-bg: rgba(255, 255, 255, 0.85);\n  --banner-pill-border: rgba(191, 219, 254, 0.95);\n  --banner-pill-color: #1e40af;\n  --banner-accent: #2563eb;\n}\n.home-banner__main[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  min-width: 0;\n}\n.home-banner__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  flex: 0 0 auto;\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  border: 1px solid var(--banner-icon-border);\n  background: var(--banner-icon-bg);\n  color: var(--banner-icon-color);\n}\n.home-banner__icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  min-width: 20px;\n  min-height: 20px;\n  font-size: 20px;\n  line-height: 20px;\n  color: var(--banner-icon-color) !important;\n}\n.home-banner__icon[_ngcontent-%COMP%]     svg {\n  display: block;\n  width: 20px;\n  height: 20px;\n  fill: currentColor;\n}\n.home-banner__copy[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 5px;\n  min-width: 0;\n  padding-top: 1px;\n}\n.home-banner__pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  border: 1px solid var(--banner-pill-border);\n  border-radius: 999px;\n  background: var(--banner-pill-bg);\n  padding: 2px 9px;\n  color: var(--banner-pill-color);\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  line-height: 1.4;\n  text-transform: uppercase;\n}\n.home-banner__title[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--banner-ink);\n  font-size: 15px;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.home-banner__summary[_ngcontent-%COMP%] {\n  display: -webkit-box;\n  margin: 0;\n  overflow: hidden;\n  color: var(--banner-summary);\n  font-size: 13px;\n  line-height: 1.5;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n}\n.home-banner__legal[_ngcontent-%COMP%] {\n  color: var(--banner-accent);\n  font-size: 13px;\n  font-weight: 600;\n  text-decoration: underline;\n  text-underline-offset: 3px;\n}\n.home-banner__legal-check[_ngcontent-%COMP%] {\n  font-size: 13px;\n}\n.home-banner__error[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #be123c;\n  font-size: 13px;\n  line-height: 1.4;\n}\n.home-banner__actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  margin-top: 4px;\n}\n.home-banner__cta[_ngcontent-%COMP%], \n.home-banner__primary[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 34px;\n  margin: 0;\n  padding: 0 13px;\n  border-radius: 10px;\n  font-size: 12px;\n  font-weight: 600;\n  line-height: 1;\n  cursor: pointer;\n  touch-action: manipulation;\n  -webkit-tap-highlight-color: transparent;\n  transition:\n    background-color 140ms ease,\n    border-color 140ms ease,\n    color 140ms ease;\n}\n.home-banner__cta[_ngcontent-%COMP%] {\n  border: 1px solid rgba(228, 228, 231, 0.95);\n  background: #ffffff;\n  color: #27272a;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n}\n.home-banner__cta[_ngcontent-%COMP%]:hover {\n  background: #fafafa;\n  border-color: #d4d4d8;\n  color: #09090b;\n}\n.home-banner__primary[_ngcontent-%COMP%] {\n  border: 0;\n  background: #18181b;\n  color: #ffffff;\n}\n.home-banner__primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #27272a;\n}\n.home-banner__primary[_ngcontent-%COMP%]:disabled, \n.home-banner__dismiss[_ngcontent-%COMP%]:disabled {\n  cursor: default;\n  opacity: 0.55;\n}\n.home-banner__cta[_ngcontent-%COMP%]:focus-visible, \n.home-banner__primary[_ngcontent-%COMP%]:focus-visible, \n.home-banner__dismiss[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--banner-accent);\n  outline-offset: 2px;\n}\n.home-banner__dismiss[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  display: grid;\n  place-items: center;\n  width: 34px;\n  height: 34px;\n  margin: 0;\n  padding: 0;\n  border-radius: 10px;\n  border: 1px solid rgba(228, 228, 231, 0.9);\n  background: rgba(255, 255, 255, 0.85);\n  color: #52525b;\n  cursor: pointer;\n  touch-action: manipulation;\n  -webkit-tap-highlight-color: transparent;\n  transition:\n    background-color 140ms ease,\n    color 140ms ease,\n    border-color 140ms ease;\n}\n.home-banner__dismiss[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  min-width: 16px;\n  min-height: 16px;\n  font-size: 16px;\n  line-height: 16px;\n  color: currentColor !important;\n}\n.home-banner__dismiss[_ngcontent-%COMP%]     svg {\n  display: block;\n  width: 16px;\n  height: 16px;\n  fill: currentColor;\n}\n.home-banner__dismiss[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #ffffff;\n  border-color: #d4d4d8;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .home-banner[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-banner[_ngcontent-%COMP%] {\n  --banner-border: rgba(49, 46, 129, 0.6);\n  --banner-bg:\n    linear-gradient(\n      \n      90deg,\n      rgba(30, 27, 75, 0.5) 0%,\n      rgba(15, 23, 42, 0.92) 55%,\n      rgba(24, 24, 27, 0.95) 100% );\n  --banner-icon-bg: rgba(30, 27, 75, 0.8);\n  --banner-icon-border: rgba(55, 48, 163, 0.7);\n  --banner-icon-color: #a5b4fc;\n  --banner-pill-bg: rgba(30, 27, 75, 0.7);\n  --banner-pill-border: rgba(55, 48, 163, 0.7);\n  --banner-pill-color: #c7d2fe;\n  --banner-accent: #818cf8;\n  --banner-ink: #fafafa;\n  --banner-summary: #d4d4d8;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.dark[_nghost-%COMP%]   .home-banner[data-category=billing][_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-banner[data-category=billing][_ngcontent-%COMP%] {\n  --banner-border: rgba(6, 95, 70, 0.6);\n  --banner-bg:\n    linear-gradient(\n      \n      90deg,\n      rgba(6, 78, 59, 0.45) 0%,\n      rgba(24, 24, 27, 0.92) 55%,\n      rgba(24, 24, 27, 0.96) 100% );\n  --banner-icon-bg: rgba(6, 78, 59, 0.75);\n  --banner-icon-border: rgba(6, 95, 70, 0.75);\n  --banner-icon-color: #6ee7b7;\n  --banner-pill-bg: rgba(6, 78, 59, 0.7);\n  --banner-pill-border: rgba(6, 95, 70, 0.7);\n  --banner-pill-color: #a7f3d0;\n  --banner-accent: #34d399;\n}\n.dark[_nghost-%COMP%]   .home-banner[data-category=security][_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-banner[data-category=security][_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .home-banner[data-category=legal][_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-banner[data-category=legal][_ngcontent-%COMP%] {\n  --banner-border: rgba(136, 19, 55, 0.6);\n  --banner-bg:\n    linear-gradient(\n      \n      90deg,\n      rgba(76, 5, 25, 0.48) 0%,\n      rgba(24, 24, 27, 0.92) 55%,\n      rgba(24, 24, 27, 0.96) 100% );\n  --banner-icon-bg: rgba(76, 5, 25, 0.8);\n  --banner-icon-border: rgba(159, 18, 57, 0.7);\n  --banner-icon-color: #fda4af;\n  --banner-pill-bg: rgba(76, 5, 25, 0.7);\n  --banner-pill-border: rgba(159, 18, 57, 0.7);\n  --banner-pill-color: #fecdd3;\n  --banner-accent: #fb7185;\n}\n.dark[_nghost-%COMP%]   .home-banner[data-category=maintenance][_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-banner[data-category=maintenance][_ngcontent-%COMP%] {\n  --banner-border: rgba(30, 58, 138, 0.65);\n  --banner-bg:\n    linear-gradient(\n      \n      90deg,\n      rgba(23, 37, 84, 0.52) 0%,\n      rgba(15, 23, 42, 0.92) 55%,\n      rgba(24, 24, 27, 0.95) 100% );\n  --banner-icon-bg: rgba(23, 37, 84, 0.8);\n  --banner-icon-border: rgba(30, 64, 175, 0.7);\n  --banner-icon-color: #93c5fd;\n  --banner-pill-bg: rgba(23, 37, 84, 0.7);\n  --banner-pill-border: rgba(30, 64, 175, 0.7);\n  --banner-pill-color: #bfdbfe;\n  --banner-accent: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .home-banner__cta[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-banner__cta[_ngcontent-%COMP%] {\n  border-color: #3f3f46;\n  background: #18181b;\n  color: #e4e4e7;\n}\n.dark[_nghost-%COMP%]   .home-banner__cta[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .home-banner__cta[_ngcontent-%COMP%]:hover {\n  background: #27272a;\n  border-color: #52525b;\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .home-banner__primary[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-banner__primary[_ngcontent-%COMP%] {\n  background: #f4f4f5;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .home-banner__primary[_ngcontent-%COMP%]:hover:not(:disabled), .dark   [_nghost-%COMP%]   .home-banner__primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #ffffff;\n}\n.dark[_nghost-%COMP%]   .home-banner__dismiss[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-banner__dismiss[_ngcontent-%COMP%] {\n  border-color: #3f3f46;\n  background: rgba(24, 24, 27, 0.75);\n  color: #a1a1aa;\n}\n.dark[_nghost-%COMP%]   .home-banner__dismiss[_ngcontent-%COMP%]:hover:not(:disabled), .dark   [_nghost-%COMP%]   .home-banner__dismiss[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #27272a;\n  border-color: #52525b;\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .home-banner__error[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-banner__error[_ngcontent-%COMP%] {\n  color: #fda4af;\n}\n/*# sourceMappingURL=home-notification-banners.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomeNotificationBannersComponent, [{
    type: Component,
    args: [{ selector: "app-home-notification-banners", standalone: true, imports: [MatCheckboxModule, MatIconModule, TranslocoModule], template: `@if (banners().length) {
<div class="home-banners">
@for (banner of banners(); track trackById($index, banner)) {
    <section class="home-banner" [attr.data-category]="banner.category">
        <div class="home-banner__main">
            <span class="home-banner__icon" aria-hidden="true">
                <mat-icon [svgIcon]="categoryIcon(banner.category)"></mat-icon>
            </span>
            <div class="home-banner__copy">
                <span class="home-banner__pill">{{ categoryLabelKey(banner.category) | transloco }}</span>
                <h2 class="home-banner__title">{{ banner.content.title }}</h2>
                @if (banner.content.summary) {
                    <p class="home-banner__summary">{{ banner.content.summary }}</p>
                }
                @if (banner.interactionMode === 'accept' && banner.legal?.url) {
                    <a
                        class="home-banner__legal"
                        [href]="banner.legal.url"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {{ 'appNotifications.inbox.legalLink' | transloco }}
                    </a>
                    <mat-checkbox
                        class="home-banner__legal-check"
                        [checked]="isLegalAccepted(banner)"
                        (change)="toggleLegalAccepted(banner, $event.checked)"
                    >
                        {{ 'appNotifications.inbox.legalAcceptCheckbox' | transloco }}
                    </mat-checkbox>
                }
                @if (actionErrorId() === banner.notificationId) {
                    <p class="home-banner__error" role="alert">
                        {{ 'appNotifications.inbox.errors.action' | transloco }}
                    </p>
                }
                @if (showActions(banner)) {
                    <div class="home-banner__actions">
                        @if (showCta(banner)) {
                            <button class="home-banner__cta" type="button" (click)="openCta(banner)">
                                {{ banner.cta.label || ('appNotifications.inbox.ctaDefault' | transloco) }}
                            </button>
                        }
                        @if (showAcknowledge(banner)) {
                            <button
                                class="home-banner__primary"
                                type="button"
                                [disabled]="isBusy(banner)"
                                (click)="acknowledgeBanner(banner)"
                            >
                                {{ 'appNotifications.inbox.actions.acknowledge' | transloco }}
                            </button>
                        }
                        @if (showAccept(banner)) {
                            <button
                                class="home-banner__primary"
                                type="button"
                                [disabled]="acceptDisabled(banner)"
                                (click)="acceptBanner(banner)"
                            >
                                {{ 'appNotifications.inbox.actions.accept' | transloco }}
                            </button>
                        }
                    </div>
                }
            </div>
        </div>
        <button
            class="home-banner__dismiss"
            type="button"
            [disabled]="isBusy(banner)"
            [attr.aria-label]="'appNotifications.banners.dismissAria' | transloco"
            (click)="dismissBanner(banner)"
        >
            <mat-icon aria-hidden="true" [svgIcon]="'heroicons_outline:x-mark'"></mat-icon>
        </button>
    </section>
}
</div>
}
`, styles: ["/* src/app/modules/home/home-notification-banners/home-notification-banners.component.scss */\n:host {\n  display: block;\n}\n.home-banners {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  margin-bottom: 24px;\n}\n.home-banner {\n  --banner-border: rgba(199, 210, 254, 0.9);\n  --banner-bg:\n    linear-gradient(\n      \n      90deg,\n      rgba(238, 242, 255, 0.9) 0%,\n      rgba(239, 246, 255, 0.75) 55%,\n      #ffffff 100% );\n  --banner-icon-bg: rgba(224, 231, 255, 0.85);\n  --banner-icon-border: rgba(199, 210, 254, 0.9);\n  --banner-icon-color: #4338ca;\n  --banner-pill-bg: rgba(255, 255, 255, 0.85);\n  --banner-pill-border: rgba(199, 210, 254, 0.9);\n  --banner-pill-color: #3730a3;\n  --banner-accent: #4f46e5;\n  --banner-ink: #18181b;\n  --banner-summary: #52525b;\n  position: relative;\n  isolation: isolate;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 36px;\n  align-items: start;\n  gap: 8px;\n  overflow: hidden;\n  width: 100%;\n  padding: 16px 14px 16px 16px;\n  border: 1px solid var(--banner-border);\n  border-radius: 16px;\n  background: var(--banner-bg);\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n}\n.home-banner[data-category=billing] {\n  --banner-border: rgba(167, 243, 208, 0.9);\n  --banner-bg:\n    linear-gradient(\n      \n      90deg,\n      rgba(236, 253, 245, 0.92) 0%,\n      rgba(240, 253, 250, 0.75) 55%,\n      #ffffff 100% );\n  --banner-icon-bg: rgba(209, 250, 229, 0.85);\n  --banner-icon-border: rgba(167, 243, 208, 0.9);\n  --banner-icon-color: #047857;\n  --banner-pill-bg: rgba(255, 255, 255, 0.85);\n  --banner-pill-border: rgba(167, 243, 208, 0.9);\n  --banner-pill-color: #065f46;\n  --banner-accent: #059669;\n}\n.home-banner[data-category=security],\n.home-banner[data-category=legal] {\n  --banner-border: rgba(254, 205, 211, 0.9);\n  --banner-bg:\n    linear-gradient(\n      \n      90deg,\n      rgba(255, 241, 242, 0.92) 0%,\n      rgba(255, 241, 242, 0.55) 55%,\n      #ffffff 100% );\n  --banner-icon-bg: rgba(255, 228, 230, 0.85);\n  --banner-icon-border: rgba(254, 205, 211, 0.9);\n  --banner-icon-color: #be123c;\n  --banner-pill-bg: rgba(255, 255, 255, 0.85);\n  --banner-pill-border: rgba(254, 205, 211, 0.9);\n  --banner-pill-color: #9f1239;\n  --banner-accent: #e11d48;\n}\n.home-banner[data-category=maintenance] {\n  --banner-border: rgba(191, 219, 254, 0.95);\n  --banner-bg:\n    linear-gradient(\n      \n      90deg,\n      rgba(239, 246, 255, 0.92) 0%,\n      rgba(238, 242, 255, 0.78) 55%,\n      #ffffff 100% );\n  --banner-icon-bg: rgba(219, 234, 254, 0.85);\n  --banner-icon-border: rgba(191, 219, 254, 0.95);\n  --banner-icon-color: #1d4ed8;\n  --banner-pill-bg: rgba(255, 255, 255, 0.85);\n  --banner-pill-border: rgba(191, 219, 254, 0.95);\n  --banner-pill-color: #1e40af;\n  --banner-accent: #2563eb;\n}\n.home-banner__main {\n  position: relative;\n  z-index: 1;\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  min-width: 0;\n}\n.home-banner__icon {\n  display: grid;\n  place-items: center;\n  flex: 0 0 auto;\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  border: 1px solid var(--banner-icon-border);\n  background: var(--banner-icon-bg);\n  color: var(--banner-icon-color);\n}\n.home-banner__icon mat-icon {\n  width: 20px;\n  height: 20px;\n  min-width: 20px;\n  min-height: 20px;\n  font-size: 20px;\n  line-height: 20px;\n  color: var(--banner-icon-color) !important;\n}\n.home-banner__icon ::ng-deep svg {\n  display: block;\n  width: 20px;\n  height: 20px;\n  fill: currentColor;\n}\n.home-banner__copy {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 5px;\n  min-width: 0;\n  padding-top: 1px;\n}\n.home-banner__pill {\n  display: inline-flex;\n  align-items: center;\n  border: 1px solid var(--banner-pill-border);\n  border-radius: 999px;\n  background: var(--banner-pill-bg);\n  padding: 2px 9px;\n  color: var(--banner-pill-color);\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  line-height: 1.4;\n  text-transform: uppercase;\n}\n.home-banner__title {\n  margin: 0;\n  color: var(--banner-ink);\n  font-size: 15px;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.home-banner__summary {\n  display: -webkit-box;\n  margin: 0;\n  overflow: hidden;\n  color: var(--banner-summary);\n  font-size: 13px;\n  line-height: 1.5;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n}\n.home-banner__legal {\n  color: var(--banner-accent);\n  font-size: 13px;\n  font-weight: 600;\n  text-decoration: underline;\n  text-underline-offset: 3px;\n}\n.home-banner__legal-check {\n  font-size: 13px;\n}\n.home-banner__error {\n  margin: 0;\n  color: #be123c;\n  font-size: 13px;\n  line-height: 1.4;\n}\n.home-banner__actions {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  margin-top: 4px;\n}\n.home-banner__cta,\n.home-banner__primary {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 34px;\n  margin: 0;\n  padding: 0 13px;\n  border-radius: 10px;\n  font-size: 12px;\n  font-weight: 600;\n  line-height: 1;\n  cursor: pointer;\n  touch-action: manipulation;\n  -webkit-tap-highlight-color: transparent;\n  transition:\n    background-color 140ms ease,\n    border-color 140ms ease,\n    color 140ms ease;\n}\n.home-banner__cta {\n  border: 1px solid rgba(228, 228, 231, 0.95);\n  background: #ffffff;\n  color: #27272a;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n}\n.home-banner__cta:hover {\n  background: #fafafa;\n  border-color: #d4d4d8;\n  color: #09090b;\n}\n.home-banner__primary {\n  border: 0;\n  background: #18181b;\n  color: #ffffff;\n}\n.home-banner__primary:hover:not(:disabled) {\n  background: #27272a;\n}\n.home-banner__primary:disabled,\n.home-banner__dismiss:disabled {\n  cursor: default;\n  opacity: 0.55;\n}\n.home-banner__cta:focus-visible,\n.home-banner__primary:focus-visible,\n.home-banner__dismiss:focus-visible {\n  outline: 2px solid var(--banner-accent);\n  outline-offset: 2px;\n}\n.home-banner__dismiss {\n  position: relative;\n  z-index: 1;\n  display: grid;\n  place-items: center;\n  width: 34px;\n  height: 34px;\n  margin: 0;\n  padding: 0;\n  border-radius: 10px;\n  border: 1px solid rgba(228, 228, 231, 0.9);\n  background: rgba(255, 255, 255, 0.85);\n  color: #52525b;\n  cursor: pointer;\n  touch-action: manipulation;\n  -webkit-tap-highlight-color: transparent;\n  transition:\n    background-color 140ms ease,\n    color 140ms ease,\n    border-color 140ms ease;\n}\n.home-banner__dismiss mat-icon {\n  width: 16px;\n  height: 16px;\n  min-width: 16px;\n  min-height: 16px;\n  font-size: 16px;\n  line-height: 16px;\n  color: currentColor !important;\n}\n.home-banner__dismiss ::ng-deep svg {\n  display: block;\n  width: 16px;\n  height: 16px;\n  fill: currentColor;\n}\n.home-banner__dismiss:hover:not(:disabled) {\n  background: #ffffff;\n  border-color: #d4d4d8;\n  color: #18181b;\n}\n:host-context(.dark) .home-banner {\n  --banner-border: rgba(49, 46, 129, 0.6);\n  --banner-bg:\n    linear-gradient(\n      \n      90deg,\n      rgba(30, 27, 75, 0.5) 0%,\n      rgba(15, 23, 42, 0.92) 55%,\n      rgba(24, 24, 27, 0.95) 100% );\n  --banner-icon-bg: rgba(30, 27, 75, 0.8);\n  --banner-icon-border: rgba(55, 48, 163, 0.7);\n  --banner-icon-color: #a5b4fc;\n  --banner-pill-bg: rgba(30, 27, 75, 0.7);\n  --banner-pill-border: rgba(55, 48, 163, 0.7);\n  --banner-pill-color: #c7d2fe;\n  --banner-accent: #818cf8;\n  --banner-ink: #fafafa;\n  --banner-summary: #d4d4d8;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n:host-context(.dark) .home-banner[data-category=billing] {\n  --banner-border: rgba(6, 95, 70, 0.6);\n  --banner-bg:\n    linear-gradient(\n      \n      90deg,\n      rgba(6, 78, 59, 0.45) 0%,\n      rgba(24, 24, 27, 0.92) 55%,\n      rgba(24, 24, 27, 0.96) 100% );\n  --banner-icon-bg: rgba(6, 78, 59, 0.75);\n  --banner-icon-border: rgba(6, 95, 70, 0.75);\n  --banner-icon-color: #6ee7b7;\n  --banner-pill-bg: rgba(6, 78, 59, 0.7);\n  --banner-pill-border: rgba(6, 95, 70, 0.7);\n  --banner-pill-color: #a7f3d0;\n  --banner-accent: #34d399;\n}\n:host-context(.dark) .home-banner[data-category=security],\n:host-context(.dark) .home-banner[data-category=legal] {\n  --banner-border: rgba(136, 19, 55, 0.6);\n  --banner-bg:\n    linear-gradient(\n      \n      90deg,\n      rgba(76, 5, 25, 0.48) 0%,\n      rgba(24, 24, 27, 0.92) 55%,\n      rgba(24, 24, 27, 0.96) 100% );\n  --banner-icon-bg: rgba(76, 5, 25, 0.8);\n  --banner-icon-border: rgba(159, 18, 57, 0.7);\n  --banner-icon-color: #fda4af;\n  --banner-pill-bg: rgba(76, 5, 25, 0.7);\n  --banner-pill-border: rgba(159, 18, 57, 0.7);\n  --banner-pill-color: #fecdd3;\n  --banner-accent: #fb7185;\n}\n:host-context(.dark) .home-banner[data-category=maintenance] {\n  --banner-border: rgba(30, 58, 138, 0.65);\n  --banner-bg:\n    linear-gradient(\n      \n      90deg,\n      rgba(23, 37, 84, 0.52) 0%,\n      rgba(15, 23, 42, 0.92) 55%,\n      rgba(24, 24, 27, 0.95) 100% );\n  --banner-icon-bg: rgba(23, 37, 84, 0.8);\n  --banner-icon-border: rgba(30, 64, 175, 0.7);\n  --banner-icon-color: #93c5fd;\n  --banner-pill-bg: rgba(23, 37, 84, 0.7);\n  --banner-pill-border: rgba(30, 64, 175, 0.7);\n  --banner-pill-color: #bfdbfe;\n  --banner-accent: #60a5fa;\n}\n:host-context(.dark) .home-banner__cta {\n  border-color: #3f3f46;\n  background: #18181b;\n  color: #e4e4e7;\n}\n:host-context(.dark) .home-banner__cta:hover {\n  background: #27272a;\n  border-color: #52525b;\n  color: #ffffff;\n}\n:host-context(.dark) .home-banner__primary {\n  background: #f4f4f5;\n  color: #18181b;\n}\n:host-context(.dark) .home-banner__primary:hover:not(:disabled) {\n  background: #ffffff;\n}\n:host-context(.dark) .home-banner__dismiss {\n  border-color: #3f3f46;\n  background: rgba(24, 24, 27, 0.75);\n  color: #a1a1aa;\n}\n:host-context(.dark) .home-banner__dismiss:hover:not(:disabled) {\n  background: #27272a;\n  border-color: #52525b;\n  color: #ffffff;\n}\n:host-context(.dark) .home-banner__error {\n  color: #fda4af;\n}\n/*# sourceMappingURL=home-notification-banners.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomeNotificationBannersComponent, { className: "HomeNotificationBannersComponent", filePath: "src/app/modules/home/home-notification-banners/home-notification-banners.component.ts", lineNumber: 24 });
})();

// src/app/modules/home/home.service.ts
var HomeService = class _HomeService {
  constructor() {
    this._httpClient = inject(HttpClient);
    this._sessionService = inject(SessionService);
    this.countData = signal(null);
    this.monthlyData = signal(null);
    this.topSalesData = signal(null);
    this.dashboardData = signal(null);
    this.loading = signal(false);
    this.error = signal(null);
  }
  /**
   * Fetch stats when authenticated. Uses year/month params for count, monthly,
   * top-sales; pulls the full dashboard payload (expenses, distribution,
   * lastMonthRequests, topCodes) from `/v2/clients/dashboard`.
   */
  fetchStats() {
    if (!this._sessionService.hasValidAuthentication()) {
      this.countData.set(null);
      this.monthlyData.set(null);
      this.topSalesData.set(null);
      this.dashboardData.set(null);
      return;
    }
    this.loading.set(true);
    this.error.set(null);
    const year = (/* @__PURE__ */ new Date()).getFullYear();
    const month = (/* @__PURE__ */ new Date()).getMonth() + 1;
    const apiUrl = environment.apiUrl;
    const token = localStorage.getItem("accessToken");
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    const count$ = this._httpClient.get(`${apiUrl}/v2/api-requests/count`, {
      params: { year: year.toString(), month: month.toString() },
      headers
    }).pipe(tap((data) => this.countData.set(Array.isArray(data) ? data : [])), catchError(() => {
      this.error.set("Failed to load stats");
      this.countData.set(null);
      return of(null);
    }));
    const monthly$ = this._httpClient.get(`${apiUrl}/v2/api-requests/monthly`, {
      params: { year: year.toString() },
      headers
    }).pipe(tap((data) => this.monthlyData.set(Array.isArray(data) ? data : [])), catchError(() => {
      this.monthlyData.set(null);
      return of(null);
    }));
    const topSales$ = this._httpClient.get(`${apiUrl}/v2/api-requests/top-sales`, {
      params: { year: year.toString(), month: month.toString() },
      headers
    }).pipe(tap((data) => this.topSalesData.set(Array.isArray(data) ? data : [])), catchError(() => {
      this.topSalesData.set(null);
      return of(null);
    }));
    const dashboard$ = this._httpClient.get(`${apiUrl}/v2/clients/dashboard`, {
      params: {
        weeklyExpenses: "1",
        monthlyExpenses: "1",
        yearlyExpenses: "1",
        topCodes: "1",
        distribution: "1",
        lastMonthRequests: "1"
      },
      headers
    }).pipe(map((response) => response && "data" in response ? response.data : response), tap((data) => this.dashboardData.set(data ?? null)), catchError(() => {
      this.dashboardData.set(null);
      return of(null);
    }));
    forkJoin({ count: count$, monthly: monthly$, topSales: topSales$, dashboard: dashboard$ }).pipe(finalize(() => this.loading.set(false))).subscribe();
  }
  /** Aggregated totals from count data for the current client */
  getAggregatedTotals() {
    const data = this.countData();
    if (!data || data.length === 0) {
      return { total: 0, ok: 0, failed: 0, credits: 0 };
    }
    return data.reduce((acc, item) => ({
      total: acc.total + (item.total ?? 0),
      ok: acc.ok + (item.ok ?? 0),
      failed: acc.failed + (item.failed ?? 0),
      credits: acc.credits + (item.credits ?? 0)
    }), { total: 0, ok: 0, failed: 0, credits: 0 });
  }
  static {
    this.\u0275fac = function HomeService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _HomeService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _HomeService, factory: _HomeService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomeService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/modules/home/onboarding-quests/onboarding-quests.component.ts
var _c02 = (a0) => ({ count: a0 });
var _c12 = (a0) => ({ amount: a0 });
var _c22 = (a0) => ({ value: a0 });
var _forTrack0 = ($index, $item) => $item.taskId;
function OnboardingQuestsComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "home.onboarding.quests.allDoneTitle"), " ");
  }
}
function OnboardingQuestsComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, "home.onboarding.quests.questsRemaining", \u0275\u0275pureFunction1(4, _c02, ctx_r0.openQuests().length)), " ");
  }
}
function OnboardingQuestsComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "number");
    \u0275\u0275pipe(2, "transloco");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 4, "home.onboarding.activated", \u0275\u0275pureFunction1(7, _c12, \u0275\u0275pipeBind2(1, 1, ctx_r0.totalRewarded(), "1.2-2"))), " ");
  }
}
function OnboardingQuestsComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "number");
    \u0275\u0275pipe(2, "transloco");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 4, "home.onboarding.pendingApproval", \u0275\u0275pureFunction1(7, _c12, \u0275\u0275pipeBind2(1, 1, ctx_r0.totalRewarded(), "1.2-2"))), " ");
  }
}
function OnboardingQuestsComponent_For_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 24);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275elementStart(2, "mat-icon", 25);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const milestone_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("left", milestone_r2, "%");
    \u0275\u0275classProp("quest-marker--reached", ctx_r0.isMilestoneReached(milestone_r2));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind2(1, 6, "home.onboarding.quests.milestoneReached", \u0275\u0275pureFunction1(9, _c22, milestone_r2)));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", milestone_r2 === 100 ? "emoji_events" : "star", " ");
  }
}
function OnboardingQuestsComponent_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "mat-icon", 26);
    \u0275\u0275text(2, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "home.onboarding.failedVerification"));
  }
}
function OnboardingQuestsComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 27)(2, "mat-icon");
    \u0275\u0275text(3, "emoji_events");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 28);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 29);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 2, "home.onboarding.quests.allDoneTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 4, "home.onboarding.quests.allDoneBody"));
  }
}
function OnboardingQuestsComponent_Conditional_35_For_5_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 26);
    \u0275\u0275text(1, "warning");
    \u0275\u0275elementEnd();
  }
}
function OnboardingQuestsComponent_Conditional_35_For_5_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 26);
    \u0275\u0275text(1, "play_circle");
    \u0275\u0275elementEnd();
  }
}
function OnboardingQuestsComponent_Conditional_35_For_5_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 26);
    \u0275\u0275text(1, "radio_button_unchecked");
    \u0275\u0275elementEnd();
  }
}
function OnboardingQuestsComponent_Conditional_35_For_5_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 40);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "home.onboarding.quests.activeQuest"), " ");
  }
}
function OnboardingQuestsComponent_Conditional_35_For_5_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "home.onboarding.statusLabels." + task_r4.status), " ");
  }
}
function OnboardingQuestsComponent_Conditional_35_For_5_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 42);
  }
}
function OnboardingQuestsComponent_Conditional_35_For_5_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 45);
    \u0275\u0275listener("click", function OnboardingQuestsComponent_Conditional_35_For_5_Conditional_20_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.onStartKyc());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "home.onboarding.explanationModal.verifyIdentity"), " ");
  }
}
function OnboardingQuestsComponent_Conditional_35_For_5_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 44);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("routerLink", ctx_r0.taskLink()(task_r4.taskId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "home.onboarding.completeTask"), " ");
  }
}
function OnboardingQuestsComponent_Conditional_35_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 33)(1, "div", 34)(2, "span", 35);
    \u0275\u0275template(3, OnboardingQuestsComponent_Conditional_35_For_5_Conditional_3_Template, 2, 0, "mat-icon", 26)(4, OnboardingQuestsComponent_Conditional_35_For_5_Conditional_4_Template, 2, 0, "mat-icon", 26)(5, OnboardingQuestsComponent_Conditional_35_For_5_Conditional_5_Template, 2, 0, "mat-icon", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 36);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 37);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275listener("click", function OnboardingQuestsComponent_Conditional_35_For_5_Template_button_click_9_listener() {
      const task_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onOpenExplanation(task_r4));
    });
    \u0275\u0275elementStart(11, "mat-icon", 26);
    \u0275\u0275text(12, "help_outline");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "div", 38)(14, "span", 39);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, OnboardingQuestsComponent_Conditional_35_For_5_Conditional_17_Template, 3, 3, "span", 40)(18, OnboardingQuestsComponent_Conditional_35_For_5_Conditional_18_Template, 3, 3, "span", 41)(19, OnboardingQuestsComponent_Conditional_35_For_5_Conditional_19_Template, 1, 0, "mat-spinner", 42)(20, OnboardingQuestsComponent_Conditional_35_For_5_Conditional_20_Template, 3, 3, "button", 43)(21, OnboardingQuestsComponent_Conditional_35_For_5_Conditional_21_Template, 3, 4, "a", 44);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const task_r4 = ctx.$implicit;
    const \u0275$index_102_r6 = ctx.$index;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("--quest-row-index", \u0275$index_102_r6);
    \u0275\u0275classProp("quest-row--active", \u0275$index_102_r6 === 0);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("data-status", task_r4.status);
    \u0275\u0275advance();
    \u0275\u0275conditional(task_r4.status === "STUCK" ? 3 : task_r4.status === "STARTED" || task_r4.status === "VISITED" ? 4 : 5);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 11, "home.onboarding.tasks." + task_r4.taskId), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("title", \u0275\u0275pipeBind1(10, 13, "home.onboarding.explanationModal.helpTooltip"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 15, "home.onboarding.taskReward"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(\u0275$index_102_r6 === 0 ? 17 : 18);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.verifyingTaskId() === task_r4.taskId ? 19 : task_r4.taskId === "complete_kyc" ? 20 : 21);
  }
}
function OnboardingQuestsComponent_Conditional_35_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 32);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "home.onboarding.quests.moreQuests", \u0275\u0275pureFunction1(4, _c02, ctx_r0.hiddenQuestCount())), " ");
  }
}
function OnboardingQuestsComponent_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "p", 30);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(4, OnboardingQuestsComponent_Conditional_35_For_5_Template, 22, 17, "article", 31, _forTrack0);
    \u0275\u0275template(6, OnboardingQuestsComponent_Conditional_35_Conditional_6_Template, 3, 6, "p", 32);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "home.onboarding.quests.nextUp"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.nextQuests());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.hiddenQuestCount() > 0 ? 6 : -1);
  }
}
function OnboardingQuestsComponent_Conditional_36_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 51)(1, "mat-icon", 26);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 37);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275listener("click", function OnboardingQuestsComponent_Conditional_36_Conditional_9_For_2_Template_button_click_6_listener() {
      const task_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.onOpenExplanation(task_r9));
    });
    \u0275\u0275elementStart(8, "mat-icon", 26);
    \u0275\u0275text(9, "help_outline");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const task_r9 = ctx.$implicit;
    const \u0275$index_183_r10 = ctx.$index;
    \u0275\u0275styleProp("--quest-row-index", \u0275$index_183_r10);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 4, "home.onboarding.tasks." + task_r9.taskId));
    \u0275\u0275advance(2);
    \u0275\u0275property("title", \u0275\u0275pipeBind1(7, 6, "home.onboarding.explanationModal.helpTooltip"));
  }
}
function OnboardingQuestsComponent_Conditional_36_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 49);
    \u0275\u0275repeaterCreate(1, OnboardingQuestsComponent_Conditional_36_Conditional_9_For_2_Template, 10, 8, "li", 50, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.completedQuests());
  }
}
function OnboardingQuestsComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23)(1, "button", 46);
    \u0275\u0275listener("click", function OnboardingQuestsComponent_Conditional_36_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleCompleted());
    });
    \u0275\u0275elementStart(2, "mat-icon", 47);
    \u0275\u0275text(3, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-icon", 48);
    \u0275\u0275text(8, " expand_more ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, OnboardingQuestsComponent_Conditional_36_Conditional_9_Template, 3, 0, "ul", 49);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(6, 4, "home.onboarding.quests.completedCount", \u0275\u0275pureFunction1(7, _c02, ctx_r0.completedCount())), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("quest-completed__chevron--open", ctx_r0.completedExpanded());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.completedExpanded() ? 9 : -1);
  }
}
var NEXT_UP_LIMIT = 3;
var RING_CIRCUMFERENCE = 2 * Math.PI * 34;
var MILESTONES = [25, 50, 75, 100];
var OnboardingQuestsComponent = class _OnboardingQuestsComponent {
  constructor() {
    this.onboarding = input(null);
    this.verifyingTaskId = input(null);
    this.verificationError = input(null);
    this.taskLink = input.required();
    this.openExplanation = output();
    this.startKyc = output();
    this.ringCircumference = RING_CIRCUMFERENCE;
    this.milestones = MILESTONES;
    this.completedExpanded = signal(false);
    this.tasks = computed(() => this.onboarding()?.tasks ?? []);
    this.completedQuests = computed(() => this.tasks().filter((task) => task.status === "COMPLETED"));
    this.openQuests = computed(() => this.tasks().filter((task) => task.status !== "COMPLETED"));
    this.nextQuests = computed(() => this.openQuests().slice(0, NEXT_UP_LIMIT));
    this.hiddenQuestCount = computed(() => Math.max(0, this.openQuests().length - NEXT_UP_LIMIT));
    this.completedCount = computed(() => this.completedQuests().length);
    this.totalCount = computed(() => this.tasks().length);
    this.progressPercentage = computed(() => {
      const total = this.totalCount();
      if (!total)
        return 0;
      return this.completedCount() / total * 100;
    });
    this.allQuestsComplete = computed(() => this.totalCount() > 0 && this.openQuests().length === 0);
    this.totalRewarded = computed(() => this.onboarding()?.totalRewardedAmount ?? 0);
    this.isActivated = computed(() => this.onboarding()?.isActivated ?? false);
    this.ringOffset = computed(() => RING_CIRCUMFERENCE - this.progressPercentage() / 100 * RING_CIRCUMFERENCE);
  }
  /**
   * True once the checklist has passed the given milestone percentage.
   */
  isMilestoneReached(milestone) {
    return this.progressPercentage() >= milestone;
  }
  toggleCompleted() {
    this.completedExpanded.update((expanded) => !expanded);
  }
  onOpenExplanation(task) {
    this.openExplanation.emit({ taskId: task.taskId, status: task.status });
  }
  onStartKyc() {
    this.startKyc.emit();
  }
  static {
    this.\u0275fac = function OnboardingQuestsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _OnboardingQuestsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OnboardingQuestsComponent, selectors: [["app-onboarding-quests"]], inputs: { onboarding: [1, "onboarding"], verifyingTaskId: [1, "verifyingTaskId"], verificationError: [1, "verificationError"], taskLink: [1, "taskLink"] }, outputs: { openExplanation: "openExplanation", startKyc: "startKyc" }, decls: 37, vars: 22, consts: [[1, "quest-card"], [1, "quest-card__header"], [1, "quest-ring-wrap"], ["viewBox", "0 0 80 80", "aria-hidden", "true", 1, "quest-ring"], ["cx", "40", "cy", "40", "r", "34", 1, "quest-ring__track"], ["cx", "40", "cy", "40", "r", "34", 1, "quest-ring__fill"], [1, "quest-ring__value"], [1, "quest-ring__total"], [1, "quest-card__intro"], [1, "quest-card__title"], [1, "quest-card__meta"], [1, "quest-reward"], [1, "icon-size-5"], [1, "quest-reward__amount"], [1, "quest-reward__note"], [1, "quest-track"], [1, "quest-track__bar"], [1, "quest-track__fill"], [1, "quest-track__markers"], [1, "quest-marker", 3, "quest-marker--reached", "left"], [1, "quest-error"], [1, "quest-trophy"], [1, "quest-list"], [1, "quest-completed"], [1, "quest-marker"], [1, "icon-size-3"], [1, "icon-size-4"], [1, "quest-trophy__badge"], [1, "quest-trophy__title"], [1, "quest-trophy__body"], [1, "quest-list__label"], [1, "quest-row", 3, "quest-row--active", "--quest-row-index"], [1, "quest-list__more"], [1, "quest-row"], [1, "quest-row__head"], [1, "quest-row__status"], [1, "quest-row__title"], ["type", "button", 1, "quest-row__help", 3, "click", "title"], [1, "quest-row__foot"], [1, "quest-chip"], [1, "quest-chip", "quest-chip--active"], [1, "quest-row__status-label"], ["diameter", "18", 1, "quest-row__spinner"], ["type", "button", 1, "quest-row__cta"], [1, "quest-row__cta", 3, "routerLink"], ["type", "button", 1, "quest-row__cta", 3, "click"], ["type", "button", 1, "quest-completed__toggle", 3, "click"], [1, "icon-size-4", "quest-completed__check"], [1, "icon-size-4", "quest-completed__chevron"], [1, "quest-completed__list"], [1, "quest-done-row", 3, "--quest-row-index"], [1, "quest-done-row"]], template: function OnboardingQuestsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "header", 1)(2, "div", 2);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(3, "svg", 3);
        \u0275\u0275element(4, "circle", 4)(5, "circle", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(6, "span", 6)(7, "strong");
        \u0275\u0275text(8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "span", 7);
        \u0275\u0275text(10);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(11, "div", 8)(12, "h2", 9);
        \u0275\u0275text(13);
        \u0275\u0275pipe(14, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "p", 10);
        \u0275\u0275template(16, OnboardingQuestsComponent_Conditional_16_Template, 2, 3)(17, OnboardingQuestsComponent_Conditional_17_Template, 2, 6);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(18, "div", 11)(19, "mat-icon", 12);
        \u0275\u0275text(20, "savings");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "span", 13);
        \u0275\u0275text(22);
        \u0275\u0275pipe(23, "number");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(24, "span", 14);
        \u0275\u0275template(25, OnboardingQuestsComponent_Conditional_25_Template, 3, 9)(26, OnboardingQuestsComponent_Conditional_26_Template, 3, 9);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(27, "div", 15)(28, "div", 16);
        \u0275\u0275element(29, "div", 17);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "div", 18);
        \u0275\u0275repeaterCreate(31, OnboardingQuestsComponent_For_32_Template, 4, 11, "span", 19, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(33, OnboardingQuestsComponent_Conditional_33_Template, 6, 3, "div", 20)(34, OnboardingQuestsComponent_Conditional_34_Template, 10, 6, "div", 21)(35, OnboardingQuestsComponent_Conditional_35_Template, 7, 4, "div", 22)(36, OnboardingQuestsComponent_Conditional_36_Template, 10, 9, "div", 23);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275classProp("quest-card--complete", ctx.allQuestsComplete());
        \u0275\u0275advance(5);
        \u0275\u0275styleProp("stroke-dasharray", ctx.ringCircumference)("stroke-dashoffset", ctx.ringOffset());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.completedCount());
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("/", ctx.totalCount(), "");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 17, "home.onboarding.title"));
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.allQuestsComplete() ? 16 : 17);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1("$", \u0275\u0275pipeBind2(23, 19, ctx.totalRewarded(), "1.2-2"), " USD");
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.isActivated() ? 25 : 26);
        \u0275\u0275advance(4);
        \u0275\u0275styleProp("width", ctx.progressPercentage(), "%");
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.milestones);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.verificationError() ? 33 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.allQuestsComplete() ? 34 : 35);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.completedCount() > 0 ? 36 : -1);
      }
    }, dependencies: [
      CommonModule,
      DecimalPipe,
      MatIconModule,
      MatIcon,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      RouterLink,
      TranslocoModule,
      TranslocoPipe
    ], styles: ['@charset "UTF-8";\n\n/* src/app/modules/home/onboarding-quests/onboarding-quests.component.scss */\n.quest-card {\n  --quest-surface: #ffffff;\n  --quest-well: #fafafa;\n  --quest-border: rgba(228, 228, 231, 0.85);\n  --quest-hairline: rgba(228, 228, 231, 0.8);\n  --quest-title: #18181b;\n  --quest-text: #3f3f46;\n  --quest-muted: #71717a;\n  --quest-faint: #a1a1aa;\n  --quest-obsidian: #18181b;\n  --quest-obsidian-hover: #27272a;\n  --quest-obsidian-ink: #ffffff;\n  --quest-accent: #4f46e5;\n  --quest-accent-border: rgba(199, 210, 254, 0.9);\n  --quest-accent-soft: rgba(238, 242, 255, 0.85);\n  --quest-track: #e4e4e7;\n  --quest-success: #059669;\n  --quest-success-border: rgba(167, 243, 208, 0.9);\n  --quest-success-soft: rgba(16, 185, 129, 0.12);\n  --quest-danger: #e11d48;\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  padding: 1.25rem;\n  border: 1px solid var(--quest-border);\n  border-radius: 16px;\n  background: var(--quest-surface);\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n}\n.dark .quest-card {\n  --quest-surface: rgba(24, 24, 27, 0.9);\n  --quest-well: rgba(9, 9, 11, 0.55);\n  --quest-border: #27272a;\n  --quest-hairline: rgba(63, 63, 70, 0.7);\n  --quest-title: #fafafa;\n  --quest-text: #d4d4d8;\n  --quest-muted: #a1a1aa;\n  --quest-faint: #71717a;\n  --quest-obsidian: #f4f4f5;\n  --quest-obsidian-hover: #ffffff;\n  --quest-obsidian-ink: #18181b;\n  --quest-accent: #818cf8;\n  --quest-accent-border: rgba(55, 48, 163, 0.65);\n  --quest-accent-soft: rgba(30, 27, 75, 0.45);\n  --quest-track: #27272a;\n  --quest-success: #34d399;\n  --quest-success-border: rgba(6, 95, 70, 0.7);\n  --quest-success-soft: rgba(16, 185, 129, 0.16);\n  --quest-danger: #fb7185;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.quest-card--complete {\n  border-color: var(--quest-success-border);\n}\n.quest-card__header {\n  display: flex;\n  align-items: center;\n  gap: 0.875rem;\n}\n.quest-ring-wrap {\n  position: relative;\n  flex-shrink: 0;\n  width: 72px;\n  height: 72px;\n}\n.quest-ring {\n  width: 100%;\n  height: 100%;\n  transform: rotate(-90deg);\n}\n.quest-ring__track {\n  fill: none;\n  stroke: var(--quest-track);\n  stroke-width: 7;\n}\n.quest-ring__fill {\n  fill: none;\n  stroke: var(--quest-obsidian);\n  stroke-width: 7;\n  stroke-linecap: round;\n  transition: stroke-dashoffset 900ms cubic-bezier(0.22, 1, 0.36, 1);\n}\n.quest-card--complete .quest-ring__fill {\n  stroke: var(--quest-success);\n}\n.quest-ring__value {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: baseline;\n  justify-content: center;\n  color: var(--quest-title);\n  font-size: 1.05rem;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n  line-height: 72px;\n}\n.quest-ring__total {\n  color: var(--quest-faint);\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.quest-card__intro {\n  min-width: 0;\n}\n.quest-card__title {\n  margin: 0;\n  color: var(--quest-title);\n  font-size: 0.9375rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  line-height: 1.25;\n}\n.quest-card__meta {\n  margin: 0.25rem 0 0;\n  color: var(--quest-muted);\n  font-size: 0.75rem;\n  font-variant-numeric: tabular-nums;\n  line-height: 1.35;\n}\n.quest-reward {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.25rem 0.5rem;\n  padding: 0.625rem 0.75rem;\n  border: 1px solid var(--quest-hairline);\n  border-radius: 12px;\n  background: var(--quest-well);\n}\n.quest-reward .mat-icon {\n  color: var(--quest-success);\n}\n.quest-reward__amount {\n  color: var(--quest-success);\n  font-size: 1rem;\n  font-weight: 700;\n  letter-spacing: -0.015em;\n  font-variant-numeric: tabular-nums;\n}\n.quest-reward__note {\n  flex: 1 1 100%;\n  color: var(--quest-muted);\n  font-size: 0.6875rem;\n  line-height: 1.35;\n}\n.quest-track {\n  position: relative;\n  padding-bottom: 0.5rem;\n}\n.quest-track__bar {\n  height: 7px;\n  border-radius: 9999px;\n  background: var(--quest-track);\n  overflow: hidden;\n}\n.quest-track__fill {\n  height: 100%;\n  border-radius: 9999px;\n  background: var(--quest-obsidian);\n  transition: width 900ms cubic-bezier(0.22, 1, 0.36, 1);\n}\n.quest-card--complete .quest-track__fill {\n  background: var(--quest-success);\n}\n.quest-track__markers {\n  position: absolute;\n  inset: 0 0 auto 0;\n  height: 7px;\n}\n.quest-marker {\n  position: absolute;\n  top: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 18px;\n  height: 18px;\n  border: 2px solid var(--quest-surface);\n  border-radius: 9999px;\n  background: var(--quest-track);\n  color: var(--quest-faint);\n  transform: translate(-50%, -50%);\n  transition:\n    background-color 300ms ease,\n    color 300ms ease,\n    transform 300ms ease;\n}\n.quest-marker .mat-icon {\n  width: 10px;\n  height: 10px;\n  font-size: 10px;\n  line-height: 10px;\n}\n.quest-marker--reached {\n  background: var(--quest-success);\n  color: #ffffff;\n  transform: translate(-50%, -50%) scale(1.06);\n}\n.dark .quest-marker--reached {\n  color: #09090b;\n}\n.quest-error {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.5rem 0.75rem;\n  border: 1px solid rgba(254, 205, 211, 0.9);\n  border-radius: 10px;\n  background: #fff1f2;\n  color: #be123c;\n  font-size: 0.75rem;\n}\n.quest-error .mat-icon {\n  color: #e11d48;\n}\n.dark .quest-error {\n  background: rgba(76, 5, 25, 0.45);\n  border-color: rgba(159, 18, 57, 0.65);\n  color: #fda4af;\n}\n.dark .quest-error .mat-icon {\n  color: #fb7185;\n}\n.quest-list {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.quest-list__label {\n  margin: 0;\n  color: var(--quest-muted);\n  font-size: 0.6875rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.quest-list__more {\n  margin: 0.125rem 0 0;\n  color: var(--quest-muted);\n  font-size: 0.6875rem;\n  font-variant-numeric: tabular-nums;\n  text-align: center;\n}\n.quest-row {\n  padding: 0.75rem;\n  border: 1px solid var(--quest-hairline);\n  border-radius: 12px;\n  background: var(--quest-well);\n  animation: quest-row-in 420ms cubic-bezier(0.22, 1, 0.36, 1) backwards;\n  animation-delay: calc(var(--quest-row-index, 0) * 70ms);\n  transition: border-color 180ms ease, background-color 180ms ease;\n}\n.quest-row:hover {\n  border-color: #d4d4d8;\n}\n.dark .quest-row:hover {\n  border-color: #3f3f46;\n}\n.quest-row--active {\n  border-color: var(--quest-accent-border);\n  background:\n    linear-gradient(\n      90deg,\n      rgba(238, 242, 255, 0.85) 0%,\n      rgba(239, 246, 255, 0.65) 55%,\n      #ffffff 100%);\n}\n.quest-row--active:hover {\n  border-color: var(--quest-accent);\n}\n.dark .quest-row--active {\n  border-color: var(--quest-accent-border);\n  background:\n    linear-gradient(\n      90deg,\n      rgba(30, 27, 75, 0.45) 0%,\n      rgba(15, 23, 42, 0.85) 55%,\n      rgba(24, 24, 27, 0.9) 100%);\n}\n.dark .quest-row--active:hover {\n  border-color: var(--quest-accent);\n}\n.quest-row__head {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.5rem;\n}\n.quest-row__status {\n  flex-shrink: 0;\n  color: var(--quest-faint);\n}\n.quest-row__status[data-status=STUCK] {\n  color: var(--quest-danger);\n}\n.quest-row__status[data-status=STARTED],\n.quest-row__status[data-status=VISITED] {\n  color: var(--quest-accent);\n}\n.quest-row__title {\n  flex: 1;\n  margin: 0;\n  color: var(--quest-title);\n  font-size: 0.8125rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.quest-row__help {\n  display: flex;\n  flex-shrink: 0;\n  align-items: center;\n  justify-content: center;\n  width: 20px;\n  height: 20px;\n  border: 0;\n  border-radius: 9999px;\n  background: transparent;\n  color: var(--quest-faint);\n  cursor: pointer;\n  transition: color 150ms ease;\n}\n.quest-row__help:hover {\n  color: var(--quest-title);\n}\n.quest-row__foot {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.375rem;\n  margin-top: 0.625rem;\n}\n.quest-chip {\n  padding: 0.125rem 0.45rem;\n  border-radius: 6px;\n  background: var(--quest-success-soft);\n  color: var(--quest-success);\n  font-size: 0.625rem;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n}\n.quest-chip--active {\n  background: var(--quest-accent-soft);\n  color: var(--quest-accent);\n}\n.quest-row__status-label {\n  color: var(--quest-muted);\n  font-size: 0.6875rem;\n}\n.quest-row__spinner {\n  margin-left: auto;\n}\n.quest-row__cta {\n  margin-left: auto;\n  padding: 0.32rem 0.72rem;\n  border: 0;\n  border-radius: 8px;\n  background: var(--quest-obsidian);\n  color: var(--quest-obsidian-ink);\n  font-family: inherit;\n  font-size: 0.6875rem;\n  font-weight: 600;\n  text-decoration: none;\n  white-space: nowrap;\n  cursor: pointer;\n  transition: background-color 150ms ease;\n}\n.quest-row__cta:hover {\n  background: var(--quest-obsidian-hover);\n  text-decoration: none;\n}\n.quest-trophy {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 1rem 0.75rem;\n  border: 1px solid var(--quest-success-border);\n  border-radius: 12px;\n  background: var(--quest-success-soft);\n  text-align: center;\n}\n.quest-trophy__badge {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  background: var(--quest-success);\n  color: #ffffff;\n  animation: quest-trophy-pop 620ms cubic-bezier(0.34, 1.56, 0.64, 1) backwards;\n}\n.dark .quest-trophy__badge {\n  color: #09090b;\n}\n.quest-trophy__title {\n  margin: 0;\n  color: var(--quest-title);\n  font-size: 0.875rem;\n  font-weight: 600;\n}\n.quest-trophy__body {\n  margin: 0;\n  color: var(--quest-muted);\n  font-size: 0.75rem;\n  line-height: 1.4;\n}\n.quest-completed {\n  padding-top: 0.75rem;\n  border-top: 1px solid var(--quest-hairline);\n}\n.quest-completed__toggle {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  width: 100%;\n  padding: 0.375rem 0.25rem;\n  border: 0;\n  border-radius: 8px;\n  background: transparent;\n  color: var(--quest-text);\n  font-family: inherit;\n  font-size: 0.75rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: color 150ms ease;\n}\n.quest-completed__toggle:hover {\n  color: var(--quest-title);\n}\n.quest-completed__check {\n  color: var(--quest-success);\n}\n.quest-completed__chevron {\n  margin-left: auto;\n  color: var(--quest-faint);\n  transition: transform 200ms ease;\n}\n.quest-completed__chevron--open {\n  transform: rotate(180deg);\n}\n.quest-completed__list {\n  display: flex;\n  flex-direction: column;\n  gap: 0.125rem;\n  margin: 0.25rem 0 0;\n  padding: 0;\n  list-style: none;\n}\n.quest-done-row {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.375rem 0.25rem;\n  color: var(--quest-muted);\n  font-size: 0.75rem;\n  line-height: 1.3;\n  animation: quest-row-in 300ms ease backwards;\n  animation-delay: calc(var(--quest-row-index, 0) * 35ms);\n}\n.quest-done-row .mat-icon {\n  flex-shrink: 0;\n  color: var(--quest-success);\n}\n.quest-done-row span {\n  flex: 1;\n}\n@keyframes quest-row-in {\n  from {\n    opacity: 0;\n    transform: translateY(6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes quest-trophy-pop {\n  from {\n    opacity: 0;\n    transform: scale(0.6);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .quest-ring__fill,\n  .quest-track__fill,\n  .quest-marker,\n  .quest-completed__chevron {\n    transition: none;\n  }\n  .quest-row,\n  .quest-done-row,\n  .quest-trophy__badge {\n    animation: none;\n  }\n}\n/*# sourceMappingURL=onboarding-quests.component.css.map */\n'], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OnboardingQuestsComponent, [{
    type: Component,
    args: [{ selector: "app-onboarding-quests", standalone: true, imports: [
      CommonModule,
      MatIconModule,
      MatProgressSpinnerModule,
      RouterLink,
      TranslocoModule
    ], encapsulation: ViewEncapsulation.None, changeDetection: ChangeDetectionStrategy.OnPush, template: `<section class="quest-card" [class.quest-card--complete]="allQuestsComplete()">
    <!-- Header: progress ring, tier, rewards -->
    <header class="quest-card__header">
        <div class="quest-ring-wrap">
            <svg class="quest-ring" viewBox="0 0 80 80" aria-hidden="true">
                <circle class="quest-ring__track" cx="40" cy="40" r="34"></circle>
                <circle
                    class="quest-ring__fill"
                    cx="40"
                    cy="40"
                    r="34"
                    [style.stroke-dasharray]="ringCircumference"
                    [style.stroke-dashoffset]="ringOffset()"
                ></circle>
            </svg>
            <span class="quest-ring__value">
                <strong>{{ completedCount() }}</strong>
                <span class="quest-ring__total">/{{ totalCount() }}</span>
            </span>
        </div>

        <div class="quest-card__intro">
            <h2 class="quest-card__title">{{ 'home.onboarding.title' | transloco }}</h2>
            <p class="quest-card__meta">
                @if (allQuestsComplete()) {
                    {{ 'home.onboarding.quests.allDoneTitle' | transloco }}
                } @else {
                    {{
                        'home.onboarding.quests.questsRemaining'
                            | transloco: { count: openQuests().length }
                    }}
                }
            </p>
        </div>
    </header>

    <!-- Reward summary -->
    <div class="quest-reward">
        <mat-icon class="icon-size-5">savings</mat-icon>
        <span class="quest-reward__amount">\${{ totalRewarded() | number: '1.2-2' }} USD</span>
        <span class="quest-reward__note">
            @if (isActivated()) {
                {{
                    'home.onboarding.activated'
                        | transloco: { amount: totalRewarded() | number: '1.2-2' }
                }}
            } @else {
                {{
                    'home.onboarding.pendingApproval'
                        | transloco: { amount: totalRewarded() | number: '1.2-2' }
                }}
            }
        </span>
    </div>

    <!-- Milestone track -->
    <div class="quest-track">
        <div class="quest-track__bar">
            <div class="quest-track__fill" [style.width.%]="progressPercentage()"></div>
        </div>
        <div class="quest-track__markers">
            @for (milestone of milestones; track milestone) {
                <span
                    class="quest-marker"
                    [class.quest-marker--reached]="isMilestoneReached(milestone)"
                    [style.left.%]="milestone"
                    [attr.aria-label]="
                        'home.onboarding.quests.milestoneReached' | transloco: { value: milestone }
                    "
                >
                    <mat-icon class="icon-size-3">
                        {{ milestone === 100 ? 'emoji_events' : 'star' }}
                    </mat-icon>
                </span>
            }
        </div>
    </div>

    @if (verificationError()) {
        <div class="quest-error">
            <mat-icon class="icon-size-4">error</mat-icon>
            <span>{{ 'home.onboarding.failedVerification' | transloco }}</span>
        </div>
    }

    @if (allQuestsComplete()) {
        <!-- Trophy summary replaces the quest list once everything is done -->
        <div class="quest-trophy">
            <div class="quest-trophy__badge">
                <mat-icon>emoji_events</mat-icon>
            </div>
            <p class="quest-trophy__title">{{ 'home.onboarding.quests.allDoneTitle' | transloco }}</p>
            <p class="quest-trophy__body">{{ 'home.onboarding.quests.allDoneBody' | transloco }}</p>
        </div>
    } @else {
        <div class="quest-list">
            <p class="quest-list__label">{{ 'home.onboarding.quests.nextUp' | transloco }}</p>

            @for (task of nextQuests(); track task.taskId; let first = $first, i = $index) {
                <article
                    class="quest-row"
                    [class.quest-row--active]="first"
                    [style.--quest-row-index]="i"
                >
                    <div class="quest-row__head">
                        <span class="quest-row__status" [attr.data-status]="task.status">
                            @if (task.status === 'STUCK') {
                                <mat-icon class="icon-size-4">warning</mat-icon>
                            } @else if (task.status === 'STARTED' || task.status === 'VISITED') {
                                <mat-icon class="icon-size-4">play_circle</mat-icon>
                            } @else {
                                <mat-icon class="icon-size-4">radio_button_unchecked</mat-icon>
                            }
                        </span>

                        <p class="quest-row__title">
                            {{ 'home.onboarding.tasks.' + task.taskId | transloco }}
                        </p>

                        <button
                            type="button"
                            class="quest-row__help"
                            (click)="onOpenExplanation(task)"
                            [title]="'home.onboarding.explanationModal.helpTooltip' | transloco"
                        >
                            <mat-icon class="icon-size-4">help_outline</mat-icon>
                        </button>
                    </div>

                    <div class="quest-row__foot">
                        <span class="quest-chip">{{ 'home.onboarding.taskReward' | transloco }}</span>

                        @if (first) {
                            <span class="quest-chip quest-chip--active">
                                {{ 'home.onboarding.quests.activeQuest' | transloco }}
                            </span>
                        } @else {
                            <span class="quest-row__status-label">
                                {{ 'home.onboarding.statusLabels.' + task.status | transloco }}
                            </span>
                        }

                        @if (verifyingTaskId() === task.taskId) {
                            <mat-spinner class="quest-row__spinner" diameter="18"></mat-spinner>
                        } @else if (task.taskId === 'complete_kyc') {
                            <button type="button" class="quest-row__cta" (click)="onStartKyc()">
                                {{ 'home.onboarding.explanationModal.verifyIdentity' | transloco }}
                            </button>
                        } @else {
                            <a class="quest-row__cta" [routerLink]="taskLink()(task.taskId)">
                                {{ 'home.onboarding.completeTask' | transloco }}
                            </a>
                        }
                    </div>
                </article>
            }

            @if (hiddenQuestCount() > 0) {
                <p class="quest-list__more">
                    {{
                        'home.onboarding.quests.moreQuests'
                            | transloco: { count: hiddenQuestCount() }
                    }}
                </p>
            }
        </div>
    }

    <!-- Completed accordion -->
    @if (completedCount() > 0) {
        <div class="quest-completed">
            <button type="button" class="quest-completed__toggle" (click)="toggleCompleted()">
                <mat-icon class="icon-size-4 quest-completed__check">check_circle</mat-icon>
                <span>
                    {{
                        'home.onboarding.quests.completedCount'
                            | transloco: { count: completedCount() }
                    }}
                </span>
                <mat-icon
                    class="icon-size-4 quest-completed__chevron"
                    [class.quest-completed__chevron--open]="completedExpanded()"
                >
                    expand_more
                </mat-icon>
            </button>

            @if (completedExpanded()) {
                <ul class="quest-completed__list">
                    @for (task of completedQuests(); track task.taskId; let i = $index) {
                        <li class="quest-done-row" [style.--quest-row-index]="i">
                            <mat-icon class="icon-size-4">check_circle</mat-icon>
                            <span>{{ 'home.onboarding.tasks.' + task.taskId | transloco }}</span>
                            <button
                                type="button"
                                class="quest-row__help"
                                (click)="onOpenExplanation(task)"
                                [title]="'home.onboarding.explanationModal.helpTooltip' | transloco"
                            >
                                <mat-icon class="icon-size-4">help_outline</mat-icon>
                            </button>
                        </li>
                    }
                </ul>
            }
        </div>
    }
</section>
`, styles: ['@charset "UTF-8";\n\n/* src/app/modules/home/onboarding-quests/onboarding-quests.component.scss */\n.quest-card {\n  --quest-surface: #ffffff;\n  --quest-well: #fafafa;\n  --quest-border: rgba(228, 228, 231, 0.85);\n  --quest-hairline: rgba(228, 228, 231, 0.8);\n  --quest-title: #18181b;\n  --quest-text: #3f3f46;\n  --quest-muted: #71717a;\n  --quest-faint: #a1a1aa;\n  --quest-obsidian: #18181b;\n  --quest-obsidian-hover: #27272a;\n  --quest-obsidian-ink: #ffffff;\n  --quest-accent: #4f46e5;\n  --quest-accent-border: rgba(199, 210, 254, 0.9);\n  --quest-accent-soft: rgba(238, 242, 255, 0.85);\n  --quest-track: #e4e4e7;\n  --quest-success: #059669;\n  --quest-success-border: rgba(167, 243, 208, 0.9);\n  --quest-success-soft: rgba(16, 185, 129, 0.12);\n  --quest-danger: #e11d48;\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  padding: 1.25rem;\n  border: 1px solid var(--quest-border);\n  border-radius: 16px;\n  background: var(--quest-surface);\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n}\n.dark .quest-card {\n  --quest-surface: rgba(24, 24, 27, 0.9);\n  --quest-well: rgba(9, 9, 11, 0.55);\n  --quest-border: #27272a;\n  --quest-hairline: rgba(63, 63, 70, 0.7);\n  --quest-title: #fafafa;\n  --quest-text: #d4d4d8;\n  --quest-muted: #a1a1aa;\n  --quest-faint: #71717a;\n  --quest-obsidian: #f4f4f5;\n  --quest-obsidian-hover: #ffffff;\n  --quest-obsidian-ink: #18181b;\n  --quest-accent: #818cf8;\n  --quest-accent-border: rgba(55, 48, 163, 0.65);\n  --quest-accent-soft: rgba(30, 27, 75, 0.45);\n  --quest-track: #27272a;\n  --quest-success: #34d399;\n  --quest-success-border: rgba(6, 95, 70, 0.7);\n  --quest-success-soft: rgba(16, 185, 129, 0.16);\n  --quest-danger: #fb7185;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.quest-card--complete {\n  border-color: var(--quest-success-border);\n}\n.quest-card__header {\n  display: flex;\n  align-items: center;\n  gap: 0.875rem;\n}\n.quest-ring-wrap {\n  position: relative;\n  flex-shrink: 0;\n  width: 72px;\n  height: 72px;\n}\n.quest-ring {\n  width: 100%;\n  height: 100%;\n  transform: rotate(-90deg);\n}\n.quest-ring__track {\n  fill: none;\n  stroke: var(--quest-track);\n  stroke-width: 7;\n}\n.quest-ring__fill {\n  fill: none;\n  stroke: var(--quest-obsidian);\n  stroke-width: 7;\n  stroke-linecap: round;\n  transition: stroke-dashoffset 900ms cubic-bezier(0.22, 1, 0.36, 1);\n}\n.quest-card--complete .quest-ring__fill {\n  stroke: var(--quest-success);\n}\n.quest-ring__value {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: baseline;\n  justify-content: center;\n  color: var(--quest-title);\n  font-size: 1.05rem;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n  line-height: 72px;\n}\n.quest-ring__total {\n  color: var(--quest-faint);\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.quest-card__intro {\n  min-width: 0;\n}\n.quest-card__title {\n  margin: 0;\n  color: var(--quest-title);\n  font-size: 0.9375rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  line-height: 1.25;\n}\n.quest-card__meta {\n  margin: 0.25rem 0 0;\n  color: var(--quest-muted);\n  font-size: 0.75rem;\n  font-variant-numeric: tabular-nums;\n  line-height: 1.35;\n}\n.quest-reward {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.25rem 0.5rem;\n  padding: 0.625rem 0.75rem;\n  border: 1px solid var(--quest-hairline);\n  border-radius: 12px;\n  background: var(--quest-well);\n}\n.quest-reward .mat-icon {\n  color: var(--quest-success);\n}\n.quest-reward__amount {\n  color: var(--quest-success);\n  font-size: 1rem;\n  font-weight: 700;\n  letter-spacing: -0.015em;\n  font-variant-numeric: tabular-nums;\n}\n.quest-reward__note {\n  flex: 1 1 100%;\n  color: var(--quest-muted);\n  font-size: 0.6875rem;\n  line-height: 1.35;\n}\n.quest-track {\n  position: relative;\n  padding-bottom: 0.5rem;\n}\n.quest-track__bar {\n  height: 7px;\n  border-radius: 9999px;\n  background: var(--quest-track);\n  overflow: hidden;\n}\n.quest-track__fill {\n  height: 100%;\n  border-radius: 9999px;\n  background: var(--quest-obsidian);\n  transition: width 900ms cubic-bezier(0.22, 1, 0.36, 1);\n}\n.quest-card--complete .quest-track__fill {\n  background: var(--quest-success);\n}\n.quest-track__markers {\n  position: absolute;\n  inset: 0 0 auto 0;\n  height: 7px;\n}\n.quest-marker {\n  position: absolute;\n  top: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 18px;\n  height: 18px;\n  border: 2px solid var(--quest-surface);\n  border-radius: 9999px;\n  background: var(--quest-track);\n  color: var(--quest-faint);\n  transform: translate(-50%, -50%);\n  transition:\n    background-color 300ms ease,\n    color 300ms ease,\n    transform 300ms ease;\n}\n.quest-marker .mat-icon {\n  width: 10px;\n  height: 10px;\n  font-size: 10px;\n  line-height: 10px;\n}\n.quest-marker--reached {\n  background: var(--quest-success);\n  color: #ffffff;\n  transform: translate(-50%, -50%) scale(1.06);\n}\n.dark .quest-marker--reached {\n  color: #09090b;\n}\n.quest-error {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.5rem 0.75rem;\n  border: 1px solid rgba(254, 205, 211, 0.9);\n  border-radius: 10px;\n  background: #fff1f2;\n  color: #be123c;\n  font-size: 0.75rem;\n}\n.quest-error .mat-icon {\n  color: #e11d48;\n}\n.dark .quest-error {\n  background: rgba(76, 5, 25, 0.45);\n  border-color: rgba(159, 18, 57, 0.65);\n  color: #fda4af;\n}\n.dark .quest-error .mat-icon {\n  color: #fb7185;\n}\n.quest-list {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.quest-list__label {\n  margin: 0;\n  color: var(--quest-muted);\n  font-size: 0.6875rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.quest-list__more {\n  margin: 0.125rem 0 0;\n  color: var(--quest-muted);\n  font-size: 0.6875rem;\n  font-variant-numeric: tabular-nums;\n  text-align: center;\n}\n.quest-row {\n  padding: 0.75rem;\n  border: 1px solid var(--quest-hairline);\n  border-radius: 12px;\n  background: var(--quest-well);\n  animation: quest-row-in 420ms cubic-bezier(0.22, 1, 0.36, 1) backwards;\n  animation-delay: calc(var(--quest-row-index, 0) * 70ms);\n  transition: border-color 180ms ease, background-color 180ms ease;\n}\n.quest-row:hover {\n  border-color: #d4d4d8;\n}\n.dark .quest-row:hover {\n  border-color: #3f3f46;\n}\n.quest-row--active {\n  border-color: var(--quest-accent-border);\n  background:\n    linear-gradient(\n      90deg,\n      rgba(238, 242, 255, 0.85) 0%,\n      rgba(239, 246, 255, 0.65) 55%,\n      #ffffff 100%);\n}\n.quest-row--active:hover {\n  border-color: var(--quest-accent);\n}\n.dark .quest-row--active {\n  border-color: var(--quest-accent-border);\n  background:\n    linear-gradient(\n      90deg,\n      rgba(30, 27, 75, 0.45) 0%,\n      rgba(15, 23, 42, 0.85) 55%,\n      rgba(24, 24, 27, 0.9) 100%);\n}\n.dark .quest-row--active:hover {\n  border-color: var(--quest-accent);\n}\n.quest-row__head {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.5rem;\n}\n.quest-row__status {\n  flex-shrink: 0;\n  color: var(--quest-faint);\n}\n.quest-row__status[data-status=STUCK] {\n  color: var(--quest-danger);\n}\n.quest-row__status[data-status=STARTED],\n.quest-row__status[data-status=VISITED] {\n  color: var(--quest-accent);\n}\n.quest-row__title {\n  flex: 1;\n  margin: 0;\n  color: var(--quest-title);\n  font-size: 0.8125rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.quest-row__help {\n  display: flex;\n  flex-shrink: 0;\n  align-items: center;\n  justify-content: center;\n  width: 20px;\n  height: 20px;\n  border: 0;\n  border-radius: 9999px;\n  background: transparent;\n  color: var(--quest-faint);\n  cursor: pointer;\n  transition: color 150ms ease;\n}\n.quest-row__help:hover {\n  color: var(--quest-title);\n}\n.quest-row__foot {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.375rem;\n  margin-top: 0.625rem;\n}\n.quest-chip {\n  padding: 0.125rem 0.45rem;\n  border-radius: 6px;\n  background: var(--quest-success-soft);\n  color: var(--quest-success);\n  font-size: 0.625rem;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n}\n.quest-chip--active {\n  background: var(--quest-accent-soft);\n  color: var(--quest-accent);\n}\n.quest-row__status-label {\n  color: var(--quest-muted);\n  font-size: 0.6875rem;\n}\n.quest-row__spinner {\n  margin-left: auto;\n}\n.quest-row__cta {\n  margin-left: auto;\n  padding: 0.32rem 0.72rem;\n  border: 0;\n  border-radius: 8px;\n  background: var(--quest-obsidian);\n  color: var(--quest-obsidian-ink);\n  font-family: inherit;\n  font-size: 0.6875rem;\n  font-weight: 600;\n  text-decoration: none;\n  white-space: nowrap;\n  cursor: pointer;\n  transition: background-color 150ms ease;\n}\n.quest-row__cta:hover {\n  background: var(--quest-obsidian-hover);\n  text-decoration: none;\n}\n.quest-trophy {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 1rem 0.75rem;\n  border: 1px solid var(--quest-success-border);\n  border-radius: 12px;\n  background: var(--quest-success-soft);\n  text-align: center;\n}\n.quest-trophy__badge {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  background: var(--quest-success);\n  color: #ffffff;\n  animation: quest-trophy-pop 620ms cubic-bezier(0.34, 1.56, 0.64, 1) backwards;\n}\n.dark .quest-trophy__badge {\n  color: #09090b;\n}\n.quest-trophy__title {\n  margin: 0;\n  color: var(--quest-title);\n  font-size: 0.875rem;\n  font-weight: 600;\n}\n.quest-trophy__body {\n  margin: 0;\n  color: var(--quest-muted);\n  font-size: 0.75rem;\n  line-height: 1.4;\n}\n.quest-completed {\n  padding-top: 0.75rem;\n  border-top: 1px solid var(--quest-hairline);\n}\n.quest-completed__toggle {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  width: 100%;\n  padding: 0.375rem 0.25rem;\n  border: 0;\n  border-radius: 8px;\n  background: transparent;\n  color: var(--quest-text);\n  font-family: inherit;\n  font-size: 0.75rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: color 150ms ease;\n}\n.quest-completed__toggle:hover {\n  color: var(--quest-title);\n}\n.quest-completed__check {\n  color: var(--quest-success);\n}\n.quest-completed__chevron {\n  margin-left: auto;\n  color: var(--quest-faint);\n  transition: transform 200ms ease;\n}\n.quest-completed__chevron--open {\n  transform: rotate(180deg);\n}\n.quest-completed__list {\n  display: flex;\n  flex-direction: column;\n  gap: 0.125rem;\n  margin: 0.25rem 0 0;\n  padding: 0;\n  list-style: none;\n}\n.quest-done-row {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.375rem 0.25rem;\n  color: var(--quest-muted);\n  font-size: 0.75rem;\n  line-height: 1.3;\n  animation: quest-row-in 300ms ease backwards;\n  animation-delay: calc(var(--quest-row-index, 0) * 35ms);\n}\n.quest-done-row .mat-icon {\n  flex-shrink: 0;\n  color: var(--quest-success);\n}\n.quest-done-row span {\n  flex: 1;\n}\n@keyframes quest-row-in {\n  from {\n    opacity: 0;\n    transform: translateY(6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes quest-trophy-pop {\n  from {\n    opacity: 0;\n    transform: scale(0.6);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .quest-ring__fill,\n  .quest-track__fill,\n  .quest-marker,\n  .quest-completed__chevron {\n    transition: none;\n  }\n  .quest-row,\n  .quest-done-row,\n  .quest-trophy__badge {\n    animation: none;\n  }\n}\n/*# sourceMappingURL=onboarding-quests.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OnboardingQuestsComponent, { className: "OnboardingQuestsComponent", filePath: "src/app/modules/home/onboarding-quests/onboarding-quests.component.ts", lineNumber: 40 });
})();

// src/app/modules/home/onboarding-explanation-modal/onboarding-explanation-modal.component.ts
var _c03 = (a0, a1, a2, a3) => ({ "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400": a0, "bg-indigo-500/10 text-indigo-700 dark:text-indigo-400": a1, "bg-blue-500/10 text-blue-700 dark:text-blue-400": a2, "bg-rose-500/10 text-rose-700 dark:text-rose-400": a3 });
function OnboardingExplanationModalComponent_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "div", 20)(2, "mat-icon", 2);
    \u0275\u0275text(3, "code");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 21)(5, "h3", 14);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 22)(9, "span", 23);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 24);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 4, "home.onboarding.explanationModal.sectionApiReference"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction4(6, _c03, ctx_r0.techInfo.method === "POST", ctx_r0.techInfo.method === "GET", ctx_r0.techInfo.method === "PUT", ctx_r0.techInfo.method === "DELETE"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.techInfo.method, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.techInfo.endpoint);
  }
}
function OnboardingExplanationModalComponent_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275listener("click", function OnboardingExplanationModalComponent_Conditional_43_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.goToTask());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, ctx_r0.data.taskId === "complete_kyc" ? "home.onboarding.explanationModal.verifyIdentity" : "home.onboarding.explanationModal.goToTask"), " ");
  }
}
function OnboardingExplanationModalComponent_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275listener("click", function OnboardingExplanationModalComponent_Conditional_44_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.close());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "home.onboarding.explanationModal.close"), " ");
  }
}
var OnboardingExplanationModalComponent = class _OnboardingExplanationModalComponent {
  constructor(data) {
    this.data = data;
    this._dialogRef = inject(MatDialogRef);
    this._router = inject(Router);
    this._accountEnv = inject(AccountEnvironmentService);
    this.techInfo = null;
    this._techMap = {
      test_smartcheck: {
        method: "POST",
        endpoint: "https://api.verifik.co/v2/postman/run",
        icon: "terminal",
        badgeClass: "border-blue-200/80 bg-blue-50 text-blue-700 dark:border-blue-800/70 dark:bg-blue-950/70 dark:text-blue-300"
      },
      test_collection_demo: {
        method: "POST",
        endpoint: "https://api.verifik.co/v2/face-recognition/collections",
        icon: "folder_open",
        badgeClass: "border-indigo-200/80 bg-indigo-50 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-300"
      },
      test_add_person_demo: {
        method: "POST",
        endpoint: "https://api.verifik.co/v2/face-recognition/collections/:code/persons",
        icon: "person_add",
        badgeClass: "border-rose-200/80 bg-rose-50 text-rose-700 dark:border-rose-800/70 dark:bg-rose-950/70 dark:text-rose-300"
      },
      test_search_person_demo: {
        method: "POST",
        endpoint: "https://api.verifik.co/v2/face-recognition/search",
        icon: "search",
        badgeClass: "border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/70 dark:text-emerald-300"
      },
      test_liveness_demo: {
        method: "POST",
        endpoint: "https://api.verifik.co/v2/biometrics/liveness",
        icon: "face",
        badgeClass: "border-indigo-200/80 bg-indigo-50 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-300"
      },
      test_humanauthn_creation: {
        method: "POST",
        endpoint: "https://api.verifik.co/v2/human-id/encrypt",
        icon: "vpn_key",
        badgeClass: "border-zinc-200/90 bg-zinc-100 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
      },
      test_humanauthn_decryption: {
        method: "POST",
        endpoint: "https://api.verifik.co/v2/human-id/decrypt",
        icon: "lock_open",
        badgeClass: "border-sky-200/80 bg-sky-50 text-sky-700 dark:border-sky-800/70 dark:bg-sky-950/70 dark:text-sky-300"
      },
      test_humanauthn_preview: {
        method: "POST",
        endpoint: "https://api.verifik.co/v2/human-id/preview",
        icon: "visibility",
        badgeClass: "border-blue-200/80 bg-blue-50 text-blue-700 dark:border-blue-800/70 dark:bg-blue-950/70 dark:text-blue-300"
      },
      subscribe_smart_access: {
        method: "POST",
        endpoint: "https://api.verifik.co/v2/subscriptions",
        icon: "subscriptions",
        badgeClass: "border-zinc-200/90 bg-zinc-100 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
      },
      subscribe_smart_enroll: {
        method: "POST",
        endpoint: "https://api.verifik.co/v2/subscriptions",
        icon: "subscriptions",
        badgeClass: "border-zinc-200/90 bg-zinc-100 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
      },
      add_billing_details: {
        method: "POST",
        endpoint: "https://api.verifik.co/v2/client-settings",
        icon: "payment",
        badgeClass: "border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/70 dark:text-emerald-300"
      },
      complete_kyc: {
        method: "POST",
        endpoint: "https://api.verifik.co/v2/kyc/verify",
        icon: "verified_user",
        badgeClass: "border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/70 dark:text-emerald-300"
      }
    };
  }
  ngOnInit() {
    this.techInfo = this._techMap[this.data.taskId] || null;
  }
  showApiReference() {
    return this.data.taskId.startsWith("test_");
  }
  close() {
    this._dialogRef.close();
  }
  goToTask() {
    if (this.data.taskId === "complete_kyc") {
      this._accountEnv.startCompanyVerification();
      this.close();
      return;
    }
    const link = this.getTaskLink(this.data.taskId);
    void this._router.navigate([link]);
    this.close();
  }
  getTaskLink(taskId) {
    switch (taskId) {
      case "test_smartcheck":
        return "/postman";
      case "test_collection_demo":
        return "/smart-enroll/demos/create-collection";
      case "test_add_person_demo":
        return "/smart-enroll/demos/create-person";
      case "test_search_person_demo":
        return "/smart-enroll/demos/search-person";
      case "test_liveness_demo":
        return "/smart-enroll/demos/liveness";
      case "test_humanauthn_creation":
        return "/smart-enroll/demos/humanid-create-qr";
      case "test_humanauthn_decryption":
        return "/smart-enroll/demos/humanid-decrypt";
      case "test_humanauthn_preview":
        return "/smart-enroll/demos/humanid-preview";
      case "subscribe_smart_access":
        return "/smart-access/projects";
      case "subscribe_smart_enroll":
        return "/smart-enroll/projects";
      case "add_billing_details":
        return "/settings/billing-details";
      case "complete_kyc":
        return "/home";
      default:
        return "/home";
    }
  }
  static {
    this.\u0275fac = function OnboardingExplanationModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _OnboardingExplanationModalComponent)(\u0275\u0275directiveInject(MAT_DIALOG_DATA));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OnboardingExplanationModalComponent, selectors: [["app-onboarding-explanation-modal"]], decls: 45, vars: 25, consts: [[1, "relative", "flex", "w-full", "flex-col", "bg-white", "dark:bg-zinc-900"], ["mat-icon-button", "", "type", "button", 1, "!absolute", "!top-0", "!right-0", "!text-zinc-400", "hover:!text-zinc-700", "dark:hover:!text-zinc-200", "transition-colors", 3, "click"], [1, "!text-[20px]", "!w-[20px]", "!h-[20px]"], [1, "flex", "flex-col", "items-center", "text-center", "mt-2", "mb-6"], [1, "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-xl", "border", "mb-4", 3, "ngClass"], [1, "!text-[24px]", "!w-[24px]", "!h-[24px]"], [1, "text-lg", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white", "leading-snug"], [1, "mt-2", "text-xs", "text-zinc-500", "dark:text-zinc-400", "max-w-[340px]", "leading-relaxed", "flex", "items-center", "gap-1.5", "justify-center", "tabular-nums"], [1, "font-semibold", "text-emerald-600", "dark:text-emerald-400"], [1, "text-zinc-300", "dark:text-zinc-700"], [1, "space-y-3", "mb-7"], [1, "flex", "items-start", "gap-3.5", "p-3", "rounded-xl", "border", "border-zinc-200/80", "bg-zinc-50/70", "dark:border-zinc-800", "dark:bg-zinc-950/50"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-indigo-200/80", "bg-indigo-50", "text-indigo-600", "dark:border-indigo-900/60", "dark:bg-indigo-950/60", "dark:text-indigo-400"], [1, "min-w-0"], [1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-0.5", "text-xs", "text-zinc-600", "dark:text-zinc-400", "leading-relaxed", 3, "innerHTML"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-emerald-200/80", "bg-emerald-50", "text-emerald-600", "dark:border-emerald-900/60", "dark:bg-emerald-950/60", "dark:text-emerald-400"], [1, "mt-2"], ["type", "button", 1, "w-full", "inline-flex", "items-center", "justify-center", "rounded-xl", "h-11", "text-sm", "font-semibold", "bg-zinc-900", "text-white", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "transition-colors"], ["type", "button", 1, "w-full", "inline-flex", "items-center", "justify-center", "rounded-xl", "h-11", "text-sm", "font-semibold", "border", "border-zinc-200/90", "bg-zinc-100", "text-zinc-800", "hover:bg-zinc-200/80", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200", "dark:hover:bg-zinc-700", "transition-colors"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-300"], [1, "min-w-0", "flex-1"], [1, "mt-1", "flex", "items-center", "gap-1.5", "font-mono", "text-[11px]", "text-zinc-600", "dark:text-zinc-400", "overflow-hidden"], [1, "px-1.5", "py-0.5", "rounded", "text-[9px]", "font-bold", "tracking-wider", "shrink-0", 3, "ngClass"], [1, "select-all", "overflow-x-auto", "whitespace-nowrap", "scrollbar-none", "py-0.5"], ["type", "button", 1, "w-full", "inline-flex", "items-center", "justify-center", "rounded-xl", "h-11", "text-sm", "font-semibold", "bg-zinc-900", "text-white", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "transition-colors", 3, "click"], ["type", "button", 1, "w-full", "inline-flex", "items-center", "justify-center", "rounded-xl", "h-11", "text-sm", "font-semibold", "border", "border-zinc-200/90", "bg-zinc-100", "text-zinc-800", "hover:bg-zinc-200/80", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200", "dark:hover:bg-zinc-700", "transition-colors", 3, "click"]], template: function OnboardingExplanationModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "button", 1);
        \u0275\u0275listener("click", function OnboardingExplanationModalComponent_Template_button_click_1_listener() {
          return ctx.close();
        });
        \u0275\u0275elementStart(2, "mat-icon", 2);
        \u0275\u0275text(3, "close");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(4, "div", 3)(5, "div", 4)(6, "mat-icon", 5);
        \u0275\u0275text(7);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "h2", 6);
        \u0275\u0275text(9);
        \u0275\u0275pipe(10, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "p", 7)(12, "span", 8);
        \u0275\u0275text(13);
        \u0275\u0275pipe(14, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "span", 9);
        \u0275\u0275text(16, "\u2022");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "span");
        \u0275\u0275text(18);
        \u0275\u0275pipe(19, "transloco");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(20, "div", 10)(21, "div", 11)(22, "div", 12)(23, "mat-icon", 2);
        \u0275\u0275text(24, "description");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(25, "div", 13)(26, "h3", 14);
        \u0275\u0275text(27);
        \u0275\u0275pipe(28, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275element(29, "p", 15);
        \u0275\u0275pipe(30, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(31, "div", 11)(32, "div", 16)(33, "mat-icon", 2);
        \u0275\u0275text(34, "assignment_turned_in");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(35, "div", 13)(36, "h3", 14);
        \u0275\u0275text(37);
        \u0275\u0275pipe(38, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275element(39, "p", 15);
        \u0275\u0275pipe(40, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(41, OnboardingExplanationModalComponent_Conditional_41_Template, 13, 11, "div", 11);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(42, "div", 17);
        \u0275\u0275template(43, OnboardingExplanationModalComponent_Conditional_43_Template, 3, 3, "button", 18)(44, OnboardingExplanationModalComponent_Conditional_44_Template, 3, 3, "button", 19);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275property("ngClass", (ctx.techInfo == null ? null : ctx.techInfo.badgeClass) || "border-indigo-200/80 bg-indigo-50 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-300");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate((ctx.techInfo == null ? null : ctx.techInfo.icon) || "help");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 11, "home.onboarding.tasks." + ctx.data.taskId), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 13, "home.onboarding.explanationModal.reward"));
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 15, "home.onboarding.statusLabels." + ctx.data.status));
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(28, 17, "home.onboarding.explanationModal.sectionDescription"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("innerHTML", \u0275\u0275pipeBind1(30, 19, "home.onboarding.explanations." + ctx.data.taskId + ".description"), \u0275\u0275sanitizeHtml);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(38, 21, "home.onboarding.explanationModal.sectionHowTo"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("innerHTML", \u0275\u0275pipeBind1(40, 23, "home.onboarding.explanations." + ctx.data.taskId + ".requirement"), \u0275\u0275sanitizeHtml);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.techInfo && ctx.showApiReference() ? 41 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.data.status !== "COMPLETED" ? 43 : 44);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      MatDialogModule,
      MatButtonModule,
      MatIconButton,
      MatIconModule,
      MatIcon,
      TranslocoModule,
      TranslocoPipe
    ], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  position: relative;\n}\n/*# sourceMappingURL=onboarding-explanation-modal.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OnboardingExplanationModalComponent, [{
    type: Component,
    args: [{ selector: "app-onboarding-explanation-modal", standalone: true, imports: [
      CommonModule,
      MatDialogModule,
      MatButtonModule,
      MatIconModule,
      TranslocoModule
    ], template: `
        <div class="relative flex w-full flex-col bg-white dark:bg-zinc-900">
            <!-- Close Button -->
            <button
                mat-icon-button
                type="button"
                (click)="close()"
                class="!absolute !top-0 !right-0 !text-zinc-400 hover:!text-zinc-700 dark:hover:!text-zinc-200 transition-colors"
            >
                <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">close</mat-icon>
            </button>

            <!-- Header -->
            <div class="flex flex-col items-center text-center mt-2 mb-6">
                <div
                    class="flex h-12 w-12 items-center justify-center rounded-xl border mb-4"
                    [ngClass]="
                        techInfo?.badgeClass ||
                        'border-indigo-200/80 bg-indigo-50 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-300'
                    "
                >
                    <mat-icon class="!text-[24px] !w-[24px] !h-[24px]">{{ techInfo?.icon || 'help' }}</mat-icon>
                </div>
                <h2 class="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white leading-snug">
                    {{ 'home.onboarding.tasks.' + data.taskId | transloco }}
                </h2>
                <!-- Subtitle with Reward & Status -->
                <p class="mt-2 text-xs text-zinc-500 dark:text-zinc-400 max-w-[340px] leading-relaxed flex items-center gap-1.5 justify-center tabular-nums">
                    <span class="font-semibold text-emerald-600 dark:text-emerald-400">{{ 'home.onboarding.explanationModal.reward' | transloco }}</span>
                    <span class="text-zinc-300 dark:text-zinc-700">\u2022</span>
                    <span>{{ 'home.onboarding.statusLabels.' + data.status | transloco }}</span>
                </p>
            </div>

            <!-- Information Blocks -->
            <div class="space-y-3 mb-7">
                <!-- Item 1: Description -->
                <div class="flex items-start gap-3.5 p-3 rounded-xl border border-zinc-200/80 bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950/50">
                    <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-indigo-200/80 bg-indigo-50 text-indigo-600 dark:border-indigo-900/60 dark:bg-indigo-950/60 dark:text-indigo-400">
                        <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">description</mat-icon>
                    </div>
                    <div class="min-w-0">
                        <h3 class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                            {{ 'home.onboarding.explanationModal.sectionDescription' | transloco }}
                        </h3>
                        <p class="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed"
                           [innerHTML]="'home.onboarding.explanations.' + data.taskId + '.description' | transloco">
                        </p>
                    </div>
                </div>

                <!-- Item 2: How to Complete -->
                <div class="flex items-start gap-3.5 p-3 rounded-xl border border-zinc-200/80 bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950/50">
                    <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-200/80 bg-emerald-50 text-emerald-600 dark:border-emerald-900/60 dark:bg-emerald-950/60 dark:text-emerald-400">
                        <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">assignment_turned_in</mat-icon>
                    </div>
                    <div class="min-w-0">
                        <h3 class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                            {{ 'home.onboarding.explanationModal.sectionHowTo' | transloco }}
                        </h3>
                        <p class="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed"
                           [innerHTML]="'home.onboarding.explanations.' + data.taskId + '.requirement' | transloco">
                        </p>
                    </div>
                </div>

                <!-- Item 3: API Reference (if applicable) -->
                @if (techInfo && showApiReference()) {
                    <div class="flex items-start gap-3.5 p-3 rounded-xl border border-zinc-200/80 bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950/50">
                        <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200/90 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                            <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">code</mat-icon>
                        </div>
                        <div class="min-w-0 flex-1">
                            <h3 class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                {{ 'home.onboarding.explanationModal.sectionApiReference' | transloco }}
                            </h3>
                            <div class="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-zinc-600 dark:text-zinc-400 overflow-hidden">
                                <span class="px-1.5 py-0.5 rounded text-[9px] font-bold tracking-wider shrink-0"
                                      [ngClass]="{
                                          'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400': techInfo.method === 'POST',
                                          'bg-indigo-500/10 text-indigo-700 dark:text-indigo-400': techInfo.method === 'GET',
                                          'bg-blue-500/10 text-blue-700 dark:text-blue-400': techInfo.method === 'PUT',
                                          'bg-rose-500/10 text-rose-700 dark:text-rose-400': techInfo.method === 'DELETE'
                                      }">
                                    {{ techInfo.method }}
                                </span>
                                <span class="select-all overflow-x-auto whitespace-nowrap scrollbar-none py-0.5">{{ techInfo.endpoint }}</span>
                            </div>
                        </div>
                    </div>
                }
            </div>

            <!-- Actions -->
            <div class="mt-2">
                @if (data.status !== 'COMPLETED') {
                    <button
                        type="button"
                        class="w-full inline-flex items-center justify-center rounded-xl h-11 text-sm font-semibold bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white transition-colors"
                        (click)="goToTask()"
                    >
                        {{ (data.taskId === 'complete_kyc' ? 'home.onboarding.explanationModal.verifyIdentity' : 'home.onboarding.explanationModal.goToTask') | transloco }}
                    </button>
                } @else {
                    <button
                        type="button"
                        class="w-full inline-flex items-center justify-center rounded-xl h-11 text-sm font-semibold border border-zinc-200/90 bg-zinc-100 text-zinc-800 hover:bg-zinc-200/80 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                        (click)="close()"
                    >
                        {{ 'home.onboarding.explanationModal.close' | transloco }}
                    </button>
                }
            </div>
        </div>
    `, styles: ["/* angular:styles/component:scss;65beb81b968b2902f741ddc641e44d2101885ee5860f1ab628cfac50fab78c10;/private/tmp/verifik-sync-dev/frontend/src/app/modules/home/onboarding-explanation-modal/onboarding-explanation-modal.component.ts */\n:host {\n  display: block;\n  position: relative;\n}\n/*# sourceMappingURL=onboarding-explanation-modal.component.css.map */\n"] }]
  }], () => [{ type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OnboardingExplanationModalComponent, { className: "OnboardingExplanationModalComponent", filePath: "src/app/modules/home/onboarding-explanation-modal/onboarding-explanation-modal.component.ts", lineNumber: 156 });
})();

// src/app/modules/home/tutorial-modal/tutorial-modal.component.ts
var _c04 = (a0, a1) => ({ current: a0, total: a1 });
function HomeTutorialModalComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "mat-icon", 20);
    \u0275\u0275text(2, "lightbulb");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 21);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, ctx_r0.currentStepData().tipKey));
  }
}
function HomeTutorialModalComponent_For_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 22);
  }
  if (rf & 2) {
    const $index_r2 = ctx.$index;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("w-4", $index_r2 === ctx_r0.currentStep())("w-1", $index_r2 !== ctx_r0.currentStep())("bg-zinc-900", $index_r2 === ctx_r0.currentStep())("dark:bg-zinc-100", $index_r2 === ctx_r0.currentStep())("bg-zinc-300", $index_r2 !== ctx_r0.currentStep())("dark:bg-zinc-700", $index_r2 !== ctx_r0.currentStep());
  }
}
function HomeTutorialModalComponent_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 23);
    \u0275\u0275listener("click", function HomeTutorialModalComponent_Conditional_33_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.nextStep());
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-icon", 24);
    \u0275\u0275text(5, "arrow_forward");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "home.tutorial.next"));
  }
}
function HomeTutorialModalComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 23);
    \u0275\u0275listener("click", function HomeTutorialModalComponent_Conditional_34_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.close());
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-icon", 24);
    \u0275\u0275text(5, "rocket_launch");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "home.tutorial.getStarted"));
  }
}
var HomeTutorialModalComponent = class _HomeTutorialModalComponent {
  constructor() {
    this._dialogRef = inject(MatDialogRef);
    this.currentStep = signal(0);
    this.steps = [
      {
        icon: "waving_hand",
        titleKey: "home.tutorial.step0Title",
        descriptionKey: "home.tutorial.step0Desc",
        tipKey: "home.tutorial.step0Tip"
      },
      {
        icon: "chat",
        titleKey: "home.tutorial.step1Title",
        descriptionKey: "home.tutorial.step1Desc"
      },
      {
        icon: "terminal",
        titleKey: "home.tutorial.step2Title",
        descriptionKey: "home.tutorial.step2Desc"
      },
      {
        icon: "cloud_upload",
        titleKey: "home.tutorial.step3Title",
        descriptionKey: "home.tutorial.step3Desc",
        tipKey: "home.tutorial.step3Tip"
      },
      {
        icon: "build",
        titleKey: "home.tutorial.step4Title",
        descriptionKey: "home.tutorial.step4Desc"
      },
      {
        icon: "credit_card",
        titleKey: "home.tutorial.step5Title",
        descriptionKey: "home.tutorial.step5Desc"
      }
    ];
    this.currentStepData = () => this.steps[this.currentStep()];
    this.progressPercent = () => (this.currentStep() + 1) / this.steps.length * 100;
  }
  nextStep() {
    if (this.currentStep() < this.steps.length - 1) {
      this.currentStep.update((v) => v + 1);
    }
  }
  prevStep() {
    if (this.currentStep() > 0) {
      this.currentStep.update((v) => v - 1);
    }
  }
  close() {
    this._dialogRef.close();
  }
  static {
    this.\u0275fac = function HomeTutorialModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _HomeTutorialModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomeTutorialModalComponent, selectors: [["home-tutorial-modal"]], decls: 35, vars: 22, consts: [[1, "flex", "flex-col", "w-full", "max-w-lg", "bg-white", "dark:bg-zinc-900"], [1, "relative", "px-6", "pt-6", "pb-4"], [1, "absolute", "top-0", "left-0", "right-0", "h-1", "bg-zinc-200", "dark:bg-zinc-800"], [1, "h-full", "bg-zinc-900", "dark:bg-zinc-100", "transition-all", "duration-300"], [1, "flex", "items-center", "justify-between"], [1, "text-xs", "font-medium", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], ["mat-icon-button", "", "type", "button", 1, "!-mr-2", "!text-zinc-400", "hover:!text-zinc-700", "dark:hover:!text-zinc-200", 3, "click"], [1, "px-6", "pb-6"], [1, "flex", "flex-col", "items-center", "text-center", "py-7"], [1, "w-16", "h-16", "rounded-2xl", "bg-zinc-900", "dark:bg-zinc-100", "flex", "items-center", "justify-center", "mb-5", "shadow-xs"], [1, "!w-8", "!h-8", "!text-[32px]", "!text-white", "dark:!text-zinc-900"], [1, "text-xl", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white", "mb-2.5"], [1, "text-zinc-600", "dark:text-zinc-400", "text-sm", "leading-relaxed", "max-w-md"], [1, "mt-5", "flex", "items-start", "gap-2.5", "p-3.5", "rounded-xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900", "text-left", "w-full"], [1, "flex", "items-center", "justify-between", "pt-4", "border-t", "border-zinc-200/85", "dark:border-zinc-800"], ["type", "button", 1, "inline-flex", "min-h-[36px]", "items-center", "gap-1", "rounded-xl", "px-3", "py-1.5", "text-xs", "font-semibold", "text-zinc-600", "transition-colors", "hover:bg-zinc-100", "hover:text-zinc-900", "disabled:pointer-events-none", "disabled:opacity-40", "dark:text-zinc-400", "dark:hover:bg-zinc-800", "dark:hover:text-white", 3, "click", "disabled"], [1, "!h-4", "!w-4", "!text-[16px]"], [1, "flex", "gap-1.5"], [1, "h-1.5", "rounded-full", "transition-all", "duration-300", 3, "w-4", "w-1", "bg-zinc-900", "dark:bg-zinc-100", "bg-zinc-300", "dark:bg-zinc-700"], ["type", "button", 1, "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white"], [1, "text-indigo-600", "dark:text-indigo-400", "!w-5", "!h-5", "!text-[20px]", "shrink-0"], [1, "text-xs", "leading-relaxed", "text-zinc-700", "dark:text-zinc-200"], [1, "h-1.5", "rounded-full", "transition-all", "duration-300"], ["type", "button", 1, "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"]], template: function HomeTutorialModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
        \u0275\u0275element(3, "div", 3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 4)(5, "span", 5);
        \u0275\u0275text(6);
        \u0275\u0275pipe(7, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "button", 6);
        \u0275\u0275listener("click", function HomeTutorialModalComponent_Template_button_click_8_listener() {
          return ctx.close();
        });
        \u0275\u0275elementStart(9, "mat-icon");
        \u0275\u0275text(10, "close");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(11, "div", 7)(12, "div", 8)(13, "div", 9)(14, "mat-icon", 10);
        \u0275\u0275text(15);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(16, "h2", 11);
        \u0275\u0275text(17);
        \u0275\u0275pipe(18, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "p", 12);
        \u0275\u0275text(20);
        \u0275\u0275pipe(21, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275template(22, HomeTutorialModalComponent_Conditional_22_Template, 6, 3, "div", 13);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "div", 14)(24, "button", 15);
        \u0275\u0275listener("click", function HomeTutorialModalComponent_Template_button_click_24_listener() {
          return ctx.prevStep();
        });
        \u0275\u0275elementStart(25, "mat-icon", 16);
        \u0275\u0275text(26, "arrow_back");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "span");
        \u0275\u0275text(28);
        \u0275\u0275pipe(29, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(30, "div", 17);
        \u0275\u0275repeaterCreate(31, HomeTutorialModalComponent_For_32_Template, 1, 12, "span", 18, \u0275\u0275repeaterTrackByIndex);
        \u0275\u0275elementEnd();
        \u0275\u0275template(33, HomeTutorialModalComponent_Conditional_33_Template, 6, 3, "button", 19)(34, HomeTutorialModalComponent_Conditional_34_Template, 6, 3, "button", 19);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275styleProp("width", ctx.progressPercent(), "%");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(7, 10, "home.tutorial.stepOf", \u0275\u0275pureFunction2(19, _c04, ctx.currentStep() + 1, ctx.steps.length)), " ");
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate(ctx.currentStepData().icon);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 13, ctx.currentStepData().titleKey), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 15, ctx.currentStepData().descriptionKey), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.currentStepData().tipKey ? 22 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.currentStep() === 0);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(29, 17, "home.tutorial.back"));
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.steps);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.currentStep() < ctx.steps.length - 1 ? 33 : 34);
      }
    }, dependencies: [
      CommonModule,
      MatDialogModule,
      MatButtonModule,
      MatIconButton,
      MatIconModule,
      MatIcon,
      TranslocoModule,
      TranslocoPipe
    ], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=tutorial-modal.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomeTutorialModalComponent, [{
    type: Component,
    args: [{ selector: "home-tutorial-modal", standalone: true, imports: [
      CommonModule,
      MatDialogModule,
      MatButtonModule,
      MatIconModule,
      TranslocoModule
    ], template: `
        <div class="flex flex-col w-full max-w-lg bg-white dark:bg-zinc-900">
            <!-- Header with obsidian progress bar -->
            <div class="relative px-6 pt-6 pb-4">
                <div class="absolute top-0 left-0 right-0 h-1 bg-zinc-200 dark:bg-zinc-800">
                    <div
                        class="h-full bg-zinc-900 dark:bg-zinc-100 transition-all duration-300"
                        [style.width.%]="progressPercent()"
                    ></div>
                </div>
                <div class="flex items-center justify-between">
                    <span class="text-xs font-medium tabular-nums text-zinc-500 dark:text-zinc-400">
                        {{ 'home.tutorial.stepOf' | transloco: { current: currentStep() + 1, total: steps.length } }}
                    </span>
                    <button
                        mat-icon-button
                        type="button"
                        (click)="close()"
                        class="!-mr-2 !text-zinc-400 hover:!text-zinc-700 dark:hover:!text-zinc-200"
                    >
                        <mat-icon>close</mat-icon>
                    </button>
                </div>
            </div>

            <!-- Content -->
            <div class="px-6 pb-6">
                <div class="flex flex-col items-center text-center py-7">
                    <!-- Architectural Icon -->
                    <div
                        class="w-16 h-16 rounded-2xl bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center mb-5 shadow-xs"
                    >
                        <mat-icon class="!w-8 !h-8 !text-[32px] !text-white dark:!text-zinc-900">{{
                            currentStepData().icon
                        }}</mat-icon>
                    </div>

                    <!-- Title -->
                    <h2 class="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white mb-2.5">
                        {{ currentStepData().titleKey | transloco }}
                    </h2>

                    <!-- Description -->
                    <p class="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed max-w-md">
                        {{ currentStepData().descriptionKey | transloco }}
                    </p>

                    <!-- Tip -->
                    @if (currentStepData().tipKey) {
                        <div
                            class="mt-5 flex items-start gap-2.5 p-3.5 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 text-left w-full"
                        >
                            <mat-icon class="text-indigo-600 dark:text-indigo-400 !w-5 !h-5 !text-[20px] shrink-0">lightbulb</mat-icon>
                            <span class="text-xs leading-relaxed text-zinc-700 dark:text-zinc-200">{{
                                currentStepData().tipKey | transloco
                            }}</span>
                        </div>
                    }
                </div>

                <!-- Navigation -->
                <div
                    class="flex items-center justify-between pt-4 border-t border-zinc-200/85 dark:border-zinc-800"
                >
                    <button
                        type="button"
                        (click)="prevStep()"
                        [disabled]="currentStep() === 0"
                        class="inline-flex min-h-[36px] items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 disabled:pointer-events-none disabled:opacity-40 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px]">arrow_back</mat-icon>
                        <span>{{ 'home.tutorial.back' | transloco }}</span>
                    </button>

                    <div class="flex gap-1.5">
                        @for (step of steps; track $index) {
                            <span
                                class="h-1.5 rounded-full transition-all duration-300"
                                [class.w-4]="$index === currentStep()"
                                [class.w-1.5]="$index !== currentStep()"
                                [class.bg-zinc-900]="$index === currentStep()"
                                [class.dark:bg-zinc-100]="$index === currentStep()"
                                [class.bg-zinc-300]="$index !== currentStep()"
                                [class.dark:bg-zinc-700]="$index !== currentStep()"
                            ></span>
                        }
                    </div>

                    @if (currentStep() < steps.length - 1) {
                        <button
                            type="button"
                            (click)="nextStep()"
                            class="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                        >
                            <span>{{ 'home.tutorial.next' | transloco }}</span>
                            <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">arrow_forward</mat-icon>
                        </button>
                    } @else {
                        <button
                            type="button"
                            (click)="close()"
                            class="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                        >
                            <span>{{ 'home.tutorial.getStarted' | transloco }}</span>
                            <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">rocket_launch</mat-icon>
                        </button>
                    }
                </div>
            </div>
        </div>
    `, styles: ["/* angular:styles/component:scss;aca37b045377af9e61ae87ec9ceba230614f528def48741d3190431076d12a3b;/private/tmp/verifik-sync-dev/frontend/src/app/modules/home/tutorial-modal/tutorial-modal.component.ts */\n:host {\n  display: block;\n}\n/*# sourceMappingURL=tutorial-modal.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomeTutorialModalComponent, { className: "HomeTutorialModalComponent", filePath: "src/app/modules/home/tutorial-modal/tutorial-modal.component.ts", lineNumber: 144 });
})();

// src/app/modules/home/usage-globe/usage-globe.component.ts
var _c05 = ["globeCanvas"];
var _c13 = (a0) => ({ total: a0 });
var _c23 = (a0, a1) => ({ total: a0, countries: a1 });
var _c3 = (a0) => ({ rate: a0 });
var _forTrack02 = ($index, $item) => $item.code;
function UsageGlobeComponent_section_0_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", t_r2("home.usageGlobe.loading"), " ");
  }
}
function UsageGlobeComponent_section_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", t_r2("home.usageGlobe.error"), " ");
  }
}
function UsageGlobeComponent_section_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", t_r2("home.usageGlobe.emptySubtitle"), " ");
  }
}
function UsageGlobeComponent_section_0_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "number");
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", t_r2("home.usageGlobe.subtitleUnscoped", \u0275\u0275pureFunction1(3, _c13, \u0275\u0275pipeBind1(1, 1, ctx_r2.totalRequests()))), " ");
  }
}
function UsageGlobeComponent_section_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "number");
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", t_r2("home.usageGlobe.subtitle", \u0275\u0275pureFunction2(3, _c23, \u0275\u0275pipeBind1(1, 1, ctx_r2.totalRequests()), ctx_r2.countryCount())), " ");
  }
}
function UsageGlobeComponent_section_0_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 8)(1, "span", 20);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 21);
    \u0275\u0275element(3, "path", 22)(4, "path", 23);
    \u0275\u0275elementEnd()();
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("title", t_r2("home.usageGlobe.sourceCreditsHint"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r2("home.usageGlobe.sourceCredits"), " ");
  }
}
function UsageGlobeComponent_section_0_For_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 24);
    \u0275\u0275listener("click", function UsageGlobeComponent_section_0_For_19_Template_button_click_0_listener() {
      const item_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.selectRange(item_r5));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("usage-globe-range--active", ctx_r2.range() === item_r5);
    \u0275\u0275attribute("aria-pressed", ctx_r2.range() === item_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("home.usageGlobe.ranges." + item_r5), " ");
  }
}
function UsageGlobeComponent_section_0_For_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "span", 26);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    const \u0275$index_58_r7 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("usage-globe-label--hub", \u0275$index_58_r7 === 0);
    \u0275\u0275attribute("style", "position-anchor: " + ctx_r2.anchorFor(row_r6.code) + "; opacity: " + ctx_r2.visibilityFor(row_r6.code), \u0275\u0275sanitizeStyle);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r6.code);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 5, row_r6.total));
  }
}
function UsageGlobeComponent_section_0_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275element(1, "mat-spinner", 27);
    \u0275\u0275elementEnd();
  }
}
function UsageGlobeComponent_section_0_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "mat-icon", 28);
    \u0275\u0275text(2, "travel_explore");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 29);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 30);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "a", 31);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("home.usageGlobe.emptyTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("home.usageGlobe.emptyBody"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("home.usageGlobe.emptyCta"));
  }
}
function UsageGlobeComponent_section_0_Conditional_29_For_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const row_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", row_r9.code, " ");
  }
}
function UsageGlobeComponent_section_0_Conditional_29_For_4_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 10);
    \u0275\u0275text(1, "public");
    \u0275\u0275elementEnd();
  }
}
function UsageGlobeComponent_section_0_Conditional_29_For_4_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2("home.usageGlobe.globalHint"));
  }
}
function UsageGlobeComponent_section_0_Conditional_29_For_4_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r9 = \u0275\u0275nextContext().$implicit;
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2("home.usageGlobe.failedShare", \u0275\u0275pureFunction1(1, _c3, ctx_r2.failureRate(row_r9))));
  }
}
function UsageGlobeComponent_section_0_Conditional_29_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li")(1, "button", 34);
    \u0275\u0275listener("click", function UsageGlobeComponent_section_0_Conditional_29_For_4_Template_button_click_1_listener() {
      const row_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openCountry(row_r9));
    });
    \u0275\u0275elementStart(2, "span", 35);
    \u0275\u0275template(3, UsageGlobeComponent_section_0_Conditional_29_For_4_Conditional_3_Template, 1, 1)(4, UsageGlobeComponent_section_0_Conditional_29_For_4_Conditional_4_Template, 2, 0, "mat-icon", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 36)(6, "span", 37)(7, "span", 38);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 39);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "span", 40);
    \u0275\u0275element(13, "span");
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, UsageGlobeComponent_section_0_Conditional_29_For_4_Conditional_14_Template, 2, 1, "span", 41)(15, UsageGlobeComponent_section_0_Conditional_29_For_4_Conditional_15_Template, 2, 3, "span", 41);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r9 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(row_r9.code ? 3 : 4);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(row_r9.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 7, row_r9.total));
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("width", ctx_r2.barWidth(row_r9));
    \u0275\u0275advance();
    \u0275\u0275conditional(!row_r9.code ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r9.failed ? 15 : -1);
  }
}
function UsageGlobeComponent_section_0_Conditional_29_Conditional_5_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "span", 38);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 39);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const service_r10 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(service_r10.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 2, service_r10.count));
  }
}
function UsageGlobeComponent_section_0_Conditional_29_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h3", 42);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "ul", 43);
    \u0275\u0275repeaterCreate(3, UsageGlobeComponent_section_0_Conditional_29_Conditional_5_For_4_Template, 6, 4, "li", null, _forTrack02);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2("home.usageGlobe.topServices"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.services().slice(0, 3));
  }
}
function UsageGlobeComponent_section_0_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h3", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "ol", 33);
    \u0275\u0275repeaterCreate(3, UsageGlobeComponent_section_0_Conditional_29_For_4_Template, 16, 9, "li", null, _forTrack02);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, UsageGlobeComponent_section_0_Conditional_29_Conditional_5_Template, 5, 1);
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2(ctx_r2.countryCount() ? "home.usageGlobe.countries" : "home.usageGlobe.global"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.rows().slice(0, 6));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.services().length ? 5 : -1);
  }
}
function UsageGlobeComponent_section_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 2)(1, "header", 3)(2, "div", 4)(3, "h2", 5);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 6);
    \u0275\u0275template(6, UsageGlobeComponent_section_0_Conditional_6_Template, 1, 1)(7, UsageGlobeComponent_section_0_Conditional_7_Template, 1, 1)(8, UsageGlobeComponent_section_0_Conditional_8_Template, 1, 1)(9, UsageGlobeComponent_section_0_Conditional_9_Template, 2, 5)(10, UsageGlobeComponent_section_0_Conditional_10_Template, 2, 6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 7);
    \u0275\u0275template(12, UsageGlobeComponent_section_0_Conditional_12_Template, 6, 2, "span", 8);
    \u0275\u0275elementStart(13, "a", 9);
    \u0275\u0275text(14);
    \u0275\u0275elementStart(15, "mat-icon", 10);
    \u0275\u0275text(16, "arrow_forward");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(17, "div", 11);
    \u0275\u0275repeaterCreate(18, UsageGlobeComponent_section_0_For_19_Template, 2, 4, "button", 12, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 13)(21, "div", 14);
    \u0275\u0275listener("pointerdown", function UsageGlobeComponent_section_0_Template_div_pointerdown_21_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onPointerDown($event));
    })("pointermove", function UsageGlobeComponent_section_0_Template_div_pointermove_21_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onPointerMove($event));
    })("pointerup", function UsageGlobeComponent_section_0_Template_div_pointerup_21_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onPointerUp());
    })("pointercancel", function UsageGlobeComponent_section_0_Template_div_pointercancel_21_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onPointerUp());
    })("pointerleave", function UsageGlobeComponent_section_0_Template_div_pointerleave_21_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onPointerUp());
    });
    \u0275\u0275element(22, "canvas", 15, 0);
    \u0275\u0275repeaterCreate(24, UsageGlobeComponent_section_0_For_25_Template, 6, 7, "div", 16, _forTrack02);
    \u0275\u0275template(26, UsageGlobeComponent_section_0_Conditional_26_Template, 2, 0, "div", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 18);
    \u0275\u0275template(28, UsageGlobeComponent_section_0_Conditional_28_Template, 9, 3, "div", 19)(29, UsageGlobeComponent_section_0_Conditional_29_Template, 6, 2);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("home.usageGlobe.title"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.loading() ? 6 : ctx_r2.failed() ? 7 : ctx_r2.isEmpty() ? 8 : !ctx_r2.countryCount() ? 9 : 10);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r2.source() !== "apiRequests" && !ctx_r2.loading() ? 12 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("home.usageGlobe.openReport"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", t_r2("home.usageGlobe.rangeLabel"));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.ranges);
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", t_r2("home.usageGlobe.globeLabel"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r2.labelled());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.loading() ? 26 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.isEmpty() || ctx_r2.failed() ? 28 : !ctx_r2.loading() ? 29 : -1);
  }
}
var SPIN_PER_FRAME = 22e-4;
var MAX_LABELS = 4;
var LABEL_MIN_DEGREES = 16;
var SETTLE_FRAMES = 45;
var _rangeWindow = (range) => {
  const end = /* @__PURE__ */ new Date();
  const start = new Date(end);
  start.setHours(0, 0, 0, 0);
  if (range === "week") {
    const offset = start.getDay() === 0 ? 6 : start.getDay() - 1;
    start.setDate(start.getDate() - offset);
  } else if (range === "month") {
    start.setDate(1);
  } else if (range === "previousMonth") {
    const first = new Date(end.getFullYear(), end.getMonth() - 1, 1);
    return { startDate: first.toISOString(), endDate: new Date(end.getFullYear(), end.getMonth(), 0, 23, 59, 59, 999).toISOString() };
  } else if (range === "year") {
    start.setMonth(0, 1);
  }
  return { startDate: start.toISOString(), endDate: end.toISOString() };
};
var UsageGlobeComponent = class _UsageGlobeComponent {
  constructor() {
    this.services = input([]);
    this._usageApi = inject(UsageApiService);
    this._transloco = inject(TranslocoService);
    this._router = inject(Router);
    this._document = inject(DOCUMENT);
    this._destroyRef = inject(DestroyRef);
    this._canvas = viewChild("globeCanvas");
    this.ranges = ["today", "week", "month", "previousMonth", "year"];
    this.range = signal("month");
    this.loading = signal(true);
    this.failed = signal(false);
    this.source = signal("apiRequests");
    this.totalRequests = signal(0);
    this._groups = signal([]);
    this._lang = toSignal(this._transloco.langChanges$.pipe(switchMap((lang) => this._transloco.load(lang).pipe(map(() => lang), catchError(() => of(lang))))), { initialValue: this._transloco.getActiveLang() });
    this.rows = computed(() => this._toRows(this._groups(), this.totalRequests()));
    this.hub = computed(() => this.rows().find((row) => row.onGlobe) || null);
    this.countryCount = computed(() => this.rows().filter((row) => row.code).length);
    this.labelled = computed(() => this.rows().filter((row) => row.onGlobe).reduce((kept, row) => {
      if (kept.length >= MAX_LABELS)
        return kept;
      const [lat, lng] = COUNTRY_CENTROIDS[row.code];
      const crowded = kept.some((other) => {
        const [otherLat, otherLng] = COUNTRY_CENTROIDS[other.code];
        return Math.hypot(lat - otherLat, lng - otherLng) < LABEL_MIN_DEGREES;
      });
      return crowded ? kept : [...kept, row];
    }, []));
    this.isEmpty = computed(() => !this.loading() && this.totalRequests() === 0);
    this._globe = null;
    this._usageSub = null;
    this._opening = false;
    this._frame = 0;
    this._phi = 0;
    this._theta = 0.25;
    this._dragFrom = null;
    this._visible = true;
    afterNextRender(() => this._load());
    this._destroyRef.onDestroy(() => this._teardown());
  }
  selectRange(next) {
    if (next === this.range())
      return;
    this.range.set(next);
    this._load();
  }
  openCountry(row) {
    if (row.code) {
      this._router.navigate(["/history"], { queryParams: { country: row.code } });
      return;
    }
    const window2 = _rangeWindow(this.range());
    this._router.navigate(["/settings/usage-report"], {
      queryParams: { groupBy: "endpoint", startDate: window2.startDate, endDate: window2.endDate }
    });
  }
  barWidth(row) {
    const top = this.rows()[0]?.total || 1;
    return `${Math.max(4, Math.round(row.total / top * 100))}%`;
  }
  failureRate(row) {
    return row.total ? Math.round(row.failed / row.total * 1e3) / 10 : 0;
  }
  /** CSS anchor name cobe assigns to a marker id. */
  anchorFor(code) {
    return `--cobe-${code.toLowerCase()}`;
  }
  visibilityFor(code) {
    return `var(--cobe-visible-${code.toLowerCase()}, 0)`;
  }
  onPointerDown(event) {
    this._dragFrom = event.clientX;
    event.target.setPointerCapture?.(event.pointerId);
  }
  onPointerMove(event) {
    if (this._dragFrom === null)
      return;
    this._phi += (event.clientX - this._dragFrom) / 200;
    this._dragFrom = event.clientX;
    this._render();
  }
  onPointerUp() {
    this._dragFrom = null;
  }
  _load() {
    const window2 = _rangeWindow(this.range());
    this.loading.set(true);
    this.failed.set(false);
    this._usageSub?.unsubscribe();
    this._usageSub = this._usageApi.getUsage(__spreadProps(__spreadValues({ groupBy: "country" }, window2), { limit: 100 })).subscribe({
      next: (report) => {
        this.source.set(report.source);
        this.totalRequests.set(report.totals.totalRequests);
        this._groups.set(report.groups);
        this.loading.set(false);
        void this._paintGlobe();
      },
      error: () => {
        this.failed.set(true);
        this._groups.set([]);
        this.totalRequests.set(0);
        this.loading.set(false);
        void this._paintGlobe();
      }
    });
  }
  _toRows(groups, total) {
    const lang = this._lang() || "en";
    return groups.filter((group) => group.totalRequests > 0).map((group) => ({
      code: group.key,
      name: group.key ? countryName(group.key, lang) : this._transloco.translate("home.usageGlobe.global"),
      total: group.totalRequests,
      failed: group.failed + group.timedOut,
      share: total ? group.totalRequests / total : 0,
      onGlobe: Boolean(group.key && COUNTRY_CENTROIDS[group.key])
    }));
  }
  _paintGlobe() {
    return __async(this, null, function* () {
      if (!this._globe) {
        yield this._initGlobe();
        return;
      }
      const hub = this.hub();
      if (hub?.code)
        [this._phi, this._theta] = this._clampAngles(anglesForLocation(...COUNTRY_CENTROIDS[hub.code]));
      this._globe.update({ markers: this._markers(), arcs: this._arcs(), phi: this._phi, theta: this._theta });
    });
  }
  _initGlobe() {
    return __async(this, null, function* () {
      const canvas = this._canvas()?.nativeElement;
      if (!canvas || this._globe || this._opening)
        return;
      this._opening = true;
      const { default: createGlobe } = yield import("./chunk-LLNOCJEE.js");
      const size = canvas.parentElement?.clientWidth || 320;
      const hub = this.hub();
      if (this._globe) {
        this._opening = false;
        return;
      }
      if (hub?.code)
        [this._phi, this._theta] = this._clampAngles(anglesForLocation(...COUNTRY_CENTROIDS[hub.code]));
      this._globe = createGlobe(canvas, __spreadProps(__spreadValues({}, this._themeOptions()), {
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        width: size,
        height: size,
        phi: this._phi,
        theta: this._theta,
        mapSamples: 16e3,
        diffuse: 1.2,
        markers: this._markers(),
        arcs: this._arcs(),
        arcWidth: 0.6,
        arcHeight: 0.25,
        markerElevation: 0.01
      }));
      this._opening = false;
      this._globe.update({ markers: this._markers(), arcs: this._arcs(), phi: this._phi, theta: this._theta });
      this._observe(canvas);
      if (this._reducedMotion())
        this._settle(SETTLE_FRAMES);
      else
        this._spin();
    });
  }
  _settle(framesLeft) {
    this._render();
    if (framesLeft > 0)
      this._frame = requestAnimationFrame(() => this._settle(framesLeft - 1));
  }
  _markers() {
    return this.rows().filter((row) => row.onGlobe).map((row) => ({
      id: row.code.toLowerCase(),
      location: COUNTRY_CENTROIDS[row.code],
      size: 0.03 + 0.07 * Math.sqrt(row.share)
    }));
  }
  _arcs() {
    const hub = this.hub();
    if (!hub?.code)
      return [];
    return this.rows().filter((row) => row.onGlobe && row.code !== hub.code).map((row) => ({ id: `${row.code.toLowerCase()}-${hub.code.toLowerCase()}`, from: COUNTRY_CENTROIDS[row.code], to: COUNTRY_CENTROIDS[hub.code] }));
  }
  _themeOptions() {
    const dark = this._document.body.classList.contains("dark");
    return dark ? { dark: 1, mapBrightness: 4, mapBaseBrightness: 0.02, baseColor: [0.28, 0.28, 0.32], markerColor: [0.38, 0.58, 1], glowColor: [0.1, 0.1, 0.14], arcColor: [0.38, 0.58, 1] } : { dark: 0, mapBrightness: 6, mapBaseBrightness: 0, baseColor: [1, 1, 1], markerColor: [0.15, 0.26, 1], glowColor: [0.95, 0.96, 1], arcColor: [0.25, 0.35, 0.96] };
  }
  /** Keep the camera from tipping over the poles when centring on far-south hubs. */
  _clampAngles([phi, theta]) {
    return [phi, Math.max(-0.5, Math.min(0.6, theta))];
  }
  _render() {
    this._globe?.update({ phi: this._phi, theta: this._theta });
  }
  _spin() {
    const tick = () => {
      if (this._visible && this._dragFrom === null) {
        this._phi += SPIN_PER_FRAME;
        this._render();
      }
      this._frame = requestAnimationFrame(tick);
    };
    this._frame = requestAnimationFrame(tick);
  }
  /** Pause the spin offscreen, follow container resizes, and repaint on light/dark switches. */
  _observe(canvas) {
    const host = canvas.closest(".usage-globe-stage");
    const intersection = new IntersectionObserver(([entry]) => this._visible = entry.isIntersecting);
    const resize = new ResizeObserver(() => {
      const size = host?.clientWidth || 0;
      if (size)
        this._globe?.update({ width: size, height: size });
    });
    const theme = new MutationObserver(() => this._globe?.update(this._themeOptions()));
    if (host) {
      intersection.observe(host);
      resize.observe(host);
    }
    theme.observe(this._document.body, { attributes: true, attributeFilter: ["class"] });
    this._destroyRef.onDestroy(() => {
      intersection.disconnect();
      resize.disconnect();
      theme.disconnect();
    });
  }
  _reducedMotion() {
    return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  }
  _teardown() {
    this._usageSub?.unsubscribe();
    cancelAnimationFrame(this._frame);
    this._globe?.destroy();
    this._globe = null;
  }
  static {
    this.\u0275fac = function UsageGlobeComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UsageGlobeComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UsageGlobeComponent, selectors: [["app-usage-globe"]], viewQuery: function UsageGlobeComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._canvas, _c05, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { services: [1, "services"] }, decls: 1, vars: 0, consts: [["globeCanvas", ""], ["class", "usage-globe", 4, "transloco"], [1, "usage-globe"], [1, "usage-globe-header"], [1, "min-w-0"], [1, "usage-globe-title"], [1, "usage-globe-subtitle"], [1, "usage-globe-actions"], [1, "usage-globe-chip", 3, "title"], ["routerLink", "/settings/usage-report", 1, "usage-globe-link"], [1, "!h-4", "!w-4", "!text-base"], ["role", "group", 1, "usage-globe-ranges"], ["type", "button", 1, "usage-globe-range", 3, "usage-globe-range--active"], [1, "usage-globe-body"], ["role", "img", 1, "usage-globe-stage", 3, "pointerdown", "pointermove", "pointerup", "pointercancel", "pointerleave"], [1, "usage-globe-canvas"], [1, "usage-globe-label", 3, "usage-globe-label--hub"], [1, "usage-globe-overlay"], [1, "usage-globe-panel"], [1, "usage-globe-empty"], ["aria-hidden", "true", 1, "usage-globe-chip__icon"], ["viewBox", "0 0 24 24", "focusable", "false"], ["d", "M19.5 3.5 18 2l-1.5 1.5L15 2l-1.5 1.5L12 2l-1.5 1.5L9 2 7.5 3.5 6 2v14H3v3c0 1.66 1.34 3 3 3h12c1.66 0 3-1.34 3-3V2l-1.5 1.5zM19 19c0 .55-.45 1-1 1s-1-.45-1-1v-3H8V5h11v14z"], ["d", "M9 7h6v2H9zm7 0h2v2h-2zM9 11h6v2H9zm7 0h2v2h-2z"], ["type", "button", 1, "usage-globe-range", 3, "click"], [1, "usage-globe-label"], [1, "usage-globe-label-code"], ["diameter", "28"], [1, "text-zinc-400", "dark:text-zinc-500"], [1, "font-medium", "text-zinc-800", "dark:text-zinc-100"], [1, "text-sm", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/postman", 1, "usage-globe-link", "mt-2"], [1, "usage-globe-panel-title"], [1, "usage-globe-list"], ["type", "button", 1, "usage-globe-row", 3, "click"], [1, "usage-globe-iso"], [1, "usage-globe-row-main"], [1, "usage-globe-row-head"], [1, "truncate"], [1, "usage-globe-row-count"], [1, "usage-globe-bar"], [1, "usage-globe-row-meta"], [1, "usage-globe-panel-title", "mt-5"], [1, "usage-globe-services"]], template: function UsageGlobeComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, UsageGlobeComponent_section_0_Template, 30, 8, "section", 1);
      }
    }, dependencies: [CommonModule, DecimalPipe, MatIconModule, MatIcon, MatProgressSpinnerModule, MatProgressSpinner, RouterLink, TranslocoModule, TranslocoDirective], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  margin-bottom: 1.5rem;\n}\n.usage-globe[_ngcontent-%COMP%] {\n  container-type: inline-size;\n  position: relative;\n  overflow: hidden;\n  padding: 1.25rem 1.25rem 1.5rem;\n  border-radius: 16px;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n}\n.dark[_nghost-%COMP%]   .usage-globe[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-globe[_ngcontent-%COMP%] {\n  border-color: #27272a;\n  background: rgba(24, 24, 27, 0.9);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.usage-globe-header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.75rem 1rem;\n}\n.usage-globe-title[_ngcontent-%COMP%] {\n  font-size: 0.9375rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .usage-globe-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-globe-title[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.usage-globe-subtitle[_ngcontent-%COMP%] {\n  margin-top: 0.2rem;\n  font-size: 0.8125rem;\n  color: #71717a;\n  font-variant-numeric: tabular-nums;\n}\n.dark[_nghost-%COMP%]   .usage-globe-subtitle[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-globe-subtitle[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.usage-globe-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.usage-globe-ranges[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.35rem;\n  margin-top: 0.85rem;\n}\n.usage-globe-range[_ngcontent-%COMP%] {\n  height: 1.75rem;\n  padding: 0 0.7rem;\n  border-radius: 9999px;\n  border: 1px solid rgba(228, 228, 231, 0.9);\n  background: #ffffff;\n  color: #52525b;\n  font-size: 0.72rem;\n  font-weight: 600;\n  line-height: 1;\n  cursor: pointer;\n  transition:\n    background-color 140ms ease,\n    border-color 140ms ease,\n    color 140ms ease;\n}\n.usage-globe-range[_ngcontent-%COMP%]:hover {\n  border-color: #d4d4d8;\n  background: #fafafa;\n  color: #18181b;\n}\n.usage-globe-range--active[_ngcontent-%COMP%] {\n  border-color: #18181b;\n  background: #18181b;\n  color: #ffffff;\n}\n.usage-globe-range--active[_ngcontent-%COMP%]:hover {\n  border-color: #27272a;\n  background: #27272a;\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .usage-globe-range[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-globe-range[_ngcontent-%COMP%] {\n  border-color: #3f3f46;\n  background: #18181b;\n  color: #d4d4d8;\n}\n.dark[_nghost-%COMP%]   .usage-globe-range[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .usage-globe-range[_ngcontent-%COMP%]:hover {\n  border-color: #52525b;\n  background: #27272a;\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .usage-globe-range.usage-globe-range--active[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-globe-range.usage-globe-range--active[_ngcontent-%COMP%] {\n  border-color: #f4f4f5;\n  background: #f4f4f5;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .usage-globe-range.usage-globe-range--active[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .usage-globe-range.usage-globe-range--active[_ngcontent-%COMP%]:hover {\n  border-color: #ffffff;\n  background: #ffffff;\n  color: #18181b;\n}\n.usage-globe-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.2rem 0.65rem 0.2rem 0.25rem;\n  border: 1px solid rgba(199, 210, 254, 0.9);\n  border-radius: 9999px;\n  background:\n    linear-gradient(\n      90deg,\n      rgba(238, 242, 255, 0.9) 0%,\n      rgba(239, 246, 255, 0.8) 100%);\n  color: #3730a3;\n  font-size: 0.7rem;\n  font-weight: 600;\n}\n.usage-globe-chip__icon[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 1.5rem;\n  height: 1.5rem;\n  border-radius: 9999px;\n  background: #ffffff;\n  color: #4338ca;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.06);\n}\n.usage-globe-chip__icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 1rem;\n  height: 1rem;\n  fill: currentColor;\n}\n.dark[_nghost-%COMP%]   .usage-globe-chip[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-globe-chip[_ngcontent-%COMP%] {\n  border-color: rgba(55, 48, 163, 0.65);\n  background: rgba(30, 27, 75, 0.55);\n  color: #c7d2fe;\n}\n.dark[_nghost-%COMP%]   .usage-globe-chip__icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-globe-chip__icon[_ngcontent-%COMP%] {\n  background: #18181b;\n  color: #a5b4fc;\n}\n.usage-globe-link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.25rem;\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: #2563eb;\n}\n.usage-globe-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.dark[_nghost-%COMP%]   .usage-globe-link[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-globe-link[_ngcontent-%COMP%] {\n  color: #60a5fa;\n}\n.usage-globe-body[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n  gap: 1.25rem;\n  margin-top: 1rem;\n  align-items: center;\n}\n@container (min-width: 640px) {\n  .usage-globe-body[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);\n    gap: 2rem;\n  }\n}\n.usage-globe-stage[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  max-width: 380px;\n  aspect-ratio: 1;\n  margin-inline: auto;\n  cursor: grab;\n  touch-action: pan-y;\n}\n.usage-globe-stage[_ngcontent-%COMP%]:active {\n  cursor: grabbing;\n}\n.usage-globe-canvas[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  contain: layout paint size;\n}\n.usage-globe-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: grid;\n  place-items: center;\n}\n.usage-globe-label[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: anchor(top);\n  left: anchor(center);\n  translate: -50% -6px;\n  display: inline-flex;\n  gap: 0.35rem;\n  align-items: center;\n  padding: 0.2rem 0.5rem;\n  border-radius: 9999px;\n  border: 1px solid rgba(228, 228, 231, 0.9);\n  background: rgba(255, 255, 255, 0.94);\n  color: #18181b;\n  font-size: 0.7rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n  pointer-events: none;\n  backdrop-filter: blur(4px);\n  transition: opacity 0.35s ease;\n}\n.dark[_nghost-%COMP%]   .usage-globe-label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-globe-label[_ngcontent-%COMP%] {\n  border-color: #3f3f46;\n  background: rgba(24, 24, 27, 0.9);\n  color: #fafafa;\n}\n.usage-globe-label--hub[_ngcontent-%COMP%] {\n  border-color: rgba(99, 102, 241, 0.55);\n  box-shadow: 0 4px 12px rgba(38, 66, 255, 0.14);\n}\n.usage-globe-label-code[_ngcontent-%COMP%] {\n  color: #2642ff;\n}\n.dark[_nghost-%COMP%]   .usage-globe-label-code[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-globe-label-code[_ngcontent-%COMP%] {\n  color: #60a5fa;\n}\n@supports not (anchor-name: --a) {\n  .usage-globe-label[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.usage-globe-panel[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.usage-globe-panel-title[_ngcontent-%COMP%] {\n  margin-bottom: 0.5rem;\n  font-size: 0.6875rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: #71717a;\n}\n.dark[_nghost-%COMP%]   .usage-globe-panel-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-globe-panel-title[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.usage-globe-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.usage-globe-row[_ngcontent-%COMP%] {\n  display: flex;\n  width: 100%;\n  gap: 0.75rem;\n  align-items: flex-start;\n  padding: 0.5rem 0.5rem;\n  border-radius: 10px;\n  text-align: left;\n  transition: background-color 0.15s ease;\n}\n.usage-globe-row[_ngcontent-%COMP%]:not(:disabled):hover, \n.usage-globe-row[_ngcontent-%COMP%]:focus-visible {\n  background: #f4f4f5;\n}\n.usage-globe-row[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #2642ff;\n  outline-offset: 1px;\n}\n.usage-globe-row[_ngcontent-%COMP%]:disabled {\n  cursor: default;\n}\n.dark[_nghost-%COMP%]   .usage-globe-row[_ngcontent-%COMP%]:not(:disabled):hover, .dark   [_nghost-%COMP%]   .usage-globe-row[_ngcontent-%COMP%]:not(:disabled):hover, \n.dark[_nghost-%COMP%]   .usage-globe-row[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .usage-globe-row[_ngcontent-%COMP%]:focus-visible {\n  background: rgba(39, 39, 42, 0.75);\n}\n.usage-globe-iso[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  width: 2rem;\n  padding: 0.15rem 0;\n  border-radius: 6px;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  background: #fafafa;\n  color: #3f3f46;\n  font-size: 0.7rem;\n  font-weight: 700;\n  text-align: center;\n}\n.dark[_nghost-%COMP%]   .usage-globe-iso[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-globe-iso[_ngcontent-%COMP%] {\n  border-color: #3f3f46;\n  background: #27272a;\n  color: #e4e4e7;\n}\n.usage-globe-row-main[_ngcontent-%COMP%] {\n  display: flex;\n  flex: 1;\n  min-width: 0;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.usage-globe-row-head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: 0.75rem;\n  font-size: 0.85rem;\n  font-weight: 500;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .usage-globe-row-head[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-globe-row-head[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.usage-globe-row-count[_ngcontent-%COMP%] {\n  flex: none;\n  font-variant-numeric: tabular-nums;\n  font-weight: 600;\n}\n.usage-globe-bar[_ngcontent-%COMP%] {\n  display: block;\n  height: 4px;\n  border-radius: 9999px;\n  background: #f4f4f5;\n  overflow: hidden;\n}\n.usage-globe-bar[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  display: block;\n  height: 100%;\n  border-radius: inherit;\n  background: #2642ff;\n  transition: width 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);\n}\n.dark[_nghost-%COMP%]   .usage-globe-bar[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-globe-bar[_ngcontent-%COMP%] {\n  background: #27272a;\n}\n.dark[_nghost-%COMP%]   .usage-globe-bar[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-globe-bar[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  background: #60a5fa;\n}\n.usage-globe-row-meta[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-variant-numeric: tabular-nums;\n  color: #71717a;\n}\n.dark[_nghost-%COMP%]   .usage-globe-row-meta[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-globe-row-meta[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.usage-globe-services[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.4rem;\n}\n.usage-globe-services[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding-inline: 0.5rem;\n  font-size: 0.8rem;\n  color: #3f3f46;\n}\n.dark[_nghost-%COMP%]   .usage-globe-services[_ngcontent-%COMP%]   li[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-globe-services[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  color: #d4d4d8;\n}\n.usage-globe-empty[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.35rem;\n  padding: 1rem 0.5rem;\n}\n@media (prefers-reduced-motion: reduce) {\n  .usage-globe-bar[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%], \n   .usage-globe-label[_ngcontent-%COMP%] {\n    transition: none;\n  }\n}\n/*# sourceMappingURL=usage-globe.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UsageGlobeComponent, [{
    type: Component,
    args: [{ selector: "app-usage-globe", standalone: true, imports: [CommonModule, MatIconModule, MatProgressSpinnerModule, RouterLink, TranslocoModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<section class="usage-globe" *transloco="let t">
    <header class="usage-globe-header">
        <div class="min-w-0">
            <h2 class="usage-globe-title">{{ t('home.usageGlobe.title') }}</h2>
            <p class="usage-globe-subtitle">
                @if (loading()) {
                    {{ t('home.usageGlobe.loading') }}
                } @else if (failed()) {
                    {{ t('home.usageGlobe.error') }}
                } @else if (isEmpty()) {
                    {{ t('home.usageGlobe.emptySubtitle') }}
                } @else if (!countryCount()) {
                    {{ t('home.usageGlobe.subtitleUnscoped', { total: (totalRequests() | number) }) }}
                } @else {
                    {{ t('home.usageGlobe.subtitle', { total: (totalRequests() | number), countries: countryCount() }) }}
                }
            </p>
        </div>
        <div class="usage-globe-actions">
            @if (source() !== 'apiRequests' && !loading()) {
                <span class="usage-globe-chip" [title]="t('home.usageGlobe.sourceCreditsHint')">
                    <span class="usage-globe-chip__icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" focusable="false">
                            <path
                                d="M19.5 3.5 18 2l-1.5 1.5L15 2l-1.5 1.5L12 2l-1.5 1.5L9 2 7.5 3.5 6 2v14H3v3c0 1.66 1.34 3 3 3h12c1.66 0 3-1.34 3-3V2l-1.5 1.5zM19 19c0 .55-.45 1-1 1s-1-.45-1-1v-3H8V5h11v14z"
                            />
                            <path d="M9 7h6v2H9zm7 0h2v2h-2zM9 11h6v2H9zm7 0h2v2h-2z" />
                        </svg>
                    </span>
                    {{ t('home.usageGlobe.sourceCredits') }}
                </span>
            }
            <a class="usage-globe-link" routerLink="/settings/usage-report">
                {{ t('home.usageGlobe.openReport') }}
                <mat-icon class="!h-4 !w-4 !text-base">arrow_forward</mat-icon>
            </a>
        </div>
    </header>

    <div class="usage-globe-ranges" role="group" [attr.aria-label]="t('home.usageGlobe.rangeLabel')">
        @for (item of ranges; track item) {
            <button
                type="button"
                class="usage-globe-range"
                [class.usage-globe-range--active]="range() === item"
                [attr.aria-pressed]="range() === item"
                (click)="selectRange(item)"
            >
                {{ t('home.usageGlobe.ranges.' + item) }}
            </button>
        }
    </div>

    <div class="usage-globe-body">
        <div
            class="usage-globe-stage"
            role="img"
            [attr.aria-label]="t('home.usageGlobe.globeLabel')"
            (pointerdown)="onPointerDown($event)"
            (pointermove)="onPointerMove($event)"
            (pointerup)="onPointerUp()"
            (pointercancel)="onPointerUp()"
            (pointerleave)="onPointerUp()"
        >
            <canvas #globeCanvas class="usage-globe-canvas"></canvas>
            @for (row of labelled(); track row.code; let first = $first) {
                <div
                    class="usage-globe-label"
                    [class.usage-globe-label--hub]="first"
                    [attr.style]="'position-anchor: ' + anchorFor(row.code!) + '; opacity: ' + visibilityFor(row.code!)"
                >
                    <span class="usage-globe-label-code">{{ row.code }}</span>
                    <span>{{ row.total | number }}</span>
                </div>
            }
            @if (loading()) {
                <div class="usage-globe-overlay"><mat-spinner diameter="28"></mat-spinner></div>
            }
        </div>

        <div class="usage-globe-panel">
            @if (isEmpty() || failed()) {
                <div class="usage-globe-empty">
                    <mat-icon class="text-zinc-400 dark:text-zinc-500">travel_explore</mat-icon>
                    <p class="font-medium text-zinc-800 dark:text-zinc-100">{{ t('home.usageGlobe.emptyTitle') }}</p>
                    <p class="text-sm text-zinc-500 dark:text-zinc-400">{{ t('home.usageGlobe.emptyBody') }}</p>
                    <a class="usage-globe-link mt-2" routerLink="/postman">{{ t('home.usageGlobe.emptyCta') }}</a>
                </div>
            } @else if (!loading()) {
                <h3 class="usage-globe-panel-title">{{ t(countryCount() ? 'home.usageGlobe.countries' : 'home.usageGlobe.global') }}</h3>
                <ol class="usage-globe-list">
                    @for (row of rows().slice(0, 6); track row.code) {
                        <li>
                            <button type="button" class="usage-globe-row" (click)="openCountry(row)">
                                <span class="usage-globe-iso">
                                    @if (row.code) {
                                        {{ row.code }}
                                    } @else {
                                        <mat-icon class="!h-4 !w-4 !text-base">public</mat-icon>
                                    }
                                </span>
                                <span class="usage-globe-row-main">
                                    <span class="usage-globe-row-head">
                                        <span class="truncate">{{ row.name }}</span>
                                        <span class="usage-globe-row-count">{{ row.total | number }}</span>
                                    </span>
                                    <span class="usage-globe-bar"><span [style.width]="barWidth(row)"></span></span>
                                    @if (!row.code) {
                                        <span class="usage-globe-row-meta">{{ t('home.usageGlobe.globalHint') }}</span>
                                    }
                                    @if (row.failed) {
                                        <span class="usage-globe-row-meta">{{ t('home.usageGlobe.failedShare', { rate: failureRate(row) }) }}</span>
                                    }
                                </span>
                            </button>
                        </li>
                    }
                </ol>

                @if (services().length) {
                    <h3 class="usage-globe-panel-title mt-5">{{ t('home.usageGlobe.topServices') }}</h3>
                    <ul class="usage-globe-services">
                        @for (service of services().slice(0, 3); track service.code) {
                            <li>
                                <span class="truncate">{{ service.label }}</span>
                                <span class="usage-globe-row-count">{{ service.count | number }}</span>
                            </li>
                        }
                    </ul>
                }
            }
        </div>
    </div>
</section>
`, styles: ["/* src/app/modules/home/usage-globe/usage-globe.component.scss */\n:host {\n  display: block;\n  margin-bottom: 1.5rem;\n}\n.usage-globe {\n  container-type: inline-size;\n  position: relative;\n  overflow: hidden;\n  padding: 1.25rem 1.25rem 1.5rem;\n  border-radius: 16px;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n}\n:host-context(.dark) .usage-globe {\n  border-color: #27272a;\n  background: rgba(24, 24, 27, 0.9);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.usage-globe-header {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.75rem 1rem;\n}\n.usage-globe-title {\n  font-size: 0.9375rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: #18181b;\n}\n:host-context(.dark) .usage-globe-title {\n  color: #fafafa;\n}\n.usage-globe-subtitle {\n  margin-top: 0.2rem;\n  font-size: 0.8125rem;\n  color: #71717a;\n  font-variant-numeric: tabular-nums;\n}\n:host-context(.dark) .usage-globe-subtitle {\n  color: #a1a1aa;\n}\n.usage-globe-actions {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.usage-globe-ranges {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.35rem;\n  margin-top: 0.85rem;\n}\n.usage-globe-range {\n  height: 1.75rem;\n  padding: 0 0.7rem;\n  border-radius: 9999px;\n  border: 1px solid rgba(228, 228, 231, 0.9);\n  background: #ffffff;\n  color: #52525b;\n  font-size: 0.72rem;\n  font-weight: 600;\n  line-height: 1;\n  cursor: pointer;\n  transition:\n    background-color 140ms ease,\n    border-color 140ms ease,\n    color 140ms ease;\n}\n.usage-globe-range:hover {\n  border-color: #d4d4d8;\n  background: #fafafa;\n  color: #18181b;\n}\n.usage-globe-range--active {\n  border-color: #18181b;\n  background: #18181b;\n  color: #ffffff;\n}\n.usage-globe-range--active:hover {\n  border-color: #27272a;\n  background: #27272a;\n  color: #ffffff;\n}\n:host-context(.dark) .usage-globe-range {\n  border-color: #3f3f46;\n  background: #18181b;\n  color: #d4d4d8;\n}\n:host-context(.dark) .usage-globe-range:hover {\n  border-color: #52525b;\n  background: #27272a;\n  color: #ffffff;\n}\n:host-context(.dark) .usage-globe-range.usage-globe-range--active {\n  border-color: #f4f4f5;\n  background: #f4f4f5;\n  color: #18181b;\n}\n:host-context(.dark) .usage-globe-range.usage-globe-range--active:hover {\n  border-color: #ffffff;\n  background: #ffffff;\n  color: #18181b;\n}\n.usage-globe-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.2rem 0.65rem 0.2rem 0.25rem;\n  border: 1px solid rgba(199, 210, 254, 0.9);\n  border-radius: 9999px;\n  background:\n    linear-gradient(\n      90deg,\n      rgba(238, 242, 255, 0.9) 0%,\n      rgba(239, 246, 255, 0.8) 100%);\n  color: #3730a3;\n  font-size: 0.7rem;\n  font-weight: 600;\n}\n.usage-globe-chip__icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 1.5rem;\n  height: 1.5rem;\n  border-radius: 9999px;\n  background: #ffffff;\n  color: #4338ca;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.06);\n}\n.usage-globe-chip__icon svg {\n  width: 1rem;\n  height: 1rem;\n  fill: currentColor;\n}\n:host-context(.dark) .usage-globe-chip {\n  border-color: rgba(55, 48, 163, 0.65);\n  background: rgba(30, 27, 75, 0.55);\n  color: #c7d2fe;\n}\n:host-context(.dark) .usage-globe-chip__icon {\n  background: #18181b;\n  color: #a5b4fc;\n}\n.usage-globe-link {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.25rem;\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: #2563eb;\n}\n.usage-globe-link:hover {\n  text-decoration: underline;\n}\n:host-context(.dark) .usage-globe-link {\n  color: #60a5fa;\n}\n.usage-globe-body {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n  gap: 1.25rem;\n  margin-top: 1rem;\n  align-items: center;\n}\n@container (min-width: 640px) {\n  .usage-globe-body {\n    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);\n    gap: 2rem;\n  }\n}\n.usage-globe-stage {\n  position: relative;\n  width: 100%;\n  max-width: 380px;\n  aspect-ratio: 1;\n  margin-inline: auto;\n  cursor: grab;\n  touch-action: pan-y;\n}\n.usage-globe-stage:active {\n  cursor: grabbing;\n}\n.usage-globe-canvas {\n  width: 100%;\n  height: 100%;\n  contain: layout paint size;\n}\n.usage-globe-overlay {\n  position: absolute;\n  inset: 0;\n  display: grid;\n  place-items: center;\n}\n.usage-globe-label {\n  position: absolute;\n  bottom: anchor(top);\n  left: anchor(center);\n  translate: -50% -6px;\n  display: inline-flex;\n  gap: 0.35rem;\n  align-items: center;\n  padding: 0.2rem 0.5rem;\n  border-radius: 9999px;\n  border: 1px solid rgba(228, 228, 231, 0.9);\n  background: rgba(255, 255, 255, 0.94);\n  color: #18181b;\n  font-size: 0.7rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n  pointer-events: none;\n  backdrop-filter: blur(4px);\n  transition: opacity 0.35s ease;\n}\n:host-context(.dark) .usage-globe-label {\n  border-color: #3f3f46;\n  background: rgba(24, 24, 27, 0.9);\n  color: #fafafa;\n}\n.usage-globe-label--hub {\n  border-color: rgba(99, 102, 241, 0.55);\n  box-shadow: 0 4px 12px rgba(38, 66, 255, 0.14);\n}\n.usage-globe-label-code {\n  color: #2642ff;\n}\n:host-context(.dark) .usage-globe-label-code {\n  color: #60a5fa;\n}\n@supports not (anchor-name: --a) {\n  .usage-globe-label {\n    display: none;\n  }\n}\n.usage-globe-panel {\n  min-width: 0;\n}\n.usage-globe-panel-title {\n  margin-bottom: 0.5rem;\n  font-size: 0.6875rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: #71717a;\n}\n:host-context(.dark) .usage-globe-panel-title {\n  color: #a1a1aa;\n}\n.usage-globe-list {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.usage-globe-row {\n  display: flex;\n  width: 100%;\n  gap: 0.75rem;\n  align-items: flex-start;\n  padding: 0.5rem 0.5rem;\n  border-radius: 10px;\n  text-align: left;\n  transition: background-color 0.15s ease;\n}\n.usage-globe-row:not(:disabled):hover,\n.usage-globe-row:focus-visible {\n  background: #f4f4f5;\n}\n.usage-globe-row:focus-visible {\n  outline: 2px solid #2642ff;\n  outline-offset: 1px;\n}\n.usage-globe-row:disabled {\n  cursor: default;\n}\n:host-context(.dark) .usage-globe-row:not(:disabled):hover,\n:host-context(.dark) .usage-globe-row:focus-visible {\n  background: rgba(39, 39, 42, 0.75);\n}\n.usage-globe-iso {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  width: 2rem;\n  padding: 0.15rem 0;\n  border-radius: 6px;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  background: #fafafa;\n  color: #3f3f46;\n  font-size: 0.7rem;\n  font-weight: 700;\n  text-align: center;\n}\n:host-context(.dark) .usage-globe-iso {\n  border-color: #3f3f46;\n  background: #27272a;\n  color: #e4e4e7;\n}\n.usage-globe-row-main {\n  display: flex;\n  flex: 1;\n  min-width: 0;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.usage-globe-row-head {\n  display: flex;\n  justify-content: space-between;\n  gap: 0.75rem;\n  font-size: 0.85rem;\n  font-weight: 500;\n  color: #18181b;\n}\n:host-context(.dark) .usage-globe-row-head {\n  color: #fafafa;\n}\n.usage-globe-row-count {\n  flex: none;\n  font-variant-numeric: tabular-nums;\n  font-weight: 600;\n}\n.usage-globe-bar {\n  display: block;\n  height: 4px;\n  border-radius: 9999px;\n  background: #f4f4f5;\n  overflow: hidden;\n}\n.usage-globe-bar > span {\n  display: block;\n  height: 100%;\n  border-radius: inherit;\n  background: #2642ff;\n  transition: width 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);\n}\n:host-context(.dark) .usage-globe-bar {\n  background: #27272a;\n}\n:host-context(.dark) .usage-globe-bar > span {\n  background: #60a5fa;\n}\n.usage-globe-row-meta {\n  font-size: 0.7rem;\n  font-variant-numeric: tabular-nums;\n  color: #71717a;\n}\n:host-context(.dark) .usage-globe-row-meta {\n  color: #a1a1aa;\n}\n.usage-globe-services {\n  display: flex;\n  flex-direction: column;\n  gap: 0.4rem;\n}\n.usage-globe-services li {\n  display: flex;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding-inline: 0.5rem;\n  font-size: 0.8rem;\n  color: #3f3f46;\n}\n:host-context(.dark) .usage-globe-services li {\n  color: #d4d4d8;\n}\n.usage-globe-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.35rem;\n  padding: 1rem 0.5rem;\n}\n@media (prefers-reduced-motion: reduce) {\n  .usage-globe-bar > span,\n  .usage-globe-label {\n    transition: none;\n  }\n}\n/*# sourceMappingURL=usage-globe.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UsageGlobeComponent, { className: "UsageGlobeComponent", filePath: "src/app/modules/home/usage-globe/usage-globe.component.ts", lineNumber: 89 });
})();

// src/app/modules/home/home-dashboard.util.ts
var SERVICE_DISTRIBUTION_PALETTE = [
  "#2642FF",
  "#0EA5E9",
  "#10B981",
  "#6366F1",
  "#F43F5E",
  "#14B8A6",
  "#71717A"
];
var SERVICE_KEY_ALIASES = {
  applookup: "smartCheck",
  app_lookup: "smartCheck",
  smartcheck: "smartCheck",
  smart_check: "smartCheck",
  verifik: "smartCheck",
  facerecognition: "faceRecognition",
  face_recognition: "faceRecognition",
  smartaccess: "smartAccess",
  smart_access: "smartAccess",
  smartenroll: "smartEnroll",
  smart_enroll: "smartEnroll",
  smartlink: "smartLink",
  smart_link: "smartLink",
  smartscan: "smartScan",
  smart_scan: "smartScan",
  smartreports: "smartReports",
  smart_reports: "smartReports",
  smartreport: "smartReports",
  smartbatch: "smartBatch",
  smart_batch: "smartBatch",
  smartfleet: "smartFleet",
  smart_fleet: "smartFleet",
  smartmonitor: "smartMonitor",
  smart_monitor: "smartMonitor",
  smarttools: "smartTools",
  smart_tools: "smartTools",
  humanauthn: "humanAuthn",
  ocr: "ocr",
  biometrics: "faceRecognition"
};
var humanizeServiceCode = (raw) => {
  const cleaned = raw.trim().replace(/[_-]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2");
  if (!cleaned) {
    return "";
  }
  if (cleaned.toLowerCase() === "ocr") {
    return "OCR";
  }
  return cleaned.replace(/\b\w/g, (ch) => ch.toUpperCase());
};
var canonicalizeServiceCategory = (category) => {
  const compact = category.trim().toLowerCase().replace(/[\s-]+/g, "");
  return SERVICE_KEY_ALIASES[compact] ?? category.trim();
};
var resolveServiceDistributionItems = (distribution, translateLabel) => {
  const categories = distribution?.categories ?? [];
  const counts = distribution?.series?.[1]?.data ?? distribution?.series?.[0]?.data ?? [];
  if (categories.length === 0) {
    return [];
  }
  const rawCounts = categories.map((_, idx) => Math.max(0, Number(counts[idx]) || 0));
  const total = rawCounts.reduce((acc, value) => acc + value, 0);
  return categories.map((rawCategory, idx) => {
    const count = rawCounts[idx];
    const canonicalKey = canonicalizeServiceCategory(rawCategory);
    const percentage = total > 0 ? Number((count * 100 / total).toFixed(2)) : 0;
    return {
      key: canonicalKey || rawCategory,
      label: translateLabel(canonicalKey, rawCategory),
      count,
      percentage,
      color: "#2642FF"
    };
  }).sort((a, b) => b.count - a.count || b.percentage - a.percentage || a.label.localeCompare(b.label)).map((item, sortedIndex) => __spreadProps(__spreadValues({}, item), {
    color: SERVICE_DISTRIBUTION_PALETTE[sortedIndex % SERVICE_DISTRIBUTION_PALETTE.length]
  }));
};
var buildTopEndpointsPodium = (overallCodes, topSalesData, resolveDisplayName) => {
  const failedByCode = /* @__PURE__ */ new Map();
  for (const sale of topSalesData ?? []) {
    failedByCode.set(sale._id, Math.max(0, Number(sale.failed) || 0));
  }
  const overall = (overallCodes ?? []).filter((entry) => (Number(entry?.count) || 0) > 0);
  if (overall.length > 0) {
    return overall.slice(0, 5).map((entry) => ({
      code: entry._id,
      count: Number(entry.count) || 0,
      failed: failedByCode.get(entry._id) ?? 0,
      displayName: resolveDisplayName(entry._id)
    }));
  }
  return [...topSalesData ?? []].filter((entry) => (Number(entry?.total) || 0) > 0).sort((a, b) => (Number(b.total) || 0) - (Number(a.total) || 0)).slice(0, 5).map((entry) => ({
    code: entry._id,
    count: Number(entry.total) || 0,
    failed: Math.max(0, Number(entry.failed) || 0),
    displayName: resolveDisplayName(entry._id)
  }));
};
var aggregateWeeklyBuckets = (series) => (series ?? []).map((bucket) => Math.max(0, Math.round((bucket ?? []).reduce((acc, item) => acc + (Number(item?.count) || 0), 0))));
var hasWeeklyActivity = (values) => values.some((value) => value > 0);
var computeNiceIntegerYAxisMax = (values, tickAmount = 4) => {
  const peak = Math.max(0, ...values.map((v) => Math.ceil(Number(v) || 0)));
  if (peak <= tickAmount) {
    return tickAmount;
  }
  return Math.ceil(peak / tickAmount) * tickAmount;
};

// src/app/modules/home/home.component.ts
var HomeComponent_Conditional_20_Defer_4_DepsFn = () => [UsageGlobeComponent];
var _c06 = (a0) => ({ name: a0 });
var _c14 = () => ["/postman"];
var _c24 = (a0) => ({ country: a0 });
var _c32 = (a0) => ({ amount: a0 });
var _c4 = (a0) => ({ multiplier: a0 });
var _c5 = (a0) => ({ expiresAt: a0 });
var _c6 = (a0, a1) => ({ multiplier: a0, exampleReceived: a1 });
var _forTrack03 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.titleKey;
var _forTrack2 = ($index, $item) => $item.code;
var _forTrack3 = ($index, $item) => $item.key;
function HomeComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 20)(1, "div", 21)(2, "verifik-snowfall", 22);
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("density", 78);
  }
}
function HomeComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "mat-icon", 23);
    \u0275\u0275text(2, "ac_unit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "seasonal.holidayBadge"));
  }
}
function HomeComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h1", 24);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 25);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 4, "home.welcome.greeting", \u0275\u0275pureFunction1(9, _c06, ctx_r0.userFirstName() || \u0275\u0275pipeBind1(2, 2, "home.welcome.fallbackName"))), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 7, "home.welcome.greetingSubtitle"), " ");
  }
}
function HomeComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h1", 24);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 25);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "home.welcome.title"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 4, "home.welcome.subtitle"), " ");
  }
}
function HomeComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275listener("click", function HomeComponent_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.seasonalTheme.toggleSnow());
    });
    \u0275\u0275elementStart(2, "mat-icon", 27);
    \u0275\u0275text(3, " ac_unit ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 28);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 4, "seasonal.snowToggle"))("aria-pressed", ctx_r0.seasonalTheme.snowEnabled());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 6, "seasonal.snowToggle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 8, ctx_r0.seasonalTheme.snowEnabled() ? "seasonal.snowOn" : "seasonal.snowOff"), " ");
  }
}
function HomeComponent_Conditional_8_Conditional_1_Conditional_9_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const country_r3 = ctx.$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(3, _c14))("queryParams", \u0275\u0275pureFunction1(4, _c24, country_r3));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", country_r3, " ");
  }
}
function HomeComponent_Conditional_8_Conditional_1_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36)(1, "span", 40);
    \u0275\u0275text(2, " Pinned countries: ");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, HomeComponent_Conditional_8_Conditional_1_Conditional_9_For_4_Template, 2, 6, "a", 41, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.pinnedOnboardingCountries());
  }
}
function HomeComponent_Conditional_8_Conditional_1_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 38)(1, "mat-icon", 42);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const goalAction_r4 = \u0275\u0275nextContext();
    \u0275\u0275property("href", goalAction_r4.externalUrl, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(goalAction_r4.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(goalAction_r4.ctaLabel);
  }
}
function HomeComponent_Conditional_8_Conditional_1_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 39)(1, "mat-icon", 42);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const goalAction_r4 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", goalAction_r4.route)("queryParams", goalAction_r4.queryParams);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(goalAction_r4.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(goalAction_r4.ctaLabel);
  }
}
function HomeComponent_Conditional_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 29)(1, "div", 31)(2, "div", 32)(3, "span", 33)(4, "mat-icon", 34);
    \u0275\u0275text(5, "rocket_launch");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, " Your Workspace Focus ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 35);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, HomeComponent_Conditional_8_Conditional_1_Conditional_9_Template, 5, 0, "div", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 37);
    \u0275\u0275template(11, HomeComponent_Conditional_8_Conditional_1_Conditional_11_Template, 5, 3, "a", 38)(12, HomeComponent_Conditional_8_Conditional_1_Conditional_12_Template, 5, 4, "a", 39);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const goalAction_r4 = ctx;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", goalAction_r4.goalLabel, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.pinnedOnboardingCountries().length > 0 ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(goalAction_r4.externalUrl ? 11 : goalAction_r4.route ? 12 : -1);
  }
}
function HomeComponent_Conditional_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 30)(1, "div", 43)(2, "div", 44)(3, "div", 45)(4, "mat-icon", 46);
    \u0275\u0275text(5, "auto_awesome");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 47)(7, "span", 48);
    \u0275\u0275text(8, " What's New in Your Billing ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "h2", 49);
    \u0275\u0275text(10, " What's New: One Global Subscription & Lower Biometric Pricing ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 50);
    \u0275\u0275text(12, " Lower HumanID (from $0.070) & Scan Agent OCR (from $0.025), zero double-billing MAU waiver, 12-month top-up credit validity, and a 60-day face-storage grace window for legacy accounts. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 51)(14, "a", 52)(15, "span");
    \u0275\u0275text(16, "View Unified Plans & Per-Unit Rates");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "mat-icon", 53);
    \u0275\u0275text(18, "arrow_forward");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(19, "button", 54);
    \u0275\u0275listener("click", function HomeComponent_Conditional_8_Conditional_2_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.dismissWhatsNewBillingCard());
    });
    \u0275\u0275elementStart(20, "mat-icon", 55);
    \u0275\u0275text(21, "close");
    \u0275\u0275elementEnd()()()();
  }
}
function HomeComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-home-notification-banners");
    \u0275\u0275template(1, HomeComponent_Conditional_8_Conditional_1_Template, 13, 3, "section", 29)(2, HomeComponent_Conditional_8_Conditional_2_Template, 22, 0, "section", 30);
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_1_0 = ctx_r0.personalizedGoalAction()) ? 1 : -1, tmp_1_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.showWhatsNewBillingCard() ? 2 : -1);
  }
}
function HomeComponent_Conditional_9_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "number");
    \u0275\u0275pipe(2, "transloco");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 4, "home.companyVerification.pendingTitle", \u0275\u0275pureFunction1(7, _c32, \u0275\u0275pipeBind2(1, 1, ctx_r0.welcomeCreditsAmount(), "1.0-2"))), " ");
  }
}
function HomeComponent_Conditional_9_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "number");
    \u0275\u0275pipe(2, "transloco");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 4, "home.companyVerification.title", \u0275\u0275pureFunction1(7, _c32, \u0275\u0275pipeBind2(1, 1, ctx_r0.welcomeCreditsAmount(), "1.0-2"))), " ");
  }
}
function HomeComponent_Conditional_9_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "number");
    \u0275\u0275pipe(2, "transloco");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 4, "home.companyVerification.pendingBody", \u0275\u0275pureFunction1(7, _c32, \u0275\u0275pipeBind2(1, 1, ctx_r0.welcomeCreditsAmount(), "1.0-2"))), " ");
  }
}
function HomeComponent_Conditional_9_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "number");
    \u0275\u0275pipe(2, "transloco");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 4, "home.companyVerification.body", \u0275\u0275pureFunction1(7, _c32, \u0275\u0275pipeBind2(1, 1, ctx_r0.welcomeCreditsAmount(), "1.0-2"))), " ");
  }
}
function HomeComponent_Conditional_9_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 66);
  }
}
function HomeComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 4)(1, "ol", 56)(2, "li", 57)(3, "span", 58)(4, "span", 59);
    \u0275\u0275text(5, "1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 60);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "li", 57)(10, "span", 58)(11, "span", 59);
    \u0275\u0275text(12, "2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 60);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "li", 57)(17, "span", 58)(18, "span", 59);
    \u0275\u0275text(19, "3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 60);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "transloco");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(23, "div", 61)(24, "div", 62)(25, "h2", 63);
    \u0275\u0275template(26, HomeComponent_Conditional_9_Conditional_26_Template, 3, 9)(27, HomeComponent_Conditional_9_Conditional_27_Template, 3, 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "p", 64);
    \u0275\u0275template(29, HomeComponent_Conditional_9_Conditional_29_Template, 3, 9)(30, HomeComponent_Conditional_9_Conditional_30_Template, 3, 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "button", 65);
    \u0275\u0275listener("click", function HomeComponent_Conditional_9_Template_button_click_31_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.startKycVerification());
    });
    \u0275\u0275template(32, HomeComponent_Conditional_9_Conditional_32_Template, 1, 0, "mat-spinner", 66);
    \u0275\u0275text(33);
    \u0275\u0275pipe(34, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 67);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(36, "svg", 68);
    \u0275\u0275element(37, "rect", 69)(38, "rect", 70)(39, "circle", 71)(40, "path", 72);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("data-step", ctx_r0.companyVerificationStep());
    \u0275\u0275advance();
    \u0275\u0275classProp("company-verification-step--active", ctx_r0.companyVerificationStep() === 1)("company-verification-step--complete", ctx_r0.companyVerificationStep() > 1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 17, "home.companyVerification.step1"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("company-verification-step--active", ctx_r0.companyVerificationStep() === 2)("company-verification-step--complete", ctx_r0.companyVerificationStep() > 2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 19, "home.companyVerification.step2"), " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(22, 21, "home.companyVerification.step3"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.companyVerificationPending() ? 26 : 27);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.companyVerificationPending() ? 29 : 30);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.accountEnv.verifyCompanyLoading() || ctx_r0.companyVerificationPending());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.accountEnv.verifyCompanyLoading() ? 32 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(34, 23, ctx_r0.accountEnv.kybOnboardingEnabled() || ctx_r0.kycLabelPending() ? "home.companyVerification.cta" : "home.companyVerification.kycCta"), " ");
  }
}
function HomeComponent_Conditional_10_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, "addCredits.promo.bringBack.bodyTriple", \u0275\u0275pureFunction1(4, _c4, ((tmp_2_0 = ctx_r0.bringBackOffer()) == null ? null : tmp_2_0.multiplier) || 3)), " ");
  }
}
function HomeComponent_Conditional_10_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, "addCredits.promo.bringBack.body", \u0275\u0275pureFunction2(4, _c6, ((tmp_2_0 = ctx_r0.bringBackOffer()) == null ? null : tmp_2_0.multiplier) || 2, ctx_r0.bringBackExampleReceived())), " ");
  }
}
function HomeComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 5)(1, "div", 73)(2, "div", 74)(3, "div", 75)(4, "mat-icon", 76);
    \u0275\u0275text(5, "local_offer");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 31)(7, "p", 77);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "h2", 78);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 79);
    \u0275\u0275template(14, HomeComponent_Conditional_10_Conditional_14_Template, 2, 6)(15, HomeComponent_Conditional_10_Conditional_15_Template, 2, 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "p", 80);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "date");
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 81)(21, "a", 82)(22, "mat-icon", 42);
    \u0275\u0275text(23, "payments");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span");
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "a", 83)(28, "mat-icon", 84);
    \u0275\u0275text(29, "credit_card");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span");
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "transloco");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_2_0;
    let tmp_3_0;
    let tmp_4_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 6, "addCredits.promo.bringBack.badge"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(12, 8, "addCredits.promo.bringBack.title", \u0275\u0275pureFunction1(21, _c4, ((tmp_2_0 = ctx_r0.bringBackOffer()) == null ? null : tmp_2_0.multiplier) || 2)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(((tmp_3_0 = ctx_r0.bringBackOffer()) == null ? null : tmp_3_0.tier) === "triple" ? 14 : 15);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(19, 14, "addCredits.promo.bringBack.deadline", \u0275\u0275pureFunction1(23, _c5, \u0275\u0275pipeBind2(18, 11, (tmp_4_0 = ctx_r0.bringBackOffer()) == null ? null : tmp_4_0.expiresAt, "medium") || "")), " ");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(26, 17, "addCredits.promo.bringBack.ctaRecharge"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(32, 19, "addCredits.promo.bringBack.ctaSubscribe"));
  }
}
function HomeComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 6)(1, "div", 85)(2, "div", 86)(3, "p", 87);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "h2", 88);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 89);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 90);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 91);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "date");
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "a", 92);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 93);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(23, "svg", 94);
    \u0275\u0275element(24, "rect", 95)(25, "rect", 96)(26, "circle", 97);
    \u0275\u0275elementStart(27, "text", 98);
    \u0275\u0275text(28, " 2x ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_5_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 6, "addCredits.promo.weekOneUsd50.badge"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 8, "addCredits.promo.weekOneUsd50.title"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 10, "addCredits.promo.weekOneUsd50.body"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 12, "addCredits.promo.weekOneUsd50.accountCreatedNotice"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(18, 17, "addCredits.promo.weekOneUsd50.deadline", \u0275\u0275pureFunction1(22, _c5, \u0275\u0275pipeBind2(17, 14, (tmp_5_0 = ctx_r0.weekOneUsd50Promotion()) == null ? null : tmp_5_0.expiresAt, "medium") || "")), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 20, "addCredits.purchaseCredits"), " ");
  }
}
function HomeComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-home-get-started");
  }
}
function HomeComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "aside", 8)(1, "app-onboarding-quests", 99);
    \u0275\u0275listener("openExplanation", function HomeComponent_Conditional_14_Template_app_onboarding_quests_openExplanation_1_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.openTaskExplanation($event.taskId, $event.status));
    })("startKyc", function HomeComponent_Conditional_14_Template_app_onboarding_quests_startKyc_1_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.startKycVerification());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("onboarding", ctx_r0.onboarding())("verifyingTaskId", ctx_r0.verifyingTaskId())("verificationError", ctx_r0.verificationError())("taskLink", ctx_r0.getTaskLink);
  }
}
function HomeComponent_Conditional_20_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 100);
    \u0275\u0275element(1, "mat-spinner", 102);
    \u0275\u0275elementStart(2, "span", 103);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 1, "home.stats.loading"));
  }
}
function HomeComponent_Conditional_20_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "div", 101)(2, "div", 104)(3, "div", 105);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 106);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 104)(9, "div", 105);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 106);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 104)(15, "div", 105);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 106);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 104)(21, "div", 105);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 106);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const totals_r8 = \u0275\u0275nextContext(2).getTotals();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(totals_r8.total);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 8, "home.stats.totalValidations"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(totals_r8.ok);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 10, "home.stats.successful"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(totals_r8.failed);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 12, "home.stats.failed"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(23, 14, totals_r8.credits, "1.0-3"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(26, 17, "home.stats.creditsUsed"), " ");
  }
}
function HomeComponent_Conditional_20_Defer_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-usage-globe", 107);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("services", ctx_r0.globeServices());
  }
}
function HomeComponent_Conditional_20_DeferPlaceholder_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 108);
  }
}
function HomeComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, HomeComponent_Conditional_20_Conditional_0_Template, 5, 3, "div", 100)(1, HomeComponent_Conditional_20_Conditional_1_Template, 27, 19, "div", 101)(2, HomeComponent_Conditional_20_Defer_2_Template, 1, 1)(3, HomeComponent_Conditional_20_DeferPlaceholder_3_Template, 1, 0);
    \u0275\u0275defer(4, 2, HomeComponent_Conditional_20_Defer_4_DepsFn, null, 3);
    \u0275\u0275deferOnViewport(0, -1);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r0.loading() ? 0 : 1);
  }
}
function HomeComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "p", 109);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 110);
    \u0275\u0275listener("click", function HomeComponent_Conditional_21_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.openAuthModal());
    });
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "home.stats.signInPrompt"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 4, "home.stats.signIn"), " ");
  }
}
function HomeComponent_Conditional_22_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "apx-chart", 117);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("chart", ctx_r0.chartWeeklyExpenses.chart)("colors", ctx_r0.chartWeeklyExpenses.colors)("series", ctx_r0.chartWeeklyExpenses.series)("stroke", ctx_r0.chartWeeklyExpenses.stroke)("tooltip", ctx_r0.chartWeeklyExpenses.tooltip)("xaxis", ctx_r0.chartWeeklyExpenses.xaxis)("yaxis", ctx_r0.chartWeeklyExpenses.yaxis);
  }
}
function HomeComponent_Conditional_22_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "apx-chart", 117);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("chart", ctx_r0.chartMonthlyExpenses.chart)("colors", ctx_r0.chartMonthlyExpenses.colors)("series", ctx_r0.chartMonthlyExpenses.series)("stroke", ctx_r0.chartMonthlyExpenses.stroke)("tooltip", ctx_r0.chartMonthlyExpenses.tooltip)("xaxis", ctx_r0.chartMonthlyExpenses.xaxis)("yaxis", ctx_r0.chartMonthlyExpenses.yaxis);
  }
}
function HomeComponent_Conditional_22_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "apx-chart", 117);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("chart", ctx_r0.chartYearlyExpenses.chart)("colors", ctx_r0.chartYearlyExpenses.colors)("series", ctx_r0.chartYearlyExpenses.series)("stroke", ctx_r0.chartYearlyExpenses.stroke)("tooltip", ctx_r0.chartYearlyExpenses.tooltip)("xaxis", ctx_r0.chartYearlyExpenses.xaxis)("yaxis", ctx_r0.chartYearlyExpenses.yaxis);
  }
}
function HomeComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 13)(1, "div", 111)(2, "div", 112)(3, "div", 113);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 114);
    \u0275\u0275text(7);
    \u0275\u0275elementStart(8, "span", 115);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 116);
    \u0275\u0275template(12, HomeComponent_Conditional_22_Conditional_12_Template, 1, 7, "apx-chart", 117);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 112)(14, "div", 113);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 114);
    \u0275\u0275text(18);
    \u0275\u0275elementStart(19, "span", 115);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 116);
    \u0275\u0275template(23, HomeComponent_Conditional_22_Conditional_23_Template, 1, 7, "apx-chart", 117);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 112)(25, "div", 113);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 114);
    \u0275\u0275text(29);
    \u0275\u0275elementStart(30, "span", 115);
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 116);
    \u0275\u0275template(34, HomeComponent_Conditional_22_Conditional_34_Template, 1, 7, "apx-chart", 117);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const dashboard_r10 = ctx;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 12, "home.stats.weeklyExpenses"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatCredits(dashboard_r10.weeklyExpenses == null ? null : dashboard_r10.weeklyExpenses.amount), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 14, "home.stats.creditsUnit"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.chartWeeklyExpenses ? 12 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 16, "home.stats.monthlyExpenses"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatCredits(dashboard_r10.monthlyExpenses == null ? null : dashboard_r10.monthlyExpenses.amount), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(21, 18, "home.stats.creditsUnit"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.chartMonthlyExpenses ? 23 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(27, 20, "home.stats.yearlyExpenses"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatCredits(dashboard_r10.yearlyExpenses == null ? null : dashboard_r10.yearlyExpenses.amount), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(32, 22, "home.stats.creditsUnit"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.chartYearlyExpenses ? 34 : -1);
  }
}
function HomeComponent_Conditional_24_Conditional_1_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "apx-chart", 136);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("chart", ctx_r0.chartLastMonth.chart)("colors", ctx_r0.chartLastMonth.colors)("dataLabels", ctx_r0.chartLastMonth.dataLabels)("fill", ctx_r0.chartLastMonth.fill)("grid", ctx_r0.chartLastMonth.grid)("legend", ctx_r0.chartLastMonth.legend)("series", ctx_r0.chartLastMonth.series)("stroke", ctx_r0.chartLastMonth.stroke)("tooltip", ctx_r0.chartLastMonth.tooltip)("xaxis", ctx_r0.chartLastMonth.xaxis)("yaxis", ctx_r0.chartLastMonth.yaxis);
  }
}
function HomeComponent_Conditional_24_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 118)(1, "div", 120)(2, "h3", 121);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 124);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275declareLet(8)(9)(10);
    \u0275\u0275elementStart(11, "div", 127)(12, "div", 128)(13, "div", 129);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 130)(17, "span");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 131);
    \u0275\u0275text(20, "100%");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "div", 128)(22, "div", 129);
    \u0275\u0275element(23, "span", 132);
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 130)(27, "span");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span", 131);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(31, "div", 128)(32, "div", 129);
    \u0275\u0275element(33, "span", 133);
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "div", 130)(37, "span");
    \u0275\u0275text(38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "span", 134);
    \u0275\u0275text(40);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(41, "div", 135);
    \u0275\u0275template(42, HomeComponent_Conditional_24_Conditional_1_Conditional_42_Template, 1, 11, "apx-chart", 136);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const last30_r11 = ctx;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 11, "home.stats.last30Days"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("30 ", \u0275\u0275pipeBind1(7, 13, "home.stats.days"), "");
    const okSum_r12 = ctx_r0.sumSeries(last30_r11.series == null ? null : last30_r11.series[0] == null ? null : last30_r11.series[0].data);
    const notFoundSum_r13 = ctx_r0.sumSeries(last30_r11.series == null ? null : last30_r11.series[1] == null ? null : last30_r11.series[1].data);
    const totalReq_r14 = last30_r11.amount || okSum_r12 + notFoundSum_r13;
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 15, "home.stats.requestsTotal"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(totalReq_r14);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(25, 17, "home.stats.requestsSuccess"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(okSum_r12);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r0.percentOf(okSum_r12, totalReq_r14), "%");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(35, 19, "home.stats.requestsNotFound"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(notFoundSum_r13);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r0.percentOf(notFoundSum_r13, totalReq_r14), "%");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.chartLastMonth ? 42 : -1);
  }
}
function HomeComponent_Conditional_24_Conditional_8_For_3_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 146);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const top_r15 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", top_r15.failed, " ", \u0275\u0275pipeBind1(2, 2, "home.stats.failed"), " ");
  }
}
function HomeComponent_Conditional_24_Conditional_8_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 138)(1, "div", 139);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 140)(4, "div", 141);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 142);
    \u0275\u0275element(7, "div", 143);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 144)(9, "span", 145);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, HomeComponent_Conditional_24_Conditional_8_For_3_Conditional_11_Template, 3, 4, "span", 146);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const top_r15 = ctx.$implicit;
    const \u0275$index_560_r16 = ctx.$index;
    \u0275\u0275nextContext();
    const maxCount_r17 = \u0275\u0275readContextLet(0);
    \u0275\u0275classProp("performer-row-top", \u0275$index_560_r16 === 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275$index_560_r16 + 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", top_r15.displayName, " ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", top_r15.count / maxCount_r17 * 100, "%");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(top_r15.count);
    \u0275\u0275advance();
    \u0275\u0275conditional(top_r15.failed > 0 ? 11 : -1);
  }
}
function HomeComponent_Conditional_24_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "div", 122);
    \u0275\u0275repeaterCreate(2, HomeComponent_Conditional_24_Conditional_8_For_3_Template, 12, 8, "div", 137, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275storeLet(((tmp_3_0 = ctx_r0.podium()[0]) == null ? null : tmp_3_0.count) || 1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.podium());
  }
}
function HomeComponent_Conditional_24_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 123)(1, "div", 147)(2, "mat-icon");
    \u0275\u0275text(3, "bar_chart");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 148);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 149);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "a", 150);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 3, "home.stats.topEndpointsEmptyTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 5, "home.stats.topEndpointsEmptyBody"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 7, "home.stats.openPostman"), " ");
  }
}
function HomeComponent_Conditional_24_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 125);
    \u0275\u0275element(1, "apx-chart", 151);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("chart", ctx_r0.chartUsageLine.chart)("colors", ctx_r0.chartUsageLine.colors)("dataLabels", ctx_r0.chartUsageLine.dataLabels)("fill", ctx_r0.chartUsageLine.fill)("grid", ctx_r0.chartUsageLine.grid)("labels", ctx_r0.chartUsageLine.labels)("legend", ctx_r0.chartUsageLine.legend)("plotOptions", ctx_r0.chartUsageLine.plotOptions)("series", ctx_r0.chartUsageLine.series)("states", ctx_r0.chartUsageLine.states)("stroke", ctx_r0.chartUsageLine.stroke)("tooltip", ctx_r0.chartUsageLine.tooltip)("xaxis", ctx_r0.chartUsageLine.xaxis)("yaxis", ctx_r0.chartUsageLine.yaxis);
  }
}
function HomeComponent_Conditional_24_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 123)(1, "div", 147)(2, "mat-icon");
    \u0275\u0275text(3, "calendar_today");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 148);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 149);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 2, "home.stats.weeklyUsageEmptyTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 4, "home.stats.weeklyUsageEmptyBody"), " ");
  }
}
function HomeComponent_Conditional_24_Conditional_20_Conditional_8_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 155)(1, "div", 158);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 159);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const topItem_r18 = \u0275\u0275readContextLet(1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 2, topItem_r18.percentage, "1.0-1"), "% ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", topItem_r18.label, " ");
  }
}
function HomeComponent_Conditional_24_Conditional_20_Conditional_8_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 157)(1, "div", 160)(2, "span", 161);
    \u0275\u0275element(3, "span", 162);
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 163)(7, "span", 164);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "strong");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "number");
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(13, "progress", 165);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r19 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("background", item_r19.color);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r19.label);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", item_r19.count, " ", \u0275\u0275pipeBind1(9, 10, "home.stats.requestsShort"), "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(12, 12, item_r19.percentage, "1.0-2"), "%");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("--progress-bar-fill", item_r19.color);
    \u0275\u0275property("value", item_r19.percentage);
    \u0275\u0275attribute("aria-label", item_r19.label + ": " + item_r19.percentage + "%");
  }
}
function HomeComponent_Conditional_24_Conditional_20_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0)(1);
    \u0275\u0275elementStart(2, "div", 152)(3, "div", 153);
    \u0275\u0275element(4, "apx-chart", 154);
    \u0275\u0275template(5, HomeComponent_Conditional_24_Conditional_20_Conditional_8_Conditional_5_Template, 6, 5, "div", 155);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "ul", 156);
    \u0275\u0275repeaterCreate(7, HomeComponent_Conditional_24_Conditional_20_Conditional_8_For_8_Template, 14, 15, "li", 157, _forTrack3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    const items_r20 = ctx_r0.distributionItems();
    \u0275\u0275advance();
    const topItem_r21 = \u0275\u0275storeLet(items_r20[0]);
    \u0275\u0275advance(3);
    \u0275\u0275property("chart", ctx_r0.chartDistribution.chart)("colors", ctx_r0.chartDistribution.colors)("dataLabels", ctx_r0.chartDistribution.dataLabels)("labels", ctx_r0.chartDistribution.labels)("legend", ctx_r0.chartDistribution.legend)("plotOptions", ctx_r0.chartDistribution.plotOptions)("series", ctx_r0.chartDistribution.series)("stroke", ctx_r0.chartDistribution.stroke)("tooltip", ctx_r0.chartDistribution.tooltip);
    \u0275\u0275advance();
    \u0275\u0275conditional(topItem_r21 ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(items_r20);
  }
}
function HomeComponent_Conditional_24_Conditional_20_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 123)(1, "div", 147)(2, "mat-icon");
    \u0275\u0275text(3, "donut_large");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 148);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 1, "home.stats.noData"), " ");
  }
}
function HomeComponent_Conditional_24_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 126)(1, "div", 120)(2, "h3", 121);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 124);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, HomeComponent_Conditional_24_Conditional_20_Conditional_8_Template, 9, 11, "div", 152)(9, HomeComponent_Conditional_24_Conditional_20_Conditional_9_Template, 7, 3, "div", 123);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 3, "home.stats.serviceDistribution"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("30 ", \u0275\u0275pipeBind1(7, 5, "home.stats.days"), "");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.hasDistributionTraffic() && ctx_r0.chartDistribution ? 8 : 9);
  }
}
function HomeComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 13);
    \u0275\u0275template(1, HomeComponent_Conditional_24_Conditional_1_Template, 43, 21, "div", 118);
    \u0275\u0275elementStart(2, "div", 119)(3, "div", 118)(4, "div", 120)(5, "h3", 121);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, HomeComponent_Conditional_24_Conditional_8_Template, 4, 1, "div", 122)(9, HomeComponent_Conditional_24_Conditional_9_Template, 13, 9, "div", 123);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 118)(11, "div", 120)(12, "h3", 121);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 124);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(18, HomeComponent_Conditional_24_Conditional_18_Template, 2, 14, "div", 125)(19, HomeComponent_Conditional_24_Conditional_19_Template, 10, 6, "div", 123);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(20, HomeComponent_Conditional_24_Conditional_20_Template, 10, 7, "div", 126);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_2_0;
    const dashboard_r22 = ctx;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_2_0 = dashboard_r22.lastMonthRequests) ? 1 : -1, tmp_2_0);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 7, "home.stats.topEndpoints"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.podium().length > 0 ? 8 : 9);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 9, "home.stats.weeklyUsage"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("7 ", \u0275\u0275pipeBind1(17, 11, "home.stats.days"), "");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.hasWeeklyUsageData() && ctx_r0.chartUsageLine ? 18 : 19);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(dashboard_r22.distribution ? 20 : -1);
  }
}
function HomeComponent_For_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 17)(1, "div", 166)(2, "div", 167)(3, "mat-icon");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "mat-icon", 168);
    \u0275\u0275text(6, "north_east");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div")(8, "div", 169);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 170);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r23 = ctx.$implicit;
    \u0275\u0275property("routerLink", item_r23.link);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("data-accent", item_r23.accent);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r23.icon);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 5, item_r23.titleKey), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 7, item_r23.subtitleKey), " ");
  }
}
function HomeComponent_For_34_For_6_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 173)(1, "div", 175)(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 176)(5, "div", 177);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 178);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "mat-icon", 179);
    \u0275\u0275text(12, "chevron_right");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r24 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("routerLink", item_r24.link);
    \u0275\u0275advance();
    \u0275\u0275attribute("data-accent", item_r24.accent);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r24.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 5, item_r24.titleKey), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 7, item_r24.subtitleKey), " ");
  }
}
function HomeComponent_For_34_For_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 180);
    \u0275\u0275listener("click", function HomeComponent_For_34_For_6_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r25);
      const item_r24 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onShortcutActivate(item_r24));
    });
    \u0275\u0275elementStart(1, "div", 175)(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 176)(5, "div", 177);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 178);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "mat-icon", 179);
    \u0275\u0275text(12, "chevron_right");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r24 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275attribute("data-accent", item_r24.accent);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r24.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 4, item_r24.titleKey), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 6, item_r24.subtitleKey), " ");
  }
}
function HomeComponent_For_34_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, HomeComponent_For_34_For_6_Conditional_0_Template, 13, 9, "a", 173)(1, HomeComponent_For_34_For_6_Conditional_1_Template, 13, 8, "button", 174);
  }
  if (rf & 2) {
    const item_r24 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r0.isShortcutLink(item_r24) ? 0 : 1);
  }
}
function HomeComponent_For_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "h3", 171);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 172);
    \u0275\u0275repeaterCreate(5, HomeComponent_For_34_For_6_Template, 2, 1, null, null, _forTrack03);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const group_r26 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, group_r26.titleKey), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(group_r26.items);
  }
}
var WHATS_NEW_BILLING_DISMISSED_KEY = "verifik_whats_new_unified_billing_dismissed_v1";
function resolvePersonalizedGoalAction(profile) {
  if (!profile)
    return null;
  const goal = String(profile.primaryGoal || "").trim();
  const primaryCountry = String(profile.primaryCountry || profile.targetCountries?.[0] || "").trim();
  const countryParams = primaryCountry ? { country: primaryCountry } : void 0;
  switch (goal) {
    case "full_kyc":
      return {
        goalLabel: "Full KYC Onboarding (SmartEnroll)",
        ctaLabel: "Open SmartEnroll Projects",
        icon: "badge",
        route: "/smart-enroll/projects"
      };
    case "full_kyb":
      return {
        goalLabel: "Full KYB Verification (SmartBusiness)",
        ctaLabel: "Open SmartBusiness Projects",
        icon: "domain",
        route: "/smart-business/projects"
      };
    case "smart_access_auth":
      return {
        goalLabel: "Passwordless Auth (SmartAccess)",
        ctaLabel: "Open SmartAccess Projects",
        icon: "lock_open",
        route: "/smart-access/projects"
      };
    case "vehicle_api":
      return {
        goalLabel: "Vehicle Validation APIs",
        ctaLabel: "Explore Vehicle Endpoints",
        icon: "directions_car",
        route: "/postman",
        queryParams: countryParams
      };
    case "vehicle_report_b2c":
      return {
        goalLabel: "Single Vehicle Reports",
        ctaLabel: "Open Verifik Reports",
        icon: "open_in_new",
        externalUrl: "https://reports.verifik.co"
      };
    case "smart_check_api":
      return {
        goalLabel: "SmartCheck API",
        ctaLabel: "Open API Explorer",
        icon: "api",
        route: "/postman",
        queryParams: countryParams
      };
    default:
      if (primaryCountry) {
        return {
          goalLabel: "API Explorer",
          ctaLabel: "Explore Endpoints",
          icon: "api",
          route: "/postman",
          queryParams: countryParams
        };
      }
      return null;
  }
}
var HomeComponent = class _HomeComponent {
  constructor() {
    this._destroyRef = inject(DestroyRef);
    this._homeService = inject(HomeService);
    this._sessionService = inject(SessionService);
    this._matDialog = inject(MatDialog);
    this._transloco = inject(TranslocoService);
    this._lang = toSignal(this._transloco.langChanges$.pipe(switchMap((lang) => this._transloco.load(lang).pipe(map(() => lang), catchError(() => of(lang))))), { initialValue: this._transloco.getActiveLang() });
    this._router = inject(Router);
    this._route = inject(ActivatedRoute);
    this._userService = inject(UserService);
    this._document = inject(DOCUMENT);
    this._fuseConfig = inject(FuseConfigService);
    this._quickChatService = inject(QuickChatService);
    this._appNotificationsService = inject(AppNotificationsService);
    this.seasonalTheme = inject(SeasonalThemeService);
    this._schemeAutoListenerCleanup = null;
    this._onboardingService = inject(OnboardingService);
    this.accountEnv = inject(AccountEnvironmentService);
    this.isAuthenticated = signal(false);
    this.userFirstName = signal("");
    this.loading = this._homeService.loading;
    this.dashboardData = this._homeService.dashboardData;
    this.canRecharge = signal(void 0);
    this.approvalRequestStatus = signal(void 0);
    this.pendingWelcomeCredits = signal(void 0);
    this.showWhatsNewBillingCard = signal(true);
    this.onboardingProfile = signal(null);
    this.personalizedGoalAction = computed(() => resolvePersonalizedGoalAction(this.onboardingProfile()));
    this.pinnedOnboardingCountries = computed(() => (this.onboardingProfile()?.targetCountries ?? []).map((c) => String(c || "").trim()).filter(Boolean).slice(0, 6));
    this.showCompanyVerificationCard = computed(() => this.isAuthenticated() && this.canRecharge() === false && this.approvalRequestStatus() !== "approved");
    this.companyVerificationPending = computed(() => this.approvalRequestStatus() === "requested");
    this.companyVerificationStep = computed(() => this.companyVerificationPending() ? 2 : 1);
    this.kycLabelPending = computed(() => shouldDeferCompanyVerificationDeepLink({
      kybOnboardingEnabled: this.accountEnv.kybOnboardingEnabled(),
      kybStatusKnown: this.accountEnv.kybStatus() !== null,
      kybStatusLoading: this.accountEnv.kybStatusLoading(),
      isAuthenticated: this.accountEnv.isAuthenticated(),
      sessionHydrated: this.accountEnv.sessionHydrated()
    }));
    this.welcomeCreditsAmount = computed(() => this.pendingWelcomeCredits()?.amount ?? 0);
    this.onboarding = signal(null);
    this.verifyingTaskId = signal(null);
    this.verificationError = signal(null);
    this.chartWeeklyExpenses = null;
    this.chartMonthlyExpenses = null;
    this.chartYearlyExpenses = null;
    this.chartDistribution = null;
    this.chartLastMonth = null;
    this.chartUsageLine = null;
    this.weekOneUsd50Promotion = signal(void 0);
    this.bringBackOffer = signal(void 0);
    this.showBringBackPromoBanner = computed(() => Boolean(this.bringBackOffer()?.eligible));
    this.showWeekOneUsd50PromoBanner = computed(() => Boolean(this.weekOneUsd50Promotion()?.eligible) && !this.showBringBackPromoBanner());
    this.bringBackExampleReceived = computed(() => {
      const multiplier = this.bringBackOffer()?.multiplier ?? 2;
      return 50 * multiplier;
    });
    this.podium = computed(() => {
      this._lang();
      return buildTopEndpointsPodium(this.dashboardData()?.topCodes?.overall, this._homeService.topSalesData(), (code) => this.getApiDisplayName(code));
    });
    this.distributionItems = computed(() => {
      this._lang();
      return resolveServiceDistributionItems(this.dashboardData()?.distribution, (canonicalKey, rawCategory) => this.getServiceDisplayName(canonicalKey, rawCategory));
    });
    this.hasDistributionTraffic = computed(() => this.distributionItems().some((item) => item.count > 0));
    this.hasWeeklyUsageData = computed(() => hasWeeklyActivity(aggregateWeeklyBuckets(this.dashboardData()?.topCodes?.series)));
    this.globeServices = computed(() => [...this._homeService.topSalesData() ?? []].sort((a, b) => (b.total ?? 0) - (a.total ?? 0)).slice(0, 3).map((entry) => ({ code: entry._id, label: this.getApiDisplayName(entry._id), count: entry.total ?? 0 })));
    this.shortcuts = [
      {
        id: "chat",
        titleKey: "home.shortcuts.chat",
        subtitleKey: "home.shortcuts.chatSubtitle",
        link: "/chat",
        icon: "chat_bubble",
        tier: "featured",
        accent: "blue"
      },
      {
        id: "postman",
        titleKey: "home.shortcuts.postman",
        subtitleKey: "nav.api_testing",
        link: "/postman",
        icon: "terminal",
        tier: "featured",
        accent: "sky"
      },
      {
        id: "smart-reports",
        titleKey: "nav.smart_reports",
        subtitleKey: "nav.smart_reports_subtitle",
        link: "/smart-reports/builder",
        icon: "description",
        tier: "featured",
        accent: "emerald"
      },
      {
        id: "smart-access",
        titleKey: "home.shortcuts.smartAccess",
        subtitleKey: "nav.smart_access_projects_subtitle",
        link: "/smart-access/projects",
        icon: "lock_open",
        tier: "featured",
        accent: "indigo"
      },
      {
        id: "smart-batch",
        titleKey: "home.shortcuts.smartBatch",
        subtitleKey: "nav.smart_batch_run_subtitle",
        link: "/smart-reports/batch",
        icon: "queue",
        tier: "build",
        accent: "sky"
      },
      {
        id: "smart-scan",
        titleKey: "home.shortcuts.smartScan",
        subtitleKey: "nav.scan_documents",
        link: "/smart-enroll/smart-scan",
        icon: "document_scanner",
        tier: "build",
        accent: "blue"
      },
      {
        id: "smart-reduce",
        titleKey: "home.shortcuts.smartReduce",
        subtitleKey: "nav.resize_compress_images",
        link: "/smart-tools/smart-reduce",
        icon: "image",
        tier: "build",
        accent: "emerald"
      },
      {
        id: "check-list",
        titleKey: "home.shortcuts.checkList",
        subtitleKey: "nav.check_list_subtitle",
        link: "/check-list",
        icon: "checklist",
        tier: "build",
        accent: "zinc"
      },
      {
        id: "history",
        titleKey: "home.shortcuts.history",
        subtitleKey: "nav.history_subtitle",
        link: "/history",
        icon: "history",
        tier: "observe",
        accent: "zinc"
      },
      {
        id: "webhooks",
        titleKey: "home.shortcuts.webhooks",
        subtitleKey: "nav.webhooks_subtitle",
        link: "/smart-monitor/webhooks",
        icon: "link",
        tier: "observe",
        accent: "indigo"
      },
      {
        id: "status-check",
        titleKey: "home.shortcuts.statusCheck",
        subtitleKey: "nav.system_health",
        link: "/smart-monitor/status-check",
        icon: "monitor_heart",
        tier: "observe",
        accent: "emerald"
      },
      {
        id: "incidents",
        titleKey: "home.shortcuts.incidents",
        subtitleKey: "nav.active_incidents",
        link: "/smart-monitor/incidents",
        icon: "warning",
        tier: "observe",
        accent: "rose"
      },
      {
        id: "add-credits",
        titleKey: "home.shortcuts.addCredits",
        subtitleKey: "nav.purchase_credits",
        link: "/add-credits",
        icon: "add_circle",
        tier: "billing",
        accent: "emerald"
      },
      {
        id: "subscription-plans",
        titleKey: "home.shortcuts.subscriptionPlans",
        subtitleKey: "nav.manage_subscription",
        link: "/subscription-plans",
        icon: "credit_card",
        tier: "billing",
        accent: "blue"
      },
      {
        id: "support-tickets",
        titleKey: "home.shortcuts.supportTickets",
        subtitleKey: "home.shortcuts.supportTicketsSubtitle",
        icon: "support_agent",
        action: "support-tickets",
        tier: "billing",
        accent: "sky"
      }
    ];
    this.featuredShortcuts = this.shortcuts.filter((item) => item.tier === "featured");
    this.shortcutGroups = [
      {
        titleKey: "home.shortcuts.groups.build",
        items: this.shortcuts.filter((item) => item.tier === "build")
      },
      {
        titleKey: "home.shortcuts.groups.observe",
        items: this.shortcuts.filter((item) => item.tier === "observe")
      },
      {
        titleKey: "home.shortcuts.groups.billing",
        items: this.shortcuts.filter((item) => item.tier === "billing")
      }
    ];
    this.getTaskLink = (taskId) => {
      switch (taskId) {
        case "test_smartcheck":
          return "/postman";
        case "test_collection_demo":
          return "/smart-enroll/demos/create-collection";
        case "test_add_person_demo":
          return "/smart-enroll/demos/create-person";
        case "test_search_person_demo":
          return "/smart-enroll/demos/search-person";
        case "test_liveness_demo":
          return "/smart-enroll/demos/liveness";
        case "test_humanauthn_creation":
          return "/smart-enroll/demos/humanid-create-qr";
        case "test_humanauthn_decryption":
          return "/smart-enroll/demos/humanid-decrypt";
        case "test_humanauthn_preview":
          return "/smart-enroll/demos/humanid-preview";
        case "subscribe_smart_access":
          return "/smart-access/projects";
        case "subscribe_smart_enroll":
          return "/smart-enroll/projects";
        case "add_billing_details":
          return "/settings/billing-details";
        case "complete_kyc":
          return "/home";
        default:
          return "/home";
      }
    };
    effect(() => {
      const data = this.dashboardData();
      if (!data) {
        this._resetCharts();
        return;
      }
      this._buildCharts(data);
    });
    this._destroyRef.onDestroy(() => this._detachSchemeAutoListener());
    this._fuseConfig.config$.pipe(takeUntilDestroyed()).subscribe((config) => {
      if (config.scheme === "auto") {
        this._attachSchemeAutoListener();
      } else {
        this._detachSchemeAutoListener();
      }
      this._scheduleRebuildCharts();
    });
  }
  ngOnInit() {
    this.isAuthenticated.set(this._sessionService.hasValidAuthentication());
    this.showWhatsNewBillingCard.set(!this._isWhatsNewDismissed());
    if (this.isAuthenticated()) {
      this._handleOpenNotificationsQueryParam();
      this._onboardingService.verifyAllTasks().subscribe({
        next: (res) => this.onboarding.set(res.data),
        error: (err) => {
          console.error("Failed to auto-verify onboarding tasks:", err);
          this._onboardingService.getOnboarding().subscribe({
            next: (res) => this.onboarding.set(res.data),
            error: (e) => console.error("Failed to load onboarding progress:", e)
          });
        }
      });
      this._loadUserData();
    }
    this._installApexSvgFix();
    this._homeService.fetchStats();
  }
  _loadUserData() {
    this._userService.get().pipe(catchError((err) => {
      console.error("Failed to load session for promotions:", err);
      return of(null);
    })).subscribe((user) => {
      const bringBack = user?.bringBackOffer;
      const activeBringBack = bringBack?.kind === "bring_back" && bringBack.eligible ? bringBack : void 0;
      this.bringBackOffer.set(activeBringBack);
      const promo = user?.promotion;
      this.weekOneUsd50Promotion.set(promo?.kind === "smart_agent_week1_usd50" ? promo : void 0);
      const clientId = user?._id || user?.id || "";
      const rawName = (user?.name || "").trim();
      this.userFirstName.set(rawName ? rawName.split(/\s+/)[0] : "");
      this.canRecharge.set(typeof user?.canRecharge === "boolean" ? user.canRecharge : void 0);
      this.approvalRequestStatus.set(user?.approvalRequestStatus);
      this.pendingWelcomeCredits.set((user?.pendingWelcomeCredits?.lockedUntilPurchase || user?.pendingWelcomeCredits?.lockedUntilApproval) && (user.pendingWelcomeCredits.amount ?? 0) > 0 ? user.pendingWelcomeCredits : void 0);
      const rawSettings = user?.settings ?? user?.clientSettings;
      const profile = rawSettings?.onboardingProfile;
      if (profile && (profile.primaryGoal || profile.targetCountries?.length)) {
        this.onboardingProfile.set(profile);
      }
      if (activeBringBack) {
        this._maybeOpenBringBackOfferModal(clientId, activeBringBack);
      }
    });
  }
  dismissWhatsNewBillingCard() {
    this.showWhatsNewBillingCard.set(false);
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
  getTotals() {
    return this._homeService.getAggregatedTotals();
  }
  verifyTask(taskId) {
    this.verifyingTaskId.set(taskId);
    this.verificationError.set(null);
    this._onboardingService.verifyTask(taskId).subscribe({
      next: (res) => {
        this.verifyingTaskId.set(null);
        if (res.data?.success) {
          this.onboarding.set(res.data.onboarding);
        } else {
          this.verificationError.set(taskId);
          setTimeout(() => {
            if (this.verificationError() === taskId) {
              this.verificationError.set(null);
            }
          }, 5e3);
        }
      },
      error: (err) => {
        this.verifyingTaskId.set(null);
        this.verificationError.set(taskId);
        setTimeout(() => {
          if (this.verificationError() === taskId) {
            this.verificationError.set(null);
          }
        }, 5e3);
        console.error("Failed to verify task:", err);
      }
    });
  }
  startKycVerification() {
    this.accountEnv.startCompanyVerification();
  }
  /**
   * Display name for an API or plan code.
   * Reads the active language so podium and globe labels recompute after a language change.
   */
  getApiDisplayName(code) {
    this._lang();
    const key = `appFeatures.${code}.title`;
    const translated = this._transloco.translate(key);
    return translated !== key ? translated : code;
  }
  /**
   * Resolves clean localized display label for raw service distribution categories.
   */
  getServiceDisplayName(canonicalKey, rawCategory) {
    this._lang();
    const key = `home.stats.services.${canonicalKey}`;
    const translated = this._transloco.translate(key);
    if (translated !== key) {
      return translated;
    }
    return humanizeServiceCode(rawCategory) || rawCategory;
  }
  /** Sum helper for KPIs above the last-30-days chart. */
  sumSeries(data) {
    if (!Array.isArray(data))
      return 0;
    return data.reduce((acc, val) => acc + (Number(val) || 0), 0);
  }
  /** Percentage helper, safe against div-by-zero. */
  percentOf(part, total) {
    if (!total)
      return "0";
    return (part * 100 / total).toFixed(1);
  }
  /** Format a credit amount for the expenses sparklines. */
  formatCredits(value) {
    const n = Math.abs(Number(value) || 0);
    return n.toFixed(2);
  }
  openAuthModal() {
    this._matDialog.open(AuthModalComponent, {
      panelClass: "auth-modal-dialog",
      width: "400px"
    });
  }
  /**
   * Blocking welcome-back modal once per offer until dismissed (localStorage).
   */
  _maybeOpenBringBackOfferModal(clientId, offer) {
    if (!clientId || !offer?.expiresAt) {
      return;
    }
    if (isBringBackModalDismissed(clientId, offer.expiresAt)) {
      return;
    }
    const dialogRef = this._matDialog.open(BringBackOfferModalComponent, {
      data: { offer },
      disableClose: true,
      panelClass: "bring-back-offer-modal-dialog",
      width: "100%",
      maxWidth: "520px"
    });
    dialogRef.afterClosed().subscribe((reason) => {
      if (!reason) {
        return;
      }
      dismissBringBackModal(clientId, offer.expiresAt, reason);
      if (reason === "accepted") {
        void this._router.navigate(["/add-credits"]);
        return;
      }
      if (reason === "view_plans") {
        void this._router.navigate(["/subscription-plans"]);
      }
    });
  }
  openTutorial() {
    this._matDialog.open(HomeTutorialModalComponent, {
      panelClass: "tutorial-modal-dialog",
      maxWidth: "500px"
    });
  }
  openTaskExplanation(taskId, status) {
    this._matDialog.open(OnboardingExplanationModalComponent, {
      panelClass: "onboarding-explanation-dialog",
      width: "100%",
      maxWidth: "512px",
      data: { taskId, status }
    });
  }
  onShortcutActivate(item) {
    if (item.action === "support-tickets") {
      this._quickChatService.requestOpenPanel();
    }
  }
  isShortcutLink(item) {
    return Boolean(item.link) && !item.action;
  }
  _resetCharts() {
    this.chartWeeklyExpenses = null;
    this.chartMonthlyExpenses = null;
    this.chartYearlyExpenses = null;
    this.chartDistribution = null;
    this.chartLastMonth = null;
    this.chartUsageLine = null;
  }
  _chartTheme() {
    const isDark = Boolean(this._document.body?.classList.contains("dark"));
    if (!isDark) {
      return {
        isDark: false,
        tooltipTheme: "dark",
        chartForeColor: "#18181b",
        axisLabelColor: "#71717a",
        gridBorderColor: "rgba(228, 228, 231, 0.9)",
        chartBg: "transparent",
        surfaceBg: "#ffffff",
        areaColors: ["#2642FF", "#F43F5E"],
        barColor: "#2642FF",
        dataLabelColor: "#3f3f46"
      };
    }
    return {
      isDark: true,
      tooltipTheme: "dark",
      chartForeColor: "#fafafa",
      axisLabelColor: "#a1a1aa",
      gridBorderColor: "rgba(63, 63, 70, 0.5)",
      chartBg: "transparent",
      surfaceBg: "#18181b",
      areaColors: ["#60A5FA", "#FB7185"],
      barColor: "#60A5FA",
      dataLabelColor: "#e4e4e7"
    };
  }
  _attachSchemeAutoListener() {
    this._detachSchemeAutoListener();
    const win = this._document.defaultView;
    if (!win || typeof win.matchMedia !== "function")
      return;
    const mql = win.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => this._scheduleRebuildCharts();
    mql.addEventListener("change", onChange);
    this._schemeAutoListenerCleanup = () => mql.removeEventListener("change", onChange);
  }
  _detachSchemeAutoListener() {
    this._schemeAutoListenerCleanup?.();
    this._schemeAutoListenerCleanup = null;
  }
  /** Defer so `body.light` / `body.dark` matches Fuse layout after config changes. */
  _scheduleRebuildCharts() {
    const win = this._document.defaultView;
    if (!win)
      return;
    win.setTimeout(() => this._rebuildChartsIfLoaded(), 0);
  }
  _rebuildChartsIfLoaded() {
    const data = this.dashboardData();
    if (!data) {
      this._resetCharts();
      return;
    }
    this._buildCharts(data);
  }
  _buildCharts(data) {
    const theme = this._chartTheme();
    this.chartWeeklyExpenses = data.weeklyExpenses ? this._buildExpenseSparkline(data.weeklyExpenses, "#0EA5E9", theme) : null;
    this.chartMonthlyExpenses = data.monthlyExpenses ? this._buildExpenseSparkline(data.monthlyExpenses, "#10B981", theme) : null;
    this.chartYearlyExpenses = data.yearlyExpenses ? this._buildExpenseSparkline(data.yearlyExpenses, "#F43F5E", theme) : null;
    this.chartLastMonth = data.lastMonthRequests ? this._buildLastMonthArea(data.lastMonthRequests, theme) : null;
    this.chartDistribution = data.distribution ? this._buildDistributionDonut(data.distribution, theme) : null;
    this.chartUsageLine = data.topCodes ? this._buildUsageBars(data.topCodes, theme) : null;
  }
  _buildExpenseSparkline(seriesData, color, theme) {
    const data = (seriesData.series ?? []).map((num) => Math.abs(Number(num) || 0));
    return {
      chart: {
        animations: { enabled: false },
        fontFamily: "inherit",
        foreColor: theme.chartForeColor,
        background: theme.chartBg,
        height: "100%",
        type: "line",
        sparkline: { enabled: true }
      },
      colors: [color],
      series: [{ name: "Credits", data }],
      stroke: { curve: "smooth", width: 2.5 },
      tooltip: { theme: theme.tooltipTheme },
      xaxis: {
        type: "category",
        categories: seriesData.labels ?? []
      },
      yaxis: {
        labels: {
          formatter: (val) => this.formatCredits(val)
        }
      }
    };
  }
  _buildLastMonthArea(seriesData, theme) {
    const rawSeries = seriesData.series ?? [];
    const allValues = rawSeries.flatMap((entry) => Array.isArray(entry?.data) ? entry.data.map((n) => Number(n) || 0) : []);
    const yMax = computeNiceIntegerYAxisMax(allValues, 4);
    return {
      chart: {
        animations: { enabled: false },
        fontFamily: "inherit",
        foreColor: theme.chartForeColor,
        background: theme.chartBg,
        height: "100%",
        type: "area",
        toolbar: { show: false },
        zoom: { enabled: false }
      },
      colors: theme.areaColors,
      dataLabels: { enabled: false },
      fill: {
        type: "gradient",
        gradient: {
          shadeIntensity: 1,
          opacityFrom: theme.isDark ? 0.34 : 0.24,
          opacityTo: 0.02,
          stops: [0, 92, 100]
        }
      },
      grid: {
        show: true,
        borderColor: theme.gridBorderColor,
        strokeDashArray: 4,
        xaxis: { lines: { show: false } },
        padding: { top: 8, right: 10, bottom: 2, left: 6 }
      },
      legend: { show: false },
      series: rawSeries,
      stroke: { curve: "smooth", width: [2.5, 2], dashArray: [0, 4] },
      tooltip: {
        followCursor: true,
        shared: true,
        theme: theme.tooltipTheme,
        x: { format: "MMM dd, yyyy" }
      },
      xaxis: {
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: {
          rotate: 0,
          style: { colors: theme.axisLabelColor, fontSize: "11px" }
        },
        tickAmount: 4,
        tooltip: { enabled: false },
        type: "category",
        categories: seriesData.labels ?? []
      },
      yaxis: {
        show: true,
        min: 0,
        max: yMax,
        tickAmount: 4,
        forceNiceScale: true,
        labels: {
          style: { colors: theme.axisLabelColor, fontSize: "11px" },
          formatter: (val) => String(Math.round(val))
        }
      }
    };
  }
  _buildDistributionDonut(distribution, theme) {
    const items = resolveServiceDistributionItems(distribution, (canonicalKey, rawCategory) => this.getServiceDisplayName(canonicalKey, rawCategory));
    return {
      chart: {
        animations: { enabled: false },
        fontFamily: "inherit",
        foreColor: theme.chartForeColor,
        background: theme.chartBg,
        height: "100%",
        type: "donut"
      },
      colors: items.map((item) => item.color),
      dataLabels: { enabled: false },
      labels: items.map((item) => item.label),
      legend: { show: false },
      plotOptions: {
        pie: {
          expandOnClick: false,
          donut: {
            size: "70%",
            labels: { show: false }
          }
        }
      },
      series: items.map((item) => item.count),
      stroke: {
        width: 2,
        colors: [theme.surfaceBg]
      },
      tooltip: {
        theme: theme.tooltipTheme,
        y: {
          formatter: (val) => `${Math.round(Number(val) || 0)}`
        }
      }
    };
  }
  _buildUsageBars(topCodes, theme) {
    const aggregated = aggregateWeeklyBuckets(topCodes.series);
    const yMax = computeNiceIntegerYAxisMax(aggregated, 4);
    return {
      chart: {
        animations: { enabled: false },
        fontFamily: "inherit",
        foreColor: theme.chartForeColor,
        background: theme.chartBg,
        height: "100%",
        type: "bar",
        toolbar: { show: false },
        zoom: { enabled: false }
      },
      colors: [theme.barColor],
      dataLabels: { enabled: false },
      fill: {
        type: "gradient",
        gradient: {
          shade: theme.isDark ? "dark" : "light",
          type: "vertical",
          shadeIntensity: 0.2,
          opacityFrom: 0.96,
          opacityTo: 0.65,
          stops: [0, 100]
        }
      },
      grid: {
        borderColor: theme.gridBorderColor,
        strokeDashArray: 4,
        xaxis: { lines: { show: false } },
        padding: { top: 8, right: 8, bottom: 2, left: 6 }
      },
      labels: topCodes.labels ?? [],
      legend: { show: false },
      plotOptions: {
        bar: {
          borderRadius: 6,
          borderRadiusApplication: "end",
          columnWidth: "46%"
        }
      },
      series: [
        {
          name: "Requests",
          data: aggregated
        }
      ],
      states: {
        hover: { filter: { type: "darken", value: 0.85 } }
      },
      stroke: { width: 0 },
      tooltip: {
        followCursor: true,
        theme: theme.tooltipTheme,
        y: {
          formatter: (val) => `${Math.round(Number(val) || 0)}`
        }
      },
      xaxis: {
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: {
          style: { colors: theme.axisLabelColor, fontSize: "11px" }
        },
        tooltip: { enabled: false }
      },
      yaxis: {
        min: 0,
        max: yMax,
        tickAmount: 4,
        forceNiceScale: true,
        labels: {
          style: { colors: theme.axisLabelColor, fontSize: "11px" },
          formatter: (val) => String(Math.round(val))
        }
      }
    };
  }
  /**
   * Install ApexCharts global mounted/updated hook to fix `url(#id)` references on
   * SVG fills that get broken when a `<base>` tag is present (renders gradients as
   * black). Ported from verifik-client-panel dashboard.
   */
  _installApexSvgFix() {
    const apexGlobal = window["Apex"] ?? {};
    window["Apex"] = __spreadProps(__spreadValues({}, apexGlobal), {
      chart: __spreadProps(__spreadValues({}, apexGlobal.chart ?? {}), {
        events: __spreadProps(__spreadValues({}, (apexGlobal.chart && apexGlobal.chart.events) ?? {}), {
          mounted: (chart) => this._fixSvgFill(chart.el),
          updated: (chart) => this._fixSvgFill(chart.el)
        })
      })
    });
  }
  _fixSvgFill(element) {
    if (!element)
      return;
    const currentURL = this._router.url;
    Array.from(element.querySelectorAll("*[fill]")).filter((el) => el.getAttribute("fill")?.indexOf("url(") !== -1).forEach((el) => {
      const attrVal = el.getAttribute("fill");
      el.setAttribute("fill", `url(${currentURL}${attrVal.slice(attrVal.indexOf("#"))}`);
    });
  }
  _handleOpenNotificationsQueryParam() {
    const openNotifications = this._route.snapshot.queryParamMap.get("openNotifications");
    if (openNotifications !== "1")
      return;
    this._appNotificationsService.requestOpenBell();
    void this._router.navigate([], {
      relativeTo: this._route,
      queryParams: { openNotifications: null },
      queryParamsHandling: "merge",
      replaceUrl: true
    });
  }
  static {
    this.\u0275fac = function HomeComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _HomeComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomeComponent, selectors: [["app-home"]], decls: 35, vars: 23, consts: [[1, "home-container"], [1, "home-welcome", "mb-8", "flex", "flex-wrap", "items-start", "justify-between", "gap-4"], [1, "home-holiday-chip", "mb-2.5"], ["type", "button", 1, "home-snow-toggle"], ["aria-labelledby", "company-verification-heading", 1, "company-verification-card", "mb-8"], [1, "mb-8", "rounded-2xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "px-5", "py-6", "shadow-xs", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900", "md:px-7"], ["aria-labelledby", "week-one-promo-heading", 1, "home-promo-card", "mb-8"], [1, "dashboard-shell"], [1, "dashboard-rail"], [1, "dashboard-main"], [1, "mb-8"], [1, "text-lg", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white", "mb-4"], [1, "sign-in-card", "p-6", "text-center"], [1, "dashboard-charts", "mb-8"], [1, "dashboard-wide"], [1, "shortcuts-section"], [1, "shortcuts-featured-grid"], [1, "shortcut-featured-card", 3, "routerLink"], [1, "shortcuts-groups-grid"], [1, "shortcuts-group-panel"], ["aria-hidden", "true", 1, "home-holiday-hairline"], ["aria-hidden", "true", 1, "home-holiday-glow"], [1, "z-20", 3, "density"], ["aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "text-2xl", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white", "mb-1.5"], [1, "text-zinc-500", "dark:text-zinc-400", "text-sm", "max-w-2xl"], ["type", "button", 1, "home-snow-toggle", 3, "click"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-[16px]", "text-sky-500", "dark:text-sky-400"], ["aria-hidden", "true", 1, "home-snow-toggle__pill"], ["data-testid", "home-onboarding-quick-launch", 1, "mb-6", "flex", "flex-col", "gap-3", "rounded-2xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "px-5", "py-4", "shadow-xs", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900", "sm:flex-row", "sm:items-center", "sm:justify-between"], ["data-testid", "home-whats-new-billing-card", 1, "mb-6", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "px-5", "py-4", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "min-w-0", "space-y-2"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-indigo-200/90", "bg-white/80", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "text-indigo-800", "dark:border-indigo-800/70", "dark:bg-indigo-950/70", "dark:text-indigo-200"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "flex", "flex-wrap", "items-center", "gap-1.5"], [1, "flex", "shrink-0", "items-center", "gap-2"], ["target", "_blank", "rel", "noopener noreferrer", 1, "inline-flex", "min-h-[38px]", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "href"], [1, "inline-flex", "min-h-[38px]", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "routerLink", "queryParams"], [1, "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-zinc-200/90", "bg-white", "px-2.5", "py-0.5", "text-xs", "font-medium", "text-zinc-700", "transition", "hover:border-indigo-300", "hover:bg-indigo-50/60", "hover:text-indigo-800", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:border-indigo-700", "dark:hover:text-indigo-200", 3, "routerLink", "queryParams"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"], [1, "flex", "items-start", "justify-between", "gap-4"], [1, "flex", "min-w-0", "items-start", "gap-3"], [1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-blue-200/80", "bg-blue-50", "text-blue-600", "dark:border-blue-900/60", "dark:bg-blue-950/50", "dark:text-blue-400"], [1, "!text-current"], [1, "min-w-0", "space-y-1.5"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-blue-200/80", "bg-blue-50", "px-2.5", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-[0.14em]", "text-blue-700", "dark:border-blue-900/60", "dark:bg-blue-950/60", "dark:text-blue-300"], [1, "text-base", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "text-xs", "leading-5", "text-zinc-600", "dark:text-zinc-400", "sm:text-sm"], [1, "pt-1"], ["routerLink", "/subscription-plans", 1, "inline-flex", "items-center", "gap-1", "text-xs", "font-semibold", "text-blue-600", "underline-offset-4", "hover:underline", "dark:text-blue-400"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "!text-current"], ["type", "button", "aria-label", "Dismiss billing update", 1, "inline-flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-lg", "text-zinc-400", "transition", "hover:bg-zinc-100", "hover:text-zinc-900", "dark:text-zinc-400", "dark:hover:bg-zinc-800", "dark:hover:text-white", 3, "click"], [1, "!h-4", "!w-4", "!text-[18px]", "!text-current"], [1, "company-verification-stepper"], [1, "company-verification-step"], [1, "company-verification-step__meta"], ["aria-hidden", "true", 1, "company-verification-step__index"], [1, "company-verification-step__label"], [1, "company-verification-body"], [1, "company-verification-copy"], ["id", "company-verification-heading", 1, "company-verification-title"], [1, "company-verification-text"], ["mat-flat-button", "", "type", "button", 1, "company-verification-cta", 3, "click", "disabled"], ["diameter", "18", 1, "mr-2", "inline-block", "align-middle"], ["aria-hidden", "true", 1, "company-verification-art"], ["viewBox", "0 0 220 160", "fill", "none", 1, "company-verification-art__svg"], ["x", "36", "y", "58", "width", "148", "height", "78", "rx", "10", "transform", "rotate(-8 110 97)", 1, "company-verification-art__slab"], ["x", "44", "y", "50", "width", "132", "height", "70", "rx", "8", "transform", "rotate(-8 110 85)", 1, "company-verification-art__slab-face"], ["cx", "148", "cy", "48", "r", "22", 1, "company-verification-art__badge"], ["d", "M138 48.5l6.2 6.2L158.5 40", "stroke-width", "3.2", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "company-verification-art__check"], [1, "flex", "flex-col", "gap-5", "sm:flex-row", "sm:items-start", "sm:justify-between"], [1, "flex", "min-w-0", "flex-1", "items-start", "gap-4"], [1, "flex", "h-11", "w-11", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-indigo-200/80", "bg-indigo-100/80", "text-indigo-700", "dark:border-indigo-800/70", "dark:bg-indigo-950/80", "dark:text-indigo-300"], [1, "!h-5", "!w-5", "!text-[20px]"], [1, "inline-flex", "rounded-full", "border", "border-indigo-200/90", "bg-white/85", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "uppercase", "tracking-[0.16em]", "text-indigo-800", "dark:border-indigo-800/70", "dark:bg-indigo-950/70", "dark:text-indigo-200"], [1, "text-lg", "font-semibold", "leading-snug", "text-zinc-900", "dark:text-white"], [1, "max-w-3xl", "text-sm", "leading-relaxed", "text-zinc-600", "dark:text-zinc-300"], [1, "text-xs", "font-semibold", "tabular-nums", "text-indigo-800", "dark:text-indigo-200", "sm:text-sm"], [1, "flex", "shrink-0", "flex-col", "gap-2", "sm:pt-1"], ["routerLink", "/add-credits", 1, "inline-flex", "min-h-[40px]", "items-center", "justify-center", "gap-2", "rounded-xl", "bg-zinc-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white"], ["routerLink", "/subscription-plans", 1, "inline-flex", "min-h-[40px]", "items-center", "justify-center", "gap-2", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-4", "py-2", "text-xs", "font-semibold", "text-zinc-700", "shadow-xs", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800"], [1, "!h-4", "!w-4", "!text-[16px]"], [1, "home-promo-card__body"], [1, "home-promo-card__copy"], [1, "home-promo-card__badge"], ["id", "week-one-promo-heading", 1, "home-promo-card__title"], [1, "home-promo-card__text"], [1, "home-promo-card__note"], [1, "home-promo-card__deadline"], ["mat-flat-button", "", "routerLink", "/add-credits", 1, "home-promo-card__cta"], ["aria-hidden", "true", 1, "home-promo-card__art"], ["viewBox", "0 0 220 160", "fill", "none", 1, "home-promo-card__svg"], ["x", "36", "y", "58", "width", "148", "height", "78", "rx", "10", "transform", "rotate(-8 110 97)", 1, "home-promo-card__slab"], ["x", "44", "y", "50", "width", "132", "height", "70", "rx", "8", "transform", "rotate(-8 110 85)", 1, "home-promo-card__slab-face"], ["cx", "148", "cy", "48", "r", "22", 1, "home-promo-card__badge-circle"], ["x", "148", "y", "53", "text-anchor", "middle", 1, "home-promo-card__badge-text"], [3, "openExplanation", "startKyc", "onboarding", "verifyingTaskId", "verificationError", "taskLink"], [1, "flex", "items-center", "gap-2", "py-8"], [1, "stat-strip"], ["diameter", "24"], [1, "text-zinc-500", "dark:text-zinc-400", "text-sm"], [1, "stat-strip-item"], [1, "stat-value", "tabular-nums"], [1, "stat-label"], [3, "services"], [1, "usage-globe-placeholder"], [1, "text-zinc-600", "dark:text-zinc-400", "text-sm", "mb-4"], ["type", "button", 1, "inline-flex", "min-h-[40px]", "items-center", "justify-center", "rounded-xl", "bg-zinc-900", "px-5", "py-2", "text-sm", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click"], [1, "charts-grid", "charts-grid-3"], [1, "chart-card", "chart-card-sparkline"], [1, "chart-card-label"], [1, "chart-card-value"], [1, "chart-card-unit"], [1, "chart-card-spark"], [1, "w-full", "h-full", "block", 3, "chart", "colors", "series", "stroke", "tooltip", "xaxis", "yaxis"], [1, "chart-card"], [1, "charts-grid", "charts-grid-2", "mt-6"], [1, "chart-card-header"], [1, "chart-card-title"], [1, "performers-list"], [1, "chart-empty-state"], [1, "chart-card-pill"], [1, "chart-card-tall", "chart-card-tall--compact"], [1, "chart-card", "mt-6"], [1, "kpi-row"], [1, "kpi-item"], [1, "kpi-label"], [1, "kpi-value"], [1, "kpi-pct", "kpi-pct-positive"], ["aria-hidden", "true", 1, "kpi-dot", "kpi-dot--success"], ["aria-hidden", "true", 1, "kpi-dot", "kpi-dot--danger"], [1, "kpi-pct", "kpi-pct-negative"], [1, "chart-card-tall"], [1, "w-full", "h-full", "block", 3, "chart", "colors", "dataLabels", "fill", "grid", "legend", "series", "stroke", "tooltip", "xaxis", "yaxis"], [1, "performer-row", 3, "performer-row-top"], [1, "performer-row"], [1, "performer-rank"], [1, "performer-info"], [1, "performer-name"], [1, "performer-bar-track"], [1, "performer-bar-fill"], [1, "performer-stats"], [1, "performer-count"], [1, "api-failed-badge"], ["aria-hidden", "true", 1, "chart-empty-state__icon"], [1, "chart-empty-state__title"], [1, "chart-empty-state__body"], ["routerLink", "/postman", 1, "chart-empty-state__cta"], [1, "w-full", "h-full", "block", 3, "chart", "colors", "dataLabels", "fill", "grid", "labels", "legend", "plotOptions", "series", "states", "stroke", "tooltip", "xaxis", "yaxis"], [1, "distribution-split"], [1, "distribution-donut"], [1, "w-full", "h-full", "block", 3, "chart", "colors", "dataLabels", "labels", "legend", "plotOptions", "series", "stroke", "tooltip"], ["aria-hidden", "true", 1, "distribution-donut__center"], [1, "distribution-list"], [1, "distribution-row"], [1, "distribution-donut__pct"], [1, "distribution-donut__name"], [1, "distribution-row__head"], [1, "distribution-row__label"], ["aria-hidden", "true", 1, "distribution-row__dot"], [1, "distribution-row__value"], [1, "distribution-row__count"], ["max", "100", 1, "distribution-progress", 3, "value"], [1, "shortcut-featured-card__top"], ["aria-hidden", "true", 1, "shortcut-icon"], ["aria-hidden", "true", 1, "shortcut-featured-card__arrow"], [1, "shortcut-title"], [1, "shortcut-subtitle"], [1, "shortcuts-group-title"], [1, "shortcuts-group-list"], [1, "shortcut-compact-row", 3, "routerLink"], ["type", "button", 1, "shortcut-compact-row"], ["aria-hidden", "true", 1, "shortcut-icon", "shortcut-icon--sm"], [1, "shortcut-compact-row__text"], [1, "shortcut-compact-row__title"], [1, "shortcut-compact-row__sub"], ["aria-hidden", "true", 1, "shortcut-compact-row__chev"], ["type", "button", 1, "shortcut-compact-row", 3, "click"]], template: function HomeComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, HomeComponent_Conditional_0_Template, 3, 1);
        \u0275\u0275elementStart(1, "div", 0)(2, "div", 1)(3, "div");
        \u0275\u0275template(4, HomeComponent_Conditional_4_Template, 6, 3, "div", 2)(5, HomeComponent_Conditional_5_Template, 7, 11)(6, HomeComponent_Conditional_6_Template, 6, 6);
        \u0275\u0275elementEnd();
        \u0275\u0275template(7, HomeComponent_Conditional_7_Template, 10, 10, "button", 3);
        \u0275\u0275elementEnd();
        \u0275\u0275template(8, HomeComponent_Conditional_8_Template, 3, 2)(9, HomeComponent_Conditional_9_Template, 41, 25, "section", 4)(10, HomeComponent_Conditional_10_Template, 33, 25, "section", 5)(11, HomeComponent_Conditional_11_Template, 29, 24, "section", 6)(12, HomeComponent_Conditional_12_Template, 1, 0, "app-home-get-started");
        \u0275\u0275elementStart(13, "div", 7);
        \u0275\u0275template(14, HomeComponent_Conditional_14_Template, 2, 4, "aside", 8);
        \u0275\u0275elementStart(15, "div", 9)(16, "section", 10)(17, "h2", 11);
        \u0275\u0275text(18);
        \u0275\u0275pipe(19, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275template(20, HomeComponent_Conditional_20_Template, 6, 1)(21, HomeComponent_Conditional_21_Template, 7, 6, "div", 12);
        \u0275\u0275elementEnd();
        \u0275\u0275template(22, HomeComponent_Conditional_22_Template, 35, 24, "section", 13);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "div", 14);
        \u0275\u0275template(24, HomeComponent_Conditional_24_Template, 21, 13, "section", 13);
        \u0275\u0275elementStart(25, "section", 15)(26, "h2", 11);
        \u0275\u0275text(27);
        \u0275\u0275pipe(28, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "div", 16);
        \u0275\u0275repeaterCreate(30, HomeComponent_For_31_Template, 14, 9, "a", 17, _forTrack03);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(32, "div", 18);
        \u0275\u0275repeaterCreate(33, HomeComponent_For_34_Template, 7, 3, "div", 19, _forTrack1);
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        let tmp_14_0;
        let tmp_15_0;
        \u0275\u0275conditional(ctx.seasonalTheme.isHolidaySeason() ? 0 : -1);
        \u0275\u0275advance();
        \u0275\u0275classProp("home-container--signed-in", ctx.isAuthenticated());
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.seasonalTheme.isHolidaySeason() ? 4 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isAuthenticated() ? 5 : 6);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.seasonalTheme.isHolidaySeason() ? 7 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isAuthenticated() ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.showCompanyVerificationCard() ? 9 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isAuthenticated() && ctx.showBringBackPromoBanner() ? 10 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isAuthenticated() && ctx.showWeekOneUsd50PromoBanner() ? 11 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isAuthenticated() ? 12 : -1);
        \u0275\u0275advance();
        \u0275\u0275classProp("dashboard-shell--no-rail", !ctx.isAuthenticated() || !ctx.onboarding());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isAuthenticated() && ctx.onboarding() ? 14 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 19, "home.stats.title"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.isAuthenticated() ? 20 : 21);
        \u0275\u0275advance(2);
        \u0275\u0275conditional((tmp_14_0 = ctx.isAuthenticated() && !ctx.loading() && ctx.dashboardData()) ? 22 : -1, tmp_14_0);
        \u0275\u0275advance(2);
        \u0275\u0275conditional((tmp_15_0 = ctx.isAuthenticated() && !ctx.loading() && ctx.dashboardData()) ? 24 : -1, tmp_15_0);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(28, 21, "home.shortcuts.title"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.featuredShortcuts);
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.shortcutGroups);
      }
    }, dependencies: [
      CommonModule,
      DecimalPipe,
      DatePipe,
      MatButtonModule,
      MatAnchor,
      MatButton,
      MatIconModule,
      MatIcon,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      NgApexchartsModule,
      ChartComponent,
      RouterLink,
      TranslocoModule,
      TranslocoPipe,
      HomeNotificationBannersComponent,
      HomeGetStartedComponent,
      OnboardingQuestsComponent,
      VerifikSnowfallComponent
    ], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  display: block;\n  min-height: 100%;\n  position: relative;\n  background: #fafafa;\n}\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  background: #09090b;\n}\n.home-holiday-glow[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0 0 auto 0;\n  height: 460px;\n  pointer-events: none;\n  z-index: 0;\n  background:\n    radial-gradient(\n      1100px 420px at 8% -10%,\n      rgba(56, 189, 248, 0.09),\n      transparent 58%),\n    radial-gradient(\n      900px 380px at 94% 6%,\n      rgba(38, 66, 255, 0.05),\n      transparent 54%),\n    radial-gradient(\n      640px 280px at 50% 0%,\n      rgba(161, 161, 170, 0.06),\n      transparent 60%);\n}\n.dark[_nghost-%COMP%]   .home-holiday-glow[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-holiday-glow[_ngcontent-%COMP%] {\n  background:\n    radial-gradient(\n      1100px 420px at 8% -10%,\n      rgba(56, 189, 248, 0.12),\n      transparent 58%),\n    radial-gradient(\n      900px 380px at 94% 6%,\n      rgba(38, 66, 255, 0.09),\n      transparent 54%),\n    radial-gradient(\n      640px 280px at 50% 0%,\n      rgba(228, 228, 231, 0.05),\n      transparent 60%);\n}\n.home-holiday-hairline[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 2;\n  height: 2px;\n  width: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      rgba(38, 66, 255, 0.25) 0%,\n      rgba(56, 189, 248, 0.62) 50%,\n      rgba(38, 66, 255, 0.22) 100%);\n}\n.dark[_nghost-%COMP%]   .home-holiday-hairline[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-holiday-hairline[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      rgba(59, 130, 246, 0.28) 0%,\n      rgba(186, 230, 253, 0.65) 50%,\n      rgba(56, 189, 248, 0.35) 100%);\n}\n.home-holiday-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.375rem;\n  padding: 0.25rem 0.625rem;\n  border-radius: 9999px;\n  font-size: 0.6875rem;\n  font-weight: 500;\n  background: rgba(56, 189, 248, 0.12);\n  border: 1px solid rgba(14, 165, 233, 0.28);\n  color: #0369a1;\n}\n.dark[_nghost-%COMP%]   .home-holiday-chip[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-holiday-chip[_ngcontent-%COMP%] {\n  background: rgba(56, 189, 248, 0.12);\n  border-color: rgba(125, 211, 252, 0.28);\n  color: #bae6fd;\n}\n.home-snow-toggle[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4375rem;\n  padding: 0.375rem 0.6875rem;\n  border-radius: 0.625rem;\n  font-size: 0.75rem;\n  font-weight: 500;\n  background: #ffffff;\n  border: 1px solid rgba(228, 228, 231, 0.9);\n  color: #18181b;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n  transition: opacity 140ms ease, border-color 140ms ease;\n}\n.home-snow-toggle[_ngcontent-%COMP%]:hover {\n  border-color: #d4d4d8;\n}\n.home-snow-toggle[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #2642ff;\n  outline-offset: 2px;\n}\n.dark[_nghost-%COMP%]   .home-snow-toggle[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-snow-toggle[_ngcontent-%COMP%] {\n  background: rgba(24, 24, 27, 0.9);\n  border-color: #27272a;\n  color: #fafafa;\n}\n.dark[_nghost-%COMP%]   .home-snow-toggle[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .home-snow-toggle[_ngcontent-%COMP%]:hover {\n  border-color: #3f3f46;\n}\n.home-snow-toggle__pill[_ngcontent-%COMP%] {\n  font-size: 0.625rem;\n  font-weight: 700;\n  padding: 0.0625rem 0.375rem;\n  border-radius: 0.25rem;\n  background: rgba(56, 189, 248, 0.16);\n  color: #0284c7;\n}\n.dark[_nghost-%COMP%]   .home-snow-toggle__pill[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-snow-toggle__pill[_ngcontent-%COMP%] {\n  color: #38bdf8;\n}\n.home-container[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 2rem 1.5rem;\n}\n.home-container--signed-in[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.home-container--signed-in[_ngcontent-%COMP%]    > .home-welcome[_ngcontent-%COMP%] {\n  order: 0;\n}\n.home-container--signed-in[_ngcontent-%COMP%]    > app-home-notification-banners[_ngcontent-%COMP%] {\n  order: 1;\n}\n.home-container--signed-in[_ngcontent-%COMP%]    > .dashboard-shell[_ngcontent-%COMP%] {\n  order: 2;\n}\n.home-container--signed-in[_ngcontent-%COMP%]    > [_ngcontent-%COMP%]:not(.home-welcome):not(app-home-notification-banners):not(.dashboard-shell) {\n  order: 3;\n}\n.dashboard-shell[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n  align-items: start;\n  gap: 1.5rem;\n}\n@media (min-width: 1024px) {\n  .dashboard-shell[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr) 340px;\n  }\n}\n@media (min-width: 1024px) {\n  .dashboard-shell--no-rail[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n.dashboard-main[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n@media (min-width: 1024px) {\n  .dashboard-main[_ngcontent-%COMP%] {\n    grid-area: 1/1;\n  }\n}\n.dashboard-wide[_ngcontent-%COMP%] {\n  min-width: 0;\n  grid-column: 1/-1;\n}\n.dashboard-rail[_ngcontent-%COMP%] {\n  min-width: 0;\n  margin-bottom: 0.5rem;\n}\n@media (min-width: 1024px) {\n  .dashboard-rail[_ngcontent-%COMP%] {\n    grid-area: 1/2;\n    position: sticky;\n    top: 1.5rem;\n    max-height: calc(100vh - 3rem);\n    overflow-y: auto;\n    overscroll-behavior: contain;\n    scrollbar-width: thin;\n    margin-bottom: 0;\n  }\n}\n.home-promo-card[_ngcontent-%COMP%] {\n  border-radius: 16px;\n  border: 1px solid rgba(199, 210, 254, 0.9);\n  background:\n    linear-gradient(\n      90deg,\n      rgba(238, 242, 255, 0.9) 0%,\n      rgba(239, 246, 255, 0.75) 52%,\n      #ffffff 100%);\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n  padding: 1.5rem 1.5rem 1.75rem;\n}\n.dark[_nghost-%COMP%]   .home-promo-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-promo-card[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      rgba(30, 27, 75, 0.5) 0%,\n      rgba(15, 23, 42, 0.92) 55%,\n      rgba(24, 24, 27, 0.95) 100%);\n  border-color: rgba(49, 46, 129, 0.6);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.home-promo-card__body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  align-items: flex-start;\n}\n@media (min-width: 768px) {\n  .home-promo-card__body[_ngcontent-%COMP%] {\n    flex-direction: row;\n    align-items: center;\n    justify-content: space-between;\n  }\n}\n.home-promo-card__copy[_ngcontent-%COMP%] {\n  min-width: 0;\n  flex: 1 1 0;\n}\n.home-promo-card__badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  margin: 0 0 0.75rem;\n  padding: 0.25rem 0.7rem;\n  border-radius: 999px;\n  border: 1px solid rgba(199, 210, 254, 0.9);\n  background: rgba(255, 255, 255, 0.85);\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n  color: #3730a3;\n}\n.dark[_nghost-%COMP%]   .home-promo-card__badge[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-promo-card__badge[_ngcontent-%COMP%] {\n  background: rgba(30, 27, 75, 0.7);\n  border-color: rgba(55, 48, 163, 0.7);\n  color: #c7d2fe;\n}\n.home-promo-card__title[_ngcontent-%COMP%] {\n  margin: 0 0 0.65rem;\n  font-size: 1.375rem;\n  font-weight: 600;\n  letter-spacing: -0.02em;\n  line-height: 1.25;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .home-promo-card__title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-promo-card__title[_ngcontent-%COMP%] {\n  color: #ffffff;\n}\n.home-promo-card__text[_ngcontent-%COMP%], \n.home-promo-card__note[_ngcontent-%COMP%] {\n  margin: 0 0 0.65rem;\n  max-width: 40rem;\n  font-size: 0.875rem;\n  line-height: 1.6;\n  color: #52525b;\n}\n.dark[_nghost-%COMP%]   .home-promo-card__text[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-promo-card__text[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .home-promo-card__note[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-promo-card__note[_ngcontent-%COMP%] {\n  color: #d4d4d8;\n}\n.home-promo-card__note[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #71717a;\n}\n.dark[_nghost-%COMP%]   .home-promo-card__note[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-promo-card__note[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.home-promo-card__deadline[_ngcontent-%COMP%] {\n  margin: 0 0 1.25rem;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  color: #3730a3;\n}\n.dark[_nghost-%COMP%]   .home-promo-card__deadline[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-promo-card__deadline[_ngcontent-%COMP%] {\n  color: #c7d2fe;\n}\n.home-promo-card__cta[_ngcontent-%COMP%] {\n  border-radius: 0.75rem !important;\n  background: #18181b !important;\n  color: #ffffff !important;\n  font-weight: 600 !important;\n  height: 2.5rem !important;\n  padding: 0 1.25rem !important;\n}\n.home-promo-card__cta[_ngcontent-%COMP%]:hover {\n  background: #27272a !important;\n}\n.dark[_nghost-%COMP%]   .home-promo-card__cta[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-promo-card__cta[_ngcontent-%COMP%] {\n  background: #f4f4f5 !important;\n  color: #18181b !important;\n}\n.dark[_nghost-%COMP%]   .home-promo-card__cta[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .home-promo-card__cta[_ngcontent-%COMP%]:hover {\n  background: #ffffff !important;\n}\n.home-promo-card__art[_ngcontent-%COMP%] {\n  display: none;\n  flex: 0 0 220px;\n  width: 220px;\n}\n@media (min-width: 768px) {\n  .home-promo-card__art[_ngcontent-%COMP%] {\n    display: block;\n  }\n}\n.home-promo-card__svg[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: auto;\n}\n.home-promo-card__slab[_ngcontent-%COMP%] {\n  fill: rgba(79, 70, 229, 0.14);\n}\n.home-promo-card__slab-face[_ngcontent-%COMP%] {\n  fill: #ffffff;\n  stroke: rgba(212, 212, 216, 0.9);\n}\n.home-promo-card__badge-circle[_ngcontent-%COMP%] {\n  fill: #2642ff;\n}\n.home-promo-card__badge-text[_ngcontent-%COMP%] {\n  fill: #ffffff;\n  font-size: 14px;\n  font-weight: 800;\n}\n.dark[_nghost-%COMP%]   .home-promo-card__slab[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-promo-card__slab[_ngcontent-%COMP%] {\n  fill: rgba(96, 165, 250, 0.18);\n}\n.dark[_nghost-%COMP%]   .home-promo-card__slab-face[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-promo-card__slab-face[_ngcontent-%COMP%] {\n  fill: #18181b;\n  stroke: #3f3f46;\n}\n.dark[_nghost-%COMP%]   .home-promo-card__badge-circle[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-promo-card__badge-circle[_ngcontent-%COMP%] {\n  fill: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .home-promo-card__badge-text[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .home-promo-card__badge-text[_ngcontent-%COMP%] {\n  fill: #09090b;\n}\n.company-verification-card[_ngcontent-%COMP%] {\n  border-radius: 16px;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n  padding: 1.5rem 1.5rem 1.75rem;\n}\n.dark[_nghost-%COMP%]   .company-verification-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .company-verification-card[_ngcontent-%COMP%] {\n  background: rgba(24, 24, 27, 0.9);\n  border-color: #27272a;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.company-verification-stepper[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 0 0 1.75rem;\n  padding: 0;\n  list-style: none;\n}\n.company-verification-step__meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.45rem;\n  min-width: 0;\n}\n.company-verification-step[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n  min-width: 0;\n  color: #71717a;\n}\n.dark[_nghost-%COMP%]   .company-verification-step[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .company-verification-step[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.company-verification-step[_ngcontent-%COMP%]::after {\n  content: "";\n  display: block;\n  height: 3px;\n  border-radius: 999px;\n  background: #e4e4e7;\n}\n.dark[_nghost-%COMP%]   .company-verification-step[_ngcontent-%COMP%]::after, .dark   [_nghost-%COMP%]   .company-verification-step[_ngcontent-%COMP%]::after {\n  background: #27272a;\n}\n.company-verification-step--active[_ngcontent-%COMP%] {\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .company-verification-step--active[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .company-verification-step--active[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.company-verification-step--active[_ngcontent-%COMP%]::after {\n  background: #18181b;\n}\n.dark[_nghost-%COMP%]   .company-verification-step--active[_ngcontent-%COMP%]::after, .dark   [_nghost-%COMP%]   .company-verification-step--active[_ngcontent-%COMP%]::after {\n  background: #f4f4f5;\n}\n.company-verification-step--complete[_ngcontent-%COMP%] {\n  color: #047857;\n}\n.dark[_nghost-%COMP%]   .company-verification-step--complete[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .company-verification-step--complete[_ngcontent-%COMP%] {\n  color: #6ee7b7;\n}\n.company-verification-step--complete[_ngcontent-%COMP%]::after {\n  background: #059669;\n}\n.dark[_nghost-%COMP%]   .company-verification-step--complete[_ngcontent-%COMP%]::after, .dark   [_nghost-%COMP%]   .company-verification-step--complete[_ngcontent-%COMP%]::after {\n  background: #34d399;\n}\n.company-verification-step__index[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 1.25rem;\n  height: 1.25rem;\n  border-radius: 999px;\n  font-size: 0.7rem;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n  background: #f4f4f5;\n  color: #52525b;\n}\n.dark[_nghost-%COMP%]   .company-verification-step__index[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .company-verification-step__index[_ngcontent-%COMP%] {\n  background: #27272a;\n  color: #a1a1aa;\n}\n.company-verification-step--active[_ngcontent-%COMP%]   .company-verification-step__index[_ngcontent-%COMP%] {\n  background: #18181b;\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .company-verification-step--active[_ngcontent-%COMP%]   .company-verification-step__index[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .company-verification-step--active[_ngcontent-%COMP%]   .company-verification-step__index[_ngcontent-%COMP%] {\n  background: #f4f4f5;\n  color: #18181b;\n}\n.company-verification-step--complete[_ngcontent-%COMP%]   .company-verification-step__index[_ngcontent-%COMP%] {\n  background: #059669;\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .company-verification-step--complete[_ngcontent-%COMP%]   .company-verification-step__index[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .company-verification-step--complete[_ngcontent-%COMP%]   .company-verification-step__index[_ngcontent-%COMP%] {\n  background: #10b981;\n  color: #09090b;\n}\n.company-verification-step__label[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 600;\n  line-height: 1.3;\n}\n.company-verification-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  align-items: flex-start;\n}\n@media (min-width: 768px) {\n  .company-verification-body[_ngcontent-%COMP%] {\n    flex-direction: row;\n    align-items: center;\n    justify-content: space-between;\n  }\n}\n.company-verification-copy[_ngcontent-%COMP%] {\n  min-width: 0;\n  flex: 1 1 0;\n}\n.company-verification-title[_ngcontent-%COMP%] {\n  margin: 0 0 0.65rem;\n  font-size: 1.375rem;\n  font-weight: 600;\n  letter-spacing: -0.02em;\n  line-height: 1.25;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .company-verification-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .company-verification-title[_ngcontent-%COMP%] {\n  color: #ffffff;\n}\n.company-verification-text[_ngcontent-%COMP%] {\n  margin: 0 0 1.25rem;\n  max-width: 40rem;\n  font-size: 0.875rem;\n  line-height: 1.6;\n  color: #52525b;\n}\n.dark[_nghost-%COMP%]   .company-verification-text[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .company-verification-text[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.company-verification-cta[_ngcontent-%COMP%] {\n  border-radius: 0.75rem !important;\n  background: #18181b !important;\n  color: #ffffff !important;\n  font-weight: 600 !important;\n  height: 2.5rem !important;\n  padding: 0 1.25rem !important;\n}\n.company-verification-cta[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #27272a !important;\n}\n.company-verification-cta[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n}\n.dark[_nghost-%COMP%]   .company-verification-cta[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .company-verification-cta[_ngcontent-%COMP%] {\n  background: #f4f4f5 !important;\n  color: #18181b !important;\n}\n.dark[_nghost-%COMP%]   .company-verification-cta[_ngcontent-%COMP%]:hover:not(:disabled), .dark   [_nghost-%COMP%]   .company-verification-cta[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #ffffff !important;\n}\n.company-verification-art[_ngcontent-%COMP%] {\n  display: none;\n  flex: 0 0 220px;\n  width: 220px;\n}\n@media (min-width: 768px) {\n  .company-verification-art[_ngcontent-%COMP%] {\n    display: block;\n  }\n}\n.company-verification-art__svg[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: auto;\n}\n.company-verification-art__slab[_ngcontent-%COMP%] {\n  fill: rgba(38, 66, 255, 0.12);\n}\n.company-verification-art__slab-face[_ngcontent-%COMP%] {\n  fill: #fafafa;\n  stroke: rgba(212, 212, 216, 0.9);\n}\n.company-verification-art__badge[_ngcontent-%COMP%] {\n  fill: #059669;\n}\n.company-verification-art__check[_ngcontent-%COMP%] {\n  stroke: #ffffff;\n  fill: none;\n}\n.dark[_nghost-%COMP%]   .company-verification-art__slab[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .company-verification-art__slab[_ngcontent-%COMP%] {\n  fill: rgba(96, 165, 250, 0.16);\n}\n.dark[_nghost-%COMP%]   .company-verification-art__slab-face[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .company-verification-art__slab-face[_ngcontent-%COMP%] {\n  fill: #27272a;\n  stroke: #3f3f46;\n}\n.dark[_nghost-%COMP%]   .company-verification-art__badge[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .company-verification-art__badge[_ngcontent-%COMP%] {\n  fill: #10b981;\n}\n.stat-strip[_ngcontent-%COMP%] {\n  container-type: inline-size;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: stretch;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  border-radius: 16px;\n  overflow: hidden;\n  margin-bottom: 1.5rem;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n}\n.dark[_nghost-%COMP%]   .stat-strip[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .stat-strip[_ngcontent-%COMP%] {\n  background: rgba(24, 24, 27, 0.9);\n  border-color: #27272a;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.stat-strip-item[_ngcontent-%COMP%] {\n  flex: 1 1 0;\n  padding: 1.35rem 1.25rem;\n  min-width: 0;\n}\n.stat-strip-item[_ngcontent-%COMP%]:not(:first-child) {\n  border-left: 1px solid rgba(228, 228, 231, 0.85);\n}\n.dark[_nghost-%COMP%]   .stat-strip-item[_ngcontent-%COMP%]:not(:first-child), .dark   [_nghost-%COMP%]   .stat-strip-item[_ngcontent-%COMP%]:not(:first-child) {\n  border-left-color: #27272a;\n}\n@container (max-width: 820px) {\n  .stat-strip-item[_ngcontent-%COMP%] {\n    flex: 1 1 50%;\n  }\n  .stat-strip-item[_ngcontent-%COMP%]:not(:first-child) {\n    border-left: none;\n  }\n  .stat-strip-item[_ngcontent-%COMP%]:nth-child(2n) {\n    border-left: 1px solid rgba(228, 228, 231, 0.85);\n  }\n  .stat-strip-item[_ngcontent-%COMP%]:nth-child(n+3) {\n    border-top: 1px solid rgba(228, 228, 231, 0.85);\n  }\n  .dark[_nghost-%COMP%]   .stat-strip-item[_ngcontent-%COMP%]:nth-child(2n), .dark   [_nghost-%COMP%]   .stat-strip-item[_ngcontent-%COMP%]:nth-child(2n) {\n    border-left-color: #27272a;\n  }\n  .dark[_nghost-%COMP%]   .stat-strip-item[_ngcontent-%COMP%]:nth-child(n+3), .dark   [_nghost-%COMP%]   .stat-strip-item[_ngcontent-%COMP%]:nth-child(n+3) {\n    border-top-color: #27272a;\n  }\n}\n@container (max-width: 420px) {\n  .stat-strip-item[_ngcontent-%COMP%] {\n    flex: 1 1 100%;\n  }\n  .stat-strip-item[_ngcontent-%COMP%]:nth-child(2n) {\n    border-left: none;\n  }\n  .stat-strip-item[_ngcontent-%COMP%]:nth-child(n+2) {\n    border-top: 1px solid rgba(228, 228, 231, 0.85);\n  }\n  .dark[_nghost-%COMP%]   .stat-strip-item[_ngcontent-%COMP%]:nth-child(n+2), .dark   [_nghost-%COMP%]   .stat-strip-item[_ngcontent-%COMP%]:nth-child(n+2) {\n    border-top-color: #27272a;\n  }\n}\n.sign-in-card[_ngcontent-%COMP%] {\n  border-radius: 16px;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n}\n.dark[_nghost-%COMP%]   .sign-in-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sign-in-card[_ngcontent-%COMP%] {\n  background: rgba(24, 24, 27, 0.9);\n  border-color: #27272a;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.usage-globe-placeholder[_ngcontent-%COMP%] {\n  min-height: 420px;\n  margin-bottom: 1.5rem;\n}\n.stat-value[_ngcontent-%COMP%] {\n  font-size: clamp(1.5rem, 5cqi, 2rem);\n  font-weight: 700;\n  line-height: 1.1;\n  letter-spacing: -0.025em;\n  font-variant-numeric: tabular-nums;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .stat-value[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .stat-value[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.stat-label[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 500;\n  color: #71717a;\n  margin-top: 0.35rem;\n}\n.dark[_nghost-%COMP%]   .stat-label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .stat-label[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.shortcuts-section[_ngcontent-%COMP%] {\n  margin-bottom: 2rem;\n}\n.shortcuts-featured-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 0.75rem;\n}\n@media (max-width: 1024px) {\n  .shortcuts-featured-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 540px) {\n  .shortcuts-featured-grid[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n.shortcut-featured-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  justify-content: flex-start;\n  gap: 0.85rem;\n  padding: 1rem 1.1rem;\n  border-radius: 16px;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  background: #ffffff;\n  text-decoration: none;\n  color: inherit;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n  transition:\n    border-color 150ms ease,\n    box-shadow 150ms ease,\n    transform 150ms ease;\n}\n.shortcut-featured-card[_ngcontent-%COMP%]:hover {\n  border-color: #a1a1aa;\n  box-shadow: 0 4px 14px rgba(9, 9, 11, 0.06);\n  transform: translateY(-1px);\n}\n.shortcut-featured-card[_ngcontent-%COMP%]:hover   .shortcut-featured-card__arrow[_ngcontent-%COMP%] {\n  color: #18181b;\n  transform: translate(1px, -1px);\n}\n.shortcut-featured-card[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #2642ff;\n  outline-offset: 2px;\n}\n.dark[_nghost-%COMP%]   .shortcut-featured-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .shortcut-featured-card[_ngcontent-%COMP%] {\n  background: rgba(24, 24, 27, 0.9);\n  border-color: #27272a;\n}\n.dark[_nghost-%COMP%]   .shortcut-featured-card[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .shortcut-featured-card[_ngcontent-%COMP%]:hover {\n  border-color: #52525b;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);\n}\n.dark[_nghost-%COMP%]   .shortcut-featured-card[_ngcontent-%COMP%]:hover   .shortcut-featured-card__arrow[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .shortcut-featured-card[_ngcontent-%COMP%]:hover   .shortcut-featured-card__arrow[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.shortcut-featured-card__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.shortcut-featured-card__arrow[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  font-size: 16px;\n  color: #a1a1aa;\n  transition: color 150ms ease, transform 150ms ease;\n}\n.dark[_nghost-%COMP%]   .shortcut-featured-card__arrow[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .shortcut-featured-card__arrow[_ngcontent-%COMP%] {\n  color: #71717a;\n}\n.shortcuts-groups-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.875rem;\n  margin-top: 0.875rem;\n}\n@media (max-width: 900px) {\n  .shortcuts-groups-grid[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n.shortcuts-group-panel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n  padding: 0.9rem;\n  border-radius: 16px;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n}\n.dark[_nghost-%COMP%]   .shortcuts-group-panel[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .shortcuts-group-panel[_ngcontent-%COMP%] {\n  background: rgba(24, 24, 27, 0.9);\n  border-color: #27272a;\n}\n.shortcuts-group-title[_ngcontent-%COMP%] {\n  margin: 0 0 0.25rem 0.35rem;\n  font-size: 0.6875rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: #71717a;\n}\n.dark[_nghost-%COMP%]   .shortcuts-group-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .shortcuts-group-title[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.shortcuts-group-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n}\n.shortcut-compact-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.7rem;\n  width: 100%;\n  padding: 0.5rem 0.55rem;\n  border: 0;\n  border-radius: 10px;\n  background: transparent;\n  color: inherit;\n  text-decoration: none;\n  text-align: left;\n  font: inherit;\n  cursor: pointer;\n  transition: background-color 130ms ease;\n}\n.shortcut-compact-row[_ngcontent-%COMP%]:hover {\n  background: #f4f4f5;\n}\n.shortcut-compact-row[_ngcontent-%COMP%]:hover   .shortcut-compact-row__chev[_ngcontent-%COMP%] {\n  opacity: 1;\n  transform: translateX(1px);\n  color: #18181b;\n}\n.shortcut-compact-row[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #2642ff;\n  outline-offset: -1px;\n}\n.dark[_nghost-%COMP%]   .shortcut-compact-row[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .shortcut-compact-row[_ngcontent-%COMP%]:hover {\n  background: rgba(39, 39, 42, 0.75);\n}\n.dark[_nghost-%COMP%]   .shortcut-compact-row[_ngcontent-%COMP%]:hover   .shortcut-compact-row__chev[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .shortcut-compact-row[_ngcontent-%COMP%]:hover   .shortcut-compact-row__chev[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.shortcut-compact-row__text[_ngcontent-%COMP%] {\n  min-width: 0;\n  flex: 1;\n}\n.shortcut-compact-row__title[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: #18181b;\n  line-height: 1.25;\n}\n.dark[_nghost-%COMP%]   .shortcut-compact-row__title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .shortcut-compact-row__title[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.shortcut-compact-row__sub[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #71717a;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.dark[_nghost-%COMP%]   .shortcut-compact-row__sub[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .shortcut-compact-row__sub[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.shortcut-compact-row__chev[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  font-size: 16px;\n  color: #a1a1aa;\n  opacity: 0.65;\n  flex-shrink: 0;\n  transition:\n    opacity 130ms ease,\n    color 130ms ease,\n    transform 130ms ease;\n}\n.shortcut-icon[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  border-radius: 11px;\n  border: 1px solid rgba(228, 228, 231, 0.9);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  background: #fafafa;\n  color: #3f3f46;\n}\n.shortcut-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  font-size: 20px;\n}\n.shortcut-icon--sm[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 9px;\n}\n.shortcut-icon--sm[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 17px;\n  height: 17px;\n  font-size: 17px;\n}\n.shortcut-icon[data-accent=blue][_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.08);\n  border-color: rgba(191, 219, 254, 0.85);\n  color: #1d4ed8;\n}\n.shortcut-icon[data-accent=sky][_ngcontent-%COMP%] {\n  background: rgba(14, 165, 233, 0.08);\n  border-color: rgba(186, 230, 253, 0.85);\n  color: #0369a1;\n}\n.shortcut-icon[data-accent=emerald][_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.09);\n  border-color: rgba(167, 243, 208, 0.85);\n  color: #047857;\n}\n.shortcut-icon[data-accent=indigo][_ngcontent-%COMP%] {\n  background: rgba(79, 70, 229, 0.08);\n  border-color: rgba(199, 210, 254, 0.85);\n  color: #4338ca;\n}\n.shortcut-icon[data-accent=zinc][_ngcontent-%COMP%] {\n  background: #f4f4f5;\n  border-color: rgba(228, 228, 231, 0.9);\n  color: #3f3f46;\n}\n.shortcut-icon[data-accent=rose][_ngcontent-%COMP%] {\n  background: rgba(244, 63, 94, 0.08);\n  border-color: rgba(254, 205, 211, 0.85);\n  color: #be123c;\n}\n.dark[_nghost-%COMP%]   .shortcut-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .shortcut-icon[_ngcontent-%COMP%] {\n  background: #27272a;\n  border-color: #3f3f46;\n  color: #d4d4d8;\n}\n.dark[_nghost-%COMP%]   .shortcut-icon[data-accent=blue][_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .shortcut-icon[data-accent=blue][_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.16);\n  border-color: rgba(30, 64, 175, 0.55);\n  color: #93c5fd;\n}\n.dark[_nghost-%COMP%]   .shortcut-icon[data-accent=sky][_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .shortcut-icon[data-accent=sky][_ngcontent-%COMP%] {\n  background: rgba(14, 165, 233, 0.16);\n  border-color: rgba(7, 89, 133, 0.55);\n  color: #7dd3fc;\n}\n.dark[_nghost-%COMP%]   .shortcut-icon[data-accent=emerald][_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .shortcut-icon[data-accent=emerald][_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.16);\n  border-color: rgba(6, 95, 70, 0.55);\n  color: #6ee7b7;\n}\n.dark[_nghost-%COMP%]   .shortcut-icon[data-accent=indigo][_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .shortcut-icon[data-accent=indigo][_ngcontent-%COMP%] {\n  background: rgba(79, 70, 229, 0.18);\n  border-color: rgba(55, 48, 163, 0.55);\n  color: #a5b4fc;\n}\n.dark[_nghost-%COMP%]   .shortcut-icon[data-accent=zinc][_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .shortcut-icon[data-accent=zinc][_ngcontent-%COMP%] {\n  background: #27272a;\n  border-color: #3f3f46;\n  color: #d4d4d8;\n}\n.dark[_nghost-%COMP%]   .shortcut-icon[data-accent=rose][_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .shortcut-icon[data-accent=rose][_ngcontent-%COMP%] {\n  background: rgba(244, 63, 94, 0.16);\n  border-color: rgba(159, 18, 57, 0.55);\n  color: #fda4af;\n}\n.shortcut-title[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 0.92rem;\n  margin-bottom: 0.2rem;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .shortcut-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .shortcut-title[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.shortcut-subtitle[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  color: #71717a;\n  line-height: 1.35;\n}\n.dark[_nghost-%COMP%]   .shortcut-subtitle[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .shortcut-subtitle[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.tutorial-section[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n  border-radius: 16px;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n}\n.dark[_nghost-%COMP%]   .tutorial-section[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .tutorial-section[_ngcontent-%COMP%] {\n  background: rgba(24, 24, 27, 0.9);\n  border-color: #27272a;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.top-apis-list[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.top-apis-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 0.875rem 1.25rem;\n  border-radius: 12px;\n  background: transparent;\n  border: 1px solid rgba(228, 228, 231, 0.8);\n  transition: border-color 0.15s ease;\n}\n.top-apis-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:hover {\n  border-color: #d4d4d8;\n  transform: none;\n}\n.dark[_nghost-%COMP%]   .top-apis-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .top-apis-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  background: transparent;\n  border-color: #27272a;\n}\n.dark[_nghost-%COMP%]   .top-apis-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .top-apis-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:hover {\n  border-color: #3f3f46;\n}\n.api-badges[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n}\n.api-count-badge[_ngcontent-%COMP%] {\n  padding: 0.25rem 0.75rem;\n  border-radius: 9999px;\n  font-size: 0.7rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  background: #f4f4f5;\n  color: #3f3f46;\n}\n.dark[_nghost-%COMP%]   .api-count-badge[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .api-count-badge[_ngcontent-%COMP%] {\n  background: #27272a;\n  color: #d4d4d8;\n}\n.api-failed-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 0.2rem 0.65rem;\n  border-radius: 9999px;\n  font-size: 0.7rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  background: rgba(244, 63, 94, 0.1);\n  color: #be123c;\n}\n.dark[_nghost-%COMP%]   .api-failed-badge[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .api-failed-badge[_ngcontent-%COMP%] {\n  background: rgba(244, 63, 94, 0.18);\n  color: #fda4af;\n}\n.dashboard-charts[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.charts-grid[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.875rem;\n}\n.charts-grid-3[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n}\n.charts-grid-2[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));\n}\n.chart-card[_ngcontent-%COMP%] {\n  padding: 1.25rem;\n  border-radius: 16px;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n}\n.dark[_nghost-%COMP%]   .chart-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .chart-card[_ngcontent-%COMP%] {\n  background: rgba(24, 24, 27, 0.9);\n  border-color: #27272a;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.chart-card-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  margin-bottom: 1.25rem;\n}\n.chart-card-title[_ngcontent-%COMP%] {\n  font-size: 0.9375rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .chart-card-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .chart-card-title[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.chart-card-pill[_ngcontent-%COMP%] {\n  padding: 0.2rem 0.65rem;\n  border-radius: 9999px;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  background: #fafafa;\n  color: #52525b;\n  font-size: 0.7rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.dark[_nghost-%COMP%]   .chart-card-pill[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .chart-card-pill[_ngcontent-%COMP%] {\n  border-color: #3f3f46;\n  background: #27272a;\n  color: #d4d4d8;\n}\n.chart-card-label[_ngcontent-%COMP%] {\n  font-size: 0.8125rem;\n  font-weight: 500;\n  color: #71717a;\n}\n.dark[_nghost-%COMP%]   .chart-card-label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .chart-card-label[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.chart-card-value[_ngcontent-%COMP%] {\n  margin-top: 0.45rem;\n  font-size: 1.75rem;\n  font-weight: 700;\n  letter-spacing: -0.025em;\n  font-variant-numeric: tabular-nums;\n  color: #18181b;\n  line-height: 1.1;\n}\n.dark[_nghost-%COMP%]   .chart-card-value[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .chart-card-value[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.chart-card-unit[_ngcontent-%COMP%] {\n  margin-left: 0.4rem;\n  font-size: 0.8125rem;\n  font-weight: 500;\n  color: #71717a;\n}\n.dark[_nghost-%COMP%]   .chart-card-unit[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .chart-card-unit[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.chart-card-spark[_ngcontent-%COMP%] {\n  height: 64px;\n  margin-top: 1rem;\n  margin-left: -0.5rem;\n  margin-right: -0.5rem;\n}\n.chart-card-tall[_ngcontent-%COMP%] {\n  position: relative;\n  height: 300px;\n  width: 100%;\n}\n.chart-card-tall--compact[_ngcontent-%COMP%] {\n  height: 240px;\n}\n.chart-empty-state[_ngcontent-%COMP%] {\n  min-height: 220px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  padding: 1.5rem 1.25rem;\n  border-radius: 12px;\n  background: #fafafa;\n  border: 1px dashed #d4d4d8;\n}\n.dark[_nghost-%COMP%]   .chart-empty-state[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .chart-empty-state[_ngcontent-%COMP%] {\n  background: rgba(9, 9, 11, 0.55);\n  border-color: #3f3f46;\n}\n.chart-empty-state__icon[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  border: 1px solid rgba(199, 210, 254, 0.85);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 0.65rem;\n  background: rgba(238, 242, 255, 0.85);\n  color: #4338ca;\n}\n.chart-empty-state__icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  font-size: 20px;\n}\n.dark[_nghost-%COMP%]   .chart-empty-state__icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .chart-empty-state__icon[_ngcontent-%COMP%] {\n  border-color: rgba(55, 48, 163, 0.6);\n  background: rgba(30, 27, 75, 0.6);\n  color: #a5b4fc;\n}\n.chart-empty-state__title[_ngcontent-%COMP%] {\n  font-size: 0.88rem;\n  font-weight: 600;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .chart-empty-state__title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .chart-empty-state__title[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.chart-empty-state__body[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  font-size: 0.78rem;\n  color: #71717a;\n  max-width: 260px;\n}\n.dark[_nghost-%COMP%]   .chart-empty-state__body[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .chart-empty-state__body[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.chart-empty-state__cta[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  margin-top: 0.85rem;\n  padding: 0.45rem 0.9rem;\n  border-radius: 0.625rem;\n  background: #18181b;\n  color: #ffffff;\n  font-size: 0.76rem;\n  font-weight: 600;\n  text-decoration: none;\n  transition: background-color 140ms ease;\n}\n.chart-empty-state__cta[_ngcontent-%COMP%]:hover {\n  background: #27272a;\n}\n.dark[_nghost-%COMP%]   .chart-empty-state__cta[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .chart-empty-state__cta[_ngcontent-%COMP%] {\n  background: #f4f4f5;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .chart-empty-state__cta[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .chart-empty-state__cta[_ngcontent-%COMP%]:hover {\n  background: #ffffff;\n}\n.distribution-split[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 220px minmax(0, 1fr);\n  align-items: center;\n  gap: 1.75rem;\n}\n@media (max-width: 720px) {\n  .distribution-split[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n    gap: 1.25rem;\n  }\n}\n.distribution-donut[_ngcontent-%COMP%] {\n  position: relative;\n  width: 210px;\n  height: 210px;\n  margin: 0 auto;\n}\n.distribution-donut__center[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  padding: 0 1.75rem;\n  pointer-events: none;\n}\n.distribution-donut__pct[_ngcontent-%COMP%] {\n  font-size: 1.35rem;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n  line-height: 1.1;\n  color: #18181b;\n  font-variant-numeric: tabular-nums;\n}\n.dark[_nghost-%COMP%]   .distribution-donut__pct[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .distribution-donut__pct[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.distribution-donut__name[_ngcontent-%COMP%] {\n  margin-top: 0.2rem;\n  font-size: 0.7rem;\n  font-weight: 600;\n  color: #71717a;\n  max-width: 120px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.dark[_nghost-%COMP%]   .distribution-donut__name[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .distribution-donut__name[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.distribution-list[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.7rem;\n}\n.distribution-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.distribution-row__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  font-size: 0.8rem;\n}\n.distribution-row__label[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  font-weight: 600;\n  color: #27272a;\n  min-width: 0;\n}\n.dark[_nghost-%COMP%]   .distribution-row__label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .distribution-row__label[_ngcontent-%COMP%] {\n  color: #e4e4e7;\n}\n.distribution-row__dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 9999px;\n  flex-shrink: 0;\n}\n.distribution-row__value[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: baseline;\n  gap: 0.5rem;\n  font-variant-numeric: tabular-nums;\n  flex-shrink: 0;\n}\n.distribution-row__value[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .distribution-row__value[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .distribution-row__value[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.distribution-row__count[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #71717a;\n}\n.dark[_nghost-%COMP%]   .distribution-row__count[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .distribution-row__count[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.distribution-progress[_ngcontent-%COMP%] {\n  --progress-bar-radius: 9999px;\n  display: block;\n  appearance: none;\n  width: 100%;\n  height: 6px;\n  border: 0 solid;\n  border-radius: var(--progress-bar-radius);\n  background: #f4f4f5;\n  overflow: clip;\n}\n.dark[_nghost-%COMP%]   .distribution-progress[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .distribution-progress[_ngcontent-%COMP%] {\n  background: #27272a;\n}\n.distribution-progress[_ngcontent-%COMP%]::-webkit-progress-bar {\n  background: transparent;\n}\n.distribution-progress[_ngcontent-%COMP%]::-webkit-progress-value {\n  background: var(--progress-bar-fill, #2642ff);\n  border-radius: var(--progress-bar-radius);\n  transition: inline-size 0.3s ease;\n}\n.distribution-progress[_ngcontent-%COMP%]::-moz-progress-bar {\n  background: var(--progress-bar-fill, #2642ff);\n  border-radius: var(--progress-bar-radius);\n  transition: inline-size 0.3s ease;\n}\n.kpi-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));\n  gap: 1.5rem;\n  margin-bottom: 1.5rem;\n  padding-bottom: 1.25rem;\n  border-bottom: 1px solid rgba(228, 228, 231, 0.85);\n}\n.dark[_nghost-%COMP%]   .kpi-row[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kpi-row[_ngcontent-%COMP%] {\n  border-bottom-color: #27272a;\n}\n.kpi-item[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.kpi-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.375rem;\n  font-size: 0.8rem;\n  font-weight: 500;\n  color: #71717a;\n}\n.dark[_nghost-%COMP%]   .kpi-label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kpi-label[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.kpi-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 9999px;\n  flex-shrink: 0;\n}\n.kpi-dot--success[_ngcontent-%COMP%] {\n  background: #2642ff;\n}\n.dark[_nghost-%COMP%]   .kpi-dot--success[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kpi-dot--success[_ngcontent-%COMP%] {\n  background: #60a5fa;\n}\n.kpi-dot--danger[_ngcontent-%COMP%] {\n  background: #f43f5e;\n}\n.dark[_nghost-%COMP%]   .kpi-dot--danger[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kpi-dot--danger[_ngcontent-%COMP%] {\n  background: #fb7185;\n}\n.kpi-value[_ngcontent-%COMP%] {\n  margin-top: 0.35rem;\n  display: flex;\n  align-items: baseline;\n  gap: 0.5rem;\n  font-size: 1.75rem;\n  font-weight: 700;\n  letter-spacing: -0.025em;\n  font-variant-numeric: tabular-nums;\n  color: #18181b;\n  line-height: 1.1;\n}\n.dark[_nghost-%COMP%]   .kpi-value[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kpi-value[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.kpi-pct[_ngcontent-%COMP%] {\n  padding: 0.15rem 0.6rem;\n  border-radius: 9999px;\n  font-size: 0.7rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.kpi-pct-positive[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.12);\n  color: #047857;\n}\n.dark[_nghost-%COMP%]   .kpi-pct-positive[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kpi-pct-positive[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.18);\n  color: #6ee7b7;\n}\n.kpi-pct-negative[_ngcontent-%COMP%] {\n  background: rgba(244, 63, 94, 0.12);\n  color: #be123c;\n}\n.dark[_nghost-%COMP%]   .kpi-pct-negative[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kpi-pct-negative[_ngcontent-%COMP%] {\n  background: rgba(244, 63, 94, 0.18);\n  color: #fda4af;\n}\n.performers-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.performer-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.875rem;\n  padding: 0.5rem 0;\n  border-radius: 0;\n  transition: none;\n}\n.performer-row[_ngcontent-%COMP%]:hover {\n  background: transparent;\n}\n.performer-row-top[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n}\n.performer-rank[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.75rem;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n  background: #fafafa;\n  border: 1px solid #e4e4e7;\n  color: #52525b;\n}\n.performer-row-top[_ngcontent-%COMP%]   .performer-rank[_ngcontent-%COMP%] {\n  background: #18181b;\n  border-color: #18181b;\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .performer-rank[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .performer-rank[_ngcontent-%COMP%] {\n  background: #27272a;\n  border-color: #3f3f46;\n  color: #d4d4d8;\n}\n.dark[_nghost-%COMP%]   .performer-row-top[_ngcontent-%COMP%]   .performer-rank[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .performer-row-top[_ngcontent-%COMP%]   .performer-rank[_ngcontent-%COMP%] {\n  background: #f4f4f5;\n  border-color: #f4f4f5;\n  color: #18181b;\n}\n.performer-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.performer-name[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: #18181b;\n  margin-bottom: 0.375rem;\n  overflow-wrap: anywhere;\n}\n.dark[_nghost-%COMP%]   .performer-name[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .performer-name[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n.performer-bar-track[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 4px;\n  border-radius: 9999px;\n  background: #f4f4f5;\n  overflow: hidden;\n}\n.dark[_nghost-%COMP%]   .performer-bar-track[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .performer-bar-track[_ngcontent-%COMP%] {\n  background: #27272a;\n}\n.performer-bar-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  border-radius: 9999px;\n  background: #2642ff;\n  transition: width 0.5s ease;\n}\n.dark[_nghost-%COMP%]   .performer-bar-fill[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .performer-bar-fill[_ngcontent-%COMP%] {\n  background: #60a5fa;\n}\n.performer-stats[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 0.25rem;\n}\n.performer-count[_ngcontent-%COMP%] {\n  font-size: 1.05rem;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n  color: #18181b;\n}\n.dark[_nghost-%COMP%]   .performer-count[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .performer-count[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n/*# sourceMappingURL=home.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomeComponent, [{
    type: Component,
    args: [{ selector: "app-home", standalone: true, imports: [
      CommonModule,
      MatButtonModule,
      MatIconModule,
      MatProgressSpinnerModule,
      NgApexchartsModule,
      RouterLink,
      TranslocoModule,
      HomeNotificationBannersComponent,
      HomeGetStartedComponent,
      OnboardingQuestsComponent,
      UsageGlobeComponent,
      VerifikSnowfallComponent
    ], template: `@if (seasonalTheme.isHolidaySeason()) {
    <div class="home-holiday-hairline" aria-hidden="true"></div>
    <div class="home-holiday-glow" aria-hidden="true"></div>
    <verifik-snowfall class="z-20" [density]="78" />
}

<div class="home-container" [class.home-container--signed-in]="isAuthenticated()">
    <!-- Welcome / Hero -->
    <div class="home-welcome mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
            @if (seasonalTheme.isHolidaySeason()) {
                <div class="home-holiday-chip mb-2.5">
                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" aria-hidden="true">ac_unit</mat-icon>
                    <span>{{ 'seasonal.holidayBadge' | transloco }}</span>
                </div>
            }
            @if (isAuthenticated()) {
                <h1 class="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white mb-1.5">
                    {{
                        'home.welcome.greeting'
                            | transloco
                                : { name: userFirstName() || ('home.welcome.fallbackName' | transloco) }
                    }}
                </h1>
                <p class="text-zinc-500 dark:text-zinc-400 text-sm max-w-2xl">
                    {{ 'home.welcome.greetingSubtitle' | transloco }}
                </p>
            } @else {
                <h1 class="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white mb-1.5">
                    {{ 'home.welcome.title' | transloco }}
                </h1>
                <p class="text-zinc-500 dark:text-zinc-400 text-sm max-w-2xl">
                    {{ 'home.welcome.subtitle' | transloco }}
                </p>
            }
        </div>

        @if (seasonalTheme.isHolidaySeason()) {
            <button
                type="button"
                class="home-snow-toggle"
                [attr.aria-label]="'seasonal.snowToggle' | transloco"
                [attr.aria-pressed]="seasonalTheme.snowEnabled()"
                (click)="seasonalTheme.toggleSnow()"
            >
                <mat-icon
                    class="!h-4 !w-4 !text-[16px] text-sky-500 dark:text-sky-400"
                    aria-hidden="true"
                >
                    ac_unit
                </mat-icon>
                <span>{{ 'seasonal.snowToggle' | transloco }}</span>
                <span class="home-snow-toggle__pill" aria-hidden="true">
                    {{ (seasonalTheme.snowEnabled() ? 'seasonal.snowOn' : 'seasonal.snowOff') | transloco }}
                </span>
            </button>
        }
    </div>

    @if (isAuthenticated()) {
        <app-home-notification-banners></app-home-notification-banners>

        <!-- UX-8: Personalized Quick-Launch Strip (when onboardingProfile exists) -->
        @if (personalizedGoalAction(); as goalAction) {
            <section
                data-testid="home-onboarding-quick-launch"
                class="mb-6 flex flex-col gap-3 rounded-2xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-5 py-4 shadow-xs dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 sm:flex-row sm:items-center sm:justify-between"
            >
                <div class="min-w-0 space-y-2">
                    <div class="flex flex-wrap items-center gap-2">
                        <span
                            class="inline-flex items-center gap-1 rounded-full border border-indigo-200/90 bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-800 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-200"
                        >
                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">rocket_launch</mat-icon>
                            Your Workspace Focus
                        </span>
                        <span class="text-sm font-semibold text-zinc-900 dark:text-white">
                            {{ goalAction.goalLabel }}
                        </span>
                    </div>

                    @if (pinnedOnboardingCountries().length > 0) {
                        <div class="flex flex-wrap items-center gap-1.5">
                            <span class="text-xs text-zinc-500 dark:text-zinc-400">
                                Pinned countries:
                            </span>
                            @for (country of pinnedOnboardingCountries(); track country) {
                                <a
                                    [routerLink]="['/postman']"
                                    [queryParams]="{ country: country }"
                                    class="inline-flex items-center rounded-full border border-zinc-200/90 bg-white px-2.5 py-0.5 text-xs font-medium text-zinc-700 transition hover:border-indigo-300 hover:bg-indigo-50/60 hover:text-indigo-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-indigo-700 dark:hover:text-indigo-200"
                                >
                                    {{ country }}
                                </a>
                            }
                        </div>
                    }
                </div>

                <div class="flex shrink-0 items-center gap-2">
                    @if (goalAction.externalUrl) {
                        <a
                            [href]="goalAction.externalUrl"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                        >
                            <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">{{ goalAction.icon }}</mat-icon>
                            <span>{{ goalAction.ctaLabel }}</span>
                        </a>
                    } @else if (goalAction.route) {
                        <a
                            [routerLink]="goalAction.route"
                            [queryParams]="goalAction.queryParams"
                            class="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                        >
                            <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">{{ goalAction.icon }}</mat-icon>
                            <span>{{ goalAction.ctaLabel }}</span>
                        </a>
                    }
                </div>
            </section>
        }

        <!-- UX-8: Dismissible "What's New: One Global Subscription & Lower Biometric Pricing" Card -->
        @if (showWhatsNewBillingCard()) {
            <section
                data-testid="home-whats-new-billing-card"
                class="mb-6 rounded-2xl border border-zinc-200/85 bg-white px-5 py-4 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
            >
                <div class="flex items-start justify-between gap-4">
                    <div class="flex min-w-0 items-start gap-3">
                        <div
                            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-200/80 bg-blue-50 text-blue-600 dark:border-blue-900/60 dark:bg-blue-950/50 dark:text-blue-400"
                        >
                            <mat-icon class="!text-current">auto_awesome</mat-icon>
                        </div>
                        <div class="min-w-0 space-y-1.5">
                            <span
                                class="inline-flex items-center rounded-full border border-blue-200/80 bg-blue-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-blue-700 dark:border-blue-900/60 dark:bg-blue-950/60 dark:text-blue-300"
                            >
                                What's New in Your Billing
                            </span>
                            <h2 class="text-base font-semibold text-zinc-900 dark:text-white">
                                What's New: One Global Subscription &amp; Lower Biometric Pricing
                            </h2>
                            <p class="text-xs leading-5 text-zinc-600 dark:text-zinc-400 sm:text-sm">
                                Lower HumanID (from $0.070) &amp; Scan Agent OCR (from $0.025), zero double-billing MAU waiver, 12-month top-up credit validity, and a 60-day face-storage grace window for legacy accounts.
                            </p>
                            <div class="pt-1">
                                <a
                                    routerLink="/subscription-plans"
                                    class="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 underline-offset-4 hover:underline dark:text-blue-400"
                                >
                                    <span>View Unified Plans &amp; Per-Unit Rates</span>
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px] !text-current">arrow_forward</mat-icon>
                                </a>
                            </div>
                        </div>
                    </div>
                    <button
                        type="button"
                        class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                        aria-label="Dismiss billing update"
                        (click)="dismissWhatsNewBillingCard()"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[18px] !text-current">close</mat-icon>
                    </button>
                </div>
            </section>
        }
    }

    @if (showCompanyVerificationCard()) {
        <section
            class="company-verification-card mb-8"
            aria-labelledby="company-verification-heading"
        >
            <ol class="company-verification-stepper" [attr.data-step]="companyVerificationStep()">
                <li
                    class="company-verification-step"
                    [class.company-verification-step--active]="companyVerificationStep() === 1"
                    [class.company-verification-step--complete]="companyVerificationStep() > 1"
                >
                    <span class="company-verification-step__meta">
                        <span class="company-verification-step__index" aria-hidden="true">1</span>
                        <span class="company-verification-step__label">
                            {{ 'home.companyVerification.step1' | transloco }}
                        </span>
                    </span>
                </li>
                <li
                    class="company-verification-step"
                    [class.company-verification-step--active]="companyVerificationStep() === 2"
                    [class.company-verification-step--complete]="companyVerificationStep() > 2"
                >
                    <span class="company-verification-step__meta">
                        <span class="company-verification-step__index" aria-hidden="true">2</span>
                        <span class="company-verification-step__label">
                            {{ 'home.companyVerification.step2' | transloco }}
                        </span>
                    </span>
                </li>
                <li class="company-verification-step">
                    <span class="company-verification-step__meta">
                        <span class="company-verification-step__index" aria-hidden="true">3</span>
                        <span class="company-verification-step__label">
                            {{ 'home.companyVerification.step3' | transloco }}
                        </span>
                    </span>
                </li>
            </ol>

            <div class="company-verification-body">
                <div class="company-verification-copy">
                    <h2 id="company-verification-heading" class="company-verification-title">
                        @if (companyVerificationPending()) {
                            {{
                                'home.companyVerification.pendingTitle'
                                    | transloco
                                        : { amount: welcomeCreditsAmount() | number: '1.0-2' }
                            }}
                        } @else {
                            {{
                                'home.companyVerification.title'
                                    | transloco
                                        : { amount: welcomeCreditsAmount() | number: '1.0-2' }
                            }}
                        }
                    </h2>
                    <p class="company-verification-text">
                        @if (companyVerificationPending()) {
                            {{
                                'home.companyVerification.pendingBody'
                                    | transloco
                                        : { amount: welcomeCreditsAmount() | number: '1.0-2' }
                            }}
                        } @else {
                            {{
                                'home.companyVerification.body'
                                    | transloco
                                        : { amount: welcomeCreditsAmount() | number: '1.0-2' }
                            }}
                        }
                    </p>
                    <button
                        mat-flat-button
                        type="button"
                        class="company-verification-cta"
                        [disabled]="
                            accountEnv.verifyCompanyLoading() || companyVerificationPending()
                        "
                        (click)="startKycVerification()"
                    >
                        @if (accountEnv.verifyCompanyLoading()) {
                            <mat-spinner
                                diameter="18"
                                class="mr-2 inline-block align-middle"
                            ></mat-spinner>
                        }
                        {{
                            (accountEnv.kybOnboardingEnabled() || kycLabelPending()
                                ? 'home.companyVerification.cta'
                                : 'home.companyVerification.kycCta') | transloco
                        }}
                    </button>
                </div>

                <div class="company-verification-art" aria-hidden="true">
                    <svg class="company-verification-art__svg" viewBox="0 0 220 160" fill="none">
                        <rect
                            class="company-verification-art__slab"
                            x="36"
                            y="58"
                            width="148"
                            height="78"
                            rx="10"
                            transform="rotate(-8 110 97)"
                        />
                        <rect
                            class="company-verification-art__slab-face"
                            x="44"
                            y="50"
                            width="132"
                            height="70"
                            rx="8"
                            transform="rotate(-8 110 85)"
                        />
                        <circle class="company-verification-art__badge" cx="148" cy="48" r="22" />
                        <path
                            class="company-verification-art__check"
                            d="M138 48.5l6.2 6.2L158.5 40"
                            stroke-width="3.2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                    </svg>
                </div>
            </div>
        </section>
    }

    @if (isAuthenticated() && showBringBackPromoBanner()) {
        <section
            class="mb-8 rounded-2xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-5 py-6 shadow-xs dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 md:px-7"
        >
            <div class="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div class="flex min-w-0 flex-1 items-start gap-4">
                    <div
                        class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-200/80 bg-indigo-100/80 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/80 dark:text-indigo-300"
                    >
                        <mat-icon class="!h-5 !w-5 !text-[20px]">local_offer</mat-icon>
                    </div>
                    <div class="min-w-0 space-y-2">
                        <p
                            class="inline-flex rounded-full border border-indigo-200/90 bg-white/85 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-indigo-800 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-200"
                        >
                            {{ 'addCredits.promo.bringBack.badge' | transloco }}
                        </p>
                        <h2
                            class="text-lg font-semibold leading-snug text-zinc-900 dark:text-white"
                        >
                            {{
                                'addCredits.promo.bringBack.title'
                                    | transloco: { multiplier: bringBackOffer()?.multiplier || 2 }
                            }}
                        </h2>
                        <p
                            class="max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300"
                        >
                            @if (bringBackOffer()?.tier === 'triple') {
                                {{
                                    'addCredits.promo.bringBack.bodyTriple'
                                        | transloco
                                            : { multiplier: bringBackOffer()?.multiplier || 3 }
                                }}
                            } @else {
                                {{
                                    'addCredits.promo.bringBack.body'
                                        | transloco
                                            : {
                                                  multiplier: bringBackOffer()?.multiplier || 2,
                                                  exampleReceived: bringBackExampleReceived(),
                                              }
                                }}
                            }
                        </p>
                        <p class="text-xs font-semibold tabular-nums text-indigo-800 dark:text-indigo-200 sm:text-sm">
                            {{
                                'addCredits.promo.bringBack.deadline'
                                    | transloco
                                        : {
                                              expiresAt:
                                                  (bringBackOffer()?.expiresAt | date: 'medium') ||
                                                  '',
                                          }
                            }}
                        </p>
                    </div>
                </div>
                <div class="flex shrink-0 flex-col gap-2 sm:pt-1">
                    <a
                        routerLink="/add-credits"
                        class="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">payments</mat-icon>
                        <span>{{ 'addCredits.promo.bringBack.ctaRecharge' | transloco }}</span>
                    </a>
                    <a
                        routerLink="/subscription-plans"
                        class="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-zinc-200/90 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px]">credit_card</mat-icon>
                        <span>{{ 'addCredits.promo.bringBack.ctaSubscribe' | transloco }}</span>
                    </a>
                </div>
            </div>
        </section>
    }

    @if (isAuthenticated() && showWeekOneUsd50PromoBanner()) {
        <section class="home-promo-card mb-8" aria-labelledby="week-one-promo-heading">
            <div class="home-promo-card__body">
                <div class="home-promo-card__copy">
                    <p class="home-promo-card__badge">
                        {{ 'addCredits.promo.weekOneUsd50.badge' | transloco }}
                    </p>
                    <h2 id="week-one-promo-heading" class="home-promo-card__title">
                        {{ 'addCredits.promo.weekOneUsd50.title' | transloco }}
                    </h2>
                    <p class="home-promo-card__text">
                        {{ 'addCredits.promo.weekOneUsd50.body' | transloco }}
                    </p>
                    <p class="home-promo-card__note">
                        {{ 'addCredits.promo.weekOneUsd50.accountCreatedNotice' | transloco }}
                    </p>
                    <p class="home-promo-card__deadline">
                        {{
                            'addCredits.promo.weekOneUsd50.deadline'
                                | transloco
                                    : {
                                          expiresAt:
                                              (weekOneUsd50Promotion()?.expiresAt
                                                  | date: 'medium') || '',
                                      }
                        }}
                    </p>
                    <a mat-flat-button routerLink="/add-credits" class="home-promo-card__cta">
                        {{ 'addCredits.purchaseCredits' | transloco }}
                    </a>
                </div>

                <div class="home-promo-card__art" aria-hidden="true">
                    <svg class="home-promo-card__svg" viewBox="0 0 220 160" fill="none">
                        <rect
                            class="home-promo-card__slab"
                            x="36"
                            y="58"
                            width="148"
                            height="78"
                            rx="10"
                            transform="rotate(-8 110 97)"
                        />
                        <rect
                            class="home-promo-card__slab-face"
                            x="44"
                            y="50"
                            width="132"
                            height="70"
                            rx="8"
                            transform="rotate(-8 110 85)"
                        />
                        <circle class="home-promo-card__badge-circle" cx="148" cy="48" r="22" />
                        <text
                            class="home-promo-card__badge-text"
                            x="148"
                            y="53"
                            text-anchor="middle"
                        >
                            2x
                        </text>
                    </svg>
                </div>
            </div>
        </section>
    }

    @if (isAuthenticated()) {
        <app-home-get-started></app-home-get-started>
    }

    <!--
        Dashboard shell: charts on the left, sticky gamified quest rail on the right.
        The rail is first in the DOM so it stacks above the charts on narrow screens.
    -->
    <div
        class="dashboard-shell"
        [class.dashboard-shell--no-rail]="!isAuthenticated() || !onboarding()"
    >
        @if (isAuthenticated() && onboarding()) {
            <aside class="dashboard-rail">
                <app-onboarding-quests
                    [onboarding]="onboarding()"
                    [verifyingTaskId]="verifyingTaskId()"
                    [verificationError]="verificationError()"
                    [taskLink]="getTaskLink"
                    (openExplanation)="openTaskExplanation($event.taskId, $event.status)"
                    (startKyc)="startKycVerification()"
                ></app-onboarding-quests>
            </aside>
        }

        <div class="dashboard-main">
            <!-- Statistics Section -->
            <section class="mb-8">
                <h2 class="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white mb-4">
                    {{ 'home.stats.title' | transloco }}
                </h2>

                @if (isAuthenticated()) {
                    @if (loading()) {
                        <div class="flex items-center gap-2 py-8">
                            <mat-spinner diameter="24"></mat-spinner>
                            <span class="text-zinc-500 dark:text-zinc-400 text-sm">{{
                                'home.stats.loading' | transloco
                            }}</span>
                        </div>
                    } @else {
                        @let totals = getTotals();
                        <div class="stat-strip">
                            <div class="stat-strip-item">
                                <div class="stat-value tabular-nums">{{ totals.total }}</div>
                                <div class="stat-label">
                                    {{ 'home.stats.totalValidations' | transloco }}
                                </div>
                            </div>
                            <div class="stat-strip-item">
                                <div class="stat-value tabular-nums">{{ totals.ok }}</div>
                                <div class="stat-label">
                                    {{ 'home.stats.successful' | transloco }}
                                </div>
                            </div>
                            <div class="stat-strip-item">
                                <div class="stat-value tabular-nums">{{ totals.failed }}</div>
                                <div class="stat-label">{{ 'home.stats.failed' | transloco }}</div>
                            </div>
                            <div class="stat-strip-item">
                                <div class="stat-value tabular-nums">{{ totals.credits | number: '1.0-3' }}</div>
                                <div class="stat-label">
                                    {{ 'home.stats.creditsUsed' | transloco }}
                                </div>
                            </div>
                        </div>
                    }

                    @defer (on viewport) {
                        <app-usage-globe [services]="globeServices()"></app-usage-globe>
                    } @placeholder {
                        <div class="usage-globe-placeholder"></div>
                    }
                } @else {
                    <div class="sign-in-card p-6 text-center">
                        <p class="text-zinc-600 dark:text-zinc-400 text-sm mb-4">
                            {{ 'home.stats.signInPrompt' | transloco }}
                        </p>
                        <button
                            type="button"
                            (click)="openAuthModal()"
                            class="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-zinc-900 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                        >
                            {{ 'home.stats.signIn' | transloco }}
                        </button>
                    </div>
                }
            </section>

            <!-- Dashboard Charts Section (only when authenticated and data has loaded) -->
            @if (isAuthenticated() && !loading() && dashboardData(); as dashboard) {
                <section class="dashboard-charts mb-8">
                    <!-- Row 1: Expense Sparklines (weekly / monthly / yearly) -->
                    <div class="charts-grid charts-grid-3">
                        <div class="chart-card chart-card-sparkline">
                            <div class="chart-card-label">
                                {{ 'home.stats.weeklyExpenses' | transloco }}
                            </div>
                            <div class="chart-card-value">
                                {{ formatCredits(dashboard.weeklyExpenses?.amount) }}
                                <span class="chart-card-unit">{{
                                    'home.stats.creditsUnit' | transloco
                                }}</span>
                            </div>
                            <div class="chart-card-spark">
                                @if (chartWeeklyExpenses) {
                                    <apx-chart
                                        class="w-full h-full block"
                                        [chart]="chartWeeklyExpenses.chart!"
                                        [colors]="chartWeeklyExpenses.colors!"
                                        [series]="chartWeeklyExpenses.series!"
                                        [stroke]="chartWeeklyExpenses.stroke!"
                                        [tooltip]="chartWeeklyExpenses.tooltip!"
                                        [xaxis]="chartWeeklyExpenses.xaxis!"
                                        [yaxis]="chartWeeklyExpenses.yaxis!"
                                    ></apx-chart>
                                }
                            </div>
                        </div>

                        <div class="chart-card chart-card-sparkline">
                            <div class="chart-card-label">
                                {{ 'home.stats.monthlyExpenses' | transloco }}
                            </div>
                            <div class="chart-card-value">
                                {{ formatCredits(dashboard.monthlyExpenses?.amount) }}
                                <span class="chart-card-unit">{{
                                    'home.stats.creditsUnit' | transloco
                                }}</span>
                            </div>
                            <div class="chart-card-spark">
                                @if (chartMonthlyExpenses) {
                                    <apx-chart
                                        class="w-full h-full block"
                                        [chart]="chartMonthlyExpenses.chart!"
                                        [colors]="chartMonthlyExpenses.colors!"
                                        [series]="chartMonthlyExpenses.series!"
                                        [stroke]="chartMonthlyExpenses.stroke!"
                                        [tooltip]="chartMonthlyExpenses.tooltip!"
                                        [xaxis]="chartMonthlyExpenses.xaxis!"
                                        [yaxis]="chartMonthlyExpenses.yaxis!"
                                    ></apx-chart>
                                }
                            </div>
                        </div>

                        <div class="chart-card chart-card-sparkline">
                            <div class="chart-card-label">
                                {{ 'home.stats.yearlyExpenses' | transloco }}
                            </div>
                            <div class="chart-card-value">
                                {{ formatCredits(dashboard.yearlyExpenses?.amount) }}
                                <span class="chart-card-unit">{{
                                    'home.stats.creditsUnit' | transloco
                                }}</span>
                            </div>
                            <div class="chart-card-spark">
                                @if (chartYearlyExpenses) {
                                    <apx-chart
                                        class="w-full h-full block"
                                        [chart]="chartYearlyExpenses.chart!"
                                        [colors]="chartYearlyExpenses.colors!"
                                        [series]="chartYearlyExpenses.series!"
                                        [stroke]="chartYearlyExpenses.stroke!"
                                        [tooltip]="chartYearlyExpenses.tooltip!"
                                        [xaxis]="chartYearlyExpenses.xaxis!"
                                        [yaxis]="chartYearlyExpenses.yaxis!"
                                    ></apx-chart>
                                }
                            </div>
                        </div>
                    </div>
                </section>
            }
        </div>
        <!-- /dashboard-main -->

        <!--
            Nothing sits beside the rail past its last row, so the tall charts,
            shortcuts and tutorial span both columns instead of staying narrow.
        -->
        <div class="dashboard-wide">
            @if (isAuthenticated() && !loading() && dashboardData(); as dashboard) {
                <section class="dashboard-charts mb-8">
                    <!-- Row 2: Last 30 days requests (KPIs + area chart) -->
                    @if (dashboard.lastMonthRequests; as last30) {
                        <div class="chart-card">
                            <div class="chart-card-header">
                                <h3 class="chart-card-title">
                                    {{ 'home.stats.last30Days' | transloco }}
                                </h3>
                                <span class="chart-card-pill"
                                    >30 {{ 'home.stats.days' | transloco }}</span
                                >
                            </div>

                            @let okSum = sumSeries(last30.series?.[0]?.data);
                            @let notFoundSum = sumSeries(last30.series?.[1]?.data);
                            @let totalReq = last30.amount || okSum + notFoundSum;
                            <div class="kpi-row">
                                <div class="kpi-item">
                                    <div class="kpi-label">
                                        {{ 'home.stats.requestsTotal' | transloco }}
                                    </div>
                                    <div class="kpi-value">
                                        <span>{{ totalReq }}</span>
                                        <span class="kpi-pct kpi-pct-positive">100%</span>
                                    </div>
                                </div>
                                <div class="kpi-item">
                                    <div class="kpi-label">
                                        <span class="kpi-dot kpi-dot--success" aria-hidden="true"></span>
                                        {{ 'home.stats.requestsSuccess' | transloco }}
                                    </div>
                                    <div class="kpi-value">
                                        <span>{{ okSum }}</span>
                                        <span class="kpi-pct kpi-pct-positive"
                                            >{{ percentOf(okSum, totalReq) }}%</span
                                        >
                                    </div>
                                </div>
                                <div class="kpi-item">
                                    <div class="kpi-label">
                                        <span class="kpi-dot kpi-dot--danger" aria-hidden="true"></span>
                                        {{ 'home.stats.requestsNotFound' | transloco }}
                                    </div>
                                    <div class="kpi-value">
                                        <span>{{ notFoundSum }}</span>
                                        <span class="kpi-pct kpi-pct-negative"
                                            >{{ percentOf(notFoundSum, totalReq) }}%</span
                                        >
                                    </div>
                                </div>
                            </div>

                            <div class="chart-card-tall">
                                @if (chartLastMonth) {
                                    <apx-chart
                                        class="w-full h-full block"
                                        [chart]="chartLastMonth.chart!"
                                        [colors]="chartLastMonth.colors!"
                                        [dataLabels]="chartLastMonth.dataLabels!"
                                        [fill]="chartLastMonth.fill!"
                                        [grid]="chartLastMonth.grid!"
                                        [legend]="chartLastMonth.legend!"
                                        [series]="chartLastMonth.series!"
                                        [stroke]="chartLastMonth.stroke!"
                                        [tooltip]="chartLastMonth.tooltip!"
                                        [xaxis]="chartLastMonth.xaxis!"
                                        [yaxis]="chartLastMonth.yaxis!"
                                    ></apx-chart>
                                }
                            </div>
                        </div>
                    }

                    <!-- Row 3: Top endpoints podium + Weekly usage bars -->
                    <div class="charts-grid charts-grid-2 mt-6">
                        <div class="chart-card">
                            <div class="chart-card-header">
                                <h3 class="chart-card-title">
                                    {{ 'home.stats.topEndpoints' | transloco }}
                                </h3>
                            </div>

                            @if (podium().length > 0) {
                                @let maxCount = podium()[0]?.count || 1;
                                <div class="performers-list">
                                    @for (top of podium(); track top.code; let i = $index) {
                                        <div
                                            class="performer-row"
                                            [class.performer-row-top]="i === 0"
                                        >
                                            <div class="performer-rank">{{ i + 1 }}</div>
                                            <div class="performer-info">
                                                <div class="performer-name">
                                                    {{ top.displayName }}
                                                </div>
                                                <div class="performer-bar-track">
                                                    <div
                                                        class="performer-bar-fill"
                                                        [style.width.%]="
                                                            (top.count / maxCount) * 100
                                                        "
                                                    ></div>
                                                </div>
                                            </div>
                                            <div class="performer-stats">
                                                <span class="performer-count">{{ top.count }}</span>
                                                @if (top.failed > 0) {
                                                    <span class="api-failed-badge">
                                                        {{ top.failed }}
                                                        {{ 'home.stats.failed' | transloco }}
                                                    </span>
                                                }
                                            </div>
                                        </div>
                                    }
                                </div>
                            } @else {
                                <div class="chart-empty-state">
                                    <div class="chart-empty-state__icon" aria-hidden="true">
                                        <mat-icon>bar_chart</mat-icon>
                                    </div>
                                    <div class="chart-empty-state__title">
                                        {{ 'home.stats.topEndpointsEmptyTitle' | transloco }}
                                    </div>
                                    <p class="chart-empty-state__body">
                                        {{ 'home.stats.topEndpointsEmptyBody' | transloco }}
                                    </p>
                                    <a routerLink="/postman" class="chart-empty-state__cta">
                                        {{ 'home.stats.openPostman' | transloco }}
                                    </a>
                                </div>
                            }
                        </div>

                        <div class="chart-card">
                            <div class="chart-card-header">
                                <h3 class="chart-card-title">
                                    {{ 'home.stats.weeklyUsage' | transloco }}
                                </h3>
                                <span class="chart-card-pill"
                                    >7 {{ 'home.stats.days' | transloco }}</span
                                >
                            </div>
                            @if (hasWeeklyUsageData() && chartUsageLine) {
                                <div class="chart-card-tall chart-card-tall--compact">
                                    <apx-chart
                                        class="w-full h-full block"
                                        [chart]="chartUsageLine.chart!"
                                        [colors]="chartUsageLine.colors!"
                                        [dataLabels]="chartUsageLine.dataLabels!"
                                        [fill]="chartUsageLine.fill!"
                                        [grid]="chartUsageLine.grid!"
                                        [labels]="chartUsageLine.labels!"
                                        [legend]="chartUsageLine.legend!"
                                        [plotOptions]="chartUsageLine.plotOptions!"
                                        [series]="chartUsageLine.series!"
                                        [states]="chartUsageLine.states!"
                                        [stroke]="chartUsageLine.stroke!"
                                        [tooltip]="chartUsageLine.tooltip!"
                                        [xaxis]="chartUsageLine.xaxis!"
                                        [yaxis]="chartUsageLine.yaxis!"
                                    ></apx-chart>
                                </div>
                            } @else {
                                <div class="chart-empty-state">
                                    <div class="chart-empty-state__icon" aria-hidden="true">
                                        <mat-icon>calendar_today</mat-icon>
                                    </div>
                                    <div class="chart-empty-state__title">
                                        {{ 'home.stats.weeklyUsageEmptyTitle' | transloco }}
                                    </div>
                                    <p class="chart-empty-state__body">
                                        {{ 'home.stats.weeklyUsageEmptyBody' | transloco }}
                                    </p>
                                </div>
                            }
                        </div>
                    </div>

                    <!-- Row 4: Service distribution (Donut + Translated Ranking Bars) -->
                    @if (dashboard.distribution) {
                        <div class="chart-card mt-6">
                            <div class="chart-card-header">
                                <h3 class="chart-card-title">
                                    {{ 'home.stats.serviceDistribution' | transloco }}
                                </h3>
                                <span class="chart-card-pill"
                                    >30 {{ 'home.stats.days' | transloco }}</span
                                >
                            </div>

                            @if (hasDistributionTraffic() && chartDistribution) {
                                @let items = distributionItems();
                                @let topItem = items[0];
                                <div class="distribution-split">
                                    <div class="distribution-donut">
                                        <apx-chart
                                            class="w-full h-full block"
                                            [chart]="chartDistribution.chart!"
                                            [colors]="chartDistribution.colors!"
                                            [dataLabels]="chartDistribution.dataLabels!"
                                            [labels]="chartDistribution.labels!"
                                            [legend]="chartDistribution.legend!"
                                            [plotOptions]="chartDistribution.plotOptions!"
                                            [series]="chartDistribution.series!"
                                            [stroke]="chartDistribution.stroke!"
                                            [tooltip]="chartDistribution.tooltip!"
                                        ></apx-chart>
                                        @if (topItem) {
                                            <div class="distribution-donut__center" aria-hidden="true">
                                                <div class="distribution-donut__pct">
                                                    {{ topItem.percentage | number: '1.0-1' }}%
                                                </div>
                                                <div class="distribution-donut__name">
                                                    {{ topItem.label }}
                                                </div>
                                            </div>
                                        }
                                    </div>

                                    <ul class="distribution-list">
                                        @for (item of items; track item.key) {
                                            <li class="distribution-row">
                                                <div class="distribution-row__head">
                                                    <span class="distribution-row__label">
                                                        <span
                                                            class="distribution-row__dot"
                                                            [style.background]="item.color"
                                                            aria-hidden="true"
                                                        ></span>
                                                        <span>{{ item.label }}</span>
                                                    </span>
                                                    <span class="distribution-row__value">
                                                        <span class="distribution-row__count"
                                                            >{{ item.count }}
                                                            {{ 'home.stats.requestsShort' | transloco }}</span
                                                        >
                                                        <strong>{{ item.percentage | number: '1.0-2' }}%</strong>
                                                    </span>
                                                </div>
                                                <progress
                                                    class="distribution-progress"
                                                    max="100"
                                                    [value]="item.percentage"
                                                    [attr.aria-label]="item.label + ': ' + item.percentage + '%'"
                                                    [style.--progress-bar-fill]="item.color"
                                                ></progress>
                                            </li>
                                        }
                                    </ul>
                                </div>
                            } @else {
                                <div class="chart-empty-state">
                                    <div class="chart-empty-state__icon" aria-hidden="true">
                                        <mat-icon>donut_large</mat-icon>
                                    </div>
                                    <div class="chart-empty-state__title">
                                        {{ 'home.stats.noData' | transloco }}
                                    </div>
                                </div>
                            }
                        </div>
                    }
                </section>
            }

            <!-- Quick Access Workspace Grid (Featured 4 + 3 Categorized Panels) -->
            <section class="shortcuts-section">
                <h2 class="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white mb-4">
                    {{ 'home.shortcuts.title' | transloco }}
                </h2>

                <!-- Featured 4 Primary Workspaces -->
                <div class="shortcuts-featured-grid">
                    @for (item of featuredShortcuts; track item.id) {
                        <a [routerLink]="item.link!" class="shortcut-featured-card">
                            <div class="shortcut-featured-card__top">
                                <div
                                    class="shortcut-icon"
                                    [attr.data-accent]="item.accent"
                                    aria-hidden="true"
                                >
                                    <mat-icon>{{ item.icon }}</mat-icon>
                                </div>
                                <mat-icon class="shortcut-featured-card__arrow" aria-hidden="true"
                                    >north_east</mat-icon
                                >
                            </div>
                            <div>
                                <div class="shortcut-title">
                                    {{ item.titleKey | transloco }}
                                </div>
                                <div class="shortcut-subtitle">
                                    {{ item.subtitleKey | transloco }}
                                </div>
                            </div>
                        </a>
                    }
                </div>

                <!-- 3 Symmetric Category Panels -->
                <div class="shortcuts-groups-grid">
                    @for (group of shortcutGroups; track group.titleKey) {
                        <div class="shortcuts-group-panel">
                            <h3 class="shortcuts-group-title">
                                {{ group.titleKey | transloco }}
                            </h3>
                            <div class="shortcuts-group-list">
                                @for (item of group.items; track item.id) {
                                    @if (isShortcutLink(item)) {
                                        <a [routerLink]="item.link!" class="shortcut-compact-row">
                                            <div
                                                class="shortcut-icon shortcut-icon--sm"
                                                [attr.data-accent]="item.accent"
                                                aria-hidden="true"
                                            >
                                                <mat-icon>{{ item.icon }}</mat-icon>
                                            </div>
                                            <div class="shortcut-compact-row__text">
                                                <div class="shortcut-compact-row__title">
                                                    {{ item.titleKey | transloco }}
                                                </div>
                                                <div class="shortcut-compact-row__sub">
                                                    {{ item.subtitleKey | transloco }}
                                                </div>
                                            </div>
                                            <mat-icon
                                                class="shortcut-compact-row__chev"
                                                aria-hidden="true"
                                                >chevron_right</mat-icon
                                            >
                                        </a>
                                    } @else {
                                        <button
                                            type="button"
                                            class="shortcut-compact-row"
                                            (click)="onShortcutActivate(item)"
                                        >
                                            <div
                                                class="shortcut-icon shortcut-icon--sm"
                                                [attr.data-accent]="item.accent"
                                                aria-hidden="true"
                                            >
                                                <mat-icon>{{ item.icon }}</mat-icon>
                                            </div>
                                            <div class="shortcut-compact-row__text">
                                                <div class="shortcut-compact-row__title">
                                                    {{ item.titleKey | transloco }}
                                                </div>
                                                <div class="shortcut-compact-row__sub">
                                                    {{ item.subtitleKey | transloco }}
                                                </div>
                                            </div>
                                            <mat-icon
                                                class="shortcut-compact-row__chev"
                                                aria-hidden="true"
                                                >chevron_right</mat-icon
                                            >
                                        </button>
                                    }
                                }
                            </div>
                        </div>
                    }
                </div>
            </section>
        </div>
        <!-- /dashboard-wide -->
    </div>
    <!-- /dashboard-shell -->
</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/modules/home/home.component.scss */\n:host {\n  display: block;\n  min-height: 100%;\n  position: relative;\n  background: #fafafa;\n}\n:host-context(.dark) {\n  background: #09090b;\n}\n.home-holiday-glow {\n  position: absolute;\n  inset: 0 0 auto 0;\n  height: 460px;\n  pointer-events: none;\n  z-index: 0;\n  background:\n    radial-gradient(\n      1100px 420px at 8% -10%,\n      rgba(56, 189, 248, 0.09),\n      transparent 58%),\n    radial-gradient(\n      900px 380px at 94% 6%,\n      rgba(38, 66, 255, 0.05),\n      transparent 54%),\n    radial-gradient(\n      640px 280px at 50% 0%,\n      rgba(161, 161, 170, 0.06),\n      transparent 60%);\n}\n:host-context(.dark) .home-holiday-glow {\n  background:\n    radial-gradient(\n      1100px 420px at 8% -10%,\n      rgba(56, 189, 248, 0.12),\n      transparent 58%),\n    radial-gradient(\n      900px 380px at 94% 6%,\n      rgba(38, 66, 255, 0.09),\n      transparent 54%),\n    radial-gradient(\n      640px 280px at 50% 0%,\n      rgba(228, 228, 231, 0.05),\n      transparent 60%);\n}\n.home-holiday-hairline {\n  position: relative;\n  z-index: 2;\n  height: 2px;\n  width: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      rgba(38, 66, 255, 0.25) 0%,\n      rgba(56, 189, 248, 0.62) 50%,\n      rgba(38, 66, 255, 0.22) 100%);\n}\n:host-context(.dark) .home-holiday-hairline {\n  background:\n    linear-gradient(\n      90deg,\n      rgba(59, 130, 246, 0.28) 0%,\n      rgba(186, 230, 253, 0.65) 50%,\n      rgba(56, 189, 248, 0.35) 100%);\n}\n.home-holiday-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.375rem;\n  padding: 0.25rem 0.625rem;\n  border-radius: 9999px;\n  font-size: 0.6875rem;\n  font-weight: 500;\n  background: rgba(56, 189, 248, 0.12);\n  border: 1px solid rgba(14, 165, 233, 0.28);\n  color: #0369a1;\n}\n:host-context(.dark) .home-holiday-chip {\n  background: rgba(56, 189, 248, 0.12);\n  border-color: rgba(125, 211, 252, 0.28);\n  color: #bae6fd;\n}\n.home-snow-toggle {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4375rem;\n  padding: 0.375rem 0.6875rem;\n  border-radius: 0.625rem;\n  font-size: 0.75rem;\n  font-weight: 500;\n  background: #ffffff;\n  border: 1px solid rgba(228, 228, 231, 0.9);\n  color: #18181b;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n  transition: opacity 140ms ease, border-color 140ms ease;\n}\n.home-snow-toggle:hover {\n  border-color: #d4d4d8;\n}\n.home-snow-toggle:focus-visible {\n  outline: 2px solid #2642ff;\n  outline-offset: 2px;\n}\n:host-context(.dark) .home-snow-toggle {\n  background: rgba(24, 24, 27, 0.9);\n  border-color: #27272a;\n  color: #fafafa;\n}\n:host-context(.dark) .home-snow-toggle:hover {\n  border-color: #3f3f46;\n}\n.home-snow-toggle__pill {\n  font-size: 0.625rem;\n  font-weight: 700;\n  padding: 0.0625rem 0.375rem;\n  border-radius: 0.25rem;\n  background: rgba(56, 189, 248, 0.16);\n  color: #0284c7;\n}\n:host-context(.dark) .home-snow-toggle__pill {\n  color: #38bdf8;\n}\n.home-container {\n  position: relative;\n  z-index: 1;\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 2rem 1.5rem;\n}\n.home-container--signed-in {\n  display: flex;\n  flex-direction: column;\n}\n.home-container--signed-in > .home-welcome {\n  order: 0;\n}\n.home-container--signed-in > app-home-notification-banners {\n  order: 1;\n}\n.home-container--signed-in > .dashboard-shell {\n  order: 2;\n}\n.home-container--signed-in > :not(.home-welcome):not(app-home-notification-banners):not(.dashboard-shell) {\n  order: 3;\n}\n.dashboard-shell {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n  align-items: start;\n  gap: 1.5rem;\n}\n@media (min-width: 1024px) {\n  .dashboard-shell {\n    grid-template-columns: minmax(0, 1fr) 340px;\n  }\n}\n@media (min-width: 1024px) {\n  .dashboard-shell--no-rail {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n.dashboard-main {\n  min-width: 0;\n}\n@media (min-width: 1024px) {\n  .dashboard-main {\n    grid-area: 1/1;\n  }\n}\n.dashboard-wide {\n  min-width: 0;\n  grid-column: 1/-1;\n}\n.dashboard-rail {\n  min-width: 0;\n  margin-bottom: 0.5rem;\n}\n@media (min-width: 1024px) {\n  .dashboard-rail {\n    grid-area: 1/2;\n    position: sticky;\n    top: 1.5rem;\n    max-height: calc(100vh - 3rem);\n    overflow-y: auto;\n    overscroll-behavior: contain;\n    scrollbar-width: thin;\n    margin-bottom: 0;\n  }\n}\n.home-promo-card {\n  border-radius: 16px;\n  border: 1px solid rgba(199, 210, 254, 0.9);\n  background:\n    linear-gradient(\n      90deg,\n      rgba(238, 242, 255, 0.9) 0%,\n      rgba(239, 246, 255, 0.75) 52%,\n      #ffffff 100%);\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n  padding: 1.5rem 1.5rem 1.75rem;\n}\n:host-context(.dark) .home-promo-card {\n  background:\n    linear-gradient(\n      90deg,\n      rgba(30, 27, 75, 0.5) 0%,\n      rgba(15, 23, 42, 0.92) 55%,\n      rgba(24, 24, 27, 0.95) 100%);\n  border-color: rgba(49, 46, 129, 0.6);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.home-promo-card__body {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  align-items: flex-start;\n}\n@media (min-width: 768px) {\n  .home-promo-card__body {\n    flex-direction: row;\n    align-items: center;\n    justify-content: space-between;\n  }\n}\n.home-promo-card__copy {\n  min-width: 0;\n  flex: 1 1 0;\n}\n.home-promo-card__badge {\n  display: inline-flex;\n  margin: 0 0 0.75rem;\n  padding: 0.25rem 0.7rem;\n  border-radius: 999px;\n  border: 1px solid rgba(199, 210, 254, 0.9);\n  background: rgba(255, 255, 255, 0.85);\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n  color: #3730a3;\n}\n:host-context(.dark) .home-promo-card__badge {\n  background: rgba(30, 27, 75, 0.7);\n  border-color: rgba(55, 48, 163, 0.7);\n  color: #c7d2fe;\n}\n.home-promo-card__title {\n  margin: 0 0 0.65rem;\n  font-size: 1.375rem;\n  font-weight: 600;\n  letter-spacing: -0.02em;\n  line-height: 1.25;\n  color: #18181b;\n}\n:host-context(.dark) .home-promo-card__title {\n  color: #ffffff;\n}\n.home-promo-card__text,\n.home-promo-card__note {\n  margin: 0 0 0.65rem;\n  max-width: 40rem;\n  font-size: 0.875rem;\n  line-height: 1.6;\n  color: #52525b;\n}\n:host-context(.dark) .home-promo-card__text,\n:host-context(.dark) .home-promo-card__note {\n  color: #d4d4d8;\n}\n.home-promo-card__note {\n  font-size: 0.75rem;\n  color: #71717a;\n}\n:host-context(.dark) .home-promo-card__note {\n  color: #a1a1aa;\n}\n.home-promo-card__deadline {\n  margin: 0 0 1.25rem;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  color: #3730a3;\n}\n:host-context(.dark) .home-promo-card__deadline {\n  color: #c7d2fe;\n}\n.home-promo-card__cta {\n  border-radius: 0.75rem !important;\n  background: #18181b !important;\n  color: #ffffff !important;\n  font-weight: 600 !important;\n  height: 2.5rem !important;\n  padding: 0 1.25rem !important;\n}\n.home-promo-card__cta:hover {\n  background: #27272a !important;\n}\n:host-context(.dark) .home-promo-card__cta {\n  background: #f4f4f5 !important;\n  color: #18181b !important;\n}\n:host-context(.dark) .home-promo-card__cta:hover {\n  background: #ffffff !important;\n}\n.home-promo-card__art {\n  display: none;\n  flex: 0 0 220px;\n  width: 220px;\n}\n@media (min-width: 768px) {\n  .home-promo-card__art {\n    display: block;\n  }\n}\n.home-promo-card__svg {\n  display: block;\n  width: 100%;\n  height: auto;\n}\n.home-promo-card__slab {\n  fill: rgba(79, 70, 229, 0.14);\n}\n.home-promo-card__slab-face {\n  fill: #ffffff;\n  stroke: rgba(212, 212, 216, 0.9);\n}\n.home-promo-card__badge-circle {\n  fill: #2642ff;\n}\n.home-promo-card__badge-text {\n  fill: #ffffff;\n  font-size: 14px;\n  font-weight: 800;\n}\n:host-context(.dark) .home-promo-card__slab {\n  fill: rgba(96, 165, 250, 0.18);\n}\n:host-context(.dark) .home-promo-card__slab-face {\n  fill: #18181b;\n  stroke: #3f3f46;\n}\n:host-context(.dark) .home-promo-card__badge-circle {\n  fill: #60a5fa;\n}\n:host-context(.dark) .home-promo-card__badge-text {\n  fill: #09090b;\n}\n.company-verification-card {\n  border-radius: 16px;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n  padding: 1.5rem 1.5rem 1.75rem;\n}\n:host-context(.dark) .company-verification-card {\n  background: rgba(24, 24, 27, 0.9);\n  border-color: #27272a;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.company-verification-stepper {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 0 0 1.75rem;\n  padding: 0;\n  list-style: none;\n}\n.company-verification-step__meta {\n  display: flex;\n  align-items: center;\n  gap: 0.45rem;\n  min-width: 0;\n}\n.company-verification-step {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n  min-width: 0;\n  color: #71717a;\n}\n:host-context(.dark) .company-verification-step {\n  color: #a1a1aa;\n}\n.company-verification-step::after {\n  content: "";\n  display: block;\n  height: 3px;\n  border-radius: 999px;\n  background: #e4e4e7;\n}\n:host-context(.dark) .company-verification-step::after {\n  background: #27272a;\n}\n.company-verification-step--active {\n  color: #18181b;\n}\n:host-context(.dark) .company-verification-step--active {\n  color: #fafafa;\n}\n.company-verification-step--active::after {\n  background: #18181b;\n}\n:host-context(.dark) .company-verification-step--active::after {\n  background: #f4f4f5;\n}\n.company-verification-step--complete {\n  color: #047857;\n}\n:host-context(.dark) .company-verification-step--complete {\n  color: #6ee7b7;\n}\n.company-verification-step--complete::after {\n  background: #059669;\n}\n:host-context(.dark) .company-verification-step--complete::after {\n  background: #34d399;\n}\n.company-verification-step__index {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 1.25rem;\n  height: 1.25rem;\n  border-radius: 999px;\n  font-size: 0.7rem;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n  background: #f4f4f5;\n  color: #52525b;\n}\n:host-context(.dark) .company-verification-step__index {\n  background: #27272a;\n  color: #a1a1aa;\n}\n.company-verification-step--active .company-verification-step__index {\n  background: #18181b;\n  color: #ffffff;\n}\n:host-context(.dark) .company-verification-step--active .company-verification-step__index {\n  background: #f4f4f5;\n  color: #18181b;\n}\n.company-verification-step--complete .company-verification-step__index {\n  background: #059669;\n  color: #ffffff;\n}\n:host-context(.dark) .company-verification-step--complete .company-verification-step__index {\n  background: #10b981;\n  color: #09090b;\n}\n.company-verification-step__label {\n  font-size: 0.75rem;\n  font-weight: 600;\n  line-height: 1.3;\n}\n.company-verification-body {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  align-items: flex-start;\n}\n@media (min-width: 768px) {\n  .company-verification-body {\n    flex-direction: row;\n    align-items: center;\n    justify-content: space-between;\n  }\n}\n.company-verification-copy {\n  min-width: 0;\n  flex: 1 1 0;\n}\n.company-verification-title {\n  margin: 0 0 0.65rem;\n  font-size: 1.375rem;\n  font-weight: 600;\n  letter-spacing: -0.02em;\n  line-height: 1.25;\n  color: #18181b;\n}\n:host-context(.dark) .company-verification-title {\n  color: #ffffff;\n}\n.company-verification-text {\n  margin: 0 0 1.25rem;\n  max-width: 40rem;\n  font-size: 0.875rem;\n  line-height: 1.6;\n  color: #52525b;\n}\n:host-context(.dark) .company-verification-text {\n  color: #a1a1aa;\n}\n.company-verification-cta {\n  border-radius: 0.75rem !important;\n  background: #18181b !important;\n  color: #ffffff !important;\n  font-weight: 600 !important;\n  height: 2.5rem !important;\n  padding: 0 1.25rem !important;\n}\n.company-verification-cta:hover:not(:disabled) {\n  background: #27272a !important;\n}\n.company-verification-cta:disabled {\n  opacity: 0.55;\n}\n:host-context(.dark) .company-verification-cta {\n  background: #f4f4f5 !important;\n  color: #18181b !important;\n}\n:host-context(.dark) .company-verification-cta:hover:not(:disabled) {\n  background: #ffffff !important;\n}\n.company-verification-art {\n  display: none;\n  flex: 0 0 220px;\n  width: 220px;\n}\n@media (min-width: 768px) {\n  .company-verification-art {\n    display: block;\n  }\n}\n.company-verification-art__svg {\n  display: block;\n  width: 100%;\n  height: auto;\n}\n.company-verification-art__slab {\n  fill: rgba(38, 66, 255, 0.12);\n}\n.company-verification-art__slab-face {\n  fill: #fafafa;\n  stroke: rgba(212, 212, 216, 0.9);\n}\n.company-verification-art__badge {\n  fill: #059669;\n}\n.company-verification-art__check {\n  stroke: #ffffff;\n  fill: none;\n}\n:host-context(.dark) .company-verification-art__slab {\n  fill: rgba(96, 165, 250, 0.16);\n}\n:host-context(.dark) .company-verification-art__slab-face {\n  fill: #27272a;\n  stroke: #3f3f46;\n}\n:host-context(.dark) .company-verification-art__badge {\n  fill: #10b981;\n}\n.stat-strip {\n  container-type: inline-size;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: stretch;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  border-radius: 16px;\n  overflow: hidden;\n  margin-bottom: 1.5rem;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n}\n:host-context(.dark) .stat-strip {\n  background: rgba(24, 24, 27, 0.9);\n  border-color: #27272a;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.stat-strip-item {\n  flex: 1 1 0;\n  padding: 1.35rem 1.25rem;\n  min-width: 0;\n}\n.stat-strip-item:not(:first-child) {\n  border-left: 1px solid rgba(228, 228, 231, 0.85);\n}\n:host-context(.dark) .stat-strip-item:not(:first-child) {\n  border-left-color: #27272a;\n}\n@container (max-width: 820px) {\n  .stat-strip-item {\n    flex: 1 1 50%;\n  }\n  .stat-strip-item:not(:first-child) {\n    border-left: none;\n  }\n  .stat-strip-item:nth-child(2n) {\n    border-left: 1px solid rgba(228, 228, 231, 0.85);\n  }\n  .stat-strip-item:nth-child(n+3) {\n    border-top: 1px solid rgba(228, 228, 231, 0.85);\n  }\n  :host-context(.dark) .stat-strip-item:nth-child(2n) {\n    border-left-color: #27272a;\n  }\n  :host-context(.dark) .stat-strip-item:nth-child(n+3) {\n    border-top-color: #27272a;\n  }\n}\n@container (max-width: 420px) {\n  .stat-strip-item {\n    flex: 1 1 100%;\n  }\n  .stat-strip-item:nth-child(2n) {\n    border-left: none;\n  }\n  .stat-strip-item:nth-child(n+2) {\n    border-top: 1px solid rgba(228, 228, 231, 0.85);\n  }\n  :host-context(.dark) .stat-strip-item:nth-child(n+2) {\n    border-top-color: #27272a;\n  }\n}\n.sign-in-card {\n  border-radius: 16px;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n}\n:host-context(.dark) .sign-in-card {\n  background: rgba(24, 24, 27, 0.9);\n  border-color: #27272a;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.usage-globe-placeholder {\n  min-height: 420px;\n  margin-bottom: 1.5rem;\n}\n.stat-value {\n  font-size: clamp(1.5rem, 5cqi, 2rem);\n  font-weight: 700;\n  line-height: 1.1;\n  letter-spacing: -0.025em;\n  font-variant-numeric: tabular-nums;\n  color: #18181b;\n}\n:host-context(.dark) .stat-value {\n  color: #fafafa;\n}\n.stat-label {\n  font-size: 0.75rem;\n  font-weight: 500;\n  color: #71717a;\n  margin-top: 0.35rem;\n}\n:host-context(.dark) .stat-label {\n  color: #a1a1aa;\n}\n.shortcuts-section {\n  margin-bottom: 2rem;\n}\n.shortcuts-featured-grid {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 0.75rem;\n}\n@media (max-width: 1024px) {\n  .shortcuts-featured-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 540px) {\n  .shortcuts-featured-grid {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n.shortcut-featured-card {\n  display: flex;\n  flex-direction: column;\n  justify-content: flex-start;\n  gap: 0.85rem;\n  padding: 1rem 1.1rem;\n  border-radius: 16px;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  background: #ffffff;\n  text-decoration: none;\n  color: inherit;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n  transition:\n    border-color 150ms ease,\n    box-shadow 150ms ease,\n    transform 150ms ease;\n}\n.shortcut-featured-card:hover {\n  border-color: #a1a1aa;\n  box-shadow: 0 4px 14px rgba(9, 9, 11, 0.06);\n  transform: translateY(-1px);\n}\n.shortcut-featured-card:hover .shortcut-featured-card__arrow {\n  color: #18181b;\n  transform: translate(1px, -1px);\n}\n.shortcut-featured-card:focus-visible {\n  outline: 2px solid #2642ff;\n  outline-offset: 2px;\n}\n:host-context(.dark) .shortcut-featured-card {\n  background: rgba(24, 24, 27, 0.9);\n  border-color: #27272a;\n}\n:host-context(.dark) .shortcut-featured-card:hover {\n  border-color: #52525b;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);\n}\n:host-context(.dark) .shortcut-featured-card:hover .shortcut-featured-card__arrow {\n  color: #fafafa;\n}\n.shortcut-featured-card__top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.shortcut-featured-card__arrow {\n  width: 16px;\n  height: 16px;\n  font-size: 16px;\n  color: #a1a1aa;\n  transition: color 150ms ease, transform 150ms ease;\n}\n:host-context(.dark) .shortcut-featured-card__arrow {\n  color: #71717a;\n}\n.shortcuts-groups-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.875rem;\n  margin-top: 0.875rem;\n}\n@media (max-width: 900px) {\n  .shortcuts-groups-grid {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n.shortcuts-group-panel {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n  padding: 0.9rem;\n  border-radius: 16px;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n}\n:host-context(.dark) .shortcuts-group-panel {\n  background: rgba(24, 24, 27, 0.9);\n  border-color: #27272a;\n}\n.shortcuts-group-title {\n  margin: 0 0 0.25rem 0.35rem;\n  font-size: 0.6875rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: #71717a;\n}\n:host-context(.dark) .shortcuts-group-title {\n  color: #a1a1aa;\n}\n.shortcuts-group-list {\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n}\n.shortcut-compact-row {\n  display: flex;\n  align-items: center;\n  gap: 0.7rem;\n  width: 100%;\n  padding: 0.5rem 0.55rem;\n  border: 0;\n  border-radius: 10px;\n  background: transparent;\n  color: inherit;\n  text-decoration: none;\n  text-align: left;\n  font: inherit;\n  cursor: pointer;\n  transition: background-color 130ms ease;\n}\n.shortcut-compact-row:hover {\n  background: #f4f4f5;\n}\n.shortcut-compact-row:hover .shortcut-compact-row__chev {\n  opacity: 1;\n  transform: translateX(1px);\n  color: #18181b;\n}\n.shortcut-compact-row:focus-visible {\n  outline: 2px solid #2642ff;\n  outline-offset: -1px;\n}\n:host-context(.dark) .shortcut-compact-row:hover {\n  background: rgba(39, 39, 42, 0.75);\n}\n:host-context(.dark) .shortcut-compact-row:hover .shortcut-compact-row__chev {\n  color: #fafafa;\n}\n.shortcut-compact-row__text {\n  min-width: 0;\n  flex: 1;\n}\n.shortcut-compact-row__title {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: #18181b;\n  line-height: 1.25;\n}\n:host-context(.dark) .shortcut-compact-row__title {\n  color: #fafafa;\n}\n.shortcut-compact-row__sub {\n  font-size: 0.75rem;\n  color: #71717a;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n:host-context(.dark) .shortcut-compact-row__sub {\n  color: #a1a1aa;\n}\n.shortcut-compact-row__chev {\n  width: 16px;\n  height: 16px;\n  font-size: 16px;\n  color: #a1a1aa;\n  opacity: 0.65;\n  flex-shrink: 0;\n  transition:\n    opacity 130ms ease,\n    color 130ms ease,\n    transform 130ms ease;\n}\n.shortcut-icon {\n  width: 38px;\n  height: 38px;\n  border-radius: 11px;\n  border: 1px solid rgba(228, 228, 231, 0.9);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  background: #fafafa;\n  color: #3f3f46;\n}\n.shortcut-icon mat-icon {\n  width: 20px;\n  height: 20px;\n  font-size: 20px;\n}\n.shortcut-icon--sm {\n  width: 32px;\n  height: 32px;\n  border-radius: 9px;\n}\n.shortcut-icon--sm mat-icon {\n  width: 17px;\n  height: 17px;\n  font-size: 17px;\n}\n.shortcut-icon[data-accent=blue] {\n  background: rgba(37, 99, 235, 0.08);\n  border-color: rgba(191, 219, 254, 0.85);\n  color: #1d4ed8;\n}\n.shortcut-icon[data-accent=sky] {\n  background: rgba(14, 165, 233, 0.08);\n  border-color: rgba(186, 230, 253, 0.85);\n  color: #0369a1;\n}\n.shortcut-icon[data-accent=emerald] {\n  background: rgba(16, 185, 129, 0.09);\n  border-color: rgba(167, 243, 208, 0.85);\n  color: #047857;\n}\n.shortcut-icon[data-accent=indigo] {\n  background: rgba(79, 70, 229, 0.08);\n  border-color: rgba(199, 210, 254, 0.85);\n  color: #4338ca;\n}\n.shortcut-icon[data-accent=zinc] {\n  background: #f4f4f5;\n  border-color: rgba(228, 228, 231, 0.9);\n  color: #3f3f46;\n}\n.shortcut-icon[data-accent=rose] {\n  background: rgba(244, 63, 94, 0.08);\n  border-color: rgba(254, 205, 211, 0.85);\n  color: #be123c;\n}\n:host-context(.dark) .shortcut-icon {\n  background: #27272a;\n  border-color: #3f3f46;\n  color: #d4d4d8;\n}\n:host-context(.dark) .shortcut-icon[data-accent=blue] {\n  background: rgba(37, 99, 235, 0.16);\n  border-color: rgba(30, 64, 175, 0.55);\n  color: #93c5fd;\n}\n:host-context(.dark) .shortcut-icon[data-accent=sky] {\n  background: rgba(14, 165, 233, 0.16);\n  border-color: rgba(7, 89, 133, 0.55);\n  color: #7dd3fc;\n}\n:host-context(.dark) .shortcut-icon[data-accent=emerald] {\n  background: rgba(16, 185, 129, 0.16);\n  border-color: rgba(6, 95, 70, 0.55);\n  color: #6ee7b7;\n}\n:host-context(.dark) .shortcut-icon[data-accent=indigo] {\n  background: rgba(79, 70, 229, 0.18);\n  border-color: rgba(55, 48, 163, 0.55);\n  color: #a5b4fc;\n}\n:host-context(.dark) .shortcut-icon[data-accent=zinc] {\n  background: #27272a;\n  border-color: #3f3f46;\n  color: #d4d4d8;\n}\n:host-context(.dark) .shortcut-icon[data-accent=rose] {\n  background: rgba(244, 63, 94, 0.16);\n  border-color: rgba(159, 18, 57, 0.55);\n  color: #fda4af;\n}\n.shortcut-title {\n  font-weight: 600;\n  font-size: 0.92rem;\n  margin-bottom: 0.2rem;\n  color: #18181b;\n}\n:host-context(.dark) .shortcut-title {\n  color: #fafafa;\n}\n.shortcut-subtitle {\n  font-size: 0.78rem;\n  color: #71717a;\n  line-height: 1.35;\n}\n:host-context(.dark) .shortcut-subtitle {\n  color: #a1a1aa;\n}\n.tutorial-section {\n  padding: 1.5rem;\n  border-radius: 16px;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n}\n:host-context(.dark) .tutorial-section {\n  background: rgba(24, 24, 27, 0.9);\n  border-color: #27272a;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.top-apis-list {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.top-apis-list li {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 0.875rem 1.25rem;\n  border-radius: 12px;\n  background: transparent;\n  border: 1px solid rgba(228, 228, 231, 0.8);\n  transition: border-color 0.15s ease;\n}\n.top-apis-list li:hover {\n  border-color: #d4d4d8;\n  transform: none;\n}\n:host-context(.dark) .top-apis-list li {\n  background: transparent;\n  border-color: #27272a;\n}\n:host-context(.dark) .top-apis-list li:hover {\n  border-color: #3f3f46;\n}\n.api-badges {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n}\n.api-count-badge {\n  padding: 0.25rem 0.75rem;\n  border-radius: 9999px;\n  font-size: 0.7rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  background: #f4f4f5;\n  color: #3f3f46;\n}\n:host-context(.dark) .api-count-badge {\n  background: #27272a;\n  color: #d4d4d8;\n}\n.api-failed-badge {\n  display: inline-block;\n  padding: 0.2rem 0.65rem;\n  border-radius: 9999px;\n  font-size: 0.7rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  background: rgba(244, 63, 94, 0.1);\n  color: #be123c;\n}\n:host-context(.dark) .api-failed-badge {\n  background: rgba(244, 63, 94, 0.18);\n  color: #fda4af;\n}\n.dashboard-charts {\n  display: flex;\n  flex-direction: column;\n}\n.charts-grid {\n  display: grid;\n  gap: 0.875rem;\n}\n.charts-grid-3 {\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n}\n.charts-grid-2 {\n  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));\n}\n.chart-card {\n  padding: 1.25rem;\n  border-radius: 16px;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);\n}\n:host-context(.dark) .chart-card {\n  background: rgba(24, 24, 27, 0.9);\n  border-color: #27272a;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.chart-card-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  margin-bottom: 1.25rem;\n}\n.chart-card-title {\n  font-size: 0.9375rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: #18181b;\n}\n:host-context(.dark) .chart-card-title {\n  color: #fafafa;\n}\n.chart-card-pill {\n  padding: 0.2rem 0.65rem;\n  border-radius: 9999px;\n  border: 1px solid rgba(228, 228, 231, 0.85);\n  background: #fafafa;\n  color: #52525b;\n  font-size: 0.7rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n:host-context(.dark) .chart-card-pill {\n  border-color: #3f3f46;\n  background: #27272a;\n  color: #d4d4d8;\n}\n.chart-card-label {\n  font-size: 0.8125rem;\n  font-weight: 500;\n  color: #71717a;\n}\n:host-context(.dark) .chart-card-label {\n  color: #a1a1aa;\n}\n.chart-card-value {\n  margin-top: 0.45rem;\n  font-size: 1.75rem;\n  font-weight: 700;\n  letter-spacing: -0.025em;\n  font-variant-numeric: tabular-nums;\n  color: #18181b;\n  line-height: 1.1;\n}\n:host-context(.dark) .chart-card-value {\n  color: #fafafa;\n}\n.chart-card-unit {\n  margin-left: 0.4rem;\n  font-size: 0.8125rem;\n  font-weight: 500;\n  color: #71717a;\n}\n:host-context(.dark) .chart-card-unit {\n  color: #a1a1aa;\n}\n.chart-card-spark {\n  height: 64px;\n  margin-top: 1rem;\n  margin-left: -0.5rem;\n  margin-right: -0.5rem;\n}\n.chart-card-tall {\n  position: relative;\n  height: 300px;\n  width: 100%;\n}\n.chart-card-tall--compact {\n  height: 240px;\n}\n.chart-empty-state {\n  min-height: 220px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  padding: 1.5rem 1.25rem;\n  border-radius: 12px;\n  background: #fafafa;\n  border: 1px dashed #d4d4d8;\n}\n:host-context(.dark) .chart-empty-state {\n  background: rgba(9, 9, 11, 0.55);\n  border-color: #3f3f46;\n}\n.chart-empty-state__icon {\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  border: 1px solid rgba(199, 210, 254, 0.85);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 0.65rem;\n  background: rgba(238, 242, 255, 0.85);\n  color: #4338ca;\n}\n.chart-empty-state__icon mat-icon {\n  width: 20px;\n  height: 20px;\n  font-size: 20px;\n}\n:host-context(.dark) .chart-empty-state__icon {\n  border-color: rgba(55, 48, 163, 0.6);\n  background: rgba(30, 27, 75, 0.6);\n  color: #a5b4fc;\n}\n.chart-empty-state__title {\n  font-size: 0.88rem;\n  font-weight: 600;\n  color: #18181b;\n}\n:host-context(.dark) .chart-empty-state__title {\n  color: #fafafa;\n}\n.chart-empty-state__body {\n  margin: 0.25rem 0 0;\n  font-size: 0.78rem;\n  color: #71717a;\n  max-width: 260px;\n}\n:host-context(.dark) .chart-empty-state__body {\n  color: #a1a1aa;\n}\n.chart-empty-state__cta {\n  display: inline-flex;\n  align-items: center;\n  margin-top: 0.85rem;\n  padding: 0.45rem 0.9rem;\n  border-radius: 0.625rem;\n  background: #18181b;\n  color: #ffffff;\n  font-size: 0.76rem;\n  font-weight: 600;\n  text-decoration: none;\n  transition: background-color 140ms ease;\n}\n.chart-empty-state__cta:hover {\n  background: #27272a;\n}\n:host-context(.dark) .chart-empty-state__cta {\n  background: #f4f4f5;\n  color: #18181b;\n}\n:host-context(.dark) .chart-empty-state__cta:hover {\n  background: #ffffff;\n}\n.distribution-split {\n  display: grid;\n  grid-template-columns: 220px minmax(0, 1fr);\n  align-items: center;\n  gap: 1.75rem;\n}\n@media (max-width: 720px) {\n  .distribution-split {\n    grid-template-columns: minmax(0, 1fr);\n    gap: 1.25rem;\n  }\n}\n.distribution-donut {\n  position: relative;\n  width: 210px;\n  height: 210px;\n  margin: 0 auto;\n}\n.distribution-donut__center {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  padding: 0 1.75rem;\n  pointer-events: none;\n}\n.distribution-donut__pct {\n  font-size: 1.35rem;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n  line-height: 1.1;\n  color: #18181b;\n  font-variant-numeric: tabular-nums;\n}\n:host-context(.dark) .distribution-donut__pct {\n  color: #fafafa;\n}\n.distribution-donut__name {\n  margin-top: 0.2rem;\n  font-size: 0.7rem;\n  font-weight: 600;\n  color: #71717a;\n  max-width: 120px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n:host-context(.dark) .distribution-donut__name {\n  color: #a1a1aa;\n}\n.distribution-list {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.7rem;\n}\n.distribution-row {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.distribution-row__head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  font-size: 0.8rem;\n}\n.distribution-row__label {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  font-weight: 600;\n  color: #27272a;\n  min-width: 0;\n}\n:host-context(.dark) .distribution-row__label {\n  color: #e4e4e7;\n}\n.distribution-row__dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 9999px;\n  flex-shrink: 0;\n}\n.distribution-row__value {\n  display: inline-flex;\n  align-items: baseline;\n  gap: 0.5rem;\n  font-variant-numeric: tabular-nums;\n  flex-shrink: 0;\n}\n.distribution-row__value strong {\n  font-weight: 700;\n  color: #18181b;\n}\n:host-context(.dark) .distribution-row__value strong {\n  color: #fafafa;\n}\n.distribution-row__count {\n  font-size: 0.72rem;\n  color: #71717a;\n}\n:host-context(.dark) .distribution-row__count {\n  color: #a1a1aa;\n}\n.distribution-progress {\n  --progress-bar-radius: 9999px;\n  display: block;\n  appearance: none;\n  width: 100%;\n  height: 6px;\n  border: 0 solid;\n  border-radius: var(--progress-bar-radius);\n  background: #f4f4f5;\n  overflow: clip;\n}\n:host-context(.dark) .distribution-progress {\n  background: #27272a;\n}\n.distribution-progress::-webkit-progress-bar {\n  background: transparent;\n}\n.distribution-progress::-webkit-progress-value {\n  background: var(--progress-bar-fill, #2642ff);\n  border-radius: var(--progress-bar-radius);\n  transition: inline-size 0.3s ease;\n}\n.distribution-progress::-moz-progress-bar {\n  background: var(--progress-bar-fill, #2642ff);\n  border-radius: var(--progress-bar-radius);\n  transition: inline-size 0.3s ease;\n}\n.kpi-row {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));\n  gap: 1.5rem;\n  margin-bottom: 1.5rem;\n  padding-bottom: 1.25rem;\n  border-bottom: 1px solid rgba(228, 228, 231, 0.85);\n}\n:host-context(.dark) .kpi-row {\n  border-bottom-color: #27272a;\n}\n.kpi-item {\n  min-width: 0;\n}\n.kpi-label {\n  display: flex;\n  align-items: center;\n  gap: 0.375rem;\n  font-size: 0.8rem;\n  font-weight: 500;\n  color: #71717a;\n}\n:host-context(.dark) .kpi-label {\n  color: #a1a1aa;\n}\n.kpi-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 9999px;\n  flex-shrink: 0;\n}\n.kpi-dot--success {\n  background: #2642ff;\n}\n:host-context(.dark) .kpi-dot--success {\n  background: #60a5fa;\n}\n.kpi-dot--danger {\n  background: #f43f5e;\n}\n:host-context(.dark) .kpi-dot--danger {\n  background: #fb7185;\n}\n.kpi-value {\n  margin-top: 0.35rem;\n  display: flex;\n  align-items: baseline;\n  gap: 0.5rem;\n  font-size: 1.75rem;\n  font-weight: 700;\n  letter-spacing: -0.025em;\n  font-variant-numeric: tabular-nums;\n  color: #18181b;\n  line-height: 1.1;\n}\n:host-context(.dark) .kpi-value {\n  color: #fafafa;\n}\n.kpi-pct {\n  padding: 0.15rem 0.6rem;\n  border-radius: 9999px;\n  font-size: 0.7rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.kpi-pct-positive {\n  background: rgba(16, 185, 129, 0.12);\n  color: #047857;\n}\n:host-context(.dark) .kpi-pct-positive {\n  background: rgba(16, 185, 129, 0.18);\n  color: #6ee7b7;\n}\n.kpi-pct-negative {\n  background: rgba(244, 63, 94, 0.12);\n  color: #be123c;\n}\n:host-context(.dark) .kpi-pct-negative {\n  background: rgba(244, 63, 94, 0.18);\n  color: #fda4af;\n}\n.performers-list {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.performer-row {\n  display: flex;\n  align-items: center;\n  gap: 0.875rem;\n  padding: 0.5rem 0;\n  border-radius: 0;\n  transition: none;\n}\n.performer-row:hover {\n  background: transparent;\n}\n.performer-row-top {\n  background: transparent;\n  border: none;\n}\n.performer-rank {\n  flex-shrink: 0;\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.75rem;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n  background: #fafafa;\n  border: 1px solid #e4e4e7;\n  color: #52525b;\n}\n.performer-row-top .performer-rank {\n  background: #18181b;\n  border-color: #18181b;\n  color: #ffffff;\n}\n:host-context(.dark) .performer-rank {\n  background: #27272a;\n  border-color: #3f3f46;\n  color: #d4d4d8;\n}\n:host-context(.dark) .performer-row-top .performer-rank {\n  background: #f4f4f5;\n  border-color: #f4f4f5;\n  color: #18181b;\n}\n.performer-info {\n  flex: 1;\n  min-width: 0;\n}\n.performer-name {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: #18181b;\n  margin-bottom: 0.375rem;\n  overflow-wrap: anywhere;\n}\n:host-context(.dark) .performer-name {\n  color: #fafafa;\n}\n.performer-bar-track {\n  width: 100%;\n  height: 4px;\n  border-radius: 9999px;\n  background: #f4f4f5;\n  overflow: hidden;\n}\n:host-context(.dark) .performer-bar-track {\n  background: #27272a;\n}\n.performer-bar-fill {\n  height: 100%;\n  border-radius: 9999px;\n  background: #2642ff;\n  transition: width 0.5s ease;\n}\n:host-context(.dark) .performer-bar-fill {\n  background: #60a5fa;\n}\n.performer-stats {\n  flex-shrink: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 0.25rem;\n}\n.performer-count {\n  font-size: 1.05rem;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n  color: #18181b;\n}\n:host-context(.dark) .performer-count {\n  color: #fafafa;\n}\n/*# sourceMappingURL=home.component.css.map */\n'] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomeComponent, { className: "HomeComponent", filePath: "src/app/modules/home/home.component.ts", lineNumber: 188 });
})();

// src/app/modules/home/home.routes.ts
var home_routes_default = [
  {
    path: "",
    component: HomeComponent
  }
];
export {
  home_routes_default as default
};
//# sourceMappingURL=chunk-DCBXB4WB.js.map
