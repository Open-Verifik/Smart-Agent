import "./chunk-K65S2TGO.js";
import {
  MatOption,
  MatSelect,
  MatSelectModule
} from "./chunk-7F66QTAM.js";
import "./chunk-BTYSPUED.js";
import "./chunk-IA6ACO6P.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-UEDUUJ4L.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-QDSYXO72.js";
import {
  MatSnackBar
} from "./chunk-HO2MG2BD.js";
import {
  ACTION_LABELS,
  RESOURCE_MAP,
  SYSTEM_ROLE_METADATA,
  StaffPermissionService,
  StaffRbacApiService,
  getPresetsForResource
} from "./chunk-D2LQ7SSP.js";
import "./chunk-VSMCVSAC.js";
import "./chunk-M3252ONK.js";
import "./chunk-QVB4GSRH.js";
import {
  MatAnchor,
  MatButton,
  MatButtonModule
} from "./chunk-ZL5LUXBN.js";
import "./chunk-ZYJCHLOK.js";
import "./chunk-5ZLMNQ7X.js";
import "./chunk-HLKARXJJ.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  RadioControlValueAccessor
} from "./chunk-XSG62WKF.js";
import {
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
} from "./chunk-QWSFT3VT.js";
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule
} from "./chunk-3IWEH3PB.js";
import "./chunk-E7WJJ6NH.js";
import {
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵclassProp,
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
  ɵɵpureFunction2,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-QFOMXKRG.js";
import "./chunk-F5M2C4EZ.js";

// src/app/modules/access-restricted/access-restricted.component.ts
var _c0 = (a0, a1) => ({ feature: a0, action: a1 });
var _forTrack0 = ($index, $item) => $item.value;
var _forTrack1 = ($index, $item) => $item.id;
function AccessRestrictedComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (ctx_r0.resourceMeta == null ? null : ctx_r0.resourceMeta.group) || "Feature", " ");
  }
}
function AccessRestrictedComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx.name, " ");
  }
}
function AccessRestrictedComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "staffRbac.restricted.notFoundBody"), " ");
  }
}
function AccessRestrictedComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "staffRbac.restricted.ownerOnlyBody"), " ");
  }
}
function AccessRestrictedComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275pipe(2, "transloco");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 3, "staffRbac.restricted.subtitle", \u0275\u0275pureFunction2(6, _c0, \u0275\u0275pipeBind1(1, 1, ctx_r0.resourceMeta.labelKey), ctx_r0.actionLabel(ctx_r0.requiredAction()))), " ");
  }
}
function AccessRestrictedComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "staffRbac.restricted.notFoundBody"), " ");
  }
}
function AccessRestrictedComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275element(1, "mat-spinner", 22);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 1, "staffRbac.common.loading"));
  }
}
function AccessRestrictedComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "staffRbac.restricted.contactOwnerHint"), " ");
  }
}
function AccessRestrictedComponent_Conditional_26_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23)(1, "div", 24)(2, "div", 25)(3, "mat-icon", 26);
    \u0275\u0275text(4, "hourglass_top");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 27);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "p", 28);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 29)(15, "span", 30);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 31)(20, "button", 32);
    \u0275\u0275listener("click", function AccessRestrictedComponent_Conditional_26_Conditional_0_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.refreshAccess());
    });
    \u0275\u0275elementStart(21, "mat-icon", 19);
    \u0275\u0275text(22, "refresh");
    \u0275\u0275elementEnd();
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "button", 33);
    \u0275\u0275listener("click", function AccessRestrictedComponent_Conditional_26_Conditional_0_Template_button_click_25_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.cancelPendingRequest());
    });
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const pending_r3 = ctx;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 9, "staffRbac.restricted.pendingReviewTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 11, "staffRbac.durations." + pending_r3.requestedDuration), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 13, "staffRbac.restricted.pendingReviewDesc"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(17, 15, "staffRbac.requestDialog.reasonLabel"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", pending_r3.reason, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.refreshing());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(24, 17, "staffRbac.restricted.refreshAccess"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.cancelling());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(27, 19, "staffRbac.restricted.cancelRequest"), " ");
  }
}
function AccessRestrictedComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AccessRestrictedComponent_Conditional_26_Conditional_0_Template, 28, 21, "div", 23);
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_1_0 = ctx_r0.pendingRequest()) ? 0 : -1, tmp_1_0);
  }
}
function AccessRestrictedComponent_Conditional_27_Conditional_8_For_2_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const act_r6 = ctx.$implicit;
    const \u0275$index_139_r7 = ctx.$index;
    const \u0275$count_139_r8 = ctx.$count;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", ctx_r0.actionLabel(act_r6), "", \u0275$index_139_r7 === \u0275$count_139_r8 - 1 ? "" : ", ", "");
  }
}
function AccessRestrictedComponent_Conditional_27_Conditional_8_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 52)(1, "span", 53)(2, "input", 54);
    \u0275\u0275twoWayListener("ngModelChange", function AccessRestrictedComponent_Conditional_27_Conditional_8_For_2_Template_input_ngModelChange_2_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r0.selectedPresetId, $event) || (ctx_r0.selectedPresetId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 55);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 56);
    \u0275\u0275repeaterCreate(7, AccessRestrictedComponent_Conditional_27_Conditional_8_For_2_For_8_Template, 2, 2, "span", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const preset_r9 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275classMap(ctx_r0.selectedPresetId === preset_r9.id ? "border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/30" : "border-slate-200 dark:border-slate-700");
    \u0275\u0275advance(2);
    \u0275\u0275property("value", preset_r9.id);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.selectedPresetId);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 5, preset_r9.labelKey), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(preset_r9.actions);
  }
}
function AccessRestrictedComponent_Conditional_27_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37);
    \u0275\u0275repeaterCreate(1, AccessRestrictedComponent_Conditional_27_Conditional_8_For_2_Template, 9, 7, "label", 51, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.presets);
  }
}
function AccessRestrictedComponent_Conditional_27_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 58);
    \u0275\u0275listener("click", function AccessRestrictedComponent_Conditional_27_Conditional_9_For_2_Template_button_click_0_listener() {
      const act_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.toggleCustomAction(act_r11));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const act_r11 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("bg-indigo-600", ctx_r0.isCustomActionSelected(act_r11))("text-white", ctx_r0.isCustomActionSelected(act_r11))("border-indigo-600", ctx_r0.isCustomActionSelected(act_r11))("bg-white", !ctx_r0.isCustomActionSelected(act_r11))("dark:bg-slate-800", !ctx_r0.isCustomActionSelected(act_r11))("text-slate-700", !ctx_r0.isCustomActionSelected(act_r11))("dark:text-slate-200", !ctx_r0.isCustomActionSelected(act_r11))("border-slate-300", !ctx_r0.isCustomActionSelected(act_r11))("dark:border-slate-700", !ctx_r0.isCustomActionSelected(act_r11));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.actionLabel(act_r11), " ");
  }
}
function AccessRestrictedComponent_Conditional_27_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275repeaterCreate(1, AccessRestrictedComponent_Conditional_27_Conditional_9_For_2_Template, 2, 19, "button", 57, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.applicableActions);
  }
}
function AccessRestrictedComponent_Conditional_27_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 42);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r12 = ctx.$implicit;
    \u0275\u0275property("value", opt_r12.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, opt_r12.labelKey));
  }
}
function AccessRestrictedComponent_Conditional_27_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.errorMessage(), " ");
  }
}
function AccessRestrictedComponent_Conditional_27_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 49);
  }
}
function AccessRestrictedComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 34)(2, "h2", 35);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 36);
    \u0275\u0275listener("click", function AccessRestrictedComponent_Conditional_27_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.useCustomActions = !ctx_r0.useCustomActions);
    });
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, AccessRestrictedComponent_Conditional_27_Conditional_8_Template, 3, 0, "div", 37)(9, AccessRestrictedComponent_Conditional_27_Conditional_9_Template, 3, 0, "div", 38);
    \u0275\u0275elementStart(10, "div", 39)(11, "div")(12, "label", 40);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "mat-select", 41);
    \u0275\u0275twoWayListener("ngModelChange", function AccessRestrictedComponent_Conditional_27_Template_mat_select_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.duration, $event) || (ctx_r0.duration = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(16, AccessRestrictedComponent_Conditional_27_For_17_Template, 3, 4, "mat-option", 42, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 43)(19, "label", 40);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "transloco");
    \u0275\u0275elementStart(22, "span", 44);
    \u0275\u0275text(23, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "input", 45);
    \u0275\u0275pipe(25, "transloco");
    \u0275\u0275twoWayListener("ngModelChange", function AccessRestrictedComponent_Conditional_27_Template_input_ngModelChange_24_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.reason, $event) || (ctx_r0.reason = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(26, AccessRestrictedComponent_Conditional_27_Conditional_26_Template, 2, 1, "div", 46);
    \u0275\u0275elementStart(27, "div", 47)(28, "button", 48);
    \u0275\u0275listener("click", function AccessRestrictedComponent_Conditional_27_Template_button_click_28_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.submitRequest());
    });
    \u0275\u0275template(29, AccessRestrictedComponent_Conditional_27_Conditional_29_Template, 1, 0, "mat-spinner", 49);
    \u0275\u0275elementStart(30, "mat-icon", 50);
    \u0275\u0275text(31, "send");
    \u0275\u0275elementEnd();
    \u0275\u0275text(32);
    \u0275\u0275pipe(33, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 12, "staffRbac.restricted.requestFormTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 14, ctx_r0.useCustomActions ? "staffRbac.requestDialog.usePreset" : "staffRbac.requestDialog.customizeActions"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r0.useCustomActions ? 8 : 9);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 16, "staffRbac.requestDialog.duration"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.duration);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.durationOptions);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 18, "staffRbac.requestDialog.reasonLabel"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.reason);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(25, 20, "staffRbac.requestDialog.reasonPlaceholder"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.errorMessage() ? 26 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.submitting());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.submitting() ? 29 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(33, 22, "staffRbac.requestDialog.submitBtn"), " ");
  }
}
function AccessRestrictedComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, ctx_r0.permService.allowAccessRequests() ? "staffRbac.restricted.requestsDisabledByRoleHint" : "staffRbac.restricted.requestsDisabledHint"), " ");
  }
}
function AccessRestrictedComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 20)(1, "mat-icon", 19);
    \u0275\u0275text(2, "verified_user");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "staffRbac.restricted.viewMyAccess"), " ");
  }
}
function AccessRestrictedComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 59);
    \u0275\u0275listener("click", function AccessRestrictedComponent_Conditional_37_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.refreshAccess());
    });
    \u0275\u0275elementStart(1, "mat-icon", 19);
    \u0275\u0275text(2, "refresh");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r0.refreshing());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "staffRbac.restricted.refreshAccess"), " ");
  }
}
var AccessRestrictedComponent = class _AccessRestrictedComponent {
  constructor() {
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._api = inject(StaffRbacApiService);
    this._snackBar = inject(MatSnackBar);
    this._transloco = inject(TranslocoService);
    this.permService = inject(StaffPermissionService);
    this.resource = signal("smartReportsTemplates");
    this.requiredAction = signal("read");
    this.fromUrl = signal("");
    this.ownerOnly = signal(false);
    this.isNotFound = signal(false);
    this.loadingPending = signal(false);
    this.pendingRequest = signal(null);
    this.submitting = signal(false);
    this.refreshing = signal(false);
    this.cancelling = signal(false);
    this.errorMessage = signal("");
    this.selectedPresetId = "operator";
    this.useCustomActions = false;
    this.customActions = /* @__PURE__ */ new Set();
    this.duration = "7d";
    this.reason = "";
    this.durationOptions = [
      { value: "24h", labelKey: "staffRbac.durations.24h" },
      { value: "7d", labelKey: "staffRbac.durations.7d" },
      { value: "30d", labelKey: "staffRbac.durations.30d" },
      { value: "permanent", labelKey: "staffRbac.durations.permanent" }
    ];
  }
  ngOnInit() {
    this._route.queryParamMap.subscribe((params) => {
      const rawRes = params.get("resource");
      const validRes = rawRes && RESOURCE_MAP[rawRes] ? rawRes : "smartReportsTemplates";
      const rawAction = params.get("action") ?? "read";
      const from = params.get("from") || "";
      const ownerOnly = params.get("ownerOnly") === "1";
      const isNotFound = params.get("reason") === "not_found";
      this.resource.set(validRes);
      this.requiredAction.set(rawAction);
      this.fromUrl.set(from);
      this.ownerOnly.set(ownerOnly);
      this.isNotFound.set(isNotFound);
      this.duration = this.permService.accessPolicy().defaultRequestDuration || "7d";
      this.customActions.clear();
      this.customActions.add(rawAction);
      const applicable = new Set(RESOURCE_MAP[validRes]?.applicableActions ?? []);
      if (rawAction !== "read" && applicable.has("read")) {
        this.customActions.add("read");
      }
      const matchingPreset = this.presets.find((p) => p.actions.includes(rawAction));
      this.selectedPresetId = matchingPreset?.id ?? this.presets[0]?.id ?? "viewer";
      if (!ownerOnly && !isNotFound && this.permService.can(validRes, rawAction) && from && !from.startsWith("/access-restricted")) {
        this._router.navigateByUrl(from);
        return;
      }
      if (this.permService.isStaff() && !ownerOnly && !isNotFound) {
        this._loadPendingRequest(validRes);
      }
    });
  }
  get resourceMeta() {
    return RESOURCE_MAP[this.resource()];
  }
  get presets() {
    return getPresetsForResource(this.resource());
  }
  get applicableActions() {
    return (this.resourceMeta?.applicableActions ?? ["read"]).filter((a) => !(this.resource() === "workspaceSettings" && a === "delete"));
  }
  get currentRoleLabel() {
    const custom = this.permService.customRole();
    if (custom?.name)
      return custom.name;
    const slug = this.permService.canonicalRole() || "viewer";
    const meta = SYSTEM_ROLE_METADATA[slug];
    return meta ? this._transloco.translate(meta.nameKey) || meta.name : slug;
  }
  actionLabel(action) {
    return this._transloco.translate(ACTION_LABELS[action].labelKey) || ACTION_LABELS[action].label;
  }
  isCustomActionSelected(action) {
    return this.customActions.has(action);
  }
  toggleCustomAction(action) {
    if (this.customActions.has(action)) {
      if (this.customActions.size > 1)
        this.customActions.delete(action);
    } else {
      this.customActions.add(action);
    }
  }
  submitRequest() {
    const trimmed = this.reason.trim();
    if (trimmed.length < 3) {
      this.errorMessage.set(this._transloco.translate("staffRbac.requestDialog.reasonRequired"));
      return;
    }
    const actions = this.useCustomActions ? Array.from(this.customActions) : (this.presets.find((p) => p.id === this.selectedPresetId) || this.presets[0])?.actions ?? ["read"];
    this.submitting.set(true);
    this.errorMessage.set("");
    this._api.createAccessRequest({
      requestType: "resource_access",
      requestedResources: [{ resource: this.resource(), actions }],
      requestedDuration: this.duration,
      reason: trimmed,
      sourcePath: this.fromUrl()
    }).subscribe({
      next: (created) => {
        this.submitting.set(false);
        this.pendingRequest.set(created);
        this.reason = "";
        this._snackBar.open(this._transloco.translate("staffRbac.requestDialog.submittedToast"), void 0, { duration: 4e3 });
      },
      error: (err) => {
        this.submitting.set(false);
        const msg = err?.error?.message || "";
        if (msg === "pending_access_request_already_exists") {
          this.errorMessage.set(this._transloco.translate("staffRbac.requestDialog.duplicatePending"));
          this._loadPendingRequest(this.resource());
        } else if (msg === "access_requests_disabled_for_role" || msg === "resource_not_requestable_for_role") {
          this.errorMessage.set(this._transloco.translate("staffRbac.requestDialog.disabledByRole"));
        } else if (msg === "access_requests_disabled") {
          this.errorMessage.set(this._transloco.translate("staffRbac.requestDialog.disabled"));
        } else {
          this.errorMessage.set(msg || this._transloco.translate("staffRbac.requestDialog.submitError"));
        }
      }
    });
  }
  refreshAccess() {
    this.refreshing.set(true);
    this.permService.refresh().subscribe(() => {
      this.refreshing.set(false);
      if (!this.ownerOnly() && this.permService.can(this.resource(), this.requiredAction())) {
        const target = this.fromUrl();
        this._snackBar.open(this._transloco.translate("staffRbac.restricted.accessGrantedToast"), void 0, { duration: 3500 });
        if (target && !target.startsWith("/access-restricted")) {
          this._router.navigateByUrl(target);
        } else {
          this._router.navigate(["/home"]);
        }
      } else {
        this._loadPendingRequest(this.resource());
        this._snackBar.open(this._transloco.translate("staffRbac.restricted.stillRestrictedToast"), void 0, { duration: 3500 });
      }
    });
  }
  cancelPendingRequest() {
    const req = this.pendingRequest();
    if (!req)
      return;
    this.cancelling.set(true);
    this._api.cancelAccessRequest(req._id).subscribe({
      next: () => {
        this.cancelling.set(false);
        this.pendingRequest.set(null);
        this._snackBar.open(this._transloco.translate("staffRbac.myAccess.requestCancelled"), void 0, { duration: 3e3 });
      },
      error: () => {
        this.cancelling.set(false);
      }
    });
  }
  _loadPendingRequest(targetResource) {
    this.loadingPending.set(true);
    this._api.listMyAccessRequests("pending").subscribe({
      next: (list) => {
        this.loadingPending.set(false);
        const match = list.find((r) => (r.requestedResources || []).some((item) => item.resource === targetResource)) ?? null;
        this.pendingRequest.set(match);
      },
      error: () => {
        this.loadingPending.set(false);
      }
    });
  }
  static {
    this.\u0275fac = function AccessRestrictedComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AccessRestrictedComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccessRestrictedComponent, selectors: [["app-access-restricted"]], decls: 38, vars: 21, consts: [[1, "min-h-full", "bg-slate-50", "dark:bg-slate-950", "flex", "items-center", "justify-center", "p-6"], [1, "w-full", "max-w-2xl", "bg-white", "dark:bg-slate-900", "border", "border-slate-200", "dark:border-slate-800", "rounded-2xl", "shadow-sm", "p-6", "sm:p-8"], [1, "flex", "flex-col", "sm:flex-row", "sm:items-center", "gap-4", "pb-6", "border-b", "border-slate-100", "dark:border-slate-800"], [1, "w-14", "h-14", "rounded-2xl", "bg-amber-50", "dark:bg-amber-950/50", "border", "border-amber-200", "dark:border-amber-800", "text-amber-600", "dark:text-amber-400", "flex", "items-center", "justify-center", "shrink-0"], [1, "text-3xl", "!w-8", "!h-8"], [1, "min-w-0", "flex-1"], [1, "flex", "flex-wrap", "items-center", "gap-2", "mb-1"], [1, "inline-flex", "items-center", "px-2.5", "py-0.5", "rounded-full", "text-xs", "font-medium", "bg-slate-100", "dark:bg-slate-800", "text-slate-700", "dark:text-slate-300"], [1, "inline-flex", "items-center", "px-2.5", "py-0.5", "rounded-full", "text-xs", "font-medium", "bg-indigo-50", "dark:bg-indigo-950/60", "text-indigo-700", "dark:text-indigo-300"], [1, "inline-flex", "items-center", "px-2.5", "py-0.5", "rounded-full", "text-xs", "font-medium", "bg-sky-50", "dark:bg-sky-950/50", "text-sky-700", "dark:text-sky-300"], [1, "text-xl", "font-bold", "text-slate-900", "dark:text-white"], [1, "text-sm", "text-slate-600", "dark:text-slate-400", "mt-1"], [1, "pt-6"], [1, "rounded-xl", "bg-slate-50", "dark:bg-slate-800/60", "border", "border-slate-200", "dark:border-slate-700", "p-4", "text-sm", "text-slate-600", "dark:text-slate-300"], [1, "flex", "items-center", "justify-center", "py-8", "gap-3", "text-sm", "text-slate-500"], [1, "space-y-4"], [1, "mt-6", "pt-5", "border-t", "border-slate-100", "dark:border-slate-800", "flex", "flex-wrap", "items-center", "justify-between", "gap-3"], [1, "flex", "flex-wrap", "items-center", "gap-2"], ["mat-stroked-button", "", "routerLink", "/home", 1, "shrink-0", "whitespace-nowrap", "!px-4"], [1, "!w-4", "!h-4", "!text-[16px]", "!mr-1.5"], ["mat-button", "", "routerLink", "/settings/my-access", 1, "shrink-0", "whitespace-nowrap", "!px-3.5"], ["mat-button", "", "type", "button", 1, "shrink-0", "whitespace-nowrap", "!px-3.5", 3, "disabled"], ["diameter", "20"], [1, "rounded-xl", "bg-amber-50/70", "dark:bg-amber-950/30", "border", "border-amber-200", "dark:border-amber-800", "p-5", "space-y-3"], [1, "flex", "items-center", "justify-between", "gap-2"], [1, "flex", "items-center", "gap-2", "text-amber-800", "dark:text-amber-300", "font-semibold", "text-sm"], [1, "!w-5", "!h-5", "text-[20px]"], [1, "px-2.5", "py-0.5", "rounded-full", "text-xs", "font-medium", "bg-amber-100", "dark:bg-amber-900", "text-amber-800", "dark:text-amber-200"], [1, "text-xs", "text-amber-900/80", "dark:text-amber-200/80"], [1, "text-xs", "text-slate-700", "dark:text-slate-300", "bg-white/80", "dark:bg-slate-900/60", "rounded-lg", "p-3", "border", "border-amber-200/70", "dark:border-amber-800/60"], [1, "font-medium"], [1, "flex", "flex-wrap", "items-center", "gap-2", "pt-1"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "shrink-0", "whitespace-nowrap", "!px-4", 3, "click", "disabled"], ["mat-stroked-button", "", "color", "warn", "type", "button", 1, "shrink-0", "whitespace-nowrap", "!px-4", 3, "click", "disabled"], [1, "flex", "items-center", "justify-between"], [1, "text-sm", "font-semibold", "text-slate-900", "dark:text-white"], ["type", "button", 1, "text-xs", "font-medium", "text-indigo-600", "dark:text-indigo-400", "hover:underline", 3, "click"], [1, "grid", "grid-cols-1", "sm:grid-cols-3", "gap-2.5"], [1, "flex", "flex-wrap", "gap-2"], [1, "grid", "grid-cols-1", "sm:grid-cols-3", "gap-3"], [1, "block", "text-xs", "font-medium", "text-slate-700", "dark:text-slate-300", "mb-1"], [1, "w-full", "rounded-lg", "border", "border-slate-300", "dark:border-slate-700", "px-3", "py-2", "text-sm", "bg-white", "dark:bg-slate-900", 3, "ngModelChange", "ngModel"], [3, "value"], [1, "sm:col-span-2"], [1, "text-rose-500"], ["type", "text", 1, "w-full", "rounded-lg", "border", "border-slate-300", "dark:border-slate-700", "bg-white", "dark:bg-slate-900", "px-3", "py-2", "text-sm", "text-slate-900", "dark:text-white", "focus:outline-none", "focus:ring-2", "focus:ring-indigo-500", 3, "ngModelChange", "ngModel", "placeholder"], [1, "rounded-lg", "bg-rose-50", "dark:bg-rose-950/40", "border", "border-rose-200", "dark:border-rose-800", "px-3", "py-2", "text-xs", "text-rose-700", "dark:text-rose-300"], [1, "flex", "justify-end"], ["mat-flat-button", "", "color", "primary", "type", "button", 3, "click", "disabled"], ["diameter", "16", 1, "inline-block", "mr-1.5"], [1, "mr-1"], [1, "flex", "flex-col", "gap-1", "p-3", "rounded-xl", "border", "cursor-pointer", "transition-colors", 3, "class"], [1, "flex", "flex-col", "gap-1", "p-3", "rounded-xl", "border", "cursor-pointer", "transition-colors"], [1, "flex", "items-center", "gap-2"], ["type", "radio", "name", "restrictedPreset", 1, "text-indigo-600", 3, "ngModelChange", "value", "ngModel"], [1, "text-xs", "font-semibold", "text-slate-800", "dark:text-slate-100"], [1, "block", "text-[11px]", "text-slate-500", "dark:text-slate-400", "pl-5"], ["type", "button", 1, "px-3", "py-1.5", "rounded-lg", "text-xs", "font-medium", "border", "transition-colors", 3, "bg-indigo-600", "text-white", "border-indigo-600", "bg-white", "dark:bg-slate-800", "text-slate-700", "dark:text-slate-200", "border-slate-300", "dark:border-slate-700"], ["type", "button", 1, "px-3", "py-1.5", "rounded-lg", "text-xs", "font-medium", "border", "transition-colors", 3, "click"], ["mat-button", "", "type", "button", 1, "shrink-0", "whitespace-nowrap", "!px-3.5", 3, "click", "disabled"]], template: function AccessRestrictedComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "mat-icon", 4);
        \u0275\u0275text(5);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 5)(7, "div", 6);
        \u0275\u0275template(8, AccessRestrictedComponent_Conditional_8_Template, 2, 1, "span", 7);
        \u0275\u0275elementStart(9, "span", 8);
        \u0275\u0275text(10);
        \u0275\u0275pipe(11, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275template(12, AccessRestrictedComponent_Conditional_12_Template, 2, 1, "span", 9);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "h1", 10);
        \u0275\u0275text(14);
        \u0275\u0275pipe(15, "transloco");
        \u0275\u0275pipe(16, "transloco");
        \u0275\u0275pipe(17, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "p", 11);
        \u0275\u0275template(19, AccessRestrictedComponent_Conditional_19_Template, 2, 3)(20, AccessRestrictedComponent_Conditional_20_Template, 2, 3)(21, AccessRestrictedComponent_Conditional_21_Template, 3, 9);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(22, "div", 12);
        \u0275\u0275template(23, AccessRestrictedComponent_Conditional_23_Template, 3, 3, "div", 13)(24, AccessRestrictedComponent_Conditional_24_Template, 5, 3, "div", 14)(25, AccessRestrictedComponent_Conditional_25_Template, 3, 3, "div", 13)(26, AccessRestrictedComponent_Conditional_26_Template, 1, 1)(27, AccessRestrictedComponent_Conditional_27_Template, 34, 24, "div", 15)(28, AccessRestrictedComponent_Conditional_28_Template, 3, 3, "div", 13);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "div", 16)(30, "div", 17)(31, "a", 18)(32, "mat-icon", 19);
        \u0275\u0275text(33, "home");
        \u0275\u0275elementEnd();
        \u0275\u0275text(34);
        \u0275\u0275pipe(35, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275template(36, AccessRestrictedComponent_Conditional_36_Template, 5, 3, "a", 20);
        \u0275\u0275elementEnd();
        \u0275\u0275template(37, AccessRestrictedComponent_Conditional_37_Template, 5, 4, "button", 21);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        let tmp_3_0;
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.isNotFound() ? "search_off" : "lock_outline");
        \u0275\u0275advance(3);
        \u0275\u0275conditional(!ctx.isNotFound() ? 8 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(11, 11, "staffRbac.restricted.yourRole"), ": ", ctx.currentRoleLabel, " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional((tmp_3_0 = ctx.permService.team()) ? 12 : -1, tmp_3_0);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.isNotFound() ? \u0275\u0275pipeBind1(15, 13, "staffRbac.restricted.notFoundTitle") : ctx.ownerOnly() ? \u0275\u0275pipeBind1(16, 15, "staffRbac.restricted.ownerOnlyTitle") : \u0275\u0275pipeBind1(17, 17, "staffRbac.restricted.title"), " ");
        \u0275\u0275advance(5);
        \u0275\u0275conditional(ctx.isNotFound() ? 19 : ctx.ownerOnly() ? 20 : ctx.resourceMeta ? 21 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.isNotFound() ? 23 : ctx.loadingPending() ? 24 : ctx.ownerOnly() ? 25 : ctx.pendingRequest() ? 26 : ctx.permService.canRequestResource(ctx.resource()) ? 27 : 28);
        \u0275\u0275advance(11);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(35, 19, "staffRbac.restricted.goHome"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.permService.isStaff() ? 36 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.pendingRequest() ? 37 : -1);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      DefaultValueAccessor,
      RadioControlValueAccessor,
      NgControlStatus,
      NgModel,
      MatButtonModule,
      MatAnchor,
      MatButton,
      MatIconModule,
      MatIcon,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSelectModule,
      MatSelect,
      MatOption,
      RouterModule,
      RouterLink,
      TranslocoModule,
      TranslocoPipe
    ], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccessRestrictedComponent, [{
    type: Component,
    args: [{ selector: "app-access-restricted", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatButtonModule,
      MatIconModule,
      MatProgressSpinnerModule,
      MatSelectModule,
      RouterModule,
      TranslocoModule
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="min-h-full bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6">
    <div class="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm p-6 sm:p-8">
        <!-- Header -->
        <div class="flex flex-col sm:flex-row sm:items-center gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
            <div class="w-14 h-14 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <mat-icon class="text-3xl !w-8 !h-8">{{ isNotFound() ? 'search_off' : 'lock_outline' }}</mat-icon>
            </div>
            <div class="min-w-0 flex-1">
                <div class="flex flex-wrap items-center gap-2 mb-1">
                    @if (!isNotFound()) {
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                            {{ resourceMeta?.group || 'Feature' }}
                        </span>
                    }
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300">
                        {{ 'staffRbac.restricted.yourRole' | transloco }}: {{ currentRoleLabel }}
                    </span>
                    @if (permService.team(); as team) {
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300">
                            {{ team.name }}
                        </span>
                    }
                </div>
                <h1 class="text-xl font-bold text-slate-900 dark:text-white">
                    {{
                        isNotFound()
                            ? ('staffRbac.restricted.notFoundTitle' | transloco)
                            : ownerOnly()
                              ? ('staffRbac.restricted.ownerOnlyTitle' | transloco)
                              : ('staffRbac.restricted.title' | transloco)
                    }}
                </h1>
                <p class="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    @if (isNotFound()) {
                        {{ 'staffRbac.restricted.notFoundBody' | transloco }}
                    } @else if (ownerOnly()) {
                        {{ 'staffRbac.restricted.ownerOnlyBody' | transloco }}
                    } @else if (resourceMeta) {
                        {{ 'staffRbac.restricted.subtitle' | transloco : { feature: (resourceMeta.labelKey | transloco), action: actionLabel(requiredAction()) } }}
                    }
                </p>
            </div>
        </div>

        <!-- Body -->
        <div class="pt-6">
            @if (isNotFound()) {
                <div class="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 text-sm text-slate-600 dark:text-slate-300">
                    {{ 'staffRbac.restricted.notFoundBody' | transloco }}
                </div>
            } @else if (loadingPending()) {
                <div class="flex items-center justify-center py-8 gap-3 text-sm text-slate-500">
                    <mat-spinner diameter="20"></mat-spinner>
                    <span>{{ 'staffRbac.common.loading' | transloco }}</span>
                </div>
            } @else if (ownerOnly()) {
                <div class="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 text-sm text-slate-600 dark:text-slate-300">
                    {{ 'staffRbac.restricted.contactOwnerHint' | transloco }}
                </div>
            } @else if (pendingRequest()) {
                @if (pendingRequest(); as pending) {
                <div class="rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-5 space-y-3">
                    <div class="flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-semibold text-sm">
                            <mat-icon class="!w-5 !h-5 text-[20px]">hourglass_top</mat-icon>
                            <span>{{ 'staffRbac.restricted.pendingReviewTitle' | transloco }}</span>
                        </div>
                        <span class="px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200">
                            {{ 'staffRbac.durations.' + pending.requestedDuration | transloco }}
                        </span>
                    </div>
                    <p class="text-xs text-amber-900/80 dark:text-amber-200/80">
                        {{ 'staffRbac.restricted.pendingReviewDesc' | transloco }}
                    </p>
                    <div class="text-xs text-slate-700 dark:text-slate-300 bg-white/80 dark:bg-slate-900/60 rounded-lg p-3 border border-amber-200/70 dark:border-amber-800/60">
                        <span class="font-medium">{{ 'staffRbac.requestDialog.reasonLabel' | transloco }}:</span>
                        {{ pending.reason }}
                    </div>
                    <div class="flex flex-wrap items-center gap-2 pt-1">
                        <button
                            mat-flat-button
                            color="primary"
                            type="button"
                            class="shrink-0 whitespace-nowrap !px-4"
                            (click)="refreshAccess()"
                            [disabled]="refreshing()"
                        >
                            <mat-icon class="!w-4 !h-4 !text-[16px] !mr-1.5">refresh</mat-icon>
                            {{ 'staffRbac.restricted.refreshAccess' | transloco }}
                        </button>
                        <button
                            mat-stroked-button
                            color="warn"
                            type="button"
                            class="shrink-0 whitespace-nowrap !px-4"
                            (click)="cancelPendingRequest()"
                            [disabled]="cancelling()"
                        >
                            {{ 'staffRbac.restricted.cancelRequest' | transloco }}
                        </button>
                    </div>
                </div>
                }
            } @else if (permService.canRequestResource(resource())) {
                <div class="space-y-4">
                    <div class="flex items-center justify-between">
                        <h2 class="text-sm font-semibold text-slate-900 dark:text-white">
                            {{ 'staffRbac.restricted.requestFormTitle' | transloco }}
                        </h2>
                        <button
                            type="button"
                            class="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                            (click)="useCustomActions = !useCustomActions"
                        >
                            {{ (useCustomActions ? 'staffRbac.requestDialog.usePreset' : 'staffRbac.requestDialog.customizeActions') | transloco }}
                        </button>
                    </div>

                    @if (!useCustomActions) {
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            @for (preset of presets; track preset.id) {
                                <label
                                    class="flex flex-col gap-1 p-3 rounded-xl border cursor-pointer transition-colors"
                                    [class]="selectedPresetId === preset.id ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/30' : 'border-slate-200 dark:border-slate-700'"
                                >
                                    <span class="flex items-center gap-2">
                                        <input
                                            type="radio"
                                            name="restrictedPreset"
                                            [value]="preset.id"
                                            [(ngModel)]="selectedPresetId"
                                            class="text-indigo-600"
                                        />
                                        <span class="text-xs font-semibold text-slate-800 dark:text-slate-100">
                                            {{ preset.labelKey | transloco }}
                                        </span>
                                    </span>
                                    <span class="block text-[11px] text-slate-500 dark:text-slate-400 pl-5">
                                        @for (act of preset.actions; track act; let last = $last) {
                                            <span>{{ actionLabel(act) }}{{ last ? '' : ', ' }}</span>
                                        }
                                    </span>
                                </label>
                            }
                        </div>
                    } @else {
                        <div class="flex flex-wrap gap-2">
                            @for (act of applicableActions; track act) {
                                <button
                                    type="button"
                                    (click)="toggleCustomAction(act)"
                                    class="px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors"
                                    [class.bg-indigo-600]="isCustomActionSelected(act)"
                                    [class.text-white]="isCustomActionSelected(act)"
                                    [class.border-indigo-600]="isCustomActionSelected(act)"
                                    [class.bg-white]="!isCustomActionSelected(act)"
                                    [class.dark:bg-slate-800]="!isCustomActionSelected(act)"
                                    [class.text-slate-700]="!isCustomActionSelected(act)"
                                    [class.dark:text-slate-200]="!isCustomActionSelected(act)"
                                    [class.border-slate-300]="!isCustomActionSelected(act)"
                                    [class.dark:border-slate-700]="!isCustomActionSelected(act)"
                                >
                                    {{ actionLabel(act) }}
                                </button>
                            }
                        </div>
                    }

                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                            <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                                {{ 'staffRbac.requestDialog.duration' | transloco }}
                            </label>
                            <mat-select [(ngModel)]="duration" class="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm bg-white dark:bg-slate-900">
                                @for (opt of durationOptions; track opt.value) {
                                    <mat-option [value]="opt.value">{{ opt.labelKey | transloco }}</mat-option>
                                }
                            </mat-select>
                        </div>
                        <div class="sm:col-span-2">
                            <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                                {{ 'staffRbac.requestDialog.reasonLabel' | transloco }} <span class="text-rose-500">*</span>
                            </label>
                            <input
                                type="text"
                                [(ngModel)]="reason"
                                [placeholder]="'staffRbac.requestDialog.reasonPlaceholder' | transloco"
                                class="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>
                    </div>

                    @if (errorMessage()) {
                        <div class="rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
                            {{ errorMessage() }}
                        </div>
                    }

                    <div class="flex justify-end">
                        <button
                            mat-flat-button
                            color="primary"
                            type="button"
                            (click)="submitRequest()"
                            [disabled]="submitting()"
                        >
                            @if (submitting()) {
                                <mat-spinner diameter="16" class="inline-block mr-1.5"></mat-spinner>
                            }
                            <mat-icon class="mr-1">send</mat-icon>
                            {{ 'staffRbac.requestDialog.submitBtn' | transloco }}
                        </button>
                    </div>
                </div>
            } @else {
                <div class="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 text-sm text-slate-600 dark:text-slate-300">
                    {{
                        (permService.allowAccessRequests()
                            ? 'staffRbac.restricted.requestsDisabledByRoleHint'
                            : 'staffRbac.restricted.requestsDisabledHint') | transloco
                    }}
                </div>
            }
        </div>

        <!-- Footer -->
        <div class="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap items-center gap-2">
                <a mat-stroked-button routerLink="/home" class="shrink-0 whitespace-nowrap !px-4">
                    <mat-icon class="!w-4 !h-4 !text-[16px] !mr-1.5">home</mat-icon>
                    {{ 'staffRbac.restricted.goHome' | transloco }}
                </a>
                @if (permService.isStaff()) {
                    <a mat-button routerLink="/settings/my-access" class="shrink-0 whitespace-nowrap !px-3.5">
                        <mat-icon class="!w-4 !h-4 !text-[16px] !mr-1.5">verified_user</mat-icon>
                        {{ 'staffRbac.restricted.viewMyAccess' | transloco }}
                    </a>
                }
            </div>
            @if (!pendingRequest()) {
                <button mat-button type="button" class="shrink-0 whitespace-nowrap !px-3.5" (click)="refreshAccess()" [disabled]="refreshing()">
                    <mat-icon class="!w-4 !h-4 !text-[16px] !mr-1.5">refresh</mat-icon>
                    {{ 'staffRbac.restricted.refreshAccess' | transloco }}
                </button>
            }
        </div>
    </div>
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccessRestrictedComponent, { className: "AccessRestrictedComponent", filePath: "src/app/modules/access-restricted/access-restricted.component.ts", lineNumber: 44 });
})();
export {
  AccessRestrictedComponent
};
//# sourceMappingURL=chunk-GVQUF3RV.js.map
