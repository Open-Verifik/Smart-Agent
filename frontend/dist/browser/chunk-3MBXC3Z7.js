import {
  assetCoverages
} from "./chunk-FXIKDS4E.js";
import {
  FleetNavComponent
} from "./chunk-QBLKG6PZ.js";
import "./chunk-IP5C3RUT.js";
import "./chunk-SXOKGPQ7.js";
import {
  VerifikDocsLinkComponent
} from "./chunk-4UDVPEZS.js";
import {
  AuthRequiredGateService
} from "./chunk-SJGNYDR4.js";
import {
  SmartFleetService
} from "./chunk-NAEJSNLZ.js";
import "./chunk-DCUT7NRX.js";
import {
  staffPermissionGuard
} from "./chunk-QDNISMRT.js";
import "./chunk-PMNUIYE2.js";
import {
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
import "./chunk-26JZGUXI.js";
import "./chunk-P3KVGDMC.js";
import "./chunk-PIXJR42P.js";
import "./chunk-67MX4CI5.js";
import "./chunk-M3252ONK.js";
import {
  RouterLink,
  RouterModule
} from "./chunk-7WWERYGF.js";
import "./chunk-E7WJJ6NH.js";
import "./chunk-72TCHCHO.js";
import "./chunk-WFFCZIAA.js";
import "./chunk-DECLK5W6.js";
import "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
import {
  CommonModule,
  Component,
  DecimalPipe,
  NgClass,
  ViewEncapsulation,
  computed,
  effect,
  firstValueFrom,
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
  __async
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-fleet/dashboard/fleet-dashboard.component.ts
var _c0 = () => ({ type: "driver", add: 1 });
var _c1 = () => ({ type: "vehicle", add: 1 });
var _c2 = (a0) => ({ percent: a0 });
var _c3 = () => ({ coverage: "valid" });
var _c4 = () => ({ coverage: "due" });
var _c5 = () => ({ coverage: "expired" });
var _c6 = () => ({ coverage: "unknown" });
var _c7 = () => ({ type: "vehicle" });
var _c8 = () => ({ type: "driver" });
var _c9 = (a0) => ({ credits: a0 });
var _c10 = (a0) => ({ days: a0 });
var _c11 = (a0, a1) => ({ credits: a0, checks: a1 });
var _c12 = () => [];
var _c13 = () => ({ focus: "smart-fleet" });
var _c14 = (a0) => ({ count: a0 });
var _c15 = (a0) => ["/smart-fleet/assets", a0];
var _c16 = (a0, a1) => ({ vehicles: a0, drivers: a1 });
var _c17 = (a0) => ({ date: a0 });
var _forTrack0 = ($index, $item) => $item.type;
var _forTrack1 = ($index, $item) => $item.asset + ":" + $item.checkType + ":" + $index;
var _forTrack2 = ($index, $item) => $item.checkType;
function FleetDashboardComponent_Conditional_17_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 24);
    \u0275\u0275element(1, "span", 26);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "smartFleet.sandbox.badge"), " ");
  }
}
function FleetDashboardComponent_Conditional_17_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 25)(1, "mat-icon", 27);
    \u0275\u0275text(2, " account_balance_wallet ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 28);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 29);
    \u0275\u0275text(7, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 30);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_4_0;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(5, 2, (tmp_3_0 = (tmp_3_0 = ctx_r0.runway()) == null ? null : tmp_3_0.balance) !== null && tmp_3_0 !== void 0 ? tmp_3_0 : 0, "1.0-2"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ((tmp_4_0 = ctx_r0.billing()) == null ? null : tmp_4_0.tierLabel) || ((tmp_4_0 = ctx_r0.plan()) == null ? null : tmp_4_0.name) || "Pay-as-you-go", " ");
  }
}
function FleetDashboardComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, FleetDashboardComponent_Conditional_17_Conditional_0_Template, 4, 3, "span", 24)(1, FleetDashboardComponent_Conditional_17_Conditional_1_Template, 10, 5, "a", 25);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r0.isSandboxMode() ? 0 : 1);
  }
}
function FleetDashboardComponent_Conditional_22_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 32);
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
function FleetDashboardComponent_Conditional_22_Conditional_2_Template(rf, ctx) {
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
function FleetDashboardComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 31);
    \u0275\u0275listener("click", function FleetDashboardComponent_Conditional_22_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.loadSandboxDemo());
    });
    \u0275\u0275template(1, FleetDashboardComponent_Conditional_22_Conditional_1_Template, 4, 3)(2, FleetDashboardComponent_Conditional_22_Conditional_2_Template, 5, 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r0.isSeedingDemo());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.isSeedingDemo() ? 1 : 2);
  }
}
function FleetDashboardComponent_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275elementStart(2, "div", 33)(3, "div", 34)(4, "div", 35);
    \u0275\u0275element(5, "div", 36)(6, "div", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 38);
    \u0275\u0275element(8, "div", 39);
    \u0275\u0275elementStart(9, "div", 40);
    \u0275\u0275element(10, "div", 41)(11, "div", 41)(12, "div", 41)(13, "div", 41);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 42);
    \u0275\u0275element(15, "div", 43)(16, "div", 43)(17, "div", 43);
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "div", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 45);
    \u0275\u0275element(20, "div", 46)(21, "div", 47)(22, "div", 48);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "smartFleet.dashboard.readinessNoData"));
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49)(1, "div", 137)(2, "span", 138)(3, "mat-icon", 139);
    \u0275\u0275text(4, "account_balance_wallet");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "span", 140);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "a", 141)(9, "mat-icon", 142);
    \u0275\u0275text(10, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(7, 2, "smartFleet.dashboard.runwayWarning", \u0275\u0275pureFunction1(7, _c10, (tmp_3_0 = ctx_r0.roundedRunwayDays()) !== null && tmp_3_0 !== void 0 ? tmp_3_0 : 0)), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 5, "smartFleet.dashboard.addCredits"));
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, "smartFleet.dashboard.readinessScore", \u0275\u0275pureFunction1(4, _c2, ctx_r0.readiness().scorePercent)), " ");
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartFleet.dashboard.readinessNoData"), " ");
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_116_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 88);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "smartFleet.dashboard.weekExpired", \u0275\u0275pureFunction1(4, _c14, ctx_r0.expiredCount())), " ");
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_125_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 90);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.uncoveredLabel(), " ");
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_130_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "number");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, ctx_r0.creditShortfall(), "1.0-2"), " ");
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_131_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartFleet.dashboard.weekCreditsOk"), " ");
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_132_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.tr("smartFleet.dashboard.configureMonitoring", "Configure monitoring"), " ");
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_134_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartFleet.dashboard.runwaySandbox"), " ");
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_135_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, "smartFleet.dashboard.weekCreditsShort", \u0275\u0275pureFunction1(4, _c9, ctx_r0.formattedProjectedMonthly())), " ");
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_136_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, "smartFleet.dashboard.weekCreditsEnough", \u0275\u0275pureFunction1(4, _c9, ctx_r0.formattedProjectedMonthly())), " ");
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_137_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartFleet.dashboard.noMonitoringYet"), " ");
  }
}
function FleetDashboardComponent_Conditional_40_For_146_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 143);
    \u0275\u0275listener("click", function FleetDashboardComponent_Conditional_40_For_146_Template_button_click_0_listener() {
      const option_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.setHorizon(option_r5));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r0.horizonDays() === option_r5 ? "bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white");
    \u0275\u0275attribute("aria-pressed", ctx_r0.horizonDays() === option_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 3, "smartFleet.dashboard.horizonDays", \u0275\u0275pureFunction1(6, _c10, option_r5)), " ");
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_147_For_25_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    const entry_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, "smartFleet.dashboard.inDays", \u0275\u0275pureFunction1(4, _c10, entry_r6.daysRemaining)), " ");
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_147_For_25_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartFleet.dashboard.expired"), " ");
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_147_For_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 151)(1, "th", 152)(2, "a", 153)(3, "mat-icon", 154);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 155);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "td", 156);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementStart(9, "span", 157);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "td", 158);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementStart(13, "span", 159);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "td", 160);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "td", 161);
    \u0275\u0275pipe(20, "transloco");
    \u0275\u0275elementStart(21, "span", 162);
    \u0275\u0275template(22, FleetDashboardComponent_Conditional_40_Conditional_147_For_25_Conditional_22_Template, 2, 6)(23, FleetDashboardComponent_Conditional_40_Conditional_147_For_25_Conditional_23_Template, 2, 3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const entry_r6 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(22, _c15, entry_r6.asset));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.entryIcon(entry_r6), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.entryIdentifier(entry_r6), " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(8, 12, "smartFleet.assets.nickname"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", entry_r6.nickname || entry_r6.group || "\u2014", " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(12, 14, "smartFleet.rules.check"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 16, "smartFleet.checkType." + entry_r6.checkType), " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(17, 18, "smartFleet.field.expiresAt"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatDate(entry_r6.expiresAt), " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(20, 20, "smartFleet.field.status"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.expiryClasses(entry_r6.daysRemaining));
    \u0275\u0275advance();
    \u0275\u0275conditional(entry_r6.daysRemaining >= 0 ? 22 : 23);
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_147_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 97)(1, "table", 144)(2, "caption", 145);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "thead")(7, "tr", 146)(8, "th", 147);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th", 148);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 148);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th", 148);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "th", 149);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "tbody", 150);
    \u0275\u0275repeaterCreate(24, FleetDashboardComponent_Conditional_40_Conditional_147_For_25_Template, 24, 24, "tr", 151, _forTrack1);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(4, 7, "smartFleet.dashboard.expiringSoon"), " (", \u0275\u0275pipeBind2(5, 9, "smartFleet.dashboard.horizonDays", \u0275\u0275pureFunction1(22, _c10, ctx_r0.horizonDays())), ") ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 12, "smartFleet.dashboard.activeAssets"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 14, "smartFleet.assets.nickname"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 16, "smartFleet.rules.check"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 18, "smartFleet.field.expiresAt"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(22, 20, "smartFleet.field.status"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.expiring());
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_148_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h3", 165);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 166);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 167);
    \u0275\u0275listener("click", function FleetDashboardComponent_Conditional_40_Conditional_148_Conditional_4_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.loadSandboxDemo());
    });
    \u0275\u0275elementStart(7, "mat-icon", 18);
    \u0275\u0275text(8, "bolt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 4, "smartFleet.sandbox.emptyCtaTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 6, "smartFleet.sandbox.emptyCtaBody"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.isSeedingDemo());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 8, "smartFleet.sandbox.loadDemo"));
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_148_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h3", 165);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 166);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "smartFleet.assets.empty"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 4, "smartFleet.flow.caption"), " ");
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_148_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h3", 165);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 166);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "smartFleet.dashboard.nothingExpiring"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(5, 4, "smartFleet.dashboard.readinessBreakdown", \u0275\u0275pureFunction2(7, _c16, ctx_r0.readiness().vehiclesActive, ctx_r0.readiness().driversActive)), " ");
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_148_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 98)(1, "div", 163)(2, "mat-icon", 164);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(4, FleetDashboardComponent_Conditional_40_Conditional_148_Conditional_4_Template, 12, 10)(5, FleetDashboardComponent_Conditional_40_Conditional_148_Conditional_5_Template, 6, 6)(6, FleetDashboardComponent_Conditional_40_Conditional_148_Conditional_6_Template, 6, 10);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r8 = \u0275\u0275nextContext();
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", data_r8.assets.active === 0 && ctx_r0.isSandboxMode() ? "bolt" : data_r8.assets.active > 0 ? "event_available" : "directions_car", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(data_r8.assets.active === 0 && ctx_r0.isSandboxMode() ? 4 : data_r8.assets.active === 0 ? 5 : 6);
  }
}
function FleetDashboardComponent_Conditional_40_For_169_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 107)(1, "div", 168);
    \u0275\u0275element(2, "span", 169);
    \u0275\u0275elementStart(3, "div", 8)(4, "p", 170);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 171);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "span", 172);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const event_r9 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", event_r9.openCount > 0 ? "bg-rose-500" : event_r9.monitored ? "bg-emerald-500" : "bg-zinc-300 dark:bg-zinc-700");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 5, "smartFleet.alerts.type_" + event_r9.type), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", event_r9.type, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", event_r9.openCount > 0 ? "bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300" : event_r9.monitored ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300" : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", event_r9.openCount, " ");
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_204_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 173)(1, "span", 174);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 28);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "number");
    \u0275\u0275elementStart(7, "span", 175);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r10 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, "smartFleet.checkType." + row_r10.checkType), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(6, 5, row_r10.credits, "1.0-2"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" (", row_r10.checks, ") ");
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_204_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 118);
    \u0275\u0275repeaterCreate(1, FleetDashboardComponent_Conditional_40_Conditional_204_For_2_Template, 9, 8, "div", 173, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater((tmp_3_0 = (tmp_3_0 = ctx_r0.spend()) == null ? null : tmp_3_0.byCheckType) !== null && tmp_3_0 !== void 0 ? tmp_3_0 : \u0275\u0275pureFunction0(0, _c12));
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_217_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartFleet.dashboard.runwaySandbox"), " ");
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_218_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartFleet.dashboard.runwayCap"), " ");
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_219_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, "smartFleet.dashboard.runwayDays", \u0275\u0275pureFunction1(4, _c10, ctx_r0.roundedRunwayDays())), " ");
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_220_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, "smartFleet.dashboard.renewsOn", \u0275\u0275pureFunction1(4, _c17, ctx_r0.formatDate(ctx_r0.plan().endDate))), " ");
  }
}
function FleetDashboardComponent_Conditional_40_Conditional_221_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartFleet.dashboard.noMonitoringYet"), " ");
  }
}
function FleetDashboardComponent_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275template(0, FleetDashboardComponent_Conditional_40_Conditional_0_Template, 14, 9, "div", 49);
    \u0275\u0275elementStart(1, "div", 50)(2, "div", 33)(3, "section", 51);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementStart(5, "div", 52)(6, "div", 8)(7, "h2", 53);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 54);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "span", 55);
    \u0275\u0275element(14, "span", 56);
    \u0275\u0275template(15, FleetDashboardComponent_Conditional_40_Conditional_15_Template, 2, 6)(16, FleetDashboardComponent_Conditional_40_Conditional_16_Template, 2, 3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 57)(18, "div", 58);
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275pipe(20, "transloco");
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(21, "svg", 59);
    \u0275\u0275element(22, "circle", 60)(23, "circle", 61);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(24, "div", 62)(25, "span", 63);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span", 64);
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "div", 40)(31, "a", 65)(32, "div", 66);
    \u0275\u0275element(33, "span", 67);
    \u0275\u0275elementStart(34, "span", 68);
    \u0275\u0275text(35);
    \u0275\u0275pipe(36, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "span", 69);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "a", 65)(40, "div", 66);
    \u0275\u0275element(41, "span", 70);
    \u0275\u0275elementStart(42, "span", 68);
    \u0275\u0275text(43);
    \u0275\u0275pipe(44, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "span", 69);
    \u0275\u0275text(46);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "a", 65)(48, "div", 66);
    \u0275\u0275element(49, "span", 71);
    \u0275\u0275elementStart(50, "span", 68);
    \u0275\u0275text(51);
    \u0275\u0275pipe(52, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "span", 69);
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(55, "a", 65)(56, "div", 66);
    \u0275\u0275element(57, "span", 72);
    \u0275\u0275elementStart(58, "span", 68);
    \u0275\u0275text(59);
    \u0275\u0275pipe(60, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(61, "span", 69);
    \u0275\u0275text(62);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(63, "div", 73)(64, "div", 74)(65, "a", 75)(66, "mat-icon", 27);
    \u0275\u0275text(67, " directions_car ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "span", 28);
    \u0275\u0275text(69);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "span");
    \u0275\u0275text(71);
    \u0275\u0275pipe(72, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(73, "a", 75)(74, "mat-icon", 27);
    \u0275\u0275text(75, " badge ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(76, "span", 28);
    \u0275\u0275text(77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "span");
    \u0275\u0275text(79);
    \u0275\u0275pipe(80, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(81, "a", 76)(82, "mat-icon", 27);
    \u0275\u0275text(83, " rule ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(84, "span", 28);
    \u0275\u0275text(85);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "span");
    \u0275\u0275text(87);
    \u0275\u0275pipe(88, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(89, "a", 77);
    \u0275\u0275element(90, "span", 56);
    \u0275\u0275elementStart(91, "span", 28);
    \u0275\u0275text(92);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(93, "span");
    \u0275\u0275text(94);
    \u0275\u0275pipe(95, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(96, "span", 78);
    \u0275\u0275text(97);
    \u0275\u0275pipe(98, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(99, "section", 79)(100, "div", 80)(101, "h2", 81);
    \u0275\u0275text(102);
    \u0275\u0275pipe(103, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(104, "p", 82);
    \u0275\u0275text(105);
    \u0275\u0275pipe(106, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(107, "div", 83)(108, "button", 84);
    \u0275\u0275listener("click", function FleetDashboardComponent_Conditional_40_Template_button_click_108_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.scrollToExpiring());
    });
    \u0275\u0275element(109, "span", 85);
    \u0275\u0275elementStart(110, "div", 8)(111, "p", 86);
    \u0275\u0275text(112);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(113, "p", 87);
    \u0275\u0275text(114);
    \u0275\u0275pipe(115, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(116, FleetDashboardComponent_Conditional_40_Conditional_116_Template, 3, 6, "p", 88);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(117, "a", 89);
    \u0275\u0275element(118, "span", 85);
    \u0275\u0275elementStart(119, "div", 8)(120, "p", 86);
    \u0275\u0275text(121);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(122, "p", 87);
    \u0275\u0275text(123);
    \u0275\u0275pipe(124, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(125, FleetDashboardComponent_Conditional_40_Conditional_125_Template, 2, 1, "p", 90);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(126, "a", 91);
    \u0275\u0275element(127, "span", 85);
    \u0275\u0275elementStart(128, "div", 8)(129, "p", 86);
    \u0275\u0275template(130, FleetDashboardComponent_Conditional_40_Conditional_130_Template, 2, 4)(131, FleetDashboardComponent_Conditional_40_Conditional_131_Template, 2, 3)(132, FleetDashboardComponent_Conditional_40_Conditional_132_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(133, "p", 87);
    \u0275\u0275template(134, FleetDashboardComponent_Conditional_40_Conditional_134_Template, 2, 3)(135, FleetDashboardComponent_Conditional_40_Conditional_135_Template, 2, 6)(136, FleetDashboardComponent_Conditional_40_Conditional_136_Template, 2, 6)(137, FleetDashboardComponent_Conditional_40_Conditional_137_Template, 2, 3);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(138, "section", 92)(139, "div", 93)(140, "h2", 94);
    \u0275\u0275text(141);
    \u0275\u0275pipe(142, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(143, "div", 95);
    \u0275\u0275pipe(144, "transloco");
    \u0275\u0275repeaterCreate(145, FleetDashboardComponent_Conditional_40_For_146_Template, 3, 8, "button", 96, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(147, FleetDashboardComponent_Conditional_40_Conditional_147_Template, 26, 24, "div", 97)(148, FleetDashboardComponent_Conditional_40_Conditional_148_Template, 7, 2, "div", 98);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(149, "aside", 99)(150, "section", 100)(151, "div", 35)(152, "div", 101)(153, "h2", 102);
    \u0275\u0275text(154);
    \u0275\u0275pipe(155, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275element(156, "verifik-docs-link", 103);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(157, "div")(158, "span", 104);
    \u0275\u0275element(159, "span", 56);
    \u0275\u0275text(160);
    \u0275\u0275pipe(161, "transloco");
    \u0275\u0275pipe(162, "transloco");
    \u0275\u0275pipe(163, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(164, "p", 105);
    \u0275\u0275text(165);
    \u0275\u0275pipe(166, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(167, "div", 106);
    \u0275\u0275repeaterCreate(168, FleetDashboardComponent_Conditional_40_For_169_Template, 11, 7, "div", 107, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(170, "div", 108)(171, "a", 109)(172, "mat-icon", 18);
    \u0275\u0275text(173, "tune");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(174, "span");
    \u0275\u0275text(175);
    \u0275\u0275pipe(176, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(177, "a", 110)(178, "mat-icon", 16);
    \u0275\u0275text(179, "gpp_maybe");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(180, "span");
    \u0275\u0275text(181);
    \u0275\u0275pipe(182, "transloco");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(183, "section", 111)(184, "div")(185, "div", 101)(186, "h2", 112);
    \u0275\u0275text(187);
    \u0275\u0275pipe(188, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(189, "span", 113);
    \u0275\u0275text(190);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(191, "div", 114)(192, "p", 115);
    \u0275\u0275text(193);
    \u0275\u0275pipe(194, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(195, "span", 116);
    \u0275\u0275text(196);
    \u0275\u0275pipe(197, "transloco");
    \u0275\u0275elementStart(198, "strong", 117);
    \u0275\u0275text(199);
    \u0275\u0275pipe(200, "number");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(201, "p", 82);
    \u0275\u0275text(202);
    \u0275\u0275pipe(203, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(204, FleetDashboardComponent_Conditional_40_Conditional_204_Template, 3, 1, "div", 118);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(205, "div", 119)(206, "div", 120)(207, "span", 121);
    \u0275\u0275text(208);
    \u0275\u0275pipe(209, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(210, "span", 28);
    \u0275\u0275text(211);
    \u0275\u0275elementStart(212, "span", 122);
    \u0275\u0275text(213);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(214, "div", 123);
    \u0275\u0275element(215, "div", 124);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(216, "p", 125);
    \u0275\u0275template(217, FleetDashboardComponent_Conditional_40_Conditional_217_Template, 2, 3)(218, FleetDashboardComponent_Conditional_40_Conditional_218_Template, 2, 3)(219, FleetDashboardComponent_Conditional_40_Conditional_219_Template, 2, 6)(220, FleetDashboardComponent_Conditional_40_Conditional_220_Template, 2, 6)(221, FleetDashboardComponent_Conditional_40_Conditional_221_Template, 2, 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(222, "div", 126)(223, "a", 127);
    \u0275\u0275text(224);
    \u0275\u0275pipe(225, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(226, "span", 128);
    \u0275\u0275text(227, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(228, "a", 129);
    \u0275\u0275text(229);
    \u0275\u0275pipe(230, "transloco");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(231, "section", 130);
    \u0275\u0275pipe(232, "transloco");
    \u0275\u0275elementStart(233, "div", 131)(234, "div", 132)(235, "mat-icon", 133);
    \u0275\u0275text(236, "view_in_ar");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(237, "div", 8)(238, "span", 134);
    \u0275\u0275text(239);
    \u0275\u0275pipe(240, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(241, "h2", 135);
    \u0275\u0275text(242);
    \u0275\u0275pipe(243, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(244, "p", 105);
    \u0275\u0275text(245);
    \u0275\u0275pipe(246, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(247, "a", 136)(248, "span");
    \u0275\u0275text(249);
    \u0275\u0275pipe(250, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(251, "mat-icon", 16);
    \u0275\u0275text(252, "arrow_forward");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_6_0;
    let tmp_46_0;
    let tmp_47_0;
    let tmp_49_0;
    let tmp_65_0;
    let tmp_66_0;
    let tmp_67_0;
    let tmp_69_0;
    let tmp_70_0;
    let tmp_71_0;
    let tmp_76_0;
    const data_r8 = ctx;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r0.isRunwayLow() ? 0 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(4, 82, "smartFleet.dashboard.snapshotTitle"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 84, "smartFleet.dashboard.readinessTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 86, "smartFleet.dashboard.readinessSubtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r0.readiness().scorePercent === null ? "bg-zinc-400" : ((tmp_6_0 = ctx_r0.readiness().scorePercent) !== null && tmp_6_0 !== void 0 ? tmp_6_0 : 0) >= 80 ? "bg-emerald-500" : ((tmp_6_0 = ctx_r0.readiness().scorePercent) !== null && tmp_6_0 !== void 0 ? tmp_6_0 : 0) >= 50 ? "bg-blue-500" : "bg-rose-500");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.readiness().scorePercent !== null ? 15 : 16);
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", ctx_r0.readiness().scorePercent !== null ? \u0275\u0275pipeBind2(19, 88, "smartFleet.dashboard.readinessScore", \u0275\u0275pureFunction1(170, _c2, ctx_r0.readiness().scorePercent)) : \u0275\u0275pipeBind1(20, 91, "smartFleet.dashboard.readinessNoData"));
    \u0275\u0275advance(4);
    \u0275\u0275attribute("r", ctx_r0.ringRadius);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.ringToneClass());
    \u0275\u0275attribute("r", ctx_r0.ringRadius)("stroke-dasharray", ctx_r0.ringCircumference)("stroke-dashoffset", ctx_r0.ringDashOffset());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.readiness().scorePercent !== null ? ctx_r0.readiness().scorePercent + "%" : "\u2014", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(29, 93, ctx_r0.readiness().scorePercent !== null ? "smartFleet.dashboard.readinessCompliant" : "smartFleet.dashboard.readinessNoData"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(172, _c3));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(36, 95, "smartFleet.dashboard.readinessCompliant"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.readiness().compliant, " ");
    \u0275\u0275advance();
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(173, _c4));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(44, 97, "smartFleet.dashboard.readinessExpiringSoon"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.readiness().expiringSoon, " ");
    \u0275\u0275advance();
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(174, _c5));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(52, 99, "smartFleet.dashboard.readinessGrounded"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.readiness().grounded, " ");
    \u0275\u0275advance();
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(175, _c6));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(60, 101, "smartFleet.dashboard.readinessUnchecked"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.readiness().unchecked, " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(176, _c7));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r0.readiness().vehiclesActive, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(72, 103, "smartFleet.drivers.tabVehicles"));
    \u0275\u0275advance(2);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(177, _c8));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r0.readiness().driversActive, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(80, 105, "smartFleet.drivers.tabDrivers"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", data_r8.rules.active, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(88, 107, "smartFleet.dashboard.activeRules"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", data_r8.alerts.severity.open.critical > 0 ? "bg-rose-500" : data_r8.alerts.openTotal > 0 ? "bg-blue-500" : "bg-emerald-500");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", data_r8.alerts.openTotal, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(95, 109, "smartFleet.dashboard.openAlerts"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(98, 111, "smartFleet.dashboard.projectedMonthly", \u0275\u0275pureFunction1(178, _c9, ctx_r0.formattedProjectedMonthly())), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(103, 114, "smartFleet.dashboard.weekTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(106, 116, "smartFleet.dashboard.weekHint"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", ctx_r0.dueThisWeek().length ? "bg-rose-500" : "bg-emerald-500");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.dueThisWeek().length, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(115, 118, "smartFleet.dashboard.weekDue"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.expiredCount() ? 116 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ((tmp_46_0 = ctx_r0.uncoveredAssets()) == null ? null : tmp_46_0.length) ? "bg-blue-500" : "bg-emerald-500");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", (tmp_47_0 = (tmp_47_0 = ctx_r0.uncoveredAssets()) == null ? null : tmp_47_0.length) !== null && tmp_47_0 !== void 0 ? tmp_47_0 : "\u2014", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(124, 120, "smartFleet.dashboard.weekNoRules"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_49_0 = ctx_r0.uncoveredAssets()) == null ? null : tmp_49_0.length) ? 125 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", ctx_r0.creditShortfall() ? "/add-credits" : "/smart-fleet/watch-rules");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.creditShortfall() ? "bg-rose-500" : data_r8.rules.active > 0 ? "bg-emerald-500" : "bg-blue-500");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.creditShortfall() ? 130 : data_r8.rules.active > 0 ? 131 : 132);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r0.isSandboxMode() && data_r8.rules.active > 0 ? 134 : ctx_r0.creditShortfall() ? 135 : data_r8.rules.active > 0 ? 136 : 137);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(142, 122, "smartFleet.dashboard.expiringSoon"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(144, 124, "smartFleet.dashboard.expiringSoon"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.horizonOptions);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.expiring().length ? 147 : 148);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(155, 126, "smartFleet.dashboard.dispatchGateTitle"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("ngClass", ctx_r0.hasWebhookGate() ? "bg-emerald-500" : data_r8.rules.active > 0 ? "bg-blue-500" : "bg-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.hasWebhookGate() ? \u0275\u0275pipeBind1(161, 128, "smartFleet.dashboard.dispatchGateReady") : data_r8.rules.active > 0 ? data_r8.rules.active + " " + \u0275\u0275pipeBind1(162, 130, "smartFleet.dashboard.activeRules") : \u0275\u0275pipeBind1(163, 132, "smartFleet.dashboard.noMonitoringYet"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(166, 134, "smartFleet.dashboard.dispatchGateSubtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.dispatchGateEvents());
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(176, 136, "smartFleet.dashboard.dispatchGateAction"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(182, 138, "smartFleet.dashboard.dispatchGateAlertAction"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(188, 140, "smartFleet.dashboard.spendTitle", \u0275\u0275pureFunction1(180, _c10, (tmp_65_0 = (tmp_65_0 = ctx_r0.spend()) == null ? null : tmp_65_0.windowDays) !== null && tmp_65_0 !== void 0 ? tmp_65_0 : 30)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", (tmp_66_0 = (tmp_66_0 = ctx_r0.spend()) == null ? null : tmp_66_0.windowDays) !== null && tmp_66_0 !== void 0 ? tmp_66_0 : 30, "d ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(194, 143, (tmp_67_0 = (tmp_67_0 = ctx_r0.spend()) == null ? null : tmp_67_0.totalCredits) !== null && tmp_67_0 !== void 0 ? tmp_67_0 : 0, "1.0-2"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(197, 146, "smartFleet.dashboard.creditBalance"), ": ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(200, 148, (tmp_69_0 = (tmp_69_0 = ctx_r0.runway()) == null ? null : tmp_69_0.balance) !== null && tmp_69_0 !== void 0 ? tmp_69_0 : 0, "1.0-2"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(203, 151, "smartFleet.dashboard.creditsAcross", \u0275\u0275pureFunction2(182, _c11, ctx_r0.formattedSpendCredits(), (tmp_70_0 = (tmp_70_0 = ctx_r0.spend()) == null ? null : tmp_70_0.totalChecks) !== null && tmp_70_0 !== void 0 ? tmp_70_0 : 0)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_71_0 = (tmp_71_0 = ctx_r0.spend()) == null ? null : tmp_71_0.byCheckType) !== null && tmp_71_0 !== void 0 ? tmp_71_0 : \u0275\u0275pureFunction0(185, _c12)).length ? 204 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(209, 154, "smartFleet.dashboard.activeAssets"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", data_r8.assets.active, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("/ ", data_r8.assets.limit, "");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r0.assetUsagePercent(), "%");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.isSandboxMode() && !ctx_r0.hasRunwayBurn() ? 217 : ctx_r0.isRunwayCapped() ? 218 : ctx_r0.roundedRunwayDays() !== null ? 219 : ((tmp_76_0 = ctx_r0.plan()) == null ? null : tmp_76_0.endDate) ? 220 : 221);
    \u0275\u0275advance(6);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(186, _c13));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(225, 156, "smartFleet.dashboard.managePlan"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(230, 158, "smartFleet.dashboard.addCredits"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(232, 160, "smartFleet.dashboard.liveDemoTitle"));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(240, 162, "smartFleet.dashboard.liveDemoBadge"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(243, 164, "smartFleet.dashboard.liveDemoTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(246, 166, "smartFleet.dashboard.liveDemoSubtitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(250, 168, "smartFleet.dashboard.liveDemoCta"));
  }
}
var DRIVER_CHECK_TYPES = /* @__PURE__ */ new Set(["driver_license", "driver_fines"]);
var VEHICLE_CHECK_TYPES = /* @__PURE__ */ new Set(["soat", "rtm", "comparendos", "ownership", "claims"]);
var DISPATCH_GATE_EVENT_META = [
  { type: "soat_expired", checkType: "soat" },
  { type: "rtm_expired", checkType: "rtm" },
  { type: "license_expired", checkType: "driver_license" },
  { type: "new_comparendo", checkType: "comparendos" }
];
var CREDIT_FORMATTER = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2
});
var FleetDashboardComponent = class _FleetDashboardComponent {
  constructor() {
    this._fleetService = inject(SmartFleetService);
    this._authGate = inject(AuthRequiredGateService);
    this._env = inject(AccountEnvironmentService);
    this._snackBar = inject(MatSnackBar);
    this._transloco = inject(TranslocoService);
    this._authenticated = signal(false);
    this._lastSandboxRevision = 0;
    this.ringRadius = 58;
    this.ringCircumference = 2 * Math.PI * this.ringRadius;
    this.horizonOptions = [30, 60, 90];
    this.dashboard = this._fleetService.dashboard;
    this.isLoading = this._fleetService.isLoadingDashboard;
    this.horizonDays = signal(60);
    this.isSeedingDemo = signal(false);
    this.activeAssets = signal(null);
    this.activeRules = signal([]);
    this.uncoveredAssets = signal(null);
    this.assets = computed(() => this.dashboard()?.assets ?? null);
    this.alerts = computed(() => this.dashboard()?.alerts ?? null);
    this.runway = computed(() => this.dashboard()?.runway ?? null);
    this.spend = computed(() => this.dashboard()?.spend ?? null);
    this.projected = computed(() => this.dashboard()?.projectedMonthlyCredits ?? null);
    this.plan = computed(() => this.dashboard()?.plan ?? null);
    this.billing = computed(() => this.dashboard()?.billing ?? null);
    this.expiring = computed(() => this.dashboard()?.expiringSoon?.entries ?? []);
    this.isSandboxMode = computed(() => Boolean(this.dashboard()?.sandboxMode) || this._env.isSandboxModeActive());
    this.showSandboxDemoCta = computed(() => Boolean(this.dashboard()) && this.isSandboxMode() && (this.dashboard()?.assets?.active ?? 0) < 4);
    this.readiness = computed(() => {
      const data = this.dashboard();
      if (data?.readiness) {
        const summary = data.readiness;
        return {
          compliant: summary.compliant ?? 0,
          expiringSoon: summary.expiringSoon ?? 0,
          grounded: summary.grounded ?? 0,
          unchecked: summary.unchecked ?? 0,
          scorePercent: summary.scorePercent !== null && summary.scorePercent !== void 0 ? Math.round(summary.scorePercent) : null,
          vehiclesActive: summary.vehiclesActive ?? 0,
          driversActive: summary.driversActive ?? 0
        };
      }
      const loadedAssets = this.activeAssets();
      if (loadedAssets !== null) {
        return this._computeReadinessFromAssets(loadedAssets);
      }
      return this._computeReadinessFromDashboard(data);
    });
    this.ringDashOffset = computed(() => {
      const score = this.readiness().scorePercent;
      if (score === null)
        return this.ringCircumference;
      const clamped = Math.max(0, Math.min(100, score));
      return this.ringCircumference * (1 - clamped / 100);
    });
    this.ringToneClass = computed(() => {
      const score = this.readiness().scorePercent;
      if (score === null)
        return "text-zinc-300 dark:text-zinc-700";
      return "text-zinc-900 dark:text-zinc-100";
    });
    this.assetUsagePercent = computed(() => {
      const assets = this.assets();
      if (!assets?.limit)
        return 0;
      return Math.min(100, Math.round(assets.active / assets.limit * 100));
    });
    this.isNearAssetLimit = computed(() => this.assetUsagePercent() >= 80);
    this.hasRunwayBurn = computed(() => {
      const runway = this.runway();
      if (!runway)
        return false;
      return (runway.dailyCredits ?? 0) > 0 && runway.daysOfRunway !== null && runway.daysOfRunway !== void 0;
    });
    this.roundedRunwayDays = computed(() => {
      const days = this.runway()?.daysOfRunway;
      if (days === null || days === void 0 || Number.isNaN(days))
        return null;
      return Math.max(0, Math.round(days));
    });
    this.isRunwayCapped = computed(() => {
      const days = this.runway()?.daysOfRunway;
      return days !== null && days !== void 0 && days > 365;
    });
    this.isRunwayLow = computed(() => {
      if (this.isSandboxMode())
        return false;
      const days = this.runway()?.daysOfRunway;
      return days !== null && days !== void 0 && days <= 7;
    });
    this.dueThisWeek = computed(() => this.expiring().filter((entry) => entry.daysRemaining <= 7));
    this.expiredCount = computed(() => this.expiring().filter((entry) => entry.daysRemaining < 0).length);
    this.creditShortfall = computed(() => {
      if (this.isSandboxMode())
        return 0;
      const runway = this.runway();
      const projected = this.projected()?.totalCredits ?? 0;
      if (!runway || !projected)
        return 0;
      const diff = projected - runway.balance;
      return diff > 5e-3 ? Math.round(diff * 100) / 100 : 0;
    });
    this.formattedProjectedMonthly = computed(() => this.formatCredits(this.projected()?.totalCredits ?? 0));
    this.formattedSpendCredits = computed(() => this.formatCredits(this.spend()?.totalCredits ?? 0));
    this.hasWebhookGate = computed(() => this.activeRules().some((rule) => Boolean(rule.webhookUrl?.trim()) || (rule.channels ?? []).includes("webhook")));
    this.dispatchGateEvents = computed(() => {
      const byType = new Map((this.alerts()?.byType ?? []).map((item) => [item.type, item.count]));
      const monitoredChecks = new Set(this.activeRules().map((rule) => rule.checkType));
      return DISPATCH_GATE_EVENT_META.map((item) => ({
        type: item.type,
        checkType: item.checkType,
        openCount: byType.get(item.type) ?? 0,
        monitored: monitoredChecks.has(item.checkType)
      }));
    });
    effect(() => {
      const revision = this._fleetService.sandboxRevision();
      if (revision > 0 && revision !== this._lastSandboxRevision) {
        this._lastSandboxRevision = revision;
        if (this._authenticated()) {
          this.reload();
          void this._loadCoverage();
        }
      }
    });
  }
  ngOnInit() {
    this._authGate.runWithAuthOrDialog({
      onAuthenticated: () => {
        this._authenticated.set(true);
        this._lastSandboxRevision = this._fleetService.sandboxRevision();
        this.reload();
        void this._loadCoverage();
      },
      panelClass: "auth-required-dialog"
    });
  }
  tr(key, fallback, params) {
    const translated = this._transloco.translate(key, params);
    return translated && translated !== key ? translated : fallback;
  }
  loadSandboxDemo() {
    return __async(this, null, function* () {
      if (this.isSeedingDemo())
        return;
      this.isSeedingDemo.set(true);
      try {
        yield firstValueFrom(this._fleetService.seedSandboxDemo());
        this._lastSandboxRevision = this._fleetService.sandboxRevision();
        yield Promise.all([
          firstValueFrom(this._fleetService.getDashboard({ horizonDays: this.horizonDays() })),
          this._loadCoverage()
        ]);
        this._snackBar.open(this._transloco.translate("smartFleet.sandbox.seedSuccess"), void 0, { duration: 3500 });
      } catch (err) {
        console.error("[SmartFleet] seedSandboxDemo error", err);
        this._snackBar.open(this._transloco.translate("smartFleet.sandbox.seedError"), void 0, { duration: 4e3 });
      } finally {
        this.isSeedingDemo.set(false);
      }
    });
  }
  uncoveredLabel() {
    const assets = this.uncoveredAssets() ?? [];
    const names = assets.slice(0, 3).map((asset) => {
      if (asset.type === "driver") {
        return asset.nickname || asset.ownerDocumentNumber || "-";
      }
      return asset.plate || asset.vin || asset.nickname || "-";
    });
    return assets.length > 3 ? `${names.join(", ")} +${assets.length - 3}` : names.join(", ");
  }
  scrollToExpiring() {
    document.getElementById("fleet-expiring")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  reload() {
    this._fleetService.getDashboard({ horizonDays: this.horizonDays() }).subscribe({
      error: (err) => console.error("[SmartFleet] getDashboard error", err)
    });
  }
  setHorizon(days) {
    if (this.horizonDays() === days)
      return;
    this.horizonDays.set(days);
    this.reload();
  }
  entryIcon(entry) {
    return entry.type === "driver" || entry.checkType === "driver_license" || entry.checkType === "driver_fines" ? "badge" : "directions_car";
  }
  entryIdentifier(entry) {
    return entry.identifier || entry.plate || entry.ownerDocumentNumber || "-";
  }
  severityClasses(severity) {
    switch (severity) {
      case "critical":
        return "bg-rose-50 text-rose-700 border border-rose-200/80 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-900/60";
      case "warning":
        return "bg-blue-50 text-blue-700 border border-blue-200/80 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-900/60";
      default:
        return "bg-zinc-100 text-zinc-700 border border-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700";
    }
  }
  expiryClasses(daysRemaining) {
    if (daysRemaining < 0) {
      return "bg-rose-50 text-rose-700 border border-rose-200/80 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-900/60";
    }
    if (daysRemaining <= 30) {
      return "bg-blue-50 text-blue-700 border border-blue-200/80 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-900/60";
    }
    return "bg-zinc-100 text-zinc-600 border border-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700";
  }
  formatCredits(value) {
    if (value === null || value === void 0 || Number.isNaN(value))
      return "0";
    return CREDIT_FORMATTER.format(value);
  }
  formatDate(value) {
    if (!value)
      return "-";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "-" : date.toLocaleDateString();
  }
  _loadCoverage() {
    return __async(this, null, function* () {
      try {
        const [assets, rules] = yield Promise.all([
          this._fleetService.findAllAssets({ isActive: true }),
          firstValueFrom(this._fleetService.listWatchRules())
        ]);
        this.activeAssets.set(assets);
        const active = (rules.data ?? []).filter((rule) => rule.isActive !== false && !rule.unassigned);
        this.activeRules.set(active);
        const assetIdOf = (rule) => typeof rule.asset === "string" ? rule.asset : rule.asset?._id || null;
        const fleetWideRules = active.filter((rule) => !assetIdOf(rule) && !rule.group);
        const fleetCoversVehicles = fleetWideRules.some((rule) => VEHICLE_CHECK_TYPES.has(rule.checkType) || rule.checkType === "custom");
        const fleetCoversDrivers = fleetWideRules.some((rule) => DRIVER_CHECK_TYPES.has(rule.checkType) || rule.checkType === "custom");
        const byAsset = new Set(active.map(assetIdOf).filter(Boolean));
        const byGroup = new Set(active.map((rule) => rule.group).filter(Boolean));
        this.uncoveredAssets.set(assets.filter((asset) => {
          const isDriver = asset.type === "driver";
          const coveredByFleet = isDriver ? fleetCoversDrivers : fleetCoversVehicles;
          if (coveredByFleet)
            return false;
          if (asset._id && byAsset.has(asset._id))
            return false;
          if (asset.group && byGroup.has(asset.group))
            return false;
          return true;
        }));
      } catch (err) {
        console.error("[SmartFleet] coverage summary error", err);
        this.uncoveredAssets.set(null);
      }
    });
  }
  _computeReadinessFromAssets(assets) {
    let compliant = 0;
    let expiringSoon = 0;
    let grounded = 0;
    let unchecked = 0;
    let vehiclesActive = 0;
    let driversActive = 0;
    for (const asset of assets) {
      if (asset.type === "driver") {
        driversActive += 1;
      } else {
        vehiclesActive += 1;
      }
      const chips = assetCoverages(asset);
      const isGrounded = (asset.alertCounts?.critical ?? 0) > 0 || chips.some((chip) => chip.tone === "expired");
      const isExpiringSoon = (asset.alertCounts?.warning ?? 0) > 0 || chips.some((chip) => chip.tone === "due");
      const hasExtraDelta = asset.type !== "driver" && Boolean(asset.lastKnownState?.["ownership"]?.checkedAt || asset.lastKnownState?.["claims"]?.checkedAt);
      if (!isGrounded && !isExpiringSoon && !hasExtraDelta && chips.every((chip) => chip.tone === "unknown")) {
        unchecked += 1;
      } else if (isGrounded) {
        grounded += 1;
      } else if (isExpiringSoon) {
        expiringSoon += 1;
      } else {
        compliant += 1;
      }
    }
    const total = assets.length;
    const checked = compliant + expiringSoon + grounded;
    const scorePercent = total > 0 && checked > 0 ? Math.round((compliant + expiringSoon) / total * 100) : null;
    return {
      compliant,
      expiringSoon,
      grounded,
      unchecked,
      scorePercent,
      vehiclesActive,
      driversActive
    };
  }
  _computeReadinessFromDashboard(data) {
    const total = data?.assets?.active ?? 0;
    const entries = data?.expiringSoon?.entries ?? [];
    const groundedIds = /* @__PURE__ */ new Set();
    const expiringIds = /* @__PURE__ */ new Set();
    const seenDrivers = /* @__PURE__ */ new Set();
    for (const entry of entries) {
      if (entry.asset && (entry.type === "driver" || entry.checkType === "driver_license" || entry.checkType === "driver_fines")) {
        seenDrivers.add(entry.asset);
      }
      if (!entry.asset)
        continue;
      if (entry.daysRemaining < 0) {
        groundedIds.add(entry.asset);
      } else if (entry.daysRemaining <= 30) {
        expiringIds.add(entry.asset);
      }
    }
    for (const id of groundedIds) {
      expiringIds.delete(id);
    }
    const grounded = Math.min(total, groundedIds.size);
    const expiringSoon = Math.min(Math.max(0, total - grounded), expiringIds.size);
    const remaining = Math.max(0, total - grounded - expiringSoon);
    const hasAnyChecks = (data?.spend?.totalChecks ?? 0) > 0 || entries.length > 0 || (data?.alerts?.openTotal ?? 0) > 0;
    const compliant = hasAnyChecks ? remaining : 0;
    const unchecked = hasAnyChecks ? 0 : remaining;
    const checked = compliant + expiringSoon + grounded;
    const scorePercent = total > 0 && checked > 0 ? Math.round((compliant + expiringSoon) / total * 100) : null;
    const driversActive = Math.min(total, seenDrivers.size);
    return {
      compliant,
      expiringSoon,
      grounded,
      unchecked,
      scorePercent,
      vehiclesActive: Math.max(0, total - driversActive),
      driversActive
    };
  }
  static {
    this.\u0275fac = function FleetDashboardComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _FleetDashboardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FleetDashboardComponent, selectors: [["fleet-dashboard"]], decls: 41, vars: 21, consts: [[1, "fleet-shell", "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "fleet-shell__header", "border-b", "border-zinc-200/80", "bg-white", "dark:border-zinc-800", "dark:bg-zinc-950"], [1, "mx-auto", "max-w-[1480px]", "px-5", "pt-5", "md:px-7", "md:pt-6"], ["aria-label", "Breadcrumb", 1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/home", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], ["aria-hidden", "true", 1, "!mx-1.5", "!h-4", "!w-4", "!text-[16px]", "text-zinc-400"], ["aria-current", "page", 1, "font-semibold", "text-zinc-900", "dark:text-white"], [1, "fleet-page-head", "mt-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-4", "pb-4"], [1, "min-w-0"], [1, "flex", "flex-wrap", "items-center", "gap-2.5"], [1, "text-xl", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white", "md:text-2xl"], ["topic", "smartFleetWebhooks"], [1, "mt-0.5", "truncate", "text-xs", "text-zinc-500", "dark:text-zinc-400", "sm:text-sm"], [1, "fleet-actions", "flex", "shrink-0", "flex-wrap", "items-center", "gap-2", "sm:w-auto"], ["type", "button", 1, "fleet-tactile-btn", "inline-flex", "min-h-[36px]", "items-center", "justify-center", "gap-1.5", "rounded-lg", "border", "border-indigo-200/90", "bg-indigo-50/90", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-indigo-800", "transition-colors", "hover:bg-indigo-100/80", "disabled:cursor-not-allowed", "disabled:opacity-60", "dark:border-indigo-800/70", "dark:bg-indigo-950/60", "dark:text-indigo-200", "dark:hover:bg-indigo-900/60", 3, "disabled"], ["routerLink", "/smart-fleet/assets", 1, "fleet-tactile-btn", "inline-flex", "min-h-[36px]", "items-center", "justify-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-zinc-700", "shadow-xs", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "queryParams"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-[16px]"], ["routerLink", "/smart-fleet/assets", 1, "fleet-tactile-btn", "inline-flex", "min-h-[36px]", "items-center", "justify-center", "gap-1.5", "rounded-lg", "bg-zinc-900", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "queryParams"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"], [1, "border-t", "border-zinc-100", "dark:border-zinc-800/80"], [3, "showCreditsChip"], [1, "fleet-shell__main", "flex", "flex-auto", "flex-col", "px-5", "pb-24", "pt-6", "md:px-7", "md:pt-7"], [1, "mx-auto", "flex", "w-full", "max-w-[1480px]", "flex-col", "gap-5"], ["aria-busy", "true", 1, "grid", "grid-cols-1", "gap-5", "lg:grid-cols-[minmax(0,1fr)_320px]"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-indigo-200/90", "bg-indigo-50/90", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "text-indigo-800", "dark:border-indigo-800/70", "dark:bg-indigo-950/60", "dark:text-indigo-200"], ["routerLink", "/add-credits", 1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-50", "px-2.5", "py-0.5", "text-[11px]", "font-medium", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-white", "hover:text-zinc-950", "dark:border-zinc-700/80", "dark:bg-zinc-900", "dark:text-zinc-300", "dark:hover:border-zinc-600", "dark:hover:text-white"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full", "bg-emerald-500"], ["aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "!text-[14px]", "text-zinc-500", "dark:text-zinc-400"], [1, "font-semibold", "tabular-nums", "text-zinc-900", "dark:text-white"], [1, "text-zinc-400", "dark:text-zinc-500"], [1, "text-zinc-600", "dark:text-zinc-300"], ["type", "button", 1, "fleet-tactile-btn", "inline-flex", "min-h-[36px]", "items-center", "justify-center", "gap-1.5", "rounded-lg", "border", "border-indigo-200/90", "bg-indigo-50/90", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-indigo-800", "transition-colors", "hover:bg-indigo-100/80", "disabled:cursor-not-allowed", "disabled:opacity-60", "dark:border-indigo-800/70", "dark:bg-indigo-950/60", "dark:text-indigo-200", "dark:hover:bg-indigo-900/60", 3, "click", "disabled"], ["diameter", "14"], [1, "flex", "min-w-0", "flex-col", "gap-5"], [1, "flex", "flex-col", "gap-5", "rounded-xl", "border", "border-zinc-200/85", "bg-white", "p-6", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "flex", "flex-col", "gap-2"], [1, "fleet-skeleton", "h-5", "w-48"], [1, "fleet-skeleton", "h-4", "w-72", "max-w-full"], [1, "flex", "flex-col", "items-center", "gap-6", "sm:flex-row"], [1, "fleet-skeleton", "h-36", "w-36", "shrink-0", "!rounded-full"], [1, "grid", "w-full", "grid-cols-2", "gap-3"], [1, "fleet-skeleton", "h-20", "!rounded-xl"], [1, "grid", "grid-cols-1", "gap-3", "md:grid-cols-3"], [1, "fleet-skeleton", "h-28", "!rounded-xl"], [1, "fleet-skeleton", "h-72", "!rounded-xl"], [1, "flex", "flex-col", "gap-5"], [1, "fleet-skeleton", "h-64", "!rounded-xl"], [1, "fleet-skeleton", "h-48", "!rounded-xl"], [1, "fleet-skeleton", "h-36", "!rounded-xl"], ["role", "status", 1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "rounded-xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "px-4", "py-3.5", "text-sm", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900"], [1, "grid", "grid-cols-1", "gap-5", "lg:grid-cols-[minmax(0,1fr)_320px]"], [1, "fleet-size-aware", "flex", "flex-col", "gap-5", "rounded-xl", "border", "border-zinc-200/85", "bg-white", "p-5", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90", "sm:p-6"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "text-base", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "text-zinc-500", "dark:text-zinc-400", "sm:text-sm"], [1, "inline-flex", "shrink-0", "items-center", "gap-1.5", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-50", "px-2.5", "py-1", "text-xs", "font-semibold", "tabular-nums", "text-zinc-800", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full", 3, "ngClass"], [1, "fleet-readiness-body"], ["role", "img", 1, "relative", "flex", "h-36", "w-36", "shrink-0", "items-center", "justify-center"], ["viewBox", "0 0 140 140", "aria-hidden", "true", 1, "h-full", "w-full"], ["cx", "70", "cy", "70", "fill", "none", "stroke-width", "5.5", 1, "stroke-zinc-200", "dark:stroke-zinc-800"], ["cx", "70", "cy", "70", "fill", "none", "stroke-width", "5.5", "stroke-linecap", "round", "transform", "rotate(-90 70 70)", "stroke", "currentColor", 1, "fleet-readiness-ring__progress", 3, "ngClass"], [1, "pointer-events-none", "absolute", "inset-0", "flex", "flex-col", "items-center", "justify-center", "px-4", "text-center"], [1, "text-3xl", "font-semibold", "tabular-nums", "tracking-tight", "text-zinc-900", "dark:text-white"], [1, "mt-0.5", "text-[11px]", "font-medium", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/smart-fleet/assets", 1, "fleet-card-interactive", "flex", "flex-col", "justify-between", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/60", "p-3.5", "transition-colors", "hover:border-zinc-300", "hover:bg-white", "dark:border-zinc-800", "dark:bg-zinc-950/60", "dark:hover:border-zinc-700", "dark:hover:bg-zinc-900", 3, "queryParams"], [1, "flex", "items-center", "gap-2"], ["aria-hidden", "true", 1, "h-2", "w-2", "rounded-full", "bg-emerald-500"], [1, "text-xs", "font-medium", "text-zinc-600", "dark:text-zinc-400"], [1, "mt-2.5", "text-2xl", "font-semibold", "tabular-nums", "text-zinc-900", "dark:text-white"], ["aria-hidden", "true", 1, "h-2", "w-2", "rounded-full", "bg-blue-500"], ["aria-hidden", "true", 1, "h-2", "w-2", "rounded-full", "bg-rose-500"], ["aria-hidden", "true", 1, "h-2", "w-2", "rounded-full", "bg-zinc-400", "dark:bg-zinc-500"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2.5", "border-t", "border-zinc-100", "pt-4", "dark:border-zinc-800"], [1, "flex", "flex-wrap", "items-center", "gap-2"], ["routerLink", "/smart-fleet/assets", 1, "fleet-tactile-btn", "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-2.5", "py-1", "text-xs", "font-medium", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "queryParams"], ["routerLink", "/smart-fleet/watch-rules", 1, "fleet-tactile-btn", "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-2.5", "py-1", "text-xs", "font-medium", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800"], ["routerLink", "/smart-fleet/alerts", 1, "fleet-tactile-btn", "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-2.5", "py-1", "text-xs", "font-medium", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800"], [1, "text-xs", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], ["aria-labelledby", "fleet-triage-title", 1, "rounded-xl", "border", "border-zinc-200/85", "bg-white", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "border-b", "border-zinc-100", "px-5", "py-3.5", "dark:border-zinc-800"], ["id", "fleet-triage-title", 1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "grid", "grid-cols-1", "gap-3", "p-4", "md:grid-cols-3"], ["type", "button", 1, "fleet-card-interactive", "flex", "items-start", "gap-3", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/55", "p-3.5", "text-left", "transition-colors", "hover:border-zinc-300", "hover:bg-white", "dark:border-zinc-800", "dark:bg-zinc-950/50", "dark:hover:border-zinc-700", "dark:hover:bg-zinc-900", 3, "click"], ["aria-hidden", "true", 1, "mt-1", "h-2.5", "w-2.5", "shrink-0", "rounded-full", 3, "ngClass"], [1, "text-xl", "font-semibold", "tabular-nums", "text-zinc-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "font-medium", "text-zinc-700", "dark:text-zinc-200"], [1, "mt-1", "text-[11px]", "font-semibold", "text-rose-600", "dark:text-rose-400"], ["routerLink", "/smart-fleet/watch-rules", 1, "fleet-card-interactive", "flex", "items-start", "gap-3", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/55", "p-3.5", "transition-colors", "hover:border-zinc-300", "hover:bg-white", "dark:border-zinc-800", "dark:bg-zinc-950/50", "dark:hover:border-zinc-700", "dark:hover:bg-zinc-900"], [1, "mt-1", "truncate", "text-[11px]", "font-medium", "text-blue-700", "dark:text-blue-400"], [1, "fleet-card-interactive", "flex", "items-start", "gap-3", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/55", "p-3.5", "transition-colors", "hover:border-zinc-300", "hover:bg-white", "dark:border-zinc-800", "dark:bg-zinc-950/50", "dark:hover:border-zinc-700", "dark:hover:bg-zinc-900", 3, "routerLink"], ["id", "fleet-expiring", "aria-labelledby", "fleet-expiring-title", 1, "flex", "scroll-mt-6", "flex-col", "overflow-hidden", "rounded-xl", "border", "border-zinc-200/85", "bg-white", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "border-b", "border-zinc-100", "px-5", "py-3.5", "dark:border-zinc-800"], ["id", "fleet-expiring-title", 1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], ["role", "group", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "border", "border-zinc-200/90", "bg-zinc-100/80", "p-0.5", "dark:border-zinc-700", "dark:bg-zinc-950"], ["type", "button", 1, "fleet-tactile-btn", "rounded-md", "px-2.5", "py-1", "text-xs", "font-semibold", "transition-colors", 3, "ngClass"], ["tabindex", "0", "role", "region", "aria-labelledby", "fleet-expiring-title", 1, "fleet-table-region"], [1, "flex", "flex-1", "flex-col", "items-center", "justify-center", "px-6", "py-12", "text-center"], [1, "flex", "flex-col", "gap-5", "lg:sticky", "lg:top-6", "lg:self-start"], ["aria-labelledby", "fleet-dispatch-gate-title", 1, "flex", "flex-col", "gap-3.5", "rounded-xl", "border", "border-zinc-200/85", "bg-white", "p-4", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "flex", "items-center", "justify-between", "gap-2"], ["id", "fleet-dispatch-gate-title", 1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], ["topic", "smartFleetWebhooks", "variant", "pill"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-50", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], [1, "text-xs", "leading-relaxed", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "flex-col", "divide-y", "divide-zinc-100", "rounded-lg", "border", "border-zinc-200/80", "bg-zinc-50/60", "dark:divide-zinc-800", "dark:border-zinc-800", "dark:bg-zinc-950/50"], [1, "flex", "items-center", "justify-between", "gap-2", "px-3", "py-2"], [1, "flex", "flex-col", "gap-2", "pt-0.5"], ["routerLink", "/smart-fleet/watch-rules", 1, "fleet-tactile-btn", "inline-flex", "min-h-[36px]", "w-full", "items-center", "justify-center", "gap-1.5", "rounded-lg", "bg-zinc-900", "px-3", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white"], ["routerLink", "/smart-fleet/alerts", 1, "fleet-tactile-btn", "inline-flex", "min-h-[36px]", "w-full", "items-center", "justify-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-2", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800"], ["aria-labelledby", "fleet-spend-title", 1, "flex", "flex-col", "gap-4", "rounded-xl", "border", "border-zinc-200/85", "bg-white", "p-4", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], ["id", "fleet-spend-title", 1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "rounded-md", "bg-zinc-100", "px-2", "py-0.5", "text-[11px]", "font-semibold", "tabular-nums", "text-zinc-600", "dark:bg-zinc-800", "dark:text-zinc-300"], [1, "mt-2", "flex", "items-baseline", "justify-between", "gap-2"], [1, "text-2xl", "font-semibold", "tabular-nums", "text-zinc-900", "dark:text-white"], [1, "text-[11px]", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "font-semibold", "text-zinc-800", "dark:text-zinc-200"], [1, "mt-3", "flex", "flex-col", "gap-1.5", "border-t", "border-zinc-100", "pt-3", "dark:border-zinc-800"], [1, "border-t", "border-zinc-100", "pt-3.5", "dark:border-zinc-800"], [1, "flex", "items-center", "justify-between", "gap-2", "text-xs"], [1, "font-medium", "text-zinc-600", "dark:text-zinc-400"], [1, "font-normal", "text-zinc-400"], [1, "mt-2", "h-1.5", "w-full", "overflow-hidden", "rounded-full", "bg-zinc-100", "dark:bg-zinc-800"], [1, "h-full", "rounded-full", "bg-zinc-900", "transition-all", "dark:bg-zinc-100"], [1, "mt-2", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-3", "flex", "flex-wrap", "items-center", "gap-3", "text-xs", "font-semibold"], ["routerLink", "/subscription-plans", 1, "text-zinc-900", "underline", "decoration-zinc-300", "underline-offset-4", "transition-colors", "hover:decoration-zinc-900", "dark:text-zinc-100", "dark:decoration-zinc-700", "dark:hover:decoration-zinc-100", 3, "queryParams"], ["aria-hidden", "true", 1, "text-zinc-300", "dark:text-zinc-700"], ["routerLink", "/add-credits", 1, "text-zinc-600", "underline", "decoration-zinc-300", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "dark:text-zinc-400", "dark:decoration-zinc-700", "dark:hover:text-white"], [1, "flex", "flex-col", "gap-3", "rounded-xl", "border", "border-zinc-200/85", "bg-white", "p-4", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "flex", "items-start", "gap-3"], ["aria-hidden", "true", 1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/80", "bg-zinc-50", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], [1, "!h-4.5", "!w-4.5", "!text-[18px]"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-50", "px-2", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-wide", "text-zinc-600", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-300"], [1, "mt-1.5", "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], ["routerLink", "/smart-fleet/live-demo", 1, "fleet-tactile-btn", "inline-flex", "min-h-[36px]", "w-full", "items-center", "justify-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-zinc-50", "px-3.5", "py-2", "text-xs", "font-semibold", "text-zinc-900", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-100", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-100", "dark:hover:bg-zinc-700"], [1, "flex", "min-w-0", "items-center", "gap-3"], ["aria-hidden", "true", 1, "flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-lg", "bg-gradient-to-br", "from-blue-600", "to-indigo-600", "text-white", "shadow-xs"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white"], [1, "text-sm", "font-medium", "text-indigo-950", "dark:text-indigo-100"], ["routerLink", "/add-credits", 1, "fleet-tactile-btn", "inline-flex", "shrink-0", "items-center", "gap-1", "rounded-lg", "bg-zinc-900", "px-3", "py-1.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white"], ["aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "!text-[14px]", "!text-white", "dark:!text-zinc-900"], ["type", "button", 1, "fleet-tactile-btn", "rounded-md", "px-2.5", "py-1", "text-xs", "font-semibold", "transition-colors", 3, "click", "ngClass"], [1, "w-full", "border-collapse", "text-left", "text-sm"], [1, "sr-only"], [1, "border-b", "border-zinc-200/80", "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:border-zinc-800", "dark:text-zinc-400"], ["scope", "col", 1, "fleet-sticky-cell", "px-5", "py-2.5"], ["scope", "col", 1, "px-4", "py-2.5"], ["scope", "col", 1, "px-5", "py-2.5", "text-right"], [1, "divide-y", "divide-zinc-100", "dark:divide-zinc-800/80"], [1, "transition-colors", "hover:bg-zinc-50/80", "dark:hover:bg-zinc-800/40"], ["scope", "row", 1, "fleet-sticky-cell", "px-5", "py-3", "font-medium"], [1, "group", "inline-flex", "items-center", "gap-2", "rounded-lg", 3, "routerLink"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-[16px]", "shrink-0", "text-zinc-400", "group-hover:text-zinc-900", "dark:text-zinc-500", "dark:group-hover:text-white"], [1, "rounded-md", "border", "border-zinc-200/80", "bg-zinc-50", "px-2", "py-0.5", "font-mono", "text-xs", "font-semibold", "text-zinc-900", "transition-colors", "group-hover:border-zinc-300", "group-hover:bg-zinc-100", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-100"], [1, "px-4", "py-3", "text-xs", "text-zinc-700", "dark:text-zinc-300"], [1, "block", "max-w-[14rem]", "truncate"], [1, "px-4", "py-3"], [1, "inline-flex", "items-center", "rounded-md", "bg-zinc-100", "px-2", "py-0.5", "text-xs", "font-medium", "text-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-300"], [1, "px-4", "py-3", "tabular-nums", "text-xs", "text-zinc-600", "dark:text-zinc-400"], [1, "px-5", "py-3", "text-right"], [1, "inline-flex", "items-center", "rounded-full", "px-2", "py-0.5", "text-[11px]", "font-semibold", "tabular-nums", 3, "ngClass"], [1, "flex", "h-11", "w-11", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-50", "text-zinc-600", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-300"], ["aria-hidden", "true", 1, "!h-5", "!w-5", "!text-[20px]"], [1, "mt-3.5", "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-1", "max-w-md", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "fleet-tactile-btn", "mt-4", "inline-flex", "min-h-[34px]", "items-center", "gap-1.5", "rounded-lg", "bg-zinc-900", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "disabled:opacity-60", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click", "disabled"], [1, "flex", "min-w-0", "items-center", "gap-2"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "shrink-0", "rounded-full", 3, "ngClass"], [1, "truncate", "text-xs", "font-medium", "text-zinc-800", "dark:text-zinc-200"], [1, "font-mono", "text-[10px]", "text-zinc-500", "dark:text-zinc-400"], [1, "shrink-0", "rounded-full", "px-2", "py-0.5", "text-[11px]", "font-semibold", "tabular-nums", 3, "ngClass"], [1, "flex", "items-center", "justify-between", "text-xs"], [1, "text-zinc-600", "dark:text-zinc-400"], [1, "font-normal", "text-zinc-400", "dark:text-zinc-500"]], template: function FleetDashboardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "nav", 3)(4, "a", 4);
        \u0275\u0275text(5, " Verifik ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "mat-icon", 5);
        \u0275\u0275text(7, " chevron_right ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "span", 6);
        \u0275\u0275text(9, " SmartFleet ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "div", 7)(11, "div", 8)(12, "div", 9)(13, "h1", 10);
        \u0275\u0275text(14);
        \u0275\u0275pipe(15, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275element(16, "verifik-docs-link", 11);
        \u0275\u0275template(17, FleetDashboardComponent_Conditional_17_Template, 2, 1);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "p", 12);
        \u0275\u0275text(19);
        \u0275\u0275pipe(20, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(21, "div", 13);
        \u0275\u0275template(22, FleetDashboardComponent_Conditional_22_Template, 3, 2, "button", 14);
        \u0275\u0275elementStart(23, "a", 15)(24, "mat-icon", 16);
        \u0275\u0275text(25, "person_add");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "span");
        \u0275\u0275text(27);
        \u0275\u0275pipe(28, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(29, "a", 17)(30, "mat-icon", 18);
        \u0275\u0275text(31, "add");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(32, "span");
        \u0275\u0275text(33);
        \u0275\u0275pipe(34, "transloco");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(35, "div", 19);
        \u0275\u0275element(36, "fleet-nav", 20);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(37, "main", 21)(38, "div", 22);
        \u0275\u0275template(39, FleetDashboardComponent_Conditional_39_Template, 23, 3, "div", 23)(40, FleetDashboardComponent_Conditional_40_Template, 253, 187);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        let tmp_1_0;
        let tmp_10_0;
        \u0275\u0275advance(14);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 11, "smartFleet.title"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275conditional((tmp_1_0 = ctx.dashboard()) ? 17 : -1, tmp_1_0);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(20, 13, "smartFleet.subtitle"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.showSandboxDemoCta() ? 22 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(19, _c0));
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(28, 15, "smartFleet.drivers.addDriver"));
        \u0275\u0275advance(2);
        \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(20, _c1));
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(34, 17, "smartFleet.assets.addAsset"));
        \u0275\u0275advance(3);
        \u0275\u0275property("showCreditsChip", false);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.isLoading() && !ctx.dashboard() ? 39 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_10_0 = ctx.dashboard()) ? 40 : -1, tmp_10_0);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      DecimalPipe,
      TranslocoModule,
      TranslocoPipe,
      RouterModule,
      RouterLink,
      MatIconModule,
      MatIcon,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSnackBarModule,
      MatTooltipModule,
      FleetNavComponent,
      VerifikDocsLinkComponent
    ], styles: ["/* angular:styles/component:scss;5e4364c768e58eb23b3ae62203f2cf511761bc7d6f8e685845daacac3b2ad452;/private/tmp/verifik-sync-dev/frontend/src/app/modules/smart-fleet/dashboard/fleet-dashboard.component.ts */\nfleet-dashboard {\n  display: block;\n}\nfleet-dashboard .mat-mdc-progress-spinner {\n  --mdc-circular-progress-active-indicator-color: currentColor;\n}\nfleet-dashboard .fleet-readiness-body {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1.25rem;\n}\n@supports not (container-type: inline-size) {\n  @media (min-width: 640px) {\n    fleet-dashboard .fleet-readiness-body {\n      display: grid;\n      grid-template-columns: auto minmax(0, 1fr);\n      align-items: center;\n      gap: 1.5rem;\n    }\n  }\n}\n@container (min-width: 520px) {\n  fleet-dashboard .fleet-readiness-body {\n    display: grid;\n    grid-template-columns: auto minmax(0, 1fr);\n    align-items: center;\n    gap: 1.5rem;\n  }\n}\n@media (prefers-reduced-motion: no-preference) {\n  fleet-dashboard .fleet-readiness-ring__progress {\n    transition: stroke-dashoffset 680ms cubic-bezier(0.16, 1, 0.3, 1), color 240ms ease;\n  }\n}\nfleet-dashboard .fleet-table-region {\n  max-block-size: min(440px, 65vh);\n}\nfleet-dashboard .fleet-table-region tbody tr:hover .fleet-sticky-cell {\n  background-color: var(--fleet-surface-muted);\n}\n@container (width < 560px) {\n  fleet-dashboard .fleet-table-region {\n    max-block-size: none;\n  }\n  fleet-dashboard .fleet-table-region table,\n  fleet-dashboard .fleet-table-region tbody,\n  fleet-dashboard .fleet-table-region tr,\n  fleet-dashboard .fleet-table-region th,\n  fleet-dashboard .fleet-table-region td {\n    display: block;\n    width: 100%;\n  }\n  fleet-dashboard .fleet-table-region thead {\n    display: none;\n  }\n  fleet-dashboard .fleet-table-region tbody {\n    padding: 0.75rem;\n  }\n  fleet-dashboard .fleet-table-region tbody tr {\n    margin-block-end: 0.75rem;\n    overflow: hidden;\n    border: 1px solid var(--fleet-border);\n    border-radius: 0.75rem;\n    background-color: var(--fleet-surface);\n  }\n  fleet-dashboard .fleet-table-region tbody tr:last-child {\n    margin-block-end: 0;\n  }\n  fleet-dashboard .fleet-table-region tbody th[scope=row] {\n    position: sticky;\n    inset-block-start: 0;\n    inset-inline-start: auto;\n    z-index: 2;\n    border-block-end: 1px solid var(--fleet-border);\n    background-color: var(--fleet-surface-muted);\n    padding: 0.625rem 0.875rem;\n  }\n  fleet-dashboard .fleet-table-region tbody td {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.75rem;\n    padding: 0.5rem 0.875rem;\n    text-align: right;\n  }\n  fleet-dashboard .fleet-table-region tbody td::before {\n    content: attr(data-label);\n    font-size: 0.75rem;\n    font-weight: 500;\n    color: var(--fleet-text-muted);\n    text-align: left;\n  }\n}\n/*# sourceMappingURL=fleet-dashboard.component.css.map */\n"], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FleetDashboardComponent, [{
    type: Component,
    args: [{ selector: "fleet-dashboard", standalone: true, imports: [
      CommonModule,
      TranslocoModule,
      RouterModule,
      MatIconModule,
      MatProgressSpinnerModule,
      MatSnackBarModule,
      MatTooltipModule,
      FleetNavComponent,
      VerifikDocsLinkComponent
    ], encapsulation: ViewEncapsulation.None, template: `<div class="fleet-shell flex min-h-screen min-w-0 flex-auto flex-col bg-[#FAFAFA] dark:bg-zinc-950">
    <!-- Unified Monochrome Command Header -->
    <header class="fleet-shell__header border-b border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div class="mx-auto max-w-[1480px] px-5 pt-5 md:px-7 md:pt-6">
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
                <mat-icon class="!mx-1.5 !h-4 !w-4 !text-[16px] text-zinc-400" aria-hidden="true">
                    chevron_right
                </mat-icon>
                <span class="font-semibold text-zinc-900 dark:text-white" aria-current="page">
                    SmartFleet
                </span>
            </nav>

            <!-- Title + Contextual Docs + Compact Credit Pill + CTAs -->
            <div class="fleet-page-head mt-4 flex flex-wrap items-center justify-between gap-4 pb-4">
                <div class="min-w-0">
                    <div class="flex flex-wrap items-center gap-2.5">
                        <h1 class="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white md:text-2xl">
                            {{ 'smartFleet.title' | transloco }}
                        </h1>
                        <verifik-docs-link topic="smartFleetWebhooks" />

                        @if (dashboard(); as data) {
                            @if (isSandboxMode()) {
                                <span
                                    class="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/90 bg-indigo-50/90 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-800 dark:border-indigo-800/70 dark:bg-indigo-950/60 dark:text-indigo-200"
                                >
                                    <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true"></span>
                                    {{ 'smartFleet.sandbox.badge' | transloco }}
                                </span>
                            } @else {
                                <a
                                    routerLink="/add-credits"
                                    class="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-white hover:text-zinc-950 dark:border-zinc-700/80 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white"
                                >
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px] text-zinc-500 dark:text-zinc-400" aria-hidden="true">
                                        account_balance_wallet
                                    </mat-icon>
                                    <span class="font-semibold tabular-nums text-zinc-900 dark:text-white">
                                        {{ (runway()?.balance ?? 0) | number:'1.0-2' }}
                                    </span>
                                    <span class="text-zinc-400 dark:text-zinc-500">\xB7</span>
                                    <span class="text-zinc-600 dark:text-zinc-300">
                                        {{ billing()?.tierLabel || plan()?.name || 'Pay-as-you-go' }}
                                    </span>
                                </a>
                            }
                        }
                    </div>
                    <p class="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm">
                        {{ 'smartFleet.subtitle' | transloco }}
                    </p>
                </div>

                <div class="fleet-actions flex shrink-0 flex-wrap items-center gap-2 sm:w-auto">
                    @if (showSandboxDemoCta()) {
                        <button
                            type="button"
                            (click)="loadSandboxDemo()"
                            [disabled]="isSeedingDemo()"
                            class="fleet-tactile-btn inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border border-indigo-200/90 bg-indigo-50/90 px-3.5 py-1.5 text-xs font-semibold text-indigo-800 transition-colors hover:bg-indigo-100/80 disabled:cursor-not-allowed disabled:opacity-60 dark:border-indigo-800/70 dark:bg-indigo-950/60 dark:text-indigo-200 dark:hover:bg-indigo-900/60"
                        >
                            @if (isSeedingDemo()) {
                                <mat-spinner diameter="14"></mat-spinner>
                                <span>{{ 'smartFleet.sandbox.loadingDemo' | transloco }}</span>
                            } @else {
                                <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">bolt</mat-icon>
                                <span>{{ 'smartFleet.sandbox.loadDemo' | transloco }}</span>
                            }
                        </button>
                    }

                    <a
                        routerLink="/smart-fleet/assets"
                        [queryParams]="{ type: 'driver', add: 1 }"
                        class="fleet-tactile-btn inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">person_add</mat-icon>
                        <span>{{ 'smartFleet.drivers.addDriver' | transloco }}</span>
                    </a>

                    <a
                        routerLink="/smart-fleet/assets"
                        [queryParams]="{ type: 'vehicle', add: 1 }"
                        class="fleet-tactile-btn inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900" aria-hidden="true">add</mat-icon>
                        <span>{{ 'smartFleet.assets.addAsset' | transloco }}</span>
                    </a>
                </div>
            </div>

            <!-- Integrated Tablist -->
            <div class="border-t border-zinc-100 dark:border-zinc-800/80">
                <fleet-nav [showCreditsChip]="false" />
            </div>
        </div>
    </header>

    <!-- Main 2-Column Executive Workspace -->
    <main class="fleet-shell__main flex flex-auto flex-col px-5 pb-24 pt-6 md:px-7 md:pt-7">
        <div class="mx-auto flex w-full max-w-[1480px] flex-col gap-5">
            @if (isLoading() && !dashboard()) {
                <!-- Structured skeleton matching the 2-column executive layout -->
                <div
                    class="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_320px]"
                    aria-busy="true"
                    [attr.aria-label]="'smartFleet.dashboard.readinessNoData' | transloco"
                >
                    <div class="flex min-w-0 flex-col gap-5">
                        <div class="flex flex-col gap-5 rounded-xl border border-zinc-200/85 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/90">
                            <div class="flex flex-col gap-2">
                                <div class="fleet-skeleton h-5 w-48"></div>
                                <div class="fleet-skeleton h-4 w-72 max-w-full"></div>
                            </div>
                            <div class="flex flex-col items-center gap-6 sm:flex-row">
                                <div class="fleet-skeleton h-36 w-36 shrink-0 !rounded-full"></div>
                                <div class="grid w-full grid-cols-2 gap-3">
                                    <div class="fleet-skeleton h-20 !rounded-xl"></div>
                                    <div class="fleet-skeleton h-20 !rounded-xl"></div>
                                    <div class="fleet-skeleton h-20 !rounded-xl"></div>
                                    <div class="fleet-skeleton h-20 !rounded-xl"></div>
                                </div>
                            </div>
                        </div>
                        <div class="grid grid-cols-1 gap-3 md:grid-cols-3">
                            <div class="fleet-skeleton h-28 !rounded-xl"></div>
                            <div class="fleet-skeleton h-28 !rounded-xl"></div>
                            <div class="fleet-skeleton h-28 !rounded-xl"></div>
                        </div>
                        <div class="fleet-skeleton h-72 !rounded-xl"></div>
                    </div>
                    <div class="flex flex-col gap-5">
                        <div class="fleet-skeleton h-64 !rounded-xl"></div>
                        <div class="fleet-skeleton h-48 !rounded-xl"></div>
                        <div class="fleet-skeleton h-36 !rounded-xl"></div>
                    </div>
                </div>
            }

            @if (dashboard(); as data) {
                <!-- Low runway notice (Indigo/Blue Gradient Alert \u2014 zero amber/yellow) -->
                @if (isRunwayLow()) {
                    <div
                        class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-4 py-3.5 text-sm dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900"
                        role="status"
                    >
                        <div class="flex min-w-0 items-center gap-3">
                            <span
                                class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-xs"
                                aria-hidden="true"
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px] !text-white">account_balance_wallet</mat-icon>
                            </span>
                            <span class="text-sm font-medium text-indigo-950 dark:text-indigo-100">
                                {{
                                    'smartFleet.dashboard.runwayWarning'
                                        | transloco: { days: roundedRunwayDays() ?? 0 }
                                }}
                            </span>
                        </div>
                        <a
                            routerLink="/add-credits"
                            class="fleet-tactile-btn inline-flex shrink-0 items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                        >
                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px] !text-white dark:!text-zinc-900" aria-hidden="true">add</mat-icon>
                            <span>{{ 'smartFleet.dashboard.addCredits' | transloco }}</span>
                        </a>
                    </div>
                }

                <div class="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
                    <!-- LEFT PRIMARY COLUMN -->
                    <div class="flex min-w-0 flex-col gap-5">
                        <!-- 1. Fleet Readiness & Monochrome Telemetry Card -->
                        <section
                            class="fleet-size-aware flex flex-col gap-5 rounded-xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90 sm:p-6"
                            [attr.aria-label]="'smartFleet.dashboard.snapshotTitle' | transloco"
                        >
                            <div class="flex flex-wrap items-start justify-between gap-3">
                                <div class="min-w-0">
                                    <h2 class="text-base font-semibold text-zinc-900 dark:text-white">
                                        {{ 'smartFleet.dashboard.readinessTitle' | transloco }}
                                    </h2>
                                    <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm">
                                        {{ 'smartFleet.dashboard.readinessSubtitle' | transloco }}
                                    </p>
                                </div>

                                <span
                                    class="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-zinc-200/90 bg-zinc-50 px-2.5 py-1 text-xs font-semibold tabular-nums text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                >
                                    <span
                                        class="h-1.5 w-1.5 rounded-full"
                                        [ngClass]="
                                            readiness().scorePercent === null
                                                ? 'bg-zinc-400'
                                                : (readiness().scorePercent ?? 0) >= 80
                                                  ? 'bg-emerald-500'
                                                  : (readiness().scorePercent ?? 0) >= 50
                                                    ? 'bg-blue-500'
                                                    : 'bg-rose-500'
                                        "
                                        aria-hidden="true"
                                    ></span>
                                    @if (readiness().scorePercent !== null) {
                                        {{
                                            'smartFleet.dashboard.readinessScore'
                                                | transloco: { percent: readiness().scorePercent }
                                        }}
                                    } @else {
                                        {{ 'smartFleet.dashboard.readinessNoData' | transloco }}
                                    }
                                </span>
                            </div>

                            <div class="fleet-readiness-body">
                                <!-- Thin Monochrome Architectural Readiness SVG Ring -->
                                <div
                                    class="relative flex h-36 w-36 shrink-0 items-center justify-center"
                                    role="img"
                                    [attr.aria-label]="
                                        readiness().scorePercent !== null
                                            ? ('smartFleet.dashboard.readinessScore'
                                              | transloco: { percent: readiness().scorePercent })
                                            : ('smartFleet.dashboard.readinessNoData' | transloco)
                                    "
                                >
                                    <svg
                                        class="h-full w-full"
                                        viewBox="0 0 140 140"
                                        aria-hidden="true"
                                    >
                                        <circle
                                            cx="70"
                                            cy="70"
                                            [attr.r]="ringRadius"
                                            fill="none"
                                            stroke-width="5.5"
                                            class="stroke-zinc-200 dark:stroke-zinc-800"
                                        />
                                        <circle
                                            cx="70"
                                            cy="70"
                                            [attr.r]="ringRadius"
                                            fill="none"
                                            stroke-width="5.5"
                                            stroke-linecap="round"
                                            transform="rotate(-90 70 70)"
                                            stroke="currentColor"
                                            class="fleet-readiness-ring__progress"
                                            [ngClass]="ringToneClass()"
                                            [attr.stroke-dasharray]="ringCircumference"
                                            [attr.stroke-dashoffset]="ringDashOffset()"
                                        />
                                    </svg>

                                    <div class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
                                        <span class="text-3xl font-semibold tabular-nums tracking-tight text-zinc-900 dark:text-white">
                                            {{
                                                readiness().scorePercent !== null
                                                    ? readiness().scorePercent + '%'
                                                    : '\u2014'
                                            }}
                                        </span>
                                        <span class="mt-0.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                                            {{
                                                (readiness().scorePercent !== null
                                                    ? 'smartFleet.dashboard.readinessCompliant'
                                                    : 'smartFleet.dashboard.readinessNoData'
                                                ) | transloco
                                            }}
                                        </span>
                                    </div>
                                </div>

                                <!-- 4 Monochrome Metric Tiles with Semantic Status Dots -->
                                <div class="grid w-full grid-cols-2 gap-3">
                                    <a
                                        routerLink="/smart-fleet/assets"
                                        [queryParams]="{ coverage: 'valid' }"
                                        class="fleet-card-interactive flex flex-col justify-between rounded-xl border border-zinc-200/85 bg-zinc-50/60 p-3.5 transition-colors hover:border-zinc-300 hover:bg-white dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
                                    >
                                        <div class="flex items-center gap-2">
                                            <span class="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
                                            <span class="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                                                {{ 'smartFleet.dashboard.readinessCompliant' | transloco }}
                                            </span>
                                        </div>
                                        <span class="mt-2.5 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                                            {{ readiness().compliant }}
                                        </span>
                                    </a>

                                    <a
                                        routerLink="/smart-fleet/assets"
                                        [queryParams]="{ coverage: 'due' }"
                                        class="fleet-card-interactive flex flex-col justify-between rounded-xl border border-zinc-200/85 bg-zinc-50/60 p-3.5 transition-colors hover:border-zinc-300 hover:bg-white dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
                                    >
                                        <div class="flex items-center gap-2">
                                            <span class="h-2 w-2 rounded-full bg-blue-500" aria-hidden="true"></span>
                                            <span class="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                                                {{ 'smartFleet.dashboard.readinessExpiringSoon' | transloco }}
                                            </span>
                                        </div>
                                        <span class="mt-2.5 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                                            {{ readiness().expiringSoon }}
                                        </span>
                                    </a>

                                    <a
                                        routerLink="/smart-fleet/assets"
                                        [queryParams]="{ coverage: 'expired' }"
                                        class="fleet-card-interactive flex flex-col justify-between rounded-xl border border-zinc-200/85 bg-zinc-50/60 p-3.5 transition-colors hover:border-zinc-300 hover:bg-white dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
                                    >
                                        <div class="flex items-center gap-2">
                                            <span class="h-2 w-2 rounded-full bg-rose-500" aria-hidden="true"></span>
                                            <span class="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                                                {{ 'smartFleet.dashboard.readinessGrounded' | transloco }}
                                            </span>
                                        </div>
                                        <span class="mt-2.5 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                                            {{ readiness().grounded }}
                                        </span>
                                    </a>

                                    <a
                                        routerLink="/smart-fleet/assets"
                                        [queryParams]="{ coverage: 'unknown' }"
                                        class="fleet-card-interactive flex flex-col justify-between rounded-xl border border-zinc-200/85 bg-zinc-50/60 p-3.5 transition-colors hover:border-zinc-300 hover:bg-white dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
                                    >
                                        <div class="flex items-center gap-2">
                                            <span class="h-2 w-2 rounded-full bg-zinc-400 dark:bg-zinc-500" aria-hidden="true"></span>
                                            <span class="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                                                {{ 'smartFleet.dashboard.readinessUnchecked' | transloco }}
                                            </span>
                                        </div>
                                        <span class="mt-2.5 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                                            {{ readiness().unchecked }}
                                        </span>
                                    </a>
                                </div>
                            </div>

                            <!-- Compact Operational Telemetry Bar -->
                            <div class="flex flex-wrap items-center justify-between gap-2.5 border-t border-zinc-100 pt-4 dark:border-zinc-800">
                                <div class="flex flex-wrap items-center gap-2">
                                    <a
                                        routerLink="/smart-fleet/assets"
                                        [queryParams]="{ type: 'vehicle' }"
                                        class="fleet-tactile-btn inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                    >
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px] text-zinc-500 dark:text-zinc-400" aria-hidden="true">
                                            directions_car
                                        </mat-icon>
                                        <span class="font-semibold tabular-nums text-zinc-900 dark:text-white">
                                            {{ readiness().vehiclesActive }}
                                        </span>
                                        <span>{{ 'smartFleet.drivers.tabVehicles' | transloco }}</span>
                                    </a>

                                    <a
                                        routerLink="/smart-fleet/assets"
                                        [queryParams]="{ type: 'driver' }"
                                        class="fleet-tactile-btn inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                    >
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px] text-zinc-500 dark:text-zinc-400" aria-hidden="true">
                                            badge
                                        </mat-icon>
                                        <span class="font-semibold tabular-nums text-zinc-900 dark:text-white">
                                            {{ readiness().driversActive }}
                                        </span>
                                        <span>{{ 'smartFleet.drivers.tabDrivers' | transloco }}</span>
                                    </a>

                                    <a
                                        routerLink="/smart-fleet/watch-rules"
                                        class="fleet-tactile-btn inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                    >
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px] text-zinc-500 dark:text-zinc-400" aria-hidden="true">
                                            rule
                                        </mat-icon>
                                        <span class="font-semibold tabular-nums text-zinc-900 dark:text-white">
                                            {{ data.rules.active }}
                                        </span>
                                        <span>{{ 'smartFleet.dashboard.activeRules' | transloco }}</span>
                                    </a>

                                    <a
                                        routerLink="/smart-fleet/alerts"
                                        class="fleet-tactile-btn inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                    >
                                        <span
                                            class="h-1.5 w-1.5 rounded-full"
                                            [ngClass]="
                                                data.alerts.severity.open.critical > 0
                                                    ? 'bg-rose-500'
                                                    : data.alerts.openTotal > 0
                                                      ? 'bg-blue-500'
                                                      : 'bg-emerald-500'
                                            "
                                            aria-hidden="true"
                                        ></span>
                                        <span class="font-semibold tabular-nums text-zinc-900 dark:text-white">
                                            {{ data.alerts.openTotal }}
                                        </span>
                                        <span>{{ 'smartFleet.dashboard.openAlerts' | transloco }}</span>
                                    </a>
                                </div>

                                <span class="text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                                    {{
                                        'smartFleet.dashboard.projectedMonthly'
                                            | transloco: { credits: formattedProjectedMonthly() }
                                    }}
                                </span>
                            </div>
                        </section>

                        <!-- 2. Priority Risk Triage Strip -->
                        <section
                            class="rounded-xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                            aria-labelledby="fleet-triage-title"
                        >
                            <div class="border-b border-zinc-100 px-5 py-3.5 dark:border-zinc-800">
                                <h2 id="fleet-triage-title" class="text-sm font-semibold text-zinc-900 dark:text-white">
                                    {{ 'smartFleet.dashboard.weekTitle' | transloco }}
                                </h2>
                                <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                    {{ 'smartFleet.dashboard.weekHint' | transloco }}
                                </p>
                            </div>

                            <div class="grid grid-cols-1 gap-3 p-4 md:grid-cols-3">
                                <!-- Tile 1: Due within 7 days / Already expired -->
                                <button
                                    type="button"
                                    (click)="scrollToExpiring()"
                                    class="fleet-card-interactive flex items-start gap-3 rounded-xl border border-zinc-200/85 bg-zinc-50/55 p-3.5 text-left transition-colors hover:border-zinc-300 hover:bg-white dark:border-zinc-800 dark:bg-zinc-950/50 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
                                >
                                    <span
                                        class="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
                                        [ngClass]="dueThisWeek().length ? 'bg-rose-500' : 'bg-emerald-500'"
                                        aria-hidden="true"
                                    ></span>
                                    <div class="min-w-0">
                                        <p class="text-xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                                            {{ dueThisWeek().length }}
                                        </p>
                                        <p class="mt-0.5 text-xs font-medium text-zinc-700 dark:text-zinc-200">
                                            {{ 'smartFleet.dashboard.weekDue' | transloco }}
                                        </p>
                                        @if (expiredCount()) {
                                            <p class="mt-1 text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                                                {{
                                                    'smartFleet.dashboard.weekExpired'
                                                        | transloco: { count: expiredCount() }
                                                }}
                                            </p>
                                        }
                                    </div>
                                </button>

                                <!-- Tile 2: Active assets without monitoring rules -->
                                <a
                                    routerLink="/smart-fleet/watch-rules"
                                    class="fleet-card-interactive flex items-start gap-3 rounded-xl border border-zinc-200/85 bg-zinc-50/55 p-3.5 transition-colors hover:border-zinc-300 hover:bg-white dark:border-zinc-800 dark:bg-zinc-950/50 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
                                >
                                    <span
                                        class="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
                                        [ngClass]="uncoveredAssets()?.length ? 'bg-blue-500' : 'bg-emerald-500'"
                                        aria-hidden="true"
                                    ></span>
                                    <div class="min-w-0">
                                        <p class="text-xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                                            {{ uncoveredAssets()?.length ?? '\u2014' }}
                                        </p>
                                        <p class="mt-0.5 text-xs font-medium text-zinc-700 dark:text-zinc-200">
                                            {{ 'smartFleet.dashboard.weekNoRules' | transloco }}
                                        </p>
                                        @if (uncoveredAssets()?.length) {
                                            <p class="mt-1 truncate text-[11px] font-medium text-blue-700 dark:text-blue-400">
                                                {{ uncoveredLabel() }}
                                            </p>
                                        }
                                    </div>
                                </a>

                                <!-- Tile 3: Credit shortfall or Configure monitoring (routes to /smart-fleet/watch-rules, never /subscription-plans) -->
                                <a
                                    [routerLink]="creditShortfall() ? '/add-credits' : '/smart-fleet/watch-rules'"
                                    class="fleet-card-interactive flex items-start gap-3 rounded-xl border border-zinc-200/85 bg-zinc-50/55 p-3.5 transition-colors hover:border-zinc-300 hover:bg-white dark:border-zinc-800 dark:bg-zinc-950/50 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
                                >
                                    <span
                                        class="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
                                        [ngClass]="
                                            creditShortfall()
                                                ? 'bg-rose-500'
                                                : data.rules.active > 0
                                                  ? 'bg-emerald-500'
                                                  : 'bg-blue-500'
                                        "
                                        aria-hidden="true"
                                    ></span>
                                    <div class="min-w-0">
                                        <p class="text-xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                                            @if (creditShortfall()) {
                                                {{ creditShortfall() | number:'1.0-2' }}
                                            } @else if (data.rules.active > 0) {
                                                {{ 'smartFleet.dashboard.weekCreditsOk' | transloco }}
                                            } @else {
                                                {{ tr('smartFleet.dashboard.configureMonitoring', 'Configure monitoring') }}
                                            }
                                        </p>
                                        <p class="mt-0.5 text-xs font-medium text-zinc-700 dark:text-zinc-200">
                                            @if (isSandboxMode() && data.rules.active > 0) {
                                                {{ 'smartFleet.dashboard.runwaySandbox' | transloco }}
                                            } @else if (creditShortfall()) {
                                                {{
                                                    'smartFleet.dashboard.weekCreditsShort'
                                                        | transloco: { credits: formattedProjectedMonthly() }
                                                }}
                                            } @else if (data.rules.active > 0) {
                                                {{
                                                    'smartFleet.dashboard.weekCreditsEnough'
                                                        | transloco: { credits: formattedProjectedMonthly() }
                                                }}
                                            } @else {
                                                {{ 'smartFleet.dashboard.noMonitoringYet' | transloco }}
                                            }
                                        </p>
                                    </div>
                                </a>
                            </div>
                        </section>

                        <!-- 3. Expiring Soon (30 / 60 / 90d) Container-Query Responsive Table -->
                        <section
                            id="fleet-expiring"
                            class="flex scroll-mt-6 flex-col overflow-hidden rounded-xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                            aria-labelledby="fleet-expiring-title"
                        >
                            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 px-5 py-3.5 dark:border-zinc-800">
                                <h2
                                    id="fleet-expiring-title"
                                    class="text-sm font-semibold text-zinc-900 dark:text-white"
                                >
                                    {{ 'smartFleet.dashboard.expiringSoon' | transloco }}
                                </h2>

                                <div
                                    class="inline-flex items-center gap-1 rounded-lg border border-zinc-200/90 bg-zinc-100/80 p-0.5 dark:border-zinc-700 dark:bg-zinc-950"
                                    role="group"
                                    [attr.aria-label]="'smartFleet.dashboard.expiringSoon' | transloco"
                                >
                                    @for (option of horizonOptions; track option) {
                                        <button
                                            type="button"
                                            (click)="setHorizon(option)"
                                            [attr.aria-pressed]="horizonDays() === option"
                                            class="fleet-tactile-btn rounded-md px-2.5 py-1 text-xs font-semibold transition-colors"
                                            [ngClass]="
                                                horizonDays() === option
                                                    ? 'bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900'
                                                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                                            "
                                        >
                                            {{
                                                'smartFleet.dashboard.horizonDays'
                                                    | transloco: { days: option }
                                            }}
                                        </button>
                                    }
                                </div>
                            </div>

                            @if (expiring().length) {
                                <div
                                    tabindex="0"
                                    role="region"
                                    aria-labelledby="fleet-expiring-title"
                                    class="fleet-table-region"
                                >
                                    <table class="w-full border-collapse text-left text-sm">
                                        <caption class="sr-only">
                                            {{ 'smartFleet.dashboard.expiringSoon' | transloco }}
                                            ({{ 'smartFleet.dashboard.horizonDays' | transloco: { days: horizonDays() } }})
                                        </caption>
                                        <thead>
                                            <tr class="border-b border-zinc-200/80 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                                                <th scope="col" class="fleet-sticky-cell px-5 py-2.5">
                                                    {{ 'smartFleet.dashboard.activeAssets' | transloco }}
                                                </th>
                                                <th scope="col" class="px-4 py-2.5">
                                                    {{ 'smartFleet.assets.nickname' | transloco }}
                                                </th>
                                                <th scope="col" class="px-4 py-2.5">
                                                    {{ 'smartFleet.rules.check' | transloco }}
                                                </th>
                                                <th scope="col" class="px-4 py-2.5">
                                                    {{ 'smartFleet.field.expiresAt' | transloco }}
                                                </th>
                                                <th scope="col" class="px-5 py-2.5 text-right">
                                                    {{ 'smartFleet.field.status' | transloco }}
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody class="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                                            @for (entry of expiring(); track entry.asset + ':' + entry.checkType + ':' + $index) {
                                                <tr class="transition-colors hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40">
                                                    <th scope="row" class="fleet-sticky-cell px-5 py-3 font-medium">
                                                        <a
                                                            [routerLink]="['/smart-fleet/assets', entry.asset]"
                                                            class="group inline-flex items-center gap-2 rounded-lg"
                                                        >
                                                            <mat-icon
                                                                class="!h-4 !w-4 !text-[16px] shrink-0 text-zinc-400 group-hover:text-zinc-900 dark:text-zinc-500 dark:group-hover:text-white"
                                                                aria-hidden="true"
                                                            >
                                                                {{ entryIcon(entry) }}
                                                            </mat-icon>
                                                            <span
                                                                class="rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 font-mono text-xs font-semibold text-zinc-900 transition-colors group-hover:border-zinc-300 group-hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
                                                            >
                                                                {{ entryIdentifier(entry) }}
                                                            </span>
                                                        </a>
                                                    </th>
                                                    <td
                                                        [attr.data-label]="'smartFleet.assets.nickname' | transloco"
                                                        class="px-4 py-3 text-xs text-zinc-700 dark:text-zinc-300"
                                                    >
                                                        <span class="block max-w-[14rem] truncate">
                                                            {{ entry.nickname || entry.group || '\u2014' }}
                                                        </span>
                                                    </td>
                                                    <td
                                                        [attr.data-label]="'smartFleet.rules.check' | transloco"
                                                        class="px-4 py-3"
                                                    >
                                                        <span
                                                            class="inline-flex items-center rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                                                        >
                                                            {{ 'smartFleet.checkType.' + entry.checkType | transloco }}
                                                        </span>
                                                    </td>
                                                    <td
                                                        [attr.data-label]="'smartFleet.field.expiresAt' | transloco"
                                                        class="px-4 py-3 tabular-nums text-xs text-zinc-600 dark:text-zinc-400"
                                                    >
                                                        {{ formatDate(entry.expiresAt) }}
                                                    </td>
                                                    <td
                                                        [attr.data-label]="'smartFleet.field.status' | transloco"
                                                        class="px-5 py-3 text-right"
                                                    >
                                                        <span
                                                            class="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums"
                                                            [ngClass]="expiryClasses(entry.daysRemaining)"
                                                        >
                                                            @if (entry.daysRemaining >= 0) {
                                                                {{
                                                                    'smartFleet.dashboard.inDays'
                                                                        | transloco: { days: entry.daysRemaining }
                                                                }}
                                                            } @else {
                                                                {{ 'smartFleet.dashboard.expired' | transloco }}
                                                            }
                                                        </span>
                                                    </td>
                                                </tr>
                                            }
                                        </tbody>
                                    </table>
                                </div>
                            } @else {
                                <!-- Concise Empty State (does not duplicate header CTAs) -->
                                <div class="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
                                    <div
                                        class="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200/90 bg-zinc-50 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                                    >
                                        <mat-icon class="!h-5 !w-5 !text-[20px]" aria-hidden="true">
                                            {{
                                                data.assets.active === 0 && isSandboxMode()
                                                    ? 'bolt'
                                                    : data.assets.active > 0
                                                      ? 'event_available'
                                                      : 'directions_car'
                                            }}
                                        </mat-icon>
                                    </div>

                                    @if (data.assets.active === 0 && isSandboxMode()) {
                                        <h3 class="mt-3.5 text-sm font-semibold text-zinc-900 dark:text-white">
                                            {{ 'smartFleet.sandbox.emptyCtaTitle' | transloco }}
                                        </h3>
                                        <p class="mt-1 max-w-md text-xs text-zinc-500 dark:text-zinc-400">
                                            {{ 'smartFleet.sandbox.emptyCtaBody' | transloco }}
                                        </p>
                                        <button
                                            type="button"
                                            (click)="loadSandboxDemo()"
                                            [disabled]="isSeedingDemo()"
                                            class="fleet-tactile-btn mt-4 inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                                        >
                                            <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900" aria-hidden="true">bolt</mat-icon>
                                            <span>{{ 'smartFleet.sandbox.loadDemo' | transloco }}</span>
                                        </button>
                                    } @else if (data.assets.active === 0) {
                                        <h3 class="mt-3.5 text-sm font-semibold text-zinc-900 dark:text-white">
                                            {{ 'smartFleet.assets.empty' | transloco }}
                                        </h3>
                                        <p class="mt-1 max-w-md text-xs text-zinc-500 dark:text-zinc-400">
                                            {{ 'smartFleet.flow.caption' | transloco }}
                                        </p>
                                    } @else {
                                        <h3 class="mt-3.5 text-sm font-semibold text-zinc-900 dark:text-white">
                                            {{ 'smartFleet.dashboard.nothingExpiring' | transloco }}
                                        </h3>
                                        <p class="mt-1 max-w-md text-xs text-zinc-500 dark:text-zinc-400">
                                            {{
                                                'smartFleet.dashboard.readinessBreakdown'
                                                    | transloco
                                                        : {
                                                              vehicles: readiness().vehiclesActive,
                                                              drivers: readiness().driversActive
                                                          }
                                            }}
                                        </p>
                                    }
                                </div>
                            }
                        </section>
                    </div>

                    <!-- RIGHT STICKY EXECUTIVE RAIL (320px) -->
                    <aside class="flex flex-col gap-5 lg:sticky lg:top-6 lg:self-start">
                        <!-- Card 1: Automated Dispatch Gate -->
                        <section
                            class="flex flex-col gap-3.5 rounded-xl border border-zinc-200/85 bg-white p-4 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                            aria-labelledby="fleet-dispatch-gate-title"
                        >
                            <div class="flex flex-col gap-2">
                                <div class="flex items-center justify-between gap-2">
                                    <h2
                                        id="fleet-dispatch-gate-title"
                                        class="text-sm font-semibold text-zinc-900 dark:text-white"
                                    >
                                        {{ 'smartFleet.dashboard.dispatchGateTitle' | transloco }}
                                    </h2>
                                    <verifik-docs-link topic="smartFleetWebhooks" variant="pill" />
                                </div>

                                <div>
                                    <span
                                        class="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                    >
                                        <span
                                            class="h-1.5 w-1.5 rounded-full"
                                            [ngClass]="
                                                hasWebhookGate()
                                                    ? 'bg-emerald-500'
                                                    : data.rules.active > 0
                                                      ? 'bg-blue-500'
                                                      : 'bg-zinc-400'
                                            "
                                            aria-hidden="true"
                                        ></span>
                                        {{
                                            hasWebhookGate()
                                                ? ('smartFleet.dashboard.dispatchGateReady' | transloco)
                                                : data.rules.active > 0
                                                  ? (data.rules.active + ' ' + ('smartFleet.dashboard.activeRules' | transloco))
                                                  : ('smartFleet.dashboard.noMonitoringYet' | transloco)
                                        }}
                                    </span>
                                </div>
                            </div>

                            <p class="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                                {{ 'smartFleet.dashboard.dispatchGateSubtitle' | transloco }}
                            </p>

                            <div class="flex flex-col divide-y divide-zinc-100 rounded-lg border border-zinc-200/80 bg-zinc-50/60 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-950/50">
                                @for (event of dispatchGateEvents(); track event.type) {
                                    <div class="flex items-center justify-between gap-2 px-3 py-2">
                                        <div class="flex min-w-0 items-center gap-2">
                                            <span
                                                class="h-1.5 w-1.5 shrink-0 rounded-full"
                                                [ngClass]="
                                                    event.openCount > 0
                                                        ? 'bg-rose-500'
                                                        : event.monitored
                                                          ? 'bg-emerald-500'
                                                          : 'bg-zinc-300 dark:bg-zinc-700'
                                                "
                                                aria-hidden="true"
                                            ></span>
                                            <div class="min-w-0">
                                                <p class="truncate text-xs font-medium text-zinc-800 dark:text-zinc-200">
                                                    {{ 'smartFleet.alerts.type_' + event.type | transloco }}
                                                </p>
                                                <p class="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                                                    {{ event.type }}
                                                </p>
                                            </div>
                                        </div>

                                        <span
                                            class="shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums"
                                            [ngClass]="
                                                event.openCount > 0
                                                    ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300'
                                                    : event.monitored
                                                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                                                      : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
                                            "
                                        >
                                            {{ event.openCount }}
                                        </span>
                                    </div>
                                }
                            </div>

                            <div class="flex flex-col gap-2 pt-0.5">
                                <a
                                    routerLink="/smart-fleet/watch-rules"
                                    class="fleet-tactile-btn inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                                >
                                    <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900" aria-hidden="true">tune</mat-icon>
                                    <span>{{ 'smartFleet.dashboard.dispatchGateAction' | transloco }}</span>
                                </a>

                                <a
                                    routerLink="/smart-fleet/alerts"
                                    class="fleet-tactile-btn inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-3 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                >
                                    <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">gpp_maybe</mat-icon>
                                    <span>{{ 'smartFleet.dashboard.dispatchGateAlertAction' | transloco }}</span>
                                </a>
                            </div>
                        </section>

                        <!-- Card 2: Compact 30-Day Usage & Credits (Single Plans & Pricing Link) -->
                        <section
                            class="flex flex-col gap-4 rounded-xl border border-zinc-200/85 bg-white p-4 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                            aria-labelledby="fleet-spend-title"
                        >
                            <div>
                                <div class="flex items-center justify-between gap-2">
                                    <h2
                                        id="fleet-spend-title"
                                        class="text-sm font-semibold text-zinc-900 dark:text-white"
                                    >
                                        {{
                                            'smartFleet.dashboard.spendTitle'
                                                | transloco: { days: spend()?.windowDays ?? 30 }
                                        }}
                                    </h2>
                                    <span class="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                                        {{ spend()?.windowDays ?? 30 }}d
                                    </span>
                                </div>

                                <div class="mt-2 flex items-baseline justify-between gap-2">
                                    <p class="text-2xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                                        {{ (spend()?.totalCredits ?? 0) | number:'1.0-2' }}
                                    </p>
                                    <span class="text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">
                                        {{ 'smartFleet.dashboard.creditBalance' | transloco }}:
                                        <strong class="font-semibold text-zinc-800 dark:text-zinc-200">
                                            {{ (runway()?.balance ?? 0) | number:'1.0-2' }}
                                        </strong>
                                    </span>
                                </div>
                                <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                    {{
                                        'smartFleet.dashboard.creditsAcross'
                                            | transloco
                                                : {
                                                      credits: formattedSpendCredits(),
                                                      checks: spend()?.totalChecks ?? 0
                                                  }
                                    }}
                                </p>

                                @if ((spend()?.byCheckType ?? []).length) {
                                    <div class="mt-3 flex flex-col gap-1.5 border-t border-zinc-100 pt-3 dark:border-zinc-800">
                                        @for (row of spend()?.byCheckType ?? []; track row.checkType) {
                                            <div class="flex items-center justify-between text-xs">
                                                <span class="text-zinc-600 dark:text-zinc-400">
                                                    {{ 'smartFleet.checkType.' + row.checkType | transloco }}
                                                </span>
                                                <span class="font-semibold tabular-nums text-zinc-900 dark:text-white">
                                                    {{ row.credits | number:'1.0-2' }}
                                                    <span class="font-normal text-zinc-400 dark:text-zinc-500">
                                                        ({{ row.checks }})
                                                    </span>
                                                </span>
                                            </div>
                                        }
                                    </div>
                                }
                            </div>

                            <!-- Plan Capacity + Runway -->
                            <div class="border-t border-zinc-100 pt-3.5 dark:border-zinc-800">
                                <div class="flex items-center justify-between gap-2 text-xs">
                                    <span class="font-medium text-zinc-600 dark:text-zinc-400">
                                        {{ 'smartFleet.dashboard.activeAssets' | transloco }}
                                    </span>
                                    <span class="font-semibold tabular-nums text-zinc-900 dark:text-white">
                                        {{ data.assets.active }}
                                        <span class="font-normal text-zinc-400">/ {{ data.assets.limit }}</span>
                                    </span>
                                </div>
                                <div class="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                                    <div
                                        class="h-full rounded-full bg-zinc-900 transition-all dark:bg-zinc-100"
                                        [style.width.%]="assetUsagePercent()"
                                    ></div>
                                </div>

                                <p class="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                                    @if (isSandboxMode() && !hasRunwayBurn()) {
                                        {{ 'smartFleet.dashboard.runwaySandbox' | transloco }}
                                    } @else if (isRunwayCapped()) {
                                        {{ 'smartFleet.dashboard.runwayCap' | transloco }}
                                    } @else if (roundedRunwayDays() !== null) {
                                        {{
                                            'smartFleet.dashboard.runwayDays'
                                                | transloco: { days: roundedRunwayDays() }
                                        }}
                                    } @else if (plan()?.endDate) {
                                        {{
                                            'smartFleet.dashboard.renewsOn'
                                                | transloco: { date: formatDate(plan()!.endDate) }
                                        }}
                                    } @else {
                                        {{ 'smartFleet.dashboard.noMonitoringYet' | transloco }}
                                    }
                                </p>

                                <div class="mt-3 flex flex-wrap items-center gap-3 text-xs font-semibold">
                                    <a
                                        routerLink="/subscription-plans"
                                        [queryParams]="{ focus: 'smart-fleet' }"
                                        class="text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-zinc-900 dark:text-zinc-100 dark:decoration-zinc-700 dark:hover:decoration-zinc-100"
                                    >
                                        {{ 'smartFleet.dashboard.managePlan' | transloco }}
                                    </a>
                                    <span class="text-zinc-300 dark:text-zinc-700" aria-hidden="true">\xB7</span>
                                    <a
                                        routerLink="/add-credits"
                                        class="text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:decoration-zinc-700 dark:hover:text-white"
                                    >
                                        {{ 'smartFleet.dashboard.addCredits' | transloco }}
                                    </a>
                                </div>
                            </div>
                        </section>

                        <!-- Card 3: Sleek Monochrome Live Demo Launch Card -->
                        <section
                            class="flex flex-col gap-3 rounded-xl border border-zinc-200/85 bg-white p-4 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                            [attr.aria-label]="'smartFleet.dashboard.liveDemoTitle' | transloco"
                        >
                            <div class="flex items-start gap-3">
                                <div
                                    class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-50 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                    aria-hidden="true"
                                >
                                    <mat-icon class="!h-4.5 !w-4.5 !text-[18px]">view_in_ar</mat-icon>
                                </div>
                                <div class="min-w-0">
                                    <span class="inline-flex items-center rounded-full border border-zinc-200/90 bg-zinc-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                                        {{ 'smartFleet.dashboard.liveDemoBadge' | transloco }}
                                    </span>
                                    <h2 class="mt-1.5 text-sm font-semibold text-zinc-900 dark:text-white">
                                        {{ 'smartFleet.dashboard.liveDemoTitle' | transloco }}
                                    </h2>
                                </div>
                            </div>

                            <p class="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                                {{ 'smartFleet.dashboard.liveDemoSubtitle' | transloco }}
                            </p>

                            <a
                                routerLink="/smart-fleet/live-demo"
                                class="fleet-tactile-btn inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-lg border border-zinc-200/90 bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
                            >
                                <span>{{ 'smartFleet.dashboard.liveDemoCta' | transloco }}</span>
                                <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">arrow_forward</mat-icon>
                            </a>
                        </section>
                    </aside>
                </div>
            }
        </div>
    </main>
</div>
`, styles: ["/* angular:styles/component:scss;5e4364c768e58eb23b3ae62203f2cf511761bc7d6f8e685845daacac3b2ad452;/private/tmp/verifik-sync-dev/frontend/src/app/modules/smart-fleet/dashboard/fleet-dashboard.component.ts */\nfleet-dashboard {\n  display: block;\n}\nfleet-dashboard .mat-mdc-progress-spinner {\n  --mdc-circular-progress-active-indicator-color: currentColor;\n}\nfleet-dashboard .fleet-readiness-body {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1.25rem;\n}\n@supports not (container-type: inline-size) {\n  @media (min-width: 640px) {\n    fleet-dashboard .fleet-readiness-body {\n      display: grid;\n      grid-template-columns: auto minmax(0, 1fr);\n      align-items: center;\n      gap: 1.5rem;\n    }\n  }\n}\n@container (min-width: 520px) {\n  fleet-dashboard .fleet-readiness-body {\n    display: grid;\n    grid-template-columns: auto minmax(0, 1fr);\n    align-items: center;\n    gap: 1.5rem;\n  }\n}\n@media (prefers-reduced-motion: no-preference) {\n  fleet-dashboard .fleet-readiness-ring__progress {\n    transition: stroke-dashoffset 680ms cubic-bezier(0.16, 1, 0.3, 1), color 240ms ease;\n  }\n}\nfleet-dashboard .fleet-table-region {\n  max-block-size: min(440px, 65vh);\n}\nfleet-dashboard .fleet-table-region tbody tr:hover .fleet-sticky-cell {\n  background-color: var(--fleet-surface-muted);\n}\n@container (width < 560px) {\n  fleet-dashboard .fleet-table-region {\n    max-block-size: none;\n  }\n  fleet-dashboard .fleet-table-region table,\n  fleet-dashboard .fleet-table-region tbody,\n  fleet-dashboard .fleet-table-region tr,\n  fleet-dashboard .fleet-table-region th,\n  fleet-dashboard .fleet-table-region td {\n    display: block;\n    width: 100%;\n  }\n  fleet-dashboard .fleet-table-region thead {\n    display: none;\n  }\n  fleet-dashboard .fleet-table-region tbody {\n    padding: 0.75rem;\n  }\n  fleet-dashboard .fleet-table-region tbody tr {\n    margin-block-end: 0.75rem;\n    overflow: hidden;\n    border: 1px solid var(--fleet-border);\n    border-radius: 0.75rem;\n    background-color: var(--fleet-surface);\n  }\n  fleet-dashboard .fleet-table-region tbody tr:last-child {\n    margin-block-end: 0;\n  }\n  fleet-dashboard .fleet-table-region tbody th[scope=row] {\n    position: sticky;\n    inset-block-start: 0;\n    inset-inline-start: auto;\n    z-index: 2;\n    border-block-end: 1px solid var(--fleet-border);\n    background-color: var(--fleet-surface-muted);\n    padding: 0.625rem 0.875rem;\n  }\n  fleet-dashboard .fleet-table-region tbody td {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.75rem;\n    padding: 0.5rem 0.875rem;\n    text-align: right;\n  }\n  fleet-dashboard .fleet-table-region tbody td::before {\n    content: attr(data-label);\n    font-size: 0.75rem;\n    font-weight: 500;\n    color: var(--fleet-text-muted);\n    text-align: left;\n  }\n}\n/*# sourceMappingURL=fleet-dashboard.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FleetDashboardComponent, { className: "FleetDashboardComponent", filePath: "src/app/modules/smart-fleet/dashboard/fleet-dashboard.component.ts", lineNumber: 190 });
})();

// src/app/modules/smart-fleet/smart-fleet.routes.ts
var smart_fleet_routes_default = [
  {
    path: "",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartFleetAssets" } },
    component: FleetDashboardComponent
  },
  {
    path: "assets",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartFleetAssets" } },
    loadComponent: () => import("./chunk-XBBKK4GR.js").then((m) => m.FleetAssetsComponent)
  },
  {
    path: "assets/:id",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartFleetAssets" } },
    loadComponent: () => import("./chunk-VNT5CMTF.js").then((m) => m.FleetAssetDetailComponent)
  },
  {
    path: "watch-rules",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartFleetRules" } },
    loadComponent: () => import("./chunk-PSQYYXBH.js").then((m) => m.FleetWatchRulesComponent)
  },
  {
    path: "alerts",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartFleetRules" } },
    loadComponent: () => import("./chunk-YFTFSGW2.js").then((m) => m.FleetAlertsComponent)
  },
  {
    path: "live-demo",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartFleetAssets" } },
    loadComponent: () => import("./chunk-IBLHP2HZ.js").then((m) => m.FleetLiveDemoComponent)
  }
];
export {
  smart_fleet_routes_default as default
};
//# sourceMappingURL=chunk-3MBXC3Z7.js.map
