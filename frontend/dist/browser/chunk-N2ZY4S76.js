import {
  FleetChannelIconComponent
} from "./chunk-SETSAVP7.js";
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
  HasStaffPermissionDirective
} from "./chunk-UZJNZTZO.js";
import {
  MatMenu,
  MatMenuItem,
  MatMenuModule,
  MatMenuTrigger
} from "./chunk-JEW63HMO.js";
import "./chunk-QNPQGPNL.js";
import {
  MatTooltip,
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
import "./chunk-LW5VPDEG.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-KPJIDDLL.js";
import "./chunk-T73DI7DQ.js";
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
import {
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-MRSOK62J.js";
import "./chunk-MKGZMPVI.js";
import "./chunk-M4TWH46J.js";
import "./chunk-VQSFOSSA.js";
import {
  FormsModule
} from "./chunk-2WYJ6R7E.js";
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
} from "./chunk-ZLFIHVQ6.js";
import {
  __async,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-fleet/alerts/fleet-alerts.component.ts
var _c0 = (a0) => ({ count: a0 });
var _c1 = (a0, a1) => [a0, a1];
var _c2 = (a0) => ["/smart-fleet/assets", a0];
var _c3 = (a0, a1, a2) => ({ start: a0, end: a1, total: a2 });
var _c4 = (a0, a1) => ({ page: a0, pages: a1 });
function FleetAlertsComponent_ng_container_18_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 34);
    \u0275\u0275listener("click", function FleetAlertsComponent_ng_container_18_button_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.acknowledgeSelected());
    });
    \u0275\u0275elementStart(1, "mat-icon", 35);
    \u0275\u0275text(2, "done_all");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r2.isAcknowledging());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(4, 2, "smartFleet.alerts.acknowledgeSelected", \u0275\u0275pureFunction1(5, _c0, ctx_r2.selectedCount())), " ");
  }
}
function FleetAlertsComponent_ng_container_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, FleetAlertsComponent_ng_container_18_button_1_Template, 5, 7, "button", 33);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.hasSelection());
  }
}
function FleetAlertsComponent_button_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 36)(1, "mat-icon", 35);
    \u0275\u0275text(2, "download");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    const exportMenu_r4 = \u0275\u0275reference(21);
    \u0275\u0275property("matMenuTriggerFor", exportMenu_r4)("disabled", ctx_r2.isExporting());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 3, "smartFleet.alerts.export"), " ");
  }
}
function FleetAlertsComponent_button_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 37);
    \u0275\u0275listener("click", function FleetAlertsComponent_button_30_Template_button_click_0_listener() {
      const option_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setStatus(option_r6));
    });
    \u0275\u0275elementStart(1, "mat-icon", 38);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r2.status() === option_r6 ? "bg-amber-600 text-white dark:bg-amber-500 dark:text-gray-950" : "text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-gray-800");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.statusIcon(option_r6));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 3, "smartFleet.alerts.status_" + option_r6), " ");
  }
}
function FleetAlertsComponent_button_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 39);
    \u0275\u0275listener("click", function FleetAlertsComponent_button_32_Template_button_click_0_listener() {
      const option_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setSeverity(option_r8));
    });
    \u0275\u0275elementStart(1, "mat-icon", 38);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r8 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(5, _c1, ctx_r2.severityClasses(option_r8), ctx_r2.severity() === option_r8 ? "ring-2 ring-amber-500 ring-offset-1 dark:ring-offset-gray-950" : ""));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.severityIcon(option_r8));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 3, "smartFleet.severity." + option_r8), " ");
  }
}
function FleetAlertsComponent_div_81_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275element(1, "div", 43);
    \u0275\u0275elementStart(2, "div", 44);
    \u0275\u0275element(3, "div", 45)(4, "div", 46)(5, "div", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275element(6, "div", 48);
    \u0275\u0275elementEnd();
  }
}
function FleetAlertsComponent_div_81_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275template(1, FleetAlertsComponent_div_81_div_1_Template, 7, 0, "div", 41);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.skeletonRows);
  }
}
function FleetAlertsComponent_div_82_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49)(1, "span", 50)(2, "mat-icon", 51);
    \u0275\u0275text(3, "notifications_off");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 52);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 1, "smartFleet.alerts.empty"), " ");
  }
}
function FleetAlertsComponent_div_83_div_8_a_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 77)(1, "mat-icon", 38);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const alert_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("font-mono", !ctx_r2.isDriverAlert(alert_r11));
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(5, _c2, ctx_r2.assetId(alert_r11)));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.isDriverAlert(alert_r11) ? "badge" : "directions_car", " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.assetLabel(alert_r11), " ");
  }
}
function FleetAlertsComponent_div_83_div_8_p_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 78);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const alert_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", alert_r11.message, " ");
  }
}
function FleetAlertsComponent_div_83_div_8_span_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 79);
    \u0275\u0275element(1, "fleet-channel-icon", 80);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const delivery_r12 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", ctx_r2.deliveryTone(delivery_r12.status))("matTooltip", ctx_r2.deliveryLabel(delivery_r12.channel, delivery_r12.status));
    \u0275\u0275advance();
    \u0275\u0275property("channel", delivery_r12.channel);
  }
}
function FleetAlertsComponent_div_83_div_8_ng_container_32_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 82);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275listener("click", function FleetAlertsComponent_div_83_div_8_ng_container_32_button_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const alert_r11 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.acknowledge(alert_r11));
    });
    \u0275\u0275elementStart(3, "mat-icon", 23);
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
function FleetAlertsComponent_div_83_div_8_ng_container_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, FleetAlertsComponent_div_83_div_8_ng_container_32_button_1_Template, 7, 9, "button", 81);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const alert_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !alert_r11.acknowledgedAt);
  }
}
function FleetAlertsComponent_div_83_div_8_span_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 83)(1, "mat-icon", 38);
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
function FleetAlertsComponent_div_83_div_8_div_34_div_31_span_5_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 104);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const delivery_r15 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xB7 ", delivery_r15.target, " ");
  }
}
function FleetAlertsComponent_div_83_div_8_div_34_div_31_span_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 101);
    \u0275\u0275element(1, "fleet-channel-icon", 102);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, FleetAlertsComponent_div_83_div_8_div_34_div_31_span_5_span_4_Template, 2, 1, "span", 103);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const delivery_r15 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275property("ngClass", ctx_r2.deliveryTone(delivery_r15.status));
    \u0275\u0275advance();
    \u0275\u0275property("channel", delivery_r15.channel);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.deliveryLabel(delivery_r15.channel, delivery_r15.status));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", delivery_r15.target);
  }
}
function FleetAlertsComponent_div_83_div_8_div_34_div_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 98)(1, "span", 93);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 99);
    \u0275\u0275template(5, FleetAlertsComponent_div_83_div_8_div_34_div_31_span_5_Template, 5, 4, "span", 100);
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
function FleetAlertsComponent_div_83_div_8_div_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 84)(1, "div", 85)(2, "div", 7)(3, "h3", 86);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 87);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 64)(10, "button", 88);
    \u0275\u0275listener("click", function FleetAlertsComponent_div_83_div_8_div_34_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r14);
      const alert_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.copyAlertJson(alert_r11));
    });
    \u0275\u0275elementStart(11, "mat-icon", 89);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 90);
    \u0275\u0275listener("click", function FleetAlertsComponent_div_83_div_8_div_34_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r14);
      const alert_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleExpand(alert_r11));
    });
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 91)(19, "div", 92)(20, "span", 93);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 94);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 92)(26, "span", 93);
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span", 95);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(31, FleetAlertsComponent_div_83_div_8_div_34_div_31_Template, 6, 4, "div", 96);
    \u0275\u0275elementStart(32, "pre", 97);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const alert_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 11, "smartFleet.alerts.inspectTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 13, "smartFleet.alerts.inspectSubtitle"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r2.copiedAlertId() === alert_r11._id ? "check" : "content_copy", " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 15, ctx_r2.copiedAlertId() === alert_r11._id ? "smartFleet.alerts.inspectCopied" : "smartFleet.alerts.inspectCopy"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 17, "smartFleet.alerts.inspectClose"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(22, 19, "smartFleet.alerts.inspectSourceValue"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", alert_r11.sourceValue || "-", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(28, 21, "smartFleet.alerts.inspectRule"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.ruleLabel(alert_r11), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", alert_r11.deliveries == null ? null : alert_r11.deliveries.length);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.alertWebhookJson(alert_r11));
  }
}
function FleetAlertsComponent_div_83_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 58)(1, "div", 59)(2, "input", 60);
    \u0275\u0275listener("change", function FleetAlertsComponent_div_83_div_8_Template_input_change_2_listener() {
      const alert_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleSelection(alert_r11));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 61)(4, "mat-icon", 62);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 63)(7, "div", 64)(8, "span", 65)(9, "mat-icon", 38);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 66);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, FleetAlertsComponent_div_83_div_8_a_16_Template, 4, 7, "a", 67);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "p", 68);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, FleetAlertsComponent_div_83_div_8_p_19_Template, 2, 1, "p", 69);
    \u0275\u0275elementStart(20, "div", 70)(21, "span", 71)(22, "mat-icon", 38);
    \u0275\u0275text(23, "schedule");
    \u0275\u0275elementEnd();
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275template(25, FleetAlertsComponent_div_83_div_8_span_25_Template, 2, 3, "span", 72);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 73)(27, "button", 74);
    \u0275\u0275listener("click", function FleetAlertsComponent_div_83_div_8_Template_button_click_27_listener() {
      const alert_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleExpand(alert_r11));
    });
    \u0275\u0275elementStart(28, "mat-icon", 38);
    \u0275\u0275text(29, "code");
    \u0275\u0275elementEnd();
    \u0275\u0275text(30);
    \u0275\u0275pipe(31, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(32, FleetAlertsComponent_div_83_div_8_ng_container_32_Template, 2, 1, "ng-container", 11)(33, FleetAlertsComponent_div_83_div_8_span_33_Template, 5, 3, "span", 75);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(34, FleetAlertsComponent_div_83_div_8_div_34_Template, 34, 23, "div", 76);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const alert_r11 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("opacity-65", (alert_r11.acknowledgedAt || alert_r11.resolvedAt) && !ctx_r2.isExpanded(alert_r11));
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r2.isSelected(alert_r11));
    \u0275\u0275attribute("aria-label", ctx_r2.alertTitle(alert_r11));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.severityClasses(alert_r11.severity));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.alertIcon(alert_r11.type));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r2.severityClasses(alert_r11.severity));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.severityIcon(alert_r11.severity));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 21, "smartFleet.severity." + alert_r11.severity), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 23, ctx_r2.checkLabelKey(alert_r11.type)));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.assetId(alert_r11));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.alertTitle(alert_r11), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", alert_r11.message);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r2.formatDate(alert_r11.detectedAt), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", alert_r11.deliveries);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.isExpanded(alert_r11) ? "border-amber-500 bg-amber-50 text-amber-800 dark:border-amber-400 dark:bg-amber-950/30 dark:text-amber-300" : "border-stone-200 text-stone-700 hover:bg-stone-50 dark:border-gray-700 dark:text-stone-200 dark:hover:bg-gray-800");
    \u0275\u0275attribute("aria-expanded", ctx_r2.isExpanded(alert_r11));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(31, 25, ctx_r2.isExpanded(alert_r11) ? "smartFleet.alerts.inspectClose" : "smartFleet.alerts.inspectPayload"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("hasStaffPermission", "smartFleetRules.approve");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", alert_r11.acknowledgedAt);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.isExpanded(alert_r11));
  }
}
function FleetAlertsComponent_div_83_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "div", 53)(2, "input", 54);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275listener("change", function FleetAlertsComponent_div_83_Template_input_change_2_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleSelectAll());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 55);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 56);
    \u0275\u0275template(8, FleetAlertsComponent_div_83_div_8_Template, 35, 27, "div", 57);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r2.allSelected());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 4, "smartFleet.alerts.selectAll"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 6, "smartFleet.alerts.selectAll"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r2.alerts());
  }
}
function FleetAlertsComponent_div_84_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 105)(1, "span", 106);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 107)(5, "button", 108);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275listener("click", function FleetAlertsComponent_div_84_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.previousPage());
    });
    \u0275\u0275elementStart(7, "mat-icon");
    \u0275\u0275text(8, "chevron_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "span", 106);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 108);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275listener("click", function FleetAlertsComponent_div_84_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.nextPage());
    });
    \u0275\u0275elementStart(14, "mat-icon");
    \u0275\u0275text(15, "chevron_right");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 6, "smartFleet.alerts.paginationRange", \u0275\u0275pureFunction3(16, _c3, ctx_r2.rangeStart(), ctx_r2.rangeEnd(), ctx_r2.total())), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !ctx_r2.canGoPrevious())("matTooltip", \u0275\u0275pipeBind1(6, 9, "smartFleet.previousPage"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(11, 11, "smartFleet.pageOf", \u0275\u0275pureFunction2(20, _c4, ctx_r2.page(), ctx_r2.pages())), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r2.canGoNext())("matTooltip", \u0275\u0275pipeBind1(13, 14, "smartFleet.nextPage"));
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
  deliveryTone(status) {
    switch (status) {
      case "sent":
        return "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-200";
      case "failed":
        return "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-200";
      case "skipped":
        return "bg-stone-100 text-stone-400 dark:bg-gray-800 dark:text-stone-500";
      default:
        return "bg-stone-100 text-stone-600 dark:bg-gray-800 dark:text-stone-300";
    }
  }
  deliveryLabel(channel, status) {
    const name = this._transloco.translate("smartFleet.channel." + channel);
    const state = this._transloco.translate("smartFleet.alerts.delivery." + status);
    return `${name}: ${state}`;
  }
  severityClasses(severity) {
    switch (severity) {
      case "critical":
        return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300";
      case "warning":
        return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300";
      default:
        return "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300";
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
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FleetAlertsComponent, selectors: [["fleet-alerts"]], decls: 85, vars: 47, consts: [["exportMenu", "matMenu"], [1, "fleet-shell", "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-stone-50", "dark:bg-gray-950"], [1, "fleet-shell__header", "border-b", "border-stone-200/90", "bg-white/90", "px-4", "py-4", "backdrop-blur-sm", "dark:border-gray-800", "dark:bg-gray-950/90", "sm:px-5", "sm:py-6", "md:px-8", "md:py-8"], [1, "mx-auto", "flex", "w-full", "max-w-7xl", "flex-col", "gap-5"], [1, "fleet-page-head", "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "flex", "min-w-0", "items-start", "gap-3"], ["mat-icon-button", "", "type", "button", "routerLink", "/smart-fleet", 1, "shrink-0", "!text-stone-600", "dark:!text-stone-300", 3, "matTooltip"], [1, "min-w-0"], [1, "text-2xl", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white", "md:text-3xl"], [1, "mt-1", "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "fleet-actions", "fleet-actions--toolbar", "flex", "shrink-0", "flex-wrap", "items-center", "gap-2"], [4, "hasStaffPermission"], ["mat-stroked-button", "", "type", "button", "class", "rounded-xl !border-stone-300 !px-5 !py-2 !text-stone-800 dark:!border-gray-700 dark:!text-stone-100", 3, "matMenuTriggerFor", "disabled", 4, "hasStaffPermission"], ["mat-menu-item", "", "type", "button", 3, "click"], [1, "flex", "flex-wrap", "items-center", "gap-4"], [1, "flex", "flex-wrap", "gap-1.5"], ["type", "button", "class", "inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["type", "button", "class", "inline-flex items-center gap-1 rounded-xl px-3 py-1 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [1, "fleet-shell__main", "flex", "flex-auto", "flex-col", "px-4", "py-6", "sm:px-5", "sm:py-8", "md:px-8", "md:py-10"], [1, "mx-auto", "flex", "w-full", "max-w-7xl", "flex-col", "gap-6"], [1, "grid", "grid-cols-2", "gap-3", "lg:grid-cols-4"], ["type", "button", 1, "fleet-card-interactive", "flex", "items-center", "gap-3", "rounded-2xl", "border", "bg-white", "p-4", "text-left", "shadow-sm", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-amber-600", "dark:bg-gray-900", 3, "click", "ngClass"], [1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-xl", "bg-amber-100", "text-amber-700", "dark:bg-amber-500/20", "dark:text-amber-300"], [1, "icon-size-5"], [1, "block", "text-xs", "font-medium", "text-stone-500", "dark:text-stone-400"], [1, "block", "text-xl", "font-bold", "tabular-nums", "text-stone-900", "dark:text-white"], [1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-xl", 3, "ngClass"], [1, "flex", "items-center", "gap-3", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-4", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900"], [1, "overflow-hidden", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900"], ["class", "flex flex-col divide-y divide-stone-200/90 dark:divide-gray-800", 4, "ngIf"], ["class", "flex flex-col items-center gap-2 px-5 py-16 text-center", 4, "ngIf"], [4, "ngIf"], ["class", "flex flex-wrap items-center justify-between gap-3", 4, "ngIf"], ["mat-stroked-button", "", "type", "button", "class", "rounded-xl !border-amber-500/70 !px-5 !py-2 !text-amber-700 dark:!text-amber-300", 3, "disabled", "click", 4, "ngIf"], ["mat-stroked-button", "", "type", "button", 1, "rounded-xl", "!border-amber-500/70", "!px-5", "!py-2", "!text-amber-700", "dark:!text-amber-300", 3, "click", "disabled"], [1, "mr-2", "icon-size-5"], ["mat-stroked-button", "", "type", "button", 1, "rounded-xl", "!border-stone-300", "!px-5", "!py-2", "!text-stone-800", "dark:!border-gray-700", "dark:!text-stone-100", 3, "matMenuTriggerFor", "disabled"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "px-3", "py-1.5", "text-sm", "font-medium", "transition-colors", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-amber-600", 3, "click", "ngClass"], [1, "icon-size-4"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-xl", "px-3", "py-1", "text-xs", "font-semibold", "transition-all", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-amber-600", 3, "click", "ngClass"], [1, "flex", "flex-col", "divide-y", "divide-stone-200/90", "dark:divide-gray-800"], ["class", "flex items-start gap-4 px-5 py-4", 4, "ngFor", "ngForOf"], [1, "flex", "items-start", "gap-4", "px-5", "py-4"], [1, "fleet-skeleton", "h-12", "w-12", "shrink-0", "rounded-2xl"], [1, "flex", "flex-1", "flex-col", "gap-2"], [1, "fleet-skeleton", "h-4", "w-48"], [1, "fleet-skeleton", "h-5", "w-72"], [1, "fleet-skeleton", "h-3", "w-full", "max-w-md"], [1, "fleet-skeleton", "h-9", "w-28", "shrink-0", "rounded-xl"], [1, "flex", "flex-col", "items-center", "gap-2", "px-5", "py-16", "text-center"], [1, "flex", "h-14", "w-14", "items-center", "justify-center", "rounded-2xl", "bg-stone-100", "text-stone-400", "dark:bg-gray-800"], [1, "icon-size-8"], [1, "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "flex", "items-center", "gap-3", "border-b", "border-stone-200/90", "bg-stone-50", "px-5", "py-3", "dark:border-gray-800", "dark:bg-gray-950/50"], ["type", "checkbox", 1, "h-4", "w-4", "rounded", "border-stone-300", "accent-amber-600", "text-amber-600", "focus:ring-amber-500", "dark:border-gray-600", "dark:accent-amber-400", 3, "change", "checked"], [1, "text-xs", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], [1, "divide-y", "divide-stone-200/90", "dark:divide-gray-800"], ["class", "px-5 py-4 transition-colors hover:bg-stone-50/70 dark:hover:bg-gray-800/40", 3, "opacity-65", 4, "ngFor", "ngForOf"], [1, "px-5", "py-4", "transition-colors", "hover:bg-stone-50/70", "dark:hover:bg-gray-800/40"], [1, "flex", "flex-wrap", "items-start", "gap-3"], ["type", "checkbox", 1, "mt-1", "h-4", "w-4", "shrink-0", "rounded", "border-stone-300", "accent-amber-600", "text-amber-600", "focus:ring-amber-500", "dark:border-gray-600", "dark:accent-amber-400", 3, "change", "checked"], [1, "flex", "h-12", "w-12", "shrink-0", "items-center", "justify-center", "rounded-2xl", 3, "ngClass"], [1, "icon-size-6"], [1, "min-w-0", "flex-1"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "inline-flex", "items-center", "gap-1", "rounded-lg", "px-2", "py-0.5", "text-[11px]", "font-semibold", 3, "ngClass"], [1, "text-xs", "font-medium", "text-stone-500", "dark:text-stone-400"], ["class", "inline-flex items-center gap-1 rounded-lg bg-stone-100 px-2 py-0.5 text-xs font-semibold text-stone-800 hover:bg-stone-200 dark:bg-gray-800 dark:text-stone-200 dark:hover:bg-gray-700", 3, "routerLink", "font-mono", 4, "ngIf"], [1, "mt-1.5", "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], ["class", "mt-1 text-xs text-stone-600 dark:text-stone-300", 4, "ngIf"], [1, "mt-2", "flex", "flex-wrap", "items-center", "gap-2"], [1, "inline-flex", "items-center", "gap-1", "text-xs", "text-stone-500", "dark:text-stone-400"], ["class", "flex h-8 w-8 items-center justify-center rounded-lg", 3, "ngClass", "matTooltip", 4, "ngFor", "ngForOf"], [1, "flex", "shrink-0", "flex-wrap", "items-center", "gap-2"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "border", "px-3", "py-2", "text-xs", "font-medium", "transition-colors", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-amber-600", 3, "click", "ngClass"], ["class", "inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300", 4, "ngIf"], ["class", "mt-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 dark:border-gray-800 dark:bg-gray-950/70", 4, "ngIf"], [1, "inline-flex", "items-center", "gap-1", "rounded-lg", "bg-stone-100", "px-2", "py-0.5", "text-xs", "font-semibold", "text-stone-800", "hover:bg-stone-200", "dark:bg-gray-800", "dark:text-stone-200", "dark:hover:bg-gray-700", 3, "routerLink"], [1, "mt-1", "text-xs", "text-stone-600", "dark:text-stone-300"], [1, "flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", 3, "ngClass", "matTooltip"], [3, "channel"], ["type", "button", "class", "inline-flex items-center gap-1.5 rounded-xl border border-stone-200 px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 dark:border-gray-700 dark:text-stone-200 dark:hover:bg-gray-800", 3, "matTooltip", "click", 4, "ngIf"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "border", "border-stone-200", "px-3", "py-2", "text-sm", "font-medium", "text-stone-700", "hover:bg-stone-50", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-amber-600", "dark:border-gray-700", "dark:text-stone-200", "dark:hover:bg-gray-800", 3, "click", "matTooltip"], [1, "inline-flex", "items-center", "gap-1", "rounded-lg", "bg-emerald-50", "px-2.5", "py-1", "text-xs", "font-medium", "text-emerald-700", "dark:bg-emerald-950/40", "dark:text-emerald-300"], [1, "mt-4", "rounded-2xl", "border", "border-stone-200", "bg-stone-50", "p-4", "dark:border-gray-800", "dark:bg-gray-950/70"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "text-stone-500", "dark:text-stone-400"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "bg-amber-600", "px-3", "py-1.5", "text-xs", "font-semibold", "text-white", "hover:bg-amber-700", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-amber-600", "dark:bg-amber-500", "dark:text-gray-950", "dark:hover:bg-amber-400", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-xl", "border", "border-stone-300", "bg-white", "px-2.5", "py-1.5", "text-xs", "font-medium", "text-stone-700", "hover:bg-stone-100", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200", "dark:hover:bg-gray-800", 3, "click"], [1, "mt-3", "grid", "gap-2", "text-xs", "sm:grid-cols-2"], [1, "rounded-xl", "border", "border-stone-200/80", "bg-white", "px-3", "py-2", "dark:border-gray-800", "dark:bg-gray-900"], [1, "block", "text-[11px]", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], [1, "mt-0.5", "block", "break-all", "font-mono", "text-stone-900", "dark:text-stone-100"], [1, "mt-0.5", "block", "text-stone-900", "dark:text-stone-100"], ["class", "mt-3", 4, "ngIf"], [1, "mt-3", "max-h-80", "overflow-auto", "rounded-xl", "border", "border-stone-800", "bg-gray-950", "p-4", "font-mono", "text-xs", "leading-relaxed", "text-stone-100"], [1, "mt-3"], [1, "mt-1.5", "flex", "flex-wrap", "gap-1.5"], ["class", "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium", 3, "ngClass", 4, "ngFor", "ngForOf"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "px-2.5", "py-1", "text-xs", "font-medium", 3, "ngClass"], [1, "scale-75", 3, "channel"], ["class", "font-mono opacity-80", 4, "ngIf"], [1, "font-mono", "opacity-80"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3"], [1, "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "flex", "items-center", "gap-2"], ["mat-icon-button", "", "type", "button", 3, "click", "disabled", "matTooltip"]], template: function FleetAlertsComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 1)(1, "header", 2)(2, "div", 3);
        \u0275\u0275element(3, "fleet-nav");
        \u0275\u0275elementStart(4, "div", 4)(5, "div", 5)(6, "button", 6);
        \u0275\u0275pipe(7, "transloco");
        \u0275\u0275elementStart(8, "mat-icon");
        \u0275\u0275text(9, "arrow_back");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "div", 7)(11, "h1", 8);
        \u0275\u0275text(12);
        \u0275\u0275pipe(13, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "p", 9);
        \u0275\u0275text(15);
        \u0275\u0275pipe(16, "transloco");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(17, "div", 10);
        \u0275\u0275template(18, FleetAlertsComponent_ng_container_18_Template, 2, 1, "ng-container", 11)(19, FleetAlertsComponent_button_19_Template, 5, 5, "button", 12);
        \u0275\u0275elementStart(20, "mat-menu", null, 0)(22, "button", 13);
        \u0275\u0275listener("click", function FleetAlertsComponent_Template_button_click_22_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.export("csv"));
        });
        \u0275\u0275text(23, "CSV");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(24, "button", 13);
        \u0275\u0275listener("click", function FleetAlertsComponent_Template_button_click_24_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.export("xlsx"));
        });
        \u0275\u0275text(25, "XLSX");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "button", 13);
        \u0275\u0275listener("click", function FleetAlertsComponent_Template_button_click_26_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.export("jsonl"));
        });
        \u0275\u0275text(27, "JSONL");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(28, "div", 14)(29, "div", 15);
        \u0275\u0275template(30, FleetAlertsComponent_button_30_Template, 5, 5, "button", 16);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "div", 15);
        \u0275\u0275template(32, FleetAlertsComponent_button_32_Template, 5, 8, "button", 17);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(33, "main", 18)(34, "div", 19)(35, "section", 20)(36, "button", 21);
        \u0275\u0275listener("click", function FleetAlertsComponent_Template_button_click_36_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.showAllOpen());
        });
        \u0275\u0275elementStart(37, "span", 22)(38, "mat-icon", 23);
        \u0275\u0275text(39, "notifications_active");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(40, "span", 7)(41, "span", 24);
        \u0275\u0275text(42);
        \u0275\u0275pipe(43, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(44, "span", 25);
        \u0275\u0275text(45);
        \u0275\u0275pipe(46, "number");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(47, "button", 21);
        \u0275\u0275listener("click", function FleetAlertsComponent_Template_button_click_47_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.setSeverity("critical"));
        });
        \u0275\u0275elementStart(48, "span", 26)(49, "mat-icon", 23);
        \u0275\u0275text(50, "error");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(51, "span", 7)(52, "span", 24);
        \u0275\u0275text(53);
        \u0275\u0275pipe(54, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(55, "span", 25);
        \u0275\u0275text(56);
        \u0275\u0275pipe(57, "number");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(58, "button", 21);
        \u0275\u0275listener("click", function FleetAlertsComponent_Template_button_click_58_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.setSeverity("warning"));
        });
        \u0275\u0275elementStart(59, "span", 26)(60, "mat-icon", 23);
        \u0275\u0275text(61, "warning_amber");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(62, "span", 7)(63, "span", 24);
        \u0275\u0275text(64);
        \u0275\u0275pipe(65, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(66, "span", 25);
        \u0275\u0275text(67);
        \u0275\u0275pipe(68, "number");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(69, "div", 27)(70, "span", 26)(71, "mat-icon", 23);
        \u0275\u0275text(72, "webhook");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(73, "div", 7)(74, "span", 24);
        \u0275\u0275text(75);
        \u0275\u0275pipe(76, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(77, "span", 25);
        \u0275\u0275text(78);
        \u0275\u0275pipe(79, "number");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(80, "div", 28);
        \u0275\u0275template(81, FleetAlertsComponent_div_81_Template, 2, 1, "div", 29)(82, FleetAlertsComponent_div_82_Template, 7, 3, "div", 30)(83, FleetAlertsComponent_div_83_Template, 9, 8, "div", 31);
        \u0275\u0275elementEnd();
        \u0275\u0275template(84, FleetAlertsComponent_div_84_Template, 16, 23, "div", 32);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(7, 25, "smartFleet.back"));
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 27, "smartFleet.alerts.title"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 29, "smartFleet.alerts.subtitle"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("hasStaffPermission", "smartFleetRules.approve");
        \u0275\u0275advance();
        \u0275\u0275property("hasStaffPermission", "smartFleetRules.export");
        \u0275\u0275advance(11);
        \u0275\u0275property("ngForOf", ctx.statuses);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.severities);
        \u0275\u0275advance(4);
        \u0275\u0275property("ngClass", ctx.status() === "open" && !ctx.severity() ? "border-amber-500 ring-1 ring-amber-500/40 dark:border-amber-400" : "border-stone-200/90 hover:border-amber-400/70 dark:border-gray-800 dark:hover:border-amber-500/60");
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(43, 31, "smartFleet.alerts.kpisOpenTotal"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(46, 33, ctx.openTotalKpi()), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.severity() === "critical" ? "border-red-500 ring-2 ring-red-500/35 dark:border-red-400" : ctx.criticalKpi() > 0 ? "border-red-200 hover:border-red-400 dark:border-red-900/50 dark:hover:border-red-700" : "border-stone-200/90 hover:border-stone-300 dark:border-gray-800");
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.criticalKpi() > 0 ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300" : "bg-stone-100 text-stone-500 dark:bg-gray-800 dark:text-stone-400");
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(54, 35, "smartFleet.alerts.kpisCritical"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(57, 37, ctx.criticalKpi()), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.severity() === "warning" ? "border-amber-500 ring-2 ring-amber-500/35 dark:border-amber-400" : ctx.warningKpi() > 0 ? "border-amber-200 hover:border-amber-400 dark:border-amber-900/50 dark:hover:border-amber-700" : "border-stone-200/90 hover:border-stone-300 dark:border-gray-800");
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.warningKpi() > 0 ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300" : "bg-stone-100 text-stone-500 dark:bg-gray-800 dark:text-stone-400");
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(65, 39, "smartFleet.alerts.kpisWarning"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(68, 41, ctx.warningKpi()), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("ngClass", ctx.webhookDispatchedKpi() > 0 ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300" : "bg-stone-100 text-stone-500 dark:bg-gray-800 dark:text-stone-400");
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(76, 43, "smartFleet.alerts.kpisWebhookDelivered"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(79, 45, ctx.webhookDispatchedKpi()), " ");
        \u0275\u0275advance(3);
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
      MatButton,
      MatIconButton,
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
      HasStaffPermissionDirective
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
      HasStaffPermissionDirective
    ], encapsulation: ViewEncapsulation.None, template: `<div class="fleet-shell flex min-h-screen min-w-0 flex-auto flex-col bg-stone-50 dark:bg-gray-950">
    <header
        class="fleet-shell__header border-b border-stone-200/90 bg-white/90 px-4 py-4 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-950/90 sm:px-5 sm:py-6 md:px-8 md:py-8"
    >
        <div class="mx-auto flex w-full max-w-7xl flex-col gap-5">
            <fleet-nav />

            <div class="fleet-page-head flex flex-wrap items-start justify-between gap-3">
                <div class="flex min-w-0 items-start gap-3">
                    <button
                        mat-icon-button
                        type="button"
                        routerLink="/smart-fleet"
                        [matTooltip]="'smartFleet.back' | transloco"
                        class="shrink-0 !text-stone-600 dark:!text-stone-300"
                    >
                        <mat-icon>arrow_back</mat-icon>
                    </button>
                    <div class="min-w-0">
                        <h1
                            class="text-2xl font-semibold tracking-tight text-stone-900 dark:text-white md:text-3xl"
                        >
                            {{ 'smartFleet.alerts.title' | transloco }}
                        </h1>
                        <p class="mt-1 text-sm text-stone-500 dark:text-stone-400">
                            {{ 'smartFleet.alerts.subtitle' | transloco }}
                        </p>
                    </div>
                </div>

                <div class="fleet-actions fleet-actions--toolbar flex shrink-0 flex-wrap items-center gap-2">
                    <ng-container *hasStaffPermission="'smartFleetRules.approve'">
                        <button
                            mat-stroked-button
                            type="button"
                            *ngIf="hasSelection()"
                            [disabled]="isAcknowledging()"
                            (click)="acknowledgeSelected()"
                            class="rounded-xl !border-amber-500/70 !px-5 !py-2 !text-amber-700 dark:!text-amber-300"
                        >
                            <mat-icon class="mr-2 icon-size-5">done_all</mat-icon>
                            {{
                                'smartFleet.alerts.acknowledgeSelected'
                                    | transloco: { count: selectedCount() }
                            }}
                        </button>
                    </ng-container>
                    <button
                        *hasStaffPermission="'smartFleetRules.export'"
                        mat-stroked-button
                        type="button"
                        [matMenuTriggerFor]="exportMenu"
                        [disabled]="isExporting()"
                        class="rounded-xl !border-stone-300 !px-5 !py-2 !text-stone-800 dark:!border-gray-700 dark:!text-stone-100"
                    >
                        <mat-icon class="mr-2 icon-size-5">download</mat-icon>
                        {{ 'smartFleet.alerts.export' | transloco }}
                    </button>
                    <mat-menu #exportMenu="matMenu">
                        <button mat-menu-item type="button" (click)="export('csv')">CSV</button>
                        <button mat-menu-item type="button" (click)="export('xlsx')">XLSX</button>
                        <button mat-menu-item type="button" (click)="export('jsonl')">JSONL</button>
                    </mat-menu>
                </div>
            </div>

            <!-- Filters -->
            <div class="flex flex-wrap items-center gap-4">
                <div class="flex flex-wrap gap-1.5">
                    <button
                        *ngFor="let option of statuses"
                        type="button"
                        (click)="setStatus(option)"
                        class="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                        [ngClass]="
                            status() === option
                                ? 'bg-amber-600 text-white dark:bg-amber-500 dark:text-gray-950'
                                : 'text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-gray-800'
                        "
                    >
                        <mat-icon class="icon-size-4">{{ statusIcon(option) }}</mat-icon>
                        {{ 'smartFleet.alerts.status_' + option | transloco }}
                    </button>
                </div>

                <div class="flex flex-wrap gap-1.5">
                    <button
                        *ngFor="let option of severities"
                        type="button"
                        (click)="setSeverity(option)"
                        class="inline-flex items-center gap-1 rounded-xl px-3 py-1 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                        [ngClass]="[
                            severityClasses(option),
                            severity() === option
                                ? 'ring-2 ring-amber-500 ring-offset-1 dark:ring-offset-gray-950'
                                : ''
                        ]"
                    >
                        <mat-icon class="icon-size-4">{{ severityIcon(option) }}</mat-icon>
                        {{ 'smartFleet.severity.' + option | transloco }}
                    </button>
                </div>
            </div>
        </div>
    </header>

    <main class="fleet-shell__main flex flex-auto flex-col px-4 py-6 sm:px-5 sm:py-8 md:px-8 md:py-10">
        <div class="mx-auto flex w-full max-w-7xl flex-col gap-6">
            <!-- Incident Severity KPI Strip -->
            <section class="grid grid-cols-2 gap-3 lg:grid-cols-4">
                <button
                    type="button"
                    (click)="showAllOpen()"
                    class="fleet-card-interactive flex items-center gap-3 rounded-2xl border bg-white p-4 text-left shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 dark:bg-gray-900"
                    [ngClass]="
                        status() === 'open' && !severity()
                            ? 'border-amber-500 ring-1 ring-amber-500/40 dark:border-amber-400'
                            : 'border-stone-200/90 hover:border-amber-400/70 dark:border-gray-800 dark:hover:border-amber-500/60'
                    "
                >
                    <span
                        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300"
                    >
                        <mat-icon class="icon-size-5">notifications_active</mat-icon>
                    </span>
                    <span class="min-w-0">
                        <span class="block text-xs font-medium text-stone-500 dark:text-stone-400">
                            {{ 'smartFleet.alerts.kpisOpenTotal' | transloco }}
                        </span>
                        <span class="block text-xl font-bold tabular-nums text-stone-900 dark:text-white">
                            {{ openTotalKpi() | number }}
                        </span>
                    </span>
                </button>

                <button
                    type="button"
                    (click)="setSeverity('critical')"
                    class="fleet-card-interactive flex items-center gap-3 rounded-2xl border bg-white p-4 text-left shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 dark:bg-gray-900"
                    [ngClass]="
                        severity() === 'critical'
                            ? 'border-red-500 ring-2 ring-red-500/35 dark:border-red-400'
                            : criticalKpi() > 0
                              ? 'border-red-200 hover:border-red-400 dark:border-red-900/50 dark:hover:border-red-700'
                              : 'border-stone-200/90 hover:border-stone-300 dark:border-gray-800'
                    "
                >
                    <span
                        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                        [ngClass]="
                            criticalKpi() > 0
                                ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
                                : 'bg-stone-100 text-stone-500 dark:bg-gray-800 dark:text-stone-400'
                        "
                    >
                        <mat-icon class="icon-size-5">error</mat-icon>
                    </span>
                    <span class="min-w-0">
                        <span class="block text-xs font-medium text-stone-500 dark:text-stone-400">
                            {{ 'smartFleet.alerts.kpisCritical' | transloco }}
                        </span>
                        <span class="block text-xl font-bold tabular-nums text-stone-900 dark:text-white">
                            {{ criticalKpi() | number }}
                        </span>
                    </span>
                </button>

                <button
                    type="button"
                    (click)="setSeverity('warning')"
                    class="fleet-card-interactive flex items-center gap-3 rounded-2xl border bg-white p-4 text-left shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 dark:bg-gray-900"
                    [ngClass]="
                        severity() === 'warning'
                            ? 'border-amber-500 ring-2 ring-amber-500/35 dark:border-amber-400'
                            : warningKpi() > 0
                              ? 'border-amber-200 hover:border-amber-400 dark:border-amber-900/50 dark:hover:border-amber-700'
                              : 'border-stone-200/90 hover:border-stone-300 dark:border-gray-800'
                    "
                >
                    <span
                        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                        [ngClass]="
                            warningKpi() > 0
                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300'
                                : 'bg-stone-100 text-stone-500 dark:bg-gray-800 dark:text-stone-400'
                        "
                    >
                        <mat-icon class="icon-size-5">warning_amber</mat-icon>
                    </span>
                    <span class="min-w-0">
                        <span class="block text-xs font-medium text-stone-500 dark:text-stone-400">
                            {{ 'smartFleet.alerts.kpisWarning' | transloco }}
                        </span>
                        <span class="block text-xl font-bold tabular-nums text-stone-900 dark:text-white">
                            {{ warningKpi() | number }}
                        </span>
                    </span>
                </button>

                <div
                    class="flex items-center gap-3 rounded-2xl border border-stone-200/90 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900"
                >
                    <span
                        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                        [ngClass]="
                            webhookDispatchedKpi() > 0
                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                                : 'bg-stone-100 text-stone-500 dark:bg-gray-800 dark:text-stone-400'
                        "
                    >
                        <mat-icon class="icon-size-5">webhook</mat-icon>
                    </span>
                    <div class="min-w-0">
                        <span class="block text-xs font-medium text-stone-500 dark:text-stone-400">
                            {{ 'smartFleet.alerts.kpisWebhookDelivered' | transloco }}
                        </span>
                        <span class="block text-xl font-bold tabular-nums text-stone-900 dark:text-white">
                            {{ webhookDispatchedKpi() | number }}
                        </span>
                    </div>
                </div>
            </section>

            <!-- Alerts Feed -->
            <div
                class="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900"
            >
                <div class="flex flex-col divide-y divide-stone-200/90 dark:divide-gray-800" *ngIf="isLoading() && !alerts().length">
                    <div *ngFor="let row of skeletonRows" class="flex items-start gap-4 px-5 py-4">
                        <div class="fleet-skeleton h-12 w-12 shrink-0 rounded-2xl"></div>
                        <div class="flex flex-1 flex-col gap-2">
                            <div class="fleet-skeleton h-4 w-48"></div>
                            <div class="fleet-skeleton h-5 w-72"></div>
                            <div class="fleet-skeleton h-3 w-full max-w-md"></div>
                        </div>
                        <div class="fleet-skeleton h-9 w-28 shrink-0 rounded-xl"></div>
                    </div>
                </div>

                <div
                    class="flex flex-col items-center gap-2 px-5 py-16 text-center"
                    *ngIf="!isLoading() && !alerts().length"
                >
                    <span
                        class="flex h-14 w-14 items-center justify-center rounded-2xl bg-stone-100 text-stone-400 dark:bg-gray-800"
                    >
                        <mat-icon class="icon-size-8">notifications_off</mat-icon>
                    </span>
                    <p class="text-sm text-stone-500 dark:text-stone-400">
                        {{ 'smartFleet.alerts.empty' | transloco }}
                    </p>
                </div>

                <div *ngIf="alerts().length">
                    <div
                        class="flex items-center gap-3 border-b border-stone-200/90 bg-stone-50 px-5 py-3 dark:border-gray-800 dark:bg-gray-950/50"
                    >
                        <input
                            type="checkbox"
                            [checked]="allSelected()"
                            (change)="toggleSelectAll()"
                            class="h-4 w-4 rounded border-stone-300 accent-amber-600 text-amber-600 focus:ring-amber-500 dark:border-gray-600 dark:accent-amber-400"
                            [attr.aria-label]="'smartFleet.alerts.selectAll' | transloco"
                        />
                        <span class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                            'smartFleet.alerts.selectAll' | transloco
                        }}</span>
                    </div>

                    <div class="divide-y divide-stone-200/90 dark:divide-gray-800">
                        <div
                            *ngFor="let alert of alerts()"
                            class="px-5 py-4 transition-colors hover:bg-stone-50/70 dark:hover:bg-gray-800/40"
                            [class.opacity-65]="(alert.acknowledgedAt || alert.resolvedAt) && !isExpanded(alert)"
                        >
                            <div class="flex flex-wrap items-start gap-3">
                                <input
                                    type="checkbox"
                                    [checked]="isSelected(alert)"
                                    (change)="toggleSelection(alert)"
                                    class="mt-1 h-4 w-4 shrink-0 rounded border-stone-300 accent-amber-600 text-amber-600 focus:ring-amber-500 dark:border-gray-600 dark:accent-amber-400"
                                    [attr.aria-label]="alertTitle(alert)"
                                />

                                <span
                                    class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                                    [ngClass]="severityClasses(alert.severity)"
                                >
                                    <mat-icon class="icon-size-6">{{ alertIcon(alert.type) }}</mat-icon>
                                </span>

                                <div class="min-w-0 flex-1">
                                    <div class="flex flex-wrap items-center gap-2">
                                        <span
                                            class="inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-semibold"
                                            [ngClass]="severityClasses(alert.severity)"
                                        >
                                            <mat-icon class="icon-size-4">{{ severityIcon(alert.severity) }}</mat-icon>
                                            {{ 'smartFleet.severity.' + alert.severity | transloco }}
                                        </span>
                                        <span class="text-xs font-medium text-stone-500 dark:text-stone-400">{{
                                            checkLabelKey(alert.type) | transloco
                                        }}</span>
                                        <a
                                            *ngIf="assetId(alert)"
                                            [routerLink]="['/smart-fleet/assets', assetId(alert)]"
                                            class="inline-flex items-center gap-1 rounded-lg bg-stone-100 px-2 py-0.5 text-xs font-semibold text-stone-800 hover:bg-stone-200 dark:bg-gray-800 dark:text-stone-200 dark:hover:bg-gray-700"
                                            [class.font-mono]="!isDriverAlert(alert)"
                                        >
                                            <mat-icon class="icon-size-4">
                                                {{ isDriverAlert(alert) ? 'badge' : 'directions_car' }}
                                            </mat-icon>
                                            {{ assetLabel(alert) }}
                                        </a>
                                    </div>
                                    <p class="mt-1.5 text-sm font-semibold text-stone-900 dark:text-white">
                                        {{ alertTitle(alert) }}
                                    </p>
                                    <p class="mt-1 text-xs text-stone-600 dark:text-stone-300" *ngIf="alert.message">
                                        {{ alert.message }}
                                    </p>
                                    <div class="mt-2 flex flex-wrap items-center gap-2">
                                        <span class="inline-flex items-center gap-1 text-xs text-stone-500 dark:text-stone-400">
                                            <mat-icon class="icon-size-4">schedule</mat-icon>
                                            {{ formatDate(alert.detectedAt) }}
                                        </span>
                                        <span
                                            *ngFor="let delivery of alert.deliveries"
                                            class="flex h-8 w-8 items-center justify-center rounded-lg"
                                            [ngClass]="deliveryTone(delivery.status)"
                                            [matTooltip]="deliveryLabel(delivery.channel, delivery.status)"
                                        >
                                            <fleet-channel-icon [channel]="delivery.channel" />
                                        </span>
                                    </div>
                                </div>

                                <div class="flex shrink-0 flex-wrap items-center gap-2">
                                    <button
                                        type="button"
                                        (click)="toggleExpand(alert)"
                                        [attr.aria-expanded]="isExpanded(alert)"
                                        class="inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                                        [ngClass]="
                                            isExpanded(alert)
                                                ? 'border-amber-500 bg-amber-50 text-amber-800 dark:border-amber-400 dark:bg-amber-950/30 dark:text-amber-300'
                                                : 'border-stone-200 text-stone-700 hover:bg-stone-50 dark:border-gray-700 dark:text-stone-200 dark:hover:bg-gray-800'
                                        "
                                    >
                                        <mat-icon class="icon-size-4">code</mat-icon>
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
                                            class="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 dark:border-gray-700 dark:text-stone-200 dark:hover:bg-gray-800"
                                        >
                                            <mat-icon class="icon-size-5">done</mat-icon>
                                            {{ 'smartFleet.alerts.acknowledge' | transloco }}
                                        </button>
                                    </ng-container>
                                    <span
                                        class="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                                        *ngIf="alert.acknowledgedAt"
                                    >
                                        <mat-icon class="icon-size-4">check_circle</mat-icon>
                                        {{ 'smartFleet.alerts.acknowledged' | transloco }}
                                    </span>
                                </div>
                            </div>

                            <!-- Expandable Webhook Event JSON Inspector -->
                            <div
                                *ngIf="isExpanded(alert)"
                                class="mt-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 dark:border-gray-800 dark:bg-gray-950/70"
                            >
                                <div class="flex flex-wrap items-start justify-between gap-3">
                                    <div class="min-w-0">
                                        <h3 class="text-sm font-semibold text-stone-900 dark:text-white">
                                            {{ 'smartFleet.alerts.inspectTitle' | transloco }}
                                        </h3>
                                        <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                                            {{ 'smartFleet.alerts.inspectSubtitle' | transloco }}
                                        </p>
                                    </div>
                                    <div class="flex flex-wrap items-center gap-2">
                                        <button
                                            type="button"
                                            (click)="copyAlertJson(alert)"
                                            class="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 dark:bg-amber-500 dark:text-gray-950 dark:hover:bg-amber-400"
                                        >
                                            <mat-icon class="!h-4 !w-4 !text-[16px]">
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
                                            class="inline-flex items-center gap-1 rounded-xl border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200 dark:hover:bg-gray-800"
                                        >
                                            {{ 'smartFleet.alerts.inspectClose' | transloco }}
                                        </button>
                                    </div>
                                </div>

                                <div class="mt-3 grid gap-2 text-xs sm:grid-cols-2">
                                    <div class="rounded-xl border border-stone-200/80 bg-white px-3 py-2 dark:border-gray-800 dark:bg-gray-900">
                                        <span class="block text-[11px] font-medium uppercase text-stone-500 dark:text-stone-400">
                                            {{ 'smartFleet.alerts.inspectSourceValue' | transloco }}
                                        </span>
                                        <span class="mt-0.5 block break-all font-mono text-stone-900 dark:text-stone-100">
                                            {{ alert.sourceValue || '-' }}
                                        </span>
                                    </div>
                                    <div class="rounded-xl border border-stone-200/80 bg-white px-3 py-2 dark:border-gray-800 dark:bg-gray-900">
                                        <span class="block text-[11px] font-medium uppercase text-stone-500 dark:text-stone-400">
                                            {{ 'smartFleet.alerts.inspectRule' | transloco }}
                                        </span>
                                        <span class="mt-0.5 block text-stone-900 dark:text-stone-100">
                                            {{ ruleLabel(alert) }}
                                        </span>
                                    </div>
                                </div>

                                <div class="mt-3" *ngIf="alert.deliveries?.length">
                                    <span class="block text-[11px] font-medium uppercase text-stone-500 dark:text-stone-400">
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
                                    class="mt-3 max-h-80 overflow-auto rounded-xl border border-stone-800 bg-gray-950 p-4 font-mono text-xs leading-relaxed text-stone-100"
                                >{{ alertWebhookJson(alert) }}</pre>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Pagination -->
            <div class="flex flex-wrap items-center justify-between gap-3" *ngIf="pages() > 1">
                <span class="text-xs text-stone-500 dark:text-stone-400">
                    {{
                        'smartFleet.alerts.paginationRange'
                            | transloco: { start: rangeStart(), end: rangeEnd(), total: total() }
                    }}
                </span>
                <div class="flex items-center gap-2">
                    <button
                        mat-icon-button
                        type="button"
                        [disabled]="!canGoPrevious()"
                        (click)="previousPage()"
                        [matTooltip]="'smartFleet.previousPage' | transloco"
                    >
                        <mat-icon>chevron_left</mat-icon>
                    </button>
                    <span class="text-xs text-stone-500 dark:text-stone-400">
                        {{ 'smartFleet.pageOf' | transloco: { page: page(), pages: pages() } }}
                    </span>
                    <button
                        mat-icon-button
                        type="button"
                        [disabled]="!canGoNext()"
                        (click)="nextPage()"
                        [matTooltip]="'smartFleet.nextPage' | transloco"
                    >
                        <mat-icon>chevron_right</mat-icon>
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FleetAlertsComponent, { className: "FleetAlertsComponent", filePath: "src/app/modules/smart-fleet/alerts/fleet-alerts.component.ts", lineNumber: 58 });
})();
export {
  FleetAlertsComponent
};
//# sourceMappingURL=chunk-N2ZY4S76.js.map
