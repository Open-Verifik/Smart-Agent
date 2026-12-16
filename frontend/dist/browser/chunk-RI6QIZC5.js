import {
  assetCoverages
} from "./chunk-W4SZJ4XR.js";
import {
  FleetNavComponent
} from "./chunk-BDIDGQZL.js";
import "./chunk-H2MJK6SS.js";
import "./chunk-SXOKGPQ7.js";
import {
  AuthRequiredGateService
} from "./chunk-56BHLORC.js";
import {
  SmartFleetService
} from "./chunk-4NOKPMFU.js";
import {
  staffPermissionGuard
} from "./chunk-UZJNZTZO.js";
import "./chunk-QNPQGPNL.js";
import {
  MatTooltipModule
} from "./chunk-RSNAJTRJ.js";
import "./chunk-SMAPNJYI.js";
import "./chunk-263XHUXA.js";
import "./chunk-V5O5XDRI.js";
import "./chunk-RA3CX753.js";
import "./chunk-4XNUWOE4.js";
import "./chunk-WF4LQYBZ.js";
import "./chunk-LIVZONM4.js";
import "./chunk-KIDCOZ6S.js";
import "./chunk-XS3YI2SQ.js";
import "./chunk-LQZIFUC2.js";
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
} from "./chunk-T73DI7DQ.js";
import "./chunk-ZGJZPJFV.js";
import {
  MatSnackBar,
  MatSnackBarModule
} from "./chunk-IEDGIT2X.js";
import "./chunk-YVHMLHMU.js";
import "./chunk-DWI6MM5S.js";
import "./chunk-4RMNSJRL.js";
import "./chunk-Y3TYLV2M.js";
import "./chunk-3TKOBACE.js";
import "./chunk-M3252ONK.js";
import "./chunk-Q6MQA5OI.js";
import "./chunk-RIXASSWT.js";
import "./chunk-MRSOK62J.js";
import "./chunk-MKGZMPVI.js";
import "./chunk-M4TWH46J.js";
import "./chunk-VQSFOSSA.js";
import "./chunk-2WYJ6R7E.js";
import {
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
} from "./chunk-MTVFKSFA.js";
import {
  RouterLink,
  RouterModule
} from "./chunk-6EMV4K5Y.js";
import "./chunk-E7WJJ6NH.js";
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
} from "./chunk-ZLFIHVQ6.js";
import {
  __async
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-fleet/dashboard/fleet-dashboard.component.ts
var _c0 = () => ({ type: "vehicle", add: 1 });
var _c1 = () => ({ type: "driver", add: 1 });
var _c2 = (a0) => ({ percent: a0 });
var _c3 = () => ({ coverage: "valid" });
var _c4 = () => ({ coverage: "due" });
var _c5 = () => ({ coverage: "expired" });
var _c6 = () => ({ coverage: "unknown" });
var _c7 = () => ({ type: "vehicle" });
var _c8 = () => ({ type: "driver" });
var _c9 = (a0, a1) => ({ vehicles: a0, drivers: a1 });
var _c10 = () => ({ focus: "smart-fleet" });
var _c11 = (a0) => ({ credits: a0 });
var _c12 = (a0) => ({ days: a0 });
var _c13 = (a0, a1) => ({ credits: a0, checks: a1 });
var _c14 = () => [];
var _c15 = (a0, a1) => ({ used: a0, limit: a1 });
var _c16 = (a0) => ({ count: a0 });
var _c17 = (a0) => ["/smart-fleet/assets", a0];
var _c18 = (a0) => ({ date: a0 });
var _forTrack0 = ($index, $item) => $item.type;
var _forTrack1 = ($index, $item) => $item.checkType;
var _forTrack2 = ($index, $item) => $item.asset + ":" + $item.checkType + ":" + $index;
function FleetDashboardComponent_Conditional_20_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 29);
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
function FleetDashboardComponent_Conditional_20_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 14);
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
function FleetDashboardComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 28);
    \u0275\u0275listener("click", function FleetDashboardComponent_Conditional_20_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.loadSandboxDemo());
    });
    \u0275\u0275template(1, FleetDashboardComponent_Conditional_20_Conditional_1_Template, 4, 3)(2, FleetDashboardComponent_Conditional_20_Conditional_2_Template, 5, 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.isSeedingDemo());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isSeedingDemo() ? 1 : 2);
  }
}
function FleetDashboardComponent_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275elementStart(2, "div", 30)(3, "div", 31)(4, "div", 32);
    \u0275\u0275element(5, "div", 33)(6, "div", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 35);
    \u0275\u0275element(8, "div", 36);
    \u0275\u0275elementStart(9, "div", 37);
    \u0275\u0275element(10, "div", 38)(11, "div", 38)(12, "div", 38)(13, "div", 38);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 39);
    \u0275\u0275element(15, "div", 40)(16, "div", 40);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 41)(18, "div", 42);
    \u0275\u0275element(19, "div", 43)(20, "div", 44)(21, "div", 45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 42);
    \u0275\u0275element(23, "div", 43)(24, "div", 46)(25, "div", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 42);
    \u0275\u0275element(27, "div", 43)(28, "div", 46)(29, "div", 48);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 42);
    \u0275\u0275element(31, "div", 43)(32, "div", 49)(33, "div", 50);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(34, "div", 51);
    \u0275\u0275element(35, "div", 52)(36, "div", 52)(37, "div", 52);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "div", 30);
    \u0275\u0275element(39, "div", 53);
    \u0275\u0275elementStart(40, "div", 54);
    \u0275\u0275element(41, "div", 55)(42, "div", 56);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "smartFleet.dashboard.readinessNoData"));
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 57)(1, "mat-icon", 78);
    \u0275\u0275text(2, " warning ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 156);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "a", 157);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(5, 2, "smartFleet.dashboard.runwayWarning", \u0275\u0275pureFunction1(7, _c12, (tmp_3_0 = ctx_r1.roundedRunwayDays()) !== null && tmp_3_0 !== void 0 ? tmp_3_0 : 0)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 5, "smartFleet.dashboard.addCredits"), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, "smartFleet.dashboard.readinessScore", \u0275\u0275pureFunction1(4, _c2, ctx_r1.readiness().scorePercent)), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartFleet.dashboard.readinessNoData"), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_134_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 108);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r4 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.severityClasses("critical"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", data_r4.alerts.severity.open.critical, " ", \u0275\u0275pipeBind1(2, 3, "smartFleet.severity.critical"), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_135_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 108);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r4 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.severityClasses("warning"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", data_r4.alerts.severity.open.warning, " ", \u0275\u0275pipeBind1(2, 3, "smartFleet.severity.warning"), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_136_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 108);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r4 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.severityClasses("info"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", data_r4.alerts.severity.open.info, " ", \u0275\u0275pipeBind1(2, 3, "smartFleet.severity.info"), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_137_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 109);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.dashboard.weekCreditsOk"), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_151_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartFleet.dashboard.runwaySandbox"), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_152_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartFleet.dashboard.runwayCap"), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_153_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, "smartFleet.dashboard.runwayDays", \u0275\u0275pureFunction1(4, _c12, ctx_r1.roundedRunwayDays())), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_154_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartFleet.dashboard.noMonitoringYet"), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_173_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 117);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "smartFleet.dashboard.weekExpired", \u0275\u0275pureFunction1(4, _c16, ctx_r1.expiredCount())), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_183_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 119);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.uncoveredLabel(), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_189_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "number");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, ctx_r1.creditShortfall(), "1.0-2"), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_190_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartFleet.dashboard.weekCreditsOk"), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_192_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartFleet.dashboard.runwaySandbox"), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_193_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, "smartFleet.dashboard.weekCreditsShort", \u0275\u0275pureFunction1(4, _c11, ctx_r1.formattedProjectedMonthly())), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_194_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, "smartFleet.dashboard.weekCreditsEnough", \u0275\u0275pureFunction1(4, _c11, ctx_r1.formattedProjectedMonthly())), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_195_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartFleet.dashboard.noMonitoringYet"), " ");
  }
}
function FleetDashboardComponent_Conditional_59_For_205_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 158);
    \u0275\u0275listener("click", function FleetDashboardComponent_Conditional_59_For_205_Template_button_click_0_listener() {
      const option_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setHorizon(option_r6));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r1.horizonDays() === option_r6 ? "bg-amber-600 text-white shadow-sm dark:bg-amber-500 dark:text-gray-950" : "text-stone-600 hover:bg-white/80 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-gray-800 dark:hover:text-white");
    \u0275\u0275attribute("aria-pressed", ctx_r1.horizonDays() === option_r6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 3, "smartFleet.dashboard.horizonDays", \u0275\u0275pureFunction1(6, _c12, option_r6)), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_206_For_25_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    const entry_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, "smartFleet.dashboard.inDays", \u0275\u0275pureFunction1(4, _c12, entry_r7.daysRemaining)), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_206_For_25_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartFleet.dashboard.expired"), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_206_For_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 166)(1, "th", 167)(2, "a", 168)(3, "mat-icon", 169);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 170);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "td", 171);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementStart(9, "span", 172);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "td", 173);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementStart(13, "span", 174);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "td", 175);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "td", 176);
    \u0275\u0275pipe(20, "transloco");
    \u0275\u0275elementStart(21, "span", 177);
    \u0275\u0275template(22, FleetDashboardComponent_Conditional_59_Conditional_206_For_25_Conditional_22_Template, 2, 6)(23, FleetDashboardComponent_Conditional_59_Conditional_206_For_25_Conditional_23_Template, 2, 3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const entry_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(22, _c17, entry_r7.asset));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.entryIcon(entry_r7), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.entryIdentifier(entry_r7), " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(8, 12, "smartFleet.assets.nickname"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", entry_r7.nickname || entry_r7.group || "-", " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(12, 14, "smartFleet.rules.check"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 16, "smartFleet.checkType." + entry_r7.checkType), " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(17, 18, "smartFleet.field.expiresAt"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatDate(entry_r7.expiresAt), " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(20, 20, "smartFleet.field.status"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.expiryClasses(entry_r7.daysRemaining));
    \u0275\u0275advance();
    \u0275\u0275conditional(entry_r7.daysRemaining >= 0 ? 22 : 23);
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_206_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 126)(1, "table", 159)(2, "caption", 160);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "thead")(7, "tr", 161)(8, "th", 162);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th", 163);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 163);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th", 163);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "th", 164);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "tbody", 165);
    \u0275\u0275repeaterCreate(24, FleetDashboardComponent_Conditional_59_Conditional_206_For_25_Template, 24, 24, "tr", 166, _forTrack2);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(4, 7, "smartFleet.dashboard.expiringSoon"), " (", \u0275\u0275pipeBind2(5, 9, "smartFleet.dashboard.horizonDays", \u0275\u0275pureFunction1(22, _c12, ctx_r1.horizonDays())), ") ");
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
    \u0275\u0275repeater(ctx_r1.expiring());
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_207_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h3", 183);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 184);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "smartFleet.sandbox.emptyCtaTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 4, "smartFleet.sandbox.emptyCtaBody"), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_207_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h3", 183);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 184);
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
function FleetDashboardComponent_Conditional_59_Conditional_207_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h3", 183);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 184);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "smartFleet.dashboard.nothingExpiring"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(5, 4, "smartFleet.dashboard.readinessBreakdown", \u0275\u0275pureFunction2(7, _c9, ctx_r1.readiness().vehiclesActive, ctx_r1.readiness().driversActive)), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_207_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 185);
    \u0275\u0275listener("click", function FleetDashboardComponent_Conditional_59_Conditional_207_Conditional_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.loadSandboxDemo());
    });
    \u0275\u0275elementStart(1, "mat-icon", 26);
    \u0275\u0275text(2, "bolt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r1.isSeedingDemo());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 2, "smartFleet.sandbox.loadDemo"));
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_207_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 127)(1, "div", 178)(2, "mat-icon", 179);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(4, FleetDashboardComponent_Conditional_59_Conditional_207_Conditional_4_Template, 6, 6)(5, FleetDashboardComponent_Conditional_59_Conditional_207_Conditional_5_Template, 6, 6)(6, FleetDashboardComponent_Conditional_59_Conditional_207_Conditional_6_Template, 6, 10);
    \u0275\u0275elementStart(7, "div", 180);
    \u0275\u0275template(8, FleetDashboardComponent_Conditional_59_Conditional_207_Conditional_8_Template, 6, 4, "button", 181);
    \u0275\u0275elementStart(9, "a", 182)(10, "mat-icon", 26);
    \u0275\u0275text(11, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "a", 182)(16, "mat-icon", 26);
    \u0275\u0275text(17, "person_add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span");
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "transloco");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const data_r4 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", data_r4.assets.active === 0 && ctx_r1.isSandboxMode() ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" : data_r4.assets.active > 0 ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-stone-100 text-stone-600 dark:bg-gray-800 dark:text-stone-300");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", data_r4.assets.active === 0 && ctx_r1.isSandboxMode() ? "bolt" : data_r4.assets.active > 0 ? "event_available" : "directions_car", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(data_r4.assets.active === 0 && ctx_r1.isSandboxMode() ? 4 : data_r4.assets.active === 0 ? 5 : 6);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.showSandboxDemoCta() ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(12, _c0));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 8, "smartFleet.assets.addAsset"));
    \u0275\u0275advance(2);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(13, _c1));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(20, 10, "smartFleet.drivers.addDriver"));
  }
}
function FleetDashboardComponent_Conditional_59_For_230_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 190);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const event_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", event_r9.openCount, " ");
  }
}
function FleetDashboardComponent_Conditional_59_For_230_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 191);
    \u0275\u0275text(1, " 0 ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const event_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("ngClass", event_r9.monitored ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300" : "bg-stone-200/70 text-stone-600 dark:bg-gray-800 dark:text-stone-400");
  }
}
function FleetDashboardComponent_Conditional_59_For_230_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 136)(1, "div", 186);
    \u0275\u0275element(2, "span", 187);
    \u0275\u0275elementStart(3, "div", 8)(4, "p", 188);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 189);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(9, FleetDashboardComponent_Conditional_59_For_230_Conditional_9_Template, 2, 1, "span", 190)(10, FleetDashboardComponent_Conditional_59_For_230_Conditional_10_Template, 2, 1, "span", 191);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const event_r9 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", event_r9.openCount > 0 ? "bg-red-500" : event_r9.monitored ? "bg-emerald-500" : "bg-stone-300 dark:bg-gray-700");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 4, "smartFleet.alerts.type_" + event_r9.type), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", event_r9.type, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(event_r9.openCount > 0 ? 9 : 10);
  }
}
function FleetDashboardComponent_Conditional_59_For_260_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 145)(1, "span", 192);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 193);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "number");
    \u0275\u0275elementStart(7, "span", 194);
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
function FleetDashboardComponent_Conditional_59_ForEmpty_261_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 134);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.dashboard.noSpendYet"), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_267_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 147);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.sandbox.badge"), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_268_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 148);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ((tmp_3_0 = ctx_r1.billing()) == null ? null : tmp_3_0.tierLabel) || ((tmp_3_0 = ctx_r1.plan()) == null ? null : tmp_3_0.name), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_269_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 149);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ((tmp_3_0 = ctx_r1.billing()) == null ? null : tmp_3_0.tierLabel) || "Pay-as-you-go", " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_273_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 151);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "smartFleet.dashboard.renewsOn", \u0275\u0275pureFunction1(4, _c18, ctx_r1.formatDate(ctx_r1.plan().endDate))), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Conditional_274_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 152);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.dashboard.runwaySandbox"), " ");
  }
}
function FleetDashboardComponent_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275template(0, FleetDashboardComponent_Conditional_59_Conditional_0_Template, 9, 9, "div", 57);
    \u0275\u0275elementStart(1, "section", 58);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementStart(3, "div", 59)(4, "div", 60)(5, "div", 8)(6, "h2", 61);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 62);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "span", 63);
    \u0275\u0275template(13, FleetDashboardComponent_Conditional_59_Conditional_13_Template, 2, 6)(14, FleetDashboardComponent_Conditional_59_Conditional_14_Template, 2, 3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 64)(16, "div", 65);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(19, "svg", 66);
    \u0275\u0275element(20, "circle", 67)(21, "circle", 68);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(22, "div", 69)(23, "span", 70);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span", 71);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(28, "div", 37)(29, "a", 72)(30, "div", 73)(31, "mat-icon", 74);
    \u0275\u0275text(32, " check_circle ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span", 75);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "span", 76);
    \u0275\u0275text(36);
    \u0275\u0275pipe(37, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "a", 77)(39, "div", 73)(40, "mat-icon", 78);
    \u0275\u0275text(41, " schedule ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "span", 75);
    \u0275\u0275text(43);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "span", 79);
    \u0275\u0275text(45);
    \u0275\u0275pipe(46, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "a", 80)(48, "div", 73)(49, "mat-icon", 81);
    \u0275\u0275text(50, " gpp_bad ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "span", 75);
    \u0275\u0275text(52);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "span", 82);
    \u0275\u0275text(54);
    \u0275\u0275pipe(55, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(56, "a", 83)(57, "div", 73)(58, "mat-icon", 84);
    \u0275\u0275text(59, " help_outline ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "span", 75);
    \u0275\u0275text(61);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(62, "span", 85);
    \u0275\u0275text(63);
    \u0275\u0275pipe(64, "transloco");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(65, "div", 86)(66, "div", 21)(67, "a", 87)(68, "mat-icon", 88);
    \u0275\u0275text(69, " directions_car ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "span", 89);
    \u0275\u0275text(71);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(72, "span");
    \u0275\u0275text(73);
    \u0275\u0275pipe(74, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(75, "a", 87)(76, "mat-icon", 88);
    \u0275\u0275text(77, " badge ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "span", 89);
    \u0275\u0275text(79);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(80, "span");
    \u0275\u0275text(81);
    \u0275\u0275pipe(82, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(83, "span", 90);
    \u0275\u0275text(84);
    \u0275\u0275pipe(85, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(86, "div", 41)(87, "div", 91)(88, "div")(89, "a", 92)(90, "div", 93)(91, "mat-icon", 14);
    \u0275\u0275text(92, " directions_car ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(93, "div", 8)(94, "span", 94);
    \u0275\u0275text(95);
    \u0275\u0275pipe(96, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(97, "span", 95);
    \u0275\u0275text(98);
    \u0275\u0275elementStart(99, "span", 96);
    \u0275\u0275text(100);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(101, "div", 97);
    \u0275\u0275element(102, "div", 98);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(103, "a", 99)(104, "mat-icon", 100);
    \u0275\u0275text(105, " credit_card ");
    \u0275\u0275elementEnd();
    \u0275\u0275text(106);
    \u0275\u0275pipe(107, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(108, "a", 101)(109, "div", 102)(110, "div", 93)(111, "mat-icon", 14);
    \u0275\u0275text(112, "rule");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(113, "div", 8)(114, "span", 94);
    \u0275\u0275text(115);
    \u0275\u0275pipe(116, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(117, "span", 103);
    \u0275\u0275text(118);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(119, "p", 104);
    \u0275\u0275text(120);
    \u0275\u0275pipe(121, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(122, "a", 105)(123, "div", 102)(124, "div", 106)(125, "mat-icon", 14);
    \u0275\u0275text(126, " notifications_active ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(127, "div", 8)(128, "span", 94);
    \u0275\u0275text(129);
    \u0275\u0275pipe(130, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(131, "span", 103);
    \u0275\u0275text(132);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(133, "div", 107);
    \u0275\u0275template(134, FleetDashboardComponent_Conditional_59_Conditional_134_Template, 3, 5, "span", 108)(135, FleetDashboardComponent_Conditional_59_Conditional_135_Template, 3, 5, "span", 108)(136, FleetDashboardComponent_Conditional_59_Conditional_136_Template, 3, 5, "span", 108)(137, FleetDashboardComponent_Conditional_59_Conditional_137_Template, 3, 3, "span", 109);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(138, "div", 91)(139, "div", 102)(140, "div", 106)(141, "mat-icon", 14);
    \u0275\u0275text(142, "savings");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(143, "div", 8)(144, "span", 94);
    \u0275\u0275text(145);
    \u0275\u0275pipe(146, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(147, "span", 103);
    \u0275\u0275text(148);
    \u0275\u0275pipe(149, "number");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(150, "p", 104);
    \u0275\u0275template(151, FleetDashboardComponent_Conditional_59_Conditional_151_Template, 2, 3)(152, FleetDashboardComponent_Conditional_59_Conditional_152_Template, 2, 3)(153, FleetDashboardComponent_Conditional_59_Conditional_153_Template, 2, 6)(154, FleetDashboardComponent_Conditional_59_Conditional_154_Template, 2, 3);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(155, "section", 110)(156, "div", 111)(157, "h2", 112);
    \u0275\u0275text(158);
    \u0275\u0275pipe(159, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(160, "p", 62);
    \u0275\u0275text(161);
    \u0275\u0275pipe(162, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(163, "div", 113)(164, "button", 114);
    \u0275\u0275listener("click", function FleetDashboardComponent_Conditional_59_Template_button_click_164_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.scrollToExpiring());
    });
    \u0275\u0275elementStart(165, "mat-icon", 115);
    \u0275\u0275text(166);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(167, "div", 8)(168, "p", 75);
    \u0275\u0275text(169);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(170, "p", 116);
    \u0275\u0275text(171);
    \u0275\u0275pipe(172, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(173, FleetDashboardComponent_Conditional_59_Conditional_173_Template, 3, 6, "p", 117);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(174, "a", 118)(175, "mat-icon", 115);
    \u0275\u0275text(176);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(177, "div", 8)(178, "p", 75);
    \u0275\u0275text(179);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(180, "p", 116);
    \u0275\u0275text(181);
    \u0275\u0275pipe(182, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(183, FleetDashboardComponent_Conditional_59_Conditional_183_Template, 2, 1, "p", 119);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(184, "a", 120)(185, "mat-icon", 115);
    \u0275\u0275text(186);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(187, "div", 8)(188, "p", 75);
    \u0275\u0275template(189, FleetDashboardComponent_Conditional_59_Conditional_189_Template, 2, 4)(190, FleetDashboardComponent_Conditional_59_Conditional_190_Template, 2, 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(191, "p", 116);
    \u0275\u0275template(192, FleetDashboardComponent_Conditional_59_Conditional_192_Template, 2, 3)(193, FleetDashboardComponent_Conditional_59_Conditional_193_Template, 2, 6)(194, FleetDashboardComponent_Conditional_59_Conditional_194_Template, 2, 6)(195, FleetDashboardComponent_Conditional_59_Conditional_195_Template, 2, 3);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(196, "div", 30)(197, "section", 121)(198, "div", 122)(199, "h2", 123);
    \u0275\u0275text(200);
    \u0275\u0275pipe(201, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(202, "div", 124);
    \u0275\u0275pipe(203, "transloco");
    \u0275\u0275repeaterCreate(204, FleetDashboardComponent_Conditional_59_For_205_Template, 3, 8, "button", 125, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(206, FleetDashboardComponent_Conditional_59_Conditional_206_Template, 26, 24, "div", 126)(207, FleetDashboardComponent_Conditional_59_Conditional_207_Template, 21, 14, "div", 127);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(208, "div", 54)(209, "section", 128)(210, "div", 129)(211, "div", 130)(212, "div", 93)(213, "mat-icon", 14);
    \u0275\u0275text(214, "webhook");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(215, "div", 8)(216, "h2", 131);
    \u0275\u0275text(217);
    \u0275\u0275pipe(218, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(219, "span", 132);
    \u0275\u0275element(220, "span", 133);
    \u0275\u0275text(221);
    \u0275\u0275pipe(222, "transloco");
    \u0275\u0275pipe(223, "transloco");
    \u0275\u0275pipe(224, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(225, "p", 134);
    \u0275\u0275text(226);
    \u0275\u0275pipe(227, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(228, "div", 135);
    \u0275\u0275repeaterCreate(229, FleetDashboardComponent_Conditional_59_For_230_Template, 11, 6, "div", 136, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(231, "div", 137)(232, "a", 138)(233, "mat-icon", 26);
    \u0275\u0275text(234, "tune");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(235, "span");
    \u0275\u0275text(236);
    \u0275\u0275pipe(237, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(238, "a", 139)(239, "mat-icon", 26);
    \u0275\u0275text(240, "gpp_maybe");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(241, "span");
    \u0275\u0275text(242);
    \u0275\u0275pipe(243, "transloco");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(244, "section", 140)(245, "div")(246, "div", 73)(247, "h2", 141);
    \u0275\u0275text(248);
    \u0275\u0275pipe(249, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(250, "span", 142);
    \u0275\u0275text(251);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(252, "p", 143);
    \u0275\u0275text(253);
    \u0275\u0275pipe(254, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(255, "p", 24);
    \u0275\u0275text(256);
    \u0275\u0275pipe(257, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(258, "div", 144);
    \u0275\u0275repeaterCreate(259, FleetDashboardComponent_Conditional_59_For_260_Template, 9, 8, "div", 145, _forTrack1, false, FleetDashboardComponent_Conditional_59_ForEmpty_261_Template, 3, 3, "p", 134);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(262, "div", 146)(263, "div", 73)(264, "h3", 61);
    \u0275\u0275text(265);
    \u0275\u0275pipe(266, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(267, FleetDashboardComponent_Conditional_59_Conditional_267_Template, 3, 3, "span", 147)(268, FleetDashboardComponent_Conditional_59_Conditional_268_Template, 2, 1, "span", 148)(269, FleetDashboardComponent_Conditional_59_Conditional_269_Template, 2, 1, "span", 149);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(270, "p", 150);
    \u0275\u0275text(271);
    \u0275\u0275pipe(272, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(273, FleetDashboardComponent_Conditional_59_Conditional_273_Template, 3, 6, "p", 151)(274, FleetDashboardComponent_Conditional_59_Conditional_274_Template, 3, 3, "p", 152);
    \u0275\u0275elementStart(275, "div", 153)(276, "a", 154);
    \u0275\u0275text(277);
    \u0275\u0275pipe(278, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(279, "a", 155);
    \u0275\u0275text(280);
    \u0275\u0275pipe(281, "transloco");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_6_0;
    let tmp_53_0;
    let tmp_63_0;
    let tmp_64_0;
    let tmp_65_0;
    let tmp_66_0;
    let tmp_68_0;
    let tmp_88_0;
    let tmp_89_0;
    let tmp_90_0;
    let tmp_91_0;
    let tmp_92_0;
    let tmp_94_0;
    let tmp_96_0;
    const data_r4 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.isRunwayLow() ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 97, "smartFleet.dashboard.snapshotTitle"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 99, "smartFleet.dashboard.readinessTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 101, "smartFleet.dashboard.readinessSubtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.readiness().scorePercent === null ? "bg-stone-100 text-stone-600 dark:bg-gray-800 dark:text-stone-300" : ((tmp_6_0 = ctx_r1.readiness().scorePercent) !== null && tmp_6_0 !== void 0 ? tmp_6_0 : 0) >= 80 ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300" : ((tmp_6_0 = ctx_r1.readiness().scorePercent) !== null && tmp_6_0 !== void 0 ? tmp_6_0 : 0) >= 50 ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300" : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.readiness().scorePercent !== null ? 13 : 14);
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", ctx_r1.readiness().scorePercent !== null ? \u0275\u0275pipeBind2(17, 103, "smartFleet.dashboard.readinessScore", \u0275\u0275pureFunction1(185, _c2, ctx_r1.readiness().scorePercent)) : \u0275\u0275pipeBind1(18, 106, "smartFleet.dashboard.readinessNoData"));
    \u0275\u0275advance(4);
    \u0275\u0275attribute("r", ctx_r1.ringRadius);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.ringToneClass());
    \u0275\u0275attribute("r", ctx_r1.ringRadius)("stroke-dasharray", ctx_r1.ringCircumference)("stroke-dashoffset", ctx_r1.ringDashOffset());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.readiness().scorePercent !== null ? ctx_r1.readiness().scorePercent + "%" : "-", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(27, 108, ctx_r1.readiness().scorePercent !== null ? "smartFleet.dashboard.readinessCompliant" : "smartFleet.dashboard.readinessNoData"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(187, _c3));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.readiness().compliant, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(37, 110, "smartFleet.dashboard.readinessCompliant"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(188, _c4));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.readiness().expiringSoon, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(46, 112, "smartFleet.dashboard.readinessExpiringSoon"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(189, _c5));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.readiness().grounded, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(55, 114, "smartFleet.dashboard.readinessGrounded"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(190, _c6));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.readiness().unchecked, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(64, 116, "smartFleet.dashboard.readinessUnchecked"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(191, _c7));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.readiness().vehiclesActive, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(74, 118, "smartFleet.drivers.tabVehicles"));
    \u0275\u0275advance(2);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(192, _c8));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.readiness().driversActive, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(82, 120, "smartFleet.drivers.tabDrivers"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(85, 122, "smartFleet.dashboard.readinessBreakdown", \u0275\u0275pureFunction2(193, _c9, ctx_r1.readiness().vehiclesActive, ctx_r1.readiness().driversActive)), " ");
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(96, 125, "smartFleet.dashboard.activeAssets"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", data_r4.assets.active, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" / ", data_r4.assets.limit, " ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r1.assetUsagePercent(), "%");
    \u0275\u0275advance();
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(196, _c10));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(107, 127, ctx_r1.isNearAssetLimit() ? "smartFleet.dashboard.expandPlan" : "smartFleet.dashboard.managePlan"), " ");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(116, 129, "smartFleet.dashboard.activeRules"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", data_r4.rules.active, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(121, 131, "smartFleet.dashboard.projectedMonthly", \u0275\u0275pureFunction1(197, _c11, ctx_r1.formattedProjectedMonthly())), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", data_r4.alerts.severity.open.critical > 0 ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" : data_r4.alerts.openTotal > 0 ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" : "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(130, 134, "smartFleet.dashboard.openAlerts"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", data_r4.alerts.openTotal, " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(data_r4.alerts.severity.open.critical ? 134 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(data_r4.alerts.severity.open.warning ? 135 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(data_r4.alerts.severity.open.info ? 136 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!data_r4.alerts.openTotal ? 137 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r1.isRunwayLow() ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" : "bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-300");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(146, 136, "smartFleet.dashboard.creditBalance"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(149, 138, (tmp_53_0 = (tmp_53_0 = ctx_r1.runway()) == null ? null : tmp_53_0.balance) !== null && tmp_53_0 !== void 0 ? tmp_53_0 : 0, "1.0-2"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.isSandboxMode() && !ctx_r1.hasRunwayBurn() ? 151 : ctx_r1.isRunwayCapped() ? 152 : ctx_r1.roundedRunwayDays() !== null ? 153 : 154);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(159, 141, "smartFleet.dashboard.weekTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(162, 143, "smartFleet.dashboard.weekHint"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r1.dueThisWeek().length ? "border-red-200 bg-red-50/80 hover:bg-red-50 dark:border-red-900/50 dark:bg-red-950/30 dark:hover:bg-red-950/45" : "border-stone-200 bg-stone-50/70 hover:bg-stone-100/70 dark:border-gray-800 dark:bg-gray-950/40 dark:hover:bg-gray-800/50");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.dueThisWeek().length ? "text-red-600 dark:text-red-400" : "text-emerald-600 dark:text-emerald-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.dueThisWeek().length ? "event_busy" : "event_available", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.dueThisWeek().length, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(172, 145, "smartFleet.dashboard.weekDue"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.expiredCount() ? 173 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ((tmp_63_0 = ctx_r1.uncoveredAssets()) == null ? null : tmp_63_0.length) ? "border-amber-200 bg-amber-50/80 hover:bg-amber-50 dark:border-amber-900/50 dark:bg-amber-950/30 dark:hover:bg-amber-950/45" : "border-stone-200 bg-stone-50/70 hover:bg-stone-100/70 dark:border-gray-800 dark:bg-gray-950/40 dark:hover:bg-gray-800/50");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ((tmp_64_0 = ctx_r1.uncoveredAssets()) == null ? null : tmp_64_0.length) ? "text-amber-600 dark:text-amber-400" : "text-emerald-600 dark:text-emerald-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ((tmp_65_0 = ctx_r1.uncoveredAssets()) == null ? null : tmp_65_0.length) ? "rule" : "verified", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", (tmp_66_0 = (tmp_66_0 = ctx_r1.uncoveredAssets()) == null ? null : tmp_66_0.length) !== null && tmp_66_0 !== void 0 ? tmp_66_0 : "-", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(182, 147, "smartFleet.dashboard.weekNoRules"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_68_0 = ctx_r1.uncoveredAssets()) == null ? null : tmp_68_0.length) ? 183 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", ctx_r1.creditShortfall() ? "/add-credits" : "/subscription-plans")("queryParams", ctx_r1.creditShortfall() ? null : \u0275\u0275pureFunction0(199, _c10))("ngClass", ctx_r1.creditShortfall() ? "border-red-200 bg-red-50/80 hover:bg-red-50 dark:border-red-900/50 dark:bg-red-950/30 dark:hover:bg-red-950/45" : "border-stone-200 bg-stone-50/70 hover:bg-stone-100/70 dark:border-gray-800 dark:bg-gray-950/40 dark:hover:bg-gray-800/50");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.creditShortfall() ? "text-red-600 dark:text-red-400" : "text-emerald-600 dark:text-emerald-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.creditShortfall() ? "savings" : "check_circle", " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.creditShortfall() ? 189 : 190);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.isSandboxMode() ? 192 : ctx_r1.creditShortfall() ? 193 : data_r4.rules.active > 0 ? 194 : 195);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(201, 149, "smartFleet.dashboard.expiringSoon"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(203, 151, "smartFleet.dashboard.expiringSoon"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.horizonOptions);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.expiring().length ? 206 : 207);
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(218, 153, "smartFleet.dashboard.dispatchGateTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.hasWebhookGate() ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300" : data_r4.rules.active > 0 ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300" : "bg-stone-100 text-stone-600 dark:bg-gray-800 dark:text-stone-300");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.hasWebhookGate() ? "bg-emerald-500" : data_r4.rules.active > 0 ? "bg-amber-500" : "bg-stone-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.hasWebhookGate() ? \u0275\u0275pipeBind1(222, 155, "smartFleet.dashboard.dispatchGateReady") : data_r4.rules.active > 0 ? data_r4.rules.active + " " + \u0275\u0275pipeBind1(223, 157, "smartFleet.dashboard.activeRules") : \u0275\u0275pipeBind1(224, 159, "smartFleet.dashboard.noMonitoringYet"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(227, 161, "smartFleet.dashboard.dispatchGateSubtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.dispatchGateEvents());
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(237, 163, "smartFleet.dashboard.dispatchGateAction"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(243, 165, "smartFleet.dashboard.dispatchGateAlertAction"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(249, 167, "smartFleet.dashboard.spendTitle", \u0275\u0275pureFunction1(200, _c12, (tmp_88_0 = (tmp_88_0 = ctx_r1.spend()) == null ? null : tmp_88_0.windowDays) !== null && tmp_88_0 !== void 0 ? tmp_88_0 : 30)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", (tmp_89_0 = (tmp_89_0 = ctx_r1.spend()) == null ? null : tmp_89_0.windowDays) !== null && tmp_89_0 !== void 0 ? tmp_89_0 : 30, "d ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(254, 170, (tmp_90_0 = (tmp_90_0 = ctx_r1.spend()) == null ? null : tmp_90_0.totalCredits) !== null && tmp_90_0 !== void 0 ? tmp_90_0 : 0, "1.0-2"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(257, 173, "smartFleet.dashboard.creditsAcross", \u0275\u0275pureFunction2(202, _c13, ctx_r1.formattedSpendCredits(), (tmp_91_0 = (tmp_91_0 = ctx_r1.spend()) == null ? null : tmp_91_0.totalChecks) !== null && tmp_91_0 !== void 0 ? tmp_91_0 : 0)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater((tmp_92_0 = (tmp_92_0 = ctx_r1.spend()) == null ? null : tmp_92_0.byCheckType) !== null && tmp_92_0 !== void 0 ? tmp_92_0 : \u0275\u0275pureFunction0(205, _c14));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(266, 176, "smartFleet.dashboard.planTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.isSandboxMode() ? 267 : ((tmp_94_0 = ctx_r1.billing()) == null ? null : tmp_94_0.isPaidPlan) ? 268 : 269);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(272, 178, "smartFleet.dashboard.planSummary", \u0275\u0275pureFunction2(206, _c15, data_r4.assets.active, data_r4.assets.limit)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_96_0 = ctx_r1.plan()) == null ? null : tmp_96_0.endDate) ? 273 : ctx_r1.isSandboxMode() ? 274 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(209, _c10));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(278, 181, "smartFleet.dashboard.managePlan"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(281, 183, "smartFleet.dashboard.addCredits"), " ");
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
    this.ringRadius = 56;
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
        return "text-stone-300 dark:text-gray-700";
      if (score >= 80)
        return "text-emerald-600 dark:text-emerald-400";
      if (score >= 50)
        return "text-amber-600 dark:text-amber-400";
      return "text-red-600 dark:text-red-400";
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
        return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300";
      case "warning":
        return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300";
      default:
        return "bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-300";
    }
  }
  expiryClasses(daysRemaining) {
    if (daysRemaining < 0)
      return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300";
    if (daysRemaining <= 30)
      return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300";
    return "bg-stone-100 text-stone-600 dark:bg-gray-800 dark:text-stone-300";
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
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FleetDashboardComponent, selectors: [["fleet-dashboard"]], decls: 60, vars: 35, consts: [[1, "fleet-shell", "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-stone-50", "dark:bg-gray-950"], [1, "fleet-shell__header", "border-b", "border-stone-200/90", "bg-white/90", "px-4", "py-4", "backdrop-blur-sm", "dark:border-gray-800", "dark:bg-gray-950/90", "sm:px-5", "sm:py-6", "md:px-8", "md:py-7"], [1, "mx-auto", "flex", "w-full", "max-w-7xl", "flex-col", "gap-4"], ["aria-label", "Breadcrumb", 1, "flex", "flex-wrap", "items-center", "gap-1.5", "text-sm", "font-medium", "text-stone-500", "dark:text-stone-400"], ["routerLink", "/home", 1, "rounded-lg", "transition-colors", "hover:text-amber-700", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", "dark:hover:text-amber-400"], ["aria-hidden", "true", 1, "icon-size-4", "text-stone-400", "dark:text-stone-500"], ["aria-current", "page", 1, "font-semibold", "text-stone-900", "dark:text-white"], [1, "fleet-page-head", "flex", "flex-wrap", "items-start", "justify-between", "gap-4"], [1, "min-w-0"], [1, "text-2xl", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white", "md:text-3xl"], [1, "mt-1", "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "fleet-actions", "flex", "shrink-0", "flex-wrap", "items-center", "gap-2.5", "sm:w-auto"], ["type", "button", 1, "fleet-tactile-btn", "inline-flex", "min-h-[2.75rem]", "items-center", "justify-center", "gap-2", "rounded-xl", "bg-amber-600", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "shadow-sm", "hover:bg-amber-700", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", "focus-visible:ring-offset-2", "disabled:cursor-not-allowed", "disabled:opacity-60", "dark:bg-amber-500", "dark:text-gray-950", "dark:hover:bg-amber-400", "dark:focus-visible:ring-offset-gray-950", 3, "disabled"], ["routerLink", "/smart-fleet/assets", 1, "fleet-tactile-btn", "inline-flex", "min-h-[2.75rem]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "px-4", "py-2", "text-sm", "font-semibold", "transition-colors", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", "focus-visible:ring-offset-2", "dark:focus-visible:ring-offset-gray-950", 3, "queryParams", "ngClass"], ["aria-hidden", "true", 1, "icon-size-5"], ["routerLink", "/smart-fleet/assets", 1, "fleet-tactile-btn", "inline-flex", "min-h-[2.75rem]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "border", "border-stone-300", "bg-white", "px-4", "py-2", "text-sm", "font-semibold", "text-stone-800", "transition-colors", "hover:bg-stone-50", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", "focus-visible:ring-offset-2", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-100", "dark:hover:bg-gray-800", "dark:focus-visible:ring-offset-gray-950", 3, "queryParams"], [1, "fleet-shell__main", "flex", "flex-auto", "flex-col", "px-4", "py-6", "sm:px-5", "sm:py-8", "md:px-8", "md:py-8"], [1, "mx-auto", "flex", "w-full", "max-w-7xl", "flex-col", "gap-6"], ["role", "region", 1, "flex", "flex-wrap", "items-center", "justify-between", "gap-4", "rounded-2xl", "border", "border-violet-200/90", "bg-white", "px-5", "py-3.5", "shadow-sm", "dark:border-violet-500/30", "dark:bg-gray-900"], [1, "flex", "min-w-0", "items-center", "gap-3.5"], [1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-xl", "bg-violet-100", "text-violet-700", "dark:bg-violet-500/20", "dark:text-violet-300"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "inline-flex", "items-center", "rounded-full", "bg-violet-100", "px-2", "py-0.5", "text-[11px]", "font-semibold", "text-violet-800", "dark:bg-violet-500/20", "dark:text-violet-200"], [1, "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "text-stone-500", "dark:text-stone-400"], ["routerLink", "/smart-fleet/live-demo", 1, "fleet-tactile-btn", "inline-flex", "min-h-[2.5rem]", "shrink-0", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-violet-600", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "shadow-sm", "transition-colors", "hover:bg-violet-700", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-violet-500", "focus-visible:ring-offset-2", "dark:bg-violet-500", "dark:hover:bg-violet-400", "dark:focus-visible:ring-offset-gray-950"], ["aria-hidden", "true", 1, "icon-size-4"], ["aria-busy", "true", 1, "flex", "flex-col", "gap-6"], ["type", "button", 1, "fleet-tactile-btn", "inline-flex", "min-h-[2.75rem]", "items-center", "justify-center", "gap-2", "rounded-xl", "bg-amber-600", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "shadow-sm", "hover:bg-amber-700", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", "focus-visible:ring-offset-2", "disabled:cursor-not-allowed", "disabled:opacity-60", "dark:bg-amber-500", "dark:text-gray-950", "dark:hover:bg-amber-400", "dark:focus-visible:ring-offset-gray-950", 3, "click", "disabled"], ["diameter", "16"], [1, "grid", "grid-cols-1", "gap-6", "lg:grid-cols-12"], [1, "flex", "flex-col", "justify-between", "gap-5", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-6", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900", "lg:col-span-7"], [1, "flex", "flex-col", "gap-2"], [1, "fleet-skeleton", "h-5", "w-48"], [1, "fleet-skeleton", "h-4", "w-72", "max-w-full"], [1, "flex", "flex-col", "items-center", "gap-6", "sm:flex-row"], [1, "fleet-skeleton", "h-36", "w-36", "shrink-0", "!rounded-full"], [1, "grid", "w-full", "grid-cols-2", "gap-3"], [1, "fleet-skeleton", "h-20", "!rounded-2xl"], [1, "flex", "gap-3", "border-t", "border-stone-200/80", "pt-4", "dark:border-gray-800"], [1, "fleet-skeleton", "h-9", "w-32", "!rounded-xl"], [1, "grid", "grid-cols-1", "gap-4", "sm:grid-cols-2", "lg:col-span-5"], [1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-5", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900"], [1, "fleet-skeleton", "h-4", "w-24"], [1, "fleet-skeleton", "mt-3", "h-7", "w-20"], [1, "fleet-skeleton", "mt-4", "h-2", "w-full"], [1, "fleet-skeleton", "mt-3", "h-7", "w-16"], [1, "fleet-skeleton", "mt-4", "h-4", "w-28"], [1, "fleet-skeleton", "mt-4", "h-5", "w-32"], [1, "fleet-skeleton", "mt-3", "h-7", "w-24"], [1, "fleet-skeleton", "mt-4", "h-4", "w-32"], [1, "grid", "grid-cols-1", "gap-4", "md:grid-cols-3"], [1, "fleet-skeleton", "h-28", "!rounded-2xl"], [1, "fleet-skeleton", "h-80", "!rounded-2xl", "lg:col-span-8"], [1, "flex", "flex-col", "gap-6", "lg:col-span-4"], [1, "fleet-skeleton", "h-52", "!rounded-2xl"], [1, "fleet-skeleton", "h-44", "!rounded-2xl"], ["role", "status", 1, "flex", "flex-wrap", "items-center", "gap-3", "rounded-2xl", "border", "border-amber-300", "bg-amber-50", "p-4", "dark:border-amber-800", "dark:bg-amber-900/20"], [1, "fleet-size-aware", "grid", "grid-cols-1", "gap-6", "lg:grid-cols-12"], [1, "flex", "flex-col", "justify-between", "gap-5", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-5", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900", "sm:p-6", "lg:col-span-7"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "text-base", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-0.5", "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "inline-flex", "shrink-0", "items-center", "rounded-lg", "px-2.5", "py-1", "text-xs", "font-semibold", "tabular-nums", 3, "ngClass"], [1, "fleet-readiness-body"], ["role", "img", 1, "relative", "flex", "h-36", "w-36", "shrink-0", "items-center", "justify-center"], ["viewBox", "0 0 140 140", "aria-hidden", "true", 1, "h-full", "w-full"], ["cx", "70", "cy", "70", "fill", "none", "stroke-width", "11", 1, "stroke-stone-200", "dark:stroke-gray-800"], ["cx", "70", "cy", "70", "fill", "none", "stroke-width", "11", "stroke-linecap", "round", "transform", "rotate(-90 70 70)", "stroke", "currentColor", 1, "fleet-readiness-ring__progress", 3, "ngClass"], [1, "pointer-events-none", "absolute", "inset-0", "flex", "flex-col", "items-center", "justify-center", "px-4", "text-center"], [1, "text-3xl", "font-bold", "tabular-nums", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "font-medium", "text-stone-500", "dark:text-stone-400"], ["routerLink", "/smart-fleet/assets", 1, "fleet-card-interactive", "flex", "flex-col", "justify-between", "rounded-2xl", "border", "border-emerald-200/90", "bg-emerald-50/70", "p-3.5", "transition-colors", "hover:border-emerald-300", "hover:bg-emerald-50", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", "dark:border-emerald-900/50", "dark:bg-emerald-950/25", "dark:hover:border-emerald-700", 3, "queryParams"], [1, "flex", "items-center", "justify-between", "gap-2"], ["aria-hidden", "true", 1, "icon-size-5", "text-emerald-600", "dark:text-emerald-400"], [1, "text-2xl", "font-bold", "tabular-nums", "text-stone-900", "dark:text-white"], [1, "mt-2", "text-xs", "font-semibold", "text-emerald-900", "dark:text-emerald-200"], ["routerLink", "/smart-fleet/assets", 1, "fleet-card-interactive", "flex", "flex-col", "justify-between", "rounded-2xl", "border", "border-amber-200/90", "bg-amber-50/70", "p-3.5", "transition-colors", "hover:border-amber-300", "hover:bg-amber-50", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", "dark:border-amber-900/50", "dark:bg-amber-950/25", "dark:hover:border-amber-700", 3, "queryParams"], ["aria-hidden", "true", 1, "icon-size-5", "text-amber-600", "dark:text-amber-400"], [1, "mt-2", "text-xs", "font-semibold", "text-amber-900", "dark:text-amber-200"], ["routerLink", "/smart-fleet/assets", 1, "fleet-card-interactive", "flex", "flex-col", "justify-between", "rounded-2xl", "border", "border-red-200/90", "bg-red-50/70", "p-3.5", "transition-colors", "hover:border-red-300", "hover:bg-red-50", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", "dark:border-red-900/50", "dark:bg-red-950/25", "dark:hover:border-red-700", 3, "queryParams"], ["aria-hidden", "true", 1, "icon-size-5", "text-red-600", "dark:text-red-400"], [1, "mt-2", "text-xs", "font-semibold", "text-red-900", "dark:text-red-200"], ["routerLink", "/smart-fleet/assets", 1, "fleet-card-interactive", "flex", "flex-col", "justify-between", "rounded-2xl", "border", "border-stone-200/90", "bg-stone-50/80", "p-3.5", "transition-colors", "hover:border-stone-300", "hover:bg-stone-100/70", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", "dark:border-gray-800", "dark:bg-gray-950/50", "dark:hover:border-gray-700", 3, "queryParams"], ["aria-hidden", "true", 1, "icon-size-5", "text-stone-500", "dark:text-stone-400"], [1, "mt-2", "text-xs", "font-semibold", "text-stone-700", "dark:text-stone-300"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "border-t", "border-stone-200/80", "pt-4", "dark:border-gray-800"], ["routerLink", "/smart-fleet/assets", 1, "fleet-tactile-btn", "inline-flex", "items-center", "gap-2", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "px-3", "py-1.5", "text-xs", "font-medium", "text-stone-700", "transition-colors", "hover:border-amber-300", "hover:bg-amber-50/70", "hover:text-amber-900", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", "dark:border-gray-700", "dark:bg-gray-800/80", "dark:text-stone-200", "dark:hover:border-amber-500/40", "dark:hover:bg-amber-900/20", "dark:hover:text-amber-300", 3, "queryParams"], ["aria-hidden", "true", 1, "icon-size-4", "text-amber-600", "dark:text-amber-400"], [1, "font-bold", "tabular-nums", "text-stone-900", "dark:text-white"], [1, "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "flex", "flex-col", "justify-between", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-5", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900"], ["routerLink", "/smart-fleet/assets", 1, "group", "flex", "items-center", "gap-3", "rounded-xl", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500"], [1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-lg", "bg-amber-100", "text-amber-700", "dark:bg-amber-900/30", "dark:text-amber-400"], [1, "block", "text-xs", "font-medium", "text-stone-500", "dark:text-stone-400"], [1, "text-xl", "font-bold", "tabular-nums", "text-stone-900", "group-hover:text-amber-700", "dark:text-white", "dark:group-hover:text-amber-400"], [1, "text-sm", "font-normal", "text-stone-500", "dark:text-stone-400"], [1, "mt-4", "h-1.5", "w-full", "overflow-hidden", "rounded-full", "bg-stone-100", "dark:bg-gray-800"], [1, "h-full", "rounded-full", "bg-amber-600", "transition-all", "dark:bg-amber-400"], ["routerLink", "/subscription-plans", 1, "mt-3", "inline-flex", "w-fit", "items-center", "gap-1", "rounded-lg", "text-xs", "font-semibold", "text-amber-700", "hover:underline", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", "dark:text-amber-400", 3, "queryParams"], ["aria-hidden", "true", 1, "icon-size-4", "text-current"], ["routerLink", "/smart-fleet/watch-rules", 1, "fleet-card-interactive", "flex", "flex-col", "justify-between", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-5", "shadow-sm", "transition-colors", "hover:border-amber-300", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", "dark:border-gray-800", "dark:bg-gray-900", "dark:hover:border-amber-500/40"], [1, "flex", "items-center", "gap-3"], [1, "text-xl", "font-bold", "tabular-nums", "text-stone-900", "dark:text-white"], [1, "mt-4", "text-xs", "text-stone-500", "dark:text-stone-400"], ["routerLink", "/smart-fleet/alerts", 1, "fleet-card-interactive", "flex", "flex-col", "justify-between", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-5", "shadow-sm", "transition-colors", "hover:border-amber-300", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", "dark:border-gray-800", "dark:bg-gray-900", "dark:hover:border-amber-500/40"], [1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-lg", 3, "ngClass"], [1, "mt-4", "flex", "flex-wrap", "gap-1.5"], [1, "rounded-lg", "px-2", "py-0.5", "text-xs", "font-semibold", "tabular-nums", 3, "ngClass"], [1, "rounded-lg", "bg-emerald-100", "px-2", "py-0.5", "text-xs", "font-semibold", "text-emerald-700", "dark:bg-emerald-900/30", "dark:text-emerald-300"], ["aria-labelledby", "fleet-triage-title", 1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900"], [1, "border-b", "border-stone-200/90", "px-5", "py-4", "dark:border-gray-800"], ["id", "fleet-triage-title", 1, "text-base", "font-semibold", "text-stone-900", "dark:text-white"], [1, "grid", "grid-cols-1", "gap-3", "p-5", "md:grid-cols-3"], ["type", "button", 1, "fleet-card-interactive", "flex", "items-start", "gap-3", "rounded-2xl", "border", "p-4", "text-left", "transition-colors", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", 3, "click", "ngClass"], ["aria-hidden", "true", 1, "icon-size-6", "shrink-0", 3, "ngClass"], [1, "text-sm", "font-medium", "text-stone-700", "dark:text-stone-200"], [1, "mt-0.5", "text-xs", "font-medium", "text-red-700", "dark:text-red-300"], ["routerLink", "/smart-fleet/watch-rules", 1, "fleet-card-interactive", "flex", "items-start", "gap-3", "rounded-2xl", "border", "p-4", "transition-colors", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", 3, "ngClass"], [1, "mt-0.5", "truncate", "text-xs", "text-amber-800", "dark:text-amber-300"], [1, "fleet-card-interactive", "flex", "items-start", "gap-3", "rounded-2xl", "border", "p-4", "transition-colors", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", 3, "routerLink", "queryParams", "ngClass"], ["id", "fleet-expiring", "aria-labelledby", "fleet-expiring-title", 1, "flex", "scroll-mt-6", "flex-col", "overflow-hidden", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900", "lg:col-span-8"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "border-b", "border-stone-200/90", "px-5", "py-4", "dark:border-gray-800"], ["id", "fleet-expiring-title", 1, "text-base", "font-semibold", "text-stone-900", "dark:text-white"], ["role", "group", 1, "flex", "items-center", "gap-1", "rounded-xl", "bg-stone-100", "p-1", "dark:bg-gray-950"], ["type", "button", 1, "fleet-tactile-btn", "rounded-xl", "px-3", "py-1.5", "text-xs", "font-semibold", "transition-colors", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", 3, "ngClass"], ["tabindex", "0", "role", "region", "aria-labelledby", "fleet-expiring-title", 1, "fleet-table-region"], [1, "flex", "flex-1", "flex-col", "items-center", "justify-center", "px-6", "py-12", "text-center"], ["aria-labelledby", "fleet-dispatch-gate-title", 1, "flex", "flex-col", "gap-4", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-5", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900"], [1, "flex", "items-start", "justify-between", "gap-3"], [1, "flex", "items-start", "gap-3"], ["id", "fleet-dispatch-gate-title", 1, "text-base", "font-semibold", "text-stone-900", "dark:text-white"], [1, "inline-flex", "shrink-0", "items-center", "gap-1.5", "rounded-lg", "px-2", "py-1", "text-xs", "font-semibold", 3, "ngClass"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full", 3, "ngClass"], [1, "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "flex", "flex-col", "divide-y", "divide-stone-200/80", "rounded-xl", "border", "border-stone-200/80", "bg-stone-50/80", "dark:divide-gray-800", "dark:border-gray-800", "dark:bg-gray-950/50"], [1, "flex", "items-center", "justify-between", "gap-2", "px-3", "py-2.5"], [1, "flex", "flex-wrap", "items-center", "gap-2", "pt-1"], ["routerLink", "/smart-fleet/watch-rules", 1, "fleet-tactile-btn", "inline-flex", "min-h-[2.5rem]", "flex-1", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-amber-600", "px-3", "py-2", "text-xs", "font-semibold", "text-white", "shadow-sm", "hover:bg-amber-700", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", "dark:bg-amber-500", "dark:text-gray-950", "dark:hover:bg-amber-400"], ["routerLink", "/smart-fleet/alerts", 1, "fleet-tactile-btn", "inline-flex", "min-h-[2.5rem]", "flex-1", "items-center", "justify-center", "gap-1.5", "rounded-xl", "border", "border-stone-300", "bg-white", "px-3", "py-2", "text-xs", "font-semibold", "text-stone-800", "hover:bg-stone-50", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-100", "dark:hover:bg-gray-700"], ["aria-labelledby", "fleet-spend-title", 1, "flex", "flex-col", "gap-5", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-5", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900"], ["id", "fleet-spend-title", 1, "text-base", "font-semibold", "text-stone-900", "dark:text-white"], [1, "rounded-lg", "bg-stone-100", "px-2", "py-0.5", "text-xs", "font-medium", "tabular-nums", "text-stone-600", "dark:bg-gray-800", "dark:text-stone-300"], [1, "mt-2", "text-2xl", "font-bold", "tabular-nums", "text-stone-900", "dark:text-white"], [1, "mt-3", "flex", "flex-col", "gap-2"], [1, "flex", "items-center", "justify-between", "text-sm"], [1, "border-t", "border-stone-200/80", "pt-4", "dark:border-gray-800"], [1, "rounded-lg", "bg-emerald-50", "px-2", "py-0.5", "text-xs", "font-semibold", "text-emerald-700", "dark:bg-emerald-950/40", "dark:text-emerald-300"], [1, "rounded-lg", "bg-indigo-50", "px-2", "py-0.5", "text-xs", "font-semibold", "text-indigo-700", "dark:bg-indigo-950/50", "dark:text-indigo-300"], [1, "rounded-lg", "bg-stone-100", "px-2", "py-0.5", "text-xs", "font-semibold", "text-stone-700", "dark:bg-gray-800", "dark:text-stone-200"], [1, "mt-2", "text-sm", "text-stone-600", "dark:text-stone-300"], [1, "mt-1", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "mt-1", "text-xs", "text-emerald-700", "dark:text-emerald-300"], [1, "mt-3", "flex", "flex-wrap", "items-center", "gap-3"], ["routerLink", "/subscription-plans", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "text-sm", "font-semibold", "text-indigo-700", "underline", "underline-offset-4", "hover:text-indigo-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-indigo-500", "dark:text-indigo-400", "dark:hover:text-indigo-300", 3, "queryParams"], ["routerLink", "/add-credits", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "text-sm", "font-semibold", "text-stone-700", "underline", "underline-offset-4", "hover:text-stone-900", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-stone-500", "dark:text-stone-300", "dark:hover:text-white"], [1, "text-sm", "font-medium", "text-amber-900", "dark:text-amber-200"], ["routerLink", "/add-credits", 1, "rounded-lg", "text-sm", "font-semibold", "text-amber-800", "underline", "underline-offset-4", "hover:text-amber-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", "dark:text-amber-300", "dark:hover:text-amber-200"], ["type", "button", 1, "fleet-tactile-btn", "rounded-xl", "px-3", "py-1.5", "text-xs", "font-semibold", "transition-colors", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", 3, "click", "ngClass"], [1, "w-full", "border-collapse", "text-left", "text-sm"], [1, "sr-only"], [1, "border-b", "border-stone-200/90", "text-xs", "font-semibold", "text-stone-600", "dark:border-gray-800", "dark:text-stone-300"], ["scope", "col", 1, "fleet-sticky-cell", "px-5", "py-3"], ["scope", "col", 1, "px-4", "py-3"], ["scope", "col", 1, "px-5", "py-3", "text-right"], [1, "divide-y", "divide-stone-200/80", "dark:divide-gray-800"], [1, "transition-colors", "hover:bg-stone-50/80", "dark:hover:bg-gray-800/40"], ["scope", "row", 1, "fleet-sticky-cell", "px-5", "py-3", "font-medium"], [1, "group", "inline-flex", "items-center", "gap-2.5", "rounded-lg", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", 3, "routerLink"], ["aria-hidden", "true", 1, "icon-size-5", "shrink-0", "text-stone-500", "group-hover:text-amber-600", "dark:text-stone-400", "dark:group-hover:text-amber-400"], [1, "rounded-lg", "bg-stone-100", "px-2", "py-0.5", "font-mono", "text-xs", "font-semibold", "text-stone-800", "transition-colors", "group-hover:bg-amber-50", "group-hover:text-amber-800", "dark:bg-gray-800", "dark:text-stone-100", "dark:group-hover:bg-amber-900/30", "dark:group-hover:text-amber-300"], [1, "px-4", "py-3", "text-stone-700", "dark:text-stone-200"], [1, "block", "max-w-[14rem]", "truncate"], [1, "px-4", "py-3"], [1, "inline-flex", "items-center", "rounded-lg", "bg-stone-100", "px-2", "py-0.5", "text-xs", "font-medium", "text-stone-700", "dark:bg-gray-800", "dark:text-stone-300"], [1, "px-4", "py-3", "tabular-nums", "text-xs", "text-stone-600", "dark:text-stone-300"], [1, "px-5", "py-3", "text-right"], [1, "inline-flex", "items-center", "rounded-lg", "px-2", "py-0.5", "text-xs", "font-semibold", "tabular-nums", 3, "ngClass"], [1, "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-2xl", 3, "ngClass"], ["aria-hidden", "true", 1, "icon-size-6"], [1, "mt-5", "flex", "flex-wrap", "items-center", "justify-center", "gap-2.5"], ["type", "button", 1, "fleet-tactile-btn", "inline-flex", "min-h-[2.5rem]", "items-center", "gap-2", "rounded-xl", "bg-amber-600", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "shadow-sm", "hover:bg-amber-700", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", "disabled:cursor-not-allowed", "disabled:opacity-60", "dark:bg-amber-500", "dark:text-gray-950", "dark:hover:bg-amber-400", 3, "disabled"], ["routerLink", "/smart-fleet/assets", 1, "fleet-tactile-btn", "inline-flex", "min-h-[2.5rem]", "items-center", "gap-1.5", "rounded-xl", "border", "border-stone-300", "bg-white", "px-3.5", "py-2", "text-xs", "font-semibold", "text-stone-800", "hover:bg-stone-50", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-100", "dark:hover:bg-gray-700", 3, "queryParams"], [1, "mt-4", "text-base", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-1.5", "max-w-md", "text-sm", "text-stone-500", "dark:text-stone-400"], ["type", "button", 1, "fleet-tactile-btn", "inline-flex", "min-h-[2.5rem]", "items-center", "gap-2", "rounded-xl", "bg-amber-600", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "shadow-sm", "hover:bg-amber-700", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-amber-500", "disabled:cursor-not-allowed", "disabled:opacity-60", "dark:bg-amber-500", "dark:text-gray-950", "dark:hover:bg-amber-400", 3, "click", "disabled"], [1, "flex", "min-w-0", "items-center", "gap-2"], ["aria-hidden", "true", 1, "h-2", "w-2", "shrink-0", "rounded-full", 3, "ngClass"], [1, "truncate", "text-xs", "font-semibold", "text-stone-800", "dark:text-stone-100"], [1, "font-mono", "text-[11px]", "text-stone-500", "dark:text-stone-400"], [1, "shrink-0", "rounded-lg", "bg-red-100", "px-2", "py-0.5", "text-xs", "font-semibold", "tabular-nums", "text-red-700", "dark:bg-red-900/30", "dark:text-red-300"], [1, "shrink-0", "rounded-lg", "px-2", "py-0.5", "text-xs", "font-medium", "tabular-nums", 3, "ngClass"], [1, "text-stone-600", "dark:text-stone-300"], [1, "font-semibold", "tabular-nums", "text-stone-900", "dark:text-white"], [1, "font-normal", "text-stone-500", "dark:text-stone-400"]], template: function FleetDashboardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2);
        \u0275\u0275element(3, "fleet-nav");
        \u0275\u0275elementStart(4, "nav", 3)(5, "a", 4);
        \u0275\u0275text(6, " Verifik ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "mat-icon", 5);
        \u0275\u0275text(8, " chevron_right ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "span", 6);
        \u0275\u0275text(10, " SmartFleet ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "div", 7)(12, "div", 8)(13, "h1", 9);
        \u0275\u0275text(14);
        \u0275\u0275pipe(15, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "p", 10);
        \u0275\u0275text(17);
        \u0275\u0275pipe(18, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(19, "div", 11);
        \u0275\u0275template(20, FleetDashboardComponent_Conditional_20_Template, 3, 2, "button", 12);
        \u0275\u0275elementStart(21, "a", 13)(22, "mat-icon", 14);
        \u0275\u0275text(23, "add");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(24, "span");
        \u0275\u0275text(25);
        \u0275\u0275pipe(26, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(27, "a", 15)(28, "mat-icon", 14);
        \u0275\u0275text(29, "person_add");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "span");
        \u0275\u0275text(31);
        \u0275\u0275pipe(32, "transloco");
        \u0275\u0275elementEnd()()()()()();
        \u0275\u0275elementStart(33, "main", 16)(34, "div", 17)(35, "div", 18);
        \u0275\u0275pipe(36, "transloco");
        \u0275\u0275elementStart(37, "div", 19)(38, "div", 20)(39, "mat-icon", 14);
        \u0275\u0275text(40, "view_in_ar");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(41, "div", 8)(42, "div", 21)(43, "span", 22);
        \u0275\u0275text(44);
        \u0275\u0275pipe(45, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(46, "h2", 23);
        \u0275\u0275text(47);
        \u0275\u0275pipe(48, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(49, "p", 24);
        \u0275\u0275text(50);
        \u0275\u0275pipe(51, "transloco");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(52, "a", 25)(53, "span");
        \u0275\u0275text(54);
        \u0275\u0275pipe(55, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(56, "mat-icon", 26);
        \u0275\u0275text(57, "arrow_forward");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(58, FleetDashboardComponent_Conditional_58_Template, 43, 3, "div", 27)(59, FleetDashboardComponent_Conditional_59_Template, 282, 210);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        let tmp_14_0;
        \u0275\u0275advance(14);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 15, "smartFleet.title"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 17, "smartFleet.subtitle"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.showSandboxDemoCta() ? 20 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(33, _c0))("ngClass", ctx.showSandboxDemoCta() ? "border border-stone-300 bg-white text-stone-800 hover:bg-stone-50 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-100 dark:hover:bg-gray-800" : "bg-amber-600 text-white shadow-sm hover:bg-amber-700 dark:bg-amber-500 dark:text-gray-950 dark:hover:bg-amber-400");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(26, 19, "smartFleet.assets.addAsset"));
        \u0275\u0275advance(2);
        \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(34, _c1));
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(32, 21, "smartFleet.drivers.addDriver"));
        \u0275\u0275advance(4);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(36, 23, "smartFleet.dashboard.liveDemoTitle"));
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(45, 25, "smartFleet.dashboard.liveDemoBadge"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(48, 27, "smartFleet.dashboard.liveDemoTitle"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(51, 29, "smartFleet.dashboard.liveDemoSubtitle"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(55, 31, "smartFleet.dashboard.liveDemoCta"));
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.isLoading() && !ctx.dashboard() ? 58 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_14_0 = ctx.dashboard()) ? 59 : -1, tmp_14_0);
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
      FleetNavComponent
    ], styles: ["/* angular:styles/component:scss;5e4364c768e58eb23b3ae62203f2cf511761bc7d6f8e685845daacac3b2ad452;/private/tmp/promote-docs-link/smart-agent/dev/frontend/src/app/modules/smart-fleet/dashboard/fleet-dashboard.component.ts */\nfleet-dashboard {\n  display: block;\n}\nfleet-dashboard .mat-mdc-progress-spinner {\n  --mdc-circular-progress-active-indicator-color: currentColor;\n}\nfleet-dashboard .fleet-readiness-body {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1.25rem;\n}\n@supports not (container-type: inline-size) {\n  @media (min-width: 640px) {\n    fleet-dashboard .fleet-readiness-body {\n      display: grid;\n      grid-template-columns: auto minmax(0, 1fr);\n      align-items: center;\n      gap: 1.5rem;\n    }\n  }\n}\n@container (min-width: 520px) {\n  fleet-dashboard .fleet-readiness-body {\n    display: grid;\n    grid-template-columns: auto minmax(0, 1fr);\n    align-items: center;\n    gap: 1.5rem;\n  }\n}\n@media (prefers-reduced-motion: no-preference) {\n  fleet-dashboard .fleet-readiness-ring__progress {\n    transition: stroke-dashoffset 680ms cubic-bezier(0.16, 1, 0.3, 1), color 240ms ease;\n  }\n}\nfleet-dashboard .fleet-table-region {\n  max-block-size: min(440px, 65vh);\n}\nfleet-dashboard .fleet-table-region tbody tr:hover .fleet-sticky-cell {\n  background-color: var(--fleet-surface-muted);\n}\n@container (width < 560px) {\n  fleet-dashboard .fleet-table-region {\n    max-block-size: none;\n  }\n  fleet-dashboard .fleet-table-region table,\n  fleet-dashboard .fleet-table-region tbody,\n  fleet-dashboard .fleet-table-region tr,\n  fleet-dashboard .fleet-table-region th,\n  fleet-dashboard .fleet-table-region td {\n    display: block;\n    width: 100%;\n  }\n  fleet-dashboard .fleet-table-region thead {\n    display: none;\n  }\n  fleet-dashboard .fleet-table-region tbody {\n    padding: 0.75rem;\n  }\n  fleet-dashboard .fleet-table-region tbody tr {\n    margin-block-end: 0.75rem;\n    overflow: hidden;\n    border: 1px solid var(--fleet-border);\n    border-radius: 0.75rem;\n    background-color: var(--fleet-surface);\n  }\n  fleet-dashboard .fleet-table-region tbody tr:last-child {\n    margin-block-end: 0;\n  }\n  fleet-dashboard .fleet-table-region tbody th[scope=row] {\n    position: sticky;\n    inset-block-start: 0;\n    inset-inline-start: auto;\n    z-index: 2;\n    border-block-end: 1px solid var(--fleet-border);\n    background-color: var(--fleet-surface-muted);\n    padding: 0.625rem 0.875rem;\n  }\n  fleet-dashboard .fleet-table-region tbody td {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.75rem;\n    padding: 0.5rem 0.875rem;\n    text-align: right;\n  }\n  fleet-dashboard .fleet-table-region tbody td::before {\n    content: attr(data-label);\n    font-size: 0.75rem;\n    font-weight: 500;\n    color: var(--fleet-text-muted);\n    text-align: left;\n  }\n}\n/*# sourceMappingURL=fleet-dashboard.component.css.map */\n"], encapsulation: 2 });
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
      FleetNavComponent
    ], encapsulation: ViewEncapsulation.None, template: `<div class="fleet-shell flex min-h-screen min-w-0 flex-auto flex-col bg-stone-50 dark:bg-gray-950">
    <header
        class="fleet-shell__header border-b border-stone-200/90 bg-white/90 px-4 py-4 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-950/90 sm:px-5 sm:py-6 md:px-8 md:py-7"
    >
        <div class="mx-auto flex w-full max-w-7xl flex-col gap-4">
            <fleet-nav />

            <nav
                aria-label="Breadcrumb"
                class="flex flex-wrap items-center gap-1.5 text-sm font-medium text-stone-500 dark:text-stone-400"
            >
                <a
                    routerLink="/home"
                    class="rounded-lg transition-colors hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:hover:text-amber-400"
                >
                    Verifik
                </a>
                <mat-icon class="icon-size-4 text-stone-400 dark:text-stone-500" aria-hidden="true">
                    chevron_right
                </mat-icon>
                <span class="font-semibold text-stone-900 dark:text-white" aria-current="page">
                    SmartFleet
                </span>
            </nav>

            <div class="fleet-page-head flex flex-wrap items-start justify-between gap-4">
                <div class="min-w-0">
                    <h1
                        class="text-2xl font-semibold tracking-tight text-stone-900 dark:text-white md:text-3xl"
                    >
                        {{ 'smartFleet.title' | transloco }}
                    </h1>
                    <p class="mt-1 text-sm text-stone-500 dark:text-stone-400">
                        {{ 'smartFleet.subtitle' | transloco }}
                    </p>
                </div>

                <div class="fleet-actions flex shrink-0 flex-wrap items-center gap-2.5 sm:w-auto">
                    @if (showSandboxDemoCta()) {
                        <button
                            type="button"
                            (click)="loadSandboxDemo()"
                            [disabled]="isSeedingDemo()"
                            class="fleet-tactile-btn inline-flex min-h-[2.75rem] items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-amber-500 dark:text-gray-950 dark:hover:bg-amber-400 dark:focus-visible:ring-offset-gray-950"
                        >
                            @if (isSeedingDemo()) {
                                <mat-spinner diameter="16"></mat-spinner>
                                <span>{{ 'smartFleet.sandbox.loadingDemo' | transloco }}</span>
                            } @else {
                                <mat-icon class="icon-size-5" aria-hidden="true">bolt</mat-icon>
                                <span>{{ 'smartFleet.sandbox.loadDemo' | transloco }}</span>
                            }
                        </button>
                    }

                    <a
                        routerLink="/smart-fleet/assets"
                        [queryParams]="{ type: 'vehicle', add: 1 }"
                        class="fleet-tactile-btn inline-flex min-h-[2.75rem] items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950"
                        [ngClass]="
                            showSandboxDemoCta()
                                ? 'border border-stone-300 bg-white text-stone-800 hover:bg-stone-50 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-100 dark:hover:bg-gray-800'
                                : 'bg-amber-600 text-white shadow-sm hover:bg-amber-700 dark:bg-amber-500 dark:text-gray-950 dark:hover:bg-amber-400'
                        "
                    >
                        <mat-icon class="icon-size-5" aria-hidden="true">add</mat-icon>
                        <span>{{ 'smartFleet.assets.addAsset' | transloco }}</span>
                    </a>

                    <a
                        routerLink="/smart-fleet/assets"
                        [queryParams]="{ type: 'driver', add: 1 }"
                        class="fleet-tactile-btn inline-flex min-h-[2.75rem] items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-800 transition-colors hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-100 dark:hover:bg-gray-800 dark:focus-visible:ring-offset-gray-950"
                    >
                        <mat-icon class="icon-size-5" aria-hidden="true">person_add</mat-icon>
                        <span>{{ 'smartFleet.drivers.addDriver' | transloco }}</span>
                    </a>
                </div>
            </div>
        </div>
    </header>

    <main class="fleet-shell__main flex flex-auto flex-col px-4 py-6 sm:px-5 sm:py-8 md:px-8 md:py-8">
        <div class="mx-auto flex w-full max-w-7xl flex-col gap-6">
            <!-- Subtle HumanID 2D/3D Live Demo launch banner -->
            <div
                class="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-violet-200/90 bg-white px-5 py-3.5 shadow-sm dark:border-violet-500/30 dark:bg-gray-900"
                role="region"
                [attr.aria-label]="'smartFleet.dashboard.liveDemoTitle' | transloco"
            >
                <div class="flex min-w-0 items-center gap-3.5">
                    <div
                        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300"
                    >
                        <mat-icon class="icon-size-5" aria-hidden="true">view_in_ar</mat-icon>
                    </div>
                    <div class="min-w-0">
                        <div class="flex flex-wrap items-center gap-2">
                            <span
                                class="inline-flex items-center rounded-full bg-violet-100 px-2 py-0.5 text-[11px] font-semibold text-violet-800 dark:bg-violet-500/20 dark:text-violet-200"
                            >
                                {{ 'smartFleet.dashboard.liveDemoBadge' | transloco }}
                            </span>
                            <h2 class="text-sm font-semibold text-stone-900 dark:text-white">
                                {{ 'smartFleet.dashboard.liveDemoTitle' | transloco }}
                            </h2>
                        </div>
                        <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                            {{ 'smartFleet.dashboard.liveDemoSubtitle' | transloco }}
                        </p>
                    </div>
                </div>

                <a
                    routerLink="/smart-fleet/live-demo"
                    class="fleet-tactile-btn inline-flex min-h-[2.5rem] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-violet-500 dark:hover:bg-violet-400 dark:focus-visible:ring-offset-gray-950"
                >
                    <span>{{ 'smartFleet.dashboard.liveDemoCta' | transloco }}</span>
                    <mat-icon class="icon-size-4" aria-hidden="true">arrow_forward</mat-icon>
                </a>
            </div>

            @if (isLoading() && !dashboard()) {
                <!-- Structured skeleton matching the cockpit layout -->
                <div
                    class="flex flex-col gap-6"
                    aria-busy="true"
                    [attr.aria-label]="'smartFleet.dashboard.readinessNoData' | transloco"
                >
                    <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
                        <div
                            class="flex flex-col justify-between gap-5 rounded-2xl border border-stone-200/90 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 lg:col-span-7"
                        >
                            <div class="flex flex-col gap-2">
                                <div class="fleet-skeleton h-5 w-48"></div>
                                <div class="fleet-skeleton h-4 w-72 max-w-full"></div>
                            </div>
                            <div class="flex flex-col items-center gap-6 sm:flex-row">
                                <div class="fleet-skeleton h-36 w-36 shrink-0 !rounded-full"></div>
                                <div class="grid w-full grid-cols-2 gap-3">
                                    <div class="fleet-skeleton h-20 !rounded-2xl"></div>
                                    <div class="fleet-skeleton h-20 !rounded-2xl"></div>
                                    <div class="fleet-skeleton h-20 !rounded-2xl"></div>
                                    <div class="fleet-skeleton h-20 !rounded-2xl"></div>
                                </div>
                            </div>
                            <div class="flex gap-3 border-t border-stone-200/80 pt-4 dark:border-gray-800">
                                <div class="fleet-skeleton h-9 w-32 !rounded-xl"></div>
                                <div class="fleet-skeleton h-9 w-32 !rounded-xl"></div>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
                            <div class="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                                <div class="fleet-skeleton h-4 w-24"></div>
                                <div class="fleet-skeleton mt-3 h-7 w-20"></div>
                                <div class="fleet-skeleton mt-4 h-2 w-full"></div>
                            </div>
                            <div class="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                                <div class="fleet-skeleton h-4 w-24"></div>
                                <div class="fleet-skeleton mt-3 h-7 w-16"></div>
                                <div class="fleet-skeleton mt-4 h-4 w-28"></div>
                            </div>
                            <div class="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                                <div class="fleet-skeleton h-4 w-24"></div>
                                <div class="fleet-skeleton mt-3 h-7 w-16"></div>
                                <div class="fleet-skeleton mt-4 h-5 w-32"></div>
                            </div>
                            <div class="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                                <div class="fleet-skeleton h-4 w-24"></div>
                                <div class="fleet-skeleton mt-3 h-7 w-24"></div>
                                <div class="fleet-skeleton mt-4 h-4 w-32"></div>
                            </div>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <div class="fleet-skeleton h-28 !rounded-2xl"></div>
                        <div class="fleet-skeleton h-28 !rounded-2xl"></div>
                        <div class="fleet-skeleton h-28 !rounded-2xl"></div>
                    </div>

                    <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
                        <div class="fleet-skeleton h-80 !rounded-2xl lg:col-span-8"></div>
                        <div class="flex flex-col gap-6 lg:col-span-4">
                            <div class="fleet-skeleton h-52 !rounded-2xl"></div>
                            <div class="fleet-skeleton h-44 !rounded-2xl"></div>
                        </div>
                    </div>
                </div>
            }

            @if (dashboard(); as data) {
                <!-- Low runway warning banner (production mode) -->
                @if (isRunwayLow()) {
                    <div
                        class="flex flex-wrap items-center gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-900/20"
                        role="status"
                    >
                        <mat-icon class="icon-size-5 text-amber-600 dark:text-amber-400" aria-hidden="true">
                            warning
                        </mat-icon>
                        <span class="text-sm font-medium text-amber-900 dark:text-amber-200">
                            {{
                                'smartFleet.dashboard.runwayWarning'
                                    | transloco: { days: roundedRunwayDays() ?? 0 }
                            }}
                        </span>
                        <a
                            routerLink="/add-credits"
                            class="rounded-lg text-sm font-semibold text-amber-800 underline underline-offset-4 hover:text-amber-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:text-amber-300 dark:hover:text-amber-200"
                        >
                            {{ 'smartFleet.dashboard.addCredits' | transloco }}
                        </a>
                    </div>
                }

                <!-- Section 1: Asymmetric Hero Cockpit -->
                <section
                    class="fleet-size-aware grid grid-cols-1 gap-6 lg:grid-cols-12"
                    [attr.aria-label]="'smartFleet.dashboard.snapshotTitle' | transloco"
                >
                    <!-- Left (7 cols): Dispatch Readiness & Fleet Health -->
                    <div
                        class="flex flex-col justify-between gap-5 rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6 lg:col-span-7"
                    >
                        <div class="flex flex-wrap items-start justify-between gap-3">
                            <div class="min-w-0">
                                <h2 class="text-base font-semibold text-stone-900 dark:text-white">
                                    {{ 'smartFleet.dashboard.readinessTitle' | transloco }}
                                </h2>
                                <p class="mt-0.5 text-sm text-stone-500 dark:text-stone-400">
                                    {{ 'smartFleet.dashboard.readinessSubtitle' | transloco }}
                                </p>
                            </div>

                            <span
                                class="inline-flex shrink-0 items-center rounded-lg px-2.5 py-1 text-xs font-semibold tabular-nums"
                                [ngClass]="
                                    readiness().scorePercent === null
                                        ? 'bg-stone-100 text-stone-600 dark:bg-gray-800 dark:text-stone-300'
                                        : (readiness().scorePercent ?? 0) >= 80
                                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                                          : (readiness().scorePercent ?? 0) >= 50
                                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300'
                                            : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
                                "
                            >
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
                            <!-- Circular SVG compliance ring -->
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
                                        stroke-width="11"
                                        class="stroke-stone-200 dark:stroke-gray-800"
                                    />
                                    <circle
                                        cx="70"
                                        cy="70"
                                        [attr.r]="ringRadius"
                                        fill="none"
                                        stroke-width="11"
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
                                    <span class="text-3xl font-bold tabular-nums tracking-tight text-stone-900 dark:text-white">
                                        {{
                                            readiness().scorePercent !== null
                                                ? readiness().scorePercent + '%'
                                                : '-'
                                        }}
                                    </span>
                                    <span class="mt-0.5 text-xs font-medium text-stone-500 dark:text-stone-400">
                                        {{
                                            (readiness().scorePercent !== null
                                                ? 'smartFleet.dashboard.readinessCompliant'
                                                : 'smartFleet.dashboard.readinessNoData'
                                            ) | transloco
                                        }}
                                    </span>
                                </div>
                            </div>

                            <!-- 4 Semantic readiness tiles -->
                            <div class="grid w-full grid-cols-2 gap-3">
                                <a
                                    routerLink="/smart-fleet/assets"
                                    [queryParams]="{ coverage: 'valid' }"
                                    class="fleet-card-interactive flex flex-col justify-between rounded-2xl border border-emerald-200/90 bg-emerald-50/70 p-3.5 transition-colors hover:border-emerald-300 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:border-emerald-900/50 dark:bg-emerald-950/25 dark:hover:border-emerald-700"
                                >
                                    <div class="flex items-center justify-between gap-2">
                                        <mat-icon class="icon-size-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true">
                                            check_circle
                                        </mat-icon>
                                        <span class="text-2xl font-bold tabular-nums text-stone-900 dark:text-white">
                                            {{ readiness().compliant }}
                                        </span>
                                    </div>
                                    <span class="mt-2 text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                                        {{ 'smartFleet.dashboard.readinessCompliant' | transloco }}
                                    </span>
                                </a>

                                <a
                                    routerLink="/smart-fleet/assets"
                                    [queryParams]="{ coverage: 'due' }"
                                    class="fleet-card-interactive flex flex-col justify-between rounded-2xl border border-amber-200/90 bg-amber-50/70 p-3.5 transition-colors hover:border-amber-300 hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:border-amber-900/50 dark:bg-amber-950/25 dark:hover:border-amber-700"
                                >
                                    <div class="flex items-center justify-between gap-2">
                                        <mat-icon class="icon-size-5 text-amber-600 dark:text-amber-400" aria-hidden="true">
                                            schedule
                                        </mat-icon>
                                        <span class="text-2xl font-bold tabular-nums text-stone-900 dark:text-white">
                                            {{ readiness().expiringSoon }}
                                        </span>
                                    </div>
                                    <span class="mt-2 text-xs font-semibold text-amber-900 dark:text-amber-200">
                                        {{ 'smartFleet.dashboard.readinessExpiringSoon' | transloco }}
                                    </span>
                                </a>

                                <a
                                    routerLink="/smart-fleet/assets"
                                    [queryParams]="{ coverage: 'expired' }"
                                    class="fleet-card-interactive flex flex-col justify-between rounded-2xl border border-red-200/90 bg-red-50/70 p-3.5 transition-colors hover:border-red-300 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:border-red-900/50 dark:bg-red-950/25 dark:hover:border-red-700"
                                >
                                    <div class="flex items-center justify-between gap-2">
                                        <mat-icon class="icon-size-5 text-red-600 dark:text-red-400" aria-hidden="true">
                                            gpp_bad
                                        </mat-icon>
                                        <span class="text-2xl font-bold tabular-nums text-stone-900 dark:text-white">
                                            {{ readiness().grounded }}
                                        </span>
                                    </div>
                                    <span class="mt-2 text-xs font-semibold text-red-900 dark:text-red-200">
                                        {{ 'smartFleet.dashboard.readinessGrounded' | transloco }}
                                    </span>
                                </a>

                                <a
                                    routerLink="/smart-fleet/assets"
                                    [queryParams]="{ coverage: 'unknown' }"
                                    class="fleet-card-interactive flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-stone-50/80 p-3.5 transition-colors hover:border-stone-300 hover:bg-stone-100/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:border-gray-800 dark:bg-gray-950/50 dark:hover:border-gray-700"
                                >
                                    <div class="flex items-center justify-between gap-2">
                                        <mat-icon class="icon-size-5 text-stone-500 dark:text-stone-400" aria-hidden="true">
                                            help_outline
                                        </mat-icon>
                                        <span class="text-2xl font-bold tabular-nums text-stone-900 dark:text-white">
                                            {{ readiness().unchecked }}
                                        </span>
                                    </div>
                                    <span class="mt-2 text-xs font-semibold text-stone-700 dark:text-stone-300">
                                        {{ 'smartFleet.dashboard.readinessUnchecked' | transloco }}
                                    </span>
                                </a>
                            </div>
                        </div>

                        <!-- Vehicles vs Drivers pill bar -->
                        <div
                            class="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200/80 pt-4 dark:border-gray-800"
                        >
                            <div class="flex flex-wrap items-center gap-2">
                                <a
                                    routerLink="/smart-fleet/assets"
                                    [queryParams]="{ type: 'vehicle' }"
                                    class="fleet-tactile-btn inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-amber-300 hover:bg-amber-50/70 hover:text-amber-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:border-gray-700 dark:bg-gray-800/80 dark:text-stone-200 dark:hover:border-amber-500/40 dark:hover:bg-amber-900/20 dark:hover:text-amber-300"
                                >
                                    <mat-icon class="icon-size-4 text-amber-600 dark:text-amber-400" aria-hidden="true">
                                        directions_car
                                    </mat-icon>
                                    <span class="font-bold tabular-nums text-stone-900 dark:text-white">
                                        {{ readiness().vehiclesActive }}
                                    </span>
                                    <span>{{ 'smartFleet.drivers.tabVehicles' | transloco }}</span>
                                </a>

                                <a
                                    routerLink="/smart-fleet/assets"
                                    [queryParams]="{ type: 'driver' }"
                                    class="fleet-tactile-btn inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-amber-300 hover:bg-amber-50/70 hover:text-amber-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:border-gray-700 dark:bg-gray-800/80 dark:text-stone-200 dark:hover:border-amber-500/40 dark:hover:bg-amber-900/20 dark:hover:text-amber-300"
                                >
                                    <mat-icon class="icon-size-4 text-amber-600 dark:text-amber-400" aria-hidden="true">
                                        badge
                                    </mat-icon>
                                    <span class="font-bold tabular-nums text-stone-900 dark:text-white">
                                        {{ readiness().driversActive }}
                                    </span>
                                    <span>{{ 'smartFleet.drivers.tabDrivers' | transloco }}</span>
                                </a>
                            </div>

                            <span class="text-xs text-stone-500 dark:text-stone-400">
                                {{
                                    'smartFleet.dashboard.readinessBreakdown'
                                        | transloco
                                            : {
                                                  vehicles: readiness().vehiclesActive,
                                                  drivers: readiness().driversActive
                                              }
                                }}
                            </span>
                        </div>
                    </div>

                    <!-- Right (5 cols): Telemetry 2x2 Grid -->
                    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
                        <!-- 1. Active Fleet Slots -->
                        <div
                            class="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"
                        >
                            <div>
                                <a
                                    routerLink="/smart-fleet/assets"
                                    class="group flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                                >
                                    <div
                                        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                                    >
                                        <mat-icon class="icon-size-5" aria-hidden="true">
                                            directions_car
                                        </mat-icon>
                                    </div>
                                    <div class="min-w-0">
                                        <span class="block text-xs font-medium text-stone-500 dark:text-stone-400">
                                            {{ 'smartFleet.dashboard.activeAssets' | transloco }}
                                        </span>
                                        <span class="text-xl font-bold tabular-nums text-stone-900 group-hover:text-amber-700 dark:text-white dark:group-hover:text-amber-400">
                                            {{ data.assets.active }}
                                            <span class="text-sm font-normal text-stone-500 dark:text-stone-400">
                                                / {{ data.assets.limit }}
                                            </span>
                                        </span>
                                    </div>
                                </a>

                                <div class="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-stone-100 dark:bg-gray-800">
                                    <div
                                        class="h-full rounded-full bg-amber-600 transition-all dark:bg-amber-400"
                                        [style.width.%]="assetUsagePercent()"
                                    ></div>
                                </div>
                            </div>

                            <a
                                routerLink="/subscription-plans"
                                [queryParams]="{ focus: 'smart-fleet' }"
                                class="mt-3 inline-flex w-fit items-center gap-1 rounded-lg text-xs font-semibold text-amber-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:text-amber-400"
                            >
                                <mat-icon class="icon-size-4 text-current" aria-hidden="true">
                                    credit_card
                                </mat-icon>
                                {{
                                    (isNearAssetLimit()
                                        ? 'smartFleet.dashboard.expandPlan'
                                        : 'smartFleet.dashboard.managePlan'
                                    ) | transloco
                                }}
                            </a>
                        </div>

                        <!-- 2. Active Rules -->
                        <a
                            routerLink="/smart-fleet/watch-rules"
                            class="fleet-card-interactive flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm transition-colors hover:border-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-amber-500/40"
                        >
                            <div class="flex items-center gap-3">
                                <div
                                    class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                                >
                                    <mat-icon class="icon-size-5" aria-hidden="true">rule</mat-icon>
                                </div>
                                <div class="min-w-0">
                                    <span class="block text-xs font-medium text-stone-500 dark:text-stone-400">
                                        {{ 'smartFleet.dashboard.activeRules' | transloco }}
                                    </span>
                                    <span class="text-xl font-bold tabular-nums text-stone-900 dark:text-white">
                                        {{ data.rules.active }}
                                    </span>
                                </div>
                            </div>
                            <p class="mt-4 text-xs text-stone-500 dark:text-stone-400">
                                {{
                                    'smartFleet.dashboard.projectedMonthly'
                                        | transloco: { credits: formattedProjectedMonthly() }
                                }}
                            </p>
                        </a>

                        <!-- 3. Open Incidents -->
                        <a
                            routerLink="/smart-fleet/alerts"
                            class="fleet-card-interactive flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm transition-colors hover:border-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-amber-500/40"
                        >
                            <div class="flex items-center gap-3">
                                <div
                                    class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                                    [ngClass]="
                                        data.alerts.severity.open.critical > 0
                                            ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                            : data.alerts.openTotal > 0
                                              ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                                              : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                                    "
                                >
                                    <mat-icon class="icon-size-5" aria-hidden="true">
                                        notifications_active
                                    </mat-icon>
                                </div>
                                <div class="min-w-0">
                                    <span class="block text-xs font-medium text-stone-500 dark:text-stone-400">
                                        {{ 'smartFleet.dashboard.openAlerts' | transloco }}
                                    </span>
                                    <span class="text-xl font-bold tabular-nums text-stone-900 dark:text-white">
                                        {{ data.alerts.openTotal }}
                                    </span>
                                </div>
                            </div>

                            <div class="mt-4 flex flex-wrap gap-1.5">
                                @if (data.alerts.severity.open.critical) {
                                    <span
                                        class="rounded-lg px-2 py-0.5 text-xs font-semibold tabular-nums"
                                        [ngClass]="severityClasses('critical')"
                                    >
                                        {{ data.alerts.severity.open.critical }}
                                        {{ 'smartFleet.severity.critical' | transloco }}
                                    </span>
                                }
                                @if (data.alerts.severity.open.warning) {
                                    <span
                                        class="rounded-lg px-2 py-0.5 text-xs font-semibold tabular-nums"
                                        [ngClass]="severityClasses('warning')"
                                    >
                                        {{ data.alerts.severity.open.warning }}
                                        {{ 'smartFleet.severity.warning' | transloco }}
                                    </span>
                                }
                                @if (data.alerts.severity.open.info) {
                                    <span
                                        class="rounded-lg px-2 py-0.5 text-xs font-semibold tabular-nums"
                                        [ngClass]="severityClasses('info')"
                                    >
                                        {{ data.alerts.severity.open.info }}
                                        {{ 'smartFleet.severity.info' | transloco }}
                                    </span>
                                }
                                @if (!data.alerts.openTotal) {
                                    <span
                                        class="rounded-lg bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
                                    >
                                        {{ 'smartFleet.dashboard.weekCreditsOk' | transloco }}
                                    </span>
                                }
                            </div>
                        </a>

                        <!-- 4. Credit Balance & Runway -->
                        <div
                            class="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"
                        >
                            <div class="flex items-center gap-3">
                                <div
                                    class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                                    [ngClass]="
                                        isRunwayLow()
                                            ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                                            : 'bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-300'
                                    "
                                >
                                    <mat-icon class="icon-size-5" aria-hidden="true">savings</mat-icon>
                                </div>
                                <div class="min-w-0">
                                    <span class="block text-xs font-medium text-stone-500 dark:text-stone-400">
                                        {{ 'smartFleet.dashboard.creditBalance' | transloco }}
                                    </span>
                                    <span class="text-xl font-bold tabular-nums text-stone-900 dark:text-white">
                                        {{ (runway()?.balance ?? 0) | number:'1.0-2' }}
                                    </span>
                                </div>
                            </div>

                            <p class="mt-4 text-xs text-stone-500 dark:text-stone-400">
                                @if (isSandboxMode() && !hasRunwayBurn()) {
                                    {{ 'smartFleet.dashboard.runwaySandbox' | transloco }}
                                } @else if (isRunwayCapped()) {
                                    {{ 'smartFleet.dashboard.runwayCap' | transloco }}
                                } @else if (roundedRunwayDays() !== null) {
                                    {{
                                        'smartFleet.dashboard.runwayDays'
                                            | transloco: { days: roundedRunwayDays() }
                                    }}
                                } @else {
                                    {{ 'smartFleet.dashboard.noMonitoringYet' | transloco }}
                                }
                            </p>
                        </div>
                    </div>
                </section>

                <!-- Section 2: Priority Risk Triage Strip -->
                <section
                    class="rounded-2xl border border-stone-200/90 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900"
                    aria-labelledby="fleet-triage-title"
                >
                    <div class="border-b border-stone-200/90 px-5 py-4 dark:border-gray-800">
                        <h2 id="fleet-triage-title" class="text-base font-semibold text-stone-900 dark:text-white">
                            {{ 'smartFleet.dashboard.weekTitle' | transloco }}
                        </h2>
                        <p class="mt-0.5 text-sm text-stone-500 dark:text-stone-400">
                            {{ 'smartFleet.dashboard.weekHint' | transloco }}
                        </p>
                    </div>

                    <div class="grid grid-cols-1 gap-3 p-5 md:grid-cols-3">
                        <!-- 1. Due within 7 days / Already expired -->
                        <button
                            type="button"
                            (click)="scrollToExpiring()"
                            class="fleet-card-interactive flex items-start gap-3 rounded-2xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                            [ngClass]="
                                dueThisWeek().length
                                    ? 'border-red-200 bg-red-50/80 hover:bg-red-50 dark:border-red-900/50 dark:bg-red-950/30 dark:hover:bg-red-950/45'
                                    : 'border-stone-200 bg-stone-50/70 hover:bg-stone-100/70 dark:border-gray-800 dark:bg-gray-950/40 dark:hover:bg-gray-800/50'
                            "
                        >
                            <mat-icon
                                class="icon-size-6 shrink-0"
                                aria-hidden="true"
                                [ngClass]="
                                    dueThisWeek().length
                                        ? 'text-red-600 dark:text-red-400'
                                        : 'text-emerald-600 dark:text-emerald-400'
                                "
                            >
                                {{ dueThisWeek().length ? 'event_busy' : 'event_available' }}
                            </mat-icon>
                            <div class="min-w-0">
                                <p class="text-2xl font-bold tabular-nums text-stone-900 dark:text-white">
                                    {{ dueThisWeek().length }}
                                </p>
                                <p class="text-sm font-medium text-stone-700 dark:text-stone-200">
                                    {{ 'smartFleet.dashboard.weekDue' | transloco }}
                                </p>
                                @if (expiredCount()) {
                                    <p class="mt-0.5 text-xs font-medium text-red-700 dark:text-red-300">
                                        {{
                                            'smartFleet.dashboard.weekExpired'
                                                | transloco: { count: expiredCount() }
                                        }}
                                    </p>
                                }
                            </div>
                        </button>

                        <!-- 2. Active assets without rules -->
                        <a
                            routerLink="/smart-fleet/watch-rules"
                            class="fleet-card-interactive flex items-start gap-3 rounded-2xl border p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                            [ngClass]="
                                uncoveredAssets()?.length
                                    ? 'border-amber-200 bg-amber-50/80 hover:bg-amber-50 dark:border-amber-900/50 dark:bg-amber-950/30 dark:hover:bg-amber-950/45'
                                    : 'border-stone-200 bg-stone-50/70 hover:bg-stone-100/70 dark:border-gray-800 dark:bg-gray-950/40 dark:hover:bg-gray-800/50'
                            "
                        >
                            <mat-icon
                                class="icon-size-6 shrink-0"
                                aria-hidden="true"
                                [ngClass]="
                                    uncoveredAssets()?.length
                                        ? 'text-amber-600 dark:text-amber-400'
                                        : 'text-emerald-600 dark:text-emerald-400'
                                "
                            >
                                {{ uncoveredAssets()?.length ? 'rule' : 'verified' }}
                            </mat-icon>
                            <div class="min-w-0">
                                <p class="text-2xl font-bold tabular-nums text-stone-900 dark:text-white">
                                    {{ uncoveredAssets()?.length ?? '-' }}
                                </p>
                                <p class="text-sm font-medium text-stone-700 dark:text-stone-200">
                                    {{ 'smartFleet.dashboard.weekNoRules' | transloco }}
                                </p>
                                @if (uncoveredAssets()?.length) {
                                    <p class="mt-0.5 truncate text-xs text-amber-800 dark:text-amber-300">
                                        {{ uncoveredLabel() }}
                                    </p>
                                }
                            </div>
                        </a>

                        <!-- 3. Credit shortfall / Automation coverage -->
                        <a
                            [routerLink]="creditShortfall() ? '/add-credits' : '/subscription-plans'"
                            [queryParams]="creditShortfall() ? null : { focus: 'smart-fleet' }"
                            class="fleet-card-interactive flex items-start gap-3 rounded-2xl border p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                            [ngClass]="
                                creditShortfall()
                                    ? 'border-red-200 bg-red-50/80 hover:bg-red-50 dark:border-red-900/50 dark:bg-red-950/30 dark:hover:bg-red-950/45'
                                    : 'border-stone-200 bg-stone-50/70 hover:bg-stone-100/70 dark:border-gray-800 dark:bg-gray-950/40 dark:hover:bg-gray-800/50'
                            "
                        >
                            <mat-icon
                                class="icon-size-6 shrink-0"
                                aria-hidden="true"
                                [ngClass]="
                                    creditShortfall()
                                        ? 'text-red-600 dark:text-red-400'
                                        : 'text-emerald-600 dark:text-emerald-400'
                                "
                            >
                                {{ creditShortfall() ? 'savings' : 'check_circle' }}
                            </mat-icon>
                            <div class="min-w-0">
                                <p class="text-2xl font-bold tabular-nums text-stone-900 dark:text-white">
                                    @if (creditShortfall()) {
                                        {{ creditShortfall() | number:'1.0-2' }}
                                    } @else {
                                        {{ 'smartFleet.dashboard.weekCreditsOk' | transloco }}
                                    }
                                </p>
                                <p class="text-sm font-medium text-stone-700 dark:text-stone-200">
                                    @if (isSandboxMode()) {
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

                <!-- Section 3: Asymmetric 8/4 Operational Split -->
                <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <!-- Left (8 cols): Expirations & Grounding Horizon -->
                    <section
                        id="fleet-expiring"
                        class="flex scroll-mt-6 flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900 lg:col-span-8"
                        aria-labelledby="fleet-expiring-title"
                    >
                        <div
                            class="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200/90 px-5 py-4 dark:border-gray-800"
                        >
                            <h2
                                id="fleet-expiring-title"
                                class="text-base font-semibold text-stone-900 dark:text-white"
                            >
                                {{ 'smartFleet.dashboard.expiringSoon' | transloco }}
                            </h2>

                            <div
                                class="flex items-center gap-1 rounded-xl bg-stone-100 p-1 dark:bg-gray-950"
                                role="group"
                                [attr.aria-label]="'smartFleet.dashboard.expiringSoon' | transloco"
                            >
                                @for (option of horizonOptions; track option) {
                                    <button
                                        type="button"
                                        (click)="setHorizon(option)"
                                        [attr.aria-pressed]="horizonDays() === option"
                                        class="fleet-tactile-btn rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                                        [ngClass]="
                                            horizonDays() === option
                                                ? 'bg-amber-600 text-white shadow-sm dark:bg-amber-500 dark:text-gray-950'
                                                : 'text-stone-600 hover:bg-white/80 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-gray-800 dark:hover:text-white'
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
                                        <tr class="border-b border-stone-200/90 text-xs font-semibold text-stone-600 dark:border-gray-800 dark:text-stone-300">
                                            <th scope="col" class="fleet-sticky-cell px-5 py-3">
                                                {{ 'smartFleet.dashboard.activeAssets' | transloco }}
                                            </th>
                                            <th scope="col" class="px-4 py-3">
                                                {{ 'smartFleet.assets.nickname' | transloco }}
                                            </th>
                                            <th scope="col" class="px-4 py-3">
                                                {{ 'smartFleet.rules.check' | transloco }}
                                            </th>
                                            <th scope="col" class="px-4 py-3">
                                                {{ 'smartFleet.field.expiresAt' | transloco }}
                                            </th>
                                            <th scope="col" class="px-5 py-3 text-right">
                                                {{ 'smartFleet.field.status' | transloco }}
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody class="divide-y divide-stone-200/80 dark:divide-gray-800">
                                        @for (entry of expiring(); track entry.asset + ':' + entry.checkType + ':' + $index) {
                                            <tr class="transition-colors hover:bg-stone-50/80 dark:hover:bg-gray-800/40">
                                                <th scope="row" class="fleet-sticky-cell px-5 py-3 font-medium">
                                                    <a
                                                        [routerLink]="['/smart-fleet/assets', entry.asset]"
                                                        class="group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                                                    >
                                                        <mat-icon
                                                            class="icon-size-5 shrink-0 text-stone-500 group-hover:text-amber-600 dark:text-stone-400 dark:group-hover:text-amber-400"
                                                            aria-hidden="true"
                                                        >
                                                            {{ entryIcon(entry) }}
                                                        </mat-icon>
                                                        <span
                                                            class="rounded-lg bg-stone-100 px-2 py-0.5 font-mono text-xs font-semibold text-stone-800 transition-colors group-hover:bg-amber-50 group-hover:text-amber-800 dark:bg-gray-800 dark:text-stone-100 dark:group-hover:bg-amber-900/30 dark:group-hover:text-amber-300"
                                                        >
                                                            {{ entryIdentifier(entry) }}
                                                        </span>
                                                    </a>
                                                </th>
                                                <td
                                                    [attr.data-label]="'smartFleet.assets.nickname' | transloco"
                                                    class="px-4 py-3 text-stone-700 dark:text-stone-200"
                                                >
                                                    <span class="block max-w-[14rem] truncate">
                                                        {{ entry.nickname || entry.group || '-' }}
                                                    </span>
                                                </td>
                                                <td
                                                    [attr.data-label]="'smartFleet.rules.check' | transloco"
                                                    class="px-4 py-3"
                                                >
                                                    <span
                                                        class="inline-flex items-center rounded-lg bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-700 dark:bg-gray-800 dark:text-stone-300"
                                                    >
                                                        {{ 'smartFleet.checkType.' + entry.checkType | transloco }}
                                                    </span>
                                                </td>
                                                <td
                                                    [attr.data-label]="'smartFleet.field.expiresAt' | transloco"
                                                    class="px-4 py-3 tabular-nums text-xs text-stone-600 dark:text-stone-300"
                                                >
                                                    {{ formatDate(entry.expiresAt) }}
                                                </td>
                                                <td
                                                    [attr.data-label]="'smartFleet.field.status' | transloco"
                                                    class="px-5 py-3 text-right"
                                                >
                                                    <span
                                                        class="inline-flex items-center rounded-lg px-2 py-0.5 text-xs font-semibold tabular-nums"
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
                            <!-- Rich empty state -->
                            <div class="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
                                <div
                                    class="flex h-12 w-12 items-center justify-center rounded-2xl"
                                    [ngClass]="
                                        data.assets.active === 0 && isSandboxMode()
                                            ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                                            : data.assets.active > 0
                                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                                              : 'bg-stone-100 text-stone-600 dark:bg-gray-800 dark:text-stone-300'
                                    "
                                >
                                    <mat-icon class="icon-size-6" aria-hidden="true">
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
                                    <h3 class="mt-4 text-base font-semibold text-stone-900 dark:text-white">
                                        {{ 'smartFleet.sandbox.emptyCtaTitle' | transloco }}
                                    </h3>
                                    <p class="mt-1.5 max-w-md text-sm text-stone-500 dark:text-stone-400">
                                        {{ 'smartFleet.sandbox.emptyCtaBody' | transloco }}
                                    </p>
                                } @else if (data.assets.active === 0) {
                                    <h3 class="mt-4 text-base font-semibold text-stone-900 dark:text-white">
                                        {{ 'smartFleet.assets.empty' | transloco }}
                                    </h3>
                                    <p class="mt-1.5 max-w-md text-sm text-stone-500 dark:text-stone-400">
                                        {{ 'smartFleet.flow.caption' | transloco }}
                                    </p>
                                } @else {
                                    <h3 class="mt-4 text-base font-semibold text-stone-900 dark:text-white">
                                        {{ 'smartFleet.dashboard.nothingExpiring' | transloco }}
                                    </h3>
                                    <p class="mt-1.5 max-w-md text-sm text-stone-500 dark:text-stone-400">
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

                                <div class="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                                    @if (showSandboxDemoCta()) {
                                        <button
                                            type="button"
                                            (click)="loadSandboxDemo()"
                                            [disabled]="isSeedingDemo()"
                                            class="fleet-tactile-btn inline-flex min-h-[2.5rem] items-center gap-2 rounded-xl bg-amber-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-amber-500 dark:text-gray-950 dark:hover:bg-amber-400"
                                        >
                                            <mat-icon class="icon-size-4" aria-hidden="true">bolt</mat-icon>
                                            <span>{{ 'smartFleet.sandbox.loadDemo' | transloco }}</span>
                                        </button>
                                    }

                                    <a
                                        routerLink="/smart-fleet/assets"
                                        [queryParams]="{ type: 'vehicle', add: 1 }"
                                        class="fleet-tactile-btn inline-flex min-h-[2.5rem] items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-100 dark:hover:bg-gray-700"
                                    >
                                        <mat-icon class="icon-size-4" aria-hidden="true">add</mat-icon>
                                        <span>{{ 'smartFleet.assets.addAsset' | transloco }}</span>
                                    </a>

                                    <a
                                        routerLink="/smart-fleet/assets"
                                        [queryParams]="{ type: 'driver', add: 1 }"
                                        class="fleet-tactile-btn inline-flex min-h-[2.5rem] items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-100 dark:hover:bg-gray-700"
                                    >
                                        <mat-icon class="icon-size-4" aria-hidden="true">person_add</mat-icon>
                                        <span>{{ 'smartFleet.drivers.addDriver' | transloco }}</span>
                                    </a>
                                </div>
                            </div>
                        }
                    </section>

                    <!-- Right (4 cols): Automated Dispatch Gate + 30-Day Spend & Subscription Summary -->
                    <div class="flex flex-col gap-6 lg:col-span-4">
                        <!-- Automated Dispatch Gate Card -->
                        <section
                            class="flex flex-col gap-4 rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"
                            aria-labelledby="fleet-dispatch-gate-title"
                        >
                            <div class="flex items-start justify-between gap-3">
                                <div class="flex items-start gap-3">
                                    <div
                                        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                                    >
                                        <mat-icon class="icon-size-5" aria-hidden="true">webhook</mat-icon>
                                    </div>
                                    <div class="min-w-0">
                                        <h2
                                            id="fleet-dispatch-gate-title"
                                            class="text-base font-semibold text-stone-900 dark:text-white"
                                        >
                                            {{ 'smartFleet.dashboard.dispatchGateTitle' | transloco }}
                                        </h2>
                                    </div>
                                </div>

                                <span
                                    class="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold"
                                    [ngClass]="
                                        hasWebhookGate()
                                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                                            : data.rules.active > 0
                                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300'
                                              : 'bg-stone-100 text-stone-600 dark:bg-gray-800 dark:text-stone-300'
                                    "
                                >
                                    <span
                                        class="h-1.5 w-1.5 rounded-full"
                                        [ngClass]="
                                            hasWebhookGate()
                                                ? 'bg-emerald-500'
                                                : data.rules.active > 0
                                                  ? 'bg-amber-500'
                                                  : 'bg-stone-400'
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

                            <p class="text-sm text-stone-500 dark:text-stone-400">
                                {{ 'smartFleet.dashboard.dispatchGateSubtitle' | transloco }}
                            </p>

                            <div
                                class="flex flex-col divide-y divide-stone-200/80 rounded-xl border border-stone-200/80 bg-stone-50/80 dark:divide-gray-800 dark:border-gray-800 dark:bg-gray-950/50"
                            >
                                @for (event of dispatchGateEvents(); track event.type) {
                                    <div class="flex items-center justify-between gap-2 px-3 py-2.5">
                                        <div class="flex min-w-0 items-center gap-2">
                                            <span
                                                class="h-2 w-2 shrink-0 rounded-full"
                                                [ngClass]="
                                                    event.openCount > 0
                                                        ? 'bg-red-500'
                                                        : event.monitored
                                                          ? 'bg-emerald-500'
                                                          : 'bg-stone-300 dark:bg-gray-700'
                                                "
                                                aria-hidden="true"
                                            ></span>
                                            <div class="min-w-0">
                                                <p class="truncate text-xs font-semibold text-stone-800 dark:text-stone-100">
                                                    {{ 'smartFleet.alerts.type_' + event.type | transloco }}
                                                </p>
                                                <p class="font-mono text-[11px] text-stone-500 dark:text-stone-400">
                                                    {{ event.type }}
                                                </p>
                                            </div>
                                        </div>

                                        @if (event.openCount > 0) {
                                            <span
                                                class="shrink-0 rounded-lg bg-red-100 px-2 py-0.5 text-xs font-semibold tabular-nums text-red-700 dark:bg-red-900/30 dark:text-red-300"
                                            >
                                                {{ event.openCount }}
                                            </span>
                                        } @else {
                                            <span
                                                class="shrink-0 rounded-lg px-2 py-0.5 text-xs font-medium tabular-nums"
                                                [ngClass]="
                                                    event.monitored
                                                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                                                        : 'bg-stone-200/70 text-stone-600 dark:bg-gray-800 dark:text-stone-400'
                                                "
                                            >
                                                0
                                            </span>
                                        }
                                    </div>
                                }
                            </div>

                            <div class="flex flex-wrap items-center gap-2 pt-1">
                                <a
                                    routerLink="/smart-fleet/watch-rules"
                                    class="fleet-tactile-btn inline-flex min-h-[2.5rem] flex-1 items-center justify-center gap-1.5 rounded-xl bg-amber-600 px-3 py-2 text-xs font-semibold text-white shadow-sm hover:bg-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:bg-amber-500 dark:text-gray-950 dark:hover:bg-amber-400"
                                >
                                    <mat-icon class="icon-size-4" aria-hidden="true">tune</mat-icon>
                                    <span>{{ 'smartFleet.dashboard.dispatchGateAction' | transloco }}</span>
                                </a>

                                <a
                                    routerLink="/smart-fleet/alerts"
                                    class="fleet-tactile-btn inline-flex min-h-[2.5rem] flex-1 items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-100 dark:hover:bg-gray-700"
                                >
                                    <mat-icon class="icon-size-4" aria-hidden="true">gpp_maybe</mat-icon>
                                    <span>{{ 'smartFleet.dashboard.dispatchGateAlertAction' | transloco }}</span>
                                </a>
                            </div>
                        </section>

                        <!-- 30-Day Spend & Subscription Summary Card -->
                        <section
                            class="flex flex-col gap-5 rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"
                            aria-labelledby="fleet-spend-title"
                        >
                            <div>
                                <div class="flex items-center justify-between gap-2">
                                    <h2
                                        id="fleet-spend-title"
                                        class="text-base font-semibold text-stone-900 dark:text-white"
                                    >
                                        {{
                                            'smartFleet.dashboard.spendTitle'
                                                | transloco: { days: spend()?.windowDays ?? 30 }
                                        }}
                                    </h2>
                                    <span
                                        class="rounded-lg bg-stone-100 px-2 py-0.5 text-xs font-medium tabular-nums text-stone-600 dark:bg-gray-800 dark:text-stone-300"
                                    >
                                        {{ spend()?.windowDays ?? 30 }}d
                                    </span>
                                </div>

                                <p class="mt-2 text-2xl font-bold tabular-nums text-stone-900 dark:text-white">
                                    {{ (spend()?.totalCredits ?? 0) | number:'1.0-2' }}
                                </p>
                                <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                                    {{
                                        'smartFleet.dashboard.creditsAcross'
                                            | transloco
                                                : {
                                                      credits: formattedSpendCredits(),
                                                      checks: spend()?.totalChecks ?? 0
                                                  }
                                    }}
                                </p>

                                <div class="mt-3 flex flex-col gap-2">
                                    @for (row of spend()?.byCheckType ?? []; track row.checkType) {
                                        <div class="flex items-center justify-between text-sm">
                                            <span class="text-stone-600 dark:text-stone-300">
                                                {{ 'smartFleet.checkType.' + row.checkType | transloco }}
                                            </span>
                                            <span class="font-semibold tabular-nums text-stone-900 dark:text-white">
                                                {{ row.credits | number:'1.0-2' }}
                                                <span class="font-normal text-stone-500 dark:text-stone-400">
                                                    ({{ row.checks }})
                                                </span>
                                            </span>
                                        </div>
                                    } @empty {
                                        <p class="text-sm text-stone-500 dark:text-stone-400">
                                            {{ 'smartFleet.dashboard.noSpendYet' | transloco }}
                                        </p>
                                    }
                                </div>
                            </div>

                            <div class="border-t border-stone-200/80 pt-4 dark:border-gray-800">
                                <div class="flex items-center justify-between gap-2">
                                    <h3 class="text-base font-semibold text-stone-900 dark:text-white">
                                        {{ 'smartFleet.dashboard.planTitle' | transloco }}
                                    </h3>
                                    @if (isSandboxMode()) {
                                        <span
                                            class="rounded-lg bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                                        >
                                            {{ 'smartFleet.sandbox.badge' | transloco }}
                                        </span>
                                    } @else if (billing()?.isPaidPlan) {
                                        <span
                                            class="rounded-lg bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300"
                                        >
                                            {{ billing()?.tierLabel || plan()?.name }}
                                        </span>
                                    } @else {
                                        <span
                                            class="rounded-lg bg-stone-100 px-2 py-0.5 text-xs font-semibold text-stone-700 dark:bg-gray-800 dark:text-stone-200"
                                        >
                                            {{ billing()?.tierLabel || 'Pay-as-you-go' }}
                                        </span>
                                    }
                                </div>

                                <p class="mt-2 text-sm text-stone-600 dark:text-stone-300">
                                    {{
                                        'smartFleet.dashboard.planSummary'
                                            | transloco
                                                : {
                                                      used: data.assets.active,
                                                      limit: data.assets.limit
                                                  }
                                    }}
                                </p>
                                @if (plan()?.endDate) {
                                    <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                        {{
                                            'smartFleet.dashboard.renewsOn'
                                                | transloco: { date: formatDate(plan()!.endDate) }
                                        }}
                                    </p>
                                } @else if (isSandboxMode()) {
                                    <p class="mt-1 text-xs text-emerald-700 dark:text-emerald-300">
                                        {{ 'smartFleet.dashboard.runwaySandbox' | transloco }}
                                    </p>
                                }
                                <div class="mt-3 flex flex-wrap items-center gap-3">
                                    <a
                                        routerLink="/subscription-plans"
                                        [queryParams]="{ focus: 'smart-fleet' }"
                                        class="inline-flex items-center gap-1 rounded-lg text-sm font-semibold text-indigo-700 underline underline-offset-4 hover:text-indigo-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
                                    >
                                        {{ 'smartFleet.dashboard.managePlan' | transloco }}
                                    </a>
                                    <a
                                        routerLink="/add-credits"
                                        class="inline-flex items-center gap-1 rounded-lg text-sm font-semibold text-stone-700 underline underline-offset-4 hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-500 dark:text-stone-300 dark:hover:text-white"
                                    >
                                        {{ 'smartFleet.dashboard.addCredits' | transloco }}
                                    </a>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            }
        </div>
    </main>
</div>
`, styles: ["/* angular:styles/component:scss;5e4364c768e58eb23b3ae62203f2cf511761bc7d6f8e685845daacac3b2ad452;/private/tmp/promote-docs-link/smart-agent/dev/frontend/src/app/modules/smart-fleet/dashboard/fleet-dashboard.component.ts */\nfleet-dashboard {\n  display: block;\n}\nfleet-dashboard .mat-mdc-progress-spinner {\n  --mdc-circular-progress-active-indicator-color: currentColor;\n}\nfleet-dashboard .fleet-readiness-body {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1.25rem;\n}\n@supports not (container-type: inline-size) {\n  @media (min-width: 640px) {\n    fleet-dashboard .fleet-readiness-body {\n      display: grid;\n      grid-template-columns: auto minmax(0, 1fr);\n      align-items: center;\n      gap: 1.5rem;\n    }\n  }\n}\n@container (min-width: 520px) {\n  fleet-dashboard .fleet-readiness-body {\n    display: grid;\n    grid-template-columns: auto minmax(0, 1fr);\n    align-items: center;\n    gap: 1.5rem;\n  }\n}\n@media (prefers-reduced-motion: no-preference) {\n  fleet-dashboard .fleet-readiness-ring__progress {\n    transition: stroke-dashoffset 680ms cubic-bezier(0.16, 1, 0.3, 1), color 240ms ease;\n  }\n}\nfleet-dashboard .fleet-table-region {\n  max-block-size: min(440px, 65vh);\n}\nfleet-dashboard .fleet-table-region tbody tr:hover .fleet-sticky-cell {\n  background-color: var(--fleet-surface-muted);\n}\n@container (width < 560px) {\n  fleet-dashboard .fleet-table-region {\n    max-block-size: none;\n  }\n  fleet-dashboard .fleet-table-region table,\n  fleet-dashboard .fleet-table-region tbody,\n  fleet-dashboard .fleet-table-region tr,\n  fleet-dashboard .fleet-table-region th,\n  fleet-dashboard .fleet-table-region td {\n    display: block;\n    width: 100%;\n  }\n  fleet-dashboard .fleet-table-region thead {\n    display: none;\n  }\n  fleet-dashboard .fleet-table-region tbody {\n    padding: 0.75rem;\n  }\n  fleet-dashboard .fleet-table-region tbody tr {\n    margin-block-end: 0.75rem;\n    overflow: hidden;\n    border: 1px solid var(--fleet-border);\n    border-radius: 0.75rem;\n    background-color: var(--fleet-surface);\n  }\n  fleet-dashboard .fleet-table-region tbody tr:last-child {\n    margin-block-end: 0;\n  }\n  fleet-dashboard .fleet-table-region tbody th[scope=row] {\n    position: sticky;\n    inset-block-start: 0;\n    inset-inline-start: auto;\n    z-index: 2;\n    border-block-end: 1px solid var(--fleet-border);\n    background-color: var(--fleet-surface-muted);\n    padding: 0.625rem 0.875rem;\n  }\n  fleet-dashboard .fleet-table-region tbody td {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.75rem;\n    padding: 0.5rem 0.875rem;\n    text-align: right;\n  }\n  fleet-dashboard .fleet-table-region tbody td::before {\n    content: attr(data-label);\n    font-size: 0.75rem;\n    font-weight: 500;\n    color: var(--fleet-text-muted);\n    text-align: left;\n  }\n}\n/*# sourceMappingURL=fleet-dashboard.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FleetDashboardComponent, { className: "FleetDashboardComponent", filePath: "src/app/modules/smart-fleet/dashboard/fleet-dashboard.component.ts", lineNumber: 188 });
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
    loadComponent: () => import("./chunk-SRZSNKOV.js").then((m) => m.FleetAssetsComponent)
  },
  {
    path: "assets/:id",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartFleetAssets" } },
    loadComponent: () => import("./chunk-PCNKA5KB.js").then((m) => m.FleetAssetDetailComponent)
  },
  {
    path: "watch-rules",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartFleetRules" } },
    loadComponent: () => import("./chunk-55DTHATZ.js").then((m) => m.FleetWatchRulesComponent)
  },
  {
    path: "alerts",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartFleetRules" } },
    loadComponent: () => import("./chunk-N2ZY4S76.js").then((m) => m.FleetAlertsComponent)
  },
  {
    path: "live-demo",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartFleetAssets" } },
    loadComponent: () => import("./chunk-3EA5MRBQ.js").then((m) => m.FleetLiveDemoComponent)
  }
];
export {
  smart_fleet_routes_default as default
};
//# sourceMappingURL=chunk-RI6QIZC5.js.map
