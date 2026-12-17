import {
  FleetVehicleIconComponent
} from "./chunk-L2XNVUTZ.js";
import {
  FleetChannelIconComponent,
  fleetChannelTone
} from "./chunk-5TWHUFJ4.js";
import {
  FleetDialogBackdropTracker,
  syncModalDialog
} from "./chunk-Y7B2H23W.js";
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
  FLEET_GROUP_COLOR_DEFAULT,
  FLEET_GROUP_ICON_DEFAULT,
  SmartFleetService,
  fleetAssetSupportsCheck,
  normalizeFleetGroup,
  parseFleetPhones
} from "./chunk-NAEJSNLZ.js";
import {
  FuseConfirmationService
} from "./chunk-VR5FNOLN.js";
import "./chunk-DCUT7NRX.js";
import "./chunk-7PU5MXA7.js";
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
  DefaultValueAccessor,
  FormsModule,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-HJZ4SAGZ.js";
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
import "./chunk-PGNMFAPX.js";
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
  DatePipe,
  DecimalPipe,
  DestroyRef,
  Input,
  NgClass,
  NgForOf,
  NgIf,
  ViewChild,
  ViewEncapsulation,
  catchError,
  computed,
  effect,
  firstValueFrom,
  forkJoin,
  inject,
  map,
  of,
  setClassMetadata,
  signal,
  switchMap,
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
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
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
  ɵɵviewQuery
} from "./chunk-H6CGBOPK.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-fleet/watch-rules/fleet-asset-rules-board.component.ts
var _c0 = () => ({ scope: "fleet" });
var _c1 = (a0) => ({ plate: a0 });
var _c2 = (a0) => ({ group: a0 });
var _c3 = (a0) => ({ asset: a0 });
var _c4 = (a0) => ({ name: a0 });
var _c5 = (a0) => ({ count: a0 });
var _c6 = (a0, a1, a2) => ({ "border-emerald-200/80 bg-emerald-50/70 text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-200": a0, "border-blue-200/80 bg-blue-50/70 text-blue-900 dark:border-blue-900/50 dark:bg-blue-950/40 dark:text-blue-200": a1, "border-rose-200/80 bg-rose-50/70 text-rose-900 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-200": a2 });
function FleetAssetRulesBoardComponent_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, "smartFleet.rules.boardTitle", \u0275\u0275pureFunction1(4, _c1, ctx_r0.plateLabel())));
  }
}
function FleetAssetRulesBoardComponent_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, "smartFleet.rules.boardGroupTitle", \u0275\u0275pureFunction1(4, _c2, ctx_r0.groupName)));
  }
}
function FleetAssetRulesBoardComponent_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartFleet.rules.boardFleetTitle"));
  }
}
function FleetAssetRulesBoardComponent_ng_container_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartFleet.rules.boardLibraryTitle"));
  }
}
function FleetAssetRulesBoardComponent_ng_container_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartFleet.rules.boardSubtitle"));
  }
}
function FleetAssetRulesBoardComponent_ng_container_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartFleet.rules.boardGroupSubtitle"));
  }
}
function FleetAssetRulesBoardComponent_ng_container_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartFleet.rules.boardFleetSubtitle"));
  }
}
function FleetAssetRulesBoardComponent_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartFleet.rules.boardLibrarySubtitle"));
  }
}
function FleetAssetRulesBoardComponent_a_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 8);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(5, _c3, ctx_r0.assetId))("ngClass", ctx_r0.mode() === "asset" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "border border-zinc-200/90 bg-white text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, "smartFleet.rules.scopeAsset"), " ");
  }
}
function FleetAssetRulesBoardComponent_a_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 8);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const name_r2 = ctx.ngIf;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(6, _c2, name_r2))("ngClass", ctx_r0.mode() === "group" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "border border-zinc-200/90 bg-white text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 3, "smartFleet.rules.scopeGroupNamed", \u0275\u0275pureFunction1(8, _c4, name_r2)), " ");
  }
}
function FleetAssetRulesBoardComponent_mat_spinner_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 15);
  }
}
function FleetAssetRulesBoardComponent_div_24_p_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 20);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.rules.coversEmpty"), " ");
  }
}
function FleetAssetRulesBoardComponent_div_24_div_5_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 23)(1, "mat-icon", 24);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const vehicle_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("font-mono", vehicle_r3.type !== "driver");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", vehicle_r3.type === "driver" ? "badge" : "directions_car", " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.assetShortLabel(vehicle_r3), " ");
  }
}
function FleetAssetRulesBoardComponent_div_24_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275template(1, FleetAssetRulesBoardComponent_div_24_div_5_span_1_Template, 4, 4, "span", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.covered());
  }
}
function FleetAssetRulesBoardComponent_div_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "p", 17);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, FleetAssetRulesBoardComponent_div_24_p_4_Template, 3, 3, "p", 18)(5, FleetAssetRulesBoardComponent_div_24_div_5_Template, 2, 1, "div", 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 3, "smartFleet.rules.coversTitle", \u0275\u0275pureFunction1(6, _c5, ctx_r0.covered().length)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r0.covered().length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.covered().length);
  }
}
function FleetAssetRulesBoardComponent_div_25_li_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 29)(1, "span", 30);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 31);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 32);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const rule_r4 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 4, "smartFleet.checkType." + rule_r4.checkType));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.checkAssetTypeForType(rule_r4.checkType) === "driver" ? "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300" : "bg-zinc-200/70 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 6, ctx_r0.assetTypeLabelKey(ctx_r0.checkAssetTypeForType(rule_r4.checkType))), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" \xB7 ", \u0275\u0275pipeBind1(9, 8, "smartFleet.frequency." + (rule_r4.frequency || "weekly")), " ");
  }
}
function FleetAssetRulesBoardComponent_div_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "p", 17);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 26);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "ul", 27);
    \u0275\u0275template(8, FleetAssetRulesBoardComponent_div_25_li_8_Template, 10, 10, "li", 28);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 3, "smartFleet.rules.inheritedTitle", \u0275\u0275pureFunction1(8, _c2, (tmp_1_0 = ctx_r0.asset()) == null ? null : tmp_1_0.group)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 6, "smartFleet.rules.inheritedHint"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r0.inherited());
  }
}
function FleetAssetRulesBoardComponent_div_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275element(1, "div", 34)(2, "div", 35);
    \u0275\u0275elementEnd();
  }
}
function FleetAssetRulesBoardComponent_div_27_p_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 48);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.rules.allAdded"), " ");
  }
}
function FleetAssetRulesBoardComponent_div_27_button_10_span_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 56);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const check_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.blockedReason(check_r6));
  }
}
function FleetAssetRulesBoardComponent_div_27_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 49);
    \u0275\u0275listener("click", function FleetAssetRulesBoardComponent_div_27_button_10_Template_button_click_0_listener() {
      const check_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.addCheck(check_r6));
    });
    \u0275\u0275elementStart(1, "span", 2)(2, "span", 50)(3, "span", 38);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 51)(7, "mat-icon", 52);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "span", 53);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, FleetAssetRulesBoardComponent_div_27_button_10_span_14_Template, 2, 1, "span", 54);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 55);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const check_r6 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", !ctx_r0.isReady(check_r6));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 9, "smartFleet.checkType." + check_r6.checkType));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.checkAssetType(check_r6) === "driver" ? "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300" : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.checkAssetType(check_r6) === "driver" ? "badge" : "directions_car", " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 11, ctx_r0.assetTypeLabelKey(ctx_r0.checkAssetType(check_r6))), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 13, "smartFleet.rules.kind_" + check_r6.kind), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r0.isReady(check_r6));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.isReady(check_r6) ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "bg-zinc-200 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 15, "smartFleet.rules.addCheck"));
  }
}
function FleetAssetRulesBoardComponent_div_27_label_18_option_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 62);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const vehicle_r8 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", vehicle_r8._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.assetLabel(vehicle_r8), " ");
  }
}
function FleetAssetRulesBoardComponent_div_27_label_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 57)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 58)(5, "select", 59);
    \u0275\u0275listener("ngModelChange", function FleetAssetRulesBoardComponent_div_27_label_18_Template_select_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.testAssetId.set($event));
    });
    \u0275\u0275template(6, FleetAssetRulesBoardComponent_div_27_label_18_option_6_Template, 2, 2, "option", 60);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-icon", 61);
    \u0275\u0275text(8, " expand_more ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "smartFleet.rules.testOn"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ctx_r0.testAssetId());
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.testPool());
  }
}
function FleetAssetRulesBoardComponent_div_27_p_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 63);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.rules.testNeedVehicle"), " ");
  }
}
function FleetAssetRulesBoardComponent_div_27_p_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 64);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.rules.emptyMonitored"), " ");
  }
}
function FleetAssetRulesBoardComponent_div_27_article_22_label_19_option_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 62);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const vehicle_r12 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275property("value", vehicle_r12._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.assetLabel(vehicle_r12), " ");
  }
}
function FleetAssetRulesBoardComponent_div_27_article_22_label_19_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 84);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartFleet.rules.assignEmpty"));
  }
}
function FleetAssetRulesBoardComponent_div_27_article_22_label_19_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 84);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartFleet.rules.assignVehicleHint"));
  }
}
function FleetAssetRulesBoardComponent_div_27_article_22_label_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 79)(1, "span", 80);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "select", 81);
    \u0275\u0275listener("ngModelChange", function FleetAssetRulesBoardComponent_div_27_article_22_label_19_Template_select_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r11);
      const card_r10 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.setAssignAsset(card_r10, $event));
    });
    \u0275\u0275elementStart(5, "option", 82);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, FleetAssetRulesBoardComponent_div_27_article_22_label_19_option_8_Template, 2, 2, "option", 60);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, FleetAssetRulesBoardComponent_div_27_article_22_label_19_span_9_Template, 3, 3, "span", 83)(10, FleetAssetRulesBoardComponent_div_27_article_22_label_19_span_10_Template, 3, 3, "span", 83);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const card_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 6, "smartFleet.rules.assignVehicle"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", card_r10.assignAssetId);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 8, "smartFleet.rules.assignNone"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r0.vehiclesFor(card_r10.check));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.vehiclesFor(card_r10.check).length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.vehiclesFor(card_r10.check).length);
  }
}
function FleetAssetRulesBoardComponent_div_27_article_22_button_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 85);
    \u0275\u0275listener("click", function FleetAssetRulesBoardComponent_div_27_article_22_button_24_Template_button_click_0_listener() {
      const frequency_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const card_r10 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.setFrequency(card_r10, frequency_r14));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const frequency_r14 = ctx.$implicit;
    const card_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("ngClass", card_r10.frequency === frequency_r14 ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "border border-zinc-200/90 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "smartFleet.frequency." + frequency_r14), " ");
  }
}
function FleetAssetRulesBoardComponent_div_27_article_22_label_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 86)(1, "span", 84);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 87);
    \u0275\u0275listener("ngModelChange", function FleetAssetRulesBoardComponent_div_27_article_22_label_25_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r15);
      const card_r10 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.setIntervalDays(card_r10, $event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const card_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "smartFleet.rules.intervalDaysLabel"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", card_r10.intervalDays);
  }
}
function FleetAssetRulesBoardComponent_div_27_article_22_label_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 86)(1, "span", 84);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 88);
    \u0275\u0275listener("ngModelChange", function FleetAssetRulesBoardComponent_div_27_article_22_label_26_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r16);
      const card_r10 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.setThresholdDays(card_r10, $event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const card_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, ctx_r0.thresholdLabelKey(card_r10.check.checkType)));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", card_r10.thresholdDays);
  }
}
function FleetAssetRulesBoardComponent_div_27_article_22_button_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 89);
    \u0275\u0275listener("click", function FleetAssetRulesBoardComponent_div_27_article_22_button_31_Template_button_click_0_listener() {
      const channel_r18 = \u0275\u0275restoreView(_r17).$implicit;
      const card_r10 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleChannel(card_r10, channel_r18));
    });
    \u0275\u0275elementStart(1, "span", 90);
    \u0275\u0275element(2, "fleet-channel-icon", 91);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const channel_r18 = ctx.$implicit;
    const card_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", card_r10.channels.includes(channel_r18) ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900" : "border-zinc-200/90 bg-white text-zinc-700 hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.channelTone(channel_r18, card_r10.channels.includes(channel_r18)));
    \u0275\u0275advance();
    \u0275\u0275property("channel", channel_r18);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 4, "smartFleet.channel." + channel_r18), " ");
  }
}
function FleetAssetRulesBoardComponent_div_27_article_22_label_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 86)(1, "span", 84);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 92);
    \u0275\u0275listener("ngModelChange", function FleetAssetRulesBoardComponent_div_27_article_22_label_32_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r19);
      const card_r10 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.setEmail(card_r10, $event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const card_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "smartFleet.rules.emailRecipients"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", card_r10.emailRecipients);
  }
}
function FleetAssetRulesBoardComponent_div_27_article_22_label_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 86)(1, "span", 84);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 93);
    \u0275\u0275listener("ngModelChange", function FleetAssetRulesBoardComponent_div_27_article_22_label_33_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r20);
      const card_r10 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.setSms(card_r10, $event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const card_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "smartFleet.rules.smsRecipients"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", card_r10.smsRecipients);
  }
}
function FleetAssetRulesBoardComponent_div_27_article_22_label_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 86)(1, "span", 84);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 93);
    \u0275\u0275listener("ngModelChange", function FleetAssetRulesBoardComponent_div_27_article_22_label_34_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r21);
      const card_r10 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.setWhatsapp(card_r10, $event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const card_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "smartFleet.rules.whatsappRecipients"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", card_r10.whatsappRecipients);
  }
}
function FleetAssetRulesBoardComponent_div_27_article_22_label_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 86)(1, "span", 94)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "verifik-docs-link", 95);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "input", 96);
    \u0275\u0275listener("ngModelChange", function FleetAssetRulesBoardComponent_div_27_article_22_label_35_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r22);
      const card_r10 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.setWebhook(card_r10, $event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const card_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 2, "smartFleet.rules.webhookUrl"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", card_r10.webhookUrl);
  }
}
function FleetAssetRulesBoardComponent_div_27_article_22_mat_spinner_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 15);
  }
}
function FleetAssetRulesBoardComponent_div_27_article_22_div_42_ul_3_li_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "span", 30);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r23 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", row_r23.label, ":");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r23.value, " ");
  }
}
function FleetAssetRulesBoardComponent_div_27_article_22_div_42_ul_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 99);
    \u0275\u0275template(1, FleetAssetRulesBoardComponent_div_27_article_22_div_42_ul_3_li_1_Template, 4, 2, "li", 100);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.testResult().rows);
  }
}
function FleetAssetRulesBoardComponent_div_27_article_22_div_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 97)(1, "p");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, FleetAssetRulesBoardComponent_div_27_article_22_div_42_ul_3_Template, 2, 1, "ul", 98);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(3, _c6, ctx_r0.testResult().tone === "ok", ctx_r0.testResult().tone === "warn", ctx_r0.testResult().tone === "error"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.testResult().message);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.testResult().rows.length);
  }
}
function FleetAssetRulesBoardComponent_div_27_article_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 65)(1, "div", 66)(2, "div", 2)(3, "div", 50)(4, "p", 38);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 51)(8, "mat-icon", 52);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "p", 67);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "button", 68);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275listener("click", function FleetAssetRulesBoardComponent_div_27_article_22_Template_button_click_15_listener() {
      const card_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.removeCard(card_r10));
    });
    \u0275\u0275elementStart(17, "mat-icon", 69);
    \u0275\u0275text(18, "delete");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(19, FleetAssetRulesBoardComponent_div_27_article_22_label_19_Template, 11, 10, "label", 70);
    \u0275\u0275elementStart(20, "p", 71);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 21);
    \u0275\u0275template(24, FleetAssetRulesBoardComponent_div_27_article_22_button_24_Template, 3, 4, "button", 72);
    \u0275\u0275elementEnd();
    \u0275\u0275template(25, FleetAssetRulesBoardComponent_div_27_article_22_label_25_Template, 5, 4, "label", 73)(26, FleetAssetRulesBoardComponent_div_27_article_22_label_26_Template, 5, 4, "label", 73);
    \u0275\u0275elementStart(27, "p", 71);
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 74);
    \u0275\u0275template(31, FleetAssetRulesBoardComponent_div_27_article_22_button_31_Template, 5, 6, "button", 75);
    \u0275\u0275elementEnd();
    \u0275\u0275template(32, FleetAssetRulesBoardComponent_div_27_article_22_label_32_Template, 5, 4, "label", 73)(33, FleetAssetRulesBoardComponent_div_27_article_22_label_33_Template, 5, 4, "label", 73)(34, FleetAssetRulesBoardComponent_div_27_article_22_label_34_Template, 5, 4, "label", 73)(35, FleetAssetRulesBoardComponent_div_27_article_22_label_35_Template, 7, 4, "label", 73);
    \u0275\u0275elementStart(36, "div", 76)(37, "button", 77);
    \u0275\u0275pipe(38, "transloco");
    \u0275\u0275listener("click", function FleetAssetRulesBoardComponent_div_27_article_22_Template_button_click_37_listener() {
      const card_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.test(card_r10));
    });
    \u0275\u0275template(39, FleetAssetRulesBoardComponent_div_27_article_22_mat_spinner_39_Template, 1, 0, "mat-spinner", 10);
    \u0275\u0275text(40);
    \u0275\u0275pipe(41, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(42, FleetAssetRulesBoardComponent_div_27_article_22_div_42_Template, 4, 7, "div", 78);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_24_0;
    const card_r10 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 22, "smartFleet.checkType." + card_r10.check.checkType), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.checkAssetType(card_r10.check) === "driver" ? "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300" : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.checkAssetType(card_r10.check) === "driver" ? "badge" : "directions_car", " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 24, ctx_r0.assetTypeLabelKey(ctx_r0.checkAssetType(card_r10.check))), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 26, "smartFleet.rules.kind_" + card_r10.check.kind), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(16, 28, "smartFleet.rules.removeEndpoint"));
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r0.mode() === "library");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(22, 30, "smartFleet.rules.period"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r0.frequencies);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", card_r10.frequency === "custom");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", card_r10.check.kind === "threshold");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(29, 32, "smartFleet.rules.notifyVia"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r0.channelOptions);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", card_r10.channels.includes("email"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", card_r10.channels.includes("sms"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", card_r10.channels.includes("whatsapp"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", card_r10.channels.includes("webhook"));
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r0.canTest(card_r10))("matTooltip", \u0275\u0275pipeBind1(38, 34, "smartFleet.rules.testHint"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.testingCheck() === card_r10.check.checkType);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(41, 36, "smartFleet.rules.test"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ((tmp_24_0 = ctx_r0.testResult()) == null ? null : tmp_24_0.checkType) === card_r10.check.checkType);
  }
}
function FleetAssetRulesBoardComponent_div_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36)(1, "section", 37)(2, "h3", 38);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 26);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, FleetAssetRulesBoardComponent_div_27_p_8_Template, 3, 3, "p", 39);
    \u0275\u0275elementStart(9, "div", 40);
    \u0275\u0275template(10, FleetAssetRulesBoardComponent_div_27_button_10_Template, 18, 17, "button", 41);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "section", 42)(12, "h3", 38);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 26);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(18, FleetAssetRulesBoardComponent_div_27_label_18_Template, 9, 5, "label", 43)(19, FleetAssetRulesBoardComponent_div_27_p_19_Template, 3, 3, "p", 44);
    \u0275\u0275elementStart(20, "div", 45);
    \u0275\u0275template(21, FleetAssetRulesBoardComponent_div_27_p_21_Template, 3, 3, "p", 46)(22, FleetAssetRulesBoardComponent_div_27_article_22_Template, 43, 38, "article", 47);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 10, "smartFleet.rules.availableTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 12, "smartFleet.rules.dragHint"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r0.available().length);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r0.available());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 14, "smartFleet.rules.monitoredTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 16, "smartFleet.rules.dropHint"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.mode() !== "asset" && ctx_r0.testPool().length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.mode() !== "asset" && !ctx_r0.testPool().length);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r0.monitored().length);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.monitored());
  }
}
var FleetAssetRulesBoardComponent = class _FleetAssetRulesBoardComponent {
  set assetId(value) {
    if (!value || value === this._assetId)
      return;
    this._assetId = value;
    this._load();
  }
  get assetId() {
    return this._assetId;
  }
  set groupName(value) {
    if (!value || value === this._groupName)
      return;
    this._groupName = value;
    this._load();
  }
  get groupName() {
    return this._groupName;
  }
  constructor() {
    this._fleetService = inject(SmartFleetService);
    this._transloco = inject(TranslocoService);
    this._snackBar = inject(MatSnackBar);
    this._lastSandboxRevision = 0;
    this._assetId = "";
    this._groupName = "";
    this.library = false;
    this.asset = signal(null);
    this.covered = signal([]);
    this.testPool = signal([]);
    this.testAssetId = signal("");
    this.testingCheck = signal(null);
    this.testResult = signal(null);
    this.inherited = signal([]);
    this.checks = signal([]);
    this.monitored = signal([]);
    this.pendingDelete = signal([]);
    this.isLoading = signal(true);
    this.isSaving = signal(false);
    this.frequencies = ["daily", "weekly", "biweekly", "monthly", "custom"];
    this.channelOptions = ["email", "webhook", "inApp", "sms", "whatsapp"];
    this.available = computed(() => {
      const used = new Set(this.monitored().map((card) => card.check.checkType));
      const unused = this.checks().filter((check) => !used.has(check.checkType));
      if (!this.assetId)
        return unused;
      return [...unused].sort((left, right) => {
        const leftReady = this.isReady(left) ? 0 : 1;
        const rightReady = this.isReady(right) ? 0 : 1;
        return leftReady - rightReady;
      });
    });
    this.canSave = computed(() => {
      if (this.isSaving() || this.isLoading())
        return false;
      if (!this.monitored().length && !this.pendingDelete().length)
        return false;
      return this.monitored().every((card) => this._cardIsValid(card));
    });
    effect(() => {
      const revision = this._fleetService.sandboxRevision();
      if (revision > 0 && revision !== this._lastSandboxRevision) {
        this._lastSandboxRevision = revision;
        this._load();
      }
    });
  }
  ngOnInit() {
    if (!this._assetId && !this._groupName)
      this._load();
  }
  channelTone(channel, selected) {
    return selected ? "bg-white/15 text-white dark:bg-zinc-900/15 dark:text-zinc-900" : fleetChannelTone(channel);
  }
  mode() {
    if (this.library)
      return "library";
    if (this.assetId)
      return "asset";
    if (this.groupName)
      return "group";
    return "fleet";
  }
  linkedGroup() {
    if (this.groupName)
      return this.groupName;
    return this.asset()?.group || null;
  }
  checkAssetType(check) {
    if (check?.assetType === "driver" || check?.assetType === "vehicle") {
      return check.assetType;
    }
    if (check?.checkType === "driver_license" || check?.checkType === "driver_fines") {
      return "driver";
    }
    return "vehicle";
  }
  checkAssetTypeForType(checkType) {
    const match = this.checks().find((entry) => entry.checkType === checkType);
    return this.checkAssetType(match ?? { checkType });
  }
  assetTypeLabelKey(entityType) {
    return entityType === "driver" ? "smartFleet.assets.assetTypeDriver" : "smartFleet.assets.assetTypeVehicle";
  }
  thresholdLabelKey(checkType) {
    if (checkType === "soat")
      return "smartFleet.rules.thresholdDaysSoat";
    if (checkType === "rtm")
      return "smartFleet.rules.thresholdDaysRtm";
    if (checkType === "driver_license")
      return "smartFleet.rules.thresholdDaysDriverLicense";
    return "smartFleet.rules.thresholdDays";
  }
  assetLabel(asset) {
    if (!asset)
      return "-";
    if (asset.type === "driver") {
      const doc = asset.ownerDocumentNumber ? `${asset.ownerDocumentType || "ID"} ${asset.ownerDocumentNumber}`.trim() : "";
      if (asset.nickname && doc)
        return `${asset.nickname} (${doc})`;
      return asset.nickname || doc || "-";
    }
    return asset.plate || asset.vin || asset.nickname || "-";
  }
  assetShortLabel(asset) {
    if (!asset)
      return "-";
    if (asset.type === "driver") {
      const doc = asset.ownerDocumentNumber ? `${asset.ownerDocumentType || "ID"} ${asset.ownerDocumentNumber}`.trim() : "";
      return asset.nickname || doc || "-";
    }
    return asset.plate || asset.vin || asset.nickname || "-";
  }
  plateLabel() {
    return this.assetShortLabel(this.asset());
  }
  endpointLabel(check) {
    const path = this._pathForAsset(check);
    if (path?.url)
      return `${(path.method || "GET").toUpperCase()} ${path.url}`;
    if (check.url)
      return `${(check.method || "GET").toUpperCase()} ${check.url}`;
    return check.featureCode;
  }
  vehiclesFor(check) {
    return this.testPool().filter((asset) => fleetAssetSupportsCheck(check, asset));
  }
  setAssignAsset(card, assetId) {
    this._patch(card, { assignAssetId: assetId || "" });
  }
  blockedReason(check) {
    const asset = this.asset();
    const assetType = asset?.type === "driver" ? "driver" : "vehicle";
    const expectedType = this.checkAssetType(check);
    if (asset && assetType !== expectedType) {
      return `${this._transloco.translate("smartFleet.rules.scope")}: ${this._transloco.translate(this.assetTypeLabelKey(expectedType))}`;
    }
    if (expectedType === "driver") {
      return this._transloco.translate("smartFleet.drivers.documentRequired");
    }
    const plateOnly = Boolean(asset?.plate?.trim()) && !asset?.ownerDocumentNumber?.trim() && !asset?.vin?.trim();
    const needsDocument = (check.requiresByPlate || check.endpoints?.byPlate?.requires || []).includes("ownerDocumentNumber");
    if (plateOnly && needsDocument) {
      return this._transloco.translate("smartFleet.rules.notReadyPlateOnly");
    }
    return this._transloco.translate("smartFleet.rules.notReady");
  }
  isReady(check) {
    if (!this.assetId)
      return true;
    const asset = this.asset();
    if (!asset)
      return false;
    return fleetAssetSupportsCheck(check, asset);
  }
  addCheck(check) {
    if (!check?.checkType || !this.isReady(check))
      return;
    if (this.monitored().some((card) => card.check.checkType === check.checkType))
      return;
    this.monitored.update((cards) => [...cards, this._cardFromCheck(check)]);
  }
  removeCard(card) {
    if (card.ruleId) {
      this.pendingDelete.update((ids) => ids.includes(card.ruleId) ? ids : [...ids, card.ruleId]);
    }
    this.monitored.update((cards) => cards.filter((entry) => entry !== card));
  }
  setFrequency(card, frequency) {
    this._patch(card, { frequency });
  }
  setIntervalDays(card, value) {
    this._patch(card, { intervalDays: Number(value) });
  }
  setThresholdDays(card, value) {
    this._patch(card, { thresholdDays: Number(value) });
  }
  toggleChannel(card, channel) {
    const channels = card.channels.includes(channel) ? card.channels.filter((entry) => entry !== channel) : [...card.channels, channel];
    this._patch(card, { channels });
  }
  setEmail(card, value) {
    this._patch(card, { emailRecipients: value });
  }
  setWebhook(card, value) {
    this._patch(card, { webhookUrl: value });
  }
  setSms(card, value) {
    this._patch(card, { smsRecipients: value });
  }
  setWhatsapp(card, value) {
    this._patch(card, { whatsappRecipients: value });
  }
  canTest(card) {
    return this._cardIsValid(card) && !this.testingCheck() && !this.isSaving() && Boolean(this._testVehicle()?._id);
  }
  /**
   * Persist this card, then run the asset's checks now. The server only executes
   * saved rules, so the test writes this one before calling check-now.
   */
  test(card) {
    const vehicle = this._testVehicle();
    if (!vehicle?._id || !this.canTest(card))
      return;
    if (!fleetAssetSupportsCheck(card.check, vehicle)) {
      const expectedType = this.checkAssetType(card.check);
      const vehicleType = vehicle.type === "driver" ? "driver" : "vehicle";
      this.testResult.set({
        checkType: card.check.checkType,
        tone: "warn",
        message: vehicleType !== expectedType ? `${this._transloco.translate("smartFleet.rules.scope")}: ${this._transloco.translate(this.assetTypeLabelKey(expectedType))}` : expectedType === "driver" ? this._transloco.translate("smartFleet.drivers.documentRequired") : this._transloco.translate("smartFleet.rules.notReadyPlateOnly"),
        rows: []
      });
      return;
    }
    this.testingCheck.set(card.check.checkType);
    this.testResult.set(null);
    const request$ = card.ruleId ? this._fleetService.updateWatchRule(card.ruleId, this._payload(card)) : this._fleetService.createWatchRule(this._payload(card));
    request$.pipe(switchMap((saved) => {
      const id = saved.data?._id;
      if (id && card.ruleId !== id) {
        card.ruleId = id;
        this.monitored.update((cards) => [...cards]);
      }
      return this._fleetService.checkAssetNow(vehicle._id);
    }), switchMap((check) => this._fleetService.getAssetTimeline(vehicle._id, { checkType: card.check.checkType, limit: 1 }).pipe(map((timeline) => ({ check, snapshot: this._firstSnapshot(timeline) })), catchError(() => of({ check, snapshot: null }))))).subscribe({
      next: ({ check, snapshot }) => {
        this.testingCheck.set(null);
        this._presentTest(card, vehicle, check.data, snapshot);
      },
      error: (err) => {
        this.testingCheck.set(null);
        console.error("[SmartFleet] test rule error", err);
        this.testResult.set({
          checkType: card.check.checkType,
          tone: "error",
          message: this._testErrorMessage(err),
          rows: []
        });
      }
    });
  }
  save() {
    if (!this.canSave())
      return;
    const creates = this.monitored().filter((card) => !card.ruleId).map((card) => this._fleetService.createWatchRule(this._payload(card)));
    const updates = this.monitored().filter((card) => card.ruleId).map((card) => this._fleetService.updateWatchRule(card.ruleId, this._payload(card)));
    const deletes = this.pendingDelete().map((id) => this._fleetService.deleteWatchRule(id));
    const requests = [...creates, ...updates, ...deletes];
    if (!requests.length)
      return;
    this.isSaving.set(true);
    forkJoin(requests.length ? requests : [of(null)]).subscribe({
      next: () => {
        this.isSaving.set(false);
        this._snackBar.open(this._transloco.translate("smartFleet.rules.boardSaved"), void 0, {
          duration: 3e3
        });
        this._load();
      },
      error: (err) => {
        this.isSaving.set(false);
        console.error("[SmartFleet] save asset rules error", err);
        this._snackBar.open(this._transloco.translate("smartFleet.rules.boardFailed"), void 0, {
          duration: 5e3
        });
      }
    });
  }
  _load() {
    this.isLoading.set(true);
    const rulesRequest = this.assetId ? this._fleetService.listWatchRules({ asset: this.assetId }) : this.groupName ? this._fleetService.listWatchRules({ group: this.groupName }) : this._fleetService.listWatchRules();
    forkJoin({
      asset: this.assetId ? this._fleetService.getAsset(this.assetId).pipe(catchError(() => of(null))) : of(null),
      checks: this._fleetService.getAvailableChecks("co"),
      rules: rulesRequest,
      fleet: this.mode() === "asset" ? of(null) : this._fleetService.listAssets()
    }).subscribe({
      next: ({ asset, checks, rules, fleet }) => {
        const catalog = checks.data?.checks ?? [];
        const current = asset?.data ?? null;
        this.asset.set(current);
        this.checks.set(catalog);
        this.pendingDelete.set([]);
        this.monitored.set((rules.data ?? []).filter((rule) => this._ruleMatchesScope(rule)).map((rule) => this._cardFromRule(rule, catalog)));
        const pool = this.assetId ? [] : (fleet?.data ?? []).filter((entry) => this.groupName ? entry.group === this.groupName : true);
        this.testPool.set(pool);
        this.covered.set(this.groupName ? pool : []);
        if (!pool.some((entry) => entry._id === this.testAssetId())) {
          this.testAssetId.set(pool[0]?._id ?? "");
        }
        this.inherited.set([]);
        this.isLoading.set(false);
        const inheritedGroup = !this.groupName ? current?.group : null;
        if (inheritedGroup)
          this._loadInherited(inheritedGroup);
      },
      error: (err) => {
        this.isLoading.set(false);
        console.error("[SmartFleet] load asset rules error", err);
        this._snackBar.open(this._transloco.translate("smartFleet.rules.boardFailed"), void 0, {
          duration: 5e3
        });
      }
    });
  }
  _loadInherited(group) {
    this._fleetService.listWatchRules({ group }).subscribe({
      next: (response) => {
        this.inherited.set((response.data ?? []).filter((rule) => {
          const asset = rule.asset;
          const hasAsset = Boolean(asset && (typeof asset === "string" ? asset : asset._id));
          return !hasAsset && rule.group === group;
        }));
      },
      error: (err) => console.error("[SmartFleet] inherited group rules error", err)
    });
  }
  _ruleMatchesScope(rule) {
    if (rule.unassigned)
      return this.library;
    if (this.library)
      return false;
    if (this.assetId)
      return this._ruleBelongsToAsset(rule);
    const asset = rule.asset;
    const hasAsset = Boolean(asset && (typeof asset === "string" ? asset : asset._id));
    if (hasAsset)
      return false;
    if (this.groupName)
      return rule.group === this.groupName;
    return !rule.group;
  }
  _ruleBelongsToAsset(rule) {
    const asset = rule.asset;
    if (!asset)
      return false;
    if (typeof asset === "string")
      return asset === this.assetId;
    return asset._id === this.assetId;
  }
  _cardFromCheck(check) {
    return {
      check,
      frequency: "weekly",
      intervalDays: 7,
      thresholdDays: check.defaultThresholdDays,
      channels: ["inApp"],
      emailRecipients: "",
      webhookUrl: "",
      smsRecipients: "",
      whatsappRecipients: "",
      assignAssetId: ""
    };
  }
  _cardFromRule(rule, catalog) {
    const check = catalog.find((entry) => entry.checkType === rule.checkType) ?? {
      checkType: rule.checkType,
      assetType: this.checkAssetType({ checkType: rule.checkType }),
      featureCode: rule.featureCode || rule.checkType,
      kind: rule.kind || "delta",
      defaultThresholdDays: rule.thresholdDays ?? null,
      defaultSeverity: rule.severity || "info"
    };
    return {
      ruleId: rule._id,
      check,
      frequency: rule.frequency || "weekly",
      intervalDays: rule.intervalDays || 7,
      thresholdDays: rule.thresholdDays ?? check.defaultThresholdDays,
      channels: [...rule.channels || ["inApp"]],
      emailRecipients: (rule.emailRecipients || []).join(", "),
      webhookUrl: rule.webhookUrl || "",
      smsRecipients: (rule.smsRecipients || []).join(", "),
      whatsappRecipients: (rule.whatsappRecipients || []).join(", "),
      assignAssetId: ""
    };
  }
  _payload(card) {
    const assignedId = this.mode() === "library" ? card.assignAssetId : "";
    return __spreadProps(__spreadValues({
      checkType: card.check.checkType,
      frequency: card.frequency,
      channels: card.channels,
      asset: this.mode() === "asset" ? this.assetId : assignedId || null,
      group: this.mode() === "group" ? this.groupName : null,
      unassigned: this.mode() === "library" && !assignedId,
      intervalDays: card.frequency === "custom" ? Number(card.intervalDays) : null
    }, card.check.kind === "threshold" && card.thresholdDays !== null ? { thresholdDays: Number(card.thresholdDays) } : {}), {
      emailRecipients: card.channels.includes("email") ? card.emailRecipients.split(",").map((value) => value.trim()).filter(Boolean) : [],
      webhookUrl: card.channels.includes("webhook") ? card.webhookUrl.trim() || null : null,
      smsRecipients: card.channels.includes("sms") ? parseFleetPhones(card.smsRecipients) : [],
      whatsappRecipients: card.channels.includes("whatsapp") ? parseFleetPhones(card.whatsappRecipients) : []
    });
  }
  _testVehicle() {
    if (this.assetId)
      return this.asset();
    return this.testPool().find((entry) => entry._id === this.testAssetId()) ?? null;
  }
  _presentTest(card, vehicle, check, snapshot) {
    const plate = this.assetShortLabel(vehicle);
    const rows = this._snapshotRows(snapshot);
    const failed = snapshot?.isSuccessful === false;
    const settled = Boolean(check?.settled);
    const recent = check?.reason === "no_due_rules" && rows.length > 0;
    if (failed) {
      this.testResult.set({
        checkType: card.check.checkType,
        tone: "error",
        message: (typeof snapshot?.error === "string" ? snapshot.error : snapshot?.error?.message) || this._transloco.translate("smartFleet.rules.testFailed"),
        rows
      });
      return;
    }
    if (settled || recent) {
      this.testResult.set({
        checkType: card.check.checkType,
        tone: settled ? "ok" : "warn",
        message: this._transloco.translate(settled ? "smartFleet.rules.testOk" : "smartFleet.rules.testRecent", {
          plate
        }),
        rows
      });
      return;
    }
    this.testResult.set({
      checkType: card.check.checkType,
      tone: "warn",
      message: this._skipMessage(check?.reason),
      rows
    });
  }
  _firstSnapshot(timeline) {
    const payload = timeline.data;
    if (Array.isArray(payload))
      return payload[0] ?? null;
    return payload?.snapshots?.[0] ?? null;
  }
  _snapshotRows(snapshot) {
    const normalized = snapshot?.normalized ?? {};
    const rows = [];
    for (const [label, value] of Object.entries(normalized)) {
      if (rows.length >= 5)
        break;
      if (value === null || value === void 0 || value === "")
        continue;
      if (typeof value === "object")
        continue;
      rows.push({ label, value: String(value) });
    }
    return rows;
  }
  _skipMessage(reason) {
    if (!reason)
      return this._transloco.translate("smartFleet.assets.checkQueued");
    const known = [
      "no_active_rules",
      "no_due_rules",
      "insufficient_credits",
      "client_inactive",
      "missing_identifiers"
    ];
    return known.includes(reason) ? this._transloco.translate(`smartFleet.assets.checkSkipped.${reason}`) : reason;
  }
  _testErrorMessage(err) {
    const detail = err?.error;
    const code = detail?.message || detail?.code || "";
    const known = [
      "no_active_rules",
      "no_due_rules",
      "insufficient_credits",
      "client_inactive",
      "missing_identifiers"
    ];
    const key = known.find((entry) => String(code).includes(entry));
    return key ? this._transloco.translate(`smartFleet.assets.checkSkipped.${key}`) : this._transloco.translate("smartFleet.rules.testFailed");
  }
  _cardIsValid(card) {
    if (!card.channels.length)
      return false;
    if (card.frequency === "custom") {
      const days = Number(card.intervalDays);
      if (!Number.isFinite(days) || days < 1 || days > 90)
        return false;
    }
    if (card.channels.includes("email") && !card.emailRecipients.trim())
      return false;
    if (card.channels.includes("webhook") && !card.webhookUrl.trim())
      return false;
    if (card.channels.includes("sms") && card.smsRecipients.trim() && !parseFleetPhones(card.smsRecipients).length) {
      return false;
    }
    if (card.channels.includes("whatsapp") && card.whatsappRecipients.trim() && !parseFleetPhones(card.whatsappRecipients).length) {
      return false;
    }
    return true;
  }
  _patch(card, patch) {
    Object.assign(card, patch);
    this.monitored.update((cards) => [...cards]);
  }
  _pathForAsset(check) {
    const asset = this.asset();
    const hasPlate = Boolean(asset?.plate?.trim() && asset?.ownerDocumentType?.trim() && asset?.ownerDocumentNumber?.trim());
    if (hasPlate && check.endpoints?.byPlate)
      return check.endpoints.byPlate;
    if (asset?.vin?.trim() && check.endpoints?.byVin)
      return check.endpoints.byVin;
    return check.endpoints?.byPlate || check.endpoints?.byVin || null;
  }
  static {
    this.\u0275fac = function FleetAssetRulesBoardComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _FleetAssetRulesBoardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FleetAssetRulesBoardComponent, selectors: [["fleet-asset-rules-board"]], inputs: { assetId: "assetId", groupName: "groupName", library: "library" }, decls: 28, vars: 25, consts: [[1, "rounded-xl", "border", "border-zinc-200/85", "bg-white", "p-5", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "min-w-0"], [1, "text-base", "font-semibold", "text-zinc-900", "dark:text-white"], [4, "ngIf"], [1, "mt-1", "text-xs", "text-zinc-500", "dark:text-zinc-400", "sm:text-sm"], [1, "mt-3", "flex", "flex-wrap", "gap-1.5"], ["routerLink", "/smart-fleet/watch-rules", "class", "rounded-lg px-3 py-1 text-xs font-semibold transition-colors", 3, "queryParams", "ngClass", 4, "ngIf"], ["routerLink", "/smart-fleet/watch-rules", 1, "rounded-lg", "px-3", "py-1", "text-xs", "font-semibold", "transition-colors", 3, "queryParams", "ngClass"], ["type", "button", 1, "fleet-tactile-btn", "inline-flex", "min-h-[36px]", "shrink-0", "items-center", "justify-center", "gap-2", "rounded-lg", "bg-zinc-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click", "disabled"], ["diameter", "14", 4, "ngIf"], ["class", "mt-4 rounded-xl border border-indigo-200/80 bg-gradient-to-r from-indigo-50/80 via-blue-50/50 to-white p-3.5 dark:border-indigo-900/50 dark:from-indigo-950/40 dark:via-slate-900 dark:to-zinc-900", 4, "ngIf"], ["class", "mt-4 rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/40", 4, "ngIf"], ["class", "mt-5 flex flex-col gap-3", 4, "ngIf"], ["class", "mt-5 flex flex-col gap-5", 4, "ngIf"], ["diameter", "14"], [1, "mt-4", "rounded-xl", "border", "border-indigo-200/80", "bg-gradient-to-r", "from-indigo-50/80", "via-blue-50/50", "to-white", "p-3.5", "dark:border-indigo-900/50", "dark:from-indigo-950/40", "dark:via-slate-900", "dark:to-zinc-900"], [1, "text-xs", "font-semibold", "text-zinc-900", "dark:text-white"], ["class", "mt-1 text-xs text-zinc-600 dark:text-zinc-300", 4, "ngIf"], ["class", "mt-2 flex flex-wrap gap-1.5", 4, "ngIf"], [1, "mt-1", "text-xs", "text-zinc-600", "dark:text-zinc-300"], [1, "mt-2", "flex", "flex-wrap", "gap-1.5"], ["class", "inline-flex items-center gap-1 rounded-md border border-zinc-200/90 bg-white px-2 py-0.5 text-xs font-semibold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100", 3, "font-mono", 4, "ngFor", "ngForOf"], [1, "inline-flex", "items-center", "gap-1", "rounded-md", "border", "border-zinc-200/90", "bg-white", "px-2", "py-0.5", "text-xs", "font-semibold", "text-zinc-800", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-100"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-4", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/70", "p-3.5", "dark:border-zinc-800", "dark:bg-zinc-950/40"], [1, "mt-1", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-2", "flex", "flex-col", "gap-1.5"], ["class", "flex flex-wrap items-center gap-2 text-xs text-zinc-700 dark:text-zinc-200", 4, "ngFor", "ngForOf"], [1, "flex", "flex-wrap", "items-center", "gap-2", "text-xs", "text-zinc-700", "dark:text-zinc-200"], [1, "font-medium"], [1, "rounded-md", "px-2", "py-0.5", "text-[11px]", "font-medium", 3, "ngClass"], [1, "text-zinc-500", "dark:text-zinc-400"], [1, "mt-5", "flex", "flex-col", "gap-3"], [1, "fleet-skeleton", "h-28", "w-full", "rounded-xl"], [1, "fleet-skeleton", "h-40", "w-full", "rounded-xl"], [1, "mt-5", "flex", "flex-col", "gap-5"], [1, "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/60", "p-4", "dark:border-zinc-800", "dark:bg-zinc-950/40"], [1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], ["class", "mt-3 text-xs text-zinc-500 dark:text-zinc-400", 4, "ngIf"], [1, "mt-3", "grid", "gap-2", "sm:grid-cols-2"], ["type", "button", "class", "flex items-center justify-between gap-3 rounded-xl border border-zinc-200/90 bg-white p-3 text-left transition-colors hover:border-zinc-400 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-zinc-500", 3, "disabled", "click", 4, "ngFor", "ngForOf"], [1, "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/40", "p-4", "dark:border-zinc-800", "dark:bg-zinc-950/30"], ["class", "mt-3 flex flex-wrap items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300", 4, "ngIf"], ["class", "mt-2 text-xs text-blue-700 dark:text-blue-300", 4, "ngIf"], [1, "mt-3", "flex", "flex-col", "gap-3"], ["class", "rounded-xl border border-dashed border-zinc-300 px-3 py-8 text-center text-xs text-zinc-500 dark:border-zinc-700 dark:text-zinc-400", 4, "ngIf"], ["class", "rounded-xl border border-zinc-200/90 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900", 4, "ngFor", "ngForOf"], [1, "mt-3", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "flex", "items-center", "justify-between", "gap-3", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "p-3", "text-left", "transition-colors", "hover:border-zinc-400", "disabled:cursor-not-allowed", "disabled:opacity-60", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:hover:border-zinc-500", 3, "click", "disabled"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "inline-flex", "items-center", "gap-1", "rounded-md", "px-2", "py-0.5", "text-[11px]", "font-medium", 3, "ngClass"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "mt-1", "block", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["class", "mt-1 block text-xs text-blue-700 dark:text-blue-300", 4, "ngIf"], [1, "shrink-0", "rounded-lg", "px-3", "py-1.5", "text-xs", "font-semibold", 3, "ngClass"], [1, "mt-1", "block", "text-xs", "text-blue-700", "dark:text-blue-300"], [1, "mt-3", "flex", "flex-wrap", "items-center", "gap-2", "text-xs", "text-zinc-600", "dark:text-zinc-300"], [1, "relative"], [1, "fleet-select", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "py-1.5", "pl-2.5", "pr-8", "text-xs", "font-medium", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-white", 3, "ngModelChange", "ngModel"], [3, "value", 4, "ngFor", "ngForOf"], [1, "fleet-select-chevron", "pointer-events-none", "absolute", "right-2", "top-1/2", "!h-4", "!w-4", "-translate-y-1/2", "!text-[16px]", "text-zinc-400"], [3, "value"], [1, "mt-2", "text-xs", "text-blue-700", "dark:text-blue-300"], [1, "rounded-xl", "border", "border-dashed", "border-zinc-300", "px-3", "py-8", "text-center", "text-xs", "text-zinc-500", "dark:border-zinc-700", "dark:text-zinc-400"], [1, "rounded-xl", "border", "border-zinc-200/90", "bg-white", "p-4", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "flex", "items-start", "justify-between", "gap-2"], [1, "mt-0.5", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-lg", "text-rose-600", "transition-colors", "hover:bg-rose-50", "dark:text-rose-400", "dark:hover:bg-rose-950/40", 3, "click", "matTooltip"], [1, "!h-4", "!w-4", "!text-[18px]"], ["class", "mt-3 flex flex-col gap-1", 4, "ngIf"], [1, "mt-3", "text-[11px]", "font-semibold", "uppercase", "tracking-wide", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", "class", "rounded-lg px-3 py-1 text-xs font-semibold transition-colors", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["class", "mt-2 flex flex-col gap-1", 4, "ngIf"], [1, "mt-2", "flex", "flex-wrap", "gap-2"], ["type", "button", "class", "inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [1, "mt-3", "flex", "items-center", "gap-2"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-1.5", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "disabled:opacity-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click", "disabled", "matTooltip"], ["class", "mt-2 rounded-lg border px-3 py-2 text-xs", 3, "ngClass", 4, "ngIf"], [1, "mt-3", "flex", "flex-col", "gap-1"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wide", "text-zinc-500", "dark:text-zinc-400"], [1, "fleet-select", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-2.5", "py-1.5", "text-sm", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-white", 3, "ngModelChange", "ngModel"], ["value", ""], ["class", "text-xs text-zinc-500 dark:text-zinc-400", 4, "ngIf"], [1, "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "rounded-lg", "px-3", "py-1", "text-xs", "font-semibold", "transition-colors", 3, "click", "ngClass"], [1, "mt-2", "flex", "flex-col", "gap-1"], ["type", "number", "min", "1", "max", "90", 1, "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-1.5", "text-sm", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-white", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", "max", "365", 1, "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-1.5", "text-sm", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-white", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "inline-flex", "items-center", "gap-2", "rounded-lg", "border", "px-2.5", "py-1.5", "text-xs", "font-semibold", "transition-colors", 3, "click", "ngClass"], [1, "flex", "h-7", "w-7", "shrink-0", "items-center", "justify-center", "rounded-md", 3, "ngClass"], [3, "channel"], ["type", "text", "placeholder", "ops@company.com", 1, "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-1.5", "text-sm", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-white", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "+573001112233", 1, "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-1.5", "text-sm", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-white", 3, "ngModelChange", "ngModel"], [1, "flex", "items-center", "justify-between", "gap-2", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["topic", "smartFleetWebhooks", "variant", "inline"], ["type", "url", "placeholder", "https://example.com/hooks/fleet", 1, "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-1.5", "text-sm", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-white", 3, "ngModelChange", "ngModel"], [1, "mt-2", "rounded-lg", "border", "px-3", "py-2", "text-xs", 3, "ngClass"], ["class", "mt-1 flex flex-col gap-0.5", 4, "ngIf"], [1, "mt-1", "flex", "flex-col", "gap-0.5"], [4, "ngFor", "ngForOf"]], template: function FleetAssetRulesBoardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h2", 3);
        \u0275\u0275template(4, FleetAssetRulesBoardComponent_ng_container_4_Template, 3, 6, "ng-container", 4)(5, FleetAssetRulesBoardComponent_ng_container_5_Template, 3, 6, "ng-container", 4)(6, FleetAssetRulesBoardComponent_ng_container_6_Template, 3, 3, "ng-container", 4)(7, FleetAssetRulesBoardComponent_ng_container_7_Template, 3, 3, "ng-container", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "p", 5);
        \u0275\u0275template(9, FleetAssetRulesBoardComponent_ng_container_9_Template, 3, 3, "ng-container", 4)(10, FleetAssetRulesBoardComponent_ng_container_10_Template, 3, 3, "ng-container", 4)(11, FleetAssetRulesBoardComponent_ng_container_11_Template, 3, 3, "ng-container", 4)(12, FleetAssetRulesBoardComponent_ng_container_12_Template, 3, 3, "ng-container", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "div", 6);
        \u0275\u0275template(14, FleetAssetRulesBoardComponent_a_14_Template, 3, 7, "a", 7)(15, FleetAssetRulesBoardComponent_a_15_Template, 3, 10, "a", 7);
        \u0275\u0275elementStart(16, "a", 8);
        \u0275\u0275text(17);
        \u0275\u0275pipe(18, "transloco");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(19, "button", 9);
        \u0275\u0275listener("click", function FleetAssetRulesBoardComponent_Template_button_click_19_listener() {
          return ctx.save();
        });
        \u0275\u0275template(20, FleetAssetRulesBoardComponent_mat_spinner_20_Template, 1, 0, "mat-spinner", 10);
        \u0275\u0275elementStart(21, "span");
        \u0275\u0275text(22);
        \u0275\u0275pipe(23, "transloco");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(24, FleetAssetRulesBoardComponent_div_24_Template, 6, 8, "div", 11)(25, FleetAssetRulesBoardComponent_div_25_Template, 9, 10, "div", 12)(26, FleetAssetRulesBoardComponent_div_26_Template, 3, 0, "div", 13)(27, FleetAssetRulesBoardComponent_div_27_Template, 23, 18, "div", 14);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275property("ngIf", ctx.mode() === "asset");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.mode() === "group");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.mode() === "fleet");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.mode() === "library");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.mode() === "asset");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.mode() === "group");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.mode() === "fleet");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.mode() === "library");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.assetId);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.linkedGroup());
        \u0275\u0275advance();
        \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(24, _c0))("ngClass", ctx.mode() === "fleet" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "border border-zinc-200/90 bg-white text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 20, "smartFleet.rules.scopeFleet"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", !ctx.canSave());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.isSaving());
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(23, 22, "smartFleet.rules.saveBoard"));
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", !ctx.isLoading() && ctx.mode() === "group");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.isLoading() && ctx.mode() === "asset" && ctx.inherited().length);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.isLoading());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.isLoading());
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      NgForOf,
      NgIf,
      FormsModule,
      NgSelectOption,
      \u0275NgSelectMultipleOption,
      DefaultValueAccessor,
      NumberValueAccessor,
      SelectControlValueAccessor,
      NgControlStatus,
      MinValidator,
      MaxValidator,
      NgModel,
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
      FleetChannelIconComponent,
      VerifikDocsLinkComponent
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FleetAssetRulesBoardComponent, [{
    type: Component,
    args: [{ selector: "fleet-asset-rules-board", standalone: true, imports: [
      CommonModule,
      FormsModule,
      TranslocoModule,
      RouterModule,
      MatButtonModule,
      MatIconModule,
      MatTooltipModule,
      MatProgressSpinnerModule,
      MatSnackBarModule,
      FleetChannelIconComponent,
      VerifikDocsLinkComponent
    ], encapsulation: ViewEncapsulation.None, template: `<div
    class="rounded-xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
>
    <div class="flex flex-wrap items-start justify-between gap-3">
        <div class="min-w-0">
            <h2 class="text-base font-semibold text-zinc-900 dark:text-white">
                <ng-container *ngIf="mode() === 'asset'">{{
                    'smartFleet.rules.boardTitle' | transloco: { plate: plateLabel() }
                }}</ng-container>
                <ng-container *ngIf="mode() === 'group'">{{
                    'smartFleet.rules.boardGroupTitle' | transloco: { group: groupName }
                }}</ng-container>
                <ng-container *ngIf="mode() === 'fleet'">{{
                    'smartFleet.rules.boardFleetTitle' | transloco
                }}</ng-container>
                <ng-container *ngIf="mode() === 'library'">{{
                    'smartFleet.rules.boardLibraryTitle' | transloco
                }}</ng-container>
            </h2>
            <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm">
                <ng-container *ngIf="mode() === 'asset'">{{
                    'smartFleet.rules.boardSubtitle' | transloco
                }}</ng-container>
                <ng-container *ngIf="mode() === 'group'">{{
                    'smartFleet.rules.boardGroupSubtitle' | transloco
                }}</ng-container>
                <ng-container *ngIf="mode() === 'fleet'">{{
                    'smartFleet.rules.boardFleetSubtitle' | transloco
                }}</ng-container>
                <ng-container *ngIf="mode() === 'library'">{{
                    'smartFleet.rules.boardLibrarySubtitle' | transloco
                }}</ng-container>
            </p>
            <div class="mt-3 flex flex-wrap gap-1.5">
                <a
                    *ngIf="assetId"
                    routerLink="/smart-fleet/watch-rules"
                    [queryParams]="{ asset: assetId }"
                    class="rounded-lg px-3 py-1 text-xs font-semibold transition-colors"
                    [ngClass]="
                        mode() === 'asset'
                            ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                            : 'border border-zinc-200/90 bg-white text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                    "
                >
                    {{ 'smartFleet.rules.scopeAsset' | transloco }}
                </a>
                <a
                    *ngIf="linkedGroup() as name"
                    routerLink="/smart-fleet/watch-rules"
                    [queryParams]="{ group: name }"
                    class="rounded-lg px-3 py-1 text-xs font-semibold transition-colors"
                    [ngClass]="
                        mode() === 'group'
                            ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                            : 'border border-zinc-200/90 bg-white text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                    "
                >
                    {{ 'smartFleet.rules.scopeGroupNamed' | transloco: { name: name } }}
                </a>
                <a
                    routerLink="/smart-fleet/watch-rules"
                    [queryParams]="{ scope: 'fleet' }"
                    class="rounded-lg px-3 py-1 text-xs font-semibold transition-colors"
                    [ngClass]="
                        mode() === 'fleet'
                            ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                            : 'border border-zinc-200/90 bg-white text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                    "
                >
                    {{ 'smartFleet.rules.scopeFleet' | transloco }}
                </a>
            </div>
        </div>
        <button
            type="button"
            [disabled]="!canSave()"
            (click)="save()"
            class="fleet-tactile-btn inline-flex min-h-[36px] shrink-0 items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
        >
            <mat-spinner *ngIf="isSaving()" diameter="14"></mat-spinner>
            <span>{{ 'smartFleet.rules.saveBoard' | transloco }}</span>
        </button>
    </div>

    <div
        class="mt-4 rounded-xl border border-indigo-200/80 bg-gradient-to-r from-indigo-50/80 via-blue-50/50 to-white p-3.5 dark:border-indigo-900/50 dark:from-indigo-950/40 dark:via-slate-900 dark:to-zinc-900"
        *ngIf="!isLoading() && mode() === 'group'"
    >
        <p class="text-xs font-semibold text-zinc-900 dark:text-white">
            {{ 'smartFleet.rules.coversTitle' | transloco: { count: covered().length } }}
        </p>
        <p class="mt-1 text-xs text-zinc-600 dark:text-zinc-300" *ngIf="!covered().length">
            {{ 'smartFleet.rules.coversEmpty' | transloco }}
        </p>
        <div class="mt-2 flex flex-wrap gap-1.5" *ngIf="covered().length">
            <span
                *ngFor="let vehicle of covered()"
                class="inline-flex items-center gap-1 rounded-md border border-zinc-200/90 bg-white px-2 py-0.5 text-xs font-semibold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                [class.font-mono]="vehicle.type !== 'driver'"
            >
                <mat-icon class="!h-3.5 !w-3.5 !text-[14px] text-zinc-500 dark:text-zinc-400">
                    {{ vehicle.type === 'driver' ? 'badge' : 'directions_car' }}
                </mat-icon>
                {{ assetShortLabel(vehicle) }}
            </span>
        </div>
    </div>

    <div
        class="mt-4 rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/40"
        *ngIf="!isLoading() && mode() === 'asset' && inherited().length"
    >
        <p class="text-xs font-semibold text-zinc-900 dark:text-white">
            {{ 'smartFleet.rules.inheritedTitle' | transloco: { group: asset()?.group } }}
        </p>
        <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{{ 'smartFleet.rules.inheritedHint' | transloco }}</p>
        <ul class="mt-2 flex flex-col gap-1.5">
            <li *ngFor="let rule of inherited()" class="flex flex-wrap items-center gap-2 text-xs text-zinc-700 dark:text-zinc-200">
                <span class="font-medium">{{ 'smartFleet.checkType.' + rule.checkType | transloco }}</span>
                <span
                    class="rounded-md px-2 py-0.5 text-[11px] font-medium"
                    [ngClass]="
                        checkAssetTypeForType(rule.checkType) === 'driver'
                            ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300'
                            : 'bg-zinc-200/70 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                    "
                >
                    {{ assetTypeLabelKey(checkAssetTypeForType(rule.checkType)) | transloco }}
                </span>
                <span class="text-zinc-500 dark:text-zinc-400">
                    \xB7 {{ 'smartFleet.frequency.' + (rule.frequency || 'weekly') | transloco }}
                </span>
            </li>
        </ul>
    </div>

    <div class="mt-5 flex flex-col gap-3" *ngIf="isLoading()">
        <div class="fleet-skeleton h-28 w-full rounded-xl"></div>
        <div class="fleet-skeleton h-40 w-full rounded-xl"></div>
    </div>

    <div class="mt-5 flex flex-col gap-5" *ngIf="!isLoading()">
        <!-- Available checks -->
        <section class="rounded-xl border border-zinc-200/85 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-950/40">
            <h3 class="text-sm font-semibold text-zinc-900 dark:text-white">
                {{ 'smartFleet.rules.availableTitle' | transloco }}
            </h3>
            <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{{ 'smartFleet.rules.dragHint' | transloco }}</p>
            <p class="mt-3 text-xs text-zinc-500 dark:text-zinc-400" *ngIf="!available().length">
                {{ 'smartFleet.rules.allAdded' | transloco }}
            </p>
            <div class="mt-3 grid gap-2 sm:grid-cols-2">
                <button
                    *ngFor="let check of available()"
                    type="button"
                    (click)="addCheck(check)"
                    [disabled]="!isReady(check)"
                    class="flex items-center justify-between gap-3 rounded-xl border border-zinc-200/90 bg-white p-3 text-left transition-colors hover:border-zinc-400 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-zinc-500"
                >
                    <span class="min-w-0">
                        <span class="flex flex-wrap items-center gap-2">
                            <span class="text-sm font-semibold text-zinc-900 dark:text-white">{{
                                'smartFleet.checkType.' + check.checkType | transloco
                            }}</span>
                            <span
                                class="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium"
                                [ngClass]="
                                    checkAssetType(check) === 'driver'
                                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300'
                                        : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                                "
                            >
                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">
                                    {{ checkAssetType(check) === 'driver' ? 'badge' : 'directions_car' }}
                                </mat-icon>
                                {{ assetTypeLabelKey(checkAssetType(check)) | transloco }}
                            </span>
                        </span>
                        <span class="mt-1 block text-xs text-zinc-500 dark:text-zinc-400">
                            {{ 'smartFleet.rules.kind_' + check.kind | transloco }}
                        </span>
                        <span class="mt-1 block text-xs text-blue-700 dark:text-blue-300" *ngIf="!isReady(check)">{{
                            blockedReason(check)
                        }}</span>
                    </span>
                    <span
                        class="shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold"
                        [ngClass]="
                            isReady(check)
                                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                : 'bg-zinc-200 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
                        "
                        >{{ 'smartFleet.rules.addCheck' | transloco }}</span
                    >
                </button>
            </div>
        </section>

        <!-- Monitored checks (monochrome container, zero yellow dropzone) -->
        <section class="rounded-xl border border-zinc-200/85 bg-zinc-50/40 p-4 dark:border-zinc-800 dark:bg-zinc-950/30">
            <h3 class="text-sm font-semibold text-zinc-900 dark:text-white">
                {{ 'smartFleet.rules.monitoredTitle' | transloco }}
            </h3>
            <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{{ 'smartFleet.rules.dropHint' | transloco }}</p>
            <label
                class="mt-3 flex flex-wrap items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300"
                *ngIf="mode() !== 'asset' && testPool().length"
            >
                <span>{{ 'smartFleet.rules.testOn' | transloco }}</span>
                <div class="relative">
                    <select
                        class="fleet-select rounded-lg border border-zinc-200/90 bg-white py-1.5 pl-2.5 pr-8 text-xs font-medium text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
                        [ngModel]="testAssetId()"
                        (ngModelChange)="testAssetId.set($event)"
                    >
                        <option *ngFor="let vehicle of testPool()" [value]="vehicle._id">
                            {{ assetLabel(vehicle) }}
                        </option>
                    </select>
                    <mat-icon class="fleet-select-chevron pointer-events-none absolute right-2 top-1/2 !h-4 !w-4 -translate-y-1/2 !text-[16px] text-zinc-400">
                        expand_more
                    </mat-icon>
                </div>
            </label>
            <p
                class="mt-2 text-xs text-blue-700 dark:text-blue-300"
                *ngIf="mode() !== 'asset' && !testPool().length"
            >
                {{ 'smartFleet.rules.testNeedVehicle' | transloco }}
            </p>
            <div class="mt-3 flex flex-col gap-3">
                <p
                    *ngIf="!monitored().length"
                    class="rounded-xl border border-dashed border-zinc-300 px-3 py-8 text-center text-xs text-zinc-500 dark:border-zinc-700 dark:text-zinc-400"
                >
                    {{ 'smartFleet.rules.emptyMonitored' | transloco }}
                </p>
                <article
                    *ngFor="let card of monitored()"
                    class="rounded-xl border border-zinc-200/90 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
                >
                    <div class="flex items-start justify-between gap-2">
                        <div class="min-w-0">
                            <div class="flex flex-wrap items-center gap-2">
                                <p class="text-sm font-semibold text-zinc-900 dark:text-white">
                                    {{ 'smartFleet.checkType.' + card.check.checkType | transloco }}
                                </p>
                                <span
                                    class="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium"
                                    [ngClass]="
                                        checkAssetType(card.check) === 'driver'
                                            ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300'
                                            : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                                    "
                                >
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">
                                        {{ checkAssetType(card.check) === 'driver' ? 'badge' : 'directions_car' }}
                                    </mat-icon>
                                    {{ assetTypeLabelKey(checkAssetType(card.check)) | transloco }}
                                </span>
                            </div>
                            <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                {{ 'smartFleet.rules.kind_' + card.check.kind | transloco }}
                            </p>
                        </div>
                        <button
                            type="button"
                            (click)="removeCard(card)"
                            [matTooltip]="'smartFleet.rules.removeEndpoint' | transloco"
                            class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-rose-600 transition-colors hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
                        >
                            <mat-icon class="!h-4 !w-4 !text-[18px]">delete</mat-icon>
                        </button>
                    </div>
                    <label class="mt-3 flex flex-col gap-1" *ngIf="mode() === 'library'">
                        <span class="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{{
                            'smartFleet.rules.assignVehicle' | transloco
                        }}</span>
                        <select
                            class="fleet-select rounded-lg border border-zinc-200/90 bg-white px-2.5 py-1.5 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                            [ngModel]="card.assignAssetId"
                            (ngModelChange)="setAssignAsset(card, $event)"
                        >
                            <option value="">{{ 'smartFleet.rules.assignNone' | transloco }}</option>
                            <option *ngFor="let vehicle of vehiclesFor(card.check)" [value]="vehicle._id">
                                {{ assetLabel(vehicle) }}
                            </option>
                        </select>
                        <span class="text-xs text-zinc-500 dark:text-zinc-400" *ngIf="!vehiclesFor(card.check).length">{{
                            'smartFleet.rules.assignEmpty' | transloco
                        }}</span>
                        <span class="text-xs text-zinc-500 dark:text-zinc-400" *ngIf="vehiclesFor(card.check).length">{{
                            'smartFleet.rules.assignVehicleHint' | transloco
                        }}</span>
                    </label>

                    <p class="mt-3 text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                        {{ 'smartFleet.rules.period' | transloco }}
                    </p>
                    <div class="mt-2 flex flex-wrap gap-1.5">
                        <button
                            *ngFor="let frequency of frequencies"
                            type="button"
                            (click)="setFrequency(card, frequency)"
                            class="rounded-lg px-3 py-1 text-xs font-semibold transition-colors"
                            [ngClass]="
                                card.frequency === frequency
                                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                    : 'border border-zinc-200/90 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800'
                            "
                        >
                            {{ 'smartFleet.frequency.' + frequency | transloco }}
                        </button>
                    </div>
                    <label class="mt-2 flex flex-col gap-1" *ngIf="card.frequency === 'custom'">
                        <span class="text-xs text-zinc-500 dark:text-zinc-400">{{
                            'smartFleet.rules.intervalDaysLabel' | transloco
                        }}</span>
                        <input
                            type="number"
                            min="1"
                            max="90"
                            [ngModel]="card.intervalDays"
                            (ngModelChange)="setIntervalDays(card, $event)"
                            class="rounded-lg border border-zinc-200/90 bg-white px-3 py-1.5 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                        />
                    </label>
                    <label class="mt-2 flex flex-col gap-1" *ngIf="card.check.kind === 'threshold'">
                        <span class="text-xs text-zinc-500 dark:text-zinc-400">{{
                            thresholdLabelKey(card.check.checkType) | transloco
                        }}</span>
                        <input
                            type="number"
                            min="0"
                            max="365"
                            [ngModel]="card.thresholdDays"
                            (ngModelChange)="setThresholdDays(card, $event)"
                            class="rounded-lg border border-zinc-200/90 bg-white px-3 py-1.5 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                        />
                    </label>

                    <p class="mt-3 text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                        {{ 'smartFleet.rules.notifyVia' | transloco }}
                    </p>
                    <div class="mt-2 flex flex-wrap gap-2">
                        <button
                            *ngFor="let channel of channelOptions"
                            type="button"
                            (click)="toggleChannel(card, channel)"
                            class="inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors"
                            [ngClass]="
                                card.channels.includes(channel)
                                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                                    : 'border-zinc-200/90 bg-white text-zinc-700 hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200'
                            "
                        >
                            <span
                                class="flex h-7 w-7 shrink-0 items-center justify-center rounded-md"
                                [ngClass]="channelTone(channel, card.channels.includes(channel))"
                            >
                                <fleet-channel-icon [channel]="channel" />
                            </span>
                            {{ 'smartFleet.channel.' + channel | transloco }}
                        </button>
                    </div>
                    <label class="mt-2 flex flex-col gap-1" *ngIf="card.channels.includes('email')">
                        <span class="text-xs text-zinc-500 dark:text-zinc-400">{{
                            'smartFleet.rules.emailRecipients' | transloco
                        }}</span>
                        <input
                            type="text"
                            [ngModel]="card.emailRecipients"
                            (ngModelChange)="setEmail(card, $event)"
                            placeholder="ops@company.com"
                            class="rounded-lg border border-zinc-200/90 bg-white px-3 py-1.5 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                        />
                    </label>
                    <label class="mt-2 flex flex-col gap-1" *ngIf="card.channels.includes('sms')">
                        <span class="text-xs text-zinc-500 dark:text-zinc-400">{{
                            'smartFleet.rules.smsRecipients' | transloco
                        }}</span>
                        <input
                            type="text"
                            [ngModel]="card.smsRecipients"
                            (ngModelChange)="setSms(card, $event)"
                            placeholder="+573001112233"
                            class="rounded-lg border border-zinc-200/90 bg-white px-3 py-1.5 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                        />
                    </label>
                    <label class="mt-2 flex flex-col gap-1" *ngIf="card.channels.includes('whatsapp')">
                        <span class="text-xs text-zinc-500 dark:text-zinc-400">{{
                            'smartFleet.rules.whatsappRecipients' | transloco
                        }}</span>
                        <input
                            type="text"
                            [ngModel]="card.whatsappRecipients"
                            (ngModelChange)="setWhatsapp(card, $event)"
                            placeholder="+573001112233"
                            class="rounded-lg border border-zinc-200/90 bg-white px-3 py-1.5 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                        />
                    </label>
                    <label class="mt-2 flex flex-col gap-1" *ngIf="card.channels.includes('webhook')">
                        <span class="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                            <span>{{ 'smartFleet.rules.webhookUrl' | transloco }}</span>
                            <verifik-docs-link topic="smartFleetWebhooks" variant="inline" />
                        </span>
                        <input
                            type="url"
                            [ngModel]="card.webhookUrl"
                            (ngModelChange)="setWebhook(card, $event)"
                            placeholder="https://example.com/hooks/fleet"
                            class="rounded-lg border border-zinc-200/90 bg-white px-3 py-1.5 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                        />
                    </label>

                    <div class="mt-3 flex items-center gap-2">
                        <button
                            type="button"
                            (click)="test(card)"
                            [disabled]="!canTest(card)"
                            [matTooltip]="'smartFleet.rules.testHint' | transloco"
                            class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                        >
                            <mat-spinner
                                *ngIf="testingCheck() === card.check.checkType"
                                diameter="14"
                            ></mat-spinner>
                            {{ 'smartFleet.rules.test' | transloco }}
                        </button>
                    </div>
                    <div
                        *ngIf="testResult()?.checkType === card.check.checkType"
                        class="mt-2 rounded-lg border px-3 py-2 text-xs"
                        [ngClass]="{
                            'border-emerald-200/80 bg-emerald-50/70 text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-200': testResult()!.tone === 'ok',
                            'border-blue-200/80 bg-blue-50/70 text-blue-900 dark:border-blue-900/50 dark:bg-blue-950/40 dark:text-blue-200': testResult()!.tone === 'warn',
                            'border-rose-200/80 bg-rose-50/70 text-rose-900 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-200': testResult()!.tone === 'error'
                        }"
                    >
                        <p>{{ testResult()!.message }}</p>
                        <ul class="mt-1 flex flex-col gap-0.5" *ngIf="testResult()!.rows.length">
                            <li *ngFor="let row of testResult()!.rows">
                                <span class="font-medium">{{ row.label }}:</span> {{ row.value }}
                            </li>
                        </ul>
                    </div>
                </article>
            </div>
        </section>
    </div>
</div>
` }]
  }], () => [], { assetId: [{
    type: Input
  }], groupName: [{
    type: Input
  }], library: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FleetAssetRulesBoardComponent, { className: "FleetAssetRulesBoardComponent", filePath: "src/app/modules/smart-fleet/watch-rules/fleet-asset-rules-board.component.ts", lineNumber: 78 });
})();

// src/app/modules/smart-fleet/watch-rules/fleet-watch-rules.component.ts
var _c02 = ["ruleFormDialog"];
var _c12 = (a0) => ({ count: a0 });
var _c22 = () => ({ add: 1 });
var _c32 = (a0) => ({ checks: a0 });
var _c42 = (a0, a1) => ({ assets: a0, credits: a1 });
var _c52 = (a0, a1, a2) => ({ credits: a0, current: a1, projected: a2 });
var _c62 = () => [];
var _c7 = (a0) => ({ interval: a0 });
var _c8 = (a0) => ["/smart-fleet/assets", a0];
var _c9 = (a0, a1) => ({ "bg-zinc-100/70 dark:bg-zinc-800/60": a0, "opacity-50": a1 });
var _c10 = () => ["/smart-fleet/watch-rules"];
var _c11 = (a0) => ({ days: a0 });
function FleetWatchRulesComponent_span_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.rules().length, " ");
  }
}
function FleetWatchRulesComponent_button_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 38);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_button_27_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearTarget());
    });
    \u0275\u0275elementStart(1, "mat-icon", 39);
    \u0275\u0275text(2, "arrow_back");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "smartFleet.rules.changeTarget"));
  }
}
function FleetWatchRulesComponent_button_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 40);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_button_28_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleTargetPicker());
    });
    \u0275\u0275elementStart(1, "mat-icon", 39);
    \u0275\u0275text(2, "tune");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.showTargetPicker() ? "border-zinc-900 bg-zinc-100 text-zinc-900 dark:border-zinc-200 dark:bg-zinc-800 dark:text-white" : "border-zinc-200/90 bg-white text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800");
    \u0275\u0275attribute("aria-expanded", ctx_r1.showTargetPicker());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.tr("smartFleet.rules.configureByTarget", "Configure by target"));
  }
}
function FleetWatchRulesComponent_section_39_div_44_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 59)(1, "a", 60);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "smartFleet.rules.pickGroupEmpty"));
  }
}
function FleetWatchRulesComponent_section_39_div_44_li_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li")(1, "button", 61);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_section_39_div_44_li_3_Template_button_click_1_listener() {
      const group_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openTarget({ group: group_r7 }));
    });
    \u0275\u0275elementStart(2, "span", 62);
    \u0275\u0275element(3, "fleet-vehicle-icon", 63)(4, "span", 64);
    \u0275\u0275elementStart(5, "span", 65);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 66);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const group_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("color", ctx_r1.groupColor(group_r7));
    \u0275\u0275property("icon", ctx_r1.groupIcon(group_r7));
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r1.groupColor(group_r7));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(group_r7);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.groupSize(group_r7));
  }
}
function FleetWatchRulesComponent_section_39_div_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 55);
    \u0275\u0275template(1, FleetWatchRulesComponent_section_39_div_44_p_1_Template, 4, 3, "p", 56);
    \u0275\u0275elementStart(2, "ul", 57);
    \u0275\u0275template(3, FleetWatchRulesComponent_section_39_div_44_li_3_Template, 9, 7, "li", 58);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.groups().length);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.groups());
  }
}
function FleetWatchRulesComponent_section_39_div_45_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 59)(1, "a", 67);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(4, _c22));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "smartFleet.rules.pickAssetEmpty"));
  }
}
function FleetWatchRulesComponent_section_39_div_45_li_3_span_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 76);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const asset_r9 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.assetSecondaryLabel(asset_r9), " ");
  }
}
function FleetWatchRulesComponent_section_39_div_45_li_3_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 77);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const asset_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(asset_r9.group);
  }
}
function FleetWatchRulesComponent_section_39_div_45_li_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li")(1, "button", 68);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_section_39_div_45_li_3_Template_button_click_1_listener() {
      const asset_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openTarget({ asset: asset_r9._id }));
    });
    \u0275\u0275elementStart(2, "span", 69)(3, "mat-icon", 70);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 11)(6, "span", 71);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, FleetWatchRulesComponent_section_39_div_45_li_3_span_8_Template, 2, 1, "span", 72);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "span", 73)(10, "span", 74);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, FleetWatchRulesComponent_section_39_div_45_li_3_span_13_Template, 2, 1, "span", 75);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const asset_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", asset_r9.type === "driver" ? "text-blue-600 dark:text-blue-400" : "text-zinc-500 dark:text-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", asset_r9.type === "driver" ? "badge" : "directions_car", " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("font-mono", asset_r9.type !== "driver");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.assetPrimaryLabel(asset_r9), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.assetSecondaryLabel(asset_r9));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", asset_r9.type === "driver" ? "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300" : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 9, ctx_r1.assetTypeLabelKey(asset_r9.type === "driver" ? "driver" : "vehicle")), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", asset_r9.group);
  }
}
function FleetWatchRulesComponent_section_39_div_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 55);
    \u0275\u0275template(1, FleetWatchRulesComponent_section_39_div_45_p_1_Template, 4, 5, "p", 56);
    \u0275\u0275elementStart(2, "ul", 57);
    \u0275\u0275template(3, FleetWatchRulesComponent_section_39_div_45_li_3_Template, 14, 11, "li", 58);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.assets().length);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.assets());
  }
}
function FleetWatchRulesComponent_section_39_div_46_li_5_option_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 90);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const vehicle_r12 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("value", vehicle_r12._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.assetOptionLabel(vehicle_r12), " ");
  }
}
function FleetWatchRulesComponent_section_39_div_46_li_5_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 91);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartFleet.rules.assignEmpty"));
  }
}
function FleetWatchRulesComponent_section_39_div_46_li_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 82)(1, "div", 83)(2, "span", 84);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 85);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "select", 86);
    \u0275\u0275listener("change", function FleetWatchRulesComponent_section_39_div_46_li_5_Template_select_change_8_listener($event) {
      const rule_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.assignRule(rule_r11, $event.target.value, $event));
    });
    \u0275\u0275elementStart(9, "option", 87);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, FleetWatchRulesComponent_section_39_div_46_li_5_option_12_Template, 2, 2, "option", 88);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, FleetWatchRulesComponent_section_39_div_46_li_5_span_13_Template, 3, 3, "span", 89);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rule_r11 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 7, "smartFleet.checkType." + rule_r11.checkType));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.checkAssetTypeForType(rule_r11.checkType) === "driver" ? "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300" : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 9, ctx_r1.assetTypeLabelKey(ctx_r1.checkAssetTypeForType(rule_r11.checkType))), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.assigningRuleId() === rule_r11._id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 11, "smartFleet.rules.assignNone"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.vehiclesForRule(rule_r11));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.vehiclesForRule(rule_r11).length);
  }
}
function FleetWatchRulesComponent_section_39_div_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 78)(1, "h3", 79);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ul", 80);
    \u0275\u0275template(5, FleetWatchRulesComponent_section_39_div_46_li_5_Template, 14, 13, "li", 81);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "smartFleet.rules.boardLibraryTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.unassignedRules());
  }
}
function FleetWatchRulesComponent_section_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 41)(1, "div", 42)(2, "div")(3, "h2", 43);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 44);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 45);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275listener("click", function FleetWatchRulesComponent_section_39_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.showTargetPicker.set(false));
    });
    \u0275\u0275elementStart(11, "mat-icon", 46);
    \u0275\u0275text(12, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "div", 47)(14, "button", 48);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_section_39_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.choosePick("asset"));
    });
    \u0275\u0275elementStart(15, "mat-icon", 49);
    \u0275\u0275text(16, "directions_car");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 50);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 51);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "button", 48);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_section_39_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.choosePick("group"));
    });
    \u0275\u0275elementStart(22, "mat-icon", 49);
    \u0275\u0275text(23, "workspaces");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span", 50);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "span", 51);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "button", 52);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_section_39_Template_button_click_28_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.choosePick("fleet"));
    });
    \u0275\u0275elementStart(29, "mat-icon", 49);
    \u0275\u0275text(30, "local_shipping");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "span", 50);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span", 51);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "button", 52);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_section_39_Template_button_click_35_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.choosePick("library"));
    });
    \u0275\u0275elementStart(36, "mat-icon", 49);
    \u0275\u0275text(37, "bookmark_add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "span", 50);
    \u0275\u0275text(39);
    \u0275\u0275pipe(40, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "span", 51);
    \u0275\u0275text(42);
    \u0275\u0275pipe(43, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(44, FleetWatchRulesComponent_section_39_div_44_Template, 4, 2, "div", 53)(45, FleetWatchRulesComponent_section_39_div_45_Template, 4, 2, "div", 53)(46, FleetWatchRulesComponent_section_39_div_46_Template, 6, 4, "div", 54);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 16, "smartFleet.rules.pickTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 18, "smartFleet.rules.pickHint"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(10, 20, "smartFleet.cancel"));
    \u0275\u0275advance(5);
    \u0275\u0275property("ngClass", ctx_r1.pickKind() === "asset" ? "border-zinc-900 bg-zinc-50 dark:border-zinc-100 dark:bg-zinc-800/70" : "border-zinc-200/90 bg-white hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-600");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.tr("smartFleet.rules.scopeAssetOrDriver", "Single vehicle or driver"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.tr("smartFleet.rules.pickAssetOrDriverHint", "Target one specific vehicle or driver"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.pickKind() === "group" ? "border-zinc-900 bg-zinc-50 dark:border-zinc-100 dark:bg-zinc-800/70" : "border-zinc-200/90 bg-white hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-600");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.tr("smartFleet.rules.scopeGroup", "Fleet group"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.tr("smartFleet.rules.pickGroupAllHint", "Every vehicle and driver in the group"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.tr("smartFleet.rules.scopeFleetAll", "Entire fleet"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.tr("smartFleet.rules.pickFleetAllHint", "All vehicles and drivers (" + ctx_r1.assets().length + ")", \u0275\u0275pureFunction1(26, _c12, ctx_r1.assets().length)), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(40, 22, "smartFleet.rules.pickLibraryCard"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(43, 24, "smartFleet.rules.pickLibraryCardHint"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.pickKind() === "group");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.pickKind() === "asset");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.unassignedRules().length);
  }
}
function FleetWatchRulesComponent_section_40_article_10_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 108)(1, "mat-icon", 109);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "smartFleet.rules.blueprintsActive"), " ");
  }
}
function FleetWatchRulesComponent_section_40_article_10_ng_template_11_span_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 111);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.tr("smartFleet.rules.blueprintsRecommended", "Recommended"), " ");
  }
}
function FleetWatchRulesComponent_section_40_article_10_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, FleetWatchRulesComponent_section_40_article_10_ng_template_11_span_0_Template, 2, 1, "span", 110);
  }
  if (rf & 2) {
    const bp_r13 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("ngIf", bp_r13.featured);
  }
}
function FleetWatchRulesComponent_section_40_article_10_span_16_ng_container_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const spec_r14 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" (", spec_r14.thresholdDays, "d) ");
  }
}
function FleetWatchRulesComponent_section_40_article_10_span_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 112)(1, "mat-icon", 113);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 114);
    \u0275\u0275text(7, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 115);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275template(11, FleetWatchRulesComponent_section_40_article_10_span_16_ng_container_11_Template, 2, 1, "ng-container", 27);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const spec_r14 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.checkAssetTypeForType(spec_r14.checkType) === "driver" ? "text-blue-600 dark:text-blue-400" : "text-zinc-400 dark:text-zinc-500");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.checkAssetTypeForType(spec_r14.checkType) === "driver" ? "badge" : "directions_car", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 5, "smartFleet.checkType." + spec_r14.checkType));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 7, "smartFleet.frequency." + spec_r14.frequency), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", spec_r14.thresholdDays);
  }
}
function FleetWatchRulesComponent_section_40_article_10_button_22_mat_spinner_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 119);
  }
}
function FleetWatchRulesComponent_section_40_article_10_button_22_mat_icon_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 120);
    \u0275\u0275text(1, "bolt");
    \u0275\u0275elementEnd();
  }
}
function FleetWatchRulesComponent_section_40_article_10_button_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 116);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_section_40_article_10_button_22_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r15);
      const bp_r13 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.applyBlueprint(bp_r13));
    });
    \u0275\u0275template(1, FleetWatchRulesComponent_section_40_article_10_button_22_mat_spinner_1_Template, 1, 0, "mat-spinner", 117)(2, FleetWatchRulesComponent_section_40_article_10_button_22_mat_icon_2_Template, 2, 0, "mat-icon", 118);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const bp_r13 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.applyingBlueprintId() !== null);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.applyingBlueprintId() === bp_r13.id);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.applyingBlueprintId() !== bp_r13.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 4, "smartFleet.rules.blueprintsApply"));
  }
}
function FleetWatchRulesComponent_section_40_article_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 95)(1, "div", 96)(2, "div", 97)(3, "div", 69)(4, "span", 98)(5, "mat-icon", 99);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "h3", 100);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, FleetWatchRulesComponent_section_40_article_10_span_10_Template, 5, 3, "span", 101)(11, FleetWatchRulesComponent_section_40_article_10_ng_template_11_Template, 1, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 102);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 103);
    \u0275\u0275template(16, FleetWatchRulesComponent_section_40_article_10_span_16_Template, 12, 9, "span", 104);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 105)(18, "span", 106);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "transloco");
    \u0275\u0275pipe(21, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(22, FleetWatchRulesComponent_section_40_article_10_button_22_Template, 6, 6, "button", 107);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const bp_r13 = ctx.$implicit;
    const featuredBadge_r16 = \u0275\u0275reference(12);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(bp_r13.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 9, bp_r13.titleKey), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.isBlueprintActive(bp_r13))("ngIfElse", featuredBadge_r16);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.tr(bp_r13.bodyKey, bp_r13.bodyFallback), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", bp_r13.rules);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(20, 11, "smartFleet.channel.inApp"), " + ", \u0275\u0275pipeBind1(21, 13, "smartFleet.channel.email"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", !ctx_r1.isBlueprintActive(bp_r13));
  }
}
function FleetWatchRulesComponent_section_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 41)(1, "div", 92)(2, "div", 11)(3, "h2", 43);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 44);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 93);
    \u0275\u0275template(10, FleetWatchRulesComponent_section_40_article_10_Template, 23, 15, "article", 94);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 3, "smartFleet.rules.blueprintsTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 5, "smartFleet.rules.blueprintsSubtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.blueprints);
  }
}
function FleetWatchRulesComponent_fleet_asset_rules_board_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "fleet-asset-rules-board");
  }
}
function FleetWatchRulesComponent_fleet_asset_rules_board_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "fleet-asset-rules-board", 121);
  }
  if (rf & 2) {
    \u0275\u0275property("library", true);
  }
}
function FleetWatchRulesComponent_fleet_asset_rules_board_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "fleet-asset-rules-board", 122);
  }
  if (rf & 2) {
    const assetId_r17 = ctx.ngIf;
    \u0275\u0275property("assetId", assetId_r17);
  }
}
function FleetWatchRulesComponent_fleet_asset_rules_board_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "fleet-asset-rules-board", 123);
  }
  if (rf & 2) {
    const groupName_r18 = ctx.ngIf;
    \u0275\u0275property("groupName", groupName_r18);
  }
}
function FleetWatchRulesComponent_div_47_button_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 154);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_47_button_26_Template_button_click_0_listener() {
      const scope_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setScope(scope_r21));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const scope_r21 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r1.draft().scope === scope_r21 ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "border border-zinc-200/90 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.scopeOptionLabel(scope_r21), " ");
  }
}
function FleetWatchRulesComponent_div_47_label_28_option_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 157);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const asset_r23 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngValue", asset_r23._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.assetOptionLabel(asset_r23), " ");
  }
}
function FleetWatchRulesComponent_div_47_label_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 155)(1, "span", 142);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "select", 156);
    \u0275\u0275listener("ngModelChange", function FleetWatchRulesComponent_div_47_label_28_Template_select_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setField("asset", $event));
    });
    \u0275\u0275elementStart(4, "option", 157);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, FleetWatchRulesComponent_div_47_label_28_option_7_Template, 2, 2, "option", 158);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.tr("smartFleet.rules.scopeAssetOrDriver", "Single vehicle or driver"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r1.draft().asset);
    \u0275\u0275advance();
    \u0275\u0275property("ngValue", void 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 5, "smartFleet.rules.selectAsset"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.assets());
  }
}
function FleetWatchRulesComponent_div_47_label_29_option_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 157);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r25 = ctx.$implicit;
    \u0275\u0275property("ngValue", group_r25);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", group_r25, " ");
  }
}
function FleetWatchRulesComponent_div_47_label_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 155)(1, "span", 142);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "select", 159);
    \u0275\u0275listener("ngModelChange", function FleetWatchRulesComponent_div_47_label_29_Template_select_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setField("group", $event));
    });
    \u0275\u0275elementStart(5, "option", 157);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, FleetWatchRulesComponent_div_47_label_29_option_8_Template, 2, 2, "option", 158);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 5, "smartFleet.rules.group"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.draft().group);
    \u0275\u0275advance();
    \u0275\u0275property("ngValue", void 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 7, "smartFleet.rules.selectGroup"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.groups());
  }
}
function FleetWatchRulesComponent_div_47_button_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 160);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_47_button_38_Template_button_click_0_listener() {
      const check_r27 = \u0275\u0275restoreView(_r26).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectCheck(check_r27.checkType));
    });
    \u0275\u0275elementStart(1, "div", 161)(2, "span", 84);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 162)(6, "mat-icon", 163);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "span", 164);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const check_r27 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", !ctx_r1.isCheckCompatibleWithSelectedAsset(check_r27))("ngClass", ctx_r1.draft().checkType === check_r27.checkType ? "border-zinc-900 bg-zinc-50 ring-1 ring-zinc-900/10 dark:border-zinc-100 dark:bg-zinc-800/70" : "border-zinc-200/90 bg-white hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-600");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 7, "smartFleet.checkType." + check_r27.checkType));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.checkAssetType(check_r27) === "driver" ? "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300" : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.checkAssetType(check_r27) === "driver" ? "badge" : "directions_car", " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 9, ctx_r1.assetTypeLabelKey(ctx_r1.checkAssetType(check_r27))), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 11, "smartFleet.rules.kind_" + check_r27.kind));
  }
}
function FleetWatchRulesComponent_div_47_div_39_p_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 169)(1, "span", 170);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const condition_r28 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 2, "smartFleet.rules.conditionWatches"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 4, condition_r28.watchLabelKey), " ");
  }
}
function FleetWatchRulesComponent_div_47_div_39_p_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 171);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "smartFleet.rules.apiRequestShared", \u0275\u0275pureFunction1(4, _c32, ctx_r1.sharedCheckLabels(ctx_r1.selectedCheck().sharedWith))), " ");
  }
}
function FleetWatchRulesComponent_div_47_div_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 165)(1, "p", 142);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 166);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, FleetWatchRulesComponent_div_47_div_39_p_7_Template, 6, 6, "p", 167)(8, FleetWatchRulesComponent_div_47_div_39_p_8_Template, 3, 6, "p", 168);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_7_0;
    const condition_r28 = ctx.ngIf;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, "smartFleet.rules.conditionTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 6, condition_r28.summaryKey), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", condition_r28.watchLabelKey);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_7_0 = ctx_r1.selectedCheck()) == null ? null : tmp_7_0.sharedWith == null ? null : tmp_7_0.sharedWith.length);
  }
}
function FleetWatchRulesComponent_div_47_button_50_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 172);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_47_button_50_Template_button_click_0_listener() {
      const frequency_r30 = \u0275\u0275restoreView(_r29).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setFrequency(frequency_r30));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const frequency_r30 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r1.draft().frequency === frequency_r30 ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "border border-zinc-200/90 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "smartFleet.frequency." + frequency_r30), " ");
  }
}
function FleetWatchRulesComponent_div_47_label_51_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 173)(1, "span", 142);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 174);
    \u0275\u0275listener("ngModelChange", function FleetWatchRulesComponent_div_47_label_51_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r31);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setField("intervalDays", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 59);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "smartFleet.rules.intervalDaysLabel"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.draft().intervalDays);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 5, "smartFleet.rules.intervalDaysHint"));
  }
}
function FleetWatchRulesComponent_div_47_label_52_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 155)(1, "span", 142);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 175);
    \u0275\u0275listener("ngModelChange", function FleetWatchRulesComponent_div_47_label_52_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r32);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setField("thresholdDays", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 59);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, ctx_r1.thresholdLabelKey()));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.draft().thresholdDays);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 5, "smartFleet.rules.thresholdHintSpecific"));
  }
}
function FleetWatchRulesComponent_div_47_div_53_li_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 180)(1, "span", 181);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const run_r33 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", run_r33.index, ".");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(4, 2, run_r33.at, "medium"), " ");
  }
}
function FleetWatchRulesComponent_div_47_div_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 176)(1, "h4", 177);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ol", 178);
    \u0275\u0275template(5, FleetWatchRulesComponent_div_47_div_53_li_5_Template, 5, 5, "li", 179);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "smartFleet.rules.draftNextRuns"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.draftNextRuns());
  }
}
function FleetWatchRulesComponent_div_47_button_59_Template(rf, ctx) {
  if (rf & 1) {
    const _r34 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 182);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_47_button_59_Template_button_click_0_listener() {
      const channel_r35 = \u0275\u0275restoreView(_r34).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleChannel(channel_r35));
    });
    \u0275\u0275elementStart(1, "span", 183);
    \u0275\u0275element(2, "fleet-channel-icon", 184);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const channel_r35 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r1.isChannelSelected(channel_r35) ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900" : "border-zinc-200/90 bg-white text-zinc-700 hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.channelTone(channel_r35, ctx_r1.isChannelSelected(channel_r35)));
    \u0275\u0275advance();
    \u0275\u0275property("channel", channel_r35);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 4, "smartFleet.channel." + channel_r35), " ");
  }
}
function FleetWatchRulesComponent_div_47_label_61_Template(rf, ctx) {
  if (rf & 1) {
    const _r36 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 155)(1, "span", 142);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 185);
    \u0275\u0275listener("ngModelChange", function FleetWatchRulesComponent_div_47_label_61_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r36);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setField("emailRecipients", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 59);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "smartFleet.rules.emailRecipients"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.draft().emailRecipients);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 5, "smartFleet.rules.emailHint"));
  }
}
function FleetWatchRulesComponent_div_47_label_62_Template(rf, ctx) {
  if (rf & 1) {
    const _r37 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 155)(1, "span", 142);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 186);
    \u0275\u0275listener("ngModelChange", function FleetWatchRulesComponent_div_47_label_62_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r37);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setField("smsRecipients", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 59);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "smartFleet.rules.smsRecipients"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.draft().smsRecipients);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 5, "smartFleet.rules.smsHint"));
  }
}
function FleetWatchRulesComponent_div_47_label_63_Template(rf, ctx) {
  if (rf & 1) {
    const _r38 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 155)(1, "span", 142);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 187);
    \u0275\u0275listener("ngModelChange", function FleetWatchRulesComponent_div_47_label_63_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r38);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setField("whatsappRecipients", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 59);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "smartFleet.rules.whatsappRecipients"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.draft().whatsappRecipients);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 5, "smartFleet.rules.whatsappHint"));
  }
}
function FleetWatchRulesComponent_div_47_label_64_Template(rf, ctx) {
  if (rf & 1) {
    const _r39 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 188)(1, "span", 189)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "verifik-docs-link", 190);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "input", 191);
    \u0275\u0275listener("ngModelChange", function FleetWatchRulesComponent_div_47_label_64_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r39);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setField("webhookUrl", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 59);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 3, "smartFleet.rules.webhookUrl"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ctx_r1.draft().webhookUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 5, "smartFleet.rules.webhookHint"), " ");
  }
}
function FleetWatchRulesComponent_div_47_div_65_mat_spinner_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 119);
  }
}
function FleetWatchRulesComponent_div_47_div_65_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "p", 194);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "number");
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 195);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "number");
    \u0275\u0275pipe(8, "number");
    \u0275\u0275pipe(9, "number");
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const data_r40 = ctx.ngIf;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(4, 5, "smartFleet.rules.estimateSummary", \u0275\u0275pureFunction2(20, _c42, data_r40.scope.assetCount, \u0275\u0275pipeBind2(3, 2, data_r40.rule.totalCredits, "1.0-2"))), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(10, 17, "smartFleet.rules.estimateFleetTotal", \u0275\u0275pureFunction3(23, _c52, \u0275\u0275pipeBind2(7, 8, data_r40.projectedFleetMonthly, "1.0-2"), \u0275\u0275pipeBind2(8, 11, data_r40.currentFleetMonthly.totalCredits, "1.0-2"), \u0275\u0275pipeBind2(9, 14, data_r40.projectedFleetMonthly, "1.0-2"))), " ");
  }
}
function FleetWatchRulesComponent_div_47_div_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 192)(1, "div", 83)(2, "mat-icon", 193);
    \u0275\u0275text(3, "calculate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 84);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, FleetWatchRulesComponent_div_47_div_65_mat_spinner_7_Template, 1, 0, "mat-spinner", 117);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, FleetWatchRulesComponent_div_47_div_65_ng_container_8_Template, 11, 27, "ng-container", 27);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 3, "smartFleet.rules.estimateTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.isEstimating());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.estimate());
  }
}
function FleetWatchRulesComponent_div_47_mat_spinner_71_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 119);
  }
}
function FleetWatchRulesComponent_div_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 124)(1, "div", 125)(2, "div", 126)(3, "span", 127)(4, "mat-icon", 99);
    \u0275\u0275text(5, "tune");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 11)(7, "h2", 128);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 129);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "button", 130);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_47_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeRuleForm());
    });
    \u0275\u0275elementStart(15, "mat-icon", 46);
    \u0275\u0275text(16, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 131)(18, "div")(19, "h3", 43);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 132);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 133);
    \u0275\u0275template(26, FleetWatchRulesComponent_div_47_button_26_Template, 2, 2, "button", 134);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 135);
    \u0275\u0275template(28, FleetWatchRulesComponent_div_47_label_28_Template, 8, 7, "label", 136)(29, FleetWatchRulesComponent_div_47_label_29_Template, 9, 9, "label", 136);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 137)(31, "h3", 43);
    \u0275\u0275text(32);
    \u0275\u0275pipe(33, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "span", 132);
    \u0275\u0275text(35);
    \u0275\u0275pipe(36, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "div", 138);
    \u0275\u0275template(38, FleetWatchRulesComponent_div_47_button_38_Template, 13, 13, "button", 139);
    \u0275\u0275elementEnd();
    \u0275\u0275template(39, FleetWatchRulesComponent_div_47_div_39_Template, 9, 8, "div", 140);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "div", 137)(41, "h3", 43);
    \u0275\u0275text(42);
    \u0275\u0275pipe(43, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "div", 141)(45, "div")(46, "span", 142);
    \u0275\u0275text(47);
    \u0275\u0275pipe(48, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "div", 133);
    \u0275\u0275template(50, FleetWatchRulesComponent_div_47_button_50_Template, 3, 4, "button", 143);
    \u0275\u0275elementEnd();
    \u0275\u0275template(51, FleetWatchRulesComponent_div_47_label_51_Template, 8, 7, "label", 144);
    \u0275\u0275elementEnd();
    \u0275\u0275template(52, FleetWatchRulesComponent_div_47_label_52_Template, 8, 7, "label", 136);
    \u0275\u0275elementEnd();
    \u0275\u0275template(53, FleetWatchRulesComponent_div_47_div_53_Template, 6, 4, "div", 145);
    \u0275\u0275elementStart(54, "div", 146)(55, "span", 142);
    \u0275\u0275text(56);
    \u0275\u0275pipe(57, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "div", 147);
    \u0275\u0275template(59, FleetWatchRulesComponent_div_47_button_59_Template, 5, 6, "button", 148);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(60, "div", 135);
    \u0275\u0275template(61, FleetWatchRulesComponent_div_47_label_61_Template, 8, 7, "label", 136)(62, FleetWatchRulesComponent_div_47_label_62_Template, 8, 7, "label", 136)(63, FleetWatchRulesComponent_div_47_label_63_Template, 8, 7, "label", 136)(64, FleetWatchRulesComponent_div_47_label_64_Template, 10, 7, "label", 149);
    \u0275\u0275elementEnd();
    \u0275\u0275template(65, FleetWatchRulesComponent_div_47_div_65_Template, 9, 5, "div", 150);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "div", 151)(67, "button", 152);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_47_Template_button_click_67_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeRuleForm());
    });
    \u0275\u0275text(68);
    \u0275\u0275pipe(69, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "button", 153);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_47_Template_button_click_70_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275template(71, FleetWatchRulesComponent_div_47_mat_spinner_71_Template, 1, 0, "mat-spinner", 117);
    \u0275\u0275elementStart(72, "span");
    \u0275\u0275text(73);
    \u0275\u0275pipe(74, "transloco");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_13_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 29, ctx_r1.formTitleKey()), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 31, "smartFleet.rules.subtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(14, 33, "smartFleet.cancel"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 35, "smartFleet.rules.stepWho"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(24, 37, "smartFleet.rules.scope"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.scopes);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.draft().scope === "asset");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.draft().scope === "group");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(33, 39, "smartFleet.rules.stepWhat"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(36, 41, "smartFleet.rules.checkType"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.availableChecks());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_13_0 = ctx_r1.selectedCheck()) == null ? null : tmp_13_0.condition);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(43, 43, "smartFleet.rules.stepWhen"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(48, 45, "smartFleet.rules.frequency"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.frequencies);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.draft().frequency === "custom");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.needsThreshold());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.draft().checkType);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(57, 47, "smartFleet.rules.channels"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.channelOptions);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.isChannelSelected("email"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isChannelSelected("sms"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isChannelSelected("whatsapp"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isChannelSelected("webhook"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.draft().checkType);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(69, 49, "smartFleet.cancel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.canSave() || ctx_r1.isSaving());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isSaving());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(74, 51, "smartFleet.rules.save"));
  }
}
function FleetWatchRulesComponent_div_48_span_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 208);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const channel_r42 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartFleet.channel." + channel_r42));
  }
}
function FleetWatchRulesComponent_div_48_p_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 209);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r43 = ctx.ngIf;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(2, 2, "smartFleet.rules.affectsCount", \u0275\u0275pureFunction1(8, _c12, data_r43.assetCount)), " \xB7 ", \u0275\u0275pipeBind2(3, 5, "smartFleet.rules.intervalNote", \u0275\u0275pureFunction1(10, _c7, ctx_r1.intervalLabel(data_r43.intervalMs))), " ");
  }
}
function FleetWatchRulesComponent_div_48_div_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 210);
    \u0275\u0275element(1, "div", 211)(2, "div", 211)(3, "div", 212);
    \u0275\u0275elementEnd();
  }
}
function FleetWatchRulesComponent_div_48_ol_56_li_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 215)(1, "span", 216);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 217);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const run_r44 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(run_r44.index);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 2, run_r44.at, "medium"));
  }
}
function FleetWatchRulesComponent_div_48_ol_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ol", 213);
    \u0275\u0275template(1, FleetWatchRulesComponent_div_48_ol_56_li_1_Template, 6, 5, "li", 214);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.schedule().nextRuns);
  }
}
function FleetWatchRulesComponent_div_48_p_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 209);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.rules.noUpcoming"), " ");
  }
}
function FleetWatchRulesComponent_div_48_div_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 210);
    \u0275\u0275element(1, "div", 211)(2, "div", 211)(3, "div", 212);
    \u0275\u0275elementEnd();
  }
}
function FleetWatchRulesComponent_div_48_ul_63_li_1_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 223);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const asset_r45 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(asset_r45.nickname);
  }
}
function FleetWatchRulesComponent_div_48_ul_63_li_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 219)(1, "a", 220);
    \u0275\u0275text(2);
    \u0275\u0275template(3, FleetWatchRulesComponent_div_48_ul_63_li_1_span_3_Template, 2, 1, "span", 221);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 222);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const asset_r45 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(9, _c8, asset_r45.assetId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.upcomingAssetLabel(asset_r45), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", asset_r45.nickname && asset_r45.plate);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(asset_r45.nextCheckAt ? \u0275\u0275pipeBind2(6, 4, asset_r45.nextCheckAt, "short") : \u0275\u0275pipeBind1(7, 7, "smartFleet.rules.dueSoon"));
  }
}
function FleetWatchRulesComponent_div_48_ul_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 213);
    \u0275\u0275template(1, FleetWatchRulesComponent_div_48_ul_63_li_1_Template, 8, 11, "li", 218);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.schedule().upcomingAssets);
  }
}
function FleetWatchRulesComponent_div_48_p_64_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 209);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.rules.noUpcoming"), " ");
  }
}
function FleetWatchRulesComponent_div_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r41 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 41)(1, "div", 92)(2, "div", 11)(3, "div", 83)(4, "h2", 43);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 85);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "p", 195);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 196)(14, "button", 197);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_48_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r41);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.editFromDetail());
    });
    \u0275\u0275elementStart(15, "mat-icon", 46);
    \u0275\u0275text(16, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 198);
    \u0275\u0275pipe(20, "transloco");
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_48_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r41);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDetail());
    });
    \u0275\u0275elementStart(21, "mat-icon", 46);
    \u0275\u0275text(22, "close");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(23, "div", 199)(24, "div")(25, "span", 142);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "p", 200);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div")(31, "span", 142);
    \u0275\u0275text(32);
    \u0275\u0275pipe(33, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "p", 200);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div")(37, "span", 142);
    \u0275\u0275text(38);
    \u0275\u0275pipe(39, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "p", 201);
    \u0275\u0275template(41, FleetWatchRulesComponent_div_48_span_41_Template, 3, 3, "span", 202);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "div")(43, "span", 142);
    \u0275\u0275text(44);
    \u0275\u0275pipe(45, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "p", 203);
    \u0275\u0275text(47);
    \u0275\u0275pipe(48, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(49, FleetWatchRulesComponent_div_48_p_49_Template, 4, 12, "p", 204);
    \u0275\u0275elementStart(50, "div", 205)(51, "div")(52, "h3", 177);
    \u0275\u0275text(53);
    \u0275\u0275pipe(54, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(55, FleetWatchRulesComponent_div_48_div_55_Template, 4, 0, "div", 206)(56, FleetWatchRulesComponent_div_48_ol_56_Template, 2, 1, "ol", 207)(57, FleetWatchRulesComponent_div_48_p_57_Template, 3, 3, "p", 204);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "div")(59, "h3", 177);
    \u0275\u0275text(60);
    \u0275\u0275pipe(61, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(62, FleetWatchRulesComponent_div_48_div_62_Template, 4, 0, "div", 206)(63, FleetWatchRulesComponent_div_48_ul_63_Template, 2, 1, "ul", 207)(64, FleetWatchRulesComponent_div_48_p_64_Template, 3, 3, "p", 204);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_20_0;
    let tmp_21_0;
    let tmp_24_0;
    let tmp_25_0;
    const rule_r46 = ctx.ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 25, "smartFleet.rules.details"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.checkAssetTypeForType(rule_r46.checkType) === "driver" ? "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300" : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 27, ctx_r1.assetTypeLabelKey(ctx_r1.checkAssetTypeForType(rule_r46.checkType))), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate3(" ", \u0275\u0275pipeBind1(12, 29, "smartFleet.checkType." + rule_r46.checkType), " \xB7 ", ctx_r1.scopeLabel(rule_r46), " \xB7 ", ctx_r1.frequencyLabel(rule_r46), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 31, "smartFleet.rules.edit"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(20, 33, "smartFleet.cancel"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(27, 35, "smartFleet.rules.scope"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.scopeLabel(rule_r46));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(33, 37, "smartFleet.rules.frequency"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.frequencyLabel(rule_r46), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(39, 39, "smartFleet.rules.channels"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", rule_r46.channels || \u0275\u0275pureFunction0(50, _c62));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(45, 41, "smartFleet.rules.lastTriggered"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", rule_r46.lastTriggeredAt ? \u0275\u0275pipeBind2(48, 43, rule_r46.lastTriggeredAt, "medium") : "\u2014", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.schedule());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(54, 46, "smartFleet.rules.nextRuns"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.isLoadingSchedule());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoadingSchedule() && ((tmp_20_0 = ctx_r1.schedule()) == null ? null : tmp_20_0.nextRuns == null ? null : tmp_20_0.nextRuns.length));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoadingSchedule() && !((tmp_21_0 = ctx_r1.schedule()) == null ? null : tmp_21_0.nextRuns == null ? null : tmp_21_0.nextRuns.length));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(61, 48, "smartFleet.rules.upcomingVehicles"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.isLoadingSchedule());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoadingSchedule() && ((tmp_24_0 = ctx_r1.schedule()) == null ? null : tmp_24_0.upcomingAssets == null ? null : tmp_24_0.upcomingAssets.length));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoadingSchedule() && !((tmp_25_0 = ctx_r1.schedule()) == null ? null : tmp_25_0.upcomingAssets == null ? null : tmp_25_0.upcomingAssets.length));
  }
}
function FleetWatchRulesComponent_div_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 224);
    \u0275\u0275element(1, "div", 225)(2, "div", 226)(3, "div", 226)(4, "div", 226);
    \u0275\u0275elementEnd();
  }
}
function FleetWatchRulesComponent_div_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 227)(1, "div", 228)(2, "mat-icon", 229);
    \u0275\u0275text(3, "rule");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 230);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 1, "smartFleet.rules.empty"), " ");
  }
}
function FleetWatchRulesComponent_div_52_tr_21_span_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 59);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rule_r48 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, "smartFleet.rules.thresholdSummary", \u0275\u0275pureFunction1(4, _c11, rule_r48.thresholdDays)));
  }
}
function FleetWatchRulesComponent_div_52_tr_21_span_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 248);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const channel_r49 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartFleet.channel." + channel_r49));
  }
}
function FleetWatchRulesComponent_div_52_tr_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r47 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 237);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_52_tr_21_Template_tr_click_0_listener() {
      const rule_r48 = \u0275\u0275restoreView(_r47).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openDetail(rule_r48));
    });
    \u0275\u0275elementStart(1, "td", 238)(2, "div", 83)(3, "span", 239);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 85)(7, "mat-icon", 109);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, FleetWatchRulesComponent_div_52_tr_21_span_11_Template, 3, 6, "span", 56);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "td", 238)(13, "a", 240);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_52_tr_21_Template_a_click_13_listener($event) {
      \u0275\u0275restoreView(_r47);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "td", 241);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td", 238);
    \u0275\u0275template(18, FleetWatchRulesComponent_div_52_tr_21_span_18_Template, 3, 3, "span", 242);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "td", 243);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "td", 238)(23, "div", 244)(24, "button", 245);
    \u0275\u0275pipe(25, "transloco");
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_52_tr_21_Template_button_click_24_listener($event) {
      const rule_r48 = \u0275\u0275restoreView(_r47).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.openTarget(ctx_r1.targetQuery(rule_r48));
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(26, "mat-icon", 246);
    \u0275\u0275text(27, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "button", 245);
    \u0275\u0275pipe(29, "transloco");
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_52_tr_21_Template_button_click_28_listener($event) {
      const rule_r48 = \u0275\u0275restoreView(_r47).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleRule(rule_r48, $event));
    });
    \u0275\u0275elementStart(30, "mat-icon", 246);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "button", 247);
    \u0275\u0275pipe(33, "transloco");
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_52_tr_21_Template_button_click_32_listener($event) {
      const rule_r48 = \u0275\u0275restoreView(_r47).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.deleteRule(rule_r48, $event));
    });
    \u0275\u0275elementStart(34, "mat-icon", 246);
    \u0275\u0275text(35, "delete");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_4_0;
    const rule_r48 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(29, _c9, ((tmp_4_0 = ctx_r1.detailRule()) == null ? null : tmp_4_0._id) === rule_r48._id, !rule_r48.isActive));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 16, "smartFleet.checkType." + rule_r48.checkType));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.checkAssetTypeForType(rule_r48.checkType) === "driver" ? "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300" : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.checkAssetTypeForType(rule_r48.checkType) === "driver" ? "badge" : "directions_car", " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 18, ctx_r1.assetTypeLabelKey(ctx_r1.checkAssetTypeForType(rule_r48.checkType))), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", rule_r48.thresholdDays);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(32, _c10))("queryParams", ctx_r1.targetQuery(rule_r48));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.scopeLabel(rule_r48));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.frequencyLabel(rule_r48), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", rule_r48.channels);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", rule_r48.lastTriggeredAt ? \u0275\u0275pipeBind2(21, 20, rule_r48.lastTriggeredAt, "short") : "\u2014", " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(25, 23, "smartFleet.rules.edit"));
    \u0275\u0275advance(4);
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(29, 25, rule_r48.isActive ? "smartFleet.rules.pause" : "smartFleet.rules.resume"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(rule_r48.isActive ? "pause" : "play_arrow");
    \u0275\u0275advance();
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(33, 27, "smartFleet.rules.delete"));
  }
}
function FleetWatchRulesComponent_div_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 231)(1, "table", 232)(2, "thead")(3, "tr", 233)(4, "th", 234);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th", 234);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 234);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th", 234);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 234);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275element(19, "th", 234);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "tbody", 235);
    \u0275\u0275template(21, FleetWatchRulesComponent_div_52_tr_21_Template, 36, 33, "tr", 236);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 6, "smartFleet.rules.check"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 8, "smartFleet.rules.scope"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 10, "smartFleet.rules.frequency"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 12, "smartFleet.rules.channels"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 14, "smartFleet.rules.lastTriggered"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r1.rules());
  }
}
var POLICY_BLUEPRINTS = [
  {
    id: "ride_hailing",
    titleKey: "smartFleet.rules.blueprintsRideHailingTitle",
    bodyKey: "smartFleet.rules.blueprintsRideHailingDesc",
    bodyFallback: "Weekly Mandatory Insurance (SOAT), Technical Inspection (RTM), Traffic Fines, and Driver License checks (30-day alert).",
    icon: "local_taxi",
    featured: true,
    rules: [
      { checkType: "soat", frequency: "weekly", thresholdDays: 30, kind: "threshold" },
      { checkType: "rtm", frequency: "weekly", thresholdDays: 30, kind: "threshold" },
      { checkType: "comparendos", frequency: "weekly", kind: "delta" },
      { checkType: "driver_license", frequency: "weekly", thresholdDays: 30, kind: "threshold" }
    ]
  },
  {
    id: "last_mile",
    titleKey: "smartFleet.rules.blueprintsLastMileTitle",
    bodyKey: "smartFleet.rules.blueprintsLastMileDesc",
    bodyFallback: "Weekly SOAT and RTM (15-day notice) plus Traffic Fines and Driver Fines delta monitoring to prevent delivery holds.",
    icon: "two_wheeler",
    rules: [
      { checkType: "soat", frequency: "weekly", thresholdDays: 15, kind: "threshold" },
      { checkType: "rtm", frequency: "weekly", thresholdDays: 15, kind: "threshold" },
      { checkType: "comparendos", frequency: "weekly", kind: "delta" },
      { checkType: "driver_fines", frequency: "weekly", kind: "delta" }
    ]
  },
  {
    id: "executive_audit",
    titleKey: "smartFleet.rules.blueprintsExecutiveTitle",
    bodyKey: "smartFleet.rules.blueprintsExecutiveDesc",
    bodyFallback: "Full vehicle and driver compliance covering SOAT, RTM, Driver License, plus monthly Ownership and Vehicle Claims audits.",
    icon: "verified_user",
    rules: [
      { checkType: "soat", frequency: "weekly", thresholdDays: 30, kind: "threshold" },
      { checkType: "rtm", frequency: "weekly", thresholdDays: 30, kind: "threshold" },
      { checkType: "driver_license", frequency: "weekly", thresholdDays: 30, kind: "threshold" },
      { checkType: "ownership", frequency: "monthly", kind: "delta" },
      { checkType: "claims", frequency: "monthly", kind: "delta" }
    ]
  }
];
var EMPTY_DRAFT = {
  scope: "fleet",
  frequency: "weekly",
  intervalDays: 3,
  channels: ["email", "inApp"],
  emailRecipients: "",
  smsRecipients: "",
  whatsappRecipients: ""
};
var FREQUENCY_DAYS = {
  daily: 1,
  weekly: 7,
  biweekly: 14,
  monthly: 30
};
var MS_PER_DAY = 24 * 60 * 60 * 1e3;
var FleetWatchRulesComponent = class _FleetWatchRulesComponent {
  groupColor(name) {
    return this.savedGroups().find((group) => group.name === name)?.color || FLEET_GROUP_COLOR_DEFAULT;
  }
  groupIcon(name) {
    return this.savedGroups().find((group) => group.name === name)?.icon || FLEET_GROUP_ICON_DEFAULT;
  }
  channelTone(channel, selected) {
    return selected ? "bg-white/15 text-white dark:bg-zinc-900/15 dark:text-zinc-900" : fleetChannelTone(channel);
  }
  constructor() {
    this._fleetService = inject(SmartFleetService);
    this._authGate = inject(AuthRequiredGateService);
    this._transloco = inject(TranslocoService);
    this._snackBar = inject(MatSnackBar);
    this._confirm = inject(FuseConfirmationService);
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._destroyRef = inject(DestroyRef);
    this._lastSandboxRevision = 0;
    this._viewReady = signal(false);
    this._ruleBackdrop = new FleetDialogBackdropTracker();
    this.rules = this._fleetService.watchRules;
    this.isLoading = this._fleetService.isLoadingRules;
    this.availableChecks = signal([]);
    this.assets = signal([]);
    this.savedGroups = signal([]);
    this.groups = computed(() => {
      const names = new Set(this.savedGroups().map((group) => group.name));
      for (const asset of this.assets()) {
        if (asset.group)
          names.add(asset.group);
      }
      return [...names].sort((left, right) => left.localeCompare(right));
    });
    this.blueprints = POLICY_BLUEPRINTS;
    this.applyingBlueprintId = signal(null);
    this.frequencies = [
      "daily",
      "weekly",
      "biweekly",
      "monthly",
      "custom"
    ];
    this.channelOptions = ["email", "webhook", "inApp", "sms", "whatsapp"];
    this.scopes = ["fleet", "group", "asset"];
    this.showForm = signal(false);
    this.showTargetPicker = signal(false);
    this.composeAssetId = signal(null);
    this.composeGroup = signal(null);
    this.composeFleet = signal(false);
    this.composeLibrary = signal(false);
    this.composing = computed(() => Boolean(this.composeAssetId() || this.composeGroup() || this.composeFleet() || this.composeLibrary()));
    this.assigningRuleId = signal(null);
    this.pickKind = signal(null);
    this.isSaving = signal(false);
    this.editingRuleId = signal(null);
    this.draft = signal(__spreadValues({}, EMPTY_DRAFT));
    this.estimate = signal(null);
    this.isEstimating = signal(false);
    this.detailRule = signal(null);
    this.schedule = signal(null);
    this.isLoadingSchedule = signal(false);
    this.selectedCheck = computed(() => this.availableChecks().find((check) => check.checkType === this.draft().checkType));
    this.selectedFormAsset = computed(() => {
      const assetId = this.draft().asset;
      return assetId ? this.assets().find((entry) => entry._id === assetId) ?? null : null;
    });
    this.selectedAssetResolvedPath = computed(() => {
      const draft = this.draft();
      if (draft.scope !== "asset" || !draft.asset)
        return null;
      const asset = this.assets().find((entry) => entry._id === draft.asset);
      if (!asset || asset.type === "driver")
        return null;
      const hasPlatePath = Boolean(asset.plate?.trim() && asset.ownerDocumentType?.trim() && asset.ownerDocumentNumber?.trim());
      if (hasPlatePath)
        return "plate";
      if (asset.vin?.trim())
        return "vin";
      return null;
    });
    this.needsThreshold = computed(() => this.selectedCheck()?.kind === "threshold");
    this.thresholdLabelKey = computed(() => {
      const checkType = this.selectedCheck()?.checkType;
      if (checkType === "soat")
        return "smartFleet.rules.thresholdDaysSoat";
      if (checkType === "rtm")
        return "smartFleet.rules.thresholdDaysRtm";
      if (checkType === "driver_license")
        return "smartFleet.rules.thresholdDaysDriverLicense";
      return "smartFleet.rules.thresholdDays";
    });
    this.formTitleKey = computed(() => this.editingRuleId() ? "smartFleet.rules.editRule" : "smartFleet.rules.addRule");
    this.canSave = computed(() => {
      const draft = this.draft();
      if (!draft.checkType)
        return false;
      if (draft.scope === "asset" && !draft.asset)
        return false;
      if (draft.scope === "group" && !draft.group)
        return false;
      if (draft.frequency === "custom") {
        const days = Number(draft.intervalDays);
        if (!Number.isFinite(days) || days < 1 || days > 90)
          return false;
      }
      return true;
    });
    this.draftNextRuns = computed(() => {
      const draft = this.draft();
      const presetDays = draft.frequency === "custom" ? null : FREQUENCY_DAYS[draft.frequency];
      const days = draft.frequency === "custom" ? Math.max(1, Number(draft.intervalDays) || 7) : presetDays ?? 7;
      const intervalMs = days * MS_PER_DAY;
      const anchor = Date.now();
      return Array.from({ length: 10 }, (_, index) => ({
        index: index + 1,
        at: new Date(anchor + index * intervalMs)
      }));
    });
    effect(() => {
      const revision = this._fleetService.sandboxRevision();
      if (revision > 0 && revision !== this._lastSandboxRevision) {
        this._lastSandboxRevision = revision;
        this._reloadFromSandbox();
      }
    });
    effect(() => {
      const ready = this._viewReady();
      const open = this.showForm();
      if (!ready)
        return;
      syncModalDialog(this._ruleFormDialog?.nativeElement, open);
    });
  }
  ngAfterViewInit() {
    this._viewReady.set(true);
  }
  ngOnInit() {
    this._route.queryParamMap.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((params) => {
      const editing = Boolean(params.get("edit"));
      this.composeAssetId.set(editing ? null : params.get("asset"));
      this.composeGroup.set(editing || params.get("asset") ? null : params.get("group"));
      const bare = !editing && !params.get("asset") && !params.get("group");
      this.composeFleet.set(bare && params.get("scope") === "fleet");
      this.composeLibrary.set(bare && params.get("scope") === "library");
      if (this.composing())
        this.showForm.set(false);
    });
    this._authGate.runWithAuthOrDialog({
      onAuthenticated: () => this._load(),
      panelClass: "auth-required-dialog"
    });
  }
  isBlueprintActive(blueprint) {
    const activeFleetChecks = new Set(this.rules().filter((rule) => this._isFleetWideActiveRule(rule)).map((rule) => rule.checkType));
    return blueprint.rules.every((spec) => activeFleetChecks.has(spec.checkType));
  }
  applyBlueprint(blueprint) {
    return __async(this, null, function* () {
      if (this.applyingBlueprintId())
        return;
      const activeFleetChecks = new Set(this.rules().filter((rule) => this._isFleetWideActiveRule(rule)).map((rule) => rule.checkType));
      const missing = blueprint.rules.filter((spec) => !activeFleetChecks.has(spec.checkType));
      if (!missing.length)
        return;
      this.applyingBlueprintId.set(blueprint.id);
      try {
        let catalog = this.availableChecks();
        if (!catalog.length) {
          const checksResponse = yield firstValueFrom(this._fleetService.getAvailableChecks("co"));
          catalog = checksResponse.data?.checks ?? [];
          this.availableChecks.set(catalog);
        }
        const requests = missing.map((spec) => {
          const checkDef = catalog.find((entry) => entry.checkType === spec.checkType);
          const payload = __spreadValues(__spreadProps(__spreadValues({
            checkType: spec.checkType
          }, checkDef?.featureCode ? { featureCode: checkDef.featureCode } : {}), {
            kind: checkDef?.kind ?? spec.kind,
            frequency: spec.frequency,
            channels: ["inApp", "email"],
            asset: null,
            group: null,
            unassigned: false
          }), spec.thresholdDays !== void 0 ? { thresholdDays: spec.thresholdDays } : {});
          return this._fleetService.createWatchRule(payload);
        });
        yield firstValueFrom(forkJoin(requests));
        this._snackBar.open(this._transloco.translate("smartFleet.rules.blueprintsApplied"), void 0, { duration: 3500 });
        this._loadRules(() => this._refreshOpenDetailSchedule());
        this._fleetService.getDashboard().subscribe({ error: () => void 0 });
      } catch (err) {
        this._reportFailure("smartFleet.rules.createFailed", err);
      } finally {
        this.applyingBlueprintId.set(null);
      }
    });
  }
  checkAssetType(check) {
    if (check?.assetType === "driver" || check?.assetType === "vehicle") {
      return check.assetType;
    }
    if (check?.checkType === "driver_license" || check?.checkType === "driver_fines") {
      return "driver";
    }
    return "vehicle";
  }
  checkAssetTypeForType(checkType) {
    const match = this.availableChecks().find((entry) => entry.checkType === checkType);
    return this.checkAssetType(match ?? { checkType });
  }
  assetTypeLabelKey(entityType) {
    return entityType === "driver" ? "smartFleet.assets.assetTypeDriver" : "smartFleet.assets.assetTypeVehicle";
  }
  isCheckCompatibleWithSelectedAsset(check) {
    const draft = this.draft();
    if (draft.scope !== "asset" || !draft.asset)
      return true;
    const asset = this.selectedFormAsset();
    return asset ? fleetAssetSupportsCheck(check, asset) : true;
  }
  assetOptionLabel(asset) {
    if (!asset)
      return "-";
    if (asset.type === "driver") {
      const doc = asset.ownerDocumentNumber ? `${asset.ownerDocumentType || "ID"} ${asset.ownerDocumentNumber}`.trim() : "";
      if (asset.nickname && doc)
        return `${asset.nickname} (${doc})`;
      return asset.nickname || doc || "-";
    }
    const primary = asset.plate || asset.vin || "";
    if (primary && asset.nickname)
      return `${primary} - ${asset.nickname}`;
    return primary || asset.nickname || "-";
  }
  assetPrimaryLabel(asset) {
    if (!asset)
      return "-";
    if (asset.type === "driver") {
      const doc = asset.ownerDocumentNumber ? `${asset.ownerDocumentType || "ID"} ${asset.ownerDocumentNumber}`.trim() : "";
      return asset.nickname || doc || "-";
    }
    return asset.plate || asset.vin || asset.nickname || "-";
  }
  assetSecondaryLabel(asset) {
    if (!asset)
      return "";
    if (asset.type === "driver") {
      const doc = asset.ownerDocumentNumber ? `${asset.ownerDocumentType || "ID"} ${asset.ownerDocumentNumber}`.trim() : "";
      return asset.nickname && doc ? doc : "";
    }
    return asset.nickname && (asset.plate || asset.vin) ? asset.nickname : "";
  }
  upcomingAssetLabel(asset) {
    const extended = asset;
    if (extended.type === "driver") {
      const doc = extended.ownerDocumentNumber ? `${extended.ownerDocumentType || "ID"} ${extended.ownerDocumentNumber}`.trim() : "";
      return asset.nickname || doc || asset.assetId;
    }
    return asset.plate || asset.nickname || asset.assetId;
  }
  toggleForm() {
    this.closeDetail();
    this.showForm.update((open) => !open);
    if (!this.showForm()) {
      this._resetForm();
    }
  }
  openNewRuleModal() {
    this.closeDetail();
    this._resetForm();
    this.showForm.set(true);
  }
  toggleTargetPicker() {
    this.showTargetPicker.update((open) => !open);
  }
  tr(key, fallback, params) {
    const translated = this._transloco.translate(key, params);
    return translated && translated !== key ? translated : fallback;
  }
  scopeOptionLabel(scope) {
    switch (scope) {
      case "asset":
        return this.tr("smartFleet.rules.scopeAssetOrDriver", "Single vehicle or driver");
      case "group":
        return this.tr("smartFleet.rules.scopeGroup", "Fleet group");
      default:
        return this.tr("smartFleet.rules.scopeFleetAll", "Entire fleet");
    }
  }
  closeRuleForm() {
    this.showForm.set(false);
    this._resetForm();
  }
  onRuleDialogNativeClose() {
    if (this.showForm()) {
      this.closeRuleForm();
    }
  }
  onRuleDialogPointerDown(event) {
    this._ruleBackdrop.onPointerDown(event, this._ruleFormDialog?.nativeElement);
  }
  onRuleDialogPointerUp(event) {
    if (this._ruleBackdrop.shouldDismissOnPointerUp(event, this._ruleFormDialog?.nativeElement)) {
      this.closeRuleForm();
    }
  }
  openDetail(rule) {
    this.showForm.set(false);
    this._resetForm();
    this.detailRule.set(rule);
    this.schedule.set(null);
    this.isLoadingSchedule.set(true);
    this._fleetService.getWatchRuleSchedule(rule._id).subscribe({
      next: (response) => {
        this.schedule.set(response.data ?? null);
        this.isLoadingSchedule.set(false);
      },
      error: (err) => {
        this.isLoadingSchedule.set(false);
        console.error("[SmartFleet] getWatchRuleSchedule error", err);
        this._snackBar.open(this._transloco.translate("smartFleet.rules.scheduleFailed"), void 0, { duration: 5e3 });
      }
    });
  }
  closeDetail() {
    this.detailRule.set(null);
    this.schedule.set(null);
    this.isLoadingSchedule.set(false);
  }
  editFromDetail() {
    const rule = this.detailRule();
    if (!rule)
      return;
    this.closeDetail();
    this.openTarget(this.targetQuery(rule));
  }
  /** Fleet and unassigned open at once. An asset or a group first shows that list. */
  choosePick(kind) {
    if (kind === "fleet") {
      this.openTarget({ scope: "fleet" });
      return;
    }
    if (kind === "library") {
      this.openTarget({ scope: "library" });
      return;
    }
    this.pickKind.set(this.pickKind() === kind ? null : kind);
  }
  /** Same three targets as the assets step: one asset, one group, or the whole fleet. */
  openTarget(query) {
    this.showForm.set(false);
    this._router.navigate(["/smart-fleet/watch-rules"], { queryParams: query });
  }
  clearTarget() {
    this.showForm.set(false);
    this._router.navigate(["/smart-fleet/watch-rules"]);
  }
  targetQuery(rule) {
    const assetId = this._ruleAssetId(rule);
    if (rule.unassigned)
      return { scope: "library" };
    if (assetId)
      return { asset: assetId };
    if (rule.group)
      return { group: rule.group };
    return { scope: "fleet" };
  }
  unassignedRules() {
    return this.rules().filter((rule) => rule.unassigned);
  }
  vehiclesForRule(rule) {
    const check = this.availableChecks().find((entry) => entry.checkType === rule.checkType);
    if (!check)
      return [];
    return this.assets().filter((asset) => fleetAssetSupportsCheck(check, asset));
  }
  assignRule(rule, assetId, event) {
    event.stopPropagation();
    if (!rule._id || !assetId)
      return;
    this.assigningRuleId.set(rule._id);
    this._fleetService.updateWatchRule(rule._id, { asset: assetId, group: null, unassigned: false }).subscribe({
      next: () => {
        this.assigningRuleId.set(null);
        this._snackBar.open(this._transloco.translate("smartFleet.rules.assigned"), void 0, {
          duration: 3e3
        });
        this._loadRules();
      },
      error: (err) => {
        this.assigningRuleId.set(null);
        console.error("[SmartFleet] assign rule error", err);
        this._snackBar.open(this._transloco.translate("smartFleet.rules.assignFailed"), void 0, {
          duration: 5e3
        });
      }
    });
  }
  groupSize(name) {
    return this.assets().filter((asset) => asset.group === name).length;
  }
  intervalLabel(intervalMs) {
    if (!intervalMs)
      return "-";
    const hours = Math.round(intervalMs / (60 * 60 * 1e3));
    if (hours < 48) {
      return this._transloco.translate("smartFleet.rules.intervalHours", { hours });
    }
    const days = Math.round(hours / 24);
    return this._transloco.translate("smartFleet.rules.intervalDays", { days });
  }
  _resetForm() {
    this.draft.set(__spreadValues({}, EMPTY_DRAFT));
    this.editingRuleId.set(null);
    this.estimate.set(null);
  }
  setScope(scope) {
    this.draft.update((draft) => __spreadProps(__spreadValues({}, draft), { scope, asset: void 0, group: void 0 }));
    this._refreshEstimate();
  }
  selectCheck(checkType) {
    const definition = this.availableChecks().find((check) => check.checkType === checkType);
    this.draft.update((draft) => __spreadProps(__spreadValues({}, draft), {
      checkType,
      thresholdDays: definition?.defaultThresholdDays ?? void 0
    }));
    this._refreshEstimate();
  }
  setFrequency(frequency) {
    this.draft.update((draft) => __spreadProps(__spreadValues({}, draft), {
      frequency,
      intervalDays: frequency === "custom" ? draft.intervalDays || 3 : draft.intervalDays
    }));
    this._refreshEstimate();
  }
  setField(field, value) {
    this.draft.update((draft) => __spreadProps(__spreadValues({}, draft), { [field]: value }));
    if (field === "asset" || field === "group" || field === "intervalDays") {
      this._refreshEstimate();
    }
  }
  apiRequestLabel(check) {
    if (!check?.url)
      return check?.featureCode || "-";
    return `${(check.method || "GET").toUpperCase()} ${check.url}`;
  }
  endpointPathLabel(path) {
    if (!path?.url)
      return path?.featureCode || "-";
    return `${(path.method || "GET").toUpperCase()} ${path.url}`;
  }
  endpointLabelForFeature(featureCode) {
    if (!featureCode)
      return "-";
    const check = this.availableChecks().find((entry) => entry.featureCode === featureCode);
    const label = this.apiRequestLabel(check);
    return label === "-" ? featureCode : label;
  }
  sharedCheckLabels(types) {
    if (!types?.length)
      return "";
    return types.map((type) => this._transloco.translate(`smartFleet.checkType.${type}`)).join(", ");
  }
  frequencyLabel(rule) {
    const frequency = rule.frequency || "weekly";
    const base = this._transloco.translate(`smartFleet.frequency.${frequency}`);
    if (frequency === "custom" && rule.intervalDays) {
      return this._transloco.translate("smartFleet.rules.customFrequencySummary", {
        days: rule.intervalDays
      });
    }
    return base;
  }
  toggleChannel(channel) {
    this.draft.update((draft) => __spreadProps(__spreadValues({}, draft), {
      channels: draft.channels.includes(channel) ? draft.channels.filter((entry) => entry !== channel) : [...draft.channels, channel]
    }));
  }
  isChannelSelected(channel) {
    return this.draft().channels.includes(channel);
  }
  startEdit(rule, event) {
    event?.stopPropagation();
    this.closeDetail();
    const assetId = this._ruleAssetId(rule) ?? void 0;
    this.editingRuleId.set(rule._id);
    this.draft.set({
      scope: assetId ? "asset" : rule.group ? "group" : "fleet",
      asset: assetId,
      group: rule.group || void 0,
      checkType: rule.checkType,
      frequency: rule.frequency || "weekly",
      intervalDays: rule.intervalDays || 3,
      thresholdDays: rule.thresholdDays,
      channels: [...rule.channels || ["email", "inApp"]],
      emailRecipients: (rule.emailRecipients || []).join(", "),
      webhookUrl: rule.webhookUrl || void 0,
      smsRecipients: (rule.smsRecipients || []).join(", "),
      whatsappRecipients: (rule.whatsappRecipients || []).join(", ")
    });
    this.showForm.set(true);
    this._refreshEstimate();
  }
  save() {
    if (!this.canSave() || this.isSaving())
      return;
    const draft = this.draft();
    const editingId = this.editingRuleId();
    const detailId = this.detailRule()?._id;
    this.isSaving.set(true);
    const rule = __spreadProps(__spreadValues({
      checkType: draft.checkType,
      frequency: draft.frequency,
      channels: draft.channels,
      asset: draft.scope === "asset" ? draft.asset : null,
      group: draft.scope === "group" ? draft.group : null,
      intervalDays: draft.frequency === "custom" ? Number(draft.intervalDays) : null
    }, this.needsThreshold() && draft.thresholdDays !== void 0 ? { thresholdDays: Number(draft.thresholdDays) } : {}), {
      webhookUrl: draft.webhookUrl || null,
      emailRecipients: draft.emailRecipients ? draft.emailRecipients.split(",").map((value) => value.trim()).filter(Boolean) : [],
      smsRecipients: draft.channels.includes("sms") ? parseFleetPhones(draft.smsRecipients) : [],
      whatsappRecipients: draft.channels.includes("whatsapp") ? parseFleetPhones(draft.whatsappRecipients) : []
    });
    const request$ = editingId ? this._fleetService.updateWatchRule(editingId, rule) : this._fleetService.createWatchRule(rule);
    request$.subscribe({
      next: (response) => {
        this.isSaving.set(false);
        this.showForm.set(false);
        this._resetForm();
        this._snackBar.open(this._transloco.translate(editingId ? "smartFleet.rules.updated" : "smartFleet.rules.created"), void 0, { duration: 3e3 });
        this._loadRules(() => {
          const savedId = editingId || response.data?._id;
          if (detailId && savedId && detailId === savedId) {
            const refreshed = this.rules().find((entry) => entry._id === savedId);
            if (refreshed)
              this.openDetail(refreshed);
          }
        });
      },
      error: (err) => {
        this.isSaving.set(false);
        this._reportFailure(editingId ? "smartFleet.rules.updateFailed" : "smartFleet.rules.createFailed", err);
      }
    });
  }
  toggleRule(rule, event) {
    event?.stopPropagation();
    this._fleetService.updateWatchRule(rule._id, { isActive: !rule.isActive }).subscribe({
      next: () => {
        this._loadRules();
        if (this.detailRule()?._id === rule._id) {
          this.openDetail(__spreadProps(__spreadValues({}, rule), { isActive: !rule.isActive }));
        }
      },
      error: (err) => this._reportFailure("smartFleet.rules.updateFailed", err)
    });
  }
  deleteRule(rule, event) {
    return __async(this, null, function* () {
      event?.stopPropagation();
      const confirmed = yield firstValueFrom(this._confirm.open({
        title: this._transloco.translate("smartFleet.rules.deleteTitle"),
        message: this._transloco.translate("smartFleet.rules.deleteConfirmation", {
          name: rule.name || rule.checkType
        }),
        actions: {
          confirm: {
            label: this._transloco.translate("smartFleet.rules.deleteConfirm")
          },
          cancel: { label: this._transloco.translate("smartFleet.cancel") }
        }
      }).afterClosed());
      if (confirmed !== "confirmed")
        return;
      this._fleetService.deleteWatchRule(rule._id).subscribe({
        next: () => {
          if (this.detailRule()?._id === rule._id)
            this.closeDetail();
          this._loadRules();
        },
        error: (err) => this._reportFailure("smartFleet.rules.deleteFailed", err)
      });
    });
  }
  scopeLabel(rule) {
    if (rule.unassigned)
      return this._transloco.translate("smartFleet.rules.scopeUnassigned");
    if (rule.asset) {
      const asset = typeof rule.asset === "string" ? null : rule.asset;
      if (!asset)
        return this._transloco.translate("smartFleet.rules.scopeAsset");
      return this.assetPrimaryLabel(asset);
    }
    if (rule.group)
      return rule.group;
    return this._transloco.translate("smartFleet.rules.scopeFleet");
  }
  _ruleAssetId(rule) {
    if (!rule.asset)
      return null;
    return typeof rule.asset === "string" ? rule.asset : rule.asset._id ?? null;
  }
  _isFleetWideActiveRule(rule) {
    return rule.isActive !== false && !rule.unassigned && !this._ruleAssetId(rule) && !rule.group;
  }
  _reloadFromSandbox() {
    this._loadRules(() => this._refreshOpenDetailSchedule());
    this._fleetService.getAssets({ perPage: 200, isActive: true }).subscribe({
      next: (response) => this.assets.set(response.data ?? []),
      error: (err) => console.error("[SmartFleet] getAssets error", err)
    });
    this._fleetService.listGroups().subscribe({
      next: (response) => this.savedGroups.set((response.data ?? []).map((entry) => normalizeFleetGroup(entry))),
      error: (err) => console.error("[SmartFleet] listGroups error", err)
    });
    if (this.showForm()) {
      this._refreshEstimate();
    }
  }
  _refreshOpenDetailSchedule() {
    const current = this.detailRule();
    if (!current?._id)
      return;
    const refreshed = this.rules().find((entry) => entry._id === current._id);
    if (refreshed) {
      this.openDetail(refreshed);
    } else {
      this.closeDetail();
    }
  }
  _load() {
    this._loadRules(() => this._applyQueryParams());
    this._fleetService.getAvailableChecks("co").subscribe({
      next: (response) => this.availableChecks.set(response.data?.checks ?? []),
      error: (err) => console.error("[SmartFleet] getAvailableChecks error", err)
    });
    this._fleetService.getAssets({ perPage: 200, isActive: true }).subscribe({
      next: (response) => this.assets.set(response.data ?? []),
      error: (err) => console.error("[SmartFleet] getAssets error", err)
    });
    this._fleetService.listGroups().subscribe({
      next: (response) => this.savedGroups.set((response.data ?? []).map((entry) => normalizeFleetGroup(entry))),
      error: (err) => console.error("[SmartFleet] listGroups error", err)
    });
  }
  /**
   * Deep-links from the asset detail page: create scoped to an asset, or open edit.
   */
  _applyQueryParams() {
    const params = this._route.snapshot.queryParamMap;
    const editId = params.get("edit");
    const assetId = params.get("asset");
    const create = params.get("create");
    if (editId) {
      const rule = this.rules().find((entry) => entry._id === editId);
      if (rule)
        this.openTarget(this.targetQuery(rule));
      return;
    }
    if (assetId || params.get("group") || params.get("scope") === "fleet")
      return;
    if (create === "1")
      this.openNewRuleModal();
  }
  _loadRules(onLoaded) {
    this._fleetService.getWatchRules().subscribe({
      next: () => onLoaded?.(),
      error: (err) => this._reportFailure("smartFleet.rules.loadFailed", err)
    });
  }
  /**
   * Live cost preview. Per-asset daily checks add up fast, and bill shock is the fastest
   * way to lose a monitoring subscription, so the number is shown before the rule is saved.
   */
  _refreshEstimate() {
    const draft = this.draft();
    if (!draft.checkType) {
      this.estimate.set(null);
      return;
    }
    this.isEstimating.set(true);
    this._fleetService.estimateWatchRule(__spreadValues(__spreadValues(__spreadValues({
      checkType: draft.checkType,
      frequency: draft.frequency
    }, draft.frequency === "custom" && draft.intervalDays ? { intervalDays: Number(draft.intervalDays) } : {}), draft.scope === "asset" && draft.asset ? { asset: draft.asset } : {}), draft.scope === "group" && draft.group ? { group: draft.group } : {})).subscribe({
      next: (response) => {
        this.estimate.set(response.data);
        this.isEstimating.set(false);
      },
      error: (err) => {
        this.isEstimating.set(false);
        console.error("[SmartFleet] estimateWatchRule error", err);
      }
    });
  }
  _reportFailure(key, error) {
    const detail = error?.error;
    const message = this._transloco.translate(key);
    console.error("[SmartFleet]", key, error);
    this._snackBar.open(detail?.message ? `${message}: ${detail.message}` : message, this._transloco.translate("smartFleet.dismiss"), { duration: 6e3 });
  }
  static {
    this.\u0275fac = function FleetWatchRulesComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _FleetWatchRulesComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FleetWatchRulesComponent, selectors: [["fleet-watch-rules"]], viewQuery: function FleetWatchRulesComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c02, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._ruleFormDialog = _t.first);
      }
    }, decls: 53, vars: 27, consts: [["ruleFormDialog", ""], ["featuredBadge", ""], [1, "fleet-shell", "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "fleet-shell__header", "border-b", "border-zinc-200/80", "bg-white", "dark:border-zinc-800", "dark:bg-zinc-950"], [1, "mx-auto", "max-w-[1480px]", "px-5", "pt-5", "md:px-7", "md:pt-6"], ["aria-label", "Breadcrumb", 1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/home", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], ["aria-hidden", "true", 1, "!mx-1.5", "!h-4", "!w-4", "!text-[16px]", "text-zinc-400"], ["routerLink", "/smart-fleet", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], ["aria-current", "page", 1, "font-semibold", "text-zinc-900", "dark:text-white"], [1, "fleet-page-head", "mt-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-4", "pb-4"], [1, "min-w-0"], [1, "flex", "flex-wrap", "items-center", "gap-2.5"], [1, "text-xl", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white", "md:text-2xl"], ["class", "inline-flex items-center rounded-full border border-zinc-200/90 bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200", 4, "ngIf"], ["topic", "smartFleetWebhooks"], [1, "mt-0.5", "truncate", "text-xs", "text-zinc-500", "dark:text-zinc-400", "sm:text-sm"], [1, "fleet-actions", "flex", "shrink-0", "flex-wrap", "items-center", "gap-2", "sm:w-auto"], ["type", "button", "class", "fleet-tactile-btn inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800", 3, "click", 4, "ngIf"], ["type", "button", "class", "fleet-tactile-btn inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold shadow-xs transition-colors", 3, "ngClass", "click", 4, "ngIf"], ["type", "button", 1, "fleet-tactile-btn", "inline-flex", "min-h-[36px]", "items-center", "justify-center", "gap-1.5", "rounded-lg", "bg-zinc-900", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"], [1, "border-t", "border-zinc-100", "dark:border-zinc-800/80"], [3, "showCreditsChip"], [1, "fleet-shell__main", "flex", "flex-auto", "flex-col", "px-5", "pb-24", "pt-6", "md:px-7", "md:pt-7"], [1, "mx-auto", "flex", "w-full", "max-w-[1480px]", "flex-col", "gap-5"], ["class", "rounded-xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90", 4, "ngIf"], [4, "ngIf"], [3, "library", 4, "ngIf"], [3, "assetId", 4, "ngIf"], [3, "groupName", 4, "ngIf"], ["closedby", "any", "aria-labelledby", "fleet-rule-form-title", 1, "fleet-drawer", 3, "close", "pointerdown", "pointerup"], ["class", "flex h-full min-h-0 flex-col overflow-hidden", 4, "ngIf"], [1, "overflow-hidden", "rounded-xl", "border", "border-zinc-200/85", "bg-white", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], ["class", "flex flex-col gap-3 p-5", 4, "ngIf"], ["class", "flex flex-col items-center justify-center px-6 py-14 text-center", 4, "ngIf"], ["class", "fleet-table-region", 4, "ngIf"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100", "px-2.5", "py-0.5", "text-xs", "font-semibold", "tabular-nums", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], ["type", "button", 1, "fleet-tactile-btn", "inline-flex", "min-h-[36px]", "items-center", "justify-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-zinc-700", "shadow-xs", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-[16px]"], ["type", "button", 1, "fleet-tactile-btn", "inline-flex", "min-h-[36px]", "items-center", "justify-center", "gap-1.5", "rounded-lg", "border", "px-3.5", "py-1.5", "text-xs", "font-semibold", "shadow-xs", "transition-colors", 3, "click", "ngClass"], [1, "rounded-xl", "border", "border-zinc-200/85", "bg-white", "p-5", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "flex", "items-start", "justify-between", "gap-3"], [1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-0.5", "max-w-3xl", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "inline-flex", "h-7", "w-7", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/90", "bg-zinc-50", "text-zinc-500", "transition-colors", "hover:bg-zinc-100", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-400", "dark:hover:text-white", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]"], [1, "mt-4", "grid", "gap-3", "sm:grid-cols-2", "xl:grid-cols-4"], ["type", "button", 1, "fleet-card-interactive", "rounded-xl", "border", "p-4", "text-left", "transition-colors", 3, "click", "ngClass"], [1, "!h-5", "!w-5", "!text-[20px]", "text-zinc-700", "dark:text-zinc-200"], [1, "mt-2.5", "block", "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-0.5", "block", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "fleet-card-interactive", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "p-4", "text-left", "transition-colors", "hover:border-zinc-400", "dark:border-zinc-800", "dark:bg-zinc-950/60", "dark:hover:border-zinc-600", 3, "click"], ["class", "mt-4 rounded-xl border border-zinc-200/85 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-950/50", 4, "ngIf"], ["class", "mt-5 border-t border-zinc-200/80 pt-4 dark:border-zinc-800", 4, "ngIf"], [1, "mt-4", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/60", "p-4", "dark:border-zinc-800", "dark:bg-zinc-950/50"], ["class", "text-xs text-zinc-500 dark:text-zinc-400", 4, "ngIf"], [1, "flex", "max-h-64", "flex-col", "gap-1", "overflow-auto"], [4, "ngFor", "ngForOf"], [1, "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/smart-fleet/assets", 1, "font-semibold", "text-zinc-900", "underline", "underline-offset-4", "dark:text-white"], ["type", "button", 1, "flex", "w-full", "items-center", "justify-between", "rounded-lg", "px-3", "py-2", "text-left", "text-sm", "transition-colors", "hover:bg-white", "dark:hover:bg-zinc-800", 3, "click"], [1, "flex", "min-w-0", "items-center", "gap-2"], [1, "h-5", "w-8", "shrink-0", 3, "icon"], [1, "h-2.5", "w-2.5", "shrink-0", "rounded-full"], [1, "truncate", "font-medium", "text-zinc-900", "dark:text-white"], [1, "shrink-0", "text-xs", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/smart-fleet/assets", 1, "font-semibold", "text-zinc-900", "underline", "underline-offset-4", "dark:text-white", 3, "queryParams"], ["type", "button", 1, "flex", "w-full", "items-center", "justify-between", "gap-2", "rounded-lg", "px-3", "py-2", "text-left", "text-sm", "transition-colors", "hover:bg-white", "dark:hover:bg-zinc-800", 3, "click"], [1, "flex", "min-w-0", "items-center", "gap-2.5"], [1, "!h-4.5", "!w-4.5", "!text-[18px]", "shrink-0", 3, "ngClass"], [1, "block", "truncate", "text-sm", "font-medium", "text-zinc-900", "dark:text-white"], ["class", "block truncate font-mono text-xs text-zinc-500 dark:text-zinc-400", 4, "ngIf"], [1, "flex", "shrink-0", "items-center", "gap-1.5"], [1, "rounded-md", "px-2", "py-0.5", "text-[11px]", "font-medium", 3, "ngClass"], ["class", "max-w-[140px] truncate text-xs text-zinc-500 dark:text-zinc-400", 4, "ngIf"], [1, "block", "truncate", "font-mono", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "max-w-[140px]", "truncate", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-5", "border-t", "border-zinc-200/80", "pt-4", "dark:border-zinc-800"], [1, "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-2.5", "flex", "flex-col", "gap-2"], ["class", "flex flex-wrap items-center justify-between gap-2 rounded-lg border border-zinc-200/85 bg-zinc-50/50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950/40", 4, "ngFor", "ngForOf"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "rounded-lg", "border", "border-zinc-200/85", "bg-zinc-50/50", "px-3", "py-2", "dark:border-zinc-800", "dark:bg-zinc-950/40"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "text-xs", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "inline-flex", "items-center", "gap-1", "rounded-md", "px-2", "py-0.5", "text-[11px]", "font-medium", 3, "ngClass"], [1, "fleet-select", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-2.5", "py-1.5", "text-xs", "font-medium", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-white", 3, "change", "disabled"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], ["class", "w-full text-xs text-zinc-500 dark:text-zinc-400", 4, "ngIf"], [3, "value"], [1, "w-full", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "mt-4", "grid", "gap-4", "md:grid-cols-3"], ["class", "fleet-card-interactive flex flex-col justify-between gap-4 rounded-xl border border-zinc-200/85 bg-zinc-50/45 p-4 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950/50 dark:hover:border-zinc-700", 4, "ngFor", "ngForOf"], [1, "fleet-card-interactive", "flex", "flex-col", "justify-between", "gap-4", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/45", "p-4", "transition-colors", "hover:border-zinc-300", "dark:border-zinc-800", "dark:bg-zinc-950/50", "dark:hover:border-zinc-700"], [1, "flex", "flex-col", "gap-3"], [1, "flex", "items-start", "justify-between", "gap-2.5"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200"], [1, "!h-4.5", "!w-4.5", "!text-[18px]"], [1, "text-sm", "font-semibold", "leading-snug", "text-zinc-900", "dark:text-white"], ["class", "inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300", 4, "ngIf", "ngIfElse"], [1, "text-xs", "leading-relaxed", "text-zinc-600", "dark:text-zinc-300"], [1, "flex", "flex-wrap", "gap-1.5"], ["class", "inline-flex items-center gap-1 rounded-md border border-zinc-200/90 bg-white px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200", 4, "ngFor", "ngForOf"], [1, "flex", "items-center", "justify-between", "gap-2", "border-t", "border-zinc-200/70", "pt-3", "dark:border-zinc-800"], [1, "text-[11px]", "font-medium", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", "class", "fleet-tactile-btn inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white", 3, "disabled", "click", 4, "ngIf"], [1, "inline-flex", "shrink-0", "items-center", "gap-1", "rounded-full", "bg-emerald-50", "px-2", "py-0.5", "text-[11px]", "font-semibold", "text-emerald-700", "dark:bg-emerald-950/50", "dark:text-emerald-300"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], ["class", "inline-flex shrink-0 items-center rounded-full bg-zinc-900 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white dark:bg-zinc-100 dark:text-zinc-900", 4, "ngIf"], [1, "inline-flex", "shrink-0", "items-center", "rounded-full", "bg-zinc-900", "px-2", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-wide", "text-white", "dark:bg-zinc-100", "dark:text-zinc-900"], [1, "inline-flex", "items-center", "gap-1", "rounded-md", "border", "border-zinc-200/90", "bg-white", "px-2", "py-0.5", "text-[11px]", "font-medium", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", 3, "ngClass"], [1, "text-zinc-300", "dark:text-zinc-600"], [1, "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "fleet-tactile-btn", "inline-flex", "min-h-[34px]", "items-center", "gap-1.5", "rounded-lg", "bg-zinc-900", "px-3", "py-1.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "disabled:cursor-not-allowed", "disabled:opacity-60", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click", "disabled"], ["diameter", "14", 4, "ngIf"], ["class", "!h-4 !w-4 !text-[16px] leading-4 !text-white dark:!text-zinc-900", 4, "ngIf"], ["diameter", "14"], [1, "!h-4", "!w-4", "!text-[16px]", "leading-4", "!text-white", "dark:!text-zinc-900"], [3, "library"], [3, "assetId"], [3, "groupName"], [1, "flex", "h-full", "min-h-0", "flex-col", "overflow-hidden"], [1, "fleet-drawer__header"], [1, "flex", "min-w-0", "flex-1", "items-start", "gap-3"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/90", "bg-zinc-50", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], ["id", "fleet-rule-form-title", 1, "text-base", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "inline-flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/80", "bg-zinc-50", "text-zinc-500", "transition-colors", "hover:bg-zinc-100", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-400", "dark:hover:bg-zinc-700", "dark:hover:text-white", 3, "click"], [1, "fleet-drawer__body"], [1, "mt-2.5", "block", "text-[11px]", "font-semibold", "uppercase", "tracking-wide", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-2", "flex", "flex-wrap", "gap-1.5"], ["type", "button", "class", "rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [1, "mt-4", "grid", "gap-4", "sm:grid-cols-2"], ["class", "flex flex-col gap-1", 4, "ngIf"], [1, "mt-6", "border-t", "border-zinc-200/80", "pt-5", "dark:border-zinc-800"], [1, "mt-2", "grid", "gap-2", "sm:grid-cols-2"], ["type", "button", "class", "flex flex-col items-start gap-1.5 rounded-xl border p-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50", 3, "disabled", "ngClass", "click", 4, "ngFor", "ngForOf"], ["class", "mt-3 rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/50", 4, "ngIf"], [1, "mt-3", "grid", "gap-4", "sm:grid-cols-2"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wide", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", "class", "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["class", "mt-3 flex flex-col gap-1", 4, "ngIf"], ["class", "mt-4", 4, "ngIf"], [1, "mt-5", "border-t", "border-zinc-200/80", "pt-5", "dark:border-zinc-800"], [1, "mt-2", "flex", "flex-wrap", "gap-2"], ["type", "button", "class", "inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["class", "flex flex-col gap-1 sm:col-span-2", 4, "ngIf"], ["class", "mt-5 rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/60", 4, "ngIf"], [1, "fleet-drawer__footer", "fleet-form-actions"], ["type", "button", 1, "inline-flex", "min-h-[36px]", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-4", "py-2", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], ["type", "button", 1, "fleet-tactile-btn", "inline-flex", "min-h-[36px]", "items-center", "justify-center", "gap-2", "rounded-lg", "bg-zinc-900", "px-5", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click", "disabled"], ["type", "button", 1, "rounded-lg", "px-3.5", "py-2", "text-xs", "font-semibold", "transition-colors", 3, "click", "ngClass"], [1, "flex", "flex-col", "gap-1"], ["name", "asset", 1, "fleet-select", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-2", "text-sm", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-white", 3, "ngModelChange", "ngModel"], [3, "ngValue"], [3, "ngValue", 4, "ngFor", "ngForOf"], ["name", "group", 1, "fleet-select", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-2", "text-sm", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-white", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "flex", "flex-col", "items-start", "gap-1.5", "rounded-xl", "border", "p-3", "text-left", "transition-colors", "disabled:cursor-not-allowed", "disabled:opacity-50", 3, "click", "disabled", "ngClass"], [1, "flex", "w-full", "items-center", "justify-between", "gap-2"], [1, "inline-flex", "shrink-0", "items-center", "gap-1", "rounded-md", "px-1.5", "py-0.5", "text-[10px]", "font-semibold", 3, "ngClass"], [1, "!h-3", "!w-3", "!text-[12px]"], [1, "text-[11px]", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-3", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/70", "p-3.5", "dark:border-zinc-800", "dark:bg-zinc-950/50"], [1, "mt-1.5", "text-xs", "text-zinc-800", "dark:text-zinc-200"], ["class", "mt-1.5 text-xs text-zinc-600 dark:text-zinc-400", 4, "ngIf"], ["class", "mt-1 text-xs text-blue-700 dark:text-blue-300", 4, "ngIf"], [1, "mt-1.5", "text-xs", "text-zinc-600", "dark:text-zinc-400"], [1, "font-semibold", "text-zinc-800", "dark:text-zinc-200"], [1, "mt-1", "text-xs", "text-blue-700", "dark:text-blue-300"], ["type", "button", 1, "rounded-lg", "px-3", "py-1.5", "text-xs", "font-semibold", "transition-colors", 3, "click", "ngClass"], [1, "mt-3", "flex", "flex-col", "gap-1"], ["type", "number", "min", "1", "max", "90", "name", "intervalDays", 1, "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-2", "text-sm", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-white", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", "max", "365", "name", "thresholdDays", 1, "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-2", "text-sm", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-white", 3, "ngModelChange", "ngModel"], [1, "mt-4"], [1, "text-xs", "font-semibold", "uppercase", "tracking-wide", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-2", "grid", "gap-1", "sm:grid-cols-2"], ["class", "rounded-lg bg-zinc-50 px-2.5 py-1.5 text-xs tabular-nums text-zinc-700 dark:bg-zinc-950/60 dark:text-zinc-300", 4, "ngFor", "ngForOf"], [1, "rounded-lg", "bg-zinc-50", "px-2.5", "py-1.5", "text-xs", "tabular-nums", "text-zinc-700", "dark:bg-zinc-950/60", "dark:text-zinc-300"], [1, "font-semibold", "text-zinc-400", "dark:text-zinc-500"], ["type", "button", 1, "inline-flex", "items-center", "gap-2", "rounded-lg", "border", "px-2.5", "py-1.5", "text-xs", "font-semibold", "transition-colors", 3, "click", "ngClass"], [1, "flex", "h-7", "w-7", "shrink-0", "items-center", "justify-center", "rounded-md", 3, "ngClass"], [3, "channel"], ["type", "text", "name", "emailRecipients", "placeholder", "ops@company.com, fleet@company.com", 1, "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-2", "text-sm", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-white", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "smsRecipients", "placeholder", "+573001112233", 1, "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-2", "text-sm", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-white", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "whatsappRecipients", "placeholder", "+573001112233", 1, "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-2", "text-sm", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-white", 3, "ngModelChange", "ngModel"], [1, "flex", "flex-col", "gap-1", "sm:col-span-2"], [1, "flex", "items-center", "justify-between", "gap-2", "text-[11px]", "font-semibold", "uppercase", "tracking-wide", "text-zinc-500", "dark:text-zinc-400"], ["topic", "smartFleetWebhooks", "variant", "inline"], ["type", "url", "name", "webhookUrl", "placeholder", "https://example.com/hooks/fleet", 1, "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-2", "text-sm", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-white", 3, "ngModelChange", "ngModel"], [1, "mt-5", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/70", "p-4", "dark:border-zinc-800", "dark:bg-zinc-950/60"], [1, "!h-4.5", "!w-4.5", "!text-[18px]", "text-zinc-700", "dark:text-zinc-200"], [1, "mt-2", "text-xs", "text-zinc-700", "dark:text-zinc-300"], [1, "mt-1", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "fleet-actions", "flex", "shrink-0", "items-center", "gap-2"], ["type", "button", 1, "inline-flex", "min-h-[34px]", "items-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-1.5", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], ["type", "button", 1, "inline-flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/90", "bg-zinc-50", "text-zinc-500", "transition-colors", "hover:bg-zinc-100", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-400", "dark:hover:text-white", 3, "click", "matTooltip"], [1, "mt-4", "grid", "gap-3", "sm:grid-cols-2", "lg:grid-cols-4"], [1, "mt-1", "text-sm", "font-medium", "text-zinc-900", "dark:text-white"], [1, "mt-1", "flex", "flex-wrap", "gap-1"], ["class", "rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300", 4, "ngFor", "ngForOf"], [1, "mt-1", "text-sm", "tabular-nums", "text-zinc-900", "dark:text-white"], ["class", "mt-3 text-xs text-zinc-500 dark:text-zinc-400", 4, "ngIf"], [1, "mt-5", "grid", "gap-6", "lg:grid-cols-2"], ["class", "mt-3 flex flex-col gap-2 py-2", 4, "ngIf"], ["class", "mt-3 divide-y divide-zinc-100 dark:divide-zinc-800", 4, "ngIf"], [1, "rounded-md", "bg-zinc-100", "px-2", "py-0.5", "text-xs", "font-medium", "text-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-300"], [1, "mt-3", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-3", "flex", "flex-col", "gap-2", "py-2"], [1, "fleet-skeleton", "h-8", "w-full"], [1, "fleet-skeleton", "h-8", "w-3/4"], [1, "mt-3", "divide-y", "divide-zinc-100", "dark:divide-zinc-800"], ["class", "flex items-center gap-3 py-2 text-xs tabular-nums", 4, "ngFor", "ngForOf"], [1, "flex", "items-center", "gap-3", "py-2", "text-xs", "tabular-nums"], [1, "flex", "h-5", "w-5", "shrink-0", "items-center", "justify-center", "rounded-md", "bg-zinc-100", "text-[11px]", "font-semibold", "text-zinc-600", "dark:bg-zinc-800", "dark:text-zinc-300"], [1, "text-zinc-900", "dark:text-white"], ["class", "flex flex-wrap items-center justify-between gap-2 py-2 text-xs", 4, "ngFor", "ngForOf"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "py-2", "text-xs"], [1, "font-semibold", "text-zinc-900", "underline", "decoration-zinc-300", "underline-offset-4", "hover:decoration-zinc-900", "dark:text-white", "dark:decoration-zinc-700", "dark:hover:decoration-white", 3, "routerLink"], ["class", "ml-1 font-normal text-zinc-500 dark:text-zinc-400", 4, "ngIf"], [1, "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "ml-1", "font-normal", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "flex-col", "gap-3", "p-5"], [1, "fleet-skeleton", "h-10", "w-full"], [1, "fleet-skeleton", "h-12", "w-full"], [1, "flex", "flex-col", "items-center", "justify-center", "px-6", "py-14", "text-center"], [1, "flex", "h-11", "w-11", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-50", "text-zinc-600", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-300"], [1, "!h-5", "!w-5", "!text-[20px]"], [1, "mt-3", "text-sm", "font-medium", "text-zinc-700", "dark:text-zinc-300"], [1, "fleet-table-region"], [1, "w-full", "text-left"], [1, "border-b", "border-zinc-200/80", "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:border-zinc-800", "dark:text-zinc-400"], ["scope", "col", 1, "px-5", "py-3"], [1, "divide-y", "divide-zinc-100", "dark:divide-zinc-800/80"], ["class", "cursor-pointer text-sm transition-colors hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [1, "cursor-pointer", "text-sm", "transition-colors", "hover:bg-zinc-50/80", "dark:hover:bg-zinc-800/40", 3, "click", "ngClass"], [1, "px-5", "py-3"], [1, "font-semibold", "text-zinc-900", "dark:text-white"], [1, "text-xs", "font-semibold", "text-zinc-900", "underline", "decoration-zinc-300", "underline-offset-4", "hover:decoration-zinc-900", "dark:text-zinc-100", "dark:decoration-zinc-700", "dark:hover:decoration-zinc-100", 3, "click", "routerLink", "queryParams"], [1, "px-5", "py-3", "text-xs", "text-zinc-600", "dark:text-zinc-300"], ["class", "mr-1 inline-flex rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300", 4, "ngFor", "ngForOf"], [1, "px-5", "py-3", "text-xs", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "items-center", "justify-end", "gap-1"], ["type", "button", 1, "inline-flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "text-zinc-500", "transition-colors", "hover:bg-zinc-100", "hover:text-zinc-900", "dark:text-zinc-400", "dark:hover:bg-zinc-800", "dark:hover:text-white", 3, "click", "matTooltip"], [1, "!h-4", "!w-4", "!text-[18px]"], ["type", "button", 1, "inline-flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "text-rose-600", "transition-colors", "hover:bg-rose-50", "dark:text-rose-400", "dark:hover:bg-rose-950/40", 3, "click", "matTooltip"], [1, "mr-1", "inline-flex", "rounded-md", "bg-zinc-100", "px-2", "py-0.5", "text-[11px]", "font-medium", "text-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-300"]], template: function FleetWatchRulesComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 2)(1, "header", 3)(2, "div", 4)(3, "nav", 5)(4, "a", 6);
        \u0275\u0275text(5, " Verifik ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "mat-icon", 7);
        \u0275\u0275text(7, " chevron_right ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "a", 8);
        \u0275\u0275text(9, " SmartFleet ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "mat-icon", 7);
        \u0275\u0275text(11, " chevron_right ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "span", 9);
        \u0275\u0275text(13);
        \u0275\u0275pipe(14, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(15, "div", 10)(16, "div", 11)(17, "div", 12)(18, "h1", 13);
        \u0275\u0275text(19);
        \u0275\u0275pipe(20, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275template(21, FleetWatchRulesComponent_span_21_Template, 2, 1, "span", 14);
        \u0275\u0275element(22, "verifik-docs-link", 15);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "p", 16);
        \u0275\u0275text(24);
        \u0275\u0275pipe(25, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(26, "div", 17);
        \u0275\u0275template(27, FleetWatchRulesComponent_button_27_Template, 6, 3, "button", 18)(28, FleetWatchRulesComponent_button_28_Template, 5, 3, "button", 19);
        \u0275\u0275elementStart(29, "button", 20);
        \u0275\u0275listener("click", function FleetWatchRulesComponent_Template_button_click_29_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.openNewRuleModal());
        });
        \u0275\u0275elementStart(30, "mat-icon", 21);
        \u0275\u0275text(31, "add");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(32, "span");
        \u0275\u0275text(33);
        \u0275\u0275pipe(34, "transloco");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(35, "div", 22);
        \u0275\u0275element(36, "fleet-nav", 23);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(37, "main", 24)(38, "div", 25);
        \u0275\u0275template(39, FleetWatchRulesComponent_section_39_Template, 47, 28, "section", 26)(40, FleetWatchRulesComponent_section_40_Template, 11, 7, "section", 26)(41, FleetWatchRulesComponent_fleet_asset_rules_board_41_Template, 1, 0, "fleet-asset-rules-board", 27)(42, FleetWatchRulesComponent_fleet_asset_rules_board_42_Template, 1, 1, "fleet-asset-rules-board", 28)(43, FleetWatchRulesComponent_fleet_asset_rules_board_43_Template, 1, 1, "fleet-asset-rules-board", 29)(44, FleetWatchRulesComponent_fleet_asset_rules_board_44_Template, 1, 1, "fleet-asset-rules-board", 30);
        \u0275\u0275elementStart(45, "dialog", 31, 0);
        \u0275\u0275listener("close", function FleetWatchRulesComponent_Template_dialog_close_45_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onRuleDialogNativeClose());
        })("pointerdown", function FleetWatchRulesComponent_Template_dialog_pointerdown_45_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onRuleDialogPointerDown($event));
        })("pointerup", function FleetWatchRulesComponent_Template_dialog_pointerup_45_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onRuleDialogPointerUp($event));
        });
        \u0275\u0275template(47, FleetWatchRulesComponent_div_47_Template, 75, 53, "div", 32);
        \u0275\u0275elementEnd();
        \u0275\u0275template(48, FleetWatchRulesComponent_div_48_Template, 65, 51, "div", 26);
        \u0275\u0275elementStart(49, "div", 33);
        \u0275\u0275template(50, FleetWatchRulesComponent_div_50_Template, 5, 0, "div", 34)(51, FleetWatchRulesComponent_div_51_Template, 7, 3, "div", 35)(52, FleetWatchRulesComponent_div_52_Template, 22, 16, "div", 36);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(13);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 19, "smartFleet.nav.watchRules"), " ");
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(20, 21, "smartFleet.rules.title"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.rules().length > 0);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(25, 23, "smartFleet.rules.subtitle"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.composing());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.composing());
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(34, 25, "smartFleet.rules.addRule"));
        \u0275\u0275advance(3);
        \u0275\u0275property("showCreditsChip", false);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", !ctx.composing() && ctx.showTargetPicker());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.composing() && !ctx.showForm());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.composeFleet());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.composeLibrary());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.composeAssetId());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.composeGroup());
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.showForm());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.detailRule());
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.isLoading() && !ctx.rules().length);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.isLoading() && !ctx.rules().length);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.rules().length);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      NgForOf,
      NgIf,
      DecimalPipe,
      DatePipe,
      FormsModule,
      NgSelectOption,
      \u0275NgSelectMultipleOption,
      DefaultValueAccessor,
      NumberValueAccessor,
      SelectControlValueAccessor,
      NgControlStatus,
      MinValidator,
      MaxValidator,
      NgModel,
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
      FleetAssetRulesBoardComponent,
      FleetChannelIconComponent,
      FleetVehicleIconComponent,
      VerifikDocsLinkComponent
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FleetWatchRulesComponent, [{
    type: Component,
    args: [{ selector: "fleet-watch-rules", standalone: true, imports: [
      CommonModule,
      FormsModule,
      TranslocoModule,
      RouterModule,
      MatButtonModule,
      MatIconModule,
      MatTooltipModule,
      MatProgressSpinnerModule,
      MatSnackBarModule,
      FleetNavComponent,
      FleetAssetRulesBoardComponent,
      FleetChannelIconComponent,
      FleetVehicleIconComponent,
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
                    {{ 'smartFleet.nav.watchRules' | transloco }}
                </span>
            </nav>

            <!-- Title + Actions -->
            <div class="fleet-page-head mt-4 flex flex-wrap items-center justify-between gap-4 pb-4">
                <div class="min-w-0">
                    <div class="flex flex-wrap items-center gap-2.5">
                        <h1 class="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white md:text-2xl">
                            {{ 'smartFleet.rules.title' | transloco }}
                        </h1>
                        <span
                            *ngIf="rules().length > 0"
                            class="inline-flex items-center rounded-full border border-zinc-200/90 bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                        >
                            {{ rules().length }}
                        </span>
                        <verifik-docs-link topic="smartFleetWebhooks" />
                    </div>
                    <p class="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm">
                        {{ 'smartFleet.rules.subtitle' | transloco }}
                    </p>
                </div>

                <div class="fleet-actions flex shrink-0 flex-wrap items-center gap-2 sm:w-auto">
                    <button
                        *ngIf="composing()"
                        type="button"
                        (click)="clearTarget()"
                        class="fleet-tactile-btn inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">arrow_back</mat-icon>
                        <span>{{ 'smartFleet.rules.changeTarget' | transloco }}</span>
                    </button>

                    <button
                        *ngIf="!composing()"
                        type="button"
                        (click)="toggleTargetPicker()"
                        [attr.aria-expanded]="showTargetPicker()"
                        class="fleet-tactile-btn inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold shadow-xs transition-colors"
                        [ngClass]="
                            showTargetPicker()
                                ? 'border-zinc-900 bg-zinc-100 text-zinc-900 dark:border-zinc-200 dark:bg-zinc-800 dark:text-white'
                                : 'border-zinc-200/90 bg-white text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800'
                        "
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">tune</mat-icon>
                        <span>{{ tr('smartFleet.rules.configureByTarget', 'Configure by target') }}</span>
                    </button>

                    <button
                        type="button"
                        (click)="openNewRuleModal()"
                        class="fleet-tactile-btn inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900" aria-hidden="true">add</mat-icon>
                        <span>{{ 'smartFleet.rules.addRule' | transloco }}</span>
                    </button>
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
            <!-- Collapsible Target Scope Builder (opened on demand; deep-links bypass directly to board below) -->
            <section
                *ngIf="!composing() && showTargetPicker()"
                class="rounded-xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
            >
                <div class="flex items-start justify-between gap-3">
                    <div>
                        <h2 class="text-sm font-semibold text-zinc-900 dark:text-white">
                            {{ 'smartFleet.rules.pickTitle' | transloco }}
                        </h2>
                        <p class="mt-0.5 max-w-3xl text-xs text-zinc-500 dark:text-zinc-400">
                            {{ 'smartFleet.rules.pickHint' | transloco }}
                        </p>
                    </div>
                    <button
                        type="button"
                        (click)="showTargetPicker.set(false)"
                        [attr.aria-label]="'smartFleet.cancel' | transloco"
                        class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-zinc-200/90 bg-zinc-50 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:text-white"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px]">close</mat-icon>
                    </button>
                </div>

                <div class="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    <button
                        type="button"
                        (click)="choosePick('asset')"
                        class="fleet-card-interactive rounded-xl border p-4 text-left transition-colors"
                        [ngClass]="
                            pickKind() === 'asset'
                                ? 'border-zinc-900 bg-zinc-50 dark:border-zinc-100 dark:bg-zinc-800/70'
                                : 'border-zinc-200/90 bg-white hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-600'
                        "
                    >
                        <mat-icon class="!h-5 !w-5 !text-[20px] text-zinc-700 dark:text-zinc-200">directions_car</mat-icon>
                        <span class="mt-2.5 block text-sm font-semibold text-zinc-900 dark:text-white">
                            {{ tr('smartFleet.rules.scopeAssetOrDriver', 'Single vehicle or driver') }}
                        </span>
                        <span class="mt-0.5 block text-xs text-zinc-500 dark:text-zinc-400">
                            {{ tr('smartFleet.rules.pickAssetOrDriverHint', 'Target one specific vehicle or driver') }}
                        </span>
                    </button>

                    <button
                        type="button"
                        (click)="choosePick('group')"
                        class="fleet-card-interactive rounded-xl border p-4 text-left transition-colors"
                        [ngClass]="
                            pickKind() === 'group'
                                ? 'border-zinc-900 bg-zinc-50 dark:border-zinc-100 dark:bg-zinc-800/70'
                                : 'border-zinc-200/90 bg-white hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-600'
                        "
                    >
                        <mat-icon class="!h-5 !w-5 !text-[20px] text-zinc-700 dark:text-zinc-200">workspaces</mat-icon>
                        <span class="mt-2.5 block text-sm font-semibold text-zinc-900 dark:text-white">
                            {{ tr('smartFleet.rules.scopeGroup', 'Fleet group') }}
                        </span>
                        <span class="mt-0.5 block text-xs text-zinc-500 dark:text-zinc-400">
                            {{ tr('smartFleet.rules.pickGroupAllHint', 'Every vehicle and driver in the group') }}
                        </span>
                    </button>

                    <button
                        type="button"
                        (click)="choosePick('fleet')"
                        class="fleet-card-interactive rounded-xl border border-zinc-200/90 bg-white p-4 text-left transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-600"
                    >
                        <mat-icon class="!h-5 !w-5 !text-[20px] text-zinc-700 dark:text-zinc-200">local_shipping</mat-icon>
                        <span class="mt-2.5 block text-sm font-semibold text-zinc-900 dark:text-white">
                            {{ tr('smartFleet.rules.scopeFleetAll', 'Entire fleet') }}
                        </span>
                        <span class="mt-0.5 block text-xs text-zinc-500 dark:text-zinc-400">
                            {{ tr('smartFleet.rules.pickFleetAllHint', 'All vehicles and drivers (' + assets().length + ')', { count: assets().length }) }}
                        </span>
                    </button>

                    <button
                        type="button"
                        (click)="choosePick('library')"
                        class="fleet-card-interactive rounded-xl border border-zinc-200/90 bg-white p-4 text-left transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-600"
                    >
                        <mat-icon class="!h-5 !w-5 !text-[20px] text-zinc-700 dark:text-zinc-200">bookmark_add</mat-icon>
                        <span class="mt-2.5 block text-sm font-semibold text-zinc-900 dark:text-white">{{
                            'smartFleet.rules.pickLibraryCard' | transloco
                        }}</span>
                        <span class="mt-0.5 block text-xs text-zinc-500 dark:text-zinc-400">{{
                            'smartFleet.rules.pickLibraryCardHint' | transloco
                        }}</span>
                    </button>
                </div>

                <div
                    *ngIf="pickKind() === 'group'"
                    class="mt-4 rounded-xl border border-zinc-200/85 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-950/50"
                >
                    <p *ngIf="!groups().length" class="text-xs text-zinc-500 dark:text-zinc-400">
                        <a
                            routerLink="/smart-fleet/assets"
                            class="font-semibold text-zinc-900 underline underline-offset-4 dark:text-white"
                        >{{ 'smartFleet.rules.pickGroupEmpty' | transloco }}</a>
                    </p>
                    <ul class="flex max-h-64 flex-col gap-1 overflow-auto">
                        <li *ngFor="let group of groups()">
                            <button
                                type="button"
                                class="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-white dark:hover:bg-zinc-800"
                                (click)="openTarget({ group: group })"
                            >
                                <span class="flex min-w-0 items-center gap-2">
                                    <fleet-vehicle-icon
                                        [icon]="groupIcon(group)"
                                        class="h-5 w-8 shrink-0"
                                        [style.color]="groupColor(group)"
                                    ></fleet-vehicle-icon>
                                    <span
                                        class="h-2.5 w-2.5 shrink-0 rounded-full"
                                        [style.background]="groupColor(group)"
                                    ></span>
                                    <span class="truncate font-medium text-zinc-900 dark:text-white">{{ group }}</span>
                                </span>
                                <span class="shrink-0 text-xs tabular-nums text-zinc-500 dark:text-zinc-400">{{ groupSize(group) }}</span>
                            </button>
                        </li>
                    </ul>
                </div>

                <div
                    *ngIf="pickKind() === 'asset'"
                    class="mt-4 rounded-xl border border-zinc-200/85 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-950/50"
                >
                    <p *ngIf="!assets().length" class="text-xs text-zinc-500 dark:text-zinc-400">
                        <a
                            routerLink="/smart-fleet/assets"
                            [queryParams]="{ add: 1 }"
                            class="font-semibold text-zinc-900 underline underline-offset-4 dark:text-white"
                            >{{ 'smartFleet.rules.pickAssetEmpty' | transloco }}</a
                        >
                    </p>
                    <ul class="flex max-h-64 flex-col gap-1 overflow-auto">
                        <li *ngFor="let asset of assets()">
                            <button
                                type="button"
                                class="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-white dark:hover:bg-zinc-800"
                                (click)="openTarget({ asset: asset._id! })"
                            >
                                <span class="flex min-w-0 items-center gap-2.5">
                                    <mat-icon
                                        class="!h-4.5 !w-4.5 !text-[18px] shrink-0"
                                        [ngClass]="
                                            asset.type === 'driver'
                                                ? 'text-blue-600 dark:text-blue-400'
                                                : 'text-zinc-500 dark:text-zinc-400'
                                        "
                                    >
                                        {{ asset.type === 'driver' ? 'badge' : 'directions_car' }}
                                    </mat-icon>
                                    <span class="min-w-0">
                                        <span
                                            class="block truncate text-sm font-medium text-zinc-900 dark:text-white"
                                            [class.font-mono]="asset.type !== 'driver'"
                                        >
                                            {{ assetPrimaryLabel(asset) }}
                                        </span>
                                        <span
                                            *ngIf="assetSecondaryLabel(asset)"
                                            class="block truncate font-mono text-xs text-zinc-500 dark:text-zinc-400"
                                        >
                                            {{ assetSecondaryLabel(asset) }}
                                        </span>
                                    </span>
                                </span>
                                <span class="flex shrink-0 items-center gap-1.5">
                                    <span
                                        class="rounded-md px-2 py-0.5 text-[11px] font-medium"
                                        [ngClass]="
                                            asset.type === 'driver'
                                                ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300'
                                                : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                                        "
                                    >
                                        {{ assetTypeLabelKey(asset.type === 'driver' ? 'driver' : 'vehicle') | transloco }}
                                    </span>
                                    <span
                                        class="max-w-[140px] truncate text-xs text-zinc-500 dark:text-zinc-400"
                                        *ngIf="asset.group"
                                        >{{ asset.group }}</span
                                    >
                                </span>
                            </button>
                        </li>
                    </ul>
                </div>

                <div *ngIf="unassignedRules().length" class="mt-5 border-t border-zinc-200/80 pt-4 dark:border-zinc-800">
                    <h3 class="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        {{ 'smartFleet.rules.boardLibraryTitle' | transloco }}
                    </h3>
                    <ul class="mt-2.5 flex flex-col gap-2">
                        <li
                            *ngFor="let rule of unassignedRules()"
                            class="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-zinc-200/85 bg-zinc-50/50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950/40"
                        >
                            <div class="flex flex-wrap items-center gap-2">
                                <span class="text-xs font-semibold text-zinc-900 dark:text-white">{{
                                    'smartFleet.checkType.' + rule.checkType | transloco
                                }}</span>
                                <span
                                    class="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium"
                                    [ngClass]="
                                        checkAssetTypeForType(rule.checkType) === 'driver'
                                            ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300'
                                            : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                                    "
                                >
                                    {{ assetTypeLabelKey(checkAssetTypeForType(rule.checkType)) | transloco }}
                                </span>
                            </div>
                            <select
                                class="fleet-select rounded-lg border border-zinc-200/90 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
                                [disabled]="assigningRuleId() === rule._id"
                                (change)="assignRule(rule, $any($event.target).value, $event)"
                            >
                                <option value="">{{ 'smartFleet.rules.assignNone' | transloco }}</option>
                                <option *ngFor="let vehicle of vehiclesForRule(rule)" [value]="vehicle._id">
                                    {{ assetOptionLabel(vehicle) }}
                                </option>
                            </select>
                            <span class="w-full text-xs text-zinc-500 dark:text-zinc-400" *ngIf="!vehiclesForRule(rule).length">{{
                                'smartFleet.rules.assignEmpty' | transloco
                            }}</span>
                        </li>
                    </ul>
                </div>
            </section>

            <!-- Enterprise Policy Blueprints (Monochrome Cards with Accurate Check Pills) -->
            <section
                *ngIf="!composing() && !showForm()"
                class="rounded-xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
            >
                <div class="flex flex-wrap items-start justify-between gap-3">
                    <div class="min-w-0">
                        <h2 class="text-sm font-semibold text-zinc-900 dark:text-white">
                            {{ 'smartFleet.rules.blueprintsTitle' | transloco }}
                        </h2>
                        <p class="mt-0.5 max-w-3xl text-xs text-zinc-500 dark:text-zinc-400">
                            {{ 'smartFleet.rules.blueprintsSubtitle' | transloco }}
                        </p>
                    </div>
                </div>

                <div class="mt-4 grid gap-4 md:grid-cols-3">
                    <article
                        *ngFor="let bp of blueprints"
                        class="fleet-card-interactive flex flex-col justify-between gap-4 rounded-xl border border-zinc-200/85 bg-zinc-50/45 p-4 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950/50 dark:hover:border-zinc-700"
                    >
                        <div class="flex flex-col gap-3">
                            <div class="flex items-start justify-between gap-2.5">
                                <div class="flex min-w-0 items-center gap-2.5">
                                    <span
                                        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200/90 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                                    >
                                        <mat-icon class="!h-4.5 !w-4.5 !text-[18px]">{{ bp.icon }}</mat-icon>
                                    </span>
                                    <h3 class="text-sm font-semibold leading-snug text-zinc-900 dark:text-white">
                                        {{ bp.titleKey | transloco }}
                                    </h3>
                                </div>

                                <span
                                    *ngIf="isBlueprintActive(bp); else featuredBadge"
                                    class="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                                >
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">check_circle</mat-icon>
                                    {{ 'smartFleet.rules.blueprintsActive' | transloco }}
                                </span>
                                <ng-template #featuredBadge>
                                    <span
                                        *ngIf="bp.featured"
                                        class="inline-flex shrink-0 items-center rounded-full bg-zinc-900 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white dark:bg-zinc-100 dark:text-zinc-900"
                                    >
                                        {{ tr('smartFleet.rules.blueprintsRecommended', 'Recommended') }}
                                    </span>
                                </ng-template>
                            </div>

                            <p class="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                                {{ tr(bp.bodyKey, bp.bodyFallback) }}
                            </p>

                            <div class="flex flex-wrap gap-1.5">
                                <span
                                    *ngFor="let spec of bp.rules"
                                    class="inline-flex items-center gap-1 rounded-md border border-zinc-200/90 bg-white px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                                >
                                    <mat-icon
                                        class="!h-3.5 !w-3.5 !text-[14px]"
                                        [ngClass]="
                                            checkAssetTypeForType(spec.checkType) === 'driver'
                                                ? 'text-blue-600 dark:text-blue-400'
                                                : 'text-zinc-400 dark:text-zinc-500'
                                        "
                                    >
                                        {{ checkAssetTypeForType(spec.checkType) === 'driver' ? 'badge' : 'directions_car' }}
                                    </mat-icon>
                                    <span>{{ 'smartFleet.checkType.' + spec.checkType | transloco }}</span>
                                    <span class="text-zinc-300 dark:text-zinc-600">\xB7</span>
                                    <span class="text-zinc-500 dark:text-zinc-400">
                                        {{ 'smartFleet.frequency.' + spec.frequency | transloco }}
                                        <ng-container *ngIf="spec.thresholdDays">
                                            ({{ spec.thresholdDays }}d)
                                        </ng-container>
                                    </span>
                                </span>
                            </div>
                        </div>

                        <div class="flex items-center justify-between gap-2 border-t border-zinc-200/70 pt-3 dark:border-zinc-800">
                            <span class="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                                {{ 'smartFleet.channel.inApp' | transloco }} + {{ 'smartFleet.channel.email' | transloco }}
                            </span>

                            <button
                                *ngIf="!isBlueprintActive(bp)"
                                type="button"
                                (click)="applyBlueprint(bp)"
                                [disabled]="applyingBlueprintId() !== null"
                                class="fleet-tactile-btn inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                            >
                                <mat-spinner
                                    *ngIf="applyingBlueprintId() === bp.id"
                                    diameter="14"
                                ></mat-spinner>
                                <mat-icon
                                    *ngIf="applyingBlueprintId() !== bp.id"
                                    class="!h-4 !w-4 !text-[16px] leading-4 !text-white dark:!text-zinc-900"
                                    >bolt</mat-icon
                                >
                                <span>{{ 'smartFleet.rules.blueprintsApply' | transloco }}</span>
                            </button>
                        </div>
                    </article>
                </div>
            </section>

            <!-- Deep-linked target scope boards -->
            <fleet-asset-rules-board *ngIf="composeFleet()" />
            <fleet-asset-rules-board *ngIf="composeLibrary()" [library]="true" />
            <fleet-asset-rules-board
                *ngIf="composeAssetId() as assetId"
                [assetId]="assetId"
            />
            <fleet-asset-rules-board
                *ngIf="composeGroup() as groupName"
                [groupName]="groupName"
            />

            <!-- Slide-Over Rule Composer Drawer (<dialog closedby="any">) -->
            <dialog
                #ruleFormDialog
                closedby="any"
                class="fleet-drawer"
                aria-labelledby="fleet-rule-form-title"
                (close)="onRuleDialogNativeClose()"
                (pointerdown)="onRuleDialogPointerDown($event)"
                (pointerup)="onRuleDialogPointerUp($event)"
            >
                <div
                    *ngIf="showForm()"
                    class="flex h-full min-h-0 flex-col overflow-hidden"
                >
                    <div class="fleet-drawer__header">
                        <div class="flex min-w-0 flex-1 items-start gap-3">
                            <span
                                class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200/90 bg-zinc-50 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                            >
                                <mat-icon class="!h-4.5 !w-4.5 !text-[18px]">tune</mat-icon>
                            </span>
                            <div class="min-w-0">
                                <h2 id="fleet-rule-form-title" class="text-base font-semibold text-zinc-900 dark:text-white">
                                    {{ formTitleKey() | transloco }}
                                </h2>
                                <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                    {{ 'smartFleet.rules.subtitle' | transloco }}
                                </p>
                            </div>
                        </div>
                        <button
                            type="button"
                            (click)="closeRuleForm()"
                            [attr.aria-label]="'smartFleet.cancel' | transloco"
                            class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-50 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700 dark:hover:text-white"
                        >
                            <mat-icon class="!h-4 !w-4 !text-[16px]">close</mat-icon>
                        </button>
                    </div>

                    <div class="fleet-drawer__body">
                        <!-- Scope -->
                        <div>
                            <h3 class="text-sm font-semibold text-zinc-900 dark:text-white">
                                {{ 'smartFleet.rules.stepWho' | transloco }}
                            </h3>
                            <span class="mt-2.5 block text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{{
                                'smartFleet.rules.scope' | transloco
                            }}</span>
                            <div class="mt-2 flex flex-wrap gap-1.5">
                                <button
                                    *ngFor="let scope of scopes"
                                    type="button"
                                    (click)="setScope(scope)"
                                    class="rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors"
                                    [ngClass]="
                                        draft().scope === scope
                                            ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                            : 'border border-zinc-200/90 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                                    "
                                >
                                    {{ scopeOptionLabel(scope) }}
                                </button>
                            </div>
                        </div>

                        <div class="mt-4 grid gap-4 sm:grid-cols-2">
                            <label class="flex flex-col gap-1" *ngIf="draft().scope === 'asset'">
                                <span class="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                    {{ tr('smartFleet.rules.scopeAssetOrDriver', 'Single vehicle or driver') }}
                                </span>
                                <select
                                    [ngModel]="draft().asset"
                                    (ngModelChange)="setField('asset', $event)"
                                    name="asset"
                                    class="fleet-select rounded-lg border border-zinc-200/90 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                                >
                                    <option [ngValue]="undefined">
                                        {{ 'smartFleet.rules.selectAsset' | transloco }}
                                    </option>
                                    <option *ngFor="let asset of assets()" [ngValue]="asset._id">
                                        {{ assetOptionLabel(asset) }}
                                    </option>
                                </select>
                            </label>

                            <label class="flex flex-col gap-1" *ngIf="draft().scope === 'group'">
                                <span class="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{{
                                    'smartFleet.rules.group' | transloco
                                }}</span>
                                <select
                                    [ngModel]="draft().group"
                                    (ngModelChange)="setField('group', $event)"
                                    name="group"
                                    class="fleet-select rounded-lg border border-zinc-200/90 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                                >
                                    <option [ngValue]="undefined">
                                        {{ 'smartFleet.rules.selectGroup' | transloco }}
                                    </option>
                                    <option *ngFor="let group of groups()" [ngValue]="group">
                                        {{ group }}
                                    </option>
                                </select>
                            </label>
                        </div>

                        <!-- Check type -->
                        <div class="mt-6 border-t border-zinc-200/80 pt-5 dark:border-zinc-800">
                            <h3 class="text-sm font-semibold text-zinc-900 dark:text-white">
                                {{ 'smartFleet.rules.stepWhat' | transloco }}
                            </h3>
                            <span class="mt-2.5 block text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{{
                                'smartFleet.rules.checkType' | transloco
                            }}</span>
                            <div class="mt-2 grid gap-2 sm:grid-cols-2">
                                <button
                                    *ngFor="let check of availableChecks()"
                                    type="button"
                                    (click)="selectCheck(check.checkType)"
                                    [disabled]="!isCheckCompatibleWithSelectedAsset(check)"
                                    class="flex flex-col items-start gap-1.5 rounded-xl border p-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                                    [ngClass]="
                                        draft().checkType === check.checkType
                                            ? 'border-zinc-900 bg-zinc-50 ring-1 ring-zinc-900/10 dark:border-zinc-100 dark:bg-zinc-800/70'
                                            : 'border-zinc-200/90 bg-white hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-600'
                                    "
                                >
                                    <div class="flex w-full items-center justify-between gap-2">
                                        <span class="text-xs font-semibold text-zinc-900 dark:text-white">{{
                                            'smartFleet.checkType.' + check.checkType | transloco
                                        }}</span>
                                        <span
                                            class="inline-flex shrink-0 items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold"
                                            [ngClass]="
                                                checkAssetType(check) === 'driver'
                                                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300'
                                                    : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                                            "
                                        >
                                            <mat-icon class="!h-3 !w-3 !text-[12px]">
                                                {{ checkAssetType(check) === 'driver' ? 'badge' : 'directions_car' }}
                                            </mat-icon>
                                            {{ assetTypeLabelKey(checkAssetType(check)) | transloco }}
                                        </span>
                                    </div>
                                    <span class="text-[11px] text-zinc-500 dark:text-zinc-400">{{
                                        'smartFleet.rules.kind_' + check.kind | transloco
                                    }}</span>
                                </button>
                            </div>

                            <!-- Check-specific alert condition -->
                            <div
                                *ngIf="selectedCheck()?.condition as condition"
                                class="mt-3 rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/50"
                            >
                                <p class="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                    {{ 'smartFleet.rules.conditionTitle' | transloco }}
                                </p>
                                <p class="mt-1.5 text-xs text-zinc-800 dark:text-zinc-200">
                                    {{ condition.summaryKey | transloco }}
                                </p>
                                <p
                                    class="mt-1.5 text-xs text-zinc-600 dark:text-zinc-400"
                                    *ngIf="condition.watchLabelKey"
                                >
                                    <span class="font-semibold text-zinc-800 dark:text-zinc-200">{{ 'smartFleet.rules.conditionWatches' | transloco }}:</span>
                                    {{ condition.watchLabelKey | transloco }}
                                </p>
                                <p
                                    class="mt-1 text-xs text-blue-700 dark:text-blue-300"
                                    *ngIf="selectedCheck()?.sharedWith?.length"
                                >
                                    {{
                                        'smartFleet.rules.apiRequestShared'
                                            | transloco: { checks: sharedCheckLabels(selectedCheck()!.sharedWith) }
                                    }}
                                </p>
                            </div>
                        </div>

                        <!-- Frequency & Threshold -->
                        <div class="mt-6 border-t border-zinc-200/80 pt-5 dark:border-zinc-800">
                            <h3 class="text-sm font-semibold text-zinc-900 dark:text-white">
                                {{ 'smartFleet.rules.stepWhen' | transloco }}
                            </h3>
                        </div>

                        <div class="mt-3 grid gap-4 sm:grid-cols-2">
                            <div>
                                <span class="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{{
                                    'smartFleet.rules.frequency' | transloco
                                }}</span>
                                <div class="mt-2 flex flex-wrap gap-1.5">
                                    <button
                                        *ngFor="let frequency of frequencies"
                                        type="button"
                                        (click)="setFrequency(frequency)"
                                        class="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors"
                                        [ngClass]="
                                            draft().frequency === frequency
                                                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                                : 'border border-zinc-200/90 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                                        "
                                    >
                                        {{ 'smartFleet.frequency.' + frequency | transloco }}
                                    </button>
                                </div>

                                <label
                                    class="mt-3 flex flex-col gap-1"
                                    *ngIf="draft().frequency === 'custom'"
                                >
                                    <span class="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{{
                                        'smartFleet.rules.intervalDaysLabel' | transloco
                                    }}</span>
                                    <input
                                        type="number"
                                        min="1"
                                        max="90"
                                        [ngModel]="draft().intervalDays"
                                        (ngModelChange)="setField('intervalDays', $event)"
                                        name="intervalDays"
                                        class="rounded-lg border border-zinc-200/90 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                                    />
                                    <span class="text-xs text-zinc-500 dark:text-zinc-400">{{
                                        'smartFleet.rules.intervalDaysHint' | transloco
                                    }}</span>
                                </label>
                            </div>

                            <label class="flex flex-col gap-1" *ngIf="needsThreshold()">
                                <span class="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{{
                                    thresholdLabelKey() | transloco
                                }}</span>
                                <input
                                    type="number"
                                    min="0"
                                    max="365"
                                    [ngModel]="draft().thresholdDays"
                                    (ngModelChange)="setField('thresholdDays', $event)"
                                    name="thresholdDays"
                                    class="rounded-lg border border-zinc-200/90 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                                />
                                <span class="text-xs text-zinc-500 dark:text-zinc-400">{{
                                    'smartFleet.rules.thresholdHintSpecific' | transloco
                                }}</span>
                            </label>
                        </div>

                        <!-- Live next-10 preview -->
                        <div class="mt-4" *ngIf="draft().checkType">
                            <h4 class="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                {{ 'smartFleet.rules.draftNextRuns' | transloco }}
                            </h4>
                            <ol class="mt-2 grid gap-1 sm:grid-cols-2">
                                <li
                                    *ngFor="let run of draftNextRuns()"
                                    class="rounded-lg bg-zinc-50 px-2.5 py-1.5 text-xs tabular-nums text-zinc-700 dark:bg-zinc-950/60 dark:text-zinc-300"
                                >
                                    <span class="font-semibold text-zinc-400 dark:text-zinc-500">{{ run.index }}.</span>
                                    {{ run.at | date: 'medium' }}
                                </li>
                            </ol>
                        </div>

                        <!-- Channels -->
                        <div class="mt-5 border-t border-zinc-200/80 pt-5 dark:border-zinc-800">
                            <span class="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{{
                                'smartFleet.rules.channels' | transloco
                            }}</span>
                            <div class="mt-2 flex flex-wrap gap-2">
                                <button
                                    *ngFor="let channel of channelOptions"
                                    type="button"
                                    (click)="toggleChannel(channel)"
                                    class="inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors"
                                    [ngClass]="
                                        isChannelSelected(channel)
                                            ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                                            : 'border-zinc-200/90 bg-white text-zinc-700 hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200'
                                    "
                                >
                                    <span
                                        class="flex h-7 w-7 shrink-0 items-center justify-center rounded-md"
                                        [ngClass]="channelTone(channel, isChannelSelected(channel))"
                                    >
                                        <fleet-channel-icon [channel]="channel" />
                                    </span>
                                    {{ 'smartFleet.channel.' + channel | transloco }}
                                </button>
                            </div>
                        </div>

                        <div class="mt-4 grid gap-4 sm:grid-cols-2">
                            <label class="flex flex-col gap-1" *ngIf="isChannelSelected('email')">
                                <span class="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{{
                                    'smartFleet.rules.emailRecipients' | transloco
                                }}</span>
                                <input
                                    type="text"
                                    [ngModel]="draft().emailRecipients"
                                    (ngModelChange)="setField('emailRecipients', $event)"
                                    name="emailRecipients"
                                    placeholder="ops@company.com, fleet@company.com"
                                    class="rounded-lg border border-zinc-200/90 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                                />
                                <span class="text-xs text-zinc-500 dark:text-zinc-400">{{
                                    'smartFleet.rules.emailHint' | transloco
                                }}</span>
                            </label>

                            <label class="flex flex-col gap-1" *ngIf="isChannelSelected('sms')">
                                <span class="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{{
                                    'smartFleet.rules.smsRecipients' | transloco
                                }}</span>
                                <input
                                    type="text"
                                    [ngModel]="draft().smsRecipients"
                                    (ngModelChange)="setField('smsRecipients', $event)"
                                    name="smsRecipients"
                                    placeholder="+573001112233"
                                    class="rounded-lg border border-zinc-200/90 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                                />
                                <span class="text-xs text-zinc-500 dark:text-zinc-400">{{
                                    'smartFleet.rules.smsHint' | transloco
                                }}</span>
                            </label>

                            <label class="flex flex-col gap-1" *ngIf="isChannelSelected('whatsapp')">
                                <span class="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{{
                                    'smartFleet.rules.whatsappRecipients' | transloco
                                }}</span>
                                <input
                                    type="text"
                                    [ngModel]="draft().whatsappRecipients"
                                    (ngModelChange)="setField('whatsappRecipients', $event)"
                                    name="whatsappRecipients"
                                    placeholder="+573001112233"
                                    class="rounded-lg border border-zinc-200/90 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                                />
                                <span class="text-xs text-zinc-500 dark:text-zinc-400">{{
                                    'smartFleet.rules.whatsappHint' | transloco
                                }}</span>
                            </label>

                            <label class="flex flex-col gap-1 sm:col-span-2" *ngIf="isChannelSelected('webhook')">
                                <span class="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                    <span>{{ 'smartFleet.rules.webhookUrl' | transloco }}</span>
                                    <verifik-docs-link topic="smartFleetWebhooks" variant="inline" />
                                </span>
                                <input
                                    type="url"
                                    [ngModel]="draft().webhookUrl"
                                    (ngModelChange)="setField('webhookUrl', $event)"
                                    name="webhookUrl"
                                    placeholder="https://example.com/hooks/fleet"
                                    class="rounded-lg border border-zinc-200/90 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                                />
                                <span class="text-xs text-zinc-500 dark:text-zinc-400">
                                    {{ 'smartFleet.rules.webhookHint' | transloco }}
                                </span>
                            </label>
                        </div>

                        <!-- Live cost estimate -->
                        <div
                            class="mt-5 rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/60"
                            *ngIf="draft().checkType"
                        >
                            <div class="flex flex-wrap items-center gap-2">
                                <mat-icon class="!h-4.5 !w-4.5 !text-[18px] text-zinc-700 dark:text-zinc-200">calculate</mat-icon>
                                <span class="text-xs font-semibold text-zinc-900 dark:text-white">{{
                                    'smartFleet.rules.estimateTitle' | transloco
                                }}</span>
                                <mat-spinner *ngIf="isEstimating()" diameter="14"></mat-spinner>
                            </div>

                            <ng-container *ngIf="estimate() as data">
                                <p class="mt-2 text-xs text-zinc-700 dark:text-zinc-300">
                                    {{
                                        'smartFleet.rules.estimateSummary'
                                            | transloco
                                                : {
                                                      assets: data.scope.assetCount,
                                                      credits: (data.rule.totalCredits | number: '1.0-2')
                                                  }
                                    }}
                                </p>
                                <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                                    {{
                                        'smartFleet.rules.estimateFleetTotal'
                                            | transloco
                                                : {
                                                      credits: (data.projectedFleetMonthly | number: '1.0-2'),
                                                      current: (data.currentFleetMonthly.totalCredits | number: '1.0-2'),
                                                      projected: (data.projectedFleetMonthly | number: '1.0-2')
                                                  }
                                    }}
                                </p>
                            </ng-container>
                        </div>
                    </div>

                    <div class="fleet-drawer__footer fleet-form-actions">
                        <button
                            type="button"
                            (click)="closeRuleForm()"
                            class="inline-flex min-h-[36px] items-center justify-center rounded-lg border border-zinc-200/90 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                        >
                            {{ 'smartFleet.cancel' | transloco }}
                        </button>
                        <button
                            type="button"
                            [disabled]="!canSave() || isSaving()"
                            (click)="save()"
                            class="fleet-tactile-btn inline-flex min-h-[36px] items-center justify-center gap-2 rounded-lg bg-zinc-900 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                        >
                            <mat-spinner *ngIf="isSaving()" diameter="14"></mat-spinner>
                            <span>{{ 'smartFleet.rules.save' | transloco }}</span>
                        </button>
                    </div>
                </div>
            </dialog>

            <!-- Rule detail + schedule -->
            <div
                *ngIf="detailRule() as rule"
                class="rounded-xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
            >
                <div class="flex flex-wrap items-start justify-between gap-3">
                    <div class="min-w-0">
                        <div class="flex flex-wrap items-center gap-2">
                            <h2 class="text-sm font-semibold text-zinc-900 dark:text-white">
                                {{ 'smartFleet.rules.details' | transloco }}
                            </h2>
                            <span
                                class="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium"
                                [ngClass]="
                                    checkAssetTypeForType(rule.checkType) === 'driver'
                                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300'
                                        : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                                "
                            >
                                {{ assetTypeLabelKey(checkAssetTypeForType(rule.checkType)) | transloco }}
                            </span>
                        </div>
                        <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                            {{ 'smartFleet.checkType.' + rule.checkType | transloco }}
                            \xB7 {{ scopeLabel(rule) }}
                            \xB7 {{ frequencyLabel(rule) }}
                        </p>
                    </div>
                    <div class="fleet-actions flex shrink-0 items-center gap-2">
                        <button
                            type="button"
                            (click)="editFromDetail()"
                            class="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                        >
                            <mat-icon class="!h-4 !w-4 !text-[16px]">edit</mat-icon>
                            {{ 'smartFleet.rules.edit' | transloco }}
                        </button>
                        <button
                            type="button"
                            (click)="closeDetail()"
                            [matTooltip]="'smartFleet.cancel' | transloco"
                            class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200/90 bg-zinc-50 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:text-white"
                        >
                            <mat-icon class="!h-4 !w-4 !text-[16px]">close</mat-icon>
                        </button>
                    </div>
                </div>

                <div class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                        <span class="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{{
                            'smartFleet.rules.scope' | transloco
                        }}</span>
                        <p class="mt-1 text-sm font-medium text-zinc-900 dark:text-white">{{ scopeLabel(rule) }}</p>
                    </div>
                    <div>
                        <span class="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{{
                            'smartFleet.rules.frequency' | transloco
                        }}</span>
                        <p class="mt-1 text-sm font-medium text-zinc-900 dark:text-white">
                            {{ frequencyLabel(rule) }}
                        </p>
                    </div>
                    <div>
                        <span class="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{{
                            'smartFleet.rules.channels' | transloco
                        }}</span>
                        <p class="mt-1 flex flex-wrap gap-1">
                            <span
                                *ngFor="let channel of rule.channels || []"
                                class="rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                                >{{ 'smartFleet.channel.' + channel | transloco }}</span
                            >
                        </p>
                    </div>
                    <div>
                        <span class="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{{
                            'smartFleet.rules.lastTriggered' | transloco
                        }}</span>
                        <p class="mt-1 text-sm tabular-nums text-zinc-900 dark:text-white">
                            {{ rule.lastTriggeredAt ? (rule.lastTriggeredAt | date: 'medium') : '\u2014' }}
                        </p>
                    </div>
                </div>

                <p
                    class="mt-3 text-xs text-zinc-500 dark:text-zinc-400"
                    *ngIf="schedule() as data"
                >
                    {{ 'smartFleet.rules.affectsCount' | transloco: { count: data.assetCount } }}
                    \xB7
                    {{ 'smartFleet.rules.intervalNote' | transloco: { interval: intervalLabel(data.intervalMs) } }}
                </p>

                <div class="mt-5 grid gap-6 lg:grid-cols-2">
                    <div>
                        <h3 class="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                            {{ 'smartFleet.rules.nextRuns' | transloco }}
                        </h3>
                        <div class="mt-3 flex flex-col gap-2 py-2" *ngIf="isLoadingSchedule()">
                            <div class="fleet-skeleton h-8 w-full"></div>
                            <div class="fleet-skeleton h-8 w-full"></div>
                            <div class="fleet-skeleton h-8 w-3/4"></div>
                        </div>
                        <ol
                            class="mt-3 divide-y divide-zinc-100 dark:divide-zinc-800"
                            *ngIf="!isLoadingSchedule() && schedule()?.nextRuns?.length"
                        >
                            <li
                                *ngFor="let run of schedule()!.nextRuns"
                                class="flex items-center gap-3 py-2 text-xs tabular-nums"
                            >
                                <span
                                    class="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-zinc-100 text-[11px] font-semibold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                                    >{{ run.index }}</span
                                >
                                <span class="text-zinc-900 dark:text-white">{{
                                    run.at | date: 'medium'
                                }}</span>
                            </li>
                        </ol>
                        <p
                            class="mt-3 text-xs text-zinc-500 dark:text-zinc-400"
                            *ngIf="!isLoadingSchedule() && !schedule()?.nextRuns?.length"
                        >
                            {{ 'smartFleet.rules.noUpcoming' | transloco }}
                        </p>
                    </div>

                    <div>
                        <h3 class="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                            {{ 'smartFleet.rules.upcomingVehicles' | transloco }}
                        </h3>
                        <div class="mt-3 flex flex-col gap-2 py-2" *ngIf="isLoadingSchedule()">
                            <div class="fleet-skeleton h-8 w-full"></div>
                            <div class="fleet-skeleton h-8 w-full"></div>
                            <div class="fleet-skeleton h-8 w-3/4"></div>
                        </div>
                        <ul
                            class="mt-3 divide-y divide-zinc-100 dark:divide-zinc-800"
                            *ngIf="!isLoadingSchedule() && schedule()?.upcomingAssets?.length"
                        >
                            <li
                                *ngFor="let asset of schedule()!.upcomingAssets"
                                class="flex flex-wrap items-center justify-between gap-2 py-2 text-xs"
                            >
                                <a
                                    class="font-semibold text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900 dark:text-white dark:decoration-zinc-700 dark:hover:decoration-white"
                                    [routerLink]="['/smart-fleet/assets', asset.assetId]"
                                >
                                    {{ upcomingAssetLabel(asset) }}
                                    <span
                                        class="ml-1 font-normal text-zinc-500 dark:text-zinc-400"
                                        *ngIf="asset.nickname && asset.plate"
                                        >{{ asset.nickname }}</span
                                    >
                                </a>
                                <span class="tabular-nums text-zinc-500 dark:text-zinc-400">{{
                                    asset.nextCheckAt
                                        ? (asset.nextCheckAt | date: 'short')
                                        : ('smartFleet.rules.dueSoon' | transloco)
                                }}</span>
                            </li>
                        </ul>
                        <p
                            class="mt-3 text-xs text-zinc-500 dark:text-zinc-400"
                            *ngIf="!isLoadingSchedule() && !schedule()?.upcomingAssets?.length"
                        >
                            {{ 'smartFleet.rules.noUpcoming' | transloco }}
                        </p>
                    </div>
                </div>
            </div>

            <!-- Rules list -->
            <div
                class="overflow-hidden rounded-xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
            >
                <div class="flex flex-col gap-3 p-5" *ngIf="isLoading() && !rules().length">
                    <div class="fleet-skeleton h-10 w-full"></div>
                    <div class="fleet-skeleton h-12 w-full"></div>
                    <div class="fleet-skeleton h-12 w-full"></div>
                    <div class="fleet-skeleton h-12 w-full"></div>
                </div>

                <div
                    class="flex flex-col items-center justify-center px-6 py-14 text-center"
                    *ngIf="!isLoading() && !rules().length"
                >
                    <div class="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200/90 bg-zinc-50 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                        <mat-icon class="!h-5 !w-5 !text-[20px]">rule</mat-icon>
                    </div>
                    <p class="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        {{ 'smartFleet.rules.empty' | transloco }}
                    </p>
                </div>

                <div class="fleet-table-region" *ngIf="rules().length">
                    <table class="w-full text-left">
                        <thead>
                            <tr class="border-b border-zinc-200/80 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                                <th scope="col" class="px-5 py-3">{{ 'smartFleet.rules.check' | transloco }}</th>
                                <th scope="col" class="px-5 py-3">{{ 'smartFleet.rules.scope' | transloco }}</th>
                                <th scope="col" class="px-5 py-3">{{ 'smartFleet.rules.frequency' | transloco }}</th>
                                <th scope="col" class="px-5 py-3">{{ 'smartFleet.rules.channels' | transloco }}</th>
                                <th scope="col" class="px-5 py-3">
                                    {{ 'smartFleet.rules.lastTriggered' | transloco }}
                                </th>
                                <th scope="col" class="px-5 py-3"></th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                            <tr
                                *ngFor="let rule of rules()"
                                class="cursor-pointer text-sm transition-colors hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40"
                                [ngClass]="{
                                    'bg-zinc-100/70 dark:bg-zinc-800/60': detailRule()?._id === rule._id,
                                    'opacity-50': !rule.isActive
                                }"
                                (click)="openDetail(rule)"
                            >
                                <td class="px-5 py-3">
                                    <div class="flex flex-wrap items-center gap-2">
                                        <span class="font-semibold text-zinc-900 dark:text-white">{{
                                            'smartFleet.checkType.' + rule.checkType | transloco
                                        }}</span>
                                        <span
                                            class="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium"
                                            [ngClass]="
                                                checkAssetTypeForType(rule.checkType) === 'driver'
                                                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300'
                                                    : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                                            "
                                        >
                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">
                                                {{
                                                    checkAssetTypeForType(rule.checkType) === 'driver'
                                                        ? 'badge'
                                                        : 'directions_car'
                                                }}
                                            </mat-icon>
                                            {{ assetTypeLabelKey(checkAssetTypeForType(rule.checkType)) | transloco }}
                                        </span>
                                        <span
                                            class="text-xs text-zinc-500 dark:text-zinc-400"
                                            *ngIf="rule.thresholdDays"
                                            >{{
                                                'smartFleet.rules.thresholdSummary'
                                                    | transloco: { days: rule.thresholdDays }
                                            }}</span
                                        >
                                    </div>
                                </td>
                                <td class="px-5 py-3">
                                    <a
                                        class="text-xs font-semibold text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900 dark:text-zinc-100 dark:decoration-zinc-700 dark:hover:decoration-zinc-100"
                                        [routerLink]="['/smart-fleet/watch-rules']"
                                        [queryParams]="targetQuery(rule)"
                                        (click)="$event.stopPropagation()"
                                        >{{ scopeLabel(rule) }}</a
                                    >
                                </td>
                                <td class="px-5 py-3 text-xs text-zinc-600 dark:text-zinc-300">
                                    {{ frequencyLabel(rule) }}
                                </td>
                                <td class="px-5 py-3">
                                    <span
                                        *ngFor="let channel of rule.channels"
                                        class="mr-1 inline-flex rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                                        >{{ 'smartFleet.channel.' + channel | transloco }}</span
                                    >
                                </td>
                                <td class="px-5 py-3 text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                                    {{ rule.lastTriggeredAt ? (rule.lastTriggeredAt | date: 'short') : '\u2014' }}
                                </td>
                                <td class="px-5 py-3">
                                    <div class="flex items-center justify-end gap-1">
                                        <button
                                            type="button"
                                            (click)="openTarget(targetQuery(rule)); $event.stopPropagation()"
                                            [matTooltip]="'smartFleet.rules.edit' | transloco"
                                            class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                                        >
                                            <mat-icon class="!h-4 !w-4 !text-[18px]">edit</mat-icon>
                                        </button>
                                        <button
                                            type="button"
                                            (click)="toggleRule(rule, $event)"
                                            [matTooltip]="
                                                (rule.isActive
                                                    ? 'smartFleet.rules.pause'
                                                    : 'smartFleet.rules.resume'
                                                ) | transloco
                                            "
                                            class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                                        >
                                            <mat-icon class="!h-4 !w-4 !text-[18px]">{{
                                                rule.isActive ? 'pause' : 'play_arrow'
                                            }}</mat-icon>
                                        </button>
                                        <button
                                            type="button"
                                            (click)="deleteRule(rule, $event)"
                                            [matTooltip]="'smartFleet.rules.delete' | transloco"
                                            class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-rose-600 transition-colors hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
                                        >
                                            <mat-icon class="!h-4 !w-4 !text-[18px]">delete</mat-icon>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </main>
</div>
` }]
  }], () => [], { _ruleFormDialog: [{
    type: ViewChild,
    args: ["ruleFormDialog"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FleetWatchRulesComponent, { className: "FleetWatchRulesComponent", filePath: "src/app/modules/smart-fleet/watch-rules/fleet-watch-rules.component.ts", lineNumber: 174 });
})();
export {
  FleetWatchRulesComponent
};
//# sourceMappingURL=chunk-PSQYYXBH.js.map
