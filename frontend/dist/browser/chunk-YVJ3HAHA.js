import {
  FleetChannelIconComponent,
  fleetChannelTone
} from "./chunk-SETSAVP7.js";
import {
  FleetVehicleIconComponent
} from "./chunk-PI6CSWEI.js";
import {
  FleetDialogBackdropTracker,
  syncModalDialog
} from "./chunk-Y7B2H23W.js";
import {
  FleetNavComponent
} from "./chunk-YQBE6BX7.js";
import "./chunk-H2MJK6SS.js";
import "./chunk-SXOKGPQ7.js";
import {
  AuthRequiredGateService
} from "./chunk-56BHLORC.js";
import {
  FLEET_GROUP_COLOR_DEFAULT,
  FLEET_GROUP_ICON_DEFAULT,
  SmartFleetService,
  fleetAssetSupportsCheck,
  normalizeFleetGroup,
  parseFleetPhones
} from "./chunk-4NOKPMFU.js";
import {
  FuseConfirmationService
} from "./chunk-OMLPKAVD.js";
import "./chunk-QI2XHE3E.js";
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
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-LW5VPDEG.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-KPJIDDLL.js";
import "./chunk-TKHSV5E7.js";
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
} from "./chunk-2WYJ6R7E.js";
import {
  TranslocoModule,
  TranslocoPipe,
  TranslocoService,
  takeUntilDestroyed
} from "./chunk-MTVFKSFA.js";
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule
} from "./chunk-6EMV4K5Y.js";
import "./chunk-E7WJJ6NH.js";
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
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵviewQuery
} from "./chunk-ZLFIHVQ6.js";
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
var _c6 = (a0, a1, a2) => ({ "bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200": a0, "bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200": a1, "bg-red-50 text-red-900 dark:bg-red-950/40 dark:text-red-200": a2 });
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
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(5, _c3, ctx_r0.assetId))("ngClass", ctx_r0.mode() === "asset" ? "bg-amber-600 text-white dark:bg-amber-500 dark:text-gray-950" : "text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-gray-800");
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
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(6, _c2, name_r2))("ngClass", ctx_r0.mode() === "group" ? "bg-amber-600 text-white dark:bg-amber-500 dark:text-gray-950" : "text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-gray-800");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 3, "smartFleet.rules.scopeGroupNamed", \u0275\u0275pureFunction1(8, _c4, name_r2)), " ");
  }
}
function FleetAssetRulesBoardComponent_mat_spinner_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 15);
  }
}
function FleetAssetRulesBoardComponent_div_23_p_4_Template(rf, ctx) {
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
function FleetAssetRulesBoardComponent_div_23_div_5_span_1_Template(rf, ctx) {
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
function FleetAssetRulesBoardComponent_div_23_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275template(1, FleetAssetRulesBoardComponent_div_23_div_5_span_1_Template, 4, 4, "span", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.covered());
  }
}
function FleetAssetRulesBoardComponent_div_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "p", 17);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, FleetAssetRulesBoardComponent_div_23_p_4_Template, 3, 3, "p", 18)(5, FleetAssetRulesBoardComponent_div_23_div_5_Template, 2, 1, "div", 19);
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
function FleetAssetRulesBoardComponent_div_24_li_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 29)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 30);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 31);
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
    \u0275\u0275property("ngClass", ctx_r0.checkAssetTypeForType(rule_r4.checkType) === "driver" ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300" : "bg-stone-200/70 text-stone-700 dark:bg-gray-800 dark:text-stone-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 6, ctx_r0.assetTypeLabelKey(ctx_r0.checkAssetTypeForType(rule_r4.checkType))), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" \xB7 ", \u0275\u0275pipeBind1(9, 8, "smartFleet.frequency." + (rule_r4.frequency || "weekly")), " ");
  }
}
function FleetAssetRulesBoardComponent_div_24_Template(rf, ctx) {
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
    \u0275\u0275template(8, FleetAssetRulesBoardComponent_div_24_li_8_Template, 10, 10, "li", 28);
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
function FleetAssetRulesBoardComponent_div_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275element(1, "div", 33)(2, "div", 34);
    \u0275\u0275elementEnd();
  }
}
function FleetAssetRulesBoardComponent_div_26_p_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 47);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.rules.allAdded"), " ");
  }
}
function FleetAssetRulesBoardComponent_div_26_button_10_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 55);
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
function FleetAssetRulesBoardComponent_div_26_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function FleetAssetRulesBoardComponent_div_26_button_10_Template_button_click_0_listener() {
      const check_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.addCheck(check_r6));
    });
    \u0275\u0275elementStart(1, "span", 2)(2, "span", 49)(3, "span", 37);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 50)(7, "mat-icon", 51);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "span", 52);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, FleetAssetRulesBoardComponent_div_26_button_10_span_13_Template, 2, 1, "span", 53);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 54);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const check_r6 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", !ctx_r0.isReady(check_r6));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 9, "smartFleet.checkType." + check_r6.checkType));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.checkAssetType(check_r6) === "driver" ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300" : "bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-300");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.checkAssetType(check_r6) === "driver" ? "badge" : "directions_car", " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 11, ctx_r0.assetTypeLabelKey(ctx_r0.checkAssetType(check_r6))), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.endpointLabel(check_r6));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.isReady(check_r6));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.isReady(check_r6) ? "bg-amber-600 text-white dark:bg-amber-500 dark:text-gray-950" : "bg-stone-200 text-stone-500 dark:bg-gray-800 dark:text-stone-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 13, "smartFleet.rules.addCheck"));
  }
}
function FleetAssetRulesBoardComponent_div_26_label_18_option_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 59);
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
function FleetAssetRulesBoardComponent_div_26_label_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 56)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "select", 57);
    \u0275\u0275listener("ngModelChange", function FleetAssetRulesBoardComponent_div_26_label_18_Template_select_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.testAssetId.set($event));
    });
    \u0275\u0275template(5, FleetAssetRulesBoardComponent_div_26_label_18_option_5_Template, 2, 2, "option", 58);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "smartFleet.rules.testOn"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r0.testAssetId());
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.testPool());
  }
}
function FleetAssetRulesBoardComponent_div_26_p_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 60);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.rules.testNeedVehicle"), " ");
  }
}
function FleetAssetRulesBoardComponent_div_26_p_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 61);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.rules.emptyMonitored"), " ");
  }
}
function FleetAssetRulesBoardComponent_div_26_article_22_label_18_option_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 59);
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
function FleetAssetRulesBoardComponent_div_26_article_22_label_18_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 82);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartFleet.rules.assignEmpty"));
  }
}
function FleetAssetRulesBoardComponent_div_26_article_22_label_18_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 82);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartFleet.rules.assignVehicleHint"));
  }
}
function FleetAssetRulesBoardComponent_div_26_article_22_label_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 77)(1, "span", 78);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "select", 79);
    \u0275\u0275listener("ngModelChange", function FleetAssetRulesBoardComponent_div_26_article_22_label_18_Template_select_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r11);
      const card_r10 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.setAssignAsset(card_r10, $event));
    });
    \u0275\u0275elementStart(5, "option", 80);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, FleetAssetRulesBoardComponent_div_26_article_22_label_18_option_8_Template, 2, 2, "option", 58);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, FleetAssetRulesBoardComponent_div_26_article_22_label_18_span_9_Template, 3, 3, "span", 81)(10, FleetAssetRulesBoardComponent_div_26_article_22_label_18_span_10_Template, 3, 3, "span", 81);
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
function FleetAssetRulesBoardComponent_div_26_article_22_button_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 83);
    \u0275\u0275listener("click", function FleetAssetRulesBoardComponent_div_26_article_22_button_23_Template_button_click_0_listener() {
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
    \u0275\u0275property("ngClass", card_r10.frequency === frequency_r14 ? "bg-amber-600 text-white dark:bg-amber-500 dark:text-gray-950" : "border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 dark:border-gray-700 dark:bg-gray-950 dark:text-stone-300 dark:hover:bg-gray-800");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "smartFleet.frequency." + frequency_r14), " ");
  }
}
function FleetAssetRulesBoardComponent_div_26_article_22_label_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 84)(1, "span", 82);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 85);
    \u0275\u0275listener("ngModelChange", function FleetAssetRulesBoardComponent_div_26_article_22_label_24_Template_input_ngModelChange_4_listener($event) {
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
function FleetAssetRulesBoardComponent_div_26_article_22_label_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 84)(1, "span", 82);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 86);
    \u0275\u0275listener("ngModelChange", function FleetAssetRulesBoardComponent_div_26_article_22_label_25_Template_input_ngModelChange_4_listener($event) {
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
function FleetAssetRulesBoardComponent_div_26_article_22_button_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 87);
    \u0275\u0275listener("click", function FleetAssetRulesBoardComponent_div_26_article_22_button_30_Template_button_click_0_listener() {
      const channel_r18 = \u0275\u0275restoreView(_r17).$implicit;
      const card_r10 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleChannel(card_r10, channel_r18));
    });
    \u0275\u0275elementStart(1, "span", 88);
    \u0275\u0275element(2, "fleet-channel-icon", 89);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const channel_r18 = ctx.$implicit;
    const card_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", card_r10.channels.includes(channel_r18) ? "border-amber-600 bg-amber-600 text-white dark:border-amber-500 dark:bg-amber-500 dark:text-gray-950" : "border-stone-200 bg-white text-stone-800 hover:border-stone-300 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-100");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.channelTone(channel_r18, card_r10.channels.includes(channel_r18)));
    \u0275\u0275advance();
    \u0275\u0275property("channel", channel_r18);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 4, "smartFleet.channel." + channel_r18), " ");
  }
}
function FleetAssetRulesBoardComponent_div_26_article_22_label_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 84)(1, "span", 82);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 90);
    \u0275\u0275listener("ngModelChange", function FleetAssetRulesBoardComponent_div_26_article_22_label_31_Template_input_ngModelChange_4_listener($event) {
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
function FleetAssetRulesBoardComponent_div_26_article_22_label_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 84)(1, "span", 82);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 91);
    \u0275\u0275listener("ngModelChange", function FleetAssetRulesBoardComponent_div_26_article_22_label_32_Template_input_ngModelChange_4_listener($event) {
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
function FleetAssetRulesBoardComponent_div_26_article_22_label_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 84)(1, "span", 82);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 91);
    \u0275\u0275listener("ngModelChange", function FleetAssetRulesBoardComponent_div_26_article_22_label_33_Template_input_ngModelChange_4_listener($event) {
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
function FleetAssetRulesBoardComponent_div_26_article_22_label_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 84)(1, "span", 82);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 92);
    \u0275\u0275listener("ngModelChange", function FleetAssetRulesBoardComponent_div_26_article_22_label_34_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r22);
      const card_r10 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.setWebhook(card_r10, $event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const card_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "smartFleet.rules.webhookUrl"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", card_r10.webhookUrl);
  }
}
function FleetAssetRulesBoardComponent_div_26_article_22_mat_spinner_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 93);
  }
}
function FleetAssetRulesBoardComponent_div_26_article_22_div_41_ul_3_li_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "span", 98);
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
function FleetAssetRulesBoardComponent_div_26_article_22_div_41_ul_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 96);
    \u0275\u0275template(1, FleetAssetRulesBoardComponent_div_26_article_22_div_41_ul_3_li_1_Template, 4, 2, "li", 97);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.testResult().rows);
  }
}
function FleetAssetRulesBoardComponent_div_26_article_22_div_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 94)(1, "p");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, FleetAssetRulesBoardComponent_div_26_article_22_div_41_ul_3_Template, 2, 1, "ul", 95);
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
function FleetAssetRulesBoardComponent_div_26_article_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 62)(1, "div", 63)(2, "div", 2)(3, "div", 49)(4, "p", 37);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 50)(8, "mat-icon", 51);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "p", 64);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "button", 65);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275listener("click", function FleetAssetRulesBoardComponent_div_26_article_22_Template_button_click_14_listener() {
      const card_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.removeCard(card_r10));
    });
    \u0275\u0275elementStart(16, "mat-icon", 66);
    \u0275\u0275text(17, "delete");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(18, FleetAssetRulesBoardComponent_div_26_article_22_label_18_Template, 11, 10, "label", 67);
    \u0275\u0275elementStart(19, "p", 68);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 21);
    \u0275\u0275template(23, FleetAssetRulesBoardComponent_div_26_article_22_button_23_Template, 3, 4, "button", 69);
    \u0275\u0275elementEnd();
    \u0275\u0275template(24, FleetAssetRulesBoardComponent_div_26_article_22_label_24_Template, 5, 4, "label", 70)(25, FleetAssetRulesBoardComponent_div_26_article_22_label_25_Template, 5, 4, "label", 70);
    \u0275\u0275elementStart(26, "p", 68);
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div", 71);
    \u0275\u0275template(30, FleetAssetRulesBoardComponent_div_26_article_22_button_30_Template, 5, 6, "button", 72);
    \u0275\u0275elementEnd();
    \u0275\u0275template(31, FleetAssetRulesBoardComponent_div_26_article_22_label_31_Template, 5, 4, "label", 70)(32, FleetAssetRulesBoardComponent_div_26_article_22_label_32_Template, 5, 4, "label", 70)(33, FleetAssetRulesBoardComponent_div_26_article_22_label_33_Template, 5, 4, "label", 70)(34, FleetAssetRulesBoardComponent_div_26_article_22_label_34_Template, 5, 4, "label", 70);
    \u0275\u0275elementStart(35, "div", 73)(36, "button", 74);
    \u0275\u0275pipe(37, "transloco");
    \u0275\u0275listener("click", function FleetAssetRulesBoardComponent_div_26_article_22_Template_button_click_36_listener() {
      const card_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.test(card_r10));
    });
    \u0275\u0275template(38, FleetAssetRulesBoardComponent_div_26_article_22_mat_spinner_38_Template, 1, 0, "mat-spinner", 75);
    \u0275\u0275text(39);
    \u0275\u0275pipe(40, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(41, FleetAssetRulesBoardComponent_div_26_article_22_div_41_Template, 4, 7, "div", 76);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_24_0;
    const card_r10 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 22, "smartFleet.checkType." + card_r10.check.checkType), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.checkAssetType(card_r10.check) === "driver" ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300" : "bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-300");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.checkAssetType(card_r10.check) === "driver" ? "badge" : "directions_car", " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 24, ctx_r0.assetTypeLabelKey(ctx_r0.checkAssetType(card_r10.check))), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.endpointLabel(card_r10.check), " ");
    \u0275\u0275advance();
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(15, 26, "smartFleet.rules.removeEndpoint"));
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r0.mode() === "library");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 28, "smartFleet.rules.period"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r0.frequencies);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", card_r10.frequency === "custom");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", card_r10.check.kind === "threshold");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(28, 30, "smartFleet.rules.notifyVia"), " ");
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
    \u0275\u0275property("disabled", !ctx_r0.canTest(card_r10))("matTooltip", \u0275\u0275pipeBind1(37, 32, "smartFleet.rules.testHint"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.testingCheck() === card_r10.check.checkType);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(40, 34, "smartFleet.rules.test"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ((tmp_24_0 = ctx_r0.testResult()) == null ? null : tmp_24_0.checkType) === card_r10.check.checkType);
  }
}
function FleetAssetRulesBoardComponent_div_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35)(1, "section", 36)(2, "h3", 37);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 26);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, FleetAssetRulesBoardComponent_div_26_p_8_Template, 3, 3, "p", 38);
    \u0275\u0275elementStart(9, "div", 39);
    \u0275\u0275template(10, FleetAssetRulesBoardComponent_div_26_button_10_Template, 17, 15, "button", 40);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "section", 41)(12, "h3", 37);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 26);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(18, FleetAssetRulesBoardComponent_div_26_label_18_Template, 6, 5, "label", 42)(19, FleetAssetRulesBoardComponent_div_26_p_19_Template, 3, 3, "p", 43);
    \u0275\u0275elementStart(20, "div", 44);
    \u0275\u0275template(21, FleetAssetRulesBoardComponent_div_26_p_21_Template, 3, 3, "p", 45)(22, FleetAssetRulesBoardComponent_div_26_article_22_Template, 42, 36, "article", 46);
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
    return selected ? "bg-white/20 text-white dark:bg-gray-950/15 dark:text-gray-950" : fleetChannelTone(channel);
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
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FleetAssetRulesBoardComponent, selectors: [["fleet-asset-rules-board"]], inputs: { assetId: "assetId", groupName: "groupName", library: "library" }, decls: 27, vars: 25, consts: [[1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-5", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "min-w-0"], [1, "text-base", "font-semibold", "text-stone-900", "dark:text-white"], [4, "ngIf"], [1, "mt-1", "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "mt-3", "flex", "flex-wrap", "gap-1.5"], ["routerLink", "/smart-fleet/watch-rules", "class", "rounded-xl px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600", 3, "queryParams", "ngClass", 4, "ngIf"], ["routerLink", "/smart-fleet/watch-rules", 1, "rounded-xl", "px-3", "py-1", "text-xs", "font-medium", "transition-colors", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-amber-600", 3, "queryParams", "ngClass"], ["mat-flat-button", "", "type", "button", 1, "shrink-0", "rounded-xl", "!bg-amber-600", "!px-6", "!py-2", "!text-white", "hover:!bg-amber-700", "disabled:!opacity-50", "dark:!bg-amber-500", "dark:!text-gray-950", "dark:hover:!bg-amber-400", 3, "click", "disabled"], ["diameter", "18", "class", "mr-2", 4, "ngIf"], ["class", "mt-4 rounded-xl border border-amber-200/80 bg-amber-50/60 p-3 dark:border-amber-900/50 dark:bg-amber-950/20", 4, "ngIf"], ["class", "mt-4 rounded-xl border border-stone-200 bg-stone-50 p-3 dark:border-gray-800 dark:bg-gray-950/40", 4, "ngIf"], ["class", "mt-5 flex flex-col gap-3", 4, "ngIf"], ["class", "mt-5 flex flex-col gap-5", 4, "ngIf"], ["diameter", "18", 1, "mr-2"], [1, "mt-4", "rounded-xl", "border", "border-amber-200/80", "bg-amber-50/60", "p-3", "dark:border-amber-900/50", "dark:bg-amber-950/20"], [1, "text-sm", "font-medium", "text-stone-900", "dark:text-white"], ["class", "mt-1 text-xs text-stone-600 dark:text-stone-300", 4, "ngIf"], ["class", "mt-2 flex flex-wrap gap-1.5", 4, "ngIf"], [1, "mt-1", "text-xs", "text-stone-600", "dark:text-stone-300"], [1, "mt-2", "flex", "flex-wrap", "gap-1.5"], ["class", "inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2 py-1 text-xs font-semibold text-stone-800 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-100", 3, "font-mono", 4, "ngFor", "ngForOf"], [1, "inline-flex", "items-center", "gap-1", "rounded-lg", "border", "border-stone-200", "bg-white", "px-2", "py-1", "text-xs", "font-semibold", "text-stone-800", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-100"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "text-stone-500", "dark:text-stone-400"], [1, "mt-4", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "p-3", "dark:border-gray-800", "dark:bg-gray-950/40"], [1, "mt-1", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "mt-2", "flex", "flex-col", "gap-1.5"], ["class", "flex flex-wrap items-center gap-2 text-sm text-stone-700 dark:text-stone-200", 4, "ngFor", "ngForOf"], [1, "flex", "flex-wrap", "items-center", "gap-2", "text-sm", "text-stone-700", "dark:text-stone-200"], [1, "rounded-lg", "px-2", "py-0.5", "text-[11px]", "font-medium", 3, "ngClass"], [1, "text-stone-500", "dark:text-stone-400"], [1, "mt-5", "flex", "flex-col", "gap-3"], [1, "fleet-skeleton", "h-28", "w-full", "rounded-2xl"], [1, "fleet-skeleton", "h-40", "w-full", "rounded-2xl"], [1, "mt-5", "flex", "flex-col", "gap-5"], [1, "rounded-2xl", "border", "border-stone-200", "bg-stone-50", "p-4", "dark:border-gray-800", "dark:bg-gray-950/40"], [1, "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], ["class", "mt-3 text-sm text-stone-500 dark:text-stone-400", 4, "ngIf"], [1, "mt-3", "grid", "gap-2", "sm:grid-cols-2"], ["type", "button", "class", "flex items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white p-3 text-left transition-colors hover:border-amber-400/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:cursor-not-allowed disabled:opacity-60 dark:border-gray-700 dark:bg-gray-900 dark:hover:border-amber-500/60", 3, "disabled", "click", 4, "ngFor", "ngForOf"], [1, "rounded-2xl", "border", "border-amber-200/80", "bg-amber-50/30", "p-4", "dark:border-amber-900/40", "dark:bg-amber-950/15"], ["class", "mt-3 flex flex-wrap items-center gap-2 text-xs text-stone-600 dark:text-stone-300", 4, "ngIf"], ["class", "mt-2 text-xs text-amber-700 dark:text-amber-300", 4, "ngIf"], [1, "mt-3", "flex", "flex-col", "gap-3"], ["class", "rounded-xl border border-dashed border-amber-300/80 px-3 py-8 text-center text-sm text-stone-500 dark:border-amber-800/60 dark:text-stone-400", 4, "ngIf"], ["class", "rounded-2xl border border-stone-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900", 4, "ngFor", "ngForOf"], [1, "mt-3", "text-sm", "text-stone-500", "dark:text-stone-400"], ["type", "button", 1, "flex", "items-center", "justify-between", "gap-3", "rounded-xl", "border", "border-stone-200", "bg-white", "p-3", "text-left", "transition-colors", "hover:border-amber-400/70", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-amber-600", "disabled:cursor-not-allowed", "disabled:opacity-60", "dark:border-gray-700", "dark:bg-gray-900", "dark:hover:border-amber-500/60", 3, "click", "disabled"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "inline-flex", "items-center", "gap-1", "rounded-lg", "px-2", "py-0.5", "text-[11px]", "font-medium", 3, "ngClass"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "mt-1", "block", "truncate", "font-mono", "text-xs", "text-stone-500", "dark:text-stone-400"], ["class", "mt-1 block text-xs text-amber-700 dark:text-amber-300", 4, "ngIf"], [1, "shrink-0", "rounded-lg", "px-3", "py-1.5", "text-xs", "font-semibold", 3, "ngClass"], [1, "mt-1", "block", "text-xs", "text-amber-700", "dark:text-amber-300"], [1, "mt-3", "flex", "flex-wrap", "items-center", "gap-2", "text-xs", "text-stone-600", "dark:text-stone-300"], [1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-2.5", "py-1.5", "text-xs", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", 3, "ngModelChange", "ngModel"], [3, "value", 4, "ngFor", "ngForOf"], [3, "value"], [1, "mt-2", "text-xs", "text-amber-700", "dark:text-amber-300"], [1, "rounded-xl", "border", "border-dashed", "border-amber-300/80", "px-3", "py-8", "text-center", "text-sm", "text-stone-500", "dark:border-amber-800/60", "dark:text-stone-400"], [1, "rounded-2xl", "border", "border-stone-200", "bg-white", "p-4", "dark:border-gray-700", "dark:bg-gray-900"], [1, "flex", "items-start", "justify-between", "gap-2"], [1, "mt-0.5", "truncate", "font-mono", "text-xs", "text-stone-500", "dark:text-stone-400"], ["type", "button", 1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-xl", "text-red-600", "hover:bg-red-50", "focus-visible:outline-2", "focus-visible:outline-red-500", "dark:text-red-400", "dark:hover:bg-red-950/40", 3, "click", "matTooltip"], [1, "icon-size-5"], ["class", "mt-3 flex flex-col gap-1", 4, "ngIf"], [1, "mt-3", "text-xs", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], ["type", "button", "class", "rounded-xl px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["class", "mt-2 flex flex-col gap-1", 4, "ngIf"], [1, "mt-2", "flex", "flex-wrap", "gap-2"], ["type", "button", "class", "inline-flex items-center gap-2.5 rounded-xl border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [1, "mt-3", "flex", "items-center", "gap-2"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "border", "border-stone-300", "px-3", "py-1.5", "text-xs", "font-medium", "text-stone-800", "hover:bg-stone-50", "focus-visible:outline-2", "focus-visible:outline-amber-600", "disabled:opacity-50", "dark:border-gray-600", "dark:text-stone-100", "dark:hover:bg-gray-800", 3, "click", "disabled", "matTooltip"], ["diameter", "14", 4, "ngIf"], ["class", "mt-2 rounded-xl px-3 py-2 text-xs", 3, "ngClass", 4, "ngIf"], [1, "mt-3", "flex", "flex-col", "gap-1"], [1, "text-xs", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], [1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-2.5", "py-1.5", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", 3, "ngModelChange", "ngModel"], ["value", ""], ["class", "text-xs text-stone-500 dark:text-stone-400", 4, "ngIf"], [1, "text-xs", "text-stone-500", "dark:text-stone-400"], ["type", "button", 1, "rounded-xl", "px-3", "py-1", "text-xs", "font-medium", "transition-colors", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-amber-600", 3, "click", "ngClass"], [1, "mt-2", "flex", "flex-col", "gap-1"], ["type", "number", "min", "1", "max", "90", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-1.5", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", "max", "365", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-1.5", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "inline-flex", "items-center", "gap-2.5", "rounded-xl", "border", "px-3", "py-1.5", "text-sm", "font-medium", "transition-colors", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-amber-600", 3, "click", "ngClass"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", 3, "ngClass"], [3, "channel"], ["type", "text", "placeholder", "ops@company.com", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-1.5", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "+573001112233", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-1.5", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", 3, "ngModelChange", "ngModel"], ["type", "url", "placeholder", "https://example.com/hooks/fleet", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-1.5", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", 3, "ngModelChange", "ngModel"], ["diameter", "14"], [1, "mt-2", "rounded-xl", "px-3", "py-2", "text-xs", 3, "ngClass"], ["class", "mt-1 flex flex-col gap-0.5", 4, "ngIf"], [1, "mt-1", "flex", "flex-col", "gap-0.5"], [4, "ngFor", "ngForOf"], [1, "font-medium"]], template: function FleetAssetRulesBoardComponent_Template(rf, ctx) {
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
        \u0275\u0275text(21);
        \u0275\u0275pipe(22, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(23, FleetAssetRulesBoardComponent_div_23_Template, 6, 8, "div", 11)(24, FleetAssetRulesBoardComponent_div_24_Template, 9, 10, "div", 12)(25, FleetAssetRulesBoardComponent_div_25_Template, 3, 0, "div", 13)(26, FleetAssetRulesBoardComponent_div_26_Template, 23, 18, "div", 14);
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
        \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(24, _c0))("ngClass", ctx.mode() === "fleet" ? "bg-amber-600 text-white dark:bg-amber-500 dark:text-gray-950" : "text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-gray-800");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 20, "smartFleet.rules.scopeFleet"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", !ctx.canSave());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.isSaving());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(22, 22, "smartFleet.rules.saveBoard"), " ");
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
      MatButton,
      MatIconModule,
      MatIcon,
      MatTooltipModule,
      MatTooltip,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSnackBarModule,
      FleetChannelIconComponent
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
      FleetChannelIconComponent
    ], encapsulation: ViewEncapsulation.None, template: `<div
    class="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"
>
    <div class="flex flex-wrap items-start justify-between gap-3">
        <div class="min-w-0">
            <h2 class="text-base font-semibold text-stone-900 dark:text-white">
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
            <p class="mt-1 text-sm text-stone-500 dark:text-stone-400">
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
                    class="rounded-xl px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                    [ngClass]="
                        mode() === 'asset'
                            ? 'bg-amber-600 text-white dark:bg-amber-500 dark:text-gray-950'
                            : 'text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-gray-800'
                    "
                >
                    {{ 'smartFleet.rules.scopeAsset' | transloco }}
                </a>
                <a
                    *ngIf="linkedGroup() as name"
                    routerLink="/smart-fleet/watch-rules"
                    [queryParams]="{ group: name }"
                    class="rounded-xl px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                    [ngClass]="
                        mode() === 'group'
                            ? 'bg-amber-600 text-white dark:bg-amber-500 dark:text-gray-950'
                            : 'text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-gray-800'
                    "
                >
                    {{ 'smartFleet.rules.scopeGroupNamed' | transloco: { name: name } }}
                </a>
                <a
                    routerLink="/smart-fleet/watch-rules"
                    [queryParams]="{ scope: 'fleet' }"
                    class="rounded-xl px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                    [ngClass]="
                        mode() === 'fleet'
                            ? 'bg-amber-600 text-white dark:bg-amber-500 dark:text-gray-950'
                            : 'text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-gray-800'
                    "
                >
                    {{ 'smartFleet.rules.scopeFleet' | transloco }}
                </a>
            </div>
        </div>
        <button
            mat-flat-button
            type="button"
            [disabled]="!canSave()"
            (click)="save()"
            class="shrink-0 rounded-xl !bg-amber-600 !px-6 !py-2 !text-white hover:!bg-amber-700 disabled:!opacity-50 dark:!bg-amber-500 dark:!text-gray-950 dark:hover:!bg-amber-400"
        >
            <mat-spinner *ngIf="isSaving()" diameter="18" class="mr-2"></mat-spinner>
            {{ 'smartFleet.rules.saveBoard' | transloco }}
        </button>
    </div>

    <div
        class="mt-4 rounded-xl border border-amber-200/80 bg-amber-50/60 p-3 dark:border-amber-900/50 dark:bg-amber-950/20"
        *ngIf="!isLoading() && mode() === 'group'"
    >
        <p class="text-sm font-medium text-stone-900 dark:text-white">
            {{ 'smartFleet.rules.coversTitle' | transloco: { count: covered().length } }}
        </p>
        <p class="mt-1 text-xs text-stone-600 dark:text-stone-300" *ngIf="!covered().length">
            {{ 'smartFleet.rules.coversEmpty' | transloco }}
        </p>
        <div class="mt-2 flex flex-wrap gap-1.5" *ngIf="covered().length">
            <span
                *ngFor="let vehicle of covered()"
                class="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2 py-1 text-xs font-semibold text-stone-800 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-100"
                [class.font-mono]="vehicle.type !== 'driver'"
            >
                <mat-icon class="!h-3.5 !w-3.5 !text-[14px] text-stone-500 dark:text-stone-400">
                    {{ vehicle.type === 'driver' ? 'badge' : 'directions_car' }}
                </mat-icon>
                {{ assetShortLabel(vehicle) }}
            </span>
        </div>
    </div>

    <div
        class="mt-4 rounded-xl border border-stone-200 bg-stone-50 p-3 dark:border-gray-800 dark:bg-gray-950/40"
        *ngIf="!isLoading() && mode() === 'asset' && inherited().length"
    >
        <p class="text-sm font-medium text-stone-900 dark:text-white">
            {{ 'smartFleet.rules.inheritedTitle' | transloco: { group: asset()?.group } }}
        </p>
        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">{{ 'smartFleet.rules.inheritedHint' | transloco }}</p>
        <ul class="mt-2 flex flex-col gap-1.5">
            <li *ngFor="let rule of inherited()" class="flex flex-wrap items-center gap-2 text-sm text-stone-700 dark:text-stone-200">
                <span>{{ 'smartFleet.checkType.' + rule.checkType | transloco }}</span>
                <span
                    class="rounded-lg px-2 py-0.5 text-[11px] font-medium"
                    [ngClass]="
                        checkAssetTypeForType(rule.checkType) === 'driver'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300'
                            : 'bg-stone-200/70 text-stone-700 dark:bg-gray-800 dark:text-stone-300'
                    "
                >
                    {{ assetTypeLabelKey(checkAssetTypeForType(rule.checkType)) | transloco }}
                </span>
                <span class="text-stone-500 dark:text-stone-400">
                    \xB7 {{ 'smartFleet.frequency.' + (rule.frequency || 'weekly') | transloco }}
                </span>
            </li>
        </ul>
    </div>

    <div class="mt-5 flex flex-col gap-3" *ngIf="isLoading()">
        <div class="fleet-skeleton h-28 w-full rounded-2xl"></div>
        <div class="fleet-skeleton h-40 w-full rounded-2xl"></div>
    </div>

    <div class="mt-5 flex flex-col gap-5" *ngIf="!isLoading()">
        <section class="rounded-2xl border border-stone-200 bg-stone-50 p-4 dark:border-gray-800 dark:bg-gray-950/40">
            <h3 class="text-sm font-semibold text-stone-900 dark:text-white">
                {{ 'smartFleet.rules.availableTitle' | transloco }}
            </h3>
            <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">{{ 'smartFleet.rules.dragHint' | transloco }}</p>
            <p class="mt-3 text-sm text-stone-500 dark:text-stone-400" *ngIf="!available().length">
                {{ 'smartFleet.rules.allAdded' | transloco }}
            </p>
            <div class="mt-3 grid gap-2 sm:grid-cols-2">
                <button
                    *ngFor="let check of available()"
                    type="button"
                    (click)="addCheck(check)"
                    [disabled]="!isReady(check)"
                    class="flex items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white p-3 text-left transition-colors hover:border-amber-400/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:cursor-not-allowed disabled:opacity-60 dark:border-gray-700 dark:bg-gray-900 dark:hover:border-amber-500/60"
                >
                    <span class="min-w-0">
                        <span class="flex flex-wrap items-center gap-2">
                            <span class="text-sm font-semibold text-stone-900 dark:text-white">{{
                                'smartFleet.checkType.' + check.checkType | transloco
                            }}</span>
                            <span
                                class="inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-medium"
                                [ngClass]="
                                    checkAssetType(check) === 'driver'
                                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300'
                                        : 'bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-300'
                                "
                            >
                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">
                                    {{ checkAssetType(check) === 'driver' ? 'badge' : 'directions_car' }}
                                </mat-icon>
                                {{ assetTypeLabelKey(checkAssetType(check)) | transloco }}
                            </span>
                        </span>
                        <span class="mt-1 block truncate font-mono text-xs text-stone-500 dark:text-stone-400">{{
                            endpointLabel(check)
                        }}</span>
                        <span class="mt-1 block text-xs text-amber-700 dark:text-amber-300" *ngIf="!isReady(check)">{{
                            blockedReason(check)
                        }}</span>
                    </span>
                    <span
                        class="shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold"
                        [ngClass]="
                            isReady(check)
                                ? 'bg-amber-600 text-white dark:bg-amber-500 dark:text-gray-950'
                                : 'bg-stone-200 text-stone-500 dark:bg-gray-800 dark:text-stone-400'
                        "
                        >{{ 'smartFleet.rules.addCheck' | transloco }}</span
                    >
                </button>
            </div>
        </section>

        <section class="rounded-2xl border border-amber-200/80 bg-amber-50/30 p-4 dark:border-amber-900/40 dark:bg-amber-950/15">
            <h3 class="text-sm font-semibold text-stone-900 dark:text-white">
                {{ 'smartFleet.rules.monitoredTitle' | transloco }}
            </h3>
            <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">{{ 'smartFleet.rules.dropHint' | transloco }}</p>
            <label
                class="mt-3 flex flex-wrap items-center gap-2 text-xs text-stone-600 dark:text-stone-300"
                *ngIf="mode() !== 'asset' && testPool().length"
            >
                <span>{{ 'smartFleet.rules.testOn' | transloco }}</span>
                <select
                    class="rounded-xl border border-stone-200 bg-white px-2.5 py-1.5 text-xs text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                    [ngModel]="testAssetId()"
                    (ngModelChange)="testAssetId.set($event)"
                >
                    <option *ngFor="let vehicle of testPool()" [value]="vehicle._id">
                        {{ assetLabel(vehicle) }}
                    </option>
                </select>
            </label>
            <p
                class="mt-2 text-xs text-amber-700 dark:text-amber-300"
                *ngIf="mode() !== 'asset' && !testPool().length"
            >
                {{ 'smartFleet.rules.testNeedVehicle' | transloco }}
            </p>
            <div class="mt-3 flex flex-col gap-3">
                <p
                    *ngIf="!monitored().length"
                    class="rounded-xl border border-dashed border-amber-300/80 px-3 py-8 text-center text-sm text-stone-500 dark:border-amber-800/60 dark:text-stone-400"
                >
                    {{ 'smartFleet.rules.emptyMonitored' | transloco }}
                </p>
                <article
                    *ngFor="let card of monitored()"
                    class="rounded-2xl border border-stone-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900"
                >
                    <div class="flex items-start justify-between gap-2">
                        <div class="min-w-0">
                            <div class="flex flex-wrap items-center gap-2">
                                <p class="text-sm font-semibold text-stone-900 dark:text-white">
                                    {{ 'smartFleet.checkType.' + card.check.checkType | transloco }}
                                </p>
                                <span
                                    class="inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-medium"
                                    [ngClass]="
                                        checkAssetType(card.check) === 'driver'
                                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300'
                                            : 'bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-300'
                                    "
                                >
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">
                                        {{ checkAssetType(card.check) === 'driver' ? 'badge' : 'directions_car' }}
                                    </mat-icon>
                                    {{ assetTypeLabelKey(checkAssetType(card.check)) | transloco }}
                                </span>
                            </div>
                            <p class="mt-0.5 truncate font-mono text-xs text-stone-500 dark:text-stone-400">
                                {{ endpointLabel(card.check) }}
                            </p>
                        </div>
                        <button
                            type="button"
                            (click)="removeCard(card)"
                            [matTooltip]="'smartFleet.rules.removeEndpoint' | transloco"
                            class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-red-600 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-red-500 dark:text-red-400 dark:hover:bg-red-950/40"
                        >
                            <mat-icon class="icon-size-5">delete</mat-icon>
                        </button>
                    </div>
                    <label class="mt-3 flex flex-col gap-1" *ngIf="mode() === 'library'">
                        <span class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.assignVehicle' | transloco
                        }}</span>
                        <select
                            class="rounded-xl border border-stone-200 bg-white px-2.5 py-1.5 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                            [ngModel]="card.assignAssetId"
                            (ngModelChange)="setAssignAsset(card, $event)"
                        >
                            <option value="">{{ 'smartFleet.rules.assignNone' | transloco }}</option>
                            <option *ngFor="let vehicle of vehiclesFor(card.check)" [value]="vehicle._id">
                                {{ assetLabel(vehicle) }}
                            </option>
                        </select>
                        <span class="text-xs text-stone-500 dark:text-stone-400" *ngIf="!vehiclesFor(card.check).length">{{
                            'smartFleet.rules.assignEmpty' | transloco
                        }}</span>
                        <span class="text-xs text-stone-500 dark:text-stone-400" *ngIf="vehiclesFor(card.check).length">{{
                            'smartFleet.rules.assignVehicleHint' | transloco
                        }}</span>
                    </label>

                    <p class="mt-3 text-xs font-medium uppercase text-stone-500 dark:text-stone-400">
                        {{ 'smartFleet.rules.period' | transloco }}
                    </p>
                    <div class="mt-2 flex flex-wrap gap-1.5">
                        <button
                            *ngFor="let frequency of frequencies"
                            type="button"
                            (click)="setFrequency(card, frequency)"
                            class="rounded-xl px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                            [ngClass]="
                                card.frequency === frequency
                                    ? 'bg-amber-600 text-white dark:bg-amber-500 dark:text-gray-950'
                                    : 'border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 dark:border-gray-700 dark:bg-gray-950 dark:text-stone-300 dark:hover:bg-gray-800'
                            "
                        >
                            {{ 'smartFleet.frequency.' + frequency | transloco }}
                        </button>
                    </div>
                    <label class="mt-2 flex flex-col gap-1" *ngIf="card.frequency === 'custom'">
                        <span class="text-xs text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.intervalDaysLabel' | transloco
                        }}</span>
                        <input
                            type="number"
                            min="1"
                            max="90"
                            [ngModel]="card.intervalDays"
                            (ngModelChange)="setIntervalDays(card, $event)"
                            class="rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                        />
                    </label>
                    <label class="mt-2 flex flex-col gap-1" *ngIf="card.check.kind === 'threshold'">
                        <span class="text-xs text-stone-500 dark:text-stone-400">{{
                            thresholdLabelKey(card.check.checkType) | transloco
                        }}</span>
                        <input
                            type="number"
                            min="0"
                            max="365"
                            [ngModel]="card.thresholdDays"
                            (ngModelChange)="setThresholdDays(card, $event)"
                            class="rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                        />
                    </label>

                    <p class="mt-3 text-xs font-medium uppercase text-stone-500 dark:text-stone-400">
                        {{ 'smartFleet.rules.notifyVia' | transloco }}
                    </p>
                    <div class="mt-2 flex flex-wrap gap-2">
                        <button
                            *ngFor="let channel of channelOptions"
                            type="button"
                            (click)="toggleChannel(card, channel)"
                            class="inline-flex items-center gap-2.5 rounded-xl border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                            [ngClass]="
                                card.channels.includes(channel)
                                    ? 'border-amber-600 bg-amber-600 text-white dark:border-amber-500 dark:bg-amber-500 dark:text-gray-950'
                                    : 'border-stone-200 bg-white text-stone-800 hover:border-stone-300 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-100'
                            "
                        >
                            <span
                                class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                                [ngClass]="channelTone(channel, card.channels.includes(channel))"
                            >
                                <fleet-channel-icon [channel]="channel" />
                            </span>
                            {{ 'smartFleet.channel.' + channel | transloco }}
                        </button>
                    </div>
                    <label class="mt-2 flex flex-col gap-1" *ngIf="card.channels.includes('email')">
                        <span class="text-xs text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.emailRecipients' | transloco
                        }}</span>
                        <input
                            type="text"
                            [ngModel]="card.emailRecipients"
                            (ngModelChange)="setEmail(card, $event)"
                            placeholder="ops@company.com"
                            class="rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                        />
                    </label>
                    <label class="mt-2 flex flex-col gap-1" *ngIf="card.channels.includes('sms')">
                        <span class="text-xs text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.smsRecipients' | transloco
                        }}</span>
                        <input
                            type="text"
                            [ngModel]="card.smsRecipients"
                            (ngModelChange)="setSms(card, $event)"
                            placeholder="+573001112233"
                            class="rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                        />
                    </label>
                    <label class="mt-2 flex flex-col gap-1" *ngIf="card.channels.includes('whatsapp')">
                        <span class="text-xs text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.whatsappRecipients' | transloco
                        }}</span>
                        <input
                            type="text"
                            [ngModel]="card.whatsappRecipients"
                            (ngModelChange)="setWhatsapp(card, $event)"
                            placeholder="+573001112233"
                            class="rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                        />
                    </label>
                    <label class="mt-2 flex flex-col gap-1" *ngIf="card.channels.includes('webhook')">
                        <span class="text-xs text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.webhookUrl' | transloco
                        }}</span>
                        <input
                            type="url"
                            [ngModel]="card.webhookUrl"
                            (ngModelChange)="setWebhook(card, $event)"
                            placeholder="https://example.com/hooks/fleet"
                            class="rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                        />
                    </label>

                    <div class="mt-3 flex items-center gap-2">
                        <button
                            type="button"
                            (click)="test(card)"
                            [disabled]="!canTest(card)"
                            [matTooltip]="'smartFleet.rules.testHint' | transloco"
                            class="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-800 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-amber-600 disabled:opacity-50 dark:border-gray-600 dark:text-stone-100 dark:hover:bg-gray-800"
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
                        class="mt-2 rounded-xl px-3 py-2 text-xs"
                        [ngClass]="{
                            'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200': testResult()!.tone === 'ok',
                            'bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200': testResult()!.tone === 'warn',
                            'bg-red-50 text-red-900 dark:bg-red-950/40 dark:text-red-200': testResult()!.tone === 'error'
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FleetAssetRulesBoardComponent, { className: "FleetAssetRulesBoardComponent", filePath: "src/app/modules/smart-fleet/watch-rules/fleet-asset-rules-board.component.ts", lineNumber: 76 });
})();

// src/app/modules/smart-fleet/watch-rules/fleet-watch-rules.component.ts
var _c02 = ["ruleFormDialog"];
var _c12 = (a0) => [a0];
var _c22 = (a0) => ({ count: a0 });
var _c32 = () => ({ add: 1 });
var _c42 = (a0) => ({ checks: a0 });
var _c52 = (a0, a1) => ({ assets: a0, credits: a1 });
var _c62 = (a0, a1, a2) => ({ credits: a0, current: a1, projected: a2 });
var _c7 = () => [];
var _c8 = (a0) => ({ interval: a0 });
var _c9 = (a0) => ["/smart-fleet/assets", a0];
var _c10 = (a0, a1) => ({ "bg-amber-50/70 dark:bg-amber-950/25": a0, "opacity-50": a1 });
var _c11 = () => ["/smart-fleet/watch-rules"];
var _c122 = (a0) => ({ days: a0 });
function FleetWatchRulesComponent_button_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 28);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_button_18_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.clearTarget());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.rules.changeTarget"), " ");
  }
}
function FleetWatchRulesComponent_section_26_article_10_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 49)(1, "mat-icon", 50);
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
function FleetWatchRulesComponent_section_26_article_10_span_15_ng_container_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const spec_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" (", spec_r4.thresholdDays, "d) ");
  }
}
function FleetWatchRulesComponent_section_26_article_10_span_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 51)(1, "mat-icon", 52);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 53);
    \u0275\u0275text(7, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 54);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275template(11, FleetWatchRulesComponent_section_26_article_10_span_15_ng_container_11_Template, 2, 1, "ng-container", 18);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const spec_r4 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.checkAssetTypeForType(spec_r4.checkType) === "driver" ? "text-amber-600 dark:text-amber-400" : "text-stone-500 dark:text-stone-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.checkAssetTypeForType(spec_r4.checkType) === "driver" ? "badge" : "directions_car", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 5, "smartFleet.checkType." + spec_r4.checkType));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 7, "smartFleet.frequency." + spec_r4.frequency), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", spec_r4.thresholdDays);
  }
}
function FleetWatchRulesComponent_section_26_article_10_button_21_mat_spinner_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 58);
  }
}
function FleetWatchRulesComponent_section_26_article_10_button_21_mat_icon_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 59);
    \u0275\u0275text(1, "bolt");
    \u0275\u0275elementEnd();
  }
}
function FleetWatchRulesComponent_section_26_article_10_button_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 55);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_section_26_article_10_button_21_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const bp_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.applyBlueprint(bp_r6));
    });
    \u0275\u0275template(1, FleetWatchRulesComponent_section_26_article_10_button_21_mat_spinner_1_Template, 1, 0, "mat-spinner", 56)(2, FleetWatchRulesComponent_section_26_article_10_button_21_mat_icon_2_Template, 2, 0, "mat-icon", 57);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const bp_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r2.applyingBlueprintId() !== null);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.applyingBlueprintId() === bp_r6.id);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.applyingBlueprintId() !== bp_r6.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 4, "smartFleet.rules.blueprintsApply"));
  }
}
function FleetWatchRulesComponent_section_26_article_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 35)(1, "div", 36)(2, "div", 37)(3, "div", 38)(4, "span", 39)(5, "mat-icon", 40);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "h3", 41);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, FleetWatchRulesComponent_section_26_article_10_span_10_Template, 5, 3, "span", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 43);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 44);
    \u0275\u0275template(15, FleetWatchRulesComponent_section_26_article_10_span_15_Template, 12, 9, "span", 45);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 46)(17, "span", 47);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275pipe(20, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(21, FleetWatchRulesComponent_section_26_article_10_button_21_Template, 6, 6, "button", 48);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const bp_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(17, _c12, bp_r6.id === "ride_hailing" ? "md:col-span-2 lg:col-span-5 border-amber-300/80 bg-amber-50/35 dark:border-amber-500/35 dark:bg-amber-950/15" : bp_r6.id === "last_mile" ? "lg:col-span-4 border-stone-200/90 bg-stone-50/70 dark:border-gray-800 dark:bg-gray-950/50" : "lg:col-span-3 border-stone-200/90 bg-stone-50/70 dark:border-gray-800 dark:bg-gray-950/50"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(bp_r6.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 9, bp_r6.titleKey), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.isBlueprintActive(bp_r6));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 11, bp_r6.bodyKey), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", bp_r6.rules);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(19, 13, "smartFleet.channel.inApp"), " + ", \u0275\u0275pipeBind1(20, 15, "smartFleet.channel.email"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", !ctx_r2.isBlueprintActive(bp_r6));
  }
}
function FleetWatchRulesComponent_section_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 29)(1, "div", 30)(2, "div", 8)(3, "h2", 31);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 32);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 33);
    \u0275\u0275template(10, FleetWatchRulesComponent_section_26_article_10_Template, 22, 19, "article", 34);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 3, "smartFleet.rules.blueprintsTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 5, "smartFleet.rules.blueprintsSubtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r2.blueprints);
  }
}
function FleetWatchRulesComponent_section_27_div_44_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 72)(1, "a", 73);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "smartFleet.rules.pickGroupEmpty"));
  }
}
function FleetWatchRulesComponent_section_27_div_44_li_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li")(1, "button", 74);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_section_27_div_44_li_3_Template_button_click_1_listener() {
      const group_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openTarget({ group: group_r9 }));
    });
    \u0275\u0275elementStart(2, "span", 75);
    \u0275\u0275element(3, "fleet-vehicle-icon", 76)(4, "span", 77);
    \u0275\u0275elementStart(5, "span", 78);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 79);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const group_r9 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("color", ctx_r2.groupColor(group_r9));
    \u0275\u0275property("icon", ctx_r2.groupIcon(group_r9));
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r2.groupColor(group_r9));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(group_r9);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.groupSize(group_r9));
  }
}
function FleetWatchRulesComponent_section_27_div_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68);
    \u0275\u0275template(1, FleetWatchRulesComponent_section_27_div_44_p_1_Template, 4, 3, "p", 69);
    \u0275\u0275elementStart(2, "ul", 70);
    \u0275\u0275template(3, FleetWatchRulesComponent_section_27_div_44_li_3_Template, 9, 7, "li", 71);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.groups().length);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.groups());
  }
}
function FleetWatchRulesComponent_section_27_div_45_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 72)(1, "a", 80);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(4, _c32));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "smartFleet.rules.pickAssetEmpty"));
  }
}
function FleetWatchRulesComponent_section_27_div_45_li_3_span_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 89);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const asset_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.assetSecondaryLabel(asset_r11), " ");
  }
}
function FleetWatchRulesComponent_section_27_div_45_li_3_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 90);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const asset_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(asset_r11.group);
  }
}
function FleetWatchRulesComponent_section_27_div_45_li_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li")(1, "button", 81);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_section_27_div_45_li_3_Template_button_click_1_listener() {
      const asset_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openTarget({ asset: asset_r11._id }));
    });
    \u0275\u0275elementStart(2, "span", 82)(3, "mat-icon", 83);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 8)(6, "span", 84);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, FleetWatchRulesComponent_section_27_div_45_li_3_span_8_Template, 2, 1, "span", 85);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "span", 86)(10, "span", 87);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, FleetWatchRulesComponent_section_27_div_45_li_3_span_13_Template, 2, 1, "span", 88);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const asset_r11 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", asset_r11.type === "driver" ? "text-amber-600 dark:text-amber-400" : "text-stone-500 dark:text-stone-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", asset_r11.type === "driver" ? "badge" : "directions_car", " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("font-mono", asset_r11.type !== "driver");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.assetPrimaryLabel(asset_r11), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.assetSecondaryLabel(asset_r11));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", asset_r11.type === "driver" ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300" : "bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 9, ctx_r2.assetTypeLabelKey(asset_r11.type === "driver" ? "driver" : "vehicle")), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", asset_r11.group);
  }
}
function FleetWatchRulesComponent_section_27_div_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68);
    \u0275\u0275template(1, FleetWatchRulesComponent_section_27_div_45_p_1_Template, 4, 5, "p", 69);
    \u0275\u0275elementStart(2, "ul", 70);
    \u0275\u0275template(3, FleetWatchRulesComponent_section_27_div_45_li_3_Template, 14, 11, "li", 71);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.assets().length);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.assets());
  }
}
function FleetWatchRulesComponent_section_27_div_46_li_5_option_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 102);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const vehicle_r14 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275property("value", vehicle_r14._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.assetOptionLabel(vehicle_r14), " ");
  }
}
function FleetWatchRulesComponent_section_27_div_46_li_5_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 103);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartFleet.rules.assignEmpty"));
  }
}
function FleetWatchRulesComponent_section_27_div_46_li_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 94)(1, "div", 95)(2, "span", 96);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 97);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "select", 98);
    \u0275\u0275listener("change", function FleetWatchRulesComponent_section_27_div_46_li_5_Template_select_change_8_listener($event) {
      const rule_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.assignRule(rule_r13, $event.target.value, $event));
    });
    \u0275\u0275elementStart(9, "option", 99);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, FleetWatchRulesComponent_section_27_div_46_li_5_option_12_Template, 2, 2, "option", 100);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, FleetWatchRulesComponent_section_27_div_46_li_5_span_13_Template, 3, 3, "span", 101);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rule_r13 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 7, "smartFleet.checkType." + rule_r13.checkType));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.checkAssetTypeForType(rule_r13.checkType) === "driver" ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300" : "bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 9, ctx_r2.assetTypeLabelKey(ctx_r2.checkAssetTypeForType(rule_r13.checkType))), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.assigningRuleId() === rule_r13._id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 11, "smartFleet.rules.assignNone"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.vehiclesForRule(rule_r13));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.vehiclesForRule(rule_r13).length);
  }
}
function FleetWatchRulesComponent_section_27_div_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 91)(1, "h3", 41);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ul", 92);
    \u0275\u0275template(5, FleetWatchRulesComponent_section_27_div_46_li_5_Template, 14, 13, "li", 93);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "smartFleet.rules.boardLibraryTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r2.unassignedRules());
  }
}
function FleetWatchRulesComponent_section_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 29)(1, "h2", 31);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 32);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 60)(8, "button", 61);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_section_27_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.choosePick("asset"));
    });
    \u0275\u0275elementStart(9, "mat-icon", 62);
    \u0275\u0275text(10, "directions_car");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 63);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 64);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "button", 61);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_section_27_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.choosePick("group"));
    });
    \u0275\u0275elementStart(18, "mat-icon", 62);
    \u0275\u0275text(19, "workspaces");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 63);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 64);
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "button", 65);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_section_27_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.choosePick("fleet"));
    });
    \u0275\u0275elementStart(27, "mat-icon", 62);
    \u0275\u0275text(28, "local_shipping");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span", 63);
    \u0275\u0275text(30);
    \u0275\u0275pipe(31, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span", 64);
    \u0275\u0275text(33);
    \u0275\u0275pipe(34, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "button", 65);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_section_27_Template_button_click_35_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.choosePick("library"));
    });
    \u0275\u0275elementStart(36, "mat-icon", 62);
    \u0275\u0275text(37, "bookmark_add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "span", 63);
    \u0275\u0275text(39);
    \u0275\u0275pipe(40, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "span", 64);
    \u0275\u0275text(42);
    \u0275\u0275pipe(43, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(44, FleetWatchRulesComponent_section_27_div_44_Template, 4, 2, "div", 66)(45, FleetWatchRulesComponent_section_27_div_45_Template, 4, 2, "div", 66)(46, FleetWatchRulesComponent_section_27_div_46_Template, 6, 4, "div", 67);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 15, "smartFleet.rules.pickTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 17, "smartFleet.rules.pickHint"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r2.pickKind() === "asset" ? "border-amber-500 bg-amber-50/70 dark:border-amber-400 dark:bg-amber-950/30" : "border-stone-200 bg-white hover:border-amber-400/70 dark:border-gray-700 dark:bg-gray-900 dark:hover:border-amber-500/60");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 19, "smartFleet.rules.scope_asset"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 21, "smartFleet.rules.pickAssetHint"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.pickKind() === "group" ? "border-amber-500 bg-amber-50/70 dark:border-amber-400 dark:bg-amber-950/30" : "border-stone-200 bg-white hover:border-amber-400/70 dark:border-gray-700 dark:bg-gray-900 dark:hover:border-amber-500/60");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 23, "smartFleet.rules.scope_group"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(25, 25, "smartFleet.rules.pickGroupHint"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(31, 27, "smartFleet.rules.scope_fleet"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(34, 29, "smartFleet.rules.pickFleetHint", \u0275\u0275pureFunction1(36, _c22, ctx_r2.assets().length)));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(40, 32, "smartFleet.rules.pickLibraryCard"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(43, 34, "smartFleet.rules.pickLibraryCardHint"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.pickKind() === "group");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.pickKind() === "asset");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.unassignedRules().length);
  }
}
function FleetWatchRulesComponent_fleet_asset_rules_board_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "fleet-asset-rules-board");
  }
}
function FleetWatchRulesComponent_fleet_asset_rules_board_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "fleet-asset-rules-board", 104);
  }
  if (rf & 2) {
    \u0275\u0275property("library", true);
  }
}
function FleetWatchRulesComponent_fleet_asset_rules_board_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "fleet-asset-rules-board", 105);
  }
  if (rf & 2) {
    const assetId_r15 = ctx.ngIf;
    \u0275\u0275property("assetId", assetId_r15);
  }
}
function FleetWatchRulesComponent_fleet_asset_rules_board_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "fleet-asset-rules-board", 106);
  }
  if (rf & 2) {
    const groupName_r16 = ctx.ngIf;
    \u0275\u0275property("groupName", groupName_r16);
  }
}
function FleetWatchRulesComponent_div_34_button_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 136);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_34_button_26_Template_button_click_0_listener() {
      const scope_r19 = \u0275\u0275restoreView(_r18).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setScope(scope_r19));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const scope_r19 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r2.draft().scope === scope_r19 ? "bg-amber-600 text-white dark:bg-amber-500 dark:text-gray-950" : "border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 dark:border-gray-700 dark:bg-gray-950 dark:text-stone-300 dark:hover:bg-gray-800");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "smartFleet.rules.scope_" + scope_r19), " ");
  }
}
function FleetWatchRulesComponent_div_34_label_28_option_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 139);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const asset_r21 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngValue", asset_r21._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.assetOptionLabel(asset_r21), " ");
  }
}
function FleetWatchRulesComponent_div_34_label_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 137)(1, "span", 124);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "select", 138);
    \u0275\u0275listener("ngModelChange", function FleetWatchRulesComponent_div_34_label_28_Template_select_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r20);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setField("asset", $event));
    });
    \u0275\u0275elementStart(5, "option", 139);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, FleetWatchRulesComponent_div_34_label_28_option_8_Template, 2, 2, "option", 140);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 5, "smartFleet.rules.asset"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r2.draft().asset);
    \u0275\u0275advance();
    \u0275\u0275property("ngValue", void 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 7, "smartFleet.rules.selectAsset"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.assets());
  }
}
function FleetWatchRulesComponent_div_34_label_29_option_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 139);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r23 = ctx.$implicit;
    \u0275\u0275property("ngValue", group_r23);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", group_r23, " ");
  }
}
function FleetWatchRulesComponent_div_34_label_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 137)(1, "span", 124);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "select", 141);
    \u0275\u0275listener("ngModelChange", function FleetWatchRulesComponent_div_34_label_29_Template_select_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r22);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setField("group", $event));
    });
    \u0275\u0275elementStart(5, "option", 139);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, FleetWatchRulesComponent_div_34_label_29_option_8_Template, 2, 2, "option", 140);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 5, "smartFleet.rules.group"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r2.draft().group);
    \u0275\u0275advance();
    \u0275\u0275property("ngValue", void 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 7, "smartFleet.rules.selectGroup"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.groups());
  }
}
function FleetWatchRulesComponent_div_34_button_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 142);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_34_button_38_Template_button_click_0_listener() {
      const check_r25 = \u0275\u0275restoreView(_r24).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.selectCheck(check_r25.checkType));
    });
    \u0275\u0275elementStart(1, "div", 143)(2, "span", 41);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 144)(6, "mat-icon", 50);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "span", 145);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const check_r25 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", !ctx_r2.isCheckCompatibleWithSelectedAsset(check_r25))("ngClass", ctx_r2.draft().checkType === check_r25.checkType ? "border-amber-500 bg-amber-50/70 dark:border-amber-400 dark:bg-amber-950/30" : "border-stone-200 bg-white hover:border-amber-400/70 dark:border-gray-700 dark:bg-gray-950 dark:hover:border-amber-500/60");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 7, "smartFleet.checkType." + check_r25.checkType));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.checkAssetType(check_r25) === "driver" ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300" : "bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-300");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.checkAssetType(check_r25) === "driver" ? "badge" : "directions_car", " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 9, ctx_r2.assetTypeLabelKey(ctx_r2.checkAssetType(check_r25))), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 11, "smartFleet.rules.kind_" + check_r25.kind));
  }
}
function FleetWatchRulesComponent_div_34_div_39_div_8_div_1_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 159);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\xB7 ", \u0275\u0275pipeBind1(2, 1, "smartFleet.rules.apiPathActive"), "");
  }
}
function FleetWatchRulesComponent_div_34_div_39_div_8_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 153)(1, "p", 154);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275template(4, FleetWatchRulesComponent_div_34_div_39_div_8_div_1_span_4_Template, 3, 3, "span", 155);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 156);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 157);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementStart(10, "span", 158);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const platePath_r26 = ctx.ngIf;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngClass", ctx_r2.selectedAssetResolvedPath() === "plate" ? "bg-white/80 ring-1 ring-amber-500 dark:bg-gray-950/60" : "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "smartFleet.rules.apiPathPlate"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.selectedAssetResolvedPath() === "plate");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.endpointPathLabel(platePath_r26), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 8, "smartFleet.rules.apiRequestParams"), ": ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(platePath_r26.requires.join(", "));
  }
}
function FleetWatchRulesComponent_div_34_div_39_div_8_div_2_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 159);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\xB7 ", \u0275\u0275pipeBind1(2, 1, "smartFleet.rules.apiPathActive"), "");
  }
}
function FleetWatchRulesComponent_div_34_div_39_div_8_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 153)(1, "p", 154);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275template(4, FleetWatchRulesComponent_div_34_div_39_div_8_div_2_span_4_Template, 3, 3, "span", 155);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 156);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 157);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementStart(10, "span", 158);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const vinPath_r27 = ctx.ngIf;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngClass", ctx_r2.selectedAssetResolvedPath() === "vin" ? "bg-white/80 ring-1 ring-amber-500 dark:bg-gray-950/60" : "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "smartFleet.rules.apiPathVin"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.selectedAssetResolvedPath() === "vin");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.endpointPathLabel(vinPath_r27), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 8, "smartFleet.rules.apiRequestParams"), ": ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(vinPath_r27.requires.join(", "));
  }
}
function FleetWatchRulesComponent_div_34_div_39_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 151);
    \u0275\u0275template(1, FleetWatchRulesComponent_div_34_div_39_div_8_div_1_Template, 12, 10, "div", 152)(2, FleetWatchRulesComponent_div_34_div_39_div_8_div_2_Template, 12, 10, "div", 152);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const check_r28 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", check_r28.endpoints == null ? null : check_r28.endpoints.byPlate);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", check_r28.endpoints == null ? null : check_r28.endpoints.byVin);
  }
}
function FleetWatchRulesComponent_div_34_div_39_ng_template_9_p_2_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 164);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const check_r28 = \u0275\u0275nextContext(3).ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xB7 ", check_r28.featureCode, "");
  }
}
function FleetWatchRulesComponent_div_34_div_39_ng_template_9_p_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 157);
    \u0275\u0275text(1);
    \u0275\u0275template(2, FleetWatchRulesComponent_div_34_div_39_ng_template_9_p_2_span_2_Template, 2, 1, "span", 163);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const check_r28 = \u0275\u0275nextContext(2).ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", check_r28.featureName || check_r28.featureCode, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", check_r28.featureName);
  }
}
function FleetWatchRulesComponent_div_34_div_39_ng_template_9_p_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 165);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementStart(3, "span", 158);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const check_r28 = \u0275\u0275nextContext(2).ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, "smartFleet.rules.apiRequestParams"), ": ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(check_r28.requires.join(", "));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 5, "smartFleet.rules.apiRequestParamsFromAsset"), " ");
  }
}
function FleetWatchRulesComponent_div_34_div_39_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 160);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, FleetWatchRulesComponent_div_34_div_39_ng_template_9_p_2_Template, 3, 2, "p", 161)(3, FleetWatchRulesComponent_div_34_div_39_ng_template_9_p_3_Template, 7, 7, "p", 162);
  }
  if (rf & 2) {
    const check_r28 = \u0275\u0275nextContext().ngIf;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.apiRequestLabel(check_r28), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", check_r28.featureName || check_r28.featureCode);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", check_r28.requires == null ? null : check_r28.requires.length);
  }
}
function FleetWatchRulesComponent_div_34_div_39_p_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 166);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const check_r28 = \u0275\u0275nextContext().ngIf;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "smartFleet.rules.apiRequestShared", \u0275\u0275pureFunction1(4, _c42, ctx_r2.sharedCheckLabels(check_r28.sharedWith))), " ");
  }
}
function FleetWatchRulesComponent_div_34_div_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 146)(1, "div", 147)(2, "p", 148);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 97);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, FleetWatchRulesComponent_div_34_div_39_div_8_Template, 3, 2, "div", 149)(9, FleetWatchRulesComponent_div_34_div_39_ng_template_9_Template, 4, 3, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(11, FleetWatchRulesComponent_div_34_div_39_p_11_Template, 3, 6, "p", 150);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const check_r28 = ctx.ngIf;
    const singleEndpoint_r29 = \u0275\u0275reference(10);
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 6, "smartFleet.rules.apiRequestTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.checkAssetType(check_r28) === "driver" ? "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300" : "bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 8, ctx_r2.assetTypeLabelKey(ctx_r2.checkAssetType(check_r28))), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", (check_r28.endpoints == null ? null : check_r28.endpoints.byPlate) || (check_r28.endpoints == null ? null : check_r28.endpoints.byVin))("ngIfElse", singleEndpoint_r29);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", check_r28.sharedWith == null ? null : check_r28.sharedWith.length);
  }
}
function FleetWatchRulesComponent_div_34_div_40_p_7_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 172);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const condition_r30 = \u0275\u0275nextContext(2).ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" (", condition_r30.watchPath, ")");
  }
}
function FleetWatchRulesComponent_div_34_div_40_p_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 165)(1, "span", 170);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275template(6, FleetWatchRulesComponent_div_34_div_40_p_7_span_6_Template, 2, 1, "span", 171);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const condition_r30 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "smartFleet.rules.conditionWatches"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 5, condition_r30.watchLabelKey), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", condition_r30.watchPath);
  }
}
function FleetWatchRulesComponent_div_34_div_40_p_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 157)(1, "span", 170);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const condition_r30 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 2, "smartFleet.rules.conditionOkStatus"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", condition_r30.okStatuses.join(", "), " ");
  }
}
function FleetWatchRulesComponent_div_34_div_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 167)(1, "p", 168);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 169);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, FleetWatchRulesComponent_div_34_div_40_p_7_Template, 7, 7, "p", 162)(8, FleetWatchRulesComponent_div_34_div_40_p_8_Template, 5, 4, "p", 161);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const condition_r30 = ctx.ngIf;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, "smartFleet.rules.conditionTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 6, condition_r30.summaryKey), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", condition_r30.watchLabelKey);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", condition_r30.okStatuses == null ? null : condition_r30.okStatuses.length);
  }
}
function FleetWatchRulesComponent_div_34_button_51_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 173);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_34_button_51_Template_button_click_0_listener() {
      const frequency_r32 = \u0275\u0275restoreView(_r31).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setFrequency(frequency_r32));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const frequency_r32 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r2.draft().frequency === frequency_r32 ? "bg-amber-600 text-white dark:bg-amber-500 dark:text-gray-950" : "border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 dark:border-gray-700 dark:bg-gray-950 dark:text-stone-300 dark:hover:bg-gray-800");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "smartFleet.frequency." + frequency_r32), " ");
  }
}
function FleetWatchRulesComponent_div_34_label_52_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 174)(1, "span", 124);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 175);
    \u0275\u0275listener("ngModelChange", function FleetWatchRulesComponent_div_34_label_52_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r33);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setField("intervalDays", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 145);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "smartFleet.rules.intervalDaysLabel"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r2.draft().intervalDays);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 5, "smartFleet.rules.intervalDaysHint"));
  }
}
function FleetWatchRulesComponent_div_34_label_53_Template(rf, ctx) {
  if (rf & 1) {
    const _r34 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 137)(1, "span", 124);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 176);
    \u0275\u0275listener("ngModelChange", function FleetWatchRulesComponent_div_34_label_53_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r34);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setField("thresholdDays", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 145);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, ctx_r2.thresholdLabelKey()));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r2.draft().thresholdDays);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 5, "smartFleet.rules.thresholdHintSpecific"));
  }
}
function FleetWatchRulesComponent_div_34_div_54_li_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 179)(1, "span", 180);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const run_r35 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", run_r35.index, ".");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(4, 2, run_r35.at, "medium"), " ");
  }
}
function FleetWatchRulesComponent_div_34_div_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 128)(1, "h3", 41);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ol", 177);
    \u0275\u0275template(5, FleetWatchRulesComponent_div_34_div_54_li_5_Template, 5, 5, "li", 178);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "smartFleet.rules.draftNextRuns"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r2.draftNextRuns());
  }
}
function FleetWatchRulesComponent_div_34_button_60_Template(rf, ctx) {
  if (rf & 1) {
    const _r36 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 181);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_34_button_60_Template_button_click_0_listener() {
      const channel_r37 = \u0275\u0275restoreView(_r36).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleChannel(channel_r37));
    });
    \u0275\u0275elementStart(1, "span", 182);
    \u0275\u0275element(2, "fleet-channel-icon", 183);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const channel_r37 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r2.isChannelSelected(channel_r37) ? "border-amber-600 bg-amber-600 text-white dark:border-amber-500 dark:bg-amber-500 dark:text-gray-950" : "border-stone-200 bg-white text-stone-800 hover:border-stone-300 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-100");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.channelTone(channel_r37, ctx_r2.isChannelSelected(channel_r37)));
    \u0275\u0275advance();
    \u0275\u0275property("channel", channel_r37);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 4, "smartFleet.channel." + channel_r37), " ");
  }
}
function FleetWatchRulesComponent_div_34_label_62_Template(rf, ctx) {
  if (rf & 1) {
    const _r38 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 137)(1, "span", 124);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 184);
    \u0275\u0275listener("ngModelChange", function FleetWatchRulesComponent_div_34_label_62_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r38);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setField("emailRecipients", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 145);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "smartFleet.rules.emailRecipients"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r2.draft().emailRecipients);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 5, "smartFleet.rules.emailHint"));
  }
}
function FleetWatchRulesComponent_div_34_label_63_Template(rf, ctx) {
  if (rf & 1) {
    const _r39 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 137)(1, "span", 124);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 185);
    \u0275\u0275listener("ngModelChange", function FleetWatchRulesComponent_div_34_label_63_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r39);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setField("smsRecipients", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 145);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "smartFleet.rules.smsRecipients"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r2.draft().smsRecipients);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 5, "smartFleet.rules.smsHint"));
  }
}
function FleetWatchRulesComponent_div_34_label_64_Template(rf, ctx) {
  if (rf & 1) {
    const _r40 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 137)(1, "span", 124);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 186);
    \u0275\u0275listener("ngModelChange", function FleetWatchRulesComponent_div_34_label_64_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r40);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setField("whatsappRecipients", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 145);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "smartFleet.rules.whatsappRecipients"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r2.draft().whatsappRecipients);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 5, "smartFleet.rules.whatsappHint"));
  }
}
function FleetWatchRulesComponent_div_34_label_65_Template(rf, ctx) {
  if (rf & 1) {
    const _r41 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 137)(1, "span", 124);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 187);
    \u0275\u0275listener("ngModelChange", function FleetWatchRulesComponent_div_34_label_65_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r41);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setField("webhookUrl", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 145);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementStart(8, "a", 188);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 5, "smartFleet.rules.webhookUrl"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r2.draft().webhookUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 7, "smartFleet.rules.webhookHint"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("href", ctx_r2.webhookDocsUrl, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 9, "smartFleet.rules.webhookDocs"));
  }
}
function FleetWatchRulesComponent_div_34_div_66_mat_spinner_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 192);
  }
}
function FleetWatchRulesComponent_div_34_div_66_ng_container_8_div_11_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 196)(1, "span", 158);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 197);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275pipe(6, "number");
    \u0275\u0275pipe(7, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const entry_r42 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.endpointLabelForFeature(entry_r42.featureCode));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", \u0275\u0275pipeBind2(5, 4, entry_r42.checksPerMonth, "1.0-2"), " \xD7 ", \u0275\u0275pipeBind2(6, 7, entry_r42.pricePerCheck, "1.0-4"), " = ", \u0275\u0275pipeBind2(7, 10, entry_r42.creditsPerAsset, "1.0-2"), "");
  }
}
function FleetWatchRulesComponent_div_34_div_66_ng_container_8_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 174);
    \u0275\u0275template(1, FleetWatchRulesComponent_div_34_div_66_ng_container_8_div_11_div_1_Template, 8, 13, "div", 195);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r43 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", data_r43.rule.breakdown);
  }
}
function FleetWatchRulesComponent_div_34_div_66_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "p", 193);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "number");
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 194);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "number");
    \u0275\u0275pipe(8, "number");
    \u0275\u0275pipe(9, "number");
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, FleetWatchRulesComponent_div_34_div_66_ng_container_8_div_11_Template, 2, 1, "div", 126);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const data_r43 = ctx.ngIf;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(4, 6, "smartFleet.rules.estimateSummary", \u0275\u0275pureFunction2(21, _c52, data_r43.scope.assetCount, \u0275\u0275pipeBind2(3, 3, data_r43.rule.totalCredits, "1.0-2"))), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(10, 18, "smartFleet.rules.estimateFleetTotal", \u0275\u0275pureFunction3(24, _c62, \u0275\u0275pipeBind2(7, 9, data_r43.projectedFleetMonthly, "1.0-2"), \u0275\u0275pipeBind2(8, 12, data_r43.currentFleetMonthly.totalCredits, "1.0-2"), \u0275\u0275pipeBind2(9, 15, data_r43.projectedFleetMonthly, "1.0-2"))), " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", data_r43.rule.breakdown.length);
  }
}
function FleetWatchRulesComponent_div_34_div_66_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 189)(1, "div", 95)(2, "mat-icon", 190);
    \u0275\u0275text(3, "calculate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 41);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, FleetWatchRulesComponent_div_34_div_66_mat_spinner_7_Template, 1, 0, "mat-spinner", 191);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, FleetWatchRulesComponent_div_34_div_66_ng_container_8_Template, 12, 28, "ng-container", 18);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 3, "smartFleet.rules.estimateTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.isEstimating());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.estimate());
  }
}
function FleetWatchRulesComponent_div_34_mat_spinner_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 198);
  }
}
function FleetWatchRulesComponent_div_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 107)(1, "div", 108)(2, "div", 109)(3, "span", 39)(4, "mat-icon", 40);
    \u0275\u0275text(5, "tune");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 8)(7, "h2", 110);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 111);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "button", 112);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_34_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeRuleForm());
    });
    \u0275\u0275elementStart(15, "mat-icon", 40);
    \u0275\u0275text(16, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 113)(18, "div")(19, "h3", 41);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 114);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 115);
    \u0275\u0275template(26, FleetWatchRulesComponent_div_34_button_26_Template, 3, 4, "button", 116);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 117);
    \u0275\u0275template(28, FleetWatchRulesComponent_div_34_label_28_Template, 9, 9, "label", 118)(29, FleetWatchRulesComponent_div_34_label_29_Template, 9, 9, "label", 118);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 119)(31, "h3", 41);
    \u0275\u0275text(32);
    \u0275\u0275pipe(33, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "span", 114);
    \u0275\u0275text(35);
    \u0275\u0275pipe(36, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "div", 120);
    \u0275\u0275template(38, FleetWatchRulesComponent_div_34_button_38_Template, 13, 13, "button", 121);
    \u0275\u0275elementEnd();
    \u0275\u0275template(39, FleetWatchRulesComponent_div_34_div_39_Template, 12, 10, "div", 122)(40, FleetWatchRulesComponent_div_34_div_40_Template, 9, 8, "div", 123);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "div", 119)(42, "h3", 41);
    \u0275\u0275text(43);
    \u0275\u0275pipe(44, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 117)(46, "div")(47, "span", 124);
    \u0275\u0275text(48);
    \u0275\u0275pipe(49, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "div", 115);
    \u0275\u0275template(51, FleetWatchRulesComponent_div_34_button_51_Template, 3, 4, "button", 125);
    \u0275\u0275elementEnd();
    \u0275\u0275template(52, FleetWatchRulesComponent_div_34_label_52_Template, 8, 7, "label", 126);
    \u0275\u0275elementEnd();
    \u0275\u0275template(53, FleetWatchRulesComponent_div_34_label_53_Template, 8, 7, "label", 118);
    \u0275\u0275elementEnd();
    \u0275\u0275template(54, FleetWatchRulesComponent_div_34_div_54_Template, 6, 4, "div", 127);
    \u0275\u0275elementStart(55, "div", 128)(56, "span", 124);
    \u0275\u0275text(57);
    \u0275\u0275pipe(58, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "div", 129);
    \u0275\u0275template(60, FleetWatchRulesComponent_div_34_button_60_Template, 5, 6, "button", 130);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(61, "div", 117);
    \u0275\u0275template(62, FleetWatchRulesComponent_div_34_label_62_Template, 8, 7, "label", 118)(63, FleetWatchRulesComponent_div_34_label_63_Template, 8, 7, "label", 118)(64, FleetWatchRulesComponent_div_34_label_64_Template, 8, 7, "label", 118)(65, FleetWatchRulesComponent_div_34_label_65_Template, 11, 11, "label", 118);
    \u0275\u0275elementEnd();
    \u0275\u0275template(66, FleetWatchRulesComponent_div_34_div_66_Template, 9, 5, "div", 131);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(67, "div", 132)(68, "button", 133);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_34_Template_button_click_68_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeRuleForm());
    });
    \u0275\u0275text(69);
    \u0275\u0275pipe(70, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "button", 134);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_34_Template_button_click_71_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.save());
    });
    \u0275\u0275template(72, FleetWatchRulesComponent_div_34_mat_spinner_72_Template, 1, 0, "mat-spinner", 135);
    \u0275\u0275text(73);
    \u0275\u0275pipe(74, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_14_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 30, ctx_r2.formTitleKey()), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 32, "smartFleet.rules.subtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(14, 34, "smartFleet.cancel"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 36, "smartFleet.rules.stepWho"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(24, 38, "smartFleet.rules.scope"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r2.scopes);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.draft().scope === "asset");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.draft().scope === "group");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(33, 40, "smartFleet.rules.stepWhat"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(36, 42, "smartFleet.rules.checkType"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r2.availableChecks());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.selectedCheck());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_14_0 = ctx_r2.selectedCheck()) == null ? null : tmp_14_0.condition);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(44, 44, "smartFleet.rules.stepWhen"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(49, 46, "smartFleet.rules.frequency"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r2.frequencies);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.draft().frequency === "custom");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.needsThreshold());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.draft().checkType);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(58, 48, "smartFleet.rules.channels"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r2.channelOptions);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.isChannelSelected("email"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.isChannelSelected("sms"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.isChannelSelected("whatsapp"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.isChannelSelected("webhook"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.draft().checkType);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(70, 50, "smartFleet.cancel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r2.canSave() || ctx_r2.isSaving());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.isSaving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(74, 52, "smartFleet.rules.save"), " ");
  }
}
function FleetWatchRulesComponent_div_35_span_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 212);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const channel_r45 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartFleet.channel." + channel_r45));
  }
}
function FleetWatchRulesComponent_div_35_p_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 213);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r46 = ctx.ngIf;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(2, 2, "smartFleet.rules.affectsCount", \u0275\u0275pureFunction1(8, _c22, data_r46.assetCount)), " \xB7 ", \u0275\u0275pipeBind2(3, 5, "smartFleet.rules.intervalNote", \u0275\u0275pureFunction1(10, _c8, ctx_r2.intervalLabel(data_r46.intervalMs))), " ");
  }
}
function FleetWatchRulesComponent_div_35_div_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 214);
    \u0275\u0275element(1, "div", 215)(2, "div", 215)(3, "div", 216);
    \u0275\u0275elementEnd();
  }
}
function FleetWatchRulesComponent_div_35_ol_56_li_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 219)(1, "span", 220);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 221);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const run_r47 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(run_r47.index);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 2, run_r47.at, "medium"));
  }
}
function FleetWatchRulesComponent_div_35_ol_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ol", 217);
    \u0275\u0275template(1, FleetWatchRulesComponent_div_35_ol_56_li_1_Template, 6, 5, "li", 218);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.schedule().nextRuns);
  }
}
function FleetWatchRulesComponent_div_35_p_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 222);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.rules.noUpcoming"), " ");
  }
}
function FleetWatchRulesComponent_div_35_div_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 214);
    \u0275\u0275element(1, "div", 215)(2, "div", 215)(3, "div", 216);
    \u0275\u0275elementEnd();
  }
}
function FleetWatchRulesComponent_div_35_ul_63_li_1_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 227);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const asset_r48 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(asset_r48.nickname);
  }
}
function FleetWatchRulesComponent_div_35_ul_63_li_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 224)(1, "a", 225);
    \u0275\u0275text(2);
    \u0275\u0275template(3, FleetWatchRulesComponent_div_35_ul_63_li_1_span_3_Template, 2, 1, "span", 226);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 145);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const asset_r48 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(9, _c9, asset_r48.assetId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.upcomingAssetLabel(asset_r48), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", asset_r48.nickname && asset_r48.plate);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(asset_r48.nextCheckAt ? \u0275\u0275pipeBind2(6, 4, asset_r48.nextCheckAt, "short") : \u0275\u0275pipeBind1(7, 7, "smartFleet.rules.dueSoon"));
  }
}
function FleetWatchRulesComponent_div_35_ul_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 217);
    \u0275\u0275template(1, FleetWatchRulesComponent_div_35_ul_63_li_1_Template, 8, 11, "li", 223);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.schedule().upcomingAssets);
  }
}
function FleetWatchRulesComponent_div_35_p_64_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 222);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.rules.noUpcoming"), " ");
  }
}
function FleetWatchRulesComponent_div_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r44 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 29)(1, "div", 30)(2, "div", 8)(3, "div", 95)(4, "h2", 31);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 97);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "p", 10);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 199)(14, "button", 200);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_35_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r44);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.editFromDetail());
    });
    \u0275\u0275elementStart(15, "mat-icon", 201);
    \u0275\u0275text(16, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 202);
    \u0275\u0275pipe(20, "transloco");
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_35_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r44);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeDetail());
    });
    \u0275\u0275elementStart(21, "mat-icon");
    \u0275\u0275text(22, "close");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(23, "div", 203)(24, "div")(25, "span", 124);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "p", 204);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div")(31, "span", 124);
    \u0275\u0275text(32);
    \u0275\u0275pipe(33, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "p", 204);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div")(37, "span", 124);
    \u0275\u0275text(38);
    \u0275\u0275pipe(39, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "p", 205);
    \u0275\u0275template(41, FleetWatchRulesComponent_div_35_span_41_Template, 3, 3, "span", 206);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "div")(43, "span", 124);
    \u0275\u0275text(44);
    \u0275\u0275pipe(45, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "p", 204);
    \u0275\u0275text(47);
    \u0275\u0275pipe(48, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(49, FleetWatchRulesComponent_div_35_p_49_Template, 4, 12, "p", 207);
    \u0275\u0275elementStart(50, "div", 208)(51, "div")(52, "h3", 41);
    \u0275\u0275text(53);
    \u0275\u0275pipe(54, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(55, FleetWatchRulesComponent_div_35_div_55_Template, 4, 0, "div", 209)(56, FleetWatchRulesComponent_div_35_ol_56_Template, 2, 1, "ol", 210)(57, FleetWatchRulesComponent_div_35_p_57_Template, 3, 3, "p", 211);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "div")(59, "h3", 41);
    \u0275\u0275text(60);
    \u0275\u0275pipe(61, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(62, FleetWatchRulesComponent_div_35_div_62_Template, 4, 0, "div", 209)(63, FleetWatchRulesComponent_div_35_ul_63_Template, 2, 1, "ul", 210)(64, FleetWatchRulesComponent_div_35_p_64_Template, 3, 3, "p", 211);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_20_0;
    let tmp_21_0;
    let tmp_24_0;
    let tmp_25_0;
    const rule_r49 = ctx.ngIf;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 25, "smartFleet.rules.details"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.checkAssetTypeForType(rule_r49.checkType) === "driver" ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300" : "bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 27, ctx_r2.assetTypeLabelKey(ctx_r2.checkAssetTypeForType(rule_r49.checkType))), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate3(" ", \u0275\u0275pipeBind1(12, 29, "smartFleet.checkType." + rule_r49.checkType), " \xB7 ", ctx_r2.scopeLabel(rule_r49), " \xB7 ", ctx_r2.frequencyLabel(rule_r49), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 31, "smartFleet.rules.edit"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(20, 33, "smartFleet.cancel"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(27, 35, "smartFleet.rules.scope"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.scopeLabel(rule_r49));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(33, 37, "smartFleet.rules.frequency"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.frequencyLabel(rule_r49), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(39, 39, "smartFleet.rules.channels"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", rule_r49.channels || \u0275\u0275pureFunction0(50, _c7));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(45, 41, "smartFleet.rules.lastTriggered"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", rule_r49.lastTriggeredAt ? \u0275\u0275pipeBind2(48, 43, rule_r49.lastTriggeredAt, "medium") : "-", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.schedule());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(54, 46, "smartFleet.rules.nextRuns"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.isLoadingSchedule());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.isLoadingSchedule() && ((tmp_20_0 = ctx_r2.schedule()) == null ? null : tmp_20_0.nextRuns == null ? null : tmp_20_0.nextRuns.length));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.isLoadingSchedule() && !((tmp_21_0 = ctx_r2.schedule()) == null ? null : tmp_21_0.nextRuns == null ? null : tmp_21_0.nextRuns.length));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(61, 48, "smartFleet.rules.upcomingVehicles"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.isLoadingSchedule());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.isLoadingSchedule() && ((tmp_24_0 = ctx_r2.schedule()) == null ? null : tmp_24_0.upcomingAssets == null ? null : tmp_24_0.upcomingAssets.length));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.isLoadingSchedule() && !((tmp_25_0 = ctx_r2.schedule()) == null ? null : tmp_25_0.upcomingAssets == null ? null : tmp_25_0.upcomingAssets.length));
  }
}
function FleetWatchRulesComponent_div_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 228);
    \u0275\u0275element(1, "div", 229)(2, "div", 230)(3, "div", 230)(4, "div", 230);
    \u0275\u0275elementEnd();
  }
}
function FleetWatchRulesComponent_p_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 231);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.rules.empty"), " ");
  }
}
function FleetWatchRulesComponent_div_39_tr_21_span_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 145);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rule_r51 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, "smartFleet.rules.thresholdSummary", \u0275\u0275pureFunction1(4, _c122, rule_r51.thresholdDays)));
  }
}
function FleetWatchRulesComponent_div_39_tr_21_span_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 248);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const channel_r52 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartFleet.channel." + channel_r52));
  }
}
function FleetWatchRulesComponent_div_39_tr_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r50 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 239);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_39_tr_21_Template_tr_click_0_listener() {
      const rule_r51 = \u0275\u0275restoreView(_r50).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openDetail(rule_r51));
    });
    \u0275\u0275elementStart(1, "td", 236)(2, "div", 95)(3, "span", 240);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 97)(7, "mat-icon", 50);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, FleetWatchRulesComponent_div_39_tr_21_span_11_Template, 3, 6, "span", 241);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "td", 236)(13, "a", 242);
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_39_tr_21_Template_a_click_13_listener($event) {
      \u0275\u0275restoreView(_r50);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "td", 243);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td", 236);
    \u0275\u0275template(18, FleetWatchRulesComponent_div_39_tr_21_span_18_Template, 3, 3, "span", 244);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "td", 245);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "td", 236)(23, "div", 246)(24, "button", 202);
    \u0275\u0275pipe(25, "transloco");
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_39_tr_21_Template_button_click_24_listener($event) {
      const rule_r51 = \u0275\u0275restoreView(_r50).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.openTarget(ctx_r2.targetQuery(rule_r51));
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(26, "mat-icon", 40);
    \u0275\u0275text(27, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "button", 202);
    \u0275\u0275pipe(29, "transloco");
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_39_tr_21_Template_button_click_28_listener($event) {
      const rule_r51 = \u0275\u0275restoreView(_r50).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleRule(rule_r51, $event));
    });
    \u0275\u0275elementStart(30, "mat-icon", 40);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "button", 247);
    \u0275\u0275pipe(33, "transloco");
    \u0275\u0275listener("click", function FleetWatchRulesComponent_div_39_tr_21_Template_button_click_32_listener($event) {
      const rule_r51 = \u0275\u0275restoreView(_r50).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.deleteRule(rule_r51, $event));
    });
    \u0275\u0275elementStart(34, "mat-icon", 40);
    \u0275\u0275text(35, "delete");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_4_0;
    const rule_r51 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(29, _c10, ((tmp_4_0 = ctx_r2.detailRule()) == null ? null : tmp_4_0._id) === rule_r51._id, !rule_r51.isActive));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 16, "smartFleet.checkType." + rule_r51.checkType));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.checkAssetTypeForType(rule_r51.checkType) === "driver" ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300" : "bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-300");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.checkAssetTypeForType(rule_r51.checkType) === "driver" ? "badge" : "directions_car", " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 18, ctx_r2.assetTypeLabelKey(ctx_r2.checkAssetTypeForType(rule_r51.checkType))), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", rule_r51.thresholdDays);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(32, _c11))("queryParams", ctx_r2.targetQuery(rule_r51));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.scopeLabel(rule_r51));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.frequencyLabel(rule_r51), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", rule_r51.channels);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", rule_r51.lastTriggeredAt ? \u0275\u0275pipeBind2(21, 20, rule_r51.lastTriggeredAt, "short") : "-", " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(25, 23, "smartFleet.rules.edit"));
    \u0275\u0275advance(4);
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(29, 25, rule_r51.isActive ? "smartFleet.rules.pause" : "smartFleet.rules.resume"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(rule_r51.isActive ? "pause" : "play_arrow");
    \u0275\u0275advance();
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(33, 27, "smartFleet.rules.delete"));
  }
}
function FleetWatchRulesComponent_div_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 232)(1, "table", 233)(2, "thead", 234)(3, "tr", 235)(4, "th", 236);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th", 236);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 236);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th", 236);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 236);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275element(19, "th", 236);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "tbody", 237);
    \u0275\u0275template(21, FleetWatchRulesComponent_div_39_tr_21_Template, 36, 33, "tr", 238);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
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
    \u0275\u0275property("ngForOf", ctx_r2.rules());
  }
}
var FLEET_WEBHOOK_DOCS_URL = "https://docs.verifik.co/resources/smart-fleet-webhooks";
var POLICY_BLUEPRINTS = [
  {
    id: "ride_hailing",
    titleKey: "smartFleet.rules.blueprintsRideHailingTitle",
    bodyKey: "smartFleet.rules.blueprintsRideHailingBody",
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
    bodyKey: "smartFleet.rules.blueprintsLastMileBody",
    icon: "two_wheeler",
    rules: [
      { checkType: "soat", frequency: "weekly", thresholdDays: 15, kind: "threshold" },
      { checkType: "rtm", frequency: "weekly", thresholdDays: 15, kind: "threshold" },
      { checkType: "driver_license", frequency: "weekly", thresholdDays: 15, kind: "threshold" }
    ]
  },
  {
    id: "executive_audit",
    titleKey: "smartFleet.rules.blueprintsExecutiveTitle",
    bodyKey: "smartFleet.rules.blueprintsExecutiveBody",
    icon: "verified_user",
    rules: [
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
    return selected ? "bg-white/20 text-white dark:bg-gray-950/15 dark:text-gray-950" : fleetChannelTone(channel);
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
    this.webhookDocsUrl = FLEET_WEBHOOK_DOCS_URL;
    this.showForm = signal(false);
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
    }, decls: 40, vars: 24, consts: [["ruleFormDialog", ""], ["singleEndpoint", ""], [1, "fleet-shell", "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-stone-50", "dark:bg-gray-950"], [1, "fleet-shell__header", "border-b", "border-stone-200/90", "bg-white/90", "px-4", "py-4", "backdrop-blur-sm", "dark:border-gray-800", "dark:bg-gray-950/90", "sm:px-5", "sm:py-6", "md:px-8", "md:py-8"], [1, "mx-auto", "flex", "w-full", "max-w-7xl", "flex-col", "gap-5"], [1, "fleet-page-head", "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "flex", "min-w-0", "items-start", "gap-3"], ["mat-icon-button", "", "type", "button", "routerLink", "/smart-fleet", 1, "shrink-0", "!text-stone-600", "dark:!text-stone-300", 3, "matTooltip"], [1, "min-w-0"], [1, "text-2xl", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white", "md:text-3xl"], [1, "mt-1", "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "fleet-actions", "flex", "shrink-0", "flex-wrap", "items-center", "gap-2", "sm:w-auto"], ["mat-stroked-button", "", "type", "button", "class", "rounded-xl !border-stone-300 !px-5 !py-2 !text-stone-800 dark:!border-gray-700 dark:!text-stone-100", 3, "click", 4, "ngIf"], ["mat-flat-button", "", "type", "button", 1, "fleet-tactile-btn", "rounded-xl", "!bg-amber-600", "!px-5", "!py-2", "!text-white", "hover:!bg-amber-700", "dark:!bg-amber-500", "dark:!text-gray-950", "dark:hover:!bg-amber-400", 3, "click"], [1, "mr-1.5", "icon-size-5"], [1, "fleet-shell__main", "flex", "flex-auto", "flex-col", "px-4", "py-6", "sm:px-5", "sm:py-8", "md:px-8", "md:py-10"], [1, "mx-auto", "flex", "w-full", "max-w-7xl", "flex-col", "gap-6"], ["class", "rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900", 4, "ngIf"], [4, "ngIf"], [3, "library", 4, "ngIf"], [3, "assetId", 4, "ngIf"], [3, "groupName", 4, "ngIf"], ["aria-labelledby", "fleet-rule-form-title", 1, "fleet-modal-dialog", 3, "close", "pointerdown", "pointerup"], ["class", "flex max-h-[90dvh] min-h-0 flex-col overflow-hidden", 4, "ngIf"], [1, "overflow-hidden", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900"], ["class", "flex flex-col gap-3 p-5", 4, "ngIf"], ["class", "px-5 py-12 text-center text-sm text-stone-500 dark:text-stone-400", 4, "ngIf"], ["class", "fleet-table-wrap fleet-table-wrap--bleed fleet-table-wrap--wide", 4, "ngIf"], ["mat-stroked-button", "", "type", "button", 1, "rounded-xl", "!border-stone-300", "!px-5", "!py-2", "!text-stone-800", "dark:!border-gray-700", "dark:!text-stone-100", 3, "click"], [1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-5", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "text-base", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-1", "max-w-3xl", "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "mt-4", "grid", "gap-4", "md:grid-cols-2", "lg:grid-cols-12"], ["class", "fleet-card-interactive flex flex-col justify-between gap-4 rounded-2xl border p-4", 3, "ngClass", 4, "ngFor", "ngForOf"], [1, "fleet-card-interactive", "flex", "flex-col", "justify-between", "gap-4", "rounded-2xl", "border", "p-4", 3, "ngClass"], [1, "flex", "flex-col", "gap-3"], [1, "flex", "items-start", "justify-between", "gap-3"], [1, "flex", "min-w-0", "items-center", "gap-3"], [1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-xl", "bg-amber-100", "text-amber-700", "dark:bg-amber-500/20", "dark:text-amber-300"], [1, "icon-size-5"], [1, "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], ["class", "inline-flex shrink-0 items-center gap-1 rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300", 4, "ngIf"], [1, "text-xs", "leading-relaxed", "text-stone-600", "dark:text-stone-300"], [1, "flex", "flex-wrap", "gap-1.5"], ["class", "inline-flex items-center gap-1 rounded-lg border border-stone-200/90 bg-white px-2 py-0.5 text-[11px] font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200", 4, "ngFor", "ngForOf"], [1, "flex", "items-center", "justify-between", "gap-2", "border-t", "border-stone-200/70", "pt-3", "dark:border-gray-800"], [1, "text-[11px]", "font-medium", "text-stone-500", "dark:text-stone-400"], ["type", "button", "class", "fleet-tactile-btn inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-amber-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-amber-500 dark:text-gray-950 dark:hover:bg-amber-400", 3, "disabled", "click", 4, "ngIf"], [1, "inline-flex", "shrink-0", "items-center", "gap-1", "rounded-lg", "bg-emerald-100", "px-2.5", "py-1", "text-xs", "font-semibold", "text-emerald-700", "dark:bg-emerald-900/30", "dark:text-emerald-300"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "inline-flex", "items-center", "gap-1", "rounded-lg", "border", "border-stone-200/90", "bg-white", "px-2", "py-0.5", "text-[11px]", "font-medium", "text-stone-700", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", 3, "ngClass"], [1, "text-stone-400", "dark:text-stone-500"], [1, "text-stone-500", "dark:text-stone-400"], ["type", "button", 1, "fleet-tactile-btn", "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-xl", "bg-amber-600", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-white", "shadow-sm", "hover:bg-amber-700", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-amber-600", "disabled:cursor-not-allowed", "disabled:opacity-60", "dark:bg-amber-500", "dark:text-gray-950", "dark:hover:bg-amber-400", 3, "click", "disabled"], ["diameter", "14", 4, "ngIf"], ["class", "!h-4 !w-4 !text-[16px] leading-4", 4, "ngIf"], ["diameter", "14"], [1, "!h-4", "!w-4", "!text-[16px]", "leading-4"], [1, "mt-4", "grid", "gap-3", "sm:grid-cols-2", "xl:grid-cols-4"], ["type", "button", 1, "fleet-card-interactive", "rounded-2xl", "border", "p-4", "text-left", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-amber-600", 3, "click", "ngClass"], [1, "icon-size-6", "text-amber-600", "dark:text-amber-400"], [1, "mt-3", "block", "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-1", "block", "text-xs", "text-stone-500", "dark:text-stone-400"], ["type", "button", 1, "fleet-card-interactive", "rounded-2xl", "border", "border-stone-200", "bg-white", "p-4", "text-left", "hover:border-amber-400/70", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-amber-600", "dark:border-gray-700", "dark:bg-gray-900", "dark:hover:border-amber-500/60", 3, "click"], ["class", "mt-4 rounded-2xl border border-stone-200 bg-stone-50/50 p-4 dark:border-gray-700 dark:bg-gray-950/40", 4, "ngIf"], ["class", "mt-6 border-t border-stone-200 pt-4 dark:border-gray-800", 4, "ngIf"], [1, "mt-4", "rounded-2xl", "border", "border-stone-200", "bg-stone-50/50", "p-4", "dark:border-gray-700", "dark:bg-gray-950/40"], ["class", "text-sm text-stone-500 dark:text-stone-400", 4, "ngIf"], [1, "flex", "max-h-64", "flex-col", "gap-1", "overflow-auto"], [4, "ngFor", "ngForOf"], [1, "text-sm", "text-stone-500", "dark:text-stone-400"], ["routerLink", "/smart-fleet/assets", 1, "font-medium", "text-amber-700", "hover:underline", "dark:text-amber-400"], ["type", "button", 1, "flex", "w-full", "items-center", "justify-between", "rounded-xl", "px-3", "py-2", "text-left", "text-sm", "hover:bg-stone-100", "focus-visible:outline-2", "focus-visible:outline-amber-600", "dark:hover:bg-gray-800", 3, "click"], [1, "flex", "min-w-0", "items-center", "gap-2"], [1, "h-5", "w-8", "shrink-0", 3, "icon"], [1, "h-3", "w-3", "shrink-0", "rounded-full"], [1, "truncate", "font-medium", "text-stone-900", "dark:text-white"], [1, "shrink-0", "text-xs", "text-stone-500", "dark:text-stone-400"], ["routerLink", "/smart-fleet/assets", 1, "font-medium", "text-amber-700", "hover:underline", "dark:text-amber-400", 3, "queryParams"], ["type", "button", 1, "flex", "w-full", "items-center", "justify-between", "gap-2", "rounded-xl", "px-3", "py-2", "text-left", "text-sm", "hover:bg-stone-100", "focus-visible:outline-2", "focus-visible:outline-amber-600", "dark:hover:bg-gray-800", 3, "click"], [1, "flex", "min-w-0", "items-center", "gap-2.5"], [1, "icon-size-5", "shrink-0", 3, "ngClass"], [1, "block", "truncate", "font-medium", "text-stone-900", "dark:text-white"], ["class", "block truncate font-mono text-xs text-stone-500 dark:text-stone-400", 4, "ngIf"], [1, "flex", "shrink-0", "items-center", "gap-1.5"], [1, "rounded-lg", "px-2", "py-0.5", "text-[11px]", "font-medium", 3, "ngClass"], ["class", "max-w-[140px] truncate text-xs text-stone-500 dark:text-stone-400", 4, "ngIf"], [1, "block", "truncate", "font-mono", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "max-w-[140px]", "truncate", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "mt-6", "border-t", "border-stone-200", "pt-4", "dark:border-gray-800"], [1, "mt-3", "flex", "flex-col", "gap-2"], ["class", "flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-200 px-3 py-2 dark:border-gray-700", 4, "ngFor", "ngForOf"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "rounded-xl", "border", "border-stone-200", "px-3", "py-2", "dark:border-gray-700"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "text-sm", "font-medium", "text-stone-900", "dark:text-white"], [1, "inline-flex", "items-center", "gap-1", "rounded-lg", "px-2", "py-0.5", "text-[11px]", "font-medium", 3, "ngClass"], [1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-2.5", "py-1.5", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", 3, "change", "disabled"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], ["class", "w-full text-xs text-stone-500 dark:text-stone-400", 4, "ngIf"], [3, "value"], [1, "w-full", "text-xs", "text-stone-500", "dark:text-stone-400"], [3, "library"], [3, "assetId"], [3, "groupName"], [1, "flex", "max-h-[90dvh]", "min-h-0", "flex-col", "overflow-hidden"], [1, "fleet-modal-dialog__header"], [1, "flex", "min-w-0", "flex-1", "items-start", "gap-3"], ["id", "fleet-rule-form-title", 1, "text-base", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "text-stone-500", "dark:text-stone-400"], ["type", "button", 1, "inline-flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-stone-200/80", "bg-stone-100/70", "text-stone-500", "transition-colors", "hover:bg-stone-200/80", "hover:text-stone-900", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-gray-400", "dark:hover:bg-gray-700", "dark:hover:text-gray-100", 3, "click"], [1, "fleet-modal-dialog__body"], [1, "mt-3", "block", "text-xs", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], [1, "mt-2", "flex", "flex-wrap", "gap-1.5"], ["type", "button", "class", "rounded-xl px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [1, "mt-4", "grid", "gap-4", "md:grid-cols-2"], ["class", "flex flex-col gap-1", 4, "ngIf"], [1, "mt-6", "border-t", "border-stone-200/90", "pt-5", "dark:border-gray-800"], [1, "mt-2", "grid", "gap-2", "md:grid-cols-3"], ["type", "button", "class", "flex flex-col items-start gap-1.5 rounded-xl border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:cursor-not-allowed disabled:opacity-50", 3, "disabled", "ngClass", "click", 4, "ngFor", "ngForOf"], ["class", "mt-3 rounded-xl border border-amber-200/80 bg-amber-50/50 p-4 dark:border-amber-900/50 dark:bg-amber-950/20", 4, "ngIf"], ["class", "mt-3 rounded-xl border border-stone-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-950/40", 4, "ngIf"], [1, "text-xs", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], ["type", "button", "class", "rounded-xl px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["class", "mt-3 flex flex-col gap-1", 4, "ngIf"], ["class", "mt-4", 4, "ngIf"], [1, "mt-4"], [1, "mt-2", "flex", "flex-wrap", "gap-2"], ["type", "button", "class", "inline-flex items-center gap-2.5 rounded-xl border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["class", "mt-5 rounded-xl border border-stone-200/90 bg-stone-50 p-4 dark:border-gray-800 dark:bg-gray-950/50", 4, "ngIf"], [1, "fleet-modal-dialog__footer", "fleet-form-actions"], ["mat-stroked-button", "", "type", "button", 1, "rounded-xl", 3, "click"], ["mat-flat-button", "", "type", "button", 1, "rounded-xl", "!bg-amber-600", "!px-6", "!py-2", "!text-white", "hover:!bg-amber-700", "disabled:!opacity-50", "dark:!bg-amber-500", "dark:!text-gray-950", "dark:hover:!bg-amber-400", 3, "click", "disabled"], ["diameter", "18", "class", "mr-2", 4, "ngIf"], ["type", "button", 1, "rounded-xl", "px-4", "py-2", "text-sm", "font-medium", "transition-colors", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-amber-600", 3, "click", "ngClass"], [1, "flex", "flex-col", "gap-1"], ["name", "asset", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", 3, "ngModelChange", "ngModel"], [3, "ngValue"], [3, "ngValue", 4, "ngFor", "ngForOf"], ["name", "group", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "flex", "flex-col", "items-start", "gap-1.5", "rounded-xl", "border", "p-3", "text-left", "transition-colors", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-amber-600", "disabled:cursor-not-allowed", "disabled:opacity-50", 3, "click", "disabled", "ngClass"], [1, "flex", "w-full", "items-center", "justify-between", "gap-2"], [1, "inline-flex", "shrink-0", "items-center", "gap-1", "rounded-lg", "px-2", "py-0.5", "text-[11px]", "font-medium", 3, "ngClass"], [1, "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "mt-3", "rounded-xl", "border", "border-amber-200/80", "bg-amber-50/50", "p-4", "dark:border-amber-900/50", "dark:bg-amber-950/20"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], [1, "text-xs", "font-medium", "uppercase", "tracking-wide", "text-amber-700", "dark:text-amber-300"], ["class", "mt-3 space-y-3", 4, "ngIf", "ngIfElse"], ["class", "mt-2 text-xs text-amber-800 dark:text-amber-200", 4, "ngIf"], [1, "mt-3", "space-y-3"], ["class", "rounded-lg p-2", 3, "ngClass", 4, "ngIf"], [1, "rounded-lg", "p-2", 3, "ngClass"], [1, "text-xs", "font-semibold", "text-stone-700", "dark:text-stone-200"], ["class", "ml-1 font-medium text-amber-700 dark:text-amber-300", 4, "ngIf"], [1, "mt-1", "font-mono", "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-1", "text-xs", "text-stone-600", "dark:text-stone-300"], [1, "font-mono"], [1, "ml-1", "font-medium", "text-amber-700", "dark:text-amber-300"], [1, "mt-2", "font-mono", "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], ["class", "mt-1 text-xs text-stone-600 dark:text-stone-300", 4, "ngIf"], ["class", "mt-2 text-xs text-stone-600 dark:text-stone-300", 4, "ngIf"], ["class", "text-stone-400", 4, "ngIf"], [1, "text-stone-400"], [1, "mt-2", "text-xs", "text-stone-600", "dark:text-stone-300"], [1, "mt-2", "text-xs", "text-amber-800", "dark:text-amber-200"], [1, "mt-3", "rounded-xl", "border", "border-stone-200", "bg-white", "p-4", "dark:border-gray-800", "dark:bg-gray-950/40"], [1, "text-xs", "font-medium", "uppercase", "tracking-wide", "text-stone-500", "dark:text-stone-400"], [1, "mt-2", "text-sm", "text-stone-800", "dark:text-stone-200"], [1, "font-semibold"], ["class", "font-mono text-stone-400", 4, "ngIf"], [1, "font-mono", "text-stone-400"], ["type", "button", 1, "rounded-xl", "px-3", "py-1.5", "text-sm", "font-medium", "transition-colors", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-amber-600", 3, "click", "ngClass"], [1, "mt-3", "flex", "flex-col", "gap-1"], ["type", "number", "min", "1", "max", "90", "name", "intervalDays", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", "max", "365", "name", "thresholdDays", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", 3, "ngModelChange", "ngModel"], [1, "mt-2", "grid", "gap-1", "sm:grid-cols-2", "lg:grid-cols-2"], ["class", "rounded-lg bg-stone-50 px-3 py-2 text-xs text-stone-700 dark:bg-gray-950/50 dark:text-stone-300", 4, "ngFor", "ngForOf"], [1, "rounded-lg", "bg-stone-50", "px-3", "py-2", "text-xs", "text-stone-700", "dark:bg-gray-950/50", "dark:text-stone-300"], [1, "font-semibold", "text-stone-500", "dark:text-stone-400"], ["type", "button", 1, "inline-flex", "items-center", "gap-2.5", "rounded-xl", "border", "px-3", "py-1.5", "text-sm", "font-medium", "transition-colors", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-amber-600", 3, "click", "ngClass"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", 3, "ngClass"], [3, "channel"], ["type", "text", "name", "emailRecipients", "placeholder", "ops@company.com, fleet@company.com", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "smsRecipients", "placeholder", "+573001112233", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "whatsappRecipients", "placeholder", "+573001112233", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", 3, "ngModelChange", "ngModel"], ["type", "url", "name", "webhookUrl", "placeholder", "https://example.com/hooks/fleet", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", 3, "ngModelChange", "ngModel"], ["target", "_blank", "rel", "noopener noreferrer", 1, "font-semibold", "text-amber-700", "underline", "underline-offset-2", "dark:text-amber-400", 3, "href"], [1, "mt-5", "rounded-xl", "border", "border-stone-200/90", "bg-stone-50", "p-4", "dark:border-gray-800", "dark:bg-gray-950/50"], [1, "icon-size-5", "text-amber-600", "dark:text-amber-400"], ["diameter", "16", 4, "ngIf"], ["diameter", "16"], [1, "mt-2", "text-sm", "text-stone-700", "dark:text-stone-300"], [1, "mt-1", "text-xs", "text-stone-500", "dark:text-stone-400"], ["class", "flex items-center justify-between text-xs text-stone-600 dark:text-stone-300", 4, "ngFor", "ngForOf"], [1, "flex", "items-center", "justify-between", "text-xs", "text-stone-600", "dark:text-stone-300"], [1, "tabular-nums"], ["diameter", "18", 1, "mr-2"], [1, "fleet-actions", "flex", "shrink-0", "items-center", "gap-2"], ["mat-stroked-button", "", "type", "button", 1, "rounded-xl", "!border-stone-300", "!text-stone-800", "dark:!border-gray-700", "dark:!text-stone-100", 3, "click"], [1, "mr-1", "icon-size-4"], ["mat-icon-button", "", "type", "button", 1, "!text-stone-600", "dark:!text-stone-300", 3, "click", "matTooltip"], [1, "mt-4", "grid", "gap-3", "sm:grid-cols-2", "lg:grid-cols-4"], [1, "mt-1", "text-sm", "text-stone-900", "dark:text-white"], [1, "mt-1", "flex", "flex-wrap", "gap-1"], ["class", "rounded-lg bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-700 dark:bg-gray-800 dark:text-stone-300", 4, "ngFor", "ngForOf"], ["class", "mt-3 text-xs text-stone-500 dark:text-stone-400", 4, "ngIf"], [1, "mt-5", "grid", "gap-6", "lg:grid-cols-2"], ["class", "mt-3 flex flex-col gap-2 py-2", 4, "ngIf"], ["class", "mt-3 divide-y divide-stone-200/90 dark:divide-gray-800", 4, "ngIf"], ["class", "mt-3 text-sm text-stone-500 dark:text-stone-400", 4, "ngIf"], [1, "rounded-lg", "bg-stone-100", "px-2", "py-0.5", "text-xs", "font-medium", "text-stone-700", "dark:bg-gray-800", "dark:text-stone-300"], [1, "mt-3", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "mt-3", "flex", "flex-col", "gap-2", "py-2"], [1, "fleet-skeleton", "h-8", "w-full"], [1, "fleet-skeleton", "h-8", "w-3/4"], [1, "mt-3", "divide-y", "divide-stone-200/90", "dark:divide-gray-800"], ["class", "flex items-center gap-3 py-2 text-sm", 4, "ngFor", "ngForOf"], [1, "flex", "items-center", "gap-3", "py-2", "text-sm"], [1, "flex", "h-6", "w-6", "shrink-0", "items-center", "justify-center", "rounded-lg", "bg-stone-100", "text-xs", "font-semibold", "text-stone-600", "dark:bg-gray-800", "dark:text-stone-300"], [1, "text-stone-900", "dark:text-white"], [1, "mt-3", "text-sm", "text-stone-500", "dark:text-stone-400"], ["class", "flex flex-wrap items-center justify-between gap-2 py-2 text-sm", 4, "ngFor", "ngForOf"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "py-2", "text-sm"], [1, "font-semibold", "text-amber-700", "underline-offset-4", "hover:underline", "dark:text-amber-400", 3, "routerLink"], ["class", "ml-1 font-normal text-stone-500 dark:text-stone-400", 4, "ngIf"], [1, "ml-1", "font-normal", "text-stone-500", "dark:text-stone-400"], [1, "flex", "flex-col", "gap-3", "p-5"], [1, "fleet-skeleton", "h-10", "w-full"], [1, "fleet-skeleton", "h-12", "w-full"], [1, "px-5", "py-12", "text-center", "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "fleet-table-wrap", "fleet-table-wrap--bleed", "fleet-table-wrap--wide"], [1, "w-full"], [1, "bg-stone-50", "dark:bg-gray-950/50"], [1, "text-left", "text-xs", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], [1, "px-5", "py-3"], [1, "divide-y", "divide-stone-200/90", "dark:divide-gray-800"], ["class", "cursor-pointer text-sm transition-colors hover:bg-stone-50 dark:hover:bg-gray-800/50", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [1, "cursor-pointer", "text-sm", "transition-colors", "hover:bg-stone-50", "dark:hover:bg-gray-800/50", 3, "click", "ngClass"], [1, "font-semibold", "text-stone-900", "dark:text-white"], ["class", "text-xs text-stone-500 dark:text-stone-400", 4, "ngIf"], [1, "font-medium", "text-amber-700", "hover:underline", "dark:text-amber-400", 3, "click", "routerLink", "queryParams"], [1, "px-5", "py-3", "text-stone-600", "dark:text-stone-300"], ["class", "mr-1 rounded-lg bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-700 dark:bg-gray-800 dark:text-stone-300", 4, "ngFor", "ngForOf"], [1, "px-5", "py-3", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "flex", "items-center", "justify-end", "gap-1"], ["mat-icon-button", "", "type", "button", 1, "!text-red-500", 3, "click", "matTooltip"], [1, "mr-1", "rounded-lg", "bg-stone-100", "px-2", "py-0.5", "text-xs", "font-medium", "text-stone-700", "dark:bg-gray-800", "dark:text-stone-300"]], template: function FleetWatchRulesComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 2)(1, "header", 3)(2, "div", 4);
        \u0275\u0275element(3, "fleet-nav");
        \u0275\u0275elementStart(4, "div", 5)(5, "div", 6)(6, "button", 7);
        \u0275\u0275pipe(7, "transloco");
        \u0275\u0275elementStart(8, "mat-icon");
        \u0275\u0275text(9, "arrow_back");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "div", 8)(11, "h1", 9);
        \u0275\u0275text(12);
        \u0275\u0275pipe(13, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "p", 10);
        \u0275\u0275text(15);
        \u0275\u0275pipe(16, "transloco");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(17, "div", 11);
        \u0275\u0275template(18, FleetWatchRulesComponent_button_18_Template, 3, 3, "button", 12);
        \u0275\u0275elementStart(19, "button", 13);
        \u0275\u0275listener("click", function FleetWatchRulesComponent_Template_button_click_19_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.openNewRuleModal());
        });
        \u0275\u0275elementStart(20, "mat-icon", 14);
        \u0275\u0275text(21, "add_alert");
        \u0275\u0275elementEnd();
        \u0275\u0275text(22);
        \u0275\u0275pipe(23, "transloco");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(24, "main", 15)(25, "div", 16);
        \u0275\u0275template(26, FleetWatchRulesComponent_section_26_Template, 11, 7, "section", 17)(27, FleetWatchRulesComponent_section_27_Template, 47, 38, "section", 17)(28, FleetWatchRulesComponent_fleet_asset_rules_board_28_Template, 1, 0, "fleet-asset-rules-board", 18)(29, FleetWatchRulesComponent_fleet_asset_rules_board_29_Template, 1, 1, "fleet-asset-rules-board", 19)(30, FleetWatchRulesComponent_fleet_asset_rules_board_30_Template, 1, 1, "fleet-asset-rules-board", 20)(31, FleetWatchRulesComponent_fleet_asset_rules_board_31_Template, 1, 1, "fleet-asset-rules-board", 21);
        \u0275\u0275elementStart(32, "dialog", 22, 0);
        \u0275\u0275listener("close", function FleetWatchRulesComponent_Template_dialog_close_32_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onRuleDialogNativeClose());
        })("pointerdown", function FleetWatchRulesComponent_Template_dialog_pointerdown_32_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onRuleDialogPointerDown($event));
        })("pointerup", function FleetWatchRulesComponent_Template_dialog_pointerup_32_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onRuleDialogPointerUp($event));
        });
        \u0275\u0275template(34, FleetWatchRulesComponent_div_34_Template, 75, 54, "div", 23);
        \u0275\u0275elementEnd();
        \u0275\u0275template(35, FleetWatchRulesComponent_div_35_Template, 65, 51, "div", 17);
        \u0275\u0275elementStart(36, "div", 24);
        \u0275\u0275template(37, FleetWatchRulesComponent_div_37_Template, 5, 0, "div", 25)(38, FleetWatchRulesComponent_p_38_Template, 3, 3, "p", 26)(39, FleetWatchRulesComponent_div_39_Template, 22, 16, "div", 27);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(7, 16, "smartFleet.back"));
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 18, "smartFleet.rules.title"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 20, "smartFleet.rules.subtitle"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.composing());
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(23, 22, "smartFleet.rules.addRule"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275property("ngIf", !ctx.composing() && !ctx.showForm());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.composing());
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
      MatButton,
      MatIconButton,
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
      FleetVehicleIconComponent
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
      FleetVehicleIconComponent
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
                            {{ 'smartFleet.rules.title' | transloco }}
                        </h1>
                        <p class="mt-1 text-sm text-stone-500 dark:text-stone-400">
                            {{ 'smartFleet.rules.subtitle' | transloco }}
                        </p>
                    </div>
                </div>
                <div class="fleet-actions flex shrink-0 flex-wrap items-center gap-2 sm:w-auto">
                    <button
                        *ngIf="composing()"
                        mat-stroked-button
                        type="button"
                        (click)="clearTarget()"
                        class="rounded-xl !border-stone-300 !px-5 !py-2 !text-stone-800 dark:!border-gray-700 dark:!text-stone-100"
                    >
                        {{ 'smartFleet.rules.changeTarget' | transloco }}
                    </button>
                    <button
                        mat-flat-button
                        type="button"
                        (click)="openNewRuleModal()"
                        class="fleet-tactile-btn rounded-xl !bg-amber-600 !px-5 !py-2 !text-white hover:!bg-amber-700 dark:!bg-amber-500 dark:!text-gray-950 dark:hover:!bg-amber-400"
                    >
                        <mat-icon class="mr-1.5 icon-size-5">add_alert</mat-icon>
                        {{ 'smartFleet.rules.addRule' | transloco }}
                    </button>
                </div>
            </div>
        </div>
    </header>

    <main class="fleet-shell__main flex flex-auto flex-col px-4 py-6 sm:px-5 sm:py-8 md:px-8 md:py-10">
        <div class="mx-auto flex w-full max-w-7xl flex-col gap-6">
            <!-- Enterprise Policy Blueprints -->
            <section
                *ngIf="!composing() && !showForm()"
                class="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"
            >
                <div class="flex flex-wrap items-start justify-between gap-3">
                    <div class="min-w-0">
                        <h2 class="text-base font-semibold text-stone-900 dark:text-white">
                            {{ 'smartFleet.rules.blueprintsTitle' | transloco }}
                        </h2>
                        <p class="mt-1 max-w-3xl text-sm text-stone-500 dark:text-stone-400">
                            {{ 'smartFleet.rules.blueprintsSubtitle' | transloco }}
                        </p>
                    </div>
                </div>

                <div class="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
                    <article
                        *ngFor="let bp of blueprints"
                        class="fleet-card-interactive flex flex-col justify-between gap-4 rounded-2xl border p-4"
                        [ngClass]="[
                            bp.id === 'ride_hailing'
                                ? 'md:col-span-2 lg:col-span-5 border-amber-300/80 bg-amber-50/35 dark:border-amber-500/35 dark:bg-amber-950/15'
                                : bp.id === 'last_mile'
                                  ? 'lg:col-span-4 border-stone-200/90 bg-stone-50/70 dark:border-gray-800 dark:bg-gray-950/50'
                                  : 'lg:col-span-3 border-stone-200/90 bg-stone-50/70 dark:border-gray-800 dark:bg-gray-950/50'
                        ]"
                    >
                        <div class="flex flex-col gap-3">
                            <div class="flex items-start justify-between gap-3">
                                <div class="flex min-w-0 items-center gap-3">
                                    <span
                                        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300"
                                    >
                                        <mat-icon class="icon-size-5">{{ bp.icon }}</mat-icon>
                                    </span>
                                    <h3 class="text-sm font-semibold text-stone-900 dark:text-white">
                                        {{ bp.titleKey | transloco }}
                                    </h3>
                                </div>

                                <span
                                    *ngIf="isBlueprintActive(bp)"
                                    class="inline-flex shrink-0 items-center gap-1 rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
                                >
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">check_circle</mat-icon>
                                    {{ 'smartFleet.rules.blueprintsActive' | transloco }}
                                </span>
                            </div>

                            <p class="text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                                {{ bp.bodyKey | transloco }}
                            </p>

                            <div class="flex flex-wrap gap-1.5">
                                <span
                                    *ngFor="let spec of bp.rules"
                                    class="inline-flex items-center gap-1 rounded-lg border border-stone-200/90 bg-white px-2 py-0.5 text-[11px] font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200"
                                >
                                    <mat-icon
                                        class="!h-3.5 !w-3.5 !text-[14px]"
                                        [ngClass]="
                                            checkAssetTypeForType(spec.checkType) === 'driver'
                                                ? 'text-amber-600 dark:text-amber-400'
                                                : 'text-stone-500 dark:text-stone-400'
                                        "
                                    >
                                        {{ checkAssetTypeForType(spec.checkType) === 'driver' ? 'badge' : 'directions_car' }}
                                    </mat-icon>
                                    <span>{{ 'smartFleet.checkType.' + spec.checkType | transloco }}</span>
                                    <span class="text-stone-400 dark:text-stone-500">\xB7</span>
                                    <span class="text-stone-500 dark:text-stone-400">
                                        {{ 'smartFleet.frequency.' + spec.frequency | transloco }}
                                        <ng-container *ngIf="spec.thresholdDays">
                                            ({{ spec.thresholdDays }}d)
                                        </ng-container>
                                    </span>
                                </span>
                            </div>
                        </div>

                        <div class="flex items-center justify-between gap-2 border-t border-stone-200/70 pt-3 dark:border-gray-800">
                            <span class="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                                {{ 'smartFleet.channel.inApp' | transloco }} + {{ 'smartFleet.channel.email' | transloco }}
                            </span>

                            <button
                                *ngIf="!isBlueprintActive(bp)"
                                type="button"
                                (click)="applyBlueprint(bp)"
                                [disabled]="applyingBlueprintId() !== null"
                                class="fleet-tactile-btn inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-amber-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-amber-500 dark:text-gray-950 dark:hover:bg-amber-400"
                            >
                                <mat-spinner
                                    *ngIf="applyingBlueprintId() === bp.id"
                                    diameter="14"
                                ></mat-spinner>
                                <mat-icon
                                    *ngIf="applyingBlueprintId() !== bp.id"
                                    class="!h-4 !w-4 !text-[16px] leading-4"
                                    >bolt</mat-icon
                                >
                                <span>{{ 'smartFleet.rules.blueprintsApply' | transloco }}</span>
                            </button>
                        </div>
                    </article>
                </div>
            </section>

            <!-- Target picker -->
            <section
                *ngIf="!composing()"
                class="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"
            >
                <h2 class="text-base font-semibold text-stone-900 dark:text-white">
                    {{ 'smartFleet.rules.pickTitle' | transloco }}
                </h2>
                <p class="mt-1 max-w-3xl text-sm text-stone-500 dark:text-stone-400">
                    {{ 'smartFleet.rules.pickHint' | transloco }}
                </p>
                <div class="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    <button
                        type="button"
                        (click)="choosePick('asset')"
                        class="fleet-card-interactive rounded-2xl border p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                        [ngClass]="
                            pickKind() === 'asset'
                                ? 'border-amber-500 bg-amber-50/70 dark:border-amber-400 dark:bg-amber-950/30'
                                : 'border-stone-200 bg-white hover:border-amber-400/70 dark:border-gray-700 dark:bg-gray-900 dark:hover:border-amber-500/60'
                        "
                    >
                        <mat-icon class="icon-size-6 text-amber-600 dark:text-amber-400">directions_car</mat-icon>
                        <span class="mt-3 block text-sm font-semibold text-stone-900 dark:text-white">{{
                            'smartFleet.rules.scope_asset' | transloco
                        }}</span>
                        <span class="mt-1 block text-xs text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.pickAssetHint' | transloco
                        }}</span>
                    </button>
                    <button
                        type="button"
                        (click)="choosePick('group')"
                        class="fleet-card-interactive rounded-2xl border p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                        [ngClass]="
                            pickKind() === 'group'
                                ? 'border-amber-500 bg-amber-50/70 dark:border-amber-400 dark:bg-amber-950/30'
                                : 'border-stone-200 bg-white hover:border-amber-400/70 dark:border-gray-700 dark:bg-gray-900 dark:hover:border-amber-500/60'
                        "
                    >
                        <mat-icon class="icon-size-6 text-amber-600 dark:text-amber-400">workspaces</mat-icon>
                        <span class="mt-3 block text-sm font-semibold text-stone-900 dark:text-white">{{
                            'smartFleet.rules.scope_group' | transloco
                        }}</span>
                        <span class="mt-1 block text-xs text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.pickGroupHint' | transloco
                        }}</span>
                    </button>
                    <button
                        type="button"
                        (click)="choosePick('fleet')"
                        class="fleet-card-interactive rounded-2xl border border-stone-200 bg-white p-4 text-left hover:border-amber-400/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 dark:border-gray-700 dark:bg-gray-900 dark:hover:border-amber-500/60"
                    >
                        <mat-icon class="icon-size-6 text-amber-600 dark:text-amber-400">local_shipping</mat-icon>
                        <span class="mt-3 block text-sm font-semibold text-stone-900 dark:text-white">{{
                            'smartFleet.rules.scope_fleet' | transloco
                        }}</span>
                        <span class="mt-1 block text-xs text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.pickFleetHint' | transloco: { count: assets().length }
                        }}</span>
                    </button>
                    <button
                        type="button"
                        (click)="choosePick('library')"
                        class="fleet-card-interactive rounded-2xl border border-stone-200 bg-white p-4 text-left hover:border-amber-400/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 dark:border-gray-700 dark:bg-gray-900 dark:hover:border-amber-500/60"
                    >
                        <mat-icon class="icon-size-6 text-amber-600 dark:text-amber-400">bookmark_add</mat-icon>
                        <span class="mt-3 block text-sm font-semibold text-stone-900 dark:text-white">{{
                            'smartFleet.rules.pickLibraryCard' | transloco
                        }}</span>
                        <span class="mt-1 block text-xs text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.pickLibraryCardHint' | transloco
                        }}</span>
                    </button>
                </div>

                <div
                    *ngIf="pickKind() === 'group'"
                    class="mt-4 rounded-2xl border border-stone-200 bg-stone-50/50 p-4 dark:border-gray-700 dark:bg-gray-950/40"
                >
                    <p *ngIf="!groups().length" class="text-sm text-stone-500 dark:text-stone-400">
                        <a
                            routerLink="/smart-fleet/assets"
                            class="font-medium text-amber-700 hover:underline dark:text-amber-400"
                        >{{ 'smartFleet.rules.pickGroupEmpty' | transloco }}</a>
                    </p>
                    <ul class="flex max-h-64 flex-col gap-1 overflow-auto">
                        <li *ngFor="let group of groups()">
                            <button
                                type="button"
                                class="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-amber-600 dark:hover:bg-gray-800"
                                (click)="openTarget({ group: group })"
                            >
                                <span class="flex min-w-0 items-center gap-2">
                                    <fleet-vehicle-icon
                                        [icon]="groupIcon(group)"
                                        class="h-5 w-8 shrink-0"
                                        [style.color]="groupColor(group)"
                                    ></fleet-vehicle-icon>
                                    <span
                                        class="h-3 w-3 shrink-0 rounded-full"
                                        [style.background]="groupColor(group)"
                                    ></span>
                                    <span class="truncate font-medium text-stone-900 dark:text-white">{{ group }}</span>
                                </span>
                                <span class="shrink-0 text-xs text-stone-500 dark:text-stone-400">{{ groupSize(group) }}</span>
                            </button>
                        </li>
                    </ul>
                </div>

                <div
                    *ngIf="pickKind() === 'asset'"
                    class="mt-4 rounded-2xl border border-stone-200 bg-stone-50/50 p-4 dark:border-gray-700 dark:bg-gray-950/40"
                >
                    <p *ngIf="!assets().length" class="text-sm text-stone-500 dark:text-stone-400">
                        <a
                            routerLink="/smart-fleet/assets"
                            [queryParams]="{ add: 1 }"
                            class="font-medium text-amber-700 hover:underline dark:text-amber-400"
                            >{{ 'smartFleet.rules.pickAssetEmpty' | transloco }}</a
                        >
                    </p>
                    <ul class="flex max-h-64 flex-col gap-1 overflow-auto">
                        <li *ngFor="let asset of assets()">
                            <button
                                type="button"
                                class="flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-amber-600 dark:hover:bg-gray-800"
                                (click)="openTarget({ asset: asset._id! })"
                            >
                                <span class="flex min-w-0 items-center gap-2.5">
                                    <mat-icon
                                        class="icon-size-5 shrink-0"
                                        [ngClass]="
                                            asset.type === 'driver'
                                                ? 'text-amber-600 dark:text-amber-400'
                                                : 'text-stone-500 dark:text-stone-400'
                                        "
                                    >
                                        {{ asset.type === 'driver' ? 'badge' : 'directions_car' }}
                                    </mat-icon>
                                    <span class="min-w-0">
                                        <span
                                            class="block truncate font-medium text-stone-900 dark:text-white"
                                            [class.font-mono]="asset.type !== 'driver'"
                                        >
                                            {{ assetPrimaryLabel(asset) }}
                                        </span>
                                        <span
                                            *ngIf="assetSecondaryLabel(asset)"
                                            class="block truncate font-mono text-xs text-stone-500 dark:text-stone-400"
                                        >
                                            {{ assetSecondaryLabel(asset) }}
                                        </span>
                                    </span>
                                </span>
                                <span class="flex shrink-0 items-center gap-1.5">
                                    <span
                                        class="rounded-lg px-2 py-0.5 text-[11px] font-medium"
                                        [ngClass]="
                                            asset.type === 'driver'
                                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300'
                                                : 'bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-300'
                                        "
                                    >
                                        {{ assetTypeLabelKey(asset.type === 'driver' ? 'driver' : 'vehicle') | transloco }}
                                    </span>
                                    <span
                                        class="max-w-[140px] truncate text-xs text-stone-500 dark:text-stone-400"
                                        *ngIf="asset.group"
                                        >{{ asset.group }}</span
                                    >
                                </span>
                            </button>
                        </li>
                    </ul>
                </div>

                <div *ngIf="unassignedRules().length" class="mt-6 border-t border-stone-200 pt-4 dark:border-gray-800">
                    <h3 class="text-sm font-semibold text-stone-900 dark:text-white">
                        {{ 'smartFleet.rules.boardLibraryTitle' | transloco }}
                    </h3>
                    <ul class="mt-3 flex flex-col gap-2">
                        <li
                            *ngFor="let rule of unassignedRules()"
                            class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-200 px-3 py-2 dark:border-gray-700"
                        >
                            <div class="flex flex-wrap items-center gap-2">
                                <span class="text-sm font-medium text-stone-900 dark:text-white">{{
                                    'smartFleet.checkType.' + rule.checkType | transloco
                                }}</span>
                                <span
                                    class="inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-medium"
                                    [ngClass]="
                                        checkAssetTypeForType(rule.checkType) === 'driver'
                                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300'
                                            : 'bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-300'
                                    "
                                >
                                    {{ assetTypeLabelKey(checkAssetTypeForType(rule.checkType)) | transloco }}
                                </span>
                            </div>
                            <select
                                class="rounded-xl border border-stone-200 bg-white px-2.5 py-1.5 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                                [disabled]="assigningRuleId() === rule._id"
                                (change)="assignRule(rule, $any($event.target).value, $event)"
                            >
                                <option value="">{{ 'smartFleet.rules.assignNone' | transloco }}</option>
                                <option *ngFor="let vehicle of vehiclesForRule(rule)" [value]="vehicle._id">
                                    {{ assetOptionLabel(vehicle) }}
                                </option>
                            </select>
                            <span class="w-full text-xs text-stone-500 dark:text-stone-400" *ngIf="!vehiclesForRule(rule).length">{{
                                'smartFleet.rules.assignEmpty' | transloco
                            }}</span>
                        </li>
                    </ul>
                </div>
            </section>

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

            <!-- Rule create / edit modal dialog -->
            <dialog
                #ruleFormDialog
                class="fleet-modal-dialog"
                aria-labelledby="fleet-rule-form-title"
                (close)="onRuleDialogNativeClose()"
                (pointerdown)="onRuleDialogPointerDown($event)"
                (pointerup)="onRuleDialogPointerUp($event)"
            >
                <div
                    *ngIf="showForm()"
                    class="flex max-h-[90dvh] min-h-0 flex-col overflow-hidden"
                >
                    <div class="fleet-modal-dialog__header">
                        <div class="flex min-w-0 flex-1 items-start gap-3">
                            <span
                                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300"
                            >
                                <mat-icon class="icon-size-5">tune</mat-icon>
                            </span>
                            <div class="min-w-0">
                                <h2 id="fleet-rule-form-title" class="text-base font-semibold text-stone-900 dark:text-white">
                                    {{ formTitleKey() | transloco }}
                                </h2>
                                <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                                    {{ 'smartFleet.rules.subtitle' | transloco }}
                                </p>
                            </div>
                        </div>
                        <button
                            type="button"
                            (click)="closeRuleForm()"
                            [attr.aria-label]="'smartFleet.cancel' | transloco"
                            class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-stone-200/80 bg-stone-100/70 text-stone-500 transition-colors hover:bg-stone-200/80 hover:text-stone-900 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-100"
                        >
                            <mat-icon class="icon-size-5">close</mat-icon>
                        </button>
                    </div>

                    <div class="fleet-modal-dialog__body">

                <!-- Scope -->
                <div>
                    <h3 class="text-sm font-semibold text-stone-900 dark:text-white">
                        {{ 'smartFleet.rules.stepWho' | transloco }}
                    </h3>
                    <span class="mt-3 block text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                        'smartFleet.rules.scope' | transloco
                    }}</span>
                    <div class="mt-2 flex flex-wrap gap-1.5">
                        <button
                            *ngFor="let scope of scopes"
                            type="button"
                            (click)="setScope(scope)"
                            class="rounded-xl px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                            [ngClass]="
                                draft().scope === scope
                                    ? 'bg-amber-600 text-white dark:bg-amber-500 dark:text-gray-950'
                                    : 'border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 dark:border-gray-700 dark:bg-gray-950 dark:text-stone-300 dark:hover:bg-gray-800'
                            "
                        >
                            {{ 'smartFleet.rules.scope_' + scope | transloco }}
                        </button>
                    </div>
                </div>

                <div class="mt-4 grid gap-4 md:grid-cols-2">
                    <label class="flex flex-col gap-1" *ngIf="draft().scope === 'asset'">
                        <span class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.asset' | transloco
                        }}</span>
                        <select
                            [ngModel]="draft().asset"
                            (ngModelChange)="setField('asset', $event)"
                            name="asset"
                            class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white"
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
                        <span class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.group' | transloco
                        }}</span>
                        <select
                            [ngModel]="draft().group"
                            (ngModelChange)="setField('group', $event)"
                            name="group"
                            class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white"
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
                <div class="mt-6 border-t border-stone-200/90 pt-5 dark:border-gray-800">
                    <h3 class="text-sm font-semibold text-stone-900 dark:text-white">
                        {{ 'smartFleet.rules.stepWhat' | transloco }}
                    </h3>
                    <span class="mt-3 block text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                        'smartFleet.rules.checkType' | transloco
                    }}</span>
                    <div class="mt-2 grid gap-2 md:grid-cols-3">
                        <button
                            *ngFor="let check of availableChecks()"
                            type="button"
                            (click)="selectCheck(check.checkType)"
                            [disabled]="!isCheckCompatibleWithSelectedAsset(check)"
                            class="flex flex-col items-start gap-1.5 rounded-xl border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:cursor-not-allowed disabled:opacity-50"
                            [ngClass]="
                                draft().checkType === check.checkType
                                    ? 'border-amber-500 bg-amber-50/70 dark:border-amber-400 dark:bg-amber-950/30'
                                    : 'border-stone-200 bg-white hover:border-amber-400/70 dark:border-gray-700 dark:bg-gray-950 dark:hover:border-amber-500/60'
                            "
                        >
                            <div class="flex w-full items-center justify-between gap-2">
                                <span class="text-sm font-semibold text-stone-900 dark:text-white">{{
                                    'smartFleet.checkType.' + check.checkType | transloco
                                }}</span>
                                <span
                                    class="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-medium"
                                    [ngClass]="
                                        checkAssetType(check) === 'driver'
                                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300'
                                            : 'bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-300'
                                    "
                                >
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">
                                        {{ checkAssetType(check) === 'driver' ? 'badge' : 'directions_car' }}
                                    </mat-icon>
                                    {{ assetTypeLabelKey(checkAssetType(check)) | transloco }}
                                </span>
                            </div>
                            <span class="text-xs text-stone-500 dark:text-stone-400">{{
                                'smartFleet.rules.kind_' + check.kind | transloco
                            }}</span>
                        </button>
                    </div>

                    <div
                        *ngIf="selectedCheck() as check"
                        class="mt-3 rounded-xl border border-amber-200/80 bg-amber-50/50 p-4 dark:border-amber-900/50 dark:bg-amber-950/20"
                    >
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <p class="text-xs font-medium uppercase tracking-wide text-amber-700 dark:text-amber-300">
                                {{ 'smartFleet.rules.apiRequestTitle' | transloco }}
                            </p>
                            <span
                                class="inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-medium"
                                [ngClass]="
                                    checkAssetType(check) === 'driver'
                                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'
                                        : 'bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-300'
                                "
                            >
                                {{ assetTypeLabelKey(checkAssetType(check)) | transloco }}
                            </span>
                        </div>

                        <div class="mt-3 space-y-3" *ngIf="check.endpoints?.byPlate || check.endpoints?.byVin; else singleEndpoint">
                            <div
                                *ngIf="check.endpoints?.byPlate as platePath"
                                class="rounded-lg p-2"
                                [ngClass]="
                                    selectedAssetResolvedPath() === 'plate'
                                        ? 'bg-white/80 ring-1 ring-amber-500 dark:bg-gray-950/60'
                                        : ''
                                "
                            >
                                <p class="text-xs font-semibold text-stone-700 dark:text-stone-200">
                                    {{ 'smartFleet.rules.apiPathPlate' | transloco }}
                                    <span
                                        *ngIf="selectedAssetResolvedPath() === 'plate'"
                                        class="ml-1 font-medium text-amber-700 dark:text-amber-300"
                                        >\xB7 {{ 'smartFleet.rules.apiPathActive' | transloco }}</span
                                    >
                                </p>
                                <p class="mt-1 font-mono text-sm font-semibold text-stone-900 dark:text-white">
                                    {{ endpointPathLabel(platePath) }}
                                </p>
                                <p class="mt-1 text-xs text-stone-600 dark:text-stone-300">
                                    {{ 'smartFleet.rules.apiRequestParams' | transloco }}:
                                    <span class="font-mono">{{ platePath.requires.join(', ') }}</span>
                                </p>
                            </div>
                            <div
                                *ngIf="check.endpoints?.byVin as vinPath"
                                class="rounded-lg p-2"
                                [ngClass]="
                                    selectedAssetResolvedPath() === 'vin'
                                        ? 'bg-white/80 ring-1 ring-amber-500 dark:bg-gray-950/60'
                                        : ''
                                "
                            >
                                <p class="text-xs font-semibold text-stone-700 dark:text-stone-200">
                                    {{ 'smartFleet.rules.apiPathVin' | transloco }}
                                    <span
                                        *ngIf="selectedAssetResolvedPath() === 'vin'"
                                        class="ml-1 font-medium text-amber-700 dark:text-amber-300"
                                        >\xB7 {{ 'smartFleet.rules.apiPathActive' | transloco }}</span
                                    >
                                </p>
                                <p class="mt-1 font-mono text-sm font-semibold text-stone-900 dark:text-white">
                                    {{ endpointPathLabel(vinPath) }}
                                </p>
                                <p class="mt-1 text-xs text-stone-600 dark:text-stone-300">
                                    {{ 'smartFleet.rules.apiRequestParams' | transloco }}:
                                    <span class="font-mono">{{ vinPath.requires.join(', ') }}</span>
                                </p>
                            </div>
                        </div>

                        <ng-template #singleEndpoint>
                            <p class="mt-2 font-mono text-sm font-semibold text-stone-900 dark:text-white">
                                {{ apiRequestLabel(check) }}
                            </p>
                            <p
                                class="mt-1 text-xs text-stone-600 dark:text-stone-300"
                                *ngIf="check.featureName || check.featureCode"
                            >
                                {{ check.featureName || check.featureCode }}
                                <span class="text-stone-400" *ngIf="check.featureName">
                                    \xB7 {{ check.featureCode }}</span
                                >
                            </p>
                            <p
                                class="mt-2 text-xs text-stone-600 dark:text-stone-300"
                                *ngIf="check.requires?.length"
                            >
                                {{ 'smartFleet.rules.apiRequestParams' | transloco }}:
                                <span class="font-mono">{{ check.requires.join(', ') }}</span>
                                {{ 'smartFleet.rules.apiRequestParamsFromAsset' | transloco }}
                            </p>
                        </ng-template>

                        <p
                            class="mt-2 text-xs text-amber-800 dark:text-amber-200"
                            *ngIf="check.sharedWith?.length"
                        >
                            {{
                                'smartFleet.rules.apiRequestShared'
                                    | transloco: { checks: sharedCheckLabels(check.sharedWith) }
                            }}
                        </p>
                    </div>

                    <!-- Check-specific alert condition -->
                    <div
                        *ngIf="selectedCheck()?.condition as condition"
                        class="mt-3 rounded-xl border border-stone-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-950/40"
                    >
                        <p class="text-xs font-medium uppercase tracking-wide text-stone-500 dark:text-stone-400">
                            {{ 'smartFleet.rules.conditionTitle' | transloco }}
                        </p>
                        <p class="mt-2 text-sm text-stone-800 dark:text-stone-200">
                            {{ condition.summaryKey | transloco }}
                        </p>
                        <p
                            class="mt-2 text-xs text-stone-600 dark:text-stone-300"
                            *ngIf="condition.watchLabelKey"
                        >
                            <span class="font-semibold">{{ 'smartFleet.rules.conditionWatches' | transloco }}:</span>
                            {{ condition.watchLabelKey | transloco }}
                            <span class="font-mono text-stone-400" *ngIf="condition.watchPath">
                                ({{ condition.watchPath }})</span
                            >
                        </p>
                        <p
                            class="mt-1 text-xs text-stone-600 dark:text-stone-300"
                            *ngIf="condition.okStatuses?.length"
                        >
                            <span class="font-semibold">{{ 'smartFleet.rules.conditionOkStatus' | transloco }}:</span>
                            {{ condition.okStatuses.join(', ') }}
                        </p>
                    </div>
                </div>

                <div class="mt-6 border-t border-stone-200/90 pt-5 dark:border-gray-800">
                    <h3 class="text-sm font-semibold text-stone-900 dark:text-white">
                        {{ 'smartFleet.rules.stepWhen' | transloco }}
                    </h3>
                </div>

                <div class="mt-4 grid gap-4 md:grid-cols-2">
                    <div>
                        <span class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.frequency' | transloco
                        }}</span>
                        <div class="mt-2 flex flex-wrap gap-1.5">
                            <button
                                *ngFor="let frequency of frequencies"
                                type="button"
                                (click)="setFrequency(frequency)"
                                class="rounded-xl px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                                [ngClass]="
                                    draft().frequency === frequency
                                        ? 'bg-amber-600 text-white dark:bg-amber-500 dark:text-gray-950'
                                        : 'border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 dark:border-gray-700 dark:bg-gray-950 dark:text-stone-300 dark:hover:bg-gray-800'
                                "
                            >
                                {{ 'smartFleet.frequency.' + frequency | transloco }}
                            </button>
                        </div>

                        <label
                            class="mt-3 flex flex-col gap-1"
                            *ngIf="draft().frequency === 'custom'"
                        >
                            <span class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                                'smartFleet.rules.intervalDaysLabel' | transloco
                            }}</span>
                            <input
                                type="number"
                                min="1"
                                max="90"
                                [ngModel]="draft().intervalDays"
                                (ngModelChange)="setField('intervalDays', $event)"
                                name="intervalDays"
                                class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                            />
                            <span class="text-xs text-stone-500 dark:text-stone-400">{{
                                'smartFleet.rules.intervalDaysHint' | transloco
                            }}</span>
                        </label>
                    </div>

                    <label class="flex flex-col gap-1" *ngIf="needsThreshold()">
                        <span class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                            thresholdLabelKey() | transloco
                        }}</span>
                        <input
                            type="number"
                            min="0"
                            max="365"
                            [ngModel]="draft().thresholdDays"
                            (ngModelChange)="setField('thresholdDays', $event)"
                            name="thresholdDays"
                            class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                        />
                        <span class="text-xs text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.thresholdHintSpecific' | transloco
                        }}</span>
                    </label>
                </div>

                <!-- Live next-10 preview for the selected cadence -->
                <div class="mt-4" *ngIf="draft().checkType">
                    <h3 class="text-sm font-semibold text-stone-900 dark:text-white">
                        {{ 'smartFleet.rules.draftNextRuns' | transloco }}
                    </h3>
                    <ol class="mt-2 grid gap-1 sm:grid-cols-2 lg:grid-cols-2">
                        <li
                            *ngFor="let run of draftNextRuns()"
                            class="rounded-lg bg-stone-50 px-3 py-2 text-xs text-stone-700 dark:bg-gray-950/50 dark:text-stone-300"
                        >
                            <span class="font-semibold text-stone-500 dark:text-stone-400">{{ run.index }}.</span>
                            {{ run.at | date: 'medium' }}
                        </li>
                    </ol>
                </div>

                <!-- Channels -->
                <div class="mt-4">
                    <span class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                        'smartFleet.rules.channels' | transloco
                    }}</span>
                    <div class="mt-2 flex flex-wrap gap-2">
                        <button
                            *ngFor="let channel of channelOptions"
                            type="button"
                            (click)="toggleChannel(channel)"
                            class="inline-flex items-center gap-2.5 rounded-xl border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                            [ngClass]="
                                isChannelSelected(channel)
                                    ? 'border-amber-600 bg-amber-600 text-white dark:border-amber-500 dark:bg-amber-500 dark:text-gray-950'
                                    : 'border-stone-200 bg-white text-stone-800 hover:border-stone-300 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-100'
                            "
                        >
                            <span
                                class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                                [ngClass]="channelTone(channel, isChannelSelected(channel))"
                            >
                                <fleet-channel-icon [channel]="channel" />
                            </span>
                            {{ 'smartFleet.channel.' + channel | transloco }}
                        </button>
                    </div>
                </div>

                <div class="mt-4 grid gap-4 md:grid-cols-2">
                    <label class="flex flex-col gap-1" *ngIf="isChannelSelected('email')">
                        <span class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.emailRecipients' | transloco
                        }}</span>
                        <input
                            type="text"
                            [ngModel]="draft().emailRecipients"
                            (ngModelChange)="setField('emailRecipients', $event)"
                            name="emailRecipients"
                            placeholder="ops@company.com, fleet@company.com"
                            class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                        />
                        <span class="text-xs text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.emailHint' | transloco
                        }}</span>
                    </label>

                    <label class="flex flex-col gap-1" *ngIf="isChannelSelected('sms')">
                        <span class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.smsRecipients' | transloco
                        }}</span>
                        <input
                            type="text"
                            [ngModel]="draft().smsRecipients"
                            (ngModelChange)="setField('smsRecipients', $event)"
                            name="smsRecipients"
                            placeholder="+573001112233"
                            class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                        />
                        <span class="text-xs text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.smsHint' | transloco
                        }}</span>
                    </label>

                    <label class="flex flex-col gap-1" *ngIf="isChannelSelected('whatsapp')">
                        <span class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.whatsappRecipients' | transloco
                        }}</span>
                        <input
                            type="text"
                            [ngModel]="draft().whatsappRecipients"
                            (ngModelChange)="setField('whatsappRecipients', $event)"
                            name="whatsappRecipients"
                            placeholder="+573001112233"
                            class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                        />
                        <span class="text-xs text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.whatsappHint' | transloco
                        }}</span>
                    </label>

                    <label class="flex flex-col gap-1" *ngIf="isChannelSelected('webhook')">
                        <span class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.webhookUrl' | transloco
                        }}</span>
                        <input
                            type="url"
                            [ngModel]="draft().webhookUrl"
                            (ngModelChange)="setField('webhookUrl', $event)"
                            name="webhookUrl"
                            placeholder="https://example.com/hooks/fleet"
                            class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                        />
                        <span class="text-xs text-stone-500 dark:text-stone-400">
                            {{ 'smartFleet.rules.webhookHint' | transloco }}
                            <a
                                [href]="webhookDocsUrl"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="font-semibold text-amber-700 underline underline-offset-2 dark:text-amber-400"
                                >{{ 'smartFleet.rules.webhookDocs' | transloco }}</a
                            >
                        </span>
                    </label>
                </div>

                <!-- Live cost estimate -->
                <div
                    class="mt-5 rounded-xl border border-stone-200/90 bg-stone-50 p-4 dark:border-gray-800 dark:bg-gray-950/50"
                    *ngIf="draft().checkType"
                >
                    <div class="flex flex-wrap items-center gap-2">
                        <mat-icon class="icon-size-5 text-amber-600 dark:text-amber-400">calculate</mat-icon>
                        <span class="text-sm font-semibold text-stone-900 dark:text-white">{{
                            'smartFleet.rules.estimateTitle' | transloco
                        }}</span>
                        <mat-spinner *ngIf="isEstimating()" diameter="16"></mat-spinner>
                    </div>

                    <ng-container *ngIf="estimate() as data">
                        <p class="mt-2 text-sm text-stone-700 dark:text-stone-300">
                            {{
                                'smartFleet.rules.estimateSummary'
                                    | transloco
                                        : {
                                              assets: data.scope.assetCount,
                                              credits: (data.rule.totalCredits | number: '1.0-2')
                                          }
                            }}
                        </p>
                        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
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
                        <div class="mt-3 flex flex-col gap-1" *ngIf="data.rule.breakdown.length">
                            <div
                                *ngFor="let entry of data.rule.breakdown"
                                class="flex items-center justify-between text-xs text-stone-600 dark:text-stone-300"
                            >
                                <span class="font-mono">{{
                                    endpointLabelForFeature(entry.featureCode)
                                }}</span>
                                <span class="tabular-nums"
                                    >{{ entry.checksPerMonth | number: '1.0-2' }} \xD7
                                    {{ entry.pricePerCheck | number: '1.0-4' }} =
                                    {{ entry.creditsPerAsset | number: '1.0-2' }}</span
                                >
                            </div>
                        </div>
                    </ng-container>
                </div>
                    </div>

                    <div class="fleet-modal-dialog__footer fleet-form-actions">
                        <button
                            mat-stroked-button
                            type="button"
                            (click)="closeRuleForm()"
                            class="rounded-xl"
                        >
                            {{ 'smartFleet.cancel' | transloco }}
                        </button>
                        <button
                            mat-flat-button
                            type="button"
                            [disabled]="!canSave() || isSaving()"
                            (click)="save()"
                            class="rounded-xl !bg-amber-600 !px-6 !py-2 !text-white hover:!bg-amber-700 disabled:!opacity-50 dark:!bg-amber-500 dark:!text-gray-950 dark:hover:!bg-amber-400"
                        >
                            <mat-spinner *ngIf="isSaving()" diameter="18" class="mr-2"></mat-spinner>
                            {{ 'smartFleet.rules.save' | transloco }}
                        </button>
                    </div>
                </div>
            </dialog>

            <!-- Rule detail + schedule -->
            <div
                *ngIf="detailRule() as rule"
                class="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"
            >
                <div class="flex flex-wrap items-start justify-between gap-3">
                    <div class="min-w-0">
                        <div class="flex flex-wrap items-center gap-2">
                            <h2 class="text-base font-semibold text-stone-900 dark:text-white">
                                {{ 'smartFleet.rules.details' | transloco }}
                            </h2>
                            <span
                                class="inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-medium"
                                [ngClass]="
                                    checkAssetTypeForType(rule.checkType) === 'driver'
                                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300'
                                        : 'bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-300'
                                "
                            >
                                {{ assetTypeLabelKey(checkAssetTypeForType(rule.checkType)) | transloco }}
                            </span>
                        </div>
                        <p class="mt-1 text-sm text-stone-500 dark:text-stone-400">
                            {{ 'smartFleet.checkType.' + rule.checkType | transloco }}
                            \xB7 {{ scopeLabel(rule) }}
                            \xB7 {{ frequencyLabel(rule) }}
                        </p>
                    </div>
                    <div class="fleet-actions flex shrink-0 items-center gap-2">
                        <button
                            mat-stroked-button
                            type="button"
                            (click)="editFromDetail()"
                            class="rounded-xl !border-stone-300 !text-stone-800 dark:!border-gray-700 dark:!text-stone-100"
                        >
                            <mat-icon class="mr-1 icon-size-4">edit</mat-icon>
                            {{ 'smartFleet.rules.edit' | transloco }}
                        </button>
                        <button
                            mat-icon-button
                            type="button"
                            (click)="closeDetail()"
                            [matTooltip]="'smartFleet.cancel' | transloco"
                            class="!text-stone-600 dark:!text-stone-300"
                        >
                            <mat-icon>close</mat-icon>
                        </button>
                    </div>
                </div>

                <div class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                        <span class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.scope' | transloco
                        }}</span>
                        <p class="mt-1 text-sm text-stone-900 dark:text-white">{{ scopeLabel(rule) }}</p>
                    </div>
                    <div>
                        <span class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.frequency' | transloco
                        }}</span>
                        <p class="mt-1 text-sm text-stone-900 dark:text-white">
                            {{ frequencyLabel(rule) }}
                        </p>
                    </div>
                    <div>
                        <span class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.channels' | transloco
                        }}</span>
                        <p class="mt-1 flex flex-wrap gap-1">
                            <span
                                *ngFor="let channel of rule.channels || []"
                                class="rounded-lg bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-700 dark:bg-gray-800 dark:text-stone-300"
                                >{{ 'smartFleet.channel.' + channel | transloco }}</span
                            >
                        </p>
                    </div>
                    <div>
                        <span class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                            'smartFleet.rules.lastTriggered' | transloco
                        }}</span>
                        <p class="mt-1 text-sm text-stone-900 dark:text-white">
                            {{ rule.lastTriggeredAt ? (rule.lastTriggeredAt | date: 'medium') : '-' }}
                        </p>
                    </div>
                </div>

                <p
                    class="mt-3 text-xs text-stone-500 dark:text-stone-400"
                    *ngIf="schedule() as data"
                >
                    {{ 'smartFleet.rules.affectsCount' | transloco: { count: data.assetCount } }}
                    \xB7
                    {{ 'smartFleet.rules.intervalNote' | transloco: { interval: intervalLabel(data.intervalMs) } }}
                </p>

                <div class="mt-5 grid gap-6 lg:grid-cols-2">
                    <div>
                        <h3 class="text-sm font-semibold text-stone-900 dark:text-white">
                            {{ 'smartFleet.rules.nextRuns' | transloco }}
                        </h3>
                        <div class="mt-3 flex flex-col gap-2 py-2" *ngIf="isLoadingSchedule()">
                            <div class="fleet-skeleton h-8 w-full"></div>
                            <div class="fleet-skeleton h-8 w-full"></div>
                            <div class="fleet-skeleton h-8 w-3/4"></div>
                        </div>
                        <ol
                            class="mt-3 divide-y divide-stone-200/90 dark:divide-gray-800"
                            *ngIf="!isLoadingSchedule() && schedule()?.nextRuns?.length"
                        >
                            <li
                                *ngFor="let run of schedule()!.nextRuns"
                                class="flex items-center gap-3 py-2 text-sm"
                            >
                                <span
                                    class="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-stone-100 text-xs font-semibold text-stone-600 dark:bg-gray-800 dark:text-stone-300"
                                    >{{ run.index }}</span
                                >
                                <span class="text-stone-900 dark:text-white">{{
                                    run.at | date: 'medium'
                                }}</span>
                            </li>
                        </ol>
                        <p
                            class="mt-3 text-sm text-stone-500 dark:text-stone-400"
                            *ngIf="!isLoadingSchedule() && !schedule()?.nextRuns?.length"
                        >
                            {{ 'smartFleet.rules.noUpcoming' | transloco }}
                        </p>
                    </div>

                    <div>
                        <h3 class="text-sm font-semibold text-stone-900 dark:text-white">
                            {{ 'smartFleet.rules.upcomingVehicles' | transloco }}
                        </h3>
                        <div class="mt-3 flex flex-col gap-2 py-2" *ngIf="isLoadingSchedule()">
                            <div class="fleet-skeleton h-8 w-full"></div>
                            <div class="fleet-skeleton h-8 w-full"></div>
                            <div class="fleet-skeleton h-8 w-3/4"></div>
                        </div>
                        <ul
                            class="mt-3 divide-y divide-stone-200/90 dark:divide-gray-800"
                            *ngIf="!isLoadingSchedule() && schedule()?.upcomingAssets?.length"
                        >
                            <li
                                *ngFor="let asset of schedule()!.upcomingAssets"
                                class="flex flex-wrap items-center justify-between gap-2 py-2 text-sm"
                            >
                                <a
                                    class="font-semibold text-amber-700 underline-offset-4 hover:underline dark:text-amber-400"
                                    [routerLink]="['/smart-fleet/assets', asset.assetId]"
                                >
                                    {{ upcomingAssetLabel(asset) }}
                                    <span
                                        class="ml-1 font-normal text-stone-500 dark:text-stone-400"
                                        *ngIf="asset.nickname && asset.plate"
                                        >{{ asset.nickname }}</span
                                    >
                                </a>
                                <span class="text-xs text-stone-500 dark:text-stone-400">{{
                                    asset.nextCheckAt
                                        ? (asset.nextCheckAt | date: 'short')
                                        : ('smartFleet.rules.dueSoon' | transloco)
                                }}</span>
                            </li>
                        </ul>
                        <p
                            class="mt-3 text-sm text-stone-500 dark:text-stone-400"
                            *ngIf="!isLoadingSchedule() && !schedule()?.upcomingAssets?.length"
                        >
                            {{ 'smartFleet.rules.noUpcoming' | transloco }}
                        </p>
                    </div>
                </div>
            </div>

            <!-- Rules list -->
            <div
                class="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900"
            >
                <div class="flex flex-col gap-3 p-5" *ngIf="isLoading() && !rules().length">
                    <div class="fleet-skeleton h-10 w-full"></div>
                    <div class="fleet-skeleton h-12 w-full"></div>
                    <div class="fleet-skeleton h-12 w-full"></div>
                    <div class="fleet-skeleton h-12 w-full"></div>
                </div>

                <p
                    class="px-5 py-12 text-center text-sm text-stone-500 dark:text-stone-400"
                    *ngIf="!isLoading() && !rules().length"
                >
                    {{ 'smartFleet.rules.empty' | transloco }}
                </p>

                <div class="fleet-table-wrap fleet-table-wrap--bleed fleet-table-wrap--wide" *ngIf="rules().length">
                    <table class="w-full">
                        <thead class="bg-stone-50 dark:bg-gray-950/50">
                            <tr class="text-left text-xs font-medium uppercase text-stone-500 dark:text-stone-400">
                                <th class="px-5 py-3">{{ 'smartFleet.rules.check' | transloco }}</th>
                                <th class="px-5 py-3">{{ 'smartFleet.rules.scope' | transloco }}</th>
                                <th class="px-5 py-3">{{ 'smartFleet.rules.frequency' | transloco }}</th>
                                <th class="px-5 py-3">{{ 'smartFleet.rules.channels' | transloco }}</th>
                                <th class="px-5 py-3">
                                    {{ 'smartFleet.rules.lastTriggered' | transloco }}
                                </th>
                                <th class="px-5 py-3"></th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-stone-200/90 dark:divide-gray-800">
                            <tr
                                *ngFor="let rule of rules()"
                                class="cursor-pointer text-sm transition-colors hover:bg-stone-50 dark:hover:bg-gray-800/50"
                                [ngClass]="{
                                    'bg-amber-50/70 dark:bg-amber-950/25': detailRule()?._id === rule._id,
                                    'opacity-50': !rule.isActive
                                }"
                                (click)="openDetail(rule)"
                            >
                                <td class="px-5 py-3">
                                    <div class="flex flex-wrap items-center gap-2">
                                        <span class="font-semibold text-stone-900 dark:text-white">{{
                                            'smartFleet.checkType.' + rule.checkType | transloco
                                        }}</span>
                                        <span
                                            class="inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-medium"
                                            [ngClass]="
                                                checkAssetTypeForType(rule.checkType) === 'driver'
                                                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300'
                                                    : 'bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-300'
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
                                            class="text-xs text-stone-500 dark:text-stone-400"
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
                                        class="font-medium text-amber-700 hover:underline dark:text-amber-400"
                                        [routerLink]="['/smart-fleet/watch-rules']"
                                        [queryParams]="targetQuery(rule)"
                                        (click)="$event.stopPropagation()"
                                        >{{ scopeLabel(rule) }}</a
                                    >
                                </td>
                                <td class="px-5 py-3 text-stone-600 dark:text-stone-300">
                                    {{ frequencyLabel(rule) }}
                                </td>
                                <td class="px-5 py-3">
                                    <span
                                        *ngFor="let channel of rule.channels"
                                        class="mr-1 rounded-lg bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-700 dark:bg-gray-800 dark:text-stone-300"
                                        >{{ 'smartFleet.channel.' + channel | transloco }}</span
                                    >
                                </td>
                                <td class="px-5 py-3 text-xs text-stone-500 dark:text-stone-400">
                                    {{ rule.lastTriggeredAt ? (rule.lastTriggeredAt | date: 'short') : '-' }}
                                </td>
                                <td class="px-5 py-3">
                                    <div class="flex items-center justify-end gap-1">
                                        <button
                                            mat-icon-button
                                            type="button"
                                            (click)="openTarget(targetQuery(rule)); $event.stopPropagation()"
                                            [matTooltip]="'smartFleet.rules.edit' | transloco"
                                            class="!text-stone-600 dark:!text-stone-300"
                                        >
                                            <mat-icon class="icon-size-5">edit</mat-icon>
                                        </button>
                                        <button
                                            mat-icon-button
                                            type="button"
                                            (click)="toggleRule(rule, $event)"
                                            [matTooltip]="
                                                (rule.isActive
                                                    ? 'smartFleet.rules.pause'
                                                    : 'smartFleet.rules.resume'
                                                ) | transloco
                                            "
                                            class="!text-stone-600 dark:!text-stone-300"
                                        >
                                            <mat-icon class="icon-size-5">{{
                                                rule.isActive ? 'pause' : 'play_arrow'
                                            }}</mat-icon>
                                        </button>
                                        <button
                                            mat-icon-button
                                            type="button"
                                            (click)="deleteRule(rule, $event)"
                                            [matTooltip]="'smartFleet.rules.delete' | transloco"
                                            class="!text-red-500"
                                        >
                                            <mat-icon class="icon-size-5">delete</mat-icon>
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FleetWatchRulesComponent, { className: "FleetWatchRulesComponent", filePath: "src/app/modules/smart-fleet/watch-rules/fleet-watch-rules.component.ts", lineNumber: 164 });
})();
export {
  FLEET_WEBHOOK_DOCS_URL,
  FleetWatchRulesComponent
};
//# sourceMappingURL=chunk-YVJ3HAHA.js.map
