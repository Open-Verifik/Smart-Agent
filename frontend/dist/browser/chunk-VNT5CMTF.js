import {
  FleetAssetDrawerComponent,
  findDriversForVehicle,
  findVehicleForDriver,
  fleetReportFileName,
  getFleetCountryFlag,
  mergeFleetCountries,
  pdfBlobFromResponse
} from "./chunk-QYTEAN6A.js";
import "./chunk-Y7B2H23W.js";
import {
  FleetNavComponent
} from "./chunk-QBLKG6PZ.js";
import "./chunk-IP5C3RUT.js";
import "./chunk-SXOKGPQ7.js";
import "./chunk-E4VTFNPA.js";
import "./chunk-4BOI5ECA.js";
import {
  SmartFleetService,
  savedReportsOf
} from "./chunk-NAEJSNLZ.js";
import {
  SmartReportService
} from "./chunk-WMACEXRK.js";
import "./chunk-7E6UL4CI.js";
import "./chunk-G5UUZJ6Q.js";
import "./chunk-PMNUIYE2.js";
import {
  MatTooltip,
  MatTooltipModule
} from "./chunk-PZPRJNYO.js";
import "./chunk-HJZ4SAGZ.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-ZHPFQEO4.js";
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
  TranslocoService,
  takeUntilDestroyed
} from "./chunk-6OLU52GS.js";
import "./chunk-26JZGUXI.js";
import "./chunk-P3KVGDMC.js";
import "./chunk-PIXJR42P.js";
import "./chunk-67MX4CI5.js";
import "./chunk-M3252ONK.js";
import {
  ActivatedRoute,
  Router,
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
  DestroyRef,
  NgClass,
  NgForOf,
  NgIf,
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
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-H6CGBOPK.js";
import {
  __async
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-fleet/assets/fleet-asset-detail.component.ts
var _c0 = () => ({ type: "driver" });
var _c1 = (a0) => ["/smart-fleet/assets", a0];
var _c2 = () => [];
var _c3 = (a0) => ({ days: a0 });
function FleetAssetDetailComponent_span_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 44);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.driverDocLabel(), " ");
  }
}
function FleetAssetDetailComponent_span_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 45);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r2 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 2, "smartFleet.drivers.licenseCategory"), ": ", cat_r2, " ");
  }
}
function FleetAssetDetailComponent_ng_container_31_a_1_span_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 51);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const vehicle_r3 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xB7 ", vehicle_r3.nickname, " ");
  }
}
function FleetAssetDetailComponent_ng_container_31_a_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 47)(1, "mat-icon", 48);
    \u0275\u0275text(2, "directions_car");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, FleetAssetDetailComponent_ng_container_31_a_1_span_5_Template, 2, 1, "span", 49);
    \u0275\u0275elementStart(6, "mat-icon", 50);
    \u0275\u0275text(7, "open_in_new");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const vehicle_r3 = ctx.ngIf;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(3, _c1, vehicle_r3._id));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(vehicle_r3.plate);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", vehicle_r3.nickname);
  }
}
function FleetAssetDetailComponent_ng_container_31_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 52)(1, "mat-icon", 53);
    \u0275\u0275text(2, "directions_car");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const plate_r4 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", plate_r4, " ");
  }
}
function FleetAssetDetailComponent_ng_container_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, FleetAssetDetailComponent_ng_container_31_a_1_Template, 8, 5, "a", 46)(2, FleetAssetDetailComponent_ng_container_31_ng_template_2_Template, 4, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const unlinkedPlateChip_r5 = \u0275\u0275reference(3);
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.linkedVehicle())("ngIfElse", unlinkedPlateChip_r5);
  }
}
function FleetAssetDetailComponent_span_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 54)(1, "span", 55);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_1_0;
    let tmp_2_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.getCountryFlag(((tmp_1_0 = ctx_r0.asset()) == null ? null : tmp_1_0.country) || "co"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.countryLabel((tmp_2_0 = ctx_r0.asset()) == null ? null : tmp_2_0.country), " ");
  }
}
function FleetAssetDetailComponent_span_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 56)(1, "mat-icon", 57);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r0.dispatchBadgeClasses(ctx_r0.dispatchStatus()));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.dispatchBadgeIcon(ctx_r0.dispatchStatus()), " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 3, ctx_r0.dispatchBadgeKey(ctx_r0.dispatchStatus())), " ");
  }
}
function FleetAssetDetailComponent_span_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 58);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_1_0 = ctx_r0.asset()) == null ? null : tmp_1_0.nickname, " ");
  }
}
function FleetAssetDetailComponent_span_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 59);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_1_0 = ctx_r0.asset()) == null ? null : tmp_1_0.group, " ");
  }
}
function FleetAssetDetailComponent_ng_container_37_a_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 63)(1, "mat-icon", 48);
    \u0275\u0275text(2, "badge");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-icon", 50);
    \u0275\u0275text(6, "open_in_new");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const driver_r6 = ctx.$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(2, _c1, driver_r6._id));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(driver_r6.nickname || driver_r6.ownerDocumentNumber);
  }
}
function FleetAssetDetailComponent_ng_container_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "span", 60);
    \u0275\u0275text(2, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 61);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, FleetAssetDetailComponent_ng_container_37_a_6_Template, 7, 4, "a", 62);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 2, "smartFleet.detail.assignedDrivers"), ": ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r0.linkedDrivers());
  }
}
function FleetAssetDetailComponent_div_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64)(1, "span", 65)(2, "mat-icon", 53);
    \u0275\u0275text(3, "history");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementStart(6, "strong", 66);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 67)(9, "mat-icon", 48);
    \u0275\u0275text(10, "schedule");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementStart(13, "strong", 68);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "span", 69);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_2_0;
    let tmp_5_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 6, "smartFleet.assets.lastChecked"), ": ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatDate((tmp_2_0 = ctx_r0.asset()) == null ? null : tmp_2_0.lastCheckedAt), " ");
    \u0275\u0275advance();
    \u0275\u0275property("matTooltip", ctx_r0.scheduleHint());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 8, "smartFleet.assets.nextCheck"), ": ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatDate((tmp_5_0 = ctx_r0.asset()) == null ? null : tmp_5_0.nextCheckAt), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.scheduleHint());
  }
}
function FleetAssetDetailComponent_mat_spinner_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 70);
  }
}
function FleetAssetDetailComponent_mat_icon_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 71);
    \u0275\u0275text(1, " refresh ");
    \u0275\u0275elementEnd();
  }
}
function FleetAssetDetailComponent_button_53_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 72);
    \u0275\u0275listener("click", function FleetAssetDetailComponent_button_53_Template_button_click_0_listener() {
      const tab_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setActiveTab(tab_r8));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tab_r8 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("id", "fleet-detail-tab-" + tab_r8);
    \u0275\u0275attribute("aria-selected", ctx_r0.activeTab() === tab_r8)("tabindex", ctx_r0.activeTab() === tab_r8 ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 4, "smartFleet.detail.tab." + tab_r8), " ");
  }
}
function FleetAssetDetailComponent_div_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 73)(1, "div", 74);
    \u0275\u0275element(2, "div", 75);
    \u0275\u0275elementStart(3, "div", 76);
    \u0275\u0275element(4, "div", 77)(5, "div", 77)(6, "div", 78);
    \u0275\u0275elementEnd()()();
  }
}
function FleetAssetDetailComponent_div_58_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 82);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.detail.noSnapshots"), " ");
  }
}
function FleetAssetDetailComponent_div_58_div_2_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 90);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 2, "smartFleet.detail.checkFailed"), ": ", section_r9.error, " ");
  }
}
function FleetAssetDetailComponent_div_58_div_2_table_8_tr_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 94);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td", 95);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r10 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, row_r10.labelKey), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.rowClasses(row_r10.variant));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r10.value, " ");
  }
}
function FleetAssetDetailComponent_div_58_div_2_table_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 91)(1, "tbody", 92);
    \u0275\u0275template(2, FleetAssetDetailComponent_div_58_div_2_table_8_tr_2_Template, 6, 5, "tr", 93);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const section_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", section_r9.rows);
  }
}
function FleetAssetDetailComponent_div_58_div_2_div_9_th_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 104);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r11 = ctx.$implicit;
    const first_r12 = ctx.first;
    \u0275\u0275classProp("fleet-sticky-cell", first_r12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", column_r11, " ");
  }
}
function FleetAssetDetailComponent_div_58_div_2_div_9_tr_11_ng_container_1_th_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 108);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r13 = \u0275\u0275nextContext().$implicit;
    const row_r14 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.cell(row_r14, column_r13), " ");
  }
}
function FleetAssetDetailComponent_div_58_div_2_div_9_tr_11_ng_container_1_td_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 109);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r13 = \u0275\u0275nextContext().$implicit;
    const row_r14 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.cell(row_r14, column_r13), " ");
  }
}
function FleetAssetDetailComponent_div_58_div_2_div_9_tr_11_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, FleetAssetDetailComponent_div_58_div_2_div_9_tr_11_ng_container_1_th_1_Template, 2, 1, "th", 106)(2, FleetAssetDetailComponent_div_58_div_2_div_9_tr_11_ng_container_1_td_2_Template, 2, 1, "td", 107);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const first_r15 = ctx.first;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", first_r15);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !first_r15);
  }
}
function FleetAssetDetailComponent_div_58_div_2_div_9_tr_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 105);
    \u0275\u0275template(1, FleetAssetDetailComponent_div_58_div_2_div_9_tr_11_ng_container_1_Template, 3, 2, "ng-container", 93);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r9 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.listColumns(section_r9.list));
  }
}
function FleetAssetDetailComponent_div_58_div_2_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 96)(1, "div", 97);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementStart(3, "table", 98)(4, "caption", 99);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "thead", 100)(8, "tr", 101);
    \u0275\u0275template(9, FleetAssetDetailComponent_div_58_div_2_div_9_th_9_Template, 2, 3, "th", 102);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "tbody");
    \u0275\u0275template(11, FleetAssetDetailComponent_div_58_div_2_div_9_tr_11_Template, 2, 1, "tr", 103);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const section_r9 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 4, "smartFleet.checkType." + section_r9.checkType));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 6, "smartFleet.checkType." + section_r9.checkType), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r0.listColumns(section_r9.list));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", section_r9.list);
  }
}
function FleetAssetDetailComponent_div_58_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 83)(1, "div", 84)(2, "h2", 85);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 86);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, FleetAssetDetailComponent_div_58_div_2_div_7_Template, 3, 4, "div", 87)(8, FleetAssetDetailComponent_div_58_div_2_table_8_Template, 3, 1, "table", 88)(9, FleetAssetDetailComponent_div_58_div_2_div_9_Template, 12, 8, "div", 89);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r9 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 5, "smartFleet.checkType." + section_r9.checkType), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatDate(section_r9.observedAt), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !section_r9.isSuccessful);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", section_r9.rows.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", section_r9.list == null ? null : section_r9.list.length);
  }
}
function FleetAssetDetailComponent_div_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 79);
    \u0275\u0275template(1, FleetAssetDetailComponent_div_58_p_1_Template, 3, 3, "p", 80)(2, FleetAssetDetailComponent_div_58_div_2_Template, 10, 7, "div", 81);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.report().length);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.report());
  }
}
function FleetAssetDetailComponent_div_59_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 113);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.detail.noSnapshots"), " ");
  }
}
function FleetAssetDetailComponent_div_59_div_2_tr_21_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 124);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const summary_r16 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", summary_r16, " ");
  }
}
function FleetAssetDetailComponent_div_59_div_2_tr_21_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 125);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const snapshot_r17 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.snapshotErrorText(snapshot_r17), " ");
  }
}
function FleetAssetDetailComponent_div_59_div_2_tr_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 105)(1, "th", 116);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 117)(4, "span", 118);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, FleetAssetDetailComponent_div_59_div_2_tr_21_span_7_Template, 2, 1, "span", 119);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 120)(9, "span", 121);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, FleetAssetDetailComponent_div_59_div_2_tr_21_span_12_Template, 2, 1, "span", 122);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 123);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_10_0;
    const snapshot_r17 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatDate(snapshot_r17.observedAt), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 7, "smartFleet.checkType." + snapshot_r17.checkType), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.snapshotSummary(snapshot_r17));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", snapshot_r17.isSuccessful !== false ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300" : "bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 9, snapshot_r17.isSuccessful !== false ? "smartFleet.detail.ok" : "smartFleet.detail.failed"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", snapshot_r17.isSuccessful === false);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (tmp_10_0 = snapshot_r17.creditsSpent) !== null && tmp_10_0 !== void 0 ? tmp_10_0 : 0, " ");
  }
}
function FleetAssetDetailComponent_div_59_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 97);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275elementStart(2, "table", 98)(3, "caption", 99);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "thead", 100)(7, "tr", 101)(8, "th", 114);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th", 115);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 115);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th", 115);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "tbody");
    \u0275\u0275template(21, FleetAssetDetailComponent_div_59_div_2_tr_21_Template, 15, 11, "tr", 103);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 7, "smartFleet.detail.tab.timeline"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 9, "smartFleet.detail.tab.timeline"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 11, "smartFleet.detail.observedAt"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 13, "smartFleet.detail.check"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 15, "smartFleet.detail.result"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 17, "smartFleet.detail.credits"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r0.snapshots());
  }
}
function FleetAssetDetailComponent_div_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 110);
    \u0275\u0275template(1, FleetAssetDetailComponent_div_59_p_1_Template, 3, 3, "p", 111)(2, FleetAssetDetailComponent_div_59_div_2_Template, 22, 19, "div", 112);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.snapshots().length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.snapshots().length);
  }
}
function FleetAssetDetailComponent_div_60_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 113);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.alerts.empty"), " ");
  }
}
function FleetAssetDetailComponent_div_60_div_3_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 138);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const delivery_r18 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", ctx_r0.deliveryClasses(delivery_r18))("matTooltip", delivery_r18.error || delivery_r18.target || "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 4, "smartFleet.channel." + delivery_r18.channel), ": ", \u0275\u0275pipeBind1(3, 6, "smartFleet.alerts.delivery." + delivery_r18.status), " ");
  }
}
function FleetAssetDetailComponent_div_60_div_3_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 139);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const alert_r19 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.deliverySummary(alert_r19), " ");
  }
}
function FleetAssetDetailComponent_div_60_div_3_button_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 140);
    \u0275\u0275listener("click", function FleetAssetDetailComponent_div_60_div_3_button_14_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r20);
      const alert_r19 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.acknowledge(alert_r19));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.alerts.acknowledge"), " ");
  }
}
function FleetAssetDetailComponent_div_60_div_3_span_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 141);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.alerts.acknowledged"), " ");
  }
}
function FleetAssetDetailComponent_div_60_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 128)(1, "span", 129);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 130)(5, "p", 85);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 131);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 132);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 133);
    \u0275\u0275template(12, FleetAssetDetailComponent_div_60_div_3_span_12_Template, 4, 8, "span", 134)(13, FleetAssetDetailComponent_div_60_div_3_span_13_Template, 2, 1, "span", 135);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(14, FleetAssetDetailComponent_div_60_div_3_button_14_Template, 3, 3, "button", 136)(15, FleetAssetDetailComponent_div_60_div_3_span_15_Template, 3, 3, "span", 137);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const alert_r19 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.severityClasses(alert_r19.severity));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 9, "smartFleet.severity." + alert_r19.severity), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r0.alertTitle(alert_r19), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", alert_r19.message, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatDate(alert_r19.detectedAt), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", alert_r19.deliveries || \u0275\u0275pureFunction0(11, _c2));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !(alert_r19.deliveries == null ? null : alert_r19.deliveries.length));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !alert_r19.acknowledgedAt);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", alert_r19.acknowledgedAt);
  }
}
function FleetAssetDetailComponent_div_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 126);
    \u0275\u0275template(1, FleetAssetDetailComponent_div_60_p_1_Template, 3, 3, "p", 111);
    \u0275\u0275elementStart(2, "div", 92);
    \u0275\u0275template(3, FleetAssetDetailComponent_div_60_div_3_Template, 16, 12, "div", 127);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.alerts().length);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r0.alerts());
  }
}
function FleetAssetDetailComponent_div_61_p_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 113);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementStart(3, "a", 146);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 4, "smartFleet.rules.emptyForAsset"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", ctx_r0.createRuleLink())("queryParams", ctx_r0.createRuleQuery());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 6, "smartFleet.rules.createOne"), " ");
  }
}
function FleetAssetDetailComponent_div_61_div_15_div_1_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 69);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rule_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "smartFleet.rules.thresholdSummary", \u0275\u0275pureFunction1(4, _c3, rule_r21.thresholdDays)), " ");
  }
}
function FleetAssetDetailComponent_div_61_div_15_div_1_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 154);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const channel_r22 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.channel." + channel_r22), " ");
  }
}
function FleetAssetDetailComponent_div_61_div_15_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 148)(1, "span", 8);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 149);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 150);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, FleetAssetDetailComponent_div_61_div_15_div_1_span_9_Template, 3, 6, "span", 151)(10, FleetAssetDetailComponent_div_61_div_15_div_1_span_10_Template, 3, 3, "span", 152);
    \u0275\u0275elementStart(11, "a", 153);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const rule_r21 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("opacity-50", rule_r21.isActive === false);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", rule_r21.name || \u0275\u0275pipeBind1(3, 10, "smartFleet.checkType." + rule_r21.checkType), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.ruleScopeLabel(rule_r21), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 12, "smartFleet.frequency." + rule_r21.frequency), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", rule_r21.thresholdDays);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", rule_r21.channels || \u0275\u0275pureFunction0(16, _c2));
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", ctx_r0.createRuleLink())("queryParams", ctx_r0.editRuleQuery(rule_r21));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 14, "smartFleet.rules.edit"), " ");
  }
}
function FleetAssetDetailComponent_div_61_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 92);
    \u0275\u0275template(1, FleetAssetDetailComponent_div_61_div_15_div_1_Template, 14, 17, "div", 147);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.rules());
  }
}
function FleetAssetDetailComponent_div_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 142)(1, "div", 143)(2, "div")(3, "h2", 85);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 131);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "a", 144)(9, "mat-icon", 71);
    \u0275\u0275text(10, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(14, FleetAssetDetailComponent_div_61_p_14_Template, 6, 8, "p", 111)(15, FleetAssetDetailComponent_div_61_div_15_Template, 2, 1, "div", 145);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 7, "smartFleet.detail.rulesTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.scheduleHint(), " ");
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", ctx_r0.createRuleLink())("queryParams", ctx_r0.createRuleQuery());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 9, "smartFleet.rules.addRule"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r0.rules().length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.rules().length);
  }
}
function FleetAssetDetailComponent_div_62_p_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 158);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.detail.pdfsEmpty"), " ");
  }
}
function FleetAssetDetailComponent_div_62_div_9_div_1_mat_spinner_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 166);
  }
}
function FleetAssetDetailComponent_div_62_div_9_div_1_mat_icon_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 16);
    \u0275\u0275text(1, " download ");
    \u0275\u0275elementEnd();
  }
}
function FleetAssetDetailComponent_div_62_div_9_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 160)(1, "mat-icon", 161);
    \u0275\u0275text(2, "picture_as_pdf");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 130)(4, "p", 162);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 86);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 163);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275listener("click", function FleetAssetDetailComponent_div_62_div_9_div_1_Template_button_click_9_listener() {
      const report_r24 = \u0275\u0275restoreView(_r23).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.downloadSavedReport(report_r24));
    });
    \u0275\u0275template(12, FleetAssetDetailComponent_div_62_div_9_div_1_mat_spinner_12_Template, 1, 0, "mat-spinner", 164)(13, FleetAssetDetailComponent_div_62_div_9_div_1_mat_icon_13_Template, 2, 0, "mat-icon", 165);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const report_r24 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", report_r24.templateName || \u0275\u0275pipeBind1(6, 7, "smartFleet.detail.pdfsNoTemplate"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatDate(report_r24.createdAt), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.downloadingReport() !== null)("matTooltip", \u0275\u0275pipeBind1(10, 9, "smartFleet.assets.reportDownload"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(11, 11, "smartFleet.assets.reportDownload"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r0.downloadingReport() === ctx_r0.reportKey(report_r24));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.downloadingReport() !== ctx_r0.reportKey(report_r24));
  }
}
function FleetAssetDetailComponent_div_62_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 92);
    \u0275\u0275template(1, FleetAssetDetailComponent_div_62_div_9_div_1_Template, 14, 13, "div", 159);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.savedReports());
  }
}
function FleetAssetDetailComponent_div_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 155)(1, "div", 156)(2, "h2", 85);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 131);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, FleetAssetDetailComponent_div_62_p_8_Template, 3, 3, "p", 157)(9, FleetAssetDetailComponent_div_62_div_9_Template, 2, 1, "div", 145);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 4, "smartFleet.detail.pdfsTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 6, "smartFleet.detail.pdfsSubtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r0.savedReports().length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.savedReports().length);
  }
}
function FleetAssetDetailComponent_div_63_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 167)(1, "div", 143)(2, "div")(3, "h2", 85);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 131);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 168);
    \u0275\u0275listener("click", function FleetAssetDetailComponent_div_63_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r25);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.copyInspect());
    });
    \u0275\u0275elementStart(10, "mat-icon", 12);
    \u0275\u0275text(11, "content_copy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "pre", 169);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 4, "smartFleet.detail.inspectTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 6, "smartFleet.detail.inspectSubtitle"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 8, "smartFleet.detail.copyInspect"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.inspectJson());
  }
}
var MS_PER_DAY = 24 * 60 * 60 * 1e3;
var ALERT_TYPE_KEY_OVERRIDES = {
  fine_amount_changed: "smartFleet.alerts.type_comparendo_amount_changed"
};
var OK_THRESHOLD_STATUSES = {
  soat: ["VIGENTE"],
  rtm: ["APROBADA", "VIGENTE"],
  driver_license: ["ACTIVA", "VIGENTE"]
};
var CRITICAL_STATUS_VALUES = /* @__PURE__ */ new Set([
  "VENCIDO",
  "VENCIDA",
  "NO VIGENTE",
  "SUSPENDIDA",
  "SUSPENDIDO",
  "CANCELADA",
  "INACTIVA",
  "RECHAZADA"
]);
var OK_STATUS_VALUES = /* @__PURE__ */ new Set(["VIGENTE", "APROBADA", "ACTIVA", "ACTIVO"]);
var FIELD_MAP = {
  soat: [
    { keys: ["policyNumber", "id"], labelKey: "smartFleet.field.policyNumber" },
    { keys: ["insurer", "issuer"], labelKey: "smartFleet.field.insurer" },
    { keys: ["issuedAt"], labelKey: "smartFleet.field.issuedAt" },
    { keys: ["expiresAt"], labelKey: "smartFleet.field.expiresAt" },
    { keys: ["status"], labelKey: "smartFleet.field.status" }
  ],
  rtm: [
    { keys: ["certificateNumber", "id"], labelKey: "smartFleet.field.certificateNumber" },
    { keys: ["facility", "issuer"], labelKey: "smartFleet.field.facility" },
    { keys: ["issuedAt"], labelKey: "smartFleet.field.issuedAt" },
    { keys: ["expiresAt"], labelKey: "smartFleet.field.expiresAt" },
    { keys: ["status"], labelKey: "smartFleet.field.status" }
  ],
  comparendos: [
    { keys: ["total", "count"], labelKey: "smartFleet.field.ticketCount" },
    { keys: ["totalAmount"], labelKey: "smartFleet.field.totalAmount" }
  ],
  ownership: [
    { keys: ["ownerCount"], labelKey: "smartFleet.field.ownerCount" },
    { keys: ["primaryOwner"], labelKey: "smartFleet.field.primaryOwner" }
  ],
  claims: [{ keys: ["total", "count"], labelKey: "smartFleet.field.claimCount" }],
  driver_license: [
    { keys: ["fullName"], labelKey: "smartFleet.field.fullName" },
    { keys: ["driverStatus"], labelKey: "smartFleet.field.driverStatus" },
    { keys: ["documentNumber", "id"], labelKey: "smartFleet.drivers.documentNumber" },
    { keys: ["category"], labelKey: "smartFleet.field.category" },
    { keys: ["issuedAt"], labelKey: "smartFleet.field.issuedAt" },
    { keys: ["expiresAt"], labelKey: "smartFleet.field.expiresAt" },
    { keys: ["status"], labelKey: "smartFleet.field.status" },
    { keys: ["restrictions"], labelKey: "smartFleet.field.restrictions" }
  ],
  driver_fines: [
    { keys: ["total", "count"], labelKey: "smartFleet.field.ticketCount" },
    { keys: ["totalAmount"], labelKey: "smartFleet.field.totalAmount" }
  ]
};
var FleetAssetDetailComponent = class _FleetAssetDetailComponent {
  constructor() {
    this._fleetService = inject(SmartFleetService);
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._transloco = inject(TranslocoService);
    this._snackBar = inject(MatSnackBar);
    this._reports = inject(SmartReportService);
    this._destroyRef = inject(DestroyRef);
    this._lastSandboxRevision = 0;
    this.assetId = signal("");
    this.asset = signal(null);
    this.snapshots = signal([]);
    this.alerts = signal([]);
    this.rules = signal([]);
    this.fleetDirectory = signal([]);
    this.groupNames = signal([]);
    this.availableChecks = signal([]);
    this.countryOptions = signal(mergeFleetCountries([{ code: "co", available: true }]));
    this.isLoading = signal(false);
    this.isChecking = signal(false);
    this.showEditForm = signal(false);
    this.allTabs = ["report", "pdfs", "timeline", "alerts", "rules", "inspect"];
    this.activeTab = signal("report");
    this.isDriver = computed(() => this.asset()?.type === "driver");
    this.visibleTabs = computed(() => this.isDriver() ? ["report", "timeline", "alerts", "rules", "inspect"] : this.allTabs);
    this.driverDocLabel = computed(() => {
      const current = this.asset();
      if (!current?.ownerDocumentNumber)
        return "-";
      return `${current.ownerDocumentType || "ID"} ${current.ownerDocumentNumber}`.trim();
    });
    this.licenseCategory = computed(() => {
      const current = this.asset();
      const metaCat = current?.metadata?.["licenseCategory"];
      if (typeof metaCat === "string" && metaCat.trim())
        return metaCat.trim().toUpperCase();
      const stateCat = current?.lastKnownState?.["driver_license"]?.["category"];
      return typeof stateCat === "string" && stateCat.trim() ? stateCat.trim().toUpperCase() : null;
    });
    this.assignedPlate = computed(() => {
      const raw = this.asset()?.metadata?.["assignedPlate"];
      return typeof raw === "string" && raw.trim() ? raw.trim().toUpperCase() : null;
    });
    this.linkedDrivers = computed(() => {
      const current = this.asset();
      if (!current || current.type === "driver")
        return [];
      return findDriversForVehicle(current, this.fleetDirectory());
    });
    this.linkedVehicle = computed(() => {
      const current = this.asset();
      if (!current || current.type !== "driver")
        return null;
      return findVehicleForDriver(current, this.fleetDirectory());
    });
    this.headerTitle = computed(() => {
      const current = this.asset();
      if (!current)
        return "-";
      if (current.type === "driver") {
        return current.nickname?.trim() || this.driverDocLabel();
      }
      return current.plate || current.vin || "-";
    });
    this.dispatchStatus = computed(() => {
      const current = this.asset();
      if (!current)
        return "unchecked";
      const type = current.type === "driver" ? "driver" : "vehicle";
      const state = current.lastKnownState ?? {};
      const thresholdChecks = type === "driver" ? ["driver_license"] : ["soat", "rtm"];
      const deltaChecks = type === "driver" ? ["driver_fines"] : ["comparendos", "ownership", "claims"];
      let hasThresholdSignal = false;
      let isGrounded = (current.alertCounts?.critical ?? 0) > 0;
      let isExpiring = (current.alertCounts?.warning ?? 0) > 0;
      for (const checkType of thresholdChecks) {
        const entry = state[checkType];
        if (!entry || typeof entry !== "object")
          continue;
        const status = typeof entry.status === "string" ? entry.status.trim().toUpperCase() : null;
        const okList = OK_THRESHOLD_STATUSES[checkType];
        const hasExpiry = Boolean(entry.expiresAt);
        if (hasExpiry || status)
          hasThresholdSignal = true;
        if (status && okList && !okList.includes(status)) {
          isGrounded = true;
          continue;
        }
        if (!hasExpiry)
          continue;
        const timestamp = new Date(String(entry.expiresAt)).getTime();
        if (Number.isNaN(timestamp))
          continue;
        const days = Math.floor((timestamp - Date.now()) / MS_PER_DAY);
        if (days < 0) {
          isGrounded = true;
        } else if (days <= 30) {
          isExpiring = true;
        }
      }
      if (type === "driver" && (state["driver_fines"]?.count ?? 0) > 0)
        isExpiring = true;
      if (type === "vehicle" && (state["comparendos"]?.count ?? 0) > 0)
        isExpiring = true;
      const hasDeltaSignal = deltaChecks.some((checkType) => Boolean(state[checkType]?.checkedAt));
      if (!hasThresholdSignal && !hasDeltaSignal && !isGrounded && !isExpiring) {
        return "unchecked";
      }
      if (isGrounded)
        return "grounded";
      if (isExpiring)
        return "expiring";
      return "compliant";
    });
    this.savedReports = computed(() => savedReportsOf(this.asset()));
    this.downloadingReport = signal(null);
    this.report = computed(() => {
      const newest = /* @__PURE__ */ new Map();
      for (const snapshot of this.snapshots()) {
        if (!newest.has(snapshot.checkType))
          newest.set(snapshot.checkType, snapshot);
      }
      return [...newest.values()].map((snapshot) => this._buildSection(snapshot));
    });
    this.openAlerts = computed(() => this.alerts().filter((alert) => !alert.acknowledgedAt));
    this.activeRules = computed(() => this.rules().filter((rule) => rule.isActive !== false));
    this.scheduleHint = computed(() => {
      const active = this.activeRules();
      if (!active.length) {
        return this._transloco.translate("smartFleet.detail.scheduleNoRules");
      }
      const labels = [
        ...new Set(active.map((rule) => {
          if (rule.frequency === "custom" && rule.intervalDays) {
            return this._transloco.translate("smartFleet.rules.customFrequencySummary", {
              days: rule.intervalDays
            });
          }
          return this._transloco.translate(`smartFleet.frequency.${rule.frequency || "weekly"}`);
        }))
      ];
      return this._transloco.translate("smartFleet.detail.scheduleHint", {
        frequencies: labels.join(", "),
        count: active.length
      });
    });
    this.inspectPayload = computed(() => {
      const newestByType = {};
      for (const snapshot of this.snapshots()) {
        if (!newestByType[snapshot.checkType])
          newestByType[snapshot.checkType] = snapshot;
      }
      return {
        asset: {
          id: this.asset()?._id,
          type: this.asset()?.type || "vehicle",
          plate: this.asset()?.plate,
          ownerDocumentType: this.asset()?.ownerDocumentType,
          ownerDocumentNumber: this.asset()?.ownerDocumentNumber,
          country: this.asset()?.country,
          nextCheckAt: this.asset()?.nextCheckAt,
          lastCheckedAt: this.asset()?.lastCheckedAt,
          lastKnownState: this.asset()?.lastKnownState ?? {}
        },
        rules: this.rules().map((rule) => ({
          id: rule._id,
          checkType: rule.checkType,
          featureCode: rule.featureCode,
          frequency: rule.frequency,
          channels: rule.channels,
          isActive: rule.isActive,
          thresholdDays: rule.thresholdDays,
          webhookUrl: rule.webhookUrl
        })),
        newestSnapshots: Object.fromEntries(Object.entries(newestByType).map(([checkType, snapshot]) => [
          checkType,
          {
            featureCode: snapshot.featureCode,
            fingerprint: snapshot.fingerprint,
            creditsSpent: snapshot.creditsSpent,
            observedAt: snapshot.observedAt,
            isSuccessful: snapshot.isSuccessful,
            error: snapshot.error,
            normalized: snapshot.normalized
          }
        ]))
      };
    });
    effect(() => {
      const revision = this._fleetService.sandboxRevision();
      if (revision > 0 && revision !== this._lastSandboxRevision) {
        this._lastSandboxRevision = revision;
        if (this.assetId()) {
          this._load();
        }
      }
    });
  }
  ngOnInit() {
    this._loadCountries();
    this._loadAvailableChecks();
    this._loadDirectoryAndGroups();
    this._route.paramMap.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((params) => {
      const id = params.get("id") ?? "";
      this.assetId.set(id);
      this.activeTab.set("report");
      this.showEditForm.set(this._route.snapshot.queryParamMap.get("edit") === "1");
      if (id) {
        this._load();
      }
    });
  }
  setActiveTab(tab) {
    this.activeTab.set(tab);
  }
  onTabKeydown(event) {
    const tabs = this.visibleTabs();
    const currentIndex = tabs.indexOf(this.activeTab());
    if (currentIndex === -1)
      return;
    let nextIndex = -1;
    if (event.key === "ArrowRight")
      nextIndex = (currentIndex + 1) % tabs.length;
    else if (event.key === "ArrowLeft")
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home")
      nextIndex = 0;
    else if (event.key === "End")
      nextIndex = tabs.length - 1;
    if (nextIndex === -1)
      return;
    event.preventDefault();
    const nextTab = tabs[nextIndex];
    this.setActiveTab(nextTab);
    if (typeof document !== "undefined") {
      const el = document.getElementById(`fleet-detail-tab-${nextTab}`);
      el?.focus();
      el?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }
  dispatchBadgeClasses(status) {
    switch (status) {
      case "compliant":
        return "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200/80 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-800/60";
      case "expiring":
        return "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200/80 dark:bg-blue-950/50 dark:text-blue-300 dark:ring-blue-800/60";
      case "grounded":
        return "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200/80 dark:bg-rose-950/50 dark:text-rose-300 dark:ring-rose-800/60";
      default:
        return "bg-zinc-100 text-zinc-600 ring-1 ring-inset ring-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-700/60";
    }
  }
  dispatchBadgeIcon(status) {
    switch (status) {
      case "compliant":
        return "verified";
      case "expiring":
        return "schedule";
      case "grounded":
        return "block";
      default:
        return "hourglass_empty";
    }
  }
  dispatchBadgeKey(status) {
    switch (status) {
      case "compliant":
        return "smartFleet.assets.statusCompliant";
      case "expiring":
        return "smartFleet.dashboard.readinessExpiringSoon";
      case "grounded":
        return "smartFleet.assets.statusGrounded";
      default:
        return "smartFleet.dashboard.readinessNoData";
    }
  }
  alertTitle(alert) {
    const key = ALERT_TYPE_KEY_OVERRIDES[alert.type] ?? `smartFleet.alerts.type_${alert.type}`;
    const translated = this._transloco.translate(key);
    return translated && translated !== key ? translated : alert.title;
  }
  getCountryFlag(country) {
    return getFleetCountryFlag(country);
  }
  countryLabel(code) {
    return this._transloco.translate(`smartFleet.countries.${code || "co"}`);
  }
  openEdit() {
    if (!this.asset())
      return;
    this.showEditForm.set(true);
  }
  cancelEdit() {
    this.showEditForm.set(false);
  }
  onDrawerSaved(event) {
    this.asset.set(event.asset);
    this.showEditForm.set(false);
    this._loadDirectoryAndGroups();
  }
  onGroupCreated(name) {
    this.groupNames.update((list) => list.includes(name) ? list : [...list, name].sort((a, b) => a.localeCompare(b)));
  }
  _loadCountries() {
    this._fleetService.getCountries().subscribe({
      next: (response) => {
        this.countryOptions.set(mergeFleetCountries(response.data?.countries ?? []));
      },
      error: () => {
        this.countryOptions.set(mergeFleetCountries([{ code: "co", available: true }]));
      }
    });
  }
  _loadAvailableChecks() {
    this._fleetService.getAvailableChecks("co").subscribe({
      next: (response) => this.availableChecks.set(response.data?.checks ?? []),
      error: () => {
      }
    });
  }
  _loadDirectoryAndGroups() {
    this._fleetService.listAssets(200).subscribe({
      next: (res) => this.fleetDirectory.set(res.data ?? []),
      error: () => {
      }
    });
    this._fleetService.listGroups().subscribe({
      next: (res) => {
        const names = (res.data ?? []).map((g) => g.name).filter(Boolean);
        this.groupNames.set([...new Set(names)].sort((a, b) => a.localeCompare(b)));
      },
      error: () => {
      }
    });
  }
  checkNow() {
    this.isChecking.set(true);
    this._fleetService.checkAssetNow(this.assetId()).subscribe({
      next: (response) => {
        this.isChecking.set(false);
        const types = response.data?.checkTypes?.length ?? 0;
        const message = response.data?.settled ? this._transloco.translate("smartFleet.assets.checkCompleted", { count: types }) : this._transloco.translate("smartFleet.assets.checkQueued");
        this._snackBar.open(message, void 0, { duration: 5e3 });
        this._load();
        this.activeTab.set("report");
      },
      error: (err) => {
        this.isChecking.set(false);
        console.error("[SmartFleet] checkNow error", err);
        const detail = err?.error;
        const code = detail?.message || detail?.code || "";
        if (String(code).includes("fleet_plan_required") || String(code).includes("insufficient_credits")) {
          this._snackBar.open(this._transloco.translate("smartFleet.assets.checkSkipped.insufficient_credits"), this._transloco.translate("smartFleet.dashboard.addCredits"), { duration: 8e3 }).onAction().subscribe(() => void this._router.navigate(["/add-credits"]));
          return;
        }
        const known = [
          "no_active_rules",
          "no_due_rules",
          "insufficient_credits",
          "client_inactive",
          "missing_identifiers"
        ];
        const key = known.find((entry) => String(code).includes(entry));
        this._snackBar.open(key ? this._transloco.translate(`smartFleet.assets.checkSkipped.${key}`) : this._transloco.translate("smartFleet.assets.checkFailed"), this._transloco.translate("smartFleet.dismiss"), { duration: 7e3 });
      }
    });
  }
  reportKey(report) {
    return `${report.reportId}:${report.rowIndex}`;
  }
  downloadSavedReport(report) {
    return __async(this, null, function* () {
      const asset = this.asset();
      if (!asset || this.downloadingReport())
        return;
      this.downloadingReport.set(this.reportKey(report));
      try {
        const pdf = yield pdfBlobFromResponse(yield firstValueFrom(this._reports.downloadReport(report.reportId, report.rowIndex)));
        if (!pdf)
          throw new Error("pdf");
        const url = URL.createObjectURL(pdf);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = fleetReportFileName(asset, report.templateName);
        anchor.click();
        setTimeout(() => URL.revokeObjectURL(url), 2e3);
      } catch (err) {
        console.error("[SmartFleet] download saved report error", err);
        this._snackBar.open(this._transloco.translate("smartFleet.assets.reportFailed"), void 0, {
          duration: 4e3
        });
      } finally {
        this.downloadingReport.set(null);
      }
    });
  }
  acknowledge(alert) {
    this._fleetService.acknowledgeAlert(alert._id).subscribe({
      next: () => this._loadAlerts(),
      error: (err) => console.error("[SmartFleet] acknowledge error", err)
    });
  }
  severityClasses(severity) {
    switch (severity) {
      case "critical":
        return "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200/80 dark:bg-rose-950/50 dark:text-rose-300 dark:ring-rose-800/60";
      case "warning":
        return "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200/80 dark:bg-blue-950/50 dark:text-blue-300 dark:ring-blue-800/60";
      default:
        return "bg-zinc-100 text-zinc-700 ring-1 ring-inset ring-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-700/60";
    }
  }
  rowClasses(variant) {
    switch (variant) {
      case "critical":
        return "text-rose-600 dark:text-rose-400";
      case "warning":
        return "text-blue-600 dark:text-blue-400";
      case "ok":
        return "text-emerald-600 dark:text-emerald-400";
      default:
        return "text-zinc-900 dark:text-white";
    }
  }
  formatDate(value) {
    if (!value)
      return "-";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString();
  }
  deliverySummary(alert) {
    if (!alert.deliveries?.length) {
      return this._transloco.translate("smartFleet.detail.noDeliveries");
    }
    return alert.deliveries.map((delivery) => `${delivery.channel}: ${delivery.status}`).join(", ");
  }
  deliveryClasses(delivery) {
    switch (delivery.status) {
      case "sent":
        return "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300";
      case "failed":
        return "bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300";
      case "skipped":
        return "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300";
      default:
        return "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300";
    }
  }
  createRuleLink() {
    return ["/smart-fleet/watch-rules"];
  }
  createRuleQuery() {
    return { asset: this.assetId(), create: "1" };
  }
  editRuleQuery(rule) {
    return { edit: rule._id };
  }
  inspectJson() {
    return JSON.stringify(this.inspectPayload(), null, 2);
  }
  copyInspect() {
    void navigator.clipboard?.writeText(this.inspectJson()).then(() => {
      this._snackBar.open(this._transloco.translate("smartFleet.detail.inspectCopied"), void 0, {
        duration: 2e3
      });
    });
  }
  listColumns(rows) {
    if (!rows?.length)
      return [];
    return Object.keys(rows[0]).slice(0, 5);
  }
  cell(row, column) {
    const value = row[column];
    if (value === null || value === void 0)
      return "-";
    if (typeof value === "object")
      return JSON.stringify(value);
    return String(value);
  }
  snapshotSummary(snapshot) {
    if (snapshot.isSuccessful === false)
      return "";
    const normalized = snapshot.normalized ?? {};
    const current = normalized["current"] && typeof normalized["current"] === "object" ? normalized["current"] : null;
    if (snapshot.checkType === "driver_license" || snapshot.checkType === "soat" || snapshot.checkType === "rtm") {
      const parts = [];
      const category = normalized["category"] ?? current?.["category"];
      const status = normalized["status"] ?? current?.["status"];
      const expiresAt = normalized["expiresAt"] ?? current?.["expiresAt"];
      if (category)
        parts.push(String(category));
      if (status)
        parts.push(String(status));
      if (expiresAt) {
        const date = new Date(String(expiresAt));
        parts.push(Number.isNaN(date.getTime()) ? String(expiresAt) : date.toLocaleDateString());
      }
      return parts.join(" \xB7 ");
    }
    if (snapshot.checkType === "comparendos" || snapshot.checkType === "driver_fines") {
      const count = Number(normalized["total"] ?? normalized["count"] ?? 0);
      const totalAmount = Number(normalized["totalAmount"] ?? 0);
      if (count === 0)
        return this._transloco.translate("smartFleet.assets.finesClearChip");
      const finesLabel = this._transloco.translate("smartFleet.assets.finesChip", { count });
      return totalAmount > 0 ? `${finesLabel} \xB7 ${totalAmount.toLocaleString()}` : finesLabel;
    }
    return "";
  }
  _load() {
    this.isLoading.set(true);
    this._fleetService.getAsset(this.assetId()).subscribe({
      next: (response) => {
        this.asset.set(response.data);
        this.isLoading.set(false);
        if (response.data?.type === "driver" && this.activeTab() === "pdfs") {
          this.activeTab.set("report");
        }
      },
      error: (err) => {
        this.isLoading.set(false);
        console.error("[SmartFleet] getAsset error", err);
      }
    });
    this._fleetService.getAssetTimeline(this.assetId(), { limit: 60 }).subscribe({
      next: (response) => {
        const payload = response.data;
        const snapshots = Array.isArray(payload) ? payload : payload?.snapshots ?? [];
        this.snapshots.set(snapshots);
      },
      error: (err) => console.error("[SmartFleet] getAssetTimeline error", err)
    });
    this._loadAlerts();
    this._loadRules();
  }
  _loadRules() {
    this._fleetService.getApplicableRules(this.assetId()).subscribe({
      next: (response) => this.rules.set(response.data?.rules ?? []),
      error: (err) => console.error("[SmartFleet] getApplicableRules error", err)
    });
  }
  ruleScopeLabel(rule) {
    const assetId = typeof rule.asset === "string" ? rule.asset : rule.asset?._id || null;
    if (assetId)
      return this._transloco.translate("smartFleet.rules.scopeAsset");
    if (rule.group)
      return rule.group;
    return this._transloco.translate("smartFleet.rules.scopeFleet");
  }
  snapshotErrorText(snapshot) {
    const error = snapshot.error;
    if (!error)
      return null;
    return typeof error === "string" ? error : error.message || null;
  }
  _loadAlerts() {
    this._fleetService.getAlerts({ asset: this.assetId(), status: "all", perPage: 50 }).subscribe({
      next: (response) => this.alerts.set(response.data ?? []),
      error: (err) => console.error("[SmartFleet] getAlerts error", err)
    });
  }
  _variantForExpiry(value) {
    const timestamp = new Date(String(value)).getTime();
    if (Number.isNaN(timestamp))
      return "neutral";
    const days = Math.floor((timestamp - Date.now()) / MS_PER_DAY);
    if (days < 0)
      return "critical";
    if (days <= 30)
      return "warning";
    return "ok";
  }
  _variantForField(key, value, checkType) {
    if (key === "expiresAt")
      return this._variantForExpiry(value);
    if (key === "status" || key === "driverStatus") {
      const upper = String(value).trim().toUpperCase();
      if (CRITICAL_STATUS_VALUES.has(upper))
        return "critical";
      if (OK_STATUS_VALUES.has(upper))
        return "ok";
    }
    if ((checkType === "comparendos" || checkType === "driver_fines") && (key === "total" || key === "count" || key === "totalAmount")) {
      return Number(value) > 0 ? "warning" : "ok";
    }
    return "neutral";
  }
  _formatFieldValue(key, value) {
    if (typeof value === "object")
      return JSON.stringify(value);
    if (key === "issuedAt" || key === "expiresAt") {
      const date = new Date(String(value));
      if (!Number.isNaN(date.getTime()))
        return date.toLocaleDateString();
    }
    if (key === "totalAmount" && typeof value === "number") {
      return value.toLocaleString();
    }
    return String(value);
  }
  _buildSection(snapshot) {
    const normalized = snapshot.normalized ?? {};
    const current = normalized["current"] && typeof normalized["current"] === "object" ? normalized["current"] : null;
    const fields = FIELD_MAP[snapshot.checkType] ?? [];
    const rows = [];
    for (const field of fields) {
      let matchedKey = field.keys[0];
      let value;
      for (const candidateKey of field.keys) {
        const candidate = normalized[candidateKey] ?? current?.[candidateKey];
        if (candidate !== null && candidate !== void 0 && candidate !== "") {
          matchedKey = candidateKey;
          value = candidate;
          break;
        }
      }
      if (value === void 0 && snapshot.checkType === "ownership") {
        const owners = Array.isArray(normalized["owners"]) ? normalized["owners"] : [];
        if (matchedKey === "ownerCount" && owners.length)
          value = owners.length;
        if (matchedKey === "primaryOwner" && owners[0]?.["fullName"])
          value = owners[0]["fullName"];
      }
      if (value === null || value === void 0 || value === "")
        continue;
      rows.push({
        labelKey: field.labelKey,
        value: this._formatFieldValue(matchedKey, value),
        variant: this._variantForField(matchedKey, value, snapshot.checkType)
      });
    }
    const listKey = ["comparendos", "owners", "claims", "items"].find((key) => Array.isArray(normalized[key]) && normalized[key].length > 0);
    return {
      checkType: snapshot.checkType,
      observedAt: snapshot.observedAt,
      isSuccessful: snapshot.isSuccessful !== false,
      error: this.snapshotErrorText(snapshot),
      rows,
      listTitle: listKey,
      list: listKey ? normalized[listKey] : void 0
    };
  }
  static {
    this.\u0275fac = function FleetAssetDetailComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _FleetAssetDetailComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FleetAssetDetailComponent, selectors: [["fleet-asset-detail"]], decls: 64, vars: 54, consts: [["unlinkedPlateChip", ""], [1, "fleet-shell", "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "border-b", "border-zinc-200/80", "bg-white", "dark:border-zinc-800", "dark:bg-zinc-950"], [1, "mx-auto", "flex", "w-full", "max-w-[1480px]", "flex-col", "px-5", "pt-4", "md:px-7", "md:pt-5"], ["aria-label", "Breadcrumb", 1, "mt-3", "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/smart-fleet", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], ["svgIcon", "heroicons_solid:chevron-right", 1, "icon-size-4", "mx-1.5", "text-zinc-400"], ["routerLink", "/smart-fleet/assets", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white", 3, "queryParams"], [1, "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-3.5", "flex", "flex-wrap", "items-start", "justify-between", "gap-4", "pb-4"], [1, "flex", "min-w-0", "items-start", "gap-3"], ["routerLink", "/smart-fleet/assets", 1, "mt-0.5", "inline-flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "text-zinc-600", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-800", "dark:bg-zinc-900", "dark:text-zinc-300", "dark:hover:bg-zinc-800", 3, "queryParams", "matTooltip"], [1, "!h-4", "!w-4", "!text-[16px]"], [1, "min-w-0"], [1, "flex", "flex-wrap", "items-center", "gap-2"], ["aria-hidden", "true", 1, "inline-flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-50", "text-zinc-800", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200"], [1, "!h-4.5", "!w-4.5", "!text-[18px]"], [1, "text-xl", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white", "md:text-2xl"], ["class", "rounded-lg bg-zinc-100 px-2 py-0.5 font-mono text-xs font-semibold text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200", 4, "ngIf"], ["class", "rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-xs font-semibold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200", 4, "ngIf"], [4, "ngIf"], ["class", "inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-zinc-50 px-2 py-0.5 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300", 4, "ngIf"], ["class", "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold", 3, "ngClass", 4, "ngIf"], [1, "mt-1.5", "flex", "flex-wrap", "items-center", "gap-2", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["class", "font-medium text-zinc-700 dark:text-zinc-200", 4, "ngIf"], ["class", "inline-flex items-center rounded-md bg-zinc-100 px-2 py-0.5 font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300", 4, "ngIf"], ["class", "mt-3 flex flex-wrap items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300", 4, "ngIf"], [1, "flex", "shrink-0", "flex-wrap", "items-center", "gap-2"], ["type", "button", 1, "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-zinc-700", "shadow-xs", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], ["type", "button", 1, "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-4", "py-1.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click", "disabled"], ["diameter", "14", 4, "ngIf"], ["class", "!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900", 4, "ngIf"], ["role", "tablist", 1, "fleet-detail-tablist", "-mx-1", "border-t", "border-zinc-100", "px-1", "dark:border-zinc-800/80", 3, "keydown"], ["type", "button", "role", "tab", "class", "fleet-detail-tab", 3, "id", "click", 4, "ngFor", "ngForOf"], [1, "flex", "flex-auto", "flex-col", "px-5", "pb-24", "pt-6", "md:px-7"], [1, "mx-auto", "flex", "w-full", "max-w-[1480px]", "flex-col", "gap-5"], ["class", "grid gap-4", 4, "ngIf"], [3, "closed", "saved", "groupCreated", "open", "editingAsset", "existingAssets", "groups", "countryOptions", "availableChecks"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-report", "class", "flex flex-col gap-5", 4, "ngIf"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-timeline", "class", "overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90", 4, "ngIf"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-alerts", "class", "overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90", 4, "ngIf"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-rules", "class", "rounded-2xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90", 4, "ngIf"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-pdfs", "class", "rounded-2xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90", 4, "ngIf"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-inspect", "class", "rounded-2xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90", 4, "ngIf"], [1, "rounded-lg", "bg-zinc-100", "px-2", "py-0.5", "font-mono", "text-xs", "font-semibold", "text-zinc-800", "dark:bg-zinc-800", "dark:text-zinc-200"], [1, "rounded-lg", "border", "border-zinc-200", "bg-zinc-50", "px-2", "py-0.5", "text-xs", "font-semibold", "text-zinc-800", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200"], ["class", "inline-flex items-center gap-1.5 rounded-lg border border-blue-200/80 bg-blue-50/70 px-2.5 py-0.5 font-mono text-xs font-semibold text-blue-800 transition-colors hover:bg-blue-100/80 dark:border-blue-800/60 dark:bg-blue-950/50 dark:text-blue-200 dark:hover:bg-blue-900/60", 3, "routerLink", 4, "ngIf", "ngIfElse"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-blue-200/80", "bg-blue-50/70", "px-2.5", "py-0.5", "font-mono", "text-xs", "font-semibold", "text-blue-800", "transition-colors", "hover:bg-blue-100/80", "dark:border-blue-800/60", "dark:bg-blue-950/50", "dark:text-blue-200", "dark:hover:bg-blue-900/60", 3, "routerLink"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], ["class", "font-sans font-medium opacity-80", 4, "ngIf"], [1, "!h-3", "!w-3", "!text-[12px]"], [1, "font-sans", "font-medium", "opacity-80"], [1, "inline-flex", "items-center", "gap-1", "rounded-lg", "border", "border-zinc-200", "bg-zinc-50", "px-2", "py-0.5", "font-mono", "text-xs", "font-semibold", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "text-zinc-400"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-zinc-50", "px-2", "py-0.5", "text-xs", "font-medium", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-300"], ["aria-hidden", "true"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "px-2.5", "py-0.5", "text-xs", "font-semibold", 3, "ngClass"], ["aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "font-medium", "text-zinc-700", "dark:text-zinc-200"], [1, "inline-flex", "items-center", "rounded-md", "bg-zinc-100", "px-2", "py-0.5", "font-medium", "text-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-300"], ["aria-hidden", "true", 1, "text-zinc-400"], [1, "font-medium", "text-zinc-500", "dark:text-zinc-400"], ["class", "inline-flex items-center gap-1 rounded-lg border border-blue-200/80 bg-blue-50/70 px-2 py-0.5 text-xs font-semibold text-blue-800 transition-colors hover:bg-blue-100/80 dark:border-blue-800/60 dark:bg-blue-950/50 dark:text-blue-200 dark:hover:bg-blue-900/60", 3, "routerLink", 4, "ngFor", "ngForOf"], [1, "inline-flex", "items-center", "gap-1", "rounded-lg", "border", "border-blue-200/80", "bg-blue-50/70", "px-2", "py-0.5", "text-xs", "font-semibold", "text-blue-800", "transition-colors", "hover:bg-blue-100/80", "dark:border-blue-800/60", "dark:bg-blue-950/50", "dark:text-blue-200", "dark:hover:bg-blue-900/60", 3, "routerLink"], [1, "mt-3", "flex", "flex-wrap", "items-center", "gap-2", "text-xs", "text-zinc-600", "dark:text-zinc-300"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-zinc-50", "px-2.5", "py-1", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "font-semibold", "tabular-nums", "text-zinc-900", "dark:text-white"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-blue-200/80", "bg-blue-50/70", "px-2.5", "py-1", "text-blue-900", "dark:border-blue-900/50", "dark:bg-blue-950/40", "dark:text-blue-200", 3, "matTooltip"], [1, "font-semibold", "tabular-nums"], [1, "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["diameter", "14"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"], ["type", "button", "role", "tab", 1, "fleet-detail-tab", 3, "click", "id"], [1, "grid", "gap-4"], [1, "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-5", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "fleet-skeleton", "h-5", "w-44"], [1, "mt-4", "space-y-3"], [1, "fleet-skeleton", "h-10", "w-full"], [1, "fleet-skeleton", "h-10", "w-3/4"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-report", 1, "flex", "flex-col", "gap-5"], ["class", "rounded-2xl border border-zinc-200/85 bg-white px-5 py-12 text-center text-sm text-zinc-500 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-400", 4, "ngIf"], ["class", "overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90", 4, "ngFor", "ngForOf"], [1, "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "px-5", "py-12", "text-center", "text-sm", "text-zinc-500", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90", "dark:text-zinc-400"], [1, "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "border-b", "border-zinc-200/80", "px-5", "py-3.5", "dark:border-zinc-800"], [1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "text-xs", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], ["class", "px-5 py-4 text-sm text-rose-600 dark:text-rose-400", 4, "ngIf"], ["class", "fleet-kv-table w-full", 4, "ngIf"], ["class", "border-t border-zinc-200/80 dark:border-zinc-800", 4, "ngIf"], [1, "px-5", "py-4", "text-sm", "text-rose-600", "dark:text-rose-400"], [1, "fleet-kv-table", "w-full"], [1, "divide-y", "divide-zinc-100", "dark:divide-zinc-800/80"], [4, "ngFor", "ngForOf"], [1, "w-2/5", "px-5", "py-2.5", "text-xs", "font-medium", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "px-5", "py-2.5", "text-sm", "font-semibold", 3, "ngClass"], [1, "border-t", "border-zinc-200/80", "dark:border-zinc-800"], ["tabindex", "0", "role", "region", 1, "fleet-table-region"], [1, "w-full", "text-left"], [1, "sr-only"], [1, "bg-zinc-50", "dark:bg-zinc-950/60"], [1, "text-left", "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], ["scope", "col", "class", "border-b border-zinc-200/80 px-5 py-2.5 dark:border-zinc-800", 3, "fleet-sticky-cell", 4, "ngFor", "ngForOf"], ["class", "text-sm", 4, "ngFor", "ngForOf"], ["scope", "col", 1, "border-b", "border-zinc-200/80", "px-5", "py-2.5", "dark:border-zinc-800"], [1, "text-sm"], ["scope", "row", "class", "fleet-sticky-cell border-b border-zinc-100 px-5 py-2 font-medium text-zinc-900 dark:border-zinc-800/80 dark:text-white", 4, "ngIf"], ["class", "border-b border-zinc-100 px-5 py-2 text-zinc-700 dark:border-zinc-800/80 dark:text-zinc-300", 4, "ngIf"], ["scope", "row", 1, "fleet-sticky-cell", "border-b", "border-zinc-100", "px-5", "py-2", "font-medium", "text-zinc-900", "dark:border-zinc-800/80", "dark:text-white"], [1, "border-b", "border-zinc-100", "px-5", "py-2", "text-zinc-700", "dark:border-zinc-800/80", "dark:text-zinc-300"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-timeline", 1, "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], ["class", "px-5 py-12 text-center text-sm text-zinc-500 dark:text-zinc-400", 4, "ngIf"], ["tabindex", "0", "role", "region", "class", "fleet-table-region", 4, "ngIf"], [1, "px-5", "py-12", "text-center", "text-sm", "text-zinc-500", "dark:text-zinc-400"], ["scope", "col", 1, "fleet-sticky-cell", "border-b", "border-zinc-200/80", "px-5", "py-3", "dark:border-zinc-800"], ["scope", "col", 1, "border-b", "border-zinc-200/80", "px-5", "py-3", "dark:border-zinc-800"], ["scope", "row", 1, "fleet-sticky-cell", "border-b", "border-zinc-100", "px-5", "py-2.5", "text-xs", "font-normal", "tabular-nums", "text-zinc-500", "dark:border-zinc-800/80", "dark:text-zinc-400"], [1, "border-b", "border-zinc-100", "px-5", "py-2.5", "text-zinc-700", "dark:border-zinc-800/80", "dark:text-zinc-300"], [1, "font-medium", "text-zinc-900", "dark:text-white"], ["class", "mt-0.5 block text-xs text-zinc-500 dark:text-zinc-400", 4, "ngIf"], [1, "border-b", "border-zinc-100", "px-5", "py-2.5", "dark:border-zinc-800/80"], [1, "rounded-full", "px-2", "py-0.5", "text-xs", "font-semibold", 3, "ngClass"], ["class", "ml-2 text-xs text-rose-600 dark:text-rose-400", 4, "ngIf"], [1, "border-b", "border-zinc-100", "px-5", "py-2.5", "tabular-nums", "text-zinc-600", "dark:border-zinc-800/80", "dark:text-zinc-300"], [1, "mt-0.5", "block", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "ml-2", "text-xs", "text-rose-600", "dark:text-rose-400"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-alerts", 1, "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], ["class", "flex flex-wrap items-start gap-3 px-5 py-4", 4, "ngFor", "ngForOf"], [1, "flex", "flex-wrap", "items-start", "gap-3", "px-5", "py-4"], [1, "rounded-full", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "uppercase", 3, "ngClass"], [1, "min-w-0", "flex-1"], [1, "mt-0.5", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-1", "text-xs", "tabular-nums", "text-zinc-400", "dark:text-zinc-500"], [1, "mt-2", "flex", "flex-wrap", "gap-1.5"], ["class", "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium", 3, "ngClass", "matTooltip", 4, "ngFor", "ngForOf"], ["class", "text-[11px] text-zinc-400", 4, "ngIf"], ["type", "button", "class", "shrink-0 rounded-xl border border-zinc-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800", 3, "click", 4, "ngIf"], ["class", "shrink-0 text-xs font-medium text-emerald-600 dark:text-emerald-400", 4, "ngIf"], [1, "inline-flex", "items-center", "gap-1", "rounded-md", "px-2", "py-0.5", "text-[11px]", "font-medium", 3, "ngClass", "matTooltip"], [1, "text-[11px]", "text-zinc-400"], ["type", "button", 1, "shrink-0", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "py-1.5", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], [1, "shrink-0", "text-xs", "font-medium", "text-emerald-600", "dark:text-emerald-400"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-rules", 1, "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "border-b", "border-zinc-200/80", "px-5", "py-4", "dark:border-zinc-800"], [1, "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-4", "py-1.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "routerLink", "queryParams"], ["class", "divide-y divide-zinc-100 dark:divide-zinc-800/80", 4, "ngIf"], [1, "font-semibold", "text-zinc-900", "underline", "underline-offset-4", "dark:text-white", 3, "routerLink", "queryParams"], ["class", "flex flex-wrap items-center gap-3 px-5 py-3 text-sm", 3, "opacity-50", 4, "ngFor", "ngForOf"], [1, "flex", "flex-wrap", "items-center", "gap-3", "px-5", "py-3", "text-sm"], [1, "rounded-md", "bg-blue-50", "px-2", "py-0.5", "text-xs", "font-medium", "text-blue-700", "dark:bg-blue-950/50", "dark:text-blue-300"], [1, "rounded-md", "bg-zinc-100", "px-2", "py-0.5", "text-xs", "font-medium", "uppercase", "text-zinc-600", "dark:bg-zinc-800", "dark:text-zinc-300"], ["class", "text-xs text-zinc-500 dark:text-zinc-400", 4, "ngIf"], ["class", "rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300", 4, "ngFor", "ngForOf"], [1, "ml-auto", "text-xs", "font-semibold", "text-zinc-700", "underline", "underline-offset-4", "hover:text-zinc-950", "dark:text-zinc-300", "dark:hover:text-white", 3, "routerLink", "queryParams"], [1, "rounded-md", "bg-zinc-100", "px-2", "py-0.5", "text-xs", "font-medium", "text-zinc-600", "dark:bg-zinc-800", "dark:text-zinc-300"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-pdfs", 1, "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "border-b", "border-zinc-200/80", "px-5", "py-4", "dark:border-zinc-800"], ["class", "px-5 py-10 text-center text-sm text-zinc-500 dark:text-zinc-400", 4, "ngIf"], [1, "px-5", "py-10", "text-center", "text-sm", "text-zinc-500", "dark:text-zinc-400"], ["class", "flex flex-wrap items-center gap-3 px-5 py-3", 4, "ngFor", "ngForOf"], [1, "flex", "flex-wrap", "items-center", "gap-3", "px-5", "py-3"], [1, "!h-5", "!w-5", "!text-[20px]", "text-zinc-700", "dark:text-zinc-300"], [1, "truncate", "text-sm", "font-medium", "text-zinc-900", "dark:text-white"], ["type", "button", 1, "inline-flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "text-zinc-600", "transition-colors", "hover:bg-zinc-100", "hover:text-zinc-900", "disabled:opacity-50", "dark:text-zinc-300", "dark:hover:bg-zinc-800", "dark:hover:text-white", 3, "click", "disabled", "matTooltip"], ["diameter", "16", 4, "ngIf"], ["class", "!h-4.5 !w-4.5 !text-[18px]", 4, "ngIf"], ["diameter", "16"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-inspect", 1, "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], ["type", "button", 1, "inline-flex", "min-h-[34px]", "items-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "py-1.5", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], [1, "max-h-[32rem]", "overflow-auto", "px-5", "py-4", "font-mono", "text-xs", "leading-relaxed", "text-zinc-700", "dark:text-zinc-300"]], template: function FleetAssetDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "header", 2)(2, "div", 3);
        \u0275\u0275element(3, "fleet-nav");
        \u0275\u0275elementStart(4, "nav", 4)(5, "a", 5);
        \u0275\u0275text(6);
        \u0275\u0275pipe(7, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275element(8, "mat-icon", 6);
        \u0275\u0275elementStart(9, "a", 7);
        \u0275\u0275text(10);
        \u0275\u0275pipe(11, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275element(12, "mat-icon", 6);
        \u0275\u0275elementStart(13, "span", 8);
        \u0275\u0275text(14);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(15, "div", 9)(16, "div", 10)(17, "a", 11);
        \u0275\u0275pipe(18, "transloco");
        \u0275\u0275pipe(19, "transloco");
        \u0275\u0275elementStart(20, "mat-icon", 12);
        \u0275\u0275text(21, "arrow_back");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(22, "div", 13)(23, "div", 14)(24, "span", 15)(25, "mat-icon", 16);
        \u0275\u0275text(26);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(27, "h1", 17);
        \u0275\u0275text(28);
        \u0275\u0275elementEnd();
        \u0275\u0275template(29, FleetAssetDetailComponent_span_29_Template, 2, 1, "span", 18)(30, FleetAssetDetailComponent_span_30_Template, 3, 4, "span", 19)(31, FleetAssetDetailComponent_ng_container_31_Template, 4, 2, "ng-container", 20)(32, FleetAssetDetailComponent_span_32_Template, 4, 2, "span", 21)(33, FleetAssetDetailComponent_span_33_Template, 5, 5, "span", 22);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(34, "div", 23);
        \u0275\u0275template(35, FleetAssetDetailComponent_span_35_Template, 2, 1, "span", 24)(36, FleetAssetDetailComponent_span_36_Template, 2, 1, "span", 25)(37, FleetAssetDetailComponent_ng_container_37_Template, 7, 4, "ng-container", 20);
        \u0275\u0275elementEnd();
        \u0275\u0275template(38, FleetAssetDetailComponent_div_38_Template, 17, 10, "div", 26);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(39, "div", 27)(40, "button", 28);
        \u0275\u0275listener("click", function FleetAssetDetailComponent_Template_button_click_40_listener() {
          return ctx.openEdit();
        });
        \u0275\u0275elementStart(41, "mat-icon", 12);
        \u0275\u0275text(42, "edit");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(43, "span");
        \u0275\u0275text(44);
        \u0275\u0275pipe(45, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(46, "button", 29);
        \u0275\u0275listener("click", function FleetAssetDetailComponent_Template_button_click_46_listener() {
          return ctx.checkNow();
        });
        \u0275\u0275template(47, FleetAssetDetailComponent_mat_spinner_47_Template, 1, 0, "mat-spinner", 30)(48, FleetAssetDetailComponent_mat_icon_48_Template, 2, 0, "mat-icon", 31);
        \u0275\u0275elementStart(49, "span");
        \u0275\u0275text(50);
        \u0275\u0275pipe(51, "transloco");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(52, "div", 32);
        \u0275\u0275listener("keydown", function FleetAssetDetailComponent_Template_div_keydown_52_listener($event) {
          return ctx.onTabKeydown($event);
        });
        \u0275\u0275template(53, FleetAssetDetailComponent_button_53_Template, 3, 6, "button", 33);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(54, "main", 34)(55, "div", 35);
        \u0275\u0275template(56, FleetAssetDetailComponent_div_56_Template, 7, 0, "div", 36);
        \u0275\u0275elementStart(57, "fleet-asset-drawer", 37);
        \u0275\u0275listener("closed", function FleetAssetDetailComponent_Template_fleet_asset_drawer_closed_57_listener() {
          return ctx.cancelEdit();
        })("saved", function FleetAssetDetailComponent_Template_fleet_asset_drawer_saved_57_listener($event) {
          return ctx.onDrawerSaved($event);
        })("groupCreated", function FleetAssetDetailComponent_Template_fleet_asset_drawer_groupCreated_57_listener($event) {
          return ctx.onGroupCreated($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(58, FleetAssetDetailComponent_div_58_Template, 3, 2, "div", 38)(59, FleetAssetDetailComponent_div_59_Template, 3, 2, "div", 39)(60, FleetAssetDetailComponent_div_60_Template, 4, 2, "div", 40)(61, FleetAssetDetailComponent_div_61_Template, 16, 11, "div", 41)(62, FleetAssetDetailComponent_div_62_Template, 10, 8, "div", 42)(63, FleetAssetDetailComponent_div_63_Template, 17, 10, "div", 43);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        let tmp_10_0;
        let tmp_15_0;
        let tmp_16_0;
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 40, "smartFleet.title"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("queryParams", ctx.isDriver() ? \u0275\u0275pureFunction0(52, _c0) : null);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 42, ctx.isDriver() ? "smartFleet.drivers.title" : "smartFleet.nav.assets"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.headerTitle());
        \u0275\u0275advance(3);
        \u0275\u0275property("queryParams", ctx.isDriver() ? \u0275\u0275pureFunction0(53, _c0) : null)("matTooltip", \u0275\u0275pipeBind1(18, 44, "smartFleet.back"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(19, 46, "smartFleet.back"));
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate1(" ", ctx.isDriver() ? "badge" : "directions_car", " ");
        \u0275\u0275advance();
        \u0275\u0275classProp("font-mono", !ctx.isDriver());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.headerTitle(), " ");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.isDriver() && ((tmp_10_0 = ctx.asset()) == null ? null : tmp_10_0.ownerDocumentNumber));
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.isDriver() && ctx.licenseCategory());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.isDriver() && ctx.assignedPlate());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.asset());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.asset());
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", !ctx.isDriver() && ((tmp_15_0 = ctx.asset()) == null ? null : tmp_15_0.nickname));
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", (tmp_16_0 = ctx.asset()) == null ? null : tmp_16_0.group);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.isDriver() && ctx.linkedDrivers().length);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.asset());
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(45, 48, "smartFleet.assets.edit"));
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.isChecking());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.isChecking());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.isChecking());
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(51, 50, "smartFleet.assets.checkNow"));
        \u0275\u0275advance(2);
        \u0275\u0275attribute("aria-label", ctx.headerTitle());
        \u0275\u0275advance();
        \u0275\u0275property("ngForOf", ctx.visibleTabs());
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.isLoading() && !ctx.asset());
        \u0275\u0275advance();
        \u0275\u0275property("open", ctx.showEditForm())("editingAsset", ctx.asset())("existingAssets", ctx.fleetDirectory())("groups", ctx.groupNames())("countryOptions", ctx.countryOptions())("availableChecks", ctx.availableChecks());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.activeTab() === "report");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.activeTab() === "timeline");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.activeTab() === "alerts");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.activeTab() === "rules");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.activeTab() === "pdfs" && !ctx.isDriver());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.activeTab() === "inspect");
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      NgForOf,
      NgIf,
      TranslocoModule,
      TranslocoPipe,
      RouterModule,
      RouterLink,
      MatButtonModule,
      MatIconModule,
      MatIcon,
      MatTooltipModule,
      MatTooltip,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSnackBarModule,
      FleetNavComponent,
      FleetAssetDrawerComponent
    ], styles: ['/* angular:styles/component:scss;d05617c67b6e0e61c8621b131461006fac9e7544f275b3f68f47ee1d55d95172;/private/tmp/verifik-sync-dev/frontend/src/app/modules/smart-fleet/assets/fleet-asset-detail.component.ts */\n.fleet-detail-tablist {\n  display: flex;\n  flex-wrap: nowrap;\n  align-items: center;\n  gap: 0.25rem;\n  overflow-x: auto;\n  overscroll-behavior-x: contain;\n  scrollbar-width: none;\n}\n.fleet-detail-tablist::-webkit-scrollbar {\n  display: none;\n}\n.fleet-detail-tab {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.375rem;\n  flex: 0 0 auto;\n  padding: 0.7rem 0.875rem;\n  font-size: 0.8125rem;\n  font-weight: 500;\n  white-space: nowrap;\n  color: rgb(113, 113, 122);\n  transition: color 150ms ease;\n  cursor: pointer;\n}\n.fleet-detail-tab::after {\n  content: "";\n  position: absolute;\n  inset-inline: 0.5rem;\n  inset-block-end: 0;\n  block-size: 2px;\n  border-radius: 9999px;\n  background-color: transparent;\n  transition: background-color 150ms ease;\n}\n.fleet-detail-tab:hover {\n  color: rgb(24, 24, 27);\n}\n.fleet-detail-tab[aria-selected=true] {\n  color: rgb(24, 24, 27);\n  font-weight: 600;\n}\n.fleet-detail-tab[aria-selected=true]::after {\n  background-color: #18181b;\n}\n.dark .fleet-detail-tab {\n  color: rgb(161, 161, 170);\n}\n.dark .fleet-detail-tab:hover {\n  color: rgb(250, 250, 250);\n}\n.dark .fleet-detail-tab[aria-selected=true] {\n  color: rgb(255, 255, 255);\n}\n.dark .fleet-detail-tab[aria-selected=true]::after {\n  background-color: #fafafa;\n}\n/*# sourceMappingURL=fleet-asset-detail.component.css.map */\n'], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FleetAssetDetailComponent, [{
    type: Component,
    args: [{ selector: "fleet-asset-detail", standalone: true, imports: [
      CommonModule,
      TranslocoModule,
      RouterModule,
      MatButtonModule,
      MatIconModule,
      MatTooltipModule,
      MatProgressSpinnerModule,
      MatSnackBarModule,
      FleetNavComponent,
      FleetAssetDrawerComponent
    ], encapsulation: ViewEncapsulation.None, template: `<div class="fleet-shell flex min-h-screen min-w-0 flex-auto flex-col bg-[#FAFAFA] dark:bg-zinc-950">
    <header class="border-b border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div class="mx-auto flex w-full max-w-[1480px] flex-col px-5 pt-4 md:px-7 md:pt-5">
            <fleet-nav />

            <!-- Breadcrumb -->
            <nav
                aria-label="Breadcrumb"
                class="mt-3 flex flex-wrap items-center text-xs font-medium leading-none text-zinc-500 dark:text-zinc-400"
            >
                <a
                    routerLink="/smart-fleet"
                    class="cursor-pointer text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white"
                >
                    {{ 'smartFleet.title' | transloco }}
                </a>
                <mat-icon class="icon-size-4 mx-1.5 text-zinc-400" svgIcon="heroicons_solid:chevron-right"></mat-icon>
                <a
                    routerLink="/smart-fleet/assets"
                    [queryParams]="isDriver() ? { type: 'driver' } : null"
                    class="cursor-pointer text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white"
                >
                    {{ (isDriver() ? 'smartFleet.drivers.title' : 'smartFleet.nav.assets') | transloco }}
                </a>
                <mat-icon class="icon-size-4 mx-1.5 text-zinc-400" svgIcon="heroicons_solid:chevron-right"></mat-icon>
                <span class="font-semibold text-zinc-900 dark:text-white">{{ headerTitle() }}</span>
            </nav>

            <!-- Identity Header + Actions -->
            <div class="mt-3.5 flex flex-wrap items-start justify-between gap-4 pb-4">
                <div class="flex min-w-0 items-start gap-3">
                    <a
                        routerLink="/smart-fleet/assets"
                        [queryParams]="isDriver() ? { type: 'driver' } : null"
                        [matTooltip]="'smartFleet.back' | transloco"
                        [attr.aria-label]="'smartFleet.back' | transloco"
                        class="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-zinc-200/90 bg-white text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px]">arrow_back</mat-icon>
                    </a>
                    <div class="min-w-0">
                        <div class="flex flex-wrap items-center gap-2">
                            <span
                                class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-zinc-200/90 bg-zinc-50 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                                aria-hidden="true"
                            >
                                <mat-icon class="!h-4.5 !w-4.5 !text-[18px]">
                                    {{ isDriver() ? 'badge' : 'directions_car' }}
                                </mat-icon>
                            </span>
                            <h1
                                class="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white md:text-2xl"
                                [class.font-mono]="!isDriver()"
                            >
                                {{ headerTitle() }}
                            </h1>
                            <span
                                *ngIf="isDriver() && asset()?.ownerDocumentNumber"
                                class="rounded-lg bg-zinc-100 px-2 py-0.5 font-mono text-xs font-semibold text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
                            >
                                {{ driverDocLabel() }}
                            </span>
                            <span
                                *ngIf="isDriver() && licenseCategory() as cat"
                                class="rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-xs font-semibold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                            >
                                {{ 'smartFleet.drivers.licenseCategory' | transloco }}: {{ cat }}
                            </span>

                            <!-- Driver -> Linked Vehicle Badge (Clickable when matched in fleet) -->
                            <ng-container *ngIf="isDriver() && assignedPlate() as plate">
                                <a
                                    *ngIf="linkedVehicle() as vehicle; else unlinkedPlateChip"
                                    [routerLink]="['/smart-fleet/assets', vehicle._id]"
                                    class="inline-flex items-center gap-1.5 rounded-lg border border-blue-200/80 bg-blue-50/70 px-2.5 py-0.5 font-mono text-xs font-semibold text-blue-800 transition-colors hover:bg-blue-100/80 dark:border-blue-800/60 dark:bg-blue-950/50 dark:text-blue-200 dark:hover:bg-blue-900/60"
                                >
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">directions_car</mat-icon>
                                    <span>{{ vehicle.plate }}</span>
                                    <span *ngIf="vehicle.nickname" class="font-sans font-medium opacity-80">
                                        \xB7 {{ vehicle.nickname }}
                                    </span>
                                    <mat-icon class="!h-3 !w-3 !text-[12px]">open_in_new</mat-icon>
                                </a>
                                <ng-template #unlinkedPlateChip>
                                    <span class="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-xs font-semibold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px] text-zinc-400">directions_car</mat-icon>
                                        {{ plate }}
                                    </span>
                                </ng-template>
                            </ng-container>

                            <span
                                *ngIf="asset()"
                                class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-zinc-50 px-2 py-0.5 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                            >
                                <span aria-hidden="true">{{ getCountryFlag(asset()?.country || 'co') }}</span>
                                {{ countryLabel(asset()?.country) }}
                            </span>
                            <span
                                *ngIf="asset()"
                                class="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold"
                                [ngClass]="dispatchBadgeClasses(dispatchStatus())"
                            >
                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" aria-hidden="true">
                                    {{ dispatchBadgeIcon(dispatchStatus()) }}
                                </mat-icon>
                                {{ dispatchBadgeKey(dispatchStatus()) | transloco }}
                            </span>
                        </div>

                        <!-- Secondary metadata + Vehicle -> Linked Drivers (bidirectional!) -->
                        <div class="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                            <span *ngIf="!isDriver() && asset()?.nickname" class="font-medium text-zinc-700 dark:text-zinc-200">
                                {{ asset()?.nickname }}
                            </span>
                            <span
                                *ngIf="asset()?.group"
                                class="inline-flex items-center rounded-md bg-zinc-100 px-2 py-0.5 font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                            >
                                {{ asset()?.group }}
                            </span>

                            <!-- Bidirectional Assigned Drivers on Vehicle Detail -->
                            <ng-container *ngIf="!isDriver() && linkedDrivers().length">
                                <span class="text-zinc-400" aria-hidden="true">\xB7</span>
                                <span class="font-medium text-zinc-500 dark:text-zinc-400">
                                    {{ 'smartFleet.detail.assignedDrivers' | transloco }}:
                                </span>
                                <a
                                    *ngFor="let driver of linkedDrivers()"
                                    [routerLink]="['/smart-fleet/assets', driver._id]"
                                    class="inline-flex items-center gap-1 rounded-lg border border-blue-200/80 bg-blue-50/70 px-2 py-0.5 text-xs font-semibold text-blue-800 transition-colors hover:bg-blue-100/80 dark:border-blue-800/60 dark:bg-blue-950/50 dark:text-blue-200 dark:hover:bg-blue-900/60"
                                >
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">badge</mat-icon>
                                    <span>{{ driver.nickname || driver.ownerDocumentNumber }}</span>
                                    <mat-icon class="!h-3 !w-3 !text-[12px]">open_in_new</mat-icon>
                                </a>
                            </ng-container>
                        </div>

                        <!-- Timestamps Strip -->
                        <div class="mt-3 flex flex-wrap items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300" *ngIf="asset()">
                            <span class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-zinc-50 px-2.5 py-1 dark:border-zinc-800 dark:bg-zinc-900">
                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px] text-zinc-400">history</mat-icon>
                                {{ 'smartFleet.assets.lastChecked' | transloco }}:
                                <strong class="font-semibold tabular-nums text-zinc-900 dark:text-white">
                                    {{ formatDate(asset()?.lastCheckedAt) }}
                                </strong>
                            </span>
                            <span
                                class="inline-flex items-center gap-1.5 rounded-lg border border-blue-200/80 bg-blue-50/70 px-2.5 py-1 text-blue-900 dark:border-blue-900/50 dark:bg-blue-950/40 dark:text-blue-200"
                                [matTooltip]="scheduleHint()"
                            >
                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">schedule</mat-icon>
                                {{ 'smartFleet.assets.nextCheck' | transloco }}:
                                <strong class="font-semibold tabular-nums">
                                    {{ formatDate(asset()?.nextCheckAt) }}
                                </strong>
                            </span>
                            <span class="text-xs text-zinc-500 dark:text-zinc-400">{{ scheduleHint() }}</span>
                        </div>
                    </div>
                </div>

                <!-- Right Command Buttons -->
                <div class="flex shrink-0 flex-wrap items-center gap-2">
                    <button
                        type="button"
                        (click)="openEdit()"
                        class="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px]">edit</mat-icon>
                        <span>{{ 'smartFleet.assets.edit' | transloco }}</span>
                    </button>
                    <button
                        type="button"
                        [disabled]="isChecking()"
                        (click)="checkNow()"
                        class="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                    >
                        <mat-spinner *ngIf="isChecking()" diameter="14"></mat-spinner>
                        <mat-icon
                            *ngIf="!isChecking()"
                            class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900"
                        >
                            refresh
                        </mat-icon>
                        <span>{{ 'smartFleet.assets.checkNow' | transloco }}</span>
                    </button>
                </div>
            </div>

            <!-- Monochrome 2px Underline Detail Tabs -->
            <div
                role="tablist"
                class="fleet-detail-tablist -mx-1 border-t border-zinc-100 px-1 dark:border-zinc-800/80"
                [attr.aria-label]="headerTitle()"
                (keydown)="onTabKeydown($event)"
            >
                <button
                    *ngFor="let tab of visibleTabs()"
                    type="button"
                    role="tab"
                    class="fleet-detail-tab"
                    [id]="'fleet-detail-tab-' + tab"
                    [attr.aria-selected]="activeTab() === tab"
                    [attr.tabindex]="activeTab() === tab ? 0 : -1"
                    (click)="setActiveTab(tab)"
                >
                    {{ 'smartFleet.detail.tab.' + tab | transloco }}
                </button>
            </div>
        </div>
    </header>

    <main class="flex flex-auto flex-col px-5 pb-24 pt-6 md:px-7">
        <div class="mx-auto flex w-full max-w-[1480px] flex-col gap-5">
            <!-- Loading Skeleton -->
            <div class="grid gap-4" *ngIf="isLoading() && !asset()">
                <div class="rounded-2xl border border-zinc-200/85 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/90">
                    <div class="fleet-skeleton h-5 w-44"></div>
                    <div class="mt-4 space-y-3">
                        <div class="fleet-skeleton h-10 w-full"></div>
                        <div class="fleet-skeleton h-10 w-full"></div>
                        <div class="fleet-skeleton h-10 w-3/4"></div>
                    </div>
                </div>
            </div>

            <!-- Shared Slide-Over Drawer (replaces duplicated Edit modal) -->
            <fleet-asset-drawer
                [open]="showEditForm()"
                [editingAsset]="asset()"
                [existingAssets]="fleetDirectory()"
                [groups]="groupNames()"
                [countryOptions]="countryOptions()"
                [availableChecks]="availableChecks()"
                (closed)="cancelEdit()"
                (saved)="onDrawerSaved($event)"
                (groupCreated)="onGroupCreated($event)"
            />

            <!-- Asset report: newest snapshot per check -->
            <div
                *ngIf="activeTab() === 'report'"
                role="tabpanel"
                aria-labelledby="fleet-detail-tab-report"
                class="flex flex-col gap-5"
            >
                <p
                    class="rounded-2xl border border-zinc-200/85 bg-white px-5 py-12 text-center text-sm text-zinc-500 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-400"
                    *ngIf="!report().length"
                >
                    {{ 'smartFleet.detail.noSnapshots' | transloco }}
                </p>

                <div
                    *ngFor="let section of report()"
                    class="overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                >
                    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200/80 px-5 py-3.5 dark:border-zinc-800">
                        <h2 class="text-sm font-semibold text-zinc-900 dark:text-white">
                            {{ 'smartFleet.checkType.' + section.checkType | transloco }}
                        </h2>
                        <span class="text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                            {{ formatDate(section.observedAt) }}
                        </span>
                    </div>

                    <div
                        class="px-5 py-4 text-sm text-rose-600 dark:text-rose-400"
                        *ngIf="!section.isSuccessful"
                    >
                        {{ 'smartFleet.detail.checkFailed' | transloco }}: {{ section.error }}
                    </div>

                    <table class="fleet-kv-table w-full" *ngIf="section.rows.length">
                        <tbody class="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                            <tr *ngFor="let row of section.rows">
                                <td class="w-2/5 px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                    {{ row.labelKey | transloco }}
                                </td>
                                <td class="px-5 py-2.5 text-sm font-semibold" [ngClass]="rowClasses(row.variant)">
                                    {{ row.value }}
                                </td>
                            </tr>
                        </tbody>
                    </table>

                    <div class="border-t border-zinc-200/80 dark:border-zinc-800" *ngIf="section.list?.length">
                        <div
                            tabindex="0"
                            role="region"
                            [attr.aria-label]="'smartFleet.checkType.' + section.checkType | transloco"
                            class="fleet-table-region"
                        >
                            <table class="w-full text-left">
                                <caption class="sr-only">
                                    {{ 'smartFleet.checkType.' + section.checkType | transloco }}
                                </caption>
                                <thead class="bg-zinc-50 dark:bg-zinc-950/60">
                                    <tr class="text-left text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                        <th
                                            scope="col"
                                            class="border-b border-zinc-200/80 px-5 py-2.5 dark:border-zinc-800"
                                            [class.fleet-sticky-cell]="first"
                                            *ngFor="let column of listColumns(section.list); let first = first"
                                        >
                                            {{ column }}
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr *ngFor="let row of section.list" class="text-sm">
                                        <ng-container *ngFor="let column of listColumns(section.list); let first = first">
                                            <th
                                                *ngIf="first"
                                                scope="row"
                                                class="fleet-sticky-cell border-b border-zinc-100 px-5 py-2 font-medium text-zinc-900 dark:border-zinc-800/80 dark:text-white"
                                            >
                                                {{ cell(row, column) }}
                                            </th>
                                            <td
                                                *ngIf="!first"
                                                class="border-b border-zinc-100 px-5 py-2 text-zinc-700 dark:border-zinc-800/80 dark:text-zinc-300"
                                            >
                                                {{ cell(row, column) }}
                                            </td>
                                        </ng-container>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Snapshot timeline -->
            <div
                *ngIf="activeTab() === 'timeline'"
                role="tabpanel"
                aria-labelledby="fleet-detail-tab-timeline"
                class="overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
            >
                <p
                    class="px-5 py-12 text-center text-sm text-zinc-500 dark:text-zinc-400"
                    *ngIf="!snapshots().length"
                >
                    {{ 'smartFleet.detail.noSnapshots' | transloco }}
                </p>
                <div
                    tabindex="0"
                    role="region"
                    [attr.aria-label]="'smartFleet.detail.tab.timeline' | transloco"
                    class="fleet-table-region"
                    *ngIf="snapshots().length"
                >
                    <table class="w-full text-left">
                        <caption class="sr-only">{{ 'smartFleet.detail.tab.timeline' | transloco }}</caption>
                        <thead class="bg-zinc-50 dark:bg-zinc-950/60">
                            <tr class="text-left text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                <th scope="col" class="fleet-sticky-cell border-b border-zinc-200/80 px-5 py-3 dark:border-zinc-800">
                                    {{ 'smartFleet.detail.observedAt' | transloco }}
                                </th>
                                <th scope="col" class="border-b border-zinc-200/80 px-5 py-3 dark:border-zinc-800">
                                    {{ 'smartFleet.detail.check' | transloco }}
                                </th>
                                <th scope="col" class="border-b border-zinc-200/80 px-5 py-3 dark:border-zinc-800">
                                    {{ 'smartFleet.detail.result' | transloco }}
                                </th>
                                <th scope="col" class="border-b border-zinc-200/80 px-5 py-3 dark:border-zinc-800">
                                    {{ 'smartFleet.detail.credits' | transloco }}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr *ngFor="let snapshot of snapshots()" class="text-sm">
                                <th scope="row" class="fleet-sticky-cell border-b border-zinc-100 px-5 py-2.5 text-xs font-normal tabular-nums text-zinc-500 dark:border-zinc-800/80 dark:text-zinc-400">
                                    {{ formatDate(snapshot.observedAt) }}
                                </th>
                                <td class="border-b border-zinc-100 px-5 py-2.5 text-zinc-700 dark:border-zinc-800/80 dark:text-zinc-300">
                                    <span class="font-medium text-zinc-900 dark:text-white">
                                        {{ 'smartFleet.checkType.' + snapshot.checkType | transloco }}
                                    </span>
                                    <span *ngIf="snapshotSummary(snapshot) as summary" class="mt-0.5 block text-xs text-zinc-500 dark:text-zinc-400">
                                        {{ summary }}
                                    </span>
                                </td>
                                <td class="border-b border-zinc-100 px-5 py-2.5 dark:border-zinc-800/80">
                                    <span
                                        class="rounded-full px-2 py-0.5 text-xs font-semibold"
                                        [ngClass]="
                                            snapshot.isSuccessful !== false
                                                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                                                : 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300'
                                        "
                                    >
                                        {{
                                            (snapshot.isSuccessful !== false
                                                ? 'smartFleet.detail.ok'
                                                : 'smartFleet.detail.failed'
                                            ) | transloco
                                        }}
                                    </span>
                                    <span
                                        class="ml-2 text-xs text-rose-600 dark:text-rose-400"
                                        *ngIf="snapshot.isSuccessful === false"
                                    >
                                        {{ snapshotErrorText(snapshot) }}
                                    </span>
                                </td>
                                <td class="border-b border-zinc-100 px-5 py-2.5 tabular-nums text-zinc-600 dark:border-zinc-800/80 dark:text-zinc-300">
                                    {{ snapshot.creditsSpent ?? 0 }}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Alerts -->
            <div
                *ngIf="activeTab() === 'alerts'"
                role="tabpanel"
                aria-labelledby="fleet-detail-tab-alerts"
                class="overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
            >
                <p
                    class="px-5 py-12 text-center text-sm text-zinc-500 dark:text-zinc-400"
                    *ngIf="!alerts().length"
                >
                    {{ 'smartFleet.alerts.empty' | transloco }}
                </p>
                <div class="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                    <div *ngFor="let alert of alerts()" class="flex flex-wrap items-start gap-3 px-5 py-4">
                        <span
                            class="rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase"
                            [ngClass]="severityClasses(alert.severity)"
                        >
                            {{ 'smartFleet.severity.' + alert.severity | transloco }}
                        </span>
                        <div class="min-w-0 flex-1">
                            <p class="text-sm font-semibold text-zinc-900 dark:text-white">
                                {{ alertTitle(alert) }}
                            </p>
                            <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                {{ alert.message }}
                            </p>
                            <p class="mt-1 text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
                                {{ formatDate(alert.detectedAt) }}
                            </p>
                            <div class="mt-2 flex flex-wrap gap-1.5">
                                <span
                                    *ngFor="let delivery of alert.deliveries || []"
                                    class="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium"
                                    [ngClass]="deliveryClasses(delivery)"
                                    [matTooltip]="delivery.error || delivery.target || ''"
                                >
                                    {{ 'smartFleet.channel.' + delivery.channel | transloco }}:
                                    {{ 'smartFleet.alerts.delivery.' + delivery.status | transloco }}
                                </span>
                                <span *ngIf="!alert.deliveries?.length" class="text-[11px] text-zinc-400">
                                    {{ deliverySummary(alert) }}
                                </span>
                            </div>
                        </div>
                        <button
                            type="button"
                            *ngIf="!alert.acknowledgedAt"
                            (click)="acknowledge(alert)"
                            class="shrink-0 rounded-xl border border-zinc-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                        >
                            {{ 'smartFleet.alerts.acknowledge' | transloco }}
                        </button>
                        <span
                            class="shrink-0 text-xs font-medium text-emerald-600 dark:text-emerald-400"
                            *ngIf="alert.acknowledgedAt"
                        >
                            {{ 'smartFleet.alerts.acknowledged' | transloco }}
                        </span>
                    </div>
                </div>
            </div>

            <!-- Rules scoped to this asset -->
            <div
                *ngIf="activeTab() === 'rules'"
                role="tabpanel"
                aria-labelledby="fleet-detail-tab-rules"
                class="rounded-2xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
            >
                <div class="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200/80 px-5 py-4 dark:border-zinc-800">
                    <div>
                        <h2 class="text-sm font-semibold text-zinc-900 dark:text-white">
                            {{ 'smartFleet.detail.rulesTitle' | transloco }}
                        </h2>
                        <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                            {{ scheduleHint() }}
                        </p>
                    </div>
                    <a
                        [routerLink]="createRuleLink()"
                        [queryParams]="createRuleQuery()"
                        class="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">add</mat-icon>
                        <span>{{ 'smartFleet.rules.addRule' | transloco }}</span>
                    </a>
                </div>
                <p
                    class="px-5 py-12 text-center text-sm text-zinc-500 dark:text-zinc-400"
                    *ngIf="!rules().length"
                >
                    {{ 'smartFleet.rules.emptyForAsset' | transloco }}
                    <a
                        [routerLink]="createRuleLink()"
                        [queryParams]="createRuleQuery()"
                        class="font-semibold text-zinc-900 underline underline-offset-4 dark:text-white"
                    >
                        {{ 'smartFleet.rules.createOne' | transloco }}
                    </a>
                </p>
                <div class="divide-y divide-zinc-100 dark:divide-zinc-800/80" *ngIf="rules().length">
                    <div
                        *ngFor="let rule of rules()"
                        class="flex flex-wrap items-center gap-3 px-5 py-3 text-sm"
                        [class.opacity-50]="rule.isActive === false"
                    >
                        <span class="font-semibold text-zinc-900 dark:text-white">
                            {{ rule.name || ('smartFleet.checkType.' + rule.checkType | transloco) }}
                        </span>
                        <span class="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-950/50 dark:text-blue-300">
                            {{ ruleScopeLabel(rule) }}
                        </span>
                        <span class="rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-medium uppercase text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                            {{ 'smartFleet.frequency.' + rule.frequency | transloco }}
                        </span>
                        <span class="text-xs text-zinc-500 dark:text-zinc-400" *ngIf="rule.thresholdDays">
                            {{ 'smartFleet.rules.thresholdSummary' | transloco: { days: rule.thresholdDays } }}
                        </span>
                        <span
                            *ngFor="let channel of rule.channels || []"
                            class="rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                        >
                            {{ 'smartFleet.channel.' + channel | transloco }}
                        </span>
                        <a
                            class="ml-auto text-xs font-semibold text-zinc-700 underline underline-offset-4 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                            [routerLink]="createRuleLink()"
                            [queryParams]="editRuleQuery(rule)"
                        >
                            {{ 'smartFleet.rules.edit' | transloco }}
                        </a>
                    </div>
                </div>
            </div>

            <!-- Generated PDFs (vehicles only) -->
            <div
                *ngIf="activeTab() === 'pdfs' && !isDriver()"
                role="tabpanel"
                aria-labelledby="fleet-detail-tab-pdfs"
                class="rounded-2xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
            >
                <div class="border-b border-zinc-200/80 px-5 py-4 dark:border-zinc-800">
                    <h2 class="text-sm font-semibold text-zinc-900 dark:text-white">
                        {{ 'smartFleet.detail.pdfsTitle' | transloco }}
                    </h2>
                    <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                        {{ 'smartFleet.detail.pdfsSubtitle' | transloco }}
                    </p>
                </div>
                <p
                    *ngIf="!savedReports().length"
                    class="px-5 py-10 text-center text-sm text-zinc-500 dark:text-zinc-400"
                >
                    {{ 'smartFleet.detail.pdfsEmpty' | transloco }}
                </p>
                <div class="divide-y divide-zinc-100 dark:divide-zinc-800/80" *ngIf="savedReports().length">
                    <div *ngFor="let report of savedReports()" class="flex flex-wrap items-center gap-3 px-5 py-3">
                        <mat-icon class="!h-5 !w-5 !text-[20px] text-zinc-700 dark:text-zinc-300">picture_as_pdf</mat-icon>
                        <div class="min-w-0 flex-1">
                            <p class="truncate text-sm font-medium text-zinc-900 dark:text-white">
                                {{ report.templateName || ('smartFleet.detail.pdfsNoTemplate' | transloco) }}
                            </p>
                            <p class="text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                                {{ formatDate(report.createdAt) }}
                            </p>
                        </div>
                        <button
                            type="button"
                            class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 disabled:opacity-50 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
                            [disabled]="downloadingReport() !== null"
                            [matTooltip]="'smartFleet.assets.reportDownload' | transloco"
                            [attr.aria-label]="'smartFleet.assets.reportDownload' | transloco"
                            (click)="downloadSavedReport(report)"
                        >
                            <mat-spinner *ngIf="downloadingReport() === reportKey(report)" diameter="16"></mat-spinner>
                            <mat-icon *ngIf="downloadingReport() !== reportKey(report)" class="!h-4.5 !w-4.5 !text-[18px]">
                                download
                            </mat-icon>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Developer inspect -->
            <div
                *ngIf="activeTab() === 'inspect'"
                role="tabpanel"
                aria-labelledby="fleet-detail-tab-inspect"
                class="rounded-2xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
            >
                <div class="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200/80 px-5 py-4 dark:border-zinc-800">
                    <div>
                        <h2 class="text-sm font-semibold text-zinc-900 dark:text-white">
                            {{ 'smartFleet.detail.inspectTitle' | transloco }}
                        </h2>
                        <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                            {{ 'smartFleet.detail.inspectSubtitle' | transloco }}
                        </p>
                    </div>
                    <button
                        type="button"
                        (click)="copyInspect()"
                        class="inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px]">content_copy</mat-icon>
                        <span>{{ 'smartFleet.detail.copyInspect' | transloco }}</span>
                    </button>
                </div>
                <pre class="max-h-[32rem] overflow-auto px-5 py-4 font-mono text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">{{ inspectJson() }}</pre>
            </div>
        </div>
    </main>
</div>
`, styles: ['/* angular:styles/component:scss;d05617c67b6e0e61c8621b131461006fac9e7544f275b3f68f47ee1d55d95172;/private/tmp/verifik-sync-dev/frontend/src/app/modules/smart-fleet/assets/fleet-asset-detail.component.ts */\n.fleet-detail-tablist {\n  display: flex;\n  flex-wrap: nowrap;\n  align-items: center;\n  gap: 0.25rem;\n  overflow-x: auto;\n  overscroll-behavior-x: contain;\n  scrollbar-width: none;\n}\n.fleet-detail-tablist::-webkit-scrollbar {\n  display: none;\n}\n.fleet-detail-tab {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.375rem;\n  flex: 0 0 auto;\n  padding: 0.7rem 0.875rem;\n  font-size: 0.8125rem;\n  font-weight: 500;\n  white-space: nowrap;\n  color: rgb(113, 113, 122);\n  transition: color 150ms ease;\n  cursor: pointer;\n}\n.fleet-detail-tab::after {\n  content: "";\n  position: absolute;\n  inset-inline: 0.5rem;\n  inset-block-end: 0;\n  block-size: 2px;\n  border-radius: 9999px;\n  background-color: transparent;\n  transition: background-color 150ms ease;\n}\n.fleet-detail-tab:hover {\n  color: rgb(24, 24, 27);\n}\n.fleet-detail-tab[aria-selected=true] {\n  color: rgb(24, 24, 27);\n  font-weight: 600;\n}\n.fleet-detail-tab[aria-selected=true]::after {\n  background-color: #18181b;\n}\n.dark .fleet-detail-tab {\n  color: rgb(161, 161, 170);\n}\n.dark .fleet-detail-tab:hover {\n  color: rgb(250, 250, 250);\n}\n.dark .fleet-detail-tab[aria-selected=true] {\n  color: rgb(255, 255, 255);\n}\n.dark .fleet-detail-tab[aria-selected=true]::after {\n  background-color: #fafafa;\n}\n/*# sourceMappingURL=fleet-asset-detail.component.css.map */\n'] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FleetAssetDetailComponent, { className: "FleetAssetDetailComponent", filePath: "src/app/modules/smart-fleet/assets/fleet-asset-detail.component.ts", lineNumber: 223 });
})();
export {
  FleetAssetDetailComponent
};
//# sourceMappingURL=chunk-VNT5CMTF.js.map
