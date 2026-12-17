import {
  FleetChannelIconComponent
} from "./chunk-5TWHUFJ4.js";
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
  HasStaffPermissionDirective
} from "./chunk-QDNISMRT.js";
import {
  MatMenu,
  MatMenuItem,
  MatMenuModule,
  MatMenuTrigger
} from "./chunk-LWVEZI5J.js";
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
  FormsModule
} from "./chunk-HJZ4SAGZ.js";
import "./chunk-3ID7RUMT.js";
import "./chunk-LQZIFUC2.js";
import "./chunk-ZHPFQEO4.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-UNY3GGBI.js";
import "./chunk-HPXEVPSN.js";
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
import {
  MatButtonModule
} from "./chunk-DECLK5W6.js";
import "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
import {
  CommonModule,
  Component,
  DecimalPipe,
  DestroyRef,
  NgClass,
  NgForOf,
  NgIf,
  ViewEncapsulation,
  computed,
  effect,
  inject,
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
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-H6CGBOPK.js";
import {
  __async,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-fleet/alerts/fleet-alerts.component.ts
var _c0 = (a0) => ({ count: a0 });
var _c1 = () => ({ add: 1 });
var _c2 = (a0) => ["/smart-fleet/assets", a0];
var _c3 = (a0, a1, a2) => ({ start: a0, end: a1, total: a2 });
var _c4 = (a0, a1) => ({ page: a0, pages: a1 });
function FleetAlertsComponent_span_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 45);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, ctx_r1.openTotalKpi()), " ");
  }
}
function FleetAlertsComponent_ng_container_27_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 47);
    \u0275\u0275listener("click", function FleetAlertsComponent_ng_container_27_button_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.acknowledgeSelected());
    });
    \u0275\u0275elementStart(1, "mat-icon", 48);
    \u0275\u0275text(2, "done_all");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.isAcknowledging());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 2, "smartFleet.alerts.acknowledgeSelected", \u0275\u0275pureFunction1(5, _c0, ctx_r1.selectedCount())));
  }
}
function FleetAlertsComponent_ng_container_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, FleetAlertsComponent_ng_container_27_button_1_Template, 6, 7, "button", 46);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasSelection());
  }
}
function FleetAlertsComponent_button_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 49)(1, "mat-icon", 50);
    \u0275\u0275text(2, "download");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    const exportMenu_r4 = \u0275\u0275reference(30);
    \u0275\u0275property("matMenuTriggerFor", exportMenu_r4)("disabled", ctx_r1.isExporting());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 3, "smartFleet.alerts.export"));
  }
}
function FleetAlertsComponent_button_81_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 51);
    \u0275\u0275listener("click", function FleetAlertsComponent_button_81_Template_button_click_0_listener() {
      const option_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setStatus(option_r6));
    });
    \u0275\u0275elementStart(1, "mat-icon", 52);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const option_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.status() === option_r6 ? "bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white");
    \u0275\u0275attribute("aria-pressed", ctx_r1.status() === option_r6);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.status() === option_r6 ? "!text-white dark:!text-zinc-900" : "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.statusIcon(option_r6));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 5, "smartFleet.alerts.status_" + option_r6));
  }
}
function FleetAlertsComponent_button_84_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 53);
    \u0275\u0275listener("click", function FleetAlertsComponent_button_84_Template_button_click_0_listener() {
      const option_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setSeverity(option_r8));
    });
    \u0275\u0275element(1, "span", 54);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const option_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.severity() === option_r8 ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900" : "border-zinc-200/90 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800");
    \u0275\u0275attribute("aria-pressed", ctx_r1.severity() === option_r8);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.severityDotClass(option_r8));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 4, "smartFleet.severity." + option_r8));
  }
}
function FleetAlertsComponent_div_86_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 57);
    \u0275\u0275element(1, "div", 58);
    \u0275\u0275elementStart(2, "div", 59);
    \u0275\u0275element(3, "div", 60)(4, "div", 61)(5, "div", 62);
    \u0275\u0275elementEnd();
    \u0275\u0275element(6, "div", 63);
    \u0275\u0275elementEnd();
  }
}
function FleetAlertsComponent_div_86_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 55);
    \u0275\u0275template(1, FleetAlertsComponent_div_86_div_1_Template, 7, 0, "div", 56);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.skeletonRows);
  }
}
function FleetAlertsComponent_div_87_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64)(1, "span", 65)(2, "mat-icon", 66);
    \u0275\u0275text(3, "notifications_off");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 67);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 68);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 69)(10, "a", 70)(11, "mat-icon", 48);
    \u0275\u0275text(12, "rule");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "a", 71)(16, "mat-icon", 50);
    \u0275\u0275text(17, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 5, "smartFleet.alerts.empty"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.tr("smartFleet.alerts.emptyHint", "Alerts appear here automatically when Watch Rules detect expiring documents, new traffic fines, or compliance changes."), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.tr("smartFleet.alerts.emptyConfigureRules", "Configure Watch Rules"));
    \u0275\u0275advance();
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(7, _c1));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.tr("smartFleet.alerts.emptyAddAsset", "Add Vehicle or Driver"));
  }
}
function FleetAlertsComponent_div_88_div_8_a_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 97)(1, "mat-icon", 90);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const alert_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("font-mono", !ctx_r1.isDriverAlert(alert_r11));
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(5, _c2, ctx_r1.assetId(alert_r11)));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.isDriverAlert(alert_r11) ? "badge" : "directions_car", " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.assetLabel(alert_r11), " ");
  }
}
function FleetAlertsComponent_div_88_div_8_p_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 98);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const alert_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", alert_r11.message, " ");
  }
}
function FleetAlertsComponent_div_88_div_8_span_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 99);
    \u0275\u0275element(1, "fleet-channel-icon", 100);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const delivery_r12 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", ctx_r1.deliveryTone(delivery_r12.status))("matTooltip", ctx_r1.deliveryLabel(delivery_r12.channel, delivery_r12.status));
    \u0275\u0275advance();
    \u0275\u0275property("channel", delivery_r12.channel);
  }
}
function FleetAlertsComponent_div_88_div_8_ng_container_31_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 102);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275listener("click", function FleetAlertsComponent_div_88_div_8_ng_container_31_button_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const alert_r11 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.acknowledge(alert_r11));
    });
    \u0275\u0275elementStart(3, "mat-icon", 103);
    \u0275\u0275text(4, "done");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(1, 3, "smartFleet.alerts.acknowledge"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 5, "smartFleet.alerts.acknowledge"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 7, "smartFleet.alerts.acknowledge"), " ");
  }
}
function FleetAlertsComponent_div_88_div_8_ng_container_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, FleetAlertsComponent_div_88_div_8_ng_container_31_button_1_Template, 7, 9, "button", 101);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const alert_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !alert_r11.acknowledgedAt);
  }
}
function FleetAlertsComponent_div_88_div_8_span_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 104)(1, "mat-icon", 90);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "smartFleet.alerts.acknowledged"), " ");
  }
}
function FleetAlertsComponent_div_88_div_8_div_33_div_33_span_5_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 126);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const delivery_r15 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xB7 ", delivery_r15.target, " ");
  }
}
function FleetAlertsComponent_div_88_div_8_div_33_div_33_span_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 123);
    \u0275\u0275element(1, "fleet-channel-icon", 124);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, FleetAlertsComponent_div_88_div_8_div_33_div_33_span_5_span_4_Template, 2, 1, "span", 125);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const delivery_r15 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275property("ngClass", ctx_r1.deliveryTone(delivery_r15.status));
    \u0275\u0275advance();
    \u0275\u0275property("channel", delivery_r15.channel);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.deliveryLabel(delivery_r15.channel, delivery_r15.status));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", delivery_r15.target);
  }
}
function FleetAlertsComponent_div_88_div_8_div_33_div_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 120)(1, "span", 115);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 121);
    \u0275\u0275template(5, FleetAlertsComponent_div_88_div_8_div_33_div_33_span_5_Template, 5, 4, "span", 122);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const alert_r11 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "smartFleet.alerts.inspectDeliveries"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", alert_r11.deliveries);
  }
}
function FleetAlertsComponent_div_88_div_8_div_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 105)(1, "div", 106)(2, "div", 10)(3, "div", 83)(4, "h3", 107);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "verifik-docs-link", 108);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 109);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 83)(12, "button", 110);
    \u0275\u0275listener("click", function FleetAlertsComponent_div_88_div_8_div_33_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r14);
      const alert_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.copyAlertJson(alert_r11));
    });
    \u0275\u0275elementStart(13, "mat-icon", 111);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 112);
    \u0275\u0275listener("click", function FleetAlertsComponent_div_88_div_8_div_33_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r14);
      const alert_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleExpand(alert_r11));
    });
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 113)(21, "div", 114)(22, "span", 115);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span", 116);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 114)(28, "span", 115);
    \u0275\u0275text(29);
    \u0275\u0275pipe(30, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "span", 117);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(33, FleetAlertsComponent_div_88_div_8_div_33_div_33_Template, 6, 4, "div", 118);
    \u0275\u0275elementStart(34, "pre", 119);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const alert_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 11, "smartFleet.alerts.inspectTitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 13, "smartFleet.alerts.inspectSubtitle"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.copiedAlertId() === alert_r11._id ? "check" : "content_copy", " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 15, ctx_r1.copiedAlertId() === alert_r11._id ? "smartFleet.alerts.inspectCopied" : "smartFleet.alerts.inspectCopy"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 17, "smartFleet.alerts.inspectClose"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(24, 19, "smartFleet.alerts.inspectSourceValue"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", alert_r11.sourceValue || "\u2014", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(30, 21, "smartFleet.alerts.inspectRule"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.ruleLabel(alert_r11), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", alert_r11.deliveries == null ? null : alert_r11.deliveries.length);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.alertWebhookJson(alert_r11));
  }
}
function FleetAlertsComponent_div_88_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 77)(1, "div", 78)(2, "input", 79);
    \u0275\u0275listener("change", function FleetAlertsComponent_div_88_div_8_Template_input_change_2_listener() {
      const alert_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleSelection(alert_r11));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 80)(4, "mat-icon", 81);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 82)(7, "div", 83)(8, "span", 84);
    \u0275\u0275element(9, "span", 54);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 28);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, FleetAlertsComponent_div_88_div_8_a_15_Template, 4, 7, "a", 85);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "p", 86);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275template(18, FleetAlertsComponent_div_88_div_8_p_18_Template, 2, 1, "p", 87);
    \u0275\u0275elementStart(19, "div", 88)(20, "span", 89)(21, "mat-icon", 90);
    \u0275\u0275text(22, "schedule");
    \u0275\u0275elementEnd();
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275template(24, FleetAlertsComponent_div_88_div_8_span_24_Template, 2, 3, "span", 91);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 92)(26, "button", 93);
    \u0275\u0275listener("click", function FleetAlertsComponent_div_88_div_8_Template_button_click_26_listener() {
      const alert_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleExpand(alert_r11));
    });
    \u0275\u0275elementStart(27, "mat-icon", 94);
    \u0275\u0275text(28, "code");
    \u0275\u0275elementEnd();
    \u0275\u0275text(29);
    \u0275\u0275pipe(30, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(31, FleetAlertsComponent_div_88_div_8_ng_container_31_Template, 2, 1, "ng-container", 17)(32, FleetAlertsComponent_div_88_div_8_span_32_Template, 5, 3, "span", 95);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(33, FleetAlertsComponent_div_88_div_8_div_33_Template, 36, 23, "div", 96);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const alert_r11 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("opacity-65", (alert_r11.acknowledgedAt || alert_r11.resolvedAt) && !ctx_r1.isExpanded(alert_r11));
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r1.isSelected(alert_r11));
    \u0275\u0275attribute("aria-label", ctx_r1.alertTitle(alert_r11));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.alertIcon(alert_r11.type));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r1.severityClasses(alert_r11.severity));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.severityDotClass(alert_r11.severity));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 21, "smartFleet.severity." + alert_r11.severity), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 23, ctx_r1.checkLabelKey(alert_r11.type)));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.assetId(alert_r11));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.alertTitle(alert_r11), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", alert_r11.message);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatDate(alert_r11.detectedAt), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", alert_r11.deliveries);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.isExpanded(alert_r11) ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900" : "border-zinc-200/90 bg-white text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800");
    \u0275\u0275attribute("aria-expanded", ctx_r1.isExpanded(alert_r11));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.isExpanded(alert_r11) ? "!text-white dark:!text-zinc-900" : "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(30, 25, ctx_r1.isExpanded(alert_r11) ? "smartFleet.alerts.inspectClose" : "smartFleet.alerts.inspectPayload"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("hasStaffPermission", "smartFleetRules.approve");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", alert_r11.acknowledgedAt);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isExpanded(alert_r11));
  }
}
function FleetAlertsComponent_div_88_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "div", 72)(2, "input", 73);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275listener("change", function FleetAlertsComponent_div_88_Template_input_change_2_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleSelectAll());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 74);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 75);
    \u0275\u0275template(8, FleetAlertsComponent_div_88_div_8_Template, 34, 27, "div", 76);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r1.allSelected());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 4, "smartFleet.alerts.selectAll"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 6, "smartFleet.alerts.selectAll"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.alerts());
  }
}
function FleetAlertsComponent_div_89_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 127)(1, "span", 128);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 26)(5, "button", 129);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275listener("click", function FleetAlertsComponent_div_89_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.previousPage());
    });
    \u0275\u0275elementStart(7, "mat-icon", 130);
    \u0275\u0275text(8, "chevron_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "span", 128);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 129);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275listener("click", function FleetAlertsComponent_div_89_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.nextPage());
    });
    \u0275\u0275elementStart(14, "mat-icon", 130);
    \u0275\u0275text(15, "chevron_right");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 6, "smartFleet.alerts.paginationRange", \u0275\u0275pureFunction3(16, _c3, ctx_r1.rangeStart(), ctx_r1.rangeEnd(), ctx_r1.total())), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !ctx_r1.canGoPrevious())("matTooltip", \u0275\u0275pipeBind1(6, 9, "smartFleet.previousPage"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(11, 11, "smartFleet.pageOf", \u0275\u0275pureFunction2(20, _c4, ctx_r1.page(), ctx_r1.pages())), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.canGoNext())("matTooltip", \u0275\u0275pipeBind1(13, 14, "smartFleet.nextPage"));
  }
}
var ALERT_TYPE_KEY_OVERRIDES = {
  fine_amount_changed: "smartFleet.alerts.type_comparendo_amount_changed"
};
var FleetAlertsComponent = class _FleetAlertsComponent {
  constructor() {
    this._fleetService = inject(SmartFleetService);
    this._authGate = inject(AuthRequiredGateService);
    this._transloco = inject(TranslocoService);
    this._snackBar = inject(MatSnackBar);
    this._destroyRef = inject(DestroyRef);
    this._lastSandboxRevision = 0;
    this._copyTimer = null;
    this.alerts = this._fleetService.alerts;
    this.isLoading = this._fleetService.isLoadingAlerts;
    this._pagination = this._fleetService.alertsPage;
    this.page = computed(() => this._pagination().page);
    this.pages = computed(() => this._pagination().pages);
    this.total = computed(() => this._pagination().total);
    this.rangeStart = computed(() => {
      const state = this._pagination();
      return state.total === 0 ? 0 : (state.page - 1) * state.perPage + 1;
    });
    this.rangeEnd = computed(() => {
      const state = this._pagination();
      return Math.min(state.page * state.perPage, state.total);
    });
    this.canGoPrevious = computed(() => this.page() > 1 && !this.isLoading());
    this.canGoNext = computed(() => this.page() < this.pages() && !this.isLoading());
    this.statuses = ["open", "acknowledged", "resolved", "all"];
    this.severities = ["critical", "warning", "info"];
    this.skeletonRows = [1, 2, 3, 4];
    this.status = signal("open");
    this.severity = signal(null);
    this.selected = signal(/* @__PURE__ */ new Set());
    this.expandedAlertId = signal(null);
    this.copiedAlertId = signal(null);
    this.isAcknowledging = signal(false);
    this.isExporting = signal(false);
    this.openTotalKpi = computed(() => {
      const dashboardTotal = this._fleetService.dashboard()?.alerts?.openTotal;
      if (typeof dashboardTotal === "number")
        return dashboardTotal;
      if (this.status() === "open" && !this.severity())
        return this.total();
      return this.alerts().filter((alert) => !alert.acknowledgedAt && !alert.resolvedAt).length;
    });
    this.criticalKpi = computed(() => {
      const dashboardCritical = this._fleetService.dashboard()?.alerts?.severity?.open?.critical;
      if (typeof dashboardCritical === "number")
        return dashboardCritical;
      return this.alerts().filter((alert) => alert.severity === "critical" && !alert.acknowledgedAt && !alert.resolvedAt).length;
    });
    this.warningKpi = computed(() => {
      const dashboardWarning = this._fleetService.dashboard()?.alerts?.severity?.open?.warning;
      if (typeof dashboardWarning === "number")
        return dashboardWarning;
      return this.alerts().filter((alert) => alert.severity === "warning" && !alert.acknowledgedAt && !alert.resolvedAt).length;
    });
    this.webhookDispatchedKpi = computed(() => this.alerts().reduce((count, alert) => count + (alert.deliveries?.filter((delivery) => delivery.channel === "webhook" && delivery.status === "sent").length ?? 0), 0));
    this.selectedCount = computed(() => this.selected().size);
    this.hasSelection = computed(() => this.selectedCount() > 0);
    this.allSelected = computed(() => {
      const alerts = this.alerts();
      return alerts.length > 0 && alerts.every((alert) => this.selected().has(alert._id));
    });
    this._destroyRef.onDestroy(() => {
      if (this._copyTimer)
        clearTimeout(this._copyTimer);
    });
    effect(() => {
      const revision = this._fleetService.sandboxRevision();
      if (revision > 0 && revision !== this._lastSandboxRevision) {
        this._lastSandboxRevision = revision;
        this.expandedAlertId.set(null);
        this.loadPage(1);
        this._fleetService.getDashboard().subscribe({ error: () => void 0 });
      }
    });
  }
  ngOnInit() {
    this._authGate.runWithAuthOrDialog({
      onAuthenticated: () => {
        this._fleetService.ensureDashboard();
        this.loadPage(1);
      },
      panelClass: "auth-required-dialog"
    });
  }
  loadPage(page) {
    this.selected.set(/* @__PURE__ */ new Set());
    this._fleetService.getAlerts(__spreadValues({
      page,
      status: this.status()
    }, this.severity() ? { severity: this.severity() } : {})).subscribe({
      next: () => {
        const expandedId = this.expandedAlertId();
        if (expandedId && !this.alerts().some((alert) => alert._id === expandedId)) {
          this.expandedAlertId.set(null);
        }
      },
      error: (err) => this._reportFailure("smartFleet.alerts.loadFailed", err)
    });
  }
  showAllOpen() {
    this.status.set("open");
    this.severity.set(null);
    this.loadPage(1);
  }
  setStatus(status) {
    this.status.set(status);
    this.loadPage(1);
  }
  setSeverity(severity) {
    this.severity.set(this.severity() === severity ? null : severity);
    this.loadPage(1);
  }
  previousPage() {
    if (this.canGoPrevious())
      this.loadPage(this.page() - 1);
  }
  nextPage() {
    if (this.canGoNext())
      this.loadPage(this.page() + 1);
  }
  toggleExpand(alert) {
    const id = alert._id ?? null;
    if (!id)
      return;
    this.expandedAlertId.set(this.expandedAlertId() === id ? null : id);
  }
  isExpanded(alert) {
    return Boolean(alert._id && this.expandedAlertId() === alert._id);
  }
  toggleSelection(alert) {
    this.selected.update((current) => {
      const next = new Set(current);
      if (next.has(alert._id))
        next.delete(alert._id);
      else
        next.add(alert._id);
      return next;
    });
  }
  isSelected(alert) {
    return this.selected().has(alert._id);
  }
  toggleSelectAll() {
    if (this.allSelected()) {
      this.selected.set(/* @__PURE__ */ new Set());
      return;
    }
    this.selected.set(new Set(this.alerts().map((alert) => alert._id)));
  }
  acknowledgeSelected() {
    if (!this.hasSelection() || this.isAcknowledging())
      return;
    this.isAcknowledging.set(true);
    this._fleetService.acknowledgeAlerts([...this.selected()]).subscribe({
      next: (response) => {
        this.isAcknowledging.set(false);
        this._snackBar.open(this._transloco.translate("smartFleet.alerts.acknowledgedCount", {
          count: response.data.acknowledged
        }), void 0, { duration: 3e3 });
        this.loadPage(this.page());
        this._fleetService.getDashboard().subscribe({ error: () => void 0 });
      },
      error: (err) => {
        this.isAcknowledging.set(false);
        this._reportFailure("smartFleet.alerts.acknowledgeFailed", err);
      }
    });
  }
  acknowledge(alert) {
    this._fleetService.acknowledgeAlert(alert._id).subscribe({
      next: () => {
        this.loadPage(this.page());
        this._fleetService.getDashboard().subscribe({ error: () => void 0 });
      },
      error: (err) => this._reportFailure("smartFleet.alerts.acknowledgeFailed", err)
    });
  }
  /** Exported server-side so the file matches what the backend considers an alert. */
  export(format) {
    this.isExporting.set(true);
    this._fleetService.exportAlerts(__spreadValues({
      format
    }, this.severity() ? { severity: this.severity() } : {})).subscribe({
      next: (blob) => {
        this.isExporting.set(false);
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `fleet-alerts.${format}`;
        link.click();
        URL.revokeObjectURL(url);
      },
      error: (err) => {
        this.isExporting.set(false);
        this._reportFailure("smartFleet.alerts.exportFailed", err);
      }
    });
  }
  isDriverAlert(alert) {
    const asset = alert.asset;
    if (asset && typeof asset !== "string" && asset.type === "driver")
      return true;
    return alert.type === "license_expiring" || alert.type === "license_expired" || alert.type === "new_driver_fine" || alert.type === "driver_fine_amount_changed";
  }
  assetLabel(alert) {
    const asset = alert.asset;
    if (!asset || typeof asset === "string")
      return "-";
    if (asset.type === "driver") {
      const doc = asset.ownerDocumentNumber ? `${asset.ownerDocumentType || "ID"} ${asset.ownerDocumentNumber}`.trim() : "";
      return asset.nickname || doc || "-";
    }
    return asset.plate || asset.vin || asset.nickname || "-";
  }
  assetId(alert) {
    const asset = alert.asset;
    if (!asset)
      return null;
    return typeof asset === "string" ? asset : asset._id ?? null;
  }
  alertTitle(alert) {
    const key = ALERT_TYPE_KEY_OVERRIDES[alert.type] ?? `smartFleet.alerts.type_${alert.type}`;
    const translated = this._transloco.translate(key);
    return translated && translated !== key ? translated : alert.title;
  }
  ruleLabel(alert) {
    const rule = alert.watchRule;
    if (!rule)
      return "-";
    if (typeof rule === "string")
      return rule;
    return rule.name || this._transloco.translate(`smartFleet.checkType.${rule.checkType}`);
  }
  alertWebhookJson(alert) {
    const asset = alert.asset;
    const serializedAsset = asset && typeof asset === "object" ? {
      id: asset._id ?? null,
      type: asset.type ?? "vehicle",
      plate: asset.plate ?? null,
      vin: asset.vin ?? null,
      ownerDocumentType: asset.ownerDocumentType ?? null,
      ownerDocumentNumber: asset.ownerDocumentNumber ?? null,
      nickname: asset.nickname ?? null,
      group: asset.group ?? null,
      country: asset.country ?? null
    } : asset ?? null;
    const body = {
      id: alert._id ?? null,
      event: `fleet_alert_${alert.type}`,
      severity: alert.severity,
      detectedAt: alert.detectedAt ?? null,
      sourceValue: alert.sourceValue ?? null,
      asset: serializedAsset,
      payload: alert.payload ?? {},
      deliveries: alert.deliveries ?? []
    };
    return JSON.stringify(body, null, 2);
  }
  copyAlertJson(alert) {
    return __async(this, null, function* () {
      const json = this.alertWebhookJson(alert);
      try {
        if (navigator.clipboard?.writeText) {
          yield navigator.clipboard.writeText(json);
        } else {
          const textarea = document.createElement("textarea");
          textarea.value = json;
          textarea.style.position = "fixed";
          textarea.style.opacity = "0";
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand("copy");
          document.body.removeChild(textarea);
        }
        if (alert._id) {
          this.copiedAlertId.set(alert._id);
          if (this._copyTimer)
            clearTimeout(this._copyTimer);
          this._copyTimer = setTimeout(() => {
            this.copiedAlertId.set(null);
          }, 2e3);
        }
        this._snackBar.open(this._transloco.translate("smartFleet.alerts.inspectCopied"), void 0, { duration: 2500 });
      } catch (err) {
        console.error("[SmartFleet] copy alert JSON failed", err);
      }
    });
  }
  statusIcon(status) {
    switch (status) {
      case "open":
        return "notifications";
      case "acknowledged":
        return "done";
      case "resolved":
        return "task_alt";
      default:
        return "inbox";
    }
  }
  severityIcon(severity) {
    switch (severity) {
      case "critical":
        return "error";
      case "warning":
        return "warning_amber";
      default:
        return "info";
    }
  }
  alertIcon(type) {
    if (type.startsWith("soat"))
      return "verified_user";
    if (type.startsWith("rtm"))
      return "build";
    if (type === "license_expiring" || type === "license_expired")
      return "badge";
    if (type === "new_comparendo" || type === "fine_amount_changed" || type === "comparendo_amount_changed" || type === "new_driver_fine" || type === "driver_fine_amount_changed") {
      return "gavel";
    }
    if (type === "ownership_changed")
      return "badge";
    if (type === "new_claim")
      return "car_crash";
    if (type === "check_failed")
      return "cloud_off";
    return "notifications";
  }
  checkLabelKey(type) {
    if (type.startsWith("soat"))
      return "smartFleet.checkType.soat";
    if (type.startsWith("rtm"))
      return "smartFleet.checkType.rtm";
    if (type === "license_expiring" || type === "license_expired") {
      return "smartFleet.checkType.driver_license";
    }
    if (type === "new_comparendo" || type === "fine_amount_changed" || type === "comparendo_amount_changed") {
      return "smartFleet.checkType.comparendos";
    }
    if (type === "new_driver_fine" || type === "driver_fine_amount_changed") {
      return "smartFleet.checkType.driver_fines";
    }
    if (type === "ownership_changed")
      return "smartFleet.checkType.ownership";
    if (type === "new_claim")
      return "smartFleet.checkType.claims";
    if (type === "check_failed")
      return "smartFleet.alerts.checkFailed";
    return "smartFleet.checkType.custom";
  }
  tr(key, fallback, params) {
    const translated = this._transloco.translate(key, params);
    return translated && translated !== key ? translated : fallback;
  }
  deliveryTone(status) {
    switch (status) {
      case "sent":
        return "border border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300";
      case "failed":
        return "border border-rose-200/80 bg-rose-50 text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300";
      case "skipped":
        return "border border-zinc-200/80 bg-zinc-100 text-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-500";
      default:
        return "border border-zinc-200/80 bg-zinc-100 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300";
    }
  }
  deliveryLabel(channel, status) {
    const name = this._transloco.translate("smartFleet.channel." + channel);
    const state = this._transloco.translate("smartFleet.alerts.delivery." + status);
    return `${name}: ${state}`;
  }
  severityDotClass(severity) {
    switch (severity) {
      case "critical":
        return "bg-rose-500";
      case "warning":
        return "bg-blue-500";
      default:
        return "bg-zinc-400 dark:bg-zinc-500";
    }
  }
  severityClasses(severity) {
    switch (severity) {
      case "critical":
        return "border border-rose-200/80 bg-rose-50 text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300";
      case "warning":
        return "border border-blue-200/80 bg-blue-50 text-blue-700 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-300";
      default:
        return "border border-zinc-200/80 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300";
    }
  }
  formatDate(value) {
    if (!value)
      return "-";
    return new Date(value).toLocaleString();
  }
  _reportFailure(key, error) {
    const detail = error?.error;
    const message = this._transloco.translate(key);
    console.error("[SmartFleet]", key, error);
    this._snackBar.open(detail?.message ? `${message}: ${detail.message}` : message, this._transloco.translate("smartFleet.dismiss"), { duration: 6e3 });
  }
  static {
    this.\u0275fac = function FleetAlertsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _FleetAlertsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FleetAlertsComponent, selectors: [["fleet-alerts"]], decls: 90, vars: 50, consts: [["exportMenu", "matMenu"], [1, "fleet-shell", "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "fleet-shell__header", "border-b", "border-zinc-200/80", "bg-white", "dark:border-zinc-800", "dark:bg-zinc-950"], [1, "mx-auto", "max-w-[1480px]", "px-5", "pt-5", "md:px-7", "md:pt-6"], ["aria-label", "Breadcrumb", 1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/home", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], ["aria-hidden", "true", 1, "!mx-1.5", "!h-4", "!w-4", "!text-[16px]", "text-zinc-400"], ["routerLink", "/smart-fleet", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], ["aria-current", "page", 1, "font-semibold", "text-zinc-900", "dark:text-white"], [1, "fleet-page-head", "mt-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-4", "pb-4"], [1, "min-w-0"], [1, "flex", "flex-wrap", "items-center", "gap-2.5"], [1, "text-xl", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white", "md:text-2xl"], ["class", "inline-flex items-center rounded-full border border-zinc-200/90 bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200", 4, "ngIf"], ["topic", "smartFleetWebhooks"], [1, "mt-0.5", "truncate", "text-xs", "text-zinc-500", "dark:text-zinc-400", "sm:text-sm"], [1, "fleet-actions", "fleet-actions--toolbar", "flex", "shrink-0", "flex-wrap", "items-center", "gap-2"], [4, "hasStaffPermission"], ["type", "button", "class", "fleet-tactile-btn inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800", 3, "matMenuTriggerFor", "disabled", 4, "hasStaffPermission"], ["mat-menu-item", "", "type", "button", 3, "click"], [1, "border-t", "border-zinc-100", "dark:border-zinc-800/80"], [3, "showCreditsChip"], [1, "fleet-shell__main", "flex", "flex-auto", "flex-col", "px-5", "pb-24", "pt-6", "md:px-7", "md:pt-7"], [1, "mx-auto", "flex", "w-full", "max-w-[1480px]", "flex-col", "gap-5"], [1, "grid", "grid-cols-2", "gap-3", "lg:grid-cols-4"], ["type", "button", 1, "fleet-card-interactive", "flex", "flex-col", "justify-between", "rounded-xl", "border", "bg-white", "p-4", "text-left", "shadow-xs", "transition-colors", "dark:bg-zinc-900/90", 3, "click", "ngClass"], [1, "flex", "items-center", "gap-2"], ["aria-hidden", "true", 1, "h-2", "w-2", "rounded-full", "bg-zinc-900", "dark:bg-zinc-100"], [1, "text-xs", "font-medium", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-2.5", "text-2xl", "font-semibold", "tabular-nums", "text-zinc-900", "dark:text-white"], ["aria-hidden", "true", 1, "h-2", "w-2", "rounded-full", "bg-rose-500"], ["aria-hidden", "true", 1, "h-2", "w-2", "rounded-full", "bg-blue-500"], [1, "flex", "flex-col", "justify-between", "rounded-xl", "border", "border-zinc-200/85", "bg-white", "p-4", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], ["aria-hidden", "true", 1, "h-2", "w-2", "rounded-full", "bg-emerald-500"], [1, "flex", "flex-wrap", "items-center", "gap-3", "rounded-xl", "border", "border-zinc-200/85", "bg-white", "p-3", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], ["role", "group", 1, "inline-flex", "flex-wrap", "items-center", "gap-1", "rounded-lg", "border", "border-zinc-200/90", "bg-zinc-100/80", "p-1", "dark:border-zinc-700", "dark:bg-zinc-950"], ["type", "button", "class", "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-all", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["aria-hidden", "true", 1, "hidden", "h-5", "w-px", "bg-zinc-200", "dark:bg-zinc-800", "sm:inline-block"], ["role", "group", 1, "flex", "flex-wrap", "items-center", "gap-1.5"], ["type", "button", "class", "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-all", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [1, "overflow-hidden", "rounded-xl", "border", "border-zinc-200/85", "bg-white", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], ["class", "flex flex-col divide-y divide-zinc-100 dark:divide-zinc-800", 4, "ngIf"], ["class", "flex flex-col items-center justify-center px-6 py-16 text-center", 4, "ngIf"], [4, "ngIf"], ["class", "flex flex-wrap items-center justify-between gap-3", 4, "ngIf"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100", "px-2.5", "py-0.5", "text-xs", "font-semibold", "tabular-nums", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], ["type", "button", "class", "fleet-tactile-btn inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white", 3, "disabled", "click", 4, "ngIf"], ["type", "button", 1, "fleet-tactile-btn", "inline-flex", "min-h-[36px]", "items-center", "justify-center", "gap-1.5", "rounded-lg", "bg-zinc-900", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click", "disabled"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"], ["type", "button", 1, "fleet-tactile-btn", "inline-flex", "min-h-[36px]", "items-center", "justify-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-zinc-700", "shadow-xs", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "disabled:opacity-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "matMenuTriggerFor", "disabled"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-[16px]"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-md", "px-3", "py-1.5", "text-xs", "font-semibold", "transition-all", 3, "click", "ngClass"], ["aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "!text-[14px]", 3, "ngClass"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "px-3", "py-1", "text-xs", "font-semibold", "transition-all", 3, "click", "ngClass"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full", 3, "ngClass"], [1, "flex", "flex-col", "divide-y", "divide-zinc-100", "dark:divide-zinc-800"], ["class", "flex items-start gap-4 px-5 py-4", 4, "ngFor", "ngForOf"], [1, "flex", "items-start", "gap-4", "px-5", "py-4"], [1, "fleet-skeleton", "h-10", "w-10", "shrink-0", "rounded-xl"], [1, "flex", "flex-1", "flex-col", "gap-2"], [1, "fleet-skeleton", "h-4", "w-48"], [1, "fleet-skeleton", "h-4", "w-72"], [1, "fleet-skeleton", "h-3", "w-full", "max-w-md"], [1, "fleet-skeleton", "h-8", "w-28", "shrink-0", "rounded-lg"], [1, "flex", "flex-col", "items-center", "justify-center", "px-6", "py-16", "text-center"], [1, "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-50", "text-zinc-500", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-300"], [1, "!h-6", "!w-6", "!text-[24px]"], [1, "mt-4", "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-1", "max-w-md", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-5", "flex", "flex-wrap", "items-center", "justify-center", "gap-2"], ["routerLink", "/smart-fleet/watch-rules", 1, "fleet-tactile-btn", "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-lg", "bg-zinc-900", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white"], ["routerLink", "/smart-fleet/assets", 1, "fleet-tactile-btn", "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "queryParams"], [1, "flex", "items-center", "gap-3", "border-b", "border-zinc-200/80", "bg-zinc-50/80", "px-5", "py-2.5", "dark:border-zinc-800", "dark:bg-zinc-950/50"], ["type", "checkbox", 1, "h-4", "w-4", "cursor-pointer", "rounded", "border-zinc-300", "accent-zinc-900", "dark:border-zinc-600", "dark:accent-zinc-100", 3, "change", "checked"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "divide-y", "divide-zinc-100", "dark:divide-zinc-800/80"], ["class", "px-5 py-4 transition-colors hover:bg-zinc-50/70 dark:hover:bg-zinc-800/40", 3, "opacity-65", 4, "ngFor", "ngForOf"], [1, "px-5", "py-4", "transition-colors", "hover:bg-zinc-50/70", "dark:hover:bg-zinc-800/40"], [1, "flex", "flex-wrap", "items-start", "gap-3"], ["type", "checkbox", 1, "mt-1", "h-4", "w-4", "shrink-0", "cursor-pointer", "rounded", "border-zinc-300", "accent-zinc-900", "dark:border-zinc-600", "dark:accent-zinc-100", 3, "change", "checked"], [1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/80", "bg-zinc-50", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], [1, "!h-5", "!w-5", "!text-[20px]"], [1, "min-w-0", "flex-1"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "px-2", "py-0.5", "text-[11px]", "font-semibold", 3, "ngClass"], ["class", "inline-flex items-center gap-1 rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700", 3, "routerLink", "font-mono", 4, "ngIf"], [1, "mt-1.5", "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], ["class", "mt-0.5 text-xs text-zinc-600 dark:text-zinc-300", 4, "ngIf"], [1, "mt-2", "flex", "flex-wrap", "items-center", "gap-2"], [1, "inline-flex", "items-center", "gap-1", "text-xs", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], ["class", "flex h-7 w-7 items-center justify-center rounded-md", 3, "ngClass", "matTooltip", 4, "ngFor", "ngForOf"], [1, "flex", "shrink-0", "flex-wrap", "items-center", "gap-2"], ["type", "button", 1, "inline-flex", "min-h-[32px]", "items-center", "gap-1.5", "rounded-lg", "border", "px-2.5", "py-1", "text-xs", "font-semibold", "transition-colors", 3, "click", "ngClass"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", 3, "ngClass"], ["class", "inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300", 4, "ngIf"], ["class", "mt-4 rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/70", 4, "ngIf"], [1, "inline-flex", "items-center", "gap-1", "rounded-md", "border", "border-zinc-200/80", "bg-zinc-50", "px-2", "py-0.5", "text-xs", "font-semibold", "text-zinc-800", "transition-colors", "hover:bg-zinc-100", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200", "dark:hover:bg-zinc-700", 3, "routerLink"], [1, "mt-0.5", "text-xs", "text-zinc-600", "dark:text-zinc-300"], [1, "flex", "h-7", "w-7", "items-center", "justify-center", "rounded-md", 3, "ngClass", "matTooltip"], [1, "scale-90", 3, "channel"], ["type", "button", "class", "inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-2.5 py-1 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800", 3, "matTooltip", "click", 4, "ngIf"], ["type", "button", 1, "inline-flex", "min-h-[32px]", "items-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-2.5", "py-1", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click", "matTooltip"], [1, "!h-4", "!w-4", "!text-[16px]"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "bg-emerald-50", "px-2.5", "py-1", "text-xs", "font-semibold", "text-emerald-700", "dark:bg-emerald-950/40", "dark:text-emerald-300"], [1, "mt-4", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/70", "p-4", "dark:border-zinc-800", "dark:bg-zinc-950/70"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], ["topic", "smartFleetWebhooks", "variant", "pill"], [1, "mt-0.5", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "inline-flex", "min-h-[32px]", "items-center", "gap-1.5", "rounded-lg", "bg-zinc-900", "px-3", "py-1.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "!text-white", "dark:!text-zinc-900"], ["type", "button", 1, "inline-flex", "min-h-[32px]", "items-center", "gap-1", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-2.5", "py-1.5", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-100", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], [1, "mt-3", "grid", "gap-2", "text-xs", "sm:grid-cols-2"], [1, "rounded-lg", "border", "border-zinc-200/80", "bg-white", "px-3", "py-2", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "block", "text-[10px]", "font-semibold", "uppercase", "tracking-wide", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-0.5", "block", "break-all", "font-mono", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-0.5", "block", "text-zinc-900", "dark:text-zinc-100"], ["class", "mt-3", 4, "ngIf"], [1, "mt-3", "max-h-80", "overflow-auto", "rounded-lg", "border", "border-zinc-800", "bg-zinc-950", "p-4", "font-mono", "text-xs", "leading-relaxed", "text-zinc-100"], [1, "mt-3"], [1, "mt-1.5", "flex", "flex-wrap", "gap-1.5"], ["class", "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium", 3, "ngClass", 4, "ngFor", "ngForOf"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "px-2.5", "py-1", "text-xs", "font-medium", 3, "ngClass"], [1, "scale-75", 3, "channel"], ["class", "font-mono opacity-80", 4, "ngIf"], [1, "font-mono", "opacity-80"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3"], [1, "text-xs", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "inline-flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "text-zinc-600", "transition-colors", "hover:bg-zinc-50", "disabled:opacity-40", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-300", "dark:hover:bg-zinc-800", 3, "click", "disabled", "matTooltip"], [1, "!h-4", "!w-4", "!text-[18px]"]], template: function FleetAlertsComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 1)(1, "header", 2)(2, "div", 3)(3, "nav", 4)(4, "a", 5);
        \u0275\u0275text(5, " Verifik ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "mat-icon", 6);
        \u0275\u0275text(7, " chevron_right ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "a", 7);
        \u0275\u0275text(9, " SmartFleet ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "mat-icon", 6);
        \u0275\u0275text(11, " chevron_right ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "span", 8);
        \u0275\u0275text(13);
        \u0275\u0275pipe(14, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(15, "div", 9)(16, "div", 10)(17, "div", 11)(18, "h1", 12);
        \u0275\u0275text(19);
        \u0275\u0275pipe(20, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275template(21, FleetAlertsComponent_span_21_Template, 3, 3, "span", 13);
        \u0275\u0275element(22, "verifik-docs-link", 14);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "p", 15);
        \u0275\u0275text(24);
        \u0275\u0275pipe(25, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(26, "div", 16);
        \u0275\u0275template(27, FleetAlertsComponent_ng_container_27_Template, 2, 1, "ng-container", 17)(28, FleetAlertsComponent_button_28_Template, 6, 5, "button", 18);
        \u0275\u0275elementStart(29, "mat-menu", null, 0)(31, "button", 19);
        \u0275\u0275listener("click", function FleetAlertsComponent_Template_button_click_31_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.export("csv"));
        });
        \u0275\u0275text(32, "CSV");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "button", 19);
        \u0275\u0275listener("click", function FleetAlertsComponent_Template_button_click_33_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.export("xlsx"));
        });
        \u0275\u0275text(34, "XLSX");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(35, "button", 19);
        \u0275\u0275listener("click", function FleetAlertsComponent_Template_button_click_35_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.export("jsonl"));
        });
        \u0275\u0275text(36, "JSONL");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(37, "div", 20);
        \u0275\u0275element(38, "fleet-nav", 21);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(39, "main", 22)(40, "div", 23)(41, "section", 24)(42, "button", 25);
        \u0275\u0275listener("click", function FleetAlertsComponent_Template_button_click_42_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.showAllOpen());
        });
        \u0275\u0275elementStart(43, "div", 26);
        \u0275\u0275element(44, "span", 27);
        \u0275\u0275elementStart(45, "span", 28);
        \u0275\u0275text(46);
        \u0275\u0275pipe(47, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(48, "span", 29);
        \u0275\u0275text(49);
        \u0275\u0275pipe(50, "number");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(51, "button", 25);
        \u0275\u0275listener("click", function FleetAlertsComponent_Template_button_click_51_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.setSeverity("critical"));
        });
        \u0275\u0275elementStart(52, "div", 26);
        \u0275\u0275element(53, "span", 30);
        \u0275\u0275elementStart(54, "span", 28);
        \u0275\u0275text(55);
        \u0275\u0275pipe(56, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(57, "span", 29);
        \u0275\u0275text(58);
        \u0275\u0275pipe(59, "number");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(60, "button", 25);
        \u0275\u0275listener("click", function FleetAlertsComponent_Template_button_click_60_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.setSeverity("warning"));
        });
        \u0275\u0275elementStart(61, "div", 26);
        \u0275\u0275element(62, "span", 31);
        \u0275\u0275elementStart(63, "span", 28);
        \u0275\u0275text(64);
        \u0275\u0275pipe(65, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(66, "span", 29);
        \u0275\u0275text(67);
        \u0275\u0275pipe(68, "number");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(69, "div", 32)(70, "div", 26);
        \u0275\u0275element(71, "span", 33);
        \u0275\u0275elementStart(72, "span", 28);
        \u0275\u0275text(73);
        \u0275\u0275pipe(74, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(75, "span", 29);
        \u0275\u0275text(76);
        \u0275\u0275pipe(77, "number");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(78, "div", 34)(79, "div", 35);
        \u0275\u0275pipe(80, "transloco");
        \u0275\u0275template(81, FleetAlertsComponent_button_81_Template, 6, 7, "button", 36);
        \u0275\u0275elementEnd();
        \u0275\u0275element(82, "span", 37);
        \u0275\u0275elementStart(83, "div", 38);
        \u0275\u0275template(84, FleetAlertsComponent_button_84_Template, 5, 6, "button", 39);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(85, "div", 40);
        \u0275\u0275template(86, FleetAlertsComponent_div_86_Template, 2, 1, "div", 41)(87, FleetAlertsComponent_div_87_Template, 20, 8, "div", 42)(88, FleetAlertsComponent_div_88_Template, 9, 8, "div", 43);
        \u0275\u0275elementEnd();
        \u0275\u0275template(89, FleetAlertsComponent_div_89_Template, 16, 23, "div", 44);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(13);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 26, "smartFleet.nav.alerts"), " ");
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(20, 28, "smartFleet.alerts.title"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.openTotalKpi() > 0);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(25, 30, "smartFleet.alerts.subtitle"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("hasStaffPermission", "smartFleetRules.approve");
        \u0275\u0275advance();
        \u0275\u0275property("hasStaffPermission", "smartFleetRules.export");
        \u0275\u0275advance(10);
        \u0275\u0275property("showCreditsChip", false);
        \u0275\u0275advance(4);
        \u0275\u0275property("ngClass", ctx.status() === "open" && !ctx.severity() ? "border-zinc-900 dark:border-zinc-100" : "border-zinc-200/85 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(47, 32, "smartFleet.alerts.kpisOpenTotal"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(50, 34, ctx.openTotalKpi()), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.severity() === "critical" ? "border-zinc-900 dark:border-zinc-100" : "border-zinc-200/85 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(56, 36, "smartFleet.alerts.kpisCritical"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(59, 38, ctx.criticalKpi()), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.severity() === "warning" ? "border-zinc-900 dark:border-zinc-100" : "border-zinc-200/85 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(65, 40, "smartFleet.alerts.kpisWarning"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(68, 42, ctx.warningKpi()), " ");
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(74, 44, "smartFleet.alerts.kpisWebhookDelivered"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(77, 46, ctx.webhookDispatchedKpi()), " ");
        \u0275\u0275advance(3);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(80, 48, "smartFleet.field.status"));
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.statuses);
        \u0275\u0275advance(2);
        \u0275\u0275attribute("aria-label", ctx.tr("smartFleet.alerts.filterSeverity", "Severity"));
        \u0275\u0275advance();
        \u0275\u0275property("ngForOf", ctx.severities);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.isLoading() && !ctx.alerts().length);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.isLoading() && !ctx.alerts().length);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.alerts().length);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.pages() > 1);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      NgForOf,
      NgIf,
      DecimalPipe,
      FormsModule,
      TranslocoModule,
      TranslocoPipe,
      RouterModule,
      RouterLink,
      MatButtonModule,
      MatIconModule,
      MatIcon,
      MatTooltipModule,
      MatTooltip,
      MatMenuModule,
      MatMenu,
      MatMenuItem,
      MatMenuTrigger,
      MatSnackBarModule,
      FleetNavComponent,
      FleetChannelIconComponent,
      HasStaffPermissionDirective,
      VerifikDocsLinkComponent
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FleetAlertsComponent, [{
    type: Component,
    args: [{ selector: "fleet-alerts", standalone: true, imports: [
      CommonModule,
      FormsModule,
      TranslocoModule,
      RouterModule,
      MatButtonModule,
      MatIconModule,
      MatTooltipModule,
      MatMenuModule,
      MatSnackBarModule,
      FleetNavComponent,
      FleetChannelIconComponent,
      HasStaffPermissionDirective,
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
                <a
                    routerLink="/smart-fleet"
                    class="cursor-pointer text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white"
                >
                    SmartFleet
                </a>
                <mat-icon class="!mx-1.5 !h-4 !w-4 !text-[16px] text-zinc-400" aria-hidden="true">
                    chevron_right
                </mat-icon>
                <span class="font-semibold text-zinc-900 dark:text-white" aria-current="page">
                    {{ 'smartFleet.nav.alerts' | transloco }}
                </span>
            </nav>

            <!-- Title + Actions -->
            <div class="fleet-page-head mt-4 flex flex-wrap items-center justify-between gap-4 pb-4">
                <div class="min-w-0">
                    <div class="flex flex-wrap items-center gap-2.5">
                        <h1 class="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white md:text-2xl">
                            {{ 'smartFleet.alerts.title' | transloco }}
                        </h1>
                        <span
                            *ngIf="openTotalKpi() > 0"
                            class="inline-flex items-center rounded-full border border-zinc-200/90 bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                        >
                            {{ openTotalKpi() | number }}
                        </span>
                        <verifik-docs-link topic="smartFleetWebhooks" />
                    </div>
                    <p class="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm">
                        {{ 'smartFleet.alerts.subtitle' | transloco }}
                    </p>
                </div>

                <div class="fleet-actions fleet-actions--toolbar flex shrink-0 flex-wrap items-center gap-2">
                    <ng-container *hasStaffPermission="'smartFleetRules.approve'">
                        <button
                            type="button"
                            *ngIf="hasSelection()"
                            [disabled]="isAcknowledging()"
                            (click)="acknowledgeSelected()"
                            class="fleet-tactile-btn inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                        >
                            <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900" aria-hidden="true">done_all</mat-icon>
                            <span>{{
                                'smartFleet.alerts.acknowledgeSelected'
                                    | transloco: { count: selectedCount() }
                            }}</span>
                        </button>
                    </ng-container>

                    <button
                        *hasStaffPermission="'smartFleetRules.export'"
                        type="button"
                        [matMenuTriggerFor]="exportMenu"
                        [disabled]="isExporting()"
                        class="fleet-tactile-btn inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">download</mat-icon>
                        <span>{{ 'smartFleet.alerts.export' | transloco }}</span>
                    </button>
                    <mat-menu #exportMenu="matMenu">
                        <button mat-menu-item type="button" (click)="export('csv')">CSV</button>
                        <button mat-menu-item type="button" (click)="export('xlsx')">XLSX</button>
                        <button mat-menu-item type="button" (click)="export('jsonl')">JSONL</button>
                    </mat-menu>
                </div>
            </div>

            <!-- Integrated Tablist -->
            <div class="border-t border-zinc-100 dark:border-zinc-800/80">
                <fleet-nav [showCreditsChip]="false" />
            </div>
        </div>
    </header>

    <main class="fleet-shell__main flex flex-auto flex-col px-5 pb-24 pt-6 md:px-7 md:pt-7">
        <div class="mx-auto flex w-full max-w-[1480px] flex-col gap-5">
            <!-- Monochrome KPI Strip (No orange active outlines) -->
            <section class="grid grid-cols-2 gap-3 lg:grid-cols-4">
                <button
                    type="button"
                    (click)="showAllOpen()"
                    class="fleet-card-interactive flex flex-col justify-between rounded-xl border bg-white p-4 text-left shadow-xs transition-colors dark:bg-zinc-900/90"
                    [ngClass]="
                        status() === 'open' && !severity()
                            ? 'border-zinc-900 dark:border-zinc-100'
                            : 'border-zinc-200/85 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700'
                    "
                >
                    <div class="flex items-center gap-2">
                        <span class="h-2 w-2 rounded-full bg-zinc-900 dark:bg-zinc-100" aria-hidden="true"></span>
                        <span class="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                            {{ 'smartFleet.alerts.kpisOpenTotal' | transloco }}
                        </span>
                    </div>
                    <span class="mt-2.5 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                        {{ openTotalKpi() | number }}
                    </span>
                </button>

                <button
                    type="button"
                    (click)="setSeverity('critical')"
                    class="fleet-card-interactive flex flex-col justify-between rounded-xl border bg-white p-4 text-left shadow-xs transition-colors dark:bg-zinc-900/90"
                    [ngClass]="
                        severity() === 'critical'
                            ? 'border-zinc-900 dark:border-zinc-100'
                            : 'border-zinc-200/85 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700'
                    "
                >
                    <div class="flex items-center gap-2">
                        <span class="h-2 w-2 rounded-full bg-rose-500" aria-hidden="true"></span>
                        <span class="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                            {{ 'smartFleet.alerts.kpisCritical' | transloco }}
                        </span>
                    </div>
                    <span class="mt-2.5 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                        {{ criticalKpi() | number }}
                    </span>
                </button>

                <button
                    type="button"
                    (click)="setSeverity('warning')"
                    class="fleet-card-interactive flex flex-col justify-between rounded-xl border bg-white p-4 text-left shadow-xs transition-colors dark:bg-zinc-900/90"
                    [ngClass]="
                        severity() === 'warning'
                            ? 'border-zinc-900 dark:border-zinc-100'
                            : 'border-zinc-200/85 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700'
                    "
                >
                    <div class="flex items-center gap-2">
                        <span class="h-2 w-2 rounded-full bg-blue-500" aria-hidden="true"></span>
                        <span class="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                            {{ 'smartFleet.alerts.kpisWarning' | transloco }}
                        </span>
                    </div>
                    <span class="mt-2.5 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                        {{ warningKpi() | number }}
                    </span>
                </button>

                <div
                    class="flex flex-col justify-between rounded-xl border border-zinc-200/85 bg-white p-4 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                >
                    <div class="flex items-center gap-2">
                        <span class="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
                        <span class="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                            {{ 'smartFleet.alerts.kpisWebhookDelivered' | transloco }}
                        </span>
                    </div>
                    <span class="mt-2.5 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                        {{ webhookDispatchedKpi() | number }}
                    </span>
                </div>
            </section>

            <!-- Separated Filter Toolbar: Status Segmented Tabs | Divider | Severity Filter Chips -->
            <div class="flex flex-wrap items-center gap-3 rounded-xl border border-zinc-200/85 bg-white p-3 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
                <!-- Status Segmented Pill Group -->
                <div
                    role="group"
                    [attr.aria-label]="'smartFleet.field.status' | transloco"
                    class="inline-flex flex-wrap items-center gap-1 rounded-lg border border-zinc-200/90 bg-zinc-100/80 p-1 dark:border-zinc-700 dark:bg-zinc-950"
                >
                    <button
                        *ngFor="let option of statuses"
                        type="button"
                        (click)="setStatus(option)"
                        [attr.aria-pressed]="status() === option"
                        class="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-all"
                        [ngClass]="
                            status() === option
                                ? 'bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900'
                                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                        "
                    >
                        <mat-icon
                            class="!h-3.5 !w-3.5 !text-[14px]"
                            [ngClass]="status() === option ? '!text-white dark:!text-zinc-900' : ''"
                            aria-hidden="true"
                        >{{ statusIcon(option) }}</mat-icon>
                        <span>{{ 'smartFleet.alerts.status_' + option | transloco }}</span>
                    </button>
                </div>

                <!-- Vertical Divider -->
                <span class="hidden h-5 w-px bg-zinc-200 dark:bg-zinc-800 sm:inline-block" aria-hidden="true"></span>

                <!-- Severity Filter Chips -->
                <div
                    role="group"
                    [attr.aria-label]="tr('smartFleet.alerts.filterSeverity', 'Severity')"
                    class="flex flex-wrap items-center gap-1.5"
                >
                    <button
                        *ngFor="let option of severities"
                        type="button"
                        (click)="setSeverity(option)"
                        [attr.aria-pressed]="severity() === option"
                        class="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-all"
                        [ngClass]="
                            severity() === option
                                ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                                : 'border-zinc-200/90 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800'
                        "
                    >
                        <span
                            class="h-1.5 w-1.5 rounded-full"
                            [ngClass]="severityDotClass(option)"
                            aria-hidden="true"
                        ></span>
                        <span>{{ 'smartFleet.severity.' + option | transloco }}</span>
                    </button>
                </div>
            </div>

            <!-- Alerts Feed -->
            <div
                class="overflow-hidden rounded-xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
            >
                <div class="flex flex-col divide-y divide-zinc-100 dark:divide-zinc-800" *ngIf="isLoading() && !alerts().length">
                    <div *ngFor="let row of skeletonRows" class="flex items-start gap-4 px-5 py-4">
                        <div class="fleet-skeleton h-10 w-10 shrink-0 rounded-xl"></div>
                        <div class="flex flex-1 flex-col gap-2">
                            <div class="fleet-skeleton h-4 w-48"></div>
                            <div class="fleet-skeleton h-4 w-72"></div>
                            <div class="fleet-skeleton h-3 w-full max-w-md"></div>
                        </div>
                        <div class="fleet-skeleton h-8 w-28 shrink-0 rounded-lg"></div>
                    </div>
                </div>

                <!-- Actionable Empty State -->
                <div
                    class="flex flex-col items-center justify-center px-6 py-16 text-center"
                    *ngIf="!isLoading() && !alerts().length"
                >
                    <span
                        class="flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-200/90 bg-zinc-50 text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                    >
                        <mat-icon class="!h-6 !w-6 !text-[24px]">notifications_off</mat-icon>
                    </span>
                    <p class="mt-4 text-sm font-semibold text-zinc-900 dark:text-white">
                        {{ 'smartFleet.alerts.empty' | transloco }}
                    </p>
                    <p class="mt-1 max-w-md text-xs text-zinc-500 dark:text-zinc-400">
                        {{
                            tr(
                                'smartFleet.alerts.emptyHint',
                                'Alerts appear here automatically when Watch Rules detect expiring documents, new traffic fines, or compliance changes.'
                            )
                        }}
                    </p>
                    <div class="mt-5 flex flex-wrap items-center justify-center gap-2">
                        <a
                            routerLink="/smart-fleet/watch-rules"
                            class="fleet-tactile-btn inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                        >
                            <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900" aria-hidden="true">rule</mat-icon>
                            <span>{{ tr('smartFleet.alerts.emptyConfigureRules', 'Configure Watch Rules') }}</span>
                        </a>
                        <a
                            routerLink="/smart-fleet/assets"
                            [queryParams]="{ add: 1 }"
                            class="fleet-tactile-btn inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                        >
                            <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">add</mat-icon>
                            <span>{{ tr('smartFleet.alerts.emptyAddAsset', 'Add Vehicle or Driver') }}</span>
                        </a>
                    </div>
                </div>

                <div *ngIf="alerts().length">
                    <div
                        class="flex items-center gap-3 border-b border-zinc-200/80 bg-zinc-50/80 px-5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/50"
                    >
                        <input
                            type="checkbox"
                            [checked]="allSelected()"
                            (change)="toggleSelectAll()"
                            class="h-4 w-4 cursor-pointer rounded border-zinc-300 accent-zinc-900 dark:border-zinc-600 dark:accent-zinc-100"
                            [attr.aria-label]="'smartFleet.alerts.selectAll' | transloco"
                        />
                        <span class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{{
                            'smartFleet.alerts.selectAll' | transloco
                        }}</span>
                    </div>

                    <div class="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                        <div
                            *ngFor="let alert of alerts()"
                            class="px-5 py-4 transition-colors hover:bg-zinc-50/70 dark:hover:bg-zinc-800/40"
                            [class.opacity-65]="(alert.acknowledgedAt || alert.resolvedAt) && !isExpanded(alert)"
                        >
                            <div class="flex flex-wrap items-start gap-3">
                                <input
                                    type="checkbox"
                                    [checked]="isSelected(alert)"
                                    (change)="toggleSelection(alert)"
                                    class="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-zinc-300 accent-zinc-900 dark:border-zinc-600 dark:accent-zinc-100"
                                    [attr.aria-label]="alertTitle(alert)"
                                />

                                <span
                                    class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                >
                                    <mat-icon class="!h-5 !w-5 !text-[20px]">{{ alertIcon(alert.type) }}</mat-icon>
                                </span>

                                <div class="min-w-0 flex-1">
                                    <div class="flex flex-wrap items-center gap-2">
                                        <span
                                            class="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold"
                                            [ngClass]="severityClasses(alert.severity)"
                                        >
                                            <span
                                                class="h-1.5 w-1.5 rounded-full"
                                                [ngClass]="severityDotClass(alert.severity)"
                                                aria-hidden="true"
                                            ></span>
                                            {{ 'smartFleet.severity.' + alert.severity | transloco }}
                                        </span>
                                        <span class="text-xs font-medium text-zinc-500 dark:text-zinc-400">{{
                                            checkLabelKey(alert.type) | transloco
                                        }}</span>
                                        <a
                                            *ngIf="assetId(alert)"
                                            [routerLink]="['/smart-fleet/assets', assetId(alert)]"
                                            class="inline-flex items-center gap-1 rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
                                            [class.font-mono]="!isDriverAlert(alert)"
                                        >
                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">
                                                {{ isDriverAlert(alert) ? 'badge' : 'directions_car' }}
                                            </mat-icon>
                                            {{ assetLabel(alert) }}
                                        </a>
                                    </div>
                                    <p class="mt-1.5 text-sm font-semibold text-zinc-900 dark:text-white">
                                        {{ alertTitle(alert) }}
                                    </p>
                                    <p class="mt-0.5 text-xs text-zinc-600 dark:text-zinc-300" *ngIf="alert.message">
                                        {{ alert.message }}
                                    </p>
                                    <div class="mt-2 flex flex-wrap items-center gap-2">
                                        <span class="inline-flex items-center gap-1 text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">schedule</mat-icon>
                                            {{ formatDate(alert.detectedAt) }}
                                        </span>
                                        <span
                                            *ngFor="let delivery of alert.deliveries"
                                            class="flex h-7 w-7 items-center justify-center rounded-md"
                                            [ngClass]="deliveryTone(delivery.status)"
                                            [matTooltip]="deliveryLabel(delivery.channel, delivery.status)"
                                        >
                                            <fleet-channel-icon [channel]="delivery.channel" class="scale-90" />
                                        </span>
                                    </div>
                                </div>

                                <div class="flex shrink-0 flex-wrap items-center gap-2">
                                    <button
                                        type="button"
                                        (click)="toggleExpand(alert)"
                                        [attr.aria-expanded]="isExpanded(alert)"
                                        class="inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors"
                                        [ngClass]="
                                            isExpanded(alert)
                                                ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                                                : 'border-zinc-200/90 bg-white text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800'
                                        "
                                    >
                                        <mat-icon
                                            class="!h-3.5 !w-3.5 !text-[14px]"
                                            [ngClass]="isExpanded(alert) ? '!text-white dark:!text-zinc-900' : ''"
                                        >code</mat-icon>
                                        {{
                                            (isExpanded(alert)
                                                ? 'smartFleet.alerts.inspectClose'
                                                : 'smartFleet.alerts.inspectPayload'
                                            ) | transloco
                                        }}
                                    </button>

                                    <ng-container *hasStaffPermission="'smartFleetRules.approve'">
                                        <button
                                            type="button"
                                            *ngIf="!alert.acknowledgedAt"
                                            (click)="acknowledge(alert)"
                                            [matTooltip]="'smartFleet.alerts.acknowledge' | transloco"
                                            [attr.aria-label]="'smartFleet.alerts.acknowledge' | transloco"
                                            class="inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-2.5 py-1 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                        >
                                            <mat-icon class="!h-4 !w-4 !text-[16px]">done</mat-icon>
                                            {{ 'smartFleet.alerts.acknowledge' | transloco }}
                                        </button>
                                    </ng-container>
                                    <span
                                        class="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                                        *ngIf="alert.acknowledgedAt"
                                    >
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">check_circle</mat-icon>
                                        {{ 'smartFleet.alerts.acknowledged' | transloco }}
                                    </span>
                                </div>
                            </div>

                            <!-- Expandable Webhook Event JSON Inspector -->
                            <div
                                *ngIf="isExpanded(alert)"
                                class="mt-4 rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/70"
                            >
                                <div class="flex flex-wrap items-start justify-between gap-3">
                                    <div class="min-w-0">
                                        <div class="flex flex-wrap items-center gap-2">
                                            <h3 class="text-sm font-semibold text-zinc-900 dark:text-white">
                                                {{ 'smartFleet.alerts.inspectTitle' | transloco }}
                                            </h3>
                                            <verifik-docs-link topic="smartFleetWebhooks" variant="pill" />
                                        </div>
                                        <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                            {{ 'smartFleet.alerts.inspectSubtitle' | transloco }}
                                        </p>
                                    </div>
                                    <div class="flex flex-wrap items-center gap-2">
                                        <button
                                            type="button"
                                            (click)="copyAlertJson(alert)"
                                            class="inline-flex min-h-[32px] items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                                        >
                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px] !text-white dark:!text-zinc-900">
                                                {{ copiedAlertId() === alert._id ? 'check' : 'content_copy' }}
                                            </mat-icon>
                                            {{
                                                (copiedAlertId() === alert._id
                                                    ? 'smartFleet.alerts.inspectCopied'
                                                    : 'smartFleet.alerts.inspectCopy'
                                                ) | transloco
                                            }}
                                        </button>
                                        <button
                                            type="button"
                                            (click)="toggleExpand(alert)"
                                            class="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-zinc-200/90 bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                        >
                                            {{ 'smartFleet.alerts.inspectClose' | transloco }}
                                        </button>
                                    </div>
                                </div>

                                <div class="mt-3 grid gap-2 text-xs sm:grid-cols-2">
                                    <div class="rounded-lg border border-zinc-200/80 bg-white px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900">
                                        <span class="block text-[10px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                            {{ 'smartFleet.alerts.inspectSourceValue' | transloco }}
                                        </span>
                                        <span class="mt-0.5 block break-all font-mono text-zinc-900 dark:text-zinc-100">
                                            {{ alert.sourceValue || '\u2014' }}
                                        </span>
                                    </div>
                                    <div class="rounded-lg border border-zinc-200/80 bg-white px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900">
                                        <span class="block text-[10px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                            {{ 'smartFleet.alerts.inspectRule' | transloco }}
                                        </span>
                                        <span class="mt-0.5 block text-zinc-900 dark:text-zinc-100">
                                            {{ ruleLabel(alert) }}
                                        </span>
                                    </div>
                                </div>

                                <div class="mt-3" *ngIf="alert.deliveries?.length">
                                    <span class="block text-[10px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                        {{ 'smartFleet.alerts.inspectDeliveries' | transloco }}
                                    </span>
                                    <div class="mt-1.5 flex flex-wrap gap-1.5">
                                        <span
                                            *ngFor="let delivery of alert.deliveries"
                                            class="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium"
                                            [ngClass]="deliveryTone(delivery.status)"
                                        >
                                            <fleet-channel-icon [channel]="delivery.channel" class="scale-75" />
                                            <span>{{ deliveryLabel(delivery.channel, delivery.status) }}</span>
                                            <span *ngIf="delivery.target" class="font-mono opacity-80">
                                                \xB7 {{ delivery.target }}
                                            </span>
                                        </span>
                                    </div>
                                </div>

                                <pre
                                    class="mt-3 max-h-80 overflow-auto rounded-lg border border-zinc-800 bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-zinc-100"
                                >{{ alertWebhookJson(alert) }}</pre>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Pagination -->
            <div class="flex flex-wrap items-center justify-between gap-3" *ngIf="pages() > 1">
                <span class="text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                    {{
                        'smartFleet.alerts.paginationRange'
                            | transloco: { start: rangeStart(), end: rangeEnd(), total: total() }
                    }}
                </span>
                <div class="flex items-center gap-2">
                    <button
                        type="button"
                        [disabled]="!canGoPrevious()"
                        (click)="previousPage()"
                        [matTooltip]="'smartFleet.previousPage' | transloco"
                        class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200/90 bg-white text-zinc-600 transition-colors hover:bg-zinc-50 disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[18px]">chevron_left</mat-icon>
                    </button>
                    <span class="text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                        {{ 'smartFleet.pageOf' | transloco: { page: page(), pages: pages() } }}
                    </span>
                    <button
                        type="button"
                        [disabled]="!canGoNext()"
                        (click)="nextPage()"
                        [matTooltip]="'smartFleet.nextPage' | transloco"
                        class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200/90 bg-white text-zinc-600 transition-colors hover:bg-zinc-50 disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[18px]">chevron_right</mat-icon>
                    </button>
                </div>
            </div>
        </div>
    </main>
</div>
` }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FleetAlertsComponent, { className: "FleetAlertsComponent", filePath: "src/app/modules/smart-fleet/alerts/fleet-alerts.component.ts", lineNumber: 60 });
})();
export {
  FleetAlertsComponent
};
//# sourceMappingURL=chunk-YFTFSGW2.js.map
