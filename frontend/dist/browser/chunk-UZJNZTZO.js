import {
  MatInputModule
} from "./chunk-V5O5XDRI.js";
import {
  MatOption,
  MatSelect,
  MatSelectModule
} from "./chunk-WF4LQYBZ.js";
import {
  MatFormField,
  MatFormFieldModule
} from "./chunk-KIDCOZ6S.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-LW5VPDEG.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-KPJIDDLL.js";
import {
  MatSnackBar
} from "./chunk-IEDGIT2X.js";
import {
  ACTION_LABELS,
  RESOURCE_MAP,
  SYSTEM_ROLES,
  SYSTEM_ROLE_METADATA,
  StaffPermissionService,
  StaffRbacApiService,
  getPresetsForResource
} from "./chunk-Y3TYLV2M.js";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef
} from "./chunk-Q6MQA5OI.js";
import {
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-MRSOK62J.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MinValidator,
  NgControlStatus,
  NgModel,
  NumberValueAccessor,
  RadioControlValueAccessor
} from "./chunk-2WYJ6R7E.js";
import {
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
} from "./chunk-MTVFKSFA.js";
import {
  Router
} from "./chunk-6EMV4K5Y.js";
import {
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  DestroyRef,
  Directive,
  ElementRef,
  HostBinding,
  Inject,
  Input,
  Renderer2,
  TemplateRef,
  ViewContainerRef,
  effect,
  inject,
  input,
  output,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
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
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-ZLFIHVQ6.js";

// src/app/core/permissions/request-access-dialog/request-access-dialog.component.ts
var _forTrack0 = ($index, $item) => $item.value;
var _forTrack1 = ($index, $item) => $item.id;
var _forTrack2 = ($index, $item) => $item.slug;
var _forTrack3 = ($index, $item) => $item._id;
function RequestAccessDialogComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "staffRbac.requestDialog.titleBudget"), " ");
  }
}
function RequestAccessDialogComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "staffRbac.requestDialog.titleRole"), " ");
  }
}
function RequestAccessDialogComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "staffRbac.requestDialog.titleAccess"), " ");
  }
}
function RequestAccessDialogComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", (ctx_r0.data == null ? null : ctx_r0.data.teamName) || (ctx_r0.teamSummary == null ? null : ctx_r0.teamSummary.name) || \u0275\u0275pipeBind1(1, 1, "staffRbac.requestDialog.yourSubTeam"), " ");
  }
}
function RequestAccessDialogComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate2(" ", ctx_r0.resourceMeta.group, " \xB7 ", \u0275\u0275pipeBind1(1, 2, ctx_r0.resourceMeta.labelKey), " ");
  }
}
function RequestAccessDialogComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "staffRbac.requestDialog.subtitleRole"), " ");
  }
}
function RequestAccessDialogComponent_Conditional_19_Conditional_8_For_2_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const act_r4 = ctx.$implicit;
    const \u0275$index_72_r5 = ctx.$index;
    const \u0275$count_72_r6 = ctx.$count;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", ctx_r0.actionLabel(act_r4), "", \u0275$index_72_r5 === \u0275$count_72_r6 - 1 ? "" : ", ", "");
  }
}
function RequestAccessDialogComponent_Conditional_19_Conditional_8_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 25)(1, "input", 26);
    \u0275\u0275twoWayListener("ngModelChange", function RequestAccessDialogComponent_Conditional_19_Conditional_8_For_2_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r0.selectedPresetId, $event) || (ctx_r0.selectedPresetId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 27)(3, "span", 28);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 29);
    \u0275\u0275repeaterCreate(7, RequestAccessDialogComponent_Conditional_19_Conditional_8_For_2_For_8_Template, 2, 2, "span", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const preset_r7 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275classMap(ctx_r0.selectedPresetId === preset_r7.id ? "border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/30" : "border-slate-200 dark:border-slate-700");
    \u0275\u0275advance();
    \u0275\u0275property("value", preset_r7.id);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.selectedPresetId);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 5, preset_r7.labelKey), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(preset_r7.actions);
  }
}
function RequestAccessDialogComponent_Conditional_19_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275repeaterCreate(1, RequestAccessDialogComponent_Conditional_19_Conditional_8_For_2_Template, 9, 7, "label", 24, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.presets);
  }
}
function RequestAccessDialogComponent_Conditional_19_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 31);
    \u0275\u0275listener("click", function RequestAccessDialogComponent_Conditional_19_Conditional_9_For_2_Template_button_click_0_listener() {
      const act_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.toggleCustomAction(act_r9));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const act_r9 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("bg-indigo-600", ctx_r0.isCustomActionSelected(act_r9))("text-white", ctx_r0.isCustomActionSelected(act_r9))("border-indigo-600", ctx_r0.isCustomActionSelected(act_r9))("bg-white", !ctx_r0.isCustomActionSelected(act_r9))("dark:bg-slate-800", !ctx_r0.isCustomActionSelected(act_r9))("text-slate-700", !ctx_r0.isCustomActionSelected(act_r9))("dark:text-slate-200", !ctx_r0.isCustomActionSelected(act_r9))("border-slate-300", !ctx_r0.isCustomActionSelected(act_r9))("dark:border-slate-700", !ctx_r0.isCustomActionSelected(act_r9));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.actionLabel(act_r9), " ");
  }
}
function RequestAccessDialogComponent_Conditional_19_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275repeaterCreate(1, RequestAccessDialogComponent_Conditional_19_Conditional_9_For_2_Template, 2, 19, "button", 30, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.applicableActions);
  }
}
function RequestAccessDialogComponent_Conditional_19_For_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 23);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r10 = ctx.$implicit;
    \u0275\u0275property("value", opt_r10.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, opt_r10.labelKey));
  }
}
function RequestAccessDialogComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "div", 17)(2, "label", 18);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 19);
    \u0275\u0275listener("click", function RequestAccessDialogComponent_Conditional_19_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.useCustomActions = !ctx_r0.useCustomActions);
    });
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, RequestAccessDialogComponent_Conditional_19_Conditional_8_Template, 3, 0, "div", 20)(9, RequestAccessDialogComponent_Conditional_19_Conditional_9_Template, 3, 0, "div", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div")(11, "label", 9);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "mat-select", 22);
    \u0275\u0275twoWayListener("ngModelChange", function RequestAccessDialogComponent_Conditional_19_Template_mat_select_ngModelChange_14_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.duration, $event) || (ctx_r0.duration = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(15, RequestAccessDialogComponent_Conditional_19_For_16_Template, 3, 4, "mat-option", 23, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 5, "staffRbac.requestDialog.accessLevel"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 7, ctx_r0.useCustomActions ? "staffRbac.requestDialog.usePreset" : "staffRbac.requestDialog.customizeActions"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r0.useCustomActions ? 8 : 9);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 9, "staffRbac.requestDialog.duration"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.duration);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.durationOptions);
  }
}
function RequestAccessDialogComponent_Conditional_20_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32)(1, "button", 33);
    \u0275\u0275listener("click", function RequestAccessDialogComponent_Conditional_20_Conditional_0_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.targetRoleType = "system");
    });
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 33);
    \u0275\u0275listener("click", function RequestAccessDialogComponent_Conditional_20_Conditional_0_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.targetRoleType = "custom");
    });
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("bg-indigo-600", ctx_r0.targetRoleType === "system")("text-white", ctx_r0.targetRoleType === "system")("border-indigo-600", ctx_r0.targetRoleType === "system")("border-slate-300", ctx_r0.targetRoleType !== "system");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 18, "staffRbac.requestDialog.systemRoles"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("bg-indigo-600", ctx_r0.targetRoleType === "custom")("text-white", ctx_r0.targetRoleType === "custom")("border-indigo-600", ctx_r0.targetRoleType === "custom")("border-slate-300", ctx_r0.targetRoleType !== "custom");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 20, "staffRbac.requestDialog.customRoles"), " ");
  }
}
function RequestAccessDialogComponent_Conditional_20_Conditional_1_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 23);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r13 = ctx.$implicit;
    \u0275\u0275property("value", r_r13.slug);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, r_r13.nameKey));
  }
}
function RequestAccessDialogComponent_Conditional_20_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "label", 9);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-select", 22);
    \u0275\u0275twoWayListener("ngModelChange", function RequestAccessDialogComponent_Conditional_20_Conditional_1_Template_mat_select_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.targetSystemRole, $event) || (ctx_r0.targetSystemRole = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(5, RequestAccessDialogComponent_Conditional_20_Conditional_1_For_6_Template, 3, 4, "mat-option", 23, _forTrack2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "staffRbac.requestDialog.selectRole"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.targetSystemRole);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.systemRoles);
  }
}
function RequestAccessDialogComponent_Conditional_20_Conditional_2_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cr_r15 = ctx.$implicit;
    \u0275\u0275property("value", cr_r15._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cr_r15.name);
  }
}
function RequestAccessDialogComponent_Conditional_20_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "label", 9);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-select", 22);
    \u0275\u0275twoWayListener("ngModelChange", function RequestAccessDialogComponent_Conditional_20_Conditional_2_Template_mat_select_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.targetCustomRoleId, $event) || (ctx_r0.targetCustomRoleId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(5, RequestAccessDialogComponent_Conditional_20_Conditional_2_For_6_Template, 2, 2, "mat-option", 23, _forTrack3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "staffRbac.requestDialog.selectCustomRole"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.targetCustomRoleId);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.customRoles);
  }
}
function RequestAccessDialogComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, RequestAccessDialogComponent_Conditional_20_Conditional_0_Template, 7, 22, "div", 32)(1, RequestAccessDialogComponent_Conditional_20_Conditional_1_Template, 7, 4, "div")(2, RequestAccessDialogComponent_Conditional_20_Conditional_2_Template, 7, 4, "div");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r0.customRoles.length > 0 ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.targetRoleType === "system" ? 1 : 2);
  }
}
function RequestAccessDialogComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "div")(2, "label", 9);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 34);
    \u0275\u0275twoWayListener("ngModelChange", function RequestAccessDialogComponent_Conditional_21_Template_input_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.requestedBoostAmount, $event) || (ctx_r0.requestedBoostAmount = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div")(7, "label", 9);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "mat-select", 22);
    \u0275\u0275twoWayListener("ngModelChange", function RequestAccessDialogComponent_Conditional_21_Template_mat_select_ngModelChange_10_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.boostMode, $event) || (ctx_r0.boostMode = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(11, "mat-option", 35);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "mat-option", 36);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 6, "staffRbac.requestDialog.boostAmountUsd"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.requestedBoostAmount);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 8, "staffRbac.requestDialog.boostMode"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.boostMode);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 10, "staffRbac.budget.oneTimeThisMonth"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 12, "staffRbac.budget.recurringMonthly"));
  }
}
function RequestAccessDialogComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.errorMessage, " ");
  }
}
function RequestAccessDialogComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 16);
  }
}
var RequestAccessDialogComponent = class _RequestAccessDialogComponent {
  constructor(data) {
    this.data = data;
    this._dialogRef = inject(MatDialogRef);
    this._api = inject(StaffRbacApiService);
    this._permService = inject(StaffPermissionService);
    this._snackBar = inject(MatSnackBar);
    this._transloco = inject(TranslocoService);
    this.selectedPresetId = "operator";
    this.customActions = /* @__PURE__ */ new Set();
    this.useCustomActions = false;
    this.duration = "7d";
    this.reason = "";
    this.sourcePath = "";
    this.targetRoleType = "system";
    this.targetSystemRole = "operator";
    this.targetCustomRoleId = "";
    this.customRoles = [];
    this.requestedBoostAmount = 100;
    this.boostMode = "one_time";
    this.submitting = false;
    this.errorMessage = "";
    this.systemRoles = SYSTEM_ROLES.map((slug) => SYSTEM_ROLE_METADATA[slug]);
    this.durationOptions = [
      { value: "24h", labelKey: "staffRbac.durations.24h", defaultLabel: "24 Hours" },
      { value: "7d", labelKey: "staffRbac.durations.7d", defaultLabel: "7 Days" },
      { value: "30d", labelKey: "staffRbac.durations.30d", defaultLabel: "30 Days" },
      { value: "permanent", labelKey: "staffRbac.durations.permanent", defaultLabel: "Permanent" }
    ];
    this.mode = data?.mode ?? "resource_access";
    this.resource = data?.resource ?? "smartReportsTemplates";
    this.duration = this._permService.accessPolicy().defaultRequestDuration || "7d";
    this.sourcePath = data?.sourcePath || (typeof window !== "undefined" ? window.location.pathname : "");
    this.requestedBoostAmount = data?.suggestedBoostAmount || 100;
    if (data?.action) {
      this.customActions.add(data.action);
      if (data.action !== "read") {
        const applicable = new Set(this.resourceMeta?.applicableActions ?? []);
        if (applicable.has("read"))
          this.customActions.add("read");
      }
      const presets = this.presets;
      const matching = presets.find((p) => p.actions.includes(data.action));
      if (matching) {
        this.selectedPresetId = matching.id;
      }
    } else {
      this.presets[0]?.actions.forEach((a) => this.customActions.add(a));
    }
    if (this.mode === "role_upgrade") {
      this._api.listClientRoles().subscribe({
        next: (roles) => {
          this.customRoles = roles;
        },
        error: () => {
        }
      });
    }
  }
  get resourceMeta() {
    return RESOURCE_MAP[this.resource];
  }
  get presets() {
    return getPresetsForResource(this.resource);
  }
  get applicableActions() {
    return (this.resourceMeta?.applicableActions ?? ["read"]).filter((a) => !(this.resource === "workspaceSettings" && a === "delete"));
  }
  get teamSummary() {
    return this._permService.team();
  }
  actionLabel(action) {
    return this._transloco.translate(ACTION_LABELS[action].labelKey) || ACTION_LABELS[action].label;
  }
  isCustomActionSelected(action) {
    return this.customActions.has(action);
  }
  toggleCustomAction(action) {
    if (this.customActions.has(action)) {
      if (this.customActions.size > 1) {
        this.customActions.delete(action);
      }
    } else {
      this.customActions.add(action);
    }
  }
  get resolvedSelectedActions() {
    if (this.useCustomActions) {
      return Array.from(this.customActions);
    }
    const preset = this.presets.find((p) => p.id === this.selectedPresetId) || this.presets[0];
    return preset ? preset.actions : ["read"];
  }
  submit() {
    const trimmedReason = this.reason.trim();
    if (trimmedReason.length < 3) {
      this.errorMessage = this._transloco.translate("staffRbac.requestDialog.reasonRequired");
      return;
    }
    this.submitting = true;
    this.errorMessage = "";
    let payload;
    if (this.mode === "budget_increase") {
      payload = {
        requestType: "budget_increase",
        requestedTeamBudget: {
          team: this.data?.teamId || this.teamSummary?._id,
          requestedAmount: Number(this.requestedBoostAmount),
          boostMode: this.boostMode
        },
        requestedDuration: "permanent",
        reason: trimmedReason,
        sourcePath: this.sourcePath
      };
    } else if (this.mode === "role_upgrade") {
      payload = {
        requestType: "role_upgrade",
        requestedRole: this.targetRoleType === "custom" && this.targetCustomRoleId ? { customRole: this.targetCustomRoleId } : { role: this.targetSystemRole },
        requestedDuration: "permanent",
        reason: trimmedReason,
        sourcePath: this.sourcePath
      };
    } else {
      payload = {
        requestType: "resource_access",
        requestedResources: [
          {
            resource: this.resource,
            actions: this.resolvedSelectedActions
          }
        ],
        requestedDuration: this.duration,
        reason: trimmedReason,
        sourcePath: this.sourcePath
      };
    }
    this._api.createAccessRequest(payload).subscribe({
      next: (created) => {
        this.submitting = false;
        this._snackBar.open(this._transloco.translate("staffRbac.requestDialog.submittedToast"), void 0, { duration: 4e3 });
        this._dialogRef.close(created);
      },
      error: (err) => {
        this.submitting = false;
        const msg = err?.error?.message || "";
        if (msg === "pending_access_request_already_exists") {
          this.errorMessage = this._transloco.translate("staffRbac.requestDialog.duplicatePending");
        } else if (msg === "access_requests_disabled_for_role" || msg === "resource_not_requestable_for_role") {
          this.errorMessage = this._transloco.translate("staffRbac.requestDialog.disabledByRole");
        } else if (msg === "access_requests_disabled") {
          this.errorMessage = this._transloco.translate("staffRbac.requestDialog.disabled");
        } else {
          this.errorMessage = msg || this._transloco.translate("staffRbac.requestDialog.submitError");
        }
      }
    });
  }
  close() {
    this._dialogRef.close(null);
  }
  static {
    this.\u0275fac = function RequestAccessDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _RequestAccessDialogComponent)(\u0275\u0275directiveInject(MAT_DIALOG_DATA));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RequestAccessDialogComponent, selectors: [["app-request-access-dialog"]], decls: 39, vars: 23, consts: [[1, "w-full", "max-w-lg", "p-6"], [1, "flex", "items-start", "justify-between", "gap-3", "mb-4"], [1, "flex", "items-center", "gap-3"], [1, "w-10", "h-10", "rounded-xl", "bg-amber-50", "dark:bg-amber-950/50", "text-amber-600", "dark:text-amber-400", "flex", "items-center", "justify-center", "shrink-0"], [1, "text-lg", "font-semibold", "text-slate-900", "dark:text-white", "leading-snug"], [1, "text-xs", "text-slate-500", "dark:text-slate-400"], ["mat-icon-button", "", "type", "button", "aria-label", "Close", 3, "click"], [1, "space-y-4"], [1, "grid", "grid-cols-1", "sm:grid-cols-2", "gap-3"], [1, "block", "text-xs", "font-medium", "text-slate-700", "dark:text-slate-300", "mb-1.5"], [1, "text-rose-500"], ["rows", "3", 1, "w-full", "rounded-lg", "border", "border-slate-300", "dark:border-slate-700", "bg-white", "dark:bg-slate-900", "px-3", "py-2", "text-sm", "text-slate-900", "dark:text-white", "focus:outline-none", "focus:ring-2", "focus:ring-indigo-500", 3, "ngModelChange", "ngModel", "placeholder"], [1, "rounded-lg", "bg-rose-50", "dark:bg-rose-950/40", "border", "border-rose-200", "dark:border-rose-800", "px-3", "py-2", "text-xs", "text-rose-700", "dark:text-rose-300"], [1, "mt-6", "flex", "items-center", "justify-end", "gap-2"], ["mat-button", "", "type", "button", 3, "click", "disabled"], ["mat-flat-button", "", "color", "primary", "type", "button", 3, "click", "disabled"], ["diameter", "16", 1, "inline-block", "mr-1.5"], [1, "flex", "items-center", "justify-between", "mb-1.5"], [1, "text-xs", "font-medium", "text-slate-700", "dark:text-slate-300"], ["type", "button", 1, "text-xs", "font-medium", "text-indigo-600", "dark:text-indigo-400", "hover:underline", 3, "click"], [1, "grid", "grid-cols-1", "gap-2"], [1, "flex", "flex-wrap", "gap-2"], [1, "w-full", "rounded-lg", "border", "border-slate-300", "dark:border-slate-700", "px-3", "py-2", "text-sm", "bg-white", "dark:bg-slate-900", 3, "ngModelChange", "ngModel"], [3, "value"], [1, "flex", "items-start", "gap-2.5", "p-2.5", "rounded-lg", "border", "cursor-pointer", "transition-colors", 3, "class"], [1, "flex", "items-start", "gap-2.5", "p-2.5", "rounded-lg", "border", "cursor-pointer", "transition-colors"], ["type", "radio", "name", "presetLevel", 1, "mt-0.5", "text-indigo-600", 3, "ngModelChange", "value", "ngModel"], [1, "block", "min-w-0"], [1, "block", "text-sm", "font-medium", "text-slate-800", "dark:text-slate-100"], [1, "block", "text-xs", "text-slate-500", "dark:text-slate-400"], ["type", "button", 1, "px-3", "py-1.5", "rounded-lg", "text-xs", "font-medium", "border", "transition-colors", 3, "bg-indigo-600", "text-white", "border-indigo-600", "bg-white", "dark:bg-slate-800", "text-slate-700", "dark:text-slate-200", "border-slate-300", "dark:border-slate-700"], ["type", "button", 1, "px-3", "py-1.5", "rounded-lg", "text-xs", "font-medium", "border", "transition-colors", 3, "click"], [1, "flex", "gap-2"], ["type", "button", 1, "flex-1", "py-1.5", "rounded-lg", "text-xs", "font-medium", "border", 3, "click"], ["type", "number", "min", "1", "step", "10", 1, "w-full", "rounded-lg", "border", "border-slate-300", "dark:border-slate-700", "bg-white", "dark:bg-slate-900", "px-3", "py-2", "text-sm", "text-slate-900", "dark:text-white", 3, "ngModelChange", "ngModel"], ["value", "one_time"], ["value", "recurring"]], template: function RequestAccessDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "mat-icon");
        \u0275\u0275text(5);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div")(7, "h2", 4);
        \u0275\u0275template(8, RequestAccessDialogComponent_Conditional_8_Template, 2, 3)(9, RequestAccessDialogComponent_Conditional_9_Template, 2, 3)(10, RequestAccessDialogComponent_Conditional_10_Template, 2, 3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "p", 5);
        \u0275\u0275template(12, RequestAccessDialogComponent_Conditional_12_Template, 2, 3)(13, RequestAccessDialogComponent_Conditional_13_Template, 2, 4)(14, RequestAccessDialogComponent_Conditional_14_Template, 2, 3);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(15, "button", 6);
        \u0275\u0275listener("click", function RequestAccessDialogComponent_Template_button_click_15_listener() {
          return ctx.close();
        });
        \u0275\u0275elementStart(16, "mat-icon");
        \u0275\u0275text(17, "close");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(18, "div", 7);
        \u0275\u0275template(19, RequestAccessDialogComponent_Conditional_19_Template, 17, 11)(20, RequestAccessDialogComponent_Conditional_20_Template, 3, 2)(21, RequestAccessDialogComponent_Conditional_21_Template, 17, 14, "div", 8);
        \u0275\u0275elementStart(22, "div")(23, "label", 9);
        \u0275\u0275text(24);
        \u0275\u0275pipe(25, "transloco");
        \u0275\u0275elementStart(26, "span", 10);
        \u0275\u0275text(27, "*");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(28, "textarea", 11);
        \u0275\u0275pipe(29, "transloco");
        \u0275\u0275twoWayListener("ngModelChange", function RequestAccessDialogComponent_Template_textarea_ngModelChange_28_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.reason, $event) || (ctx.reason = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275template(30, RequestAccessDialogComponent_Conditional_30_Template, 2, 1, "div", 12);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "div", 13)(32, "button", 14);
        \u0275\u0275listener("click", function RequestAccessDialogComponent_Template_button_click_32_listener() {
          return ctx.close();
        });
        \u0275\u0275text(33);
        \u0275\u0275pipe(34, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(35, "button", 15);
        \u0275\u0275listener("click", function RequestAccessDialogComponent_Template_button_click_35_listener() {
          return ctx.submit();
        });
        \u0275\u0275template(36, RequestAccessDialogComponent_Conditional_36_Template, 1, 0, "mat-spinner", 16);
        \u0275\u0275text(37);
        \u0275\u0275pipe(38, "transloco");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.mode === "budget_increase" ? "savings" : ctx.mode === "role_upgrade" ? "upgrade" : "lock_open");
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.mode === "budget_increase" ? 8 : ctx.mode === "role_upgrade" ? 9 : 10);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.mode === "budget_increase" ? 12 : ctx.mode === "resource_access" && ctx.resourceMeta ? 13 : 14);
        \u0275\u0275advance(7);
        \u0275\u0275conditional(ctx.mode === "resource_access" ? 19 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.mode === "role_upgrade" ? 20 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.mode === "budget_increase" ? 21 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(25, 15, "staffRbac.requestDialog.reasonLabel"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275twoWayProperty("ngModel", ctx.reason);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(29, 17, "staffRbac.requestDialog.reasonPlaceholder"));
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.errorMessage ? 30 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.submitting);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(34, 19, "staffRbac.common.cancel"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.submitting);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.submitting ? 36 : -1);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(38, 21, "staffRbac.requestDialog.submitBtn"), " ");
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      DefaultValueAccessor,
      NumberValueAccessor,
      RadioControlValueAccessor,
      NgControlStatus,
      MinValidator,
      NgModel,
      MatButtonModule,
      MatButton,
      MatIconButton,
      MatDialogModule,
      MatFormFieldModule,
      MatIconModule,
      MatIcon,
      MatInputModule,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSelectModule,
      MatSelect,
      MatOption,
      TranslocoModule,
      TranslocoPipe
    ], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RequestAccessDialogComponent, [{
    type: Component,
    args: [{ selector: "app-request-access-dialog", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatButtonModule,
      MatDialogModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatProgressSpinnerModule,
      MatSelectModule,
      TranslocoModule
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="w-full max-w-lg p-6">
    <div class="flex items-start justify-between gap-3 mb-4">
        <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <mat-icon>{{ mode === 'budget_increase' ? 'savings' : mode === 'role_upgrade' ? 'upgrade' : 'lock_open' }}</mat-icon>
            </div>
            <div>
                <h2 class="text-lg font-semibold text-slate-900 dark:text-white leading-snug">
                    @if (mode === 'budget_increase') {
                        {{ 'staffRbac.requestDialog.titleBudget' | transloco }}
                    } @else if (mode === 'role_upgrade') {
                        {{ 'staffRbac.requestDialog.titleRole' | transloco }}
                    } @else {
                        {{ 'staffRbac.requestDialog.titleAccess' | transloco }}
                    }
                </h2>
                <p class="text-xs text-slate-500 dark:text-slate-400">
                    @if (mode === 'budget_increase') {
                        {{ data?.teamName || teamSummary?.name || ('staffRbac.requestDialog.yourSubTeam' | transloco) }}
                    } @else if (mode === 'resource_access' && resourceMeta) {
                        {{ resourceMeta.group }} \xB7 {{ resourceMeta.labelKey | transloco }}
                    } @else {
                        {{ 'staffRbac.requestDialog.subtitleRole' | transloco }}
                    }
                </p>
            </div>
        </div>
        <button mat-icon-button type="button" (click)="close()" aria-label="Close">
            <mat-icon>close</mat-icon>
        </button>
    </div>

    <div class="space-y-4">
        @if (mode === 'resource_access') {
            <div>
                <div class="flex items-center justify-between mb-1.5">
                    <label class="text-xs font-medium text-slate-700 dark:text-slate-300">
                        {{ 'staffRbac.requestDialog.accessLevel' | transloco }}
                    </label>
                    <button
                        type="button"
                        class="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                        (click)="useCustomActions = !useCustomActions"
                    >
                        {{ (useCustomActions ? 'staffRbac.requestDialog.usePreset' : 'staffRbac.requestDialog.customizeActions') | transloco }}
                    </button>
                </div>

                @if (!useCustomActions) {
                    <div class="grid grid-cols-1 gap-2">
                        @for (preset of presets; track preset.id) {
                            <label
                                class="flex items-start gap-2.5 p-2.5 rounded-lg border cursor-pointer transition-colors"
                                [class]="selectedPresetId === preset.id ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/30' : 'border-slate-200 dark:border-slate-700'"
                            >
                                <input
                                    type="radio"
                                    name="presetLevel"
                                    [value]="preset.id"
                                    [(ngModel)]="selectedPresetId"
                                    class="mt-0.5 text-indigo-600"
                                />
                                <span class="block min-w-0">
                                    <span class="block text-sm font-medium text-slate-800 dark:text-slate-100">
                                        {{ preset.labelKey | transloco }}
                                    </span>
                                    <span class="block text-xs text-slate-500 dark:text-slate-400">
                                        @for (act of preset.actions; track act; let last = $last) {
                                            <span>{{ actionLabel(act) }}{{ last ? '' : ', ' }}</span>
                                        }
                                    </span>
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
            </div>

            <div>
                <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    {{ 'staffRbac.requestDialog.duration' | transloco }}
                </label>
                <mat-select [(ngModel)]="duration" class="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm bg-white dark:bg-slate-900">
                    @for (opt of durationOptions; track opt.value) {
                        <mat-option [value]="opt.value">{{ opt.labelKey | transloco }}</mat-option>
                    }
                </mat-select>
            </div>
        }

        @if (mode === 'role_upgrade') {
            @if (customRoles.length > 0) {
                <div class="flex gap-2">
                    <button
                        type="button"
                        (click)="targetRoleType = 'system'"
                        class="flex-1 py-1.5 rounded-lg text-xs font-medium border"
                        [class.bg-indigo-600]="targetRoleType === 'system'"
                        [class.text-white]="targetRoleType === 'system'"
                        [class.border-indigo-600]="targetRoleType === 'system'"
                        [class.border-slate-300]="targetRoleType !== 'system'"
                    >
                        {{ 'staffRbac.requestDialog.systemRoles' | transloco }}
                    </button>
                    <button
                        type="button"
                        (click)="targetRoleType = 'custom'"
                        class="flex-1 py-1.5 rounded-lg text-xs font-medium border"
                        [class.bg-indigo-600]="targetRoleType === 'custom'"
                        [class.text-white]="targetRoleType === 'custom'"
                        [class.border-indigo-600]="targetRoleType === 'custom'"
                        [class.border-slate-300]="targetRoleType !== 'custom'"
                    >
                        {{ 'staffRbac.requestDialog.customRoles' | transloco }}
                    </button>
                </div>
            }

            @if (targetRoleType === 'system') {
                <div>
                    <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                        {{ 'staffRbac.requestDialog.selectRole' | transloco }}
                    </label>
                    <mat-select [(ngModel)]="targetSystemRole" class="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm bg-white dark:bg-slate-900">
                        @for (r of systemRoles; track r.slug) {
                            <mat-option [value]="r.slug">{{ r.nameKey | transloco }}</mat-option>
                        }
                    </mat-select>
                </div>
            } @else {
                <div>
                    <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                        {{ 'staffRbac.requestDialog.selectCustomRole' | transloco }}
                    </label>
                    <mat-select [(ngModel)]="targetCustomRoleId" class="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm bg-white dark:bg-slate-900">
                        @for (cr of customRoles; track cr._id) {
                            <mat-option [value]="cr._id">{{ cr.name }}</mat-option>
                        }
                    </mat-select>
                </div>
            }
        }

        @if (mode === 'budget_increase') {
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                    <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                        {{ 'staffRbac.requestDialog.boostAmountUsd' | transloco }}
                    </label>
                    <input
                        type="number"
                        min="1"
                        step="10"
                        [(ngModel)]="requestedBoostAmount"
                        class="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white"
                    />
                </div>
                <div>
                    <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                        {{ 'staffRbac.requestDialog.boostMode' | transloco }}
                    </label>
                    <mat-select [(ngModel)]="boostMode" class="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm bg-white dark:bg-slate-900">
                        <mat-option value="one_time">{{ 'staffRbac.budget.oneTimeThisMonth' | transloco }}</mat-option>
                        <mat-option value="recurring">{{ 'staffRbac.budget.recurringMonthly' | transloco }}</mat-option>
                    </mat-select>
                </div>
            </div>
        }

        <div>
            <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                {{ 'staffRbac.requestDialog.reasonLabel' | transloco }} <span class="text-rose-500">*</span>
            </label>
            <textarea
                rows="3"
                [(ngModel)]="reason"
                [placeholder]="'staffRbac.requestDialog.reasonPlaceholder' | transloco"
                class="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            ></textarea>
        </div>

        @if (errorMessage) {
            <div class="rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
                {{ errorMessage }}
            </div>
        }
    </div>

    <div class="mt-6 flex items-center justify-end gap-2">
        <button mat-button type="button" (click)="close()" [disabled]="submitting">
            {{ 'staffRbac.common.cancel' | transloco }}
        </button>
        <button
            mat-flat-button
            color="primary"
            type="button"
            (click)="submit()"
            [disabled]="submitting"
        >
            @if (submitting) {
                <mat-spinner diameter="16" class="inline-block mr-1.5"></mat-spinner>
            }
            {{ 'staffRbac.requestDialog.submitBtn' | transloco }}
        </button>
    </div>
</div>
` }]
  }], () => [{ type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RequestAccessDialogComponent, { className: "RequestAccessDialogComponent", filePath: "src/app/core/permissions/request-access-dialog/request-access-dialog.component.ts", lineNumber: 60 });
})();

// src/app/core/permissions/has-staff-permission.directive.ts
function parsePermissionTuple(entry) {
  if (typeof entry === "string") {
    const [resource, action] = entry.split(".");
    return [resource, action || "read"];
  }
  return [entry.resource, entry.action ?? "read"];
}
var HasStaffPermissionDirective = class _HasStaffPermissionDirective {
  set hasStaffPermission(value) {
    if (Array.isArray(value)) {
      this._checks.set(value.map((item) => parsePermissionTuple(item)));
    } else if (value) {
      this._checks.set([parsePermissionTuple(value)]);
    } else {
      this._checks.set([]);
    }
  }
  set hasStaffPermissionMode(mode) {
    this._mode.set(mode === "all" ? "all" : "any");
  }
  constructor() {
    this._templateRef = inject(TemplateRef);
    this._viewContainer = inject(ViewContainerRef);
    this._permService = inject(StaffPermissionService);
    this._checks = signal([]);
    this._mode = signal("any");
    this._rendered = false;
    effect(() => {
      this._permService.state();
      const checks = this._checks();
      const mode = this._mode();
      const allowed = checks.length === 0 ? true : mode === "all" ? checks.every(([r, a]) => this._permService.can(r, a ?? "read")) : checks.some(([r, a]) => this._permService.can(r, a ?? "read"));
      if (allowed && !this._rendered) {
        this._viewContainer.createEmbeddedView(this._templateRef);
        this._rendered = true;
      } else if (!allowed && this._rendered) {
        this._viewContainer.clear();
        this._rendered = false;
      }
    });
  }
  static {
    this.\u0275fac = function HasStaffPermissionDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _HasStaffPermissionDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _HasStaffPermissionDirective, selectors: [["", "hasStaffPermission", ""]], inputs: { hasStaffPermission: "hasStaffPermission", hasStaffPermissionMode: "hasStaffPermissionMode" } });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HasStaffPermissionDirective, [{
    type: Directive,
    args: [{
      selector: "[hasStaffPermission]",
      standalone: true
    }]
  }], () => [], { hasStaffPermission: [{
    type: Input
  }], hasStaffPermissionMode: [{
    type: Input
  }] });
})();
var DisableWithoutPermissionDirective = class _DisableWithoutPermissionDirective {
  set disableWithoutPermission(value) {
    this._tuple.set(value ? parsePermissionTuple(value) : null);
  }
  constructor() {
    this._permService = inject(StaffPermissionService);
    this._dialog = inject(MatDialog, { optional: true });
    this._snackBar = inject(MatSnackBar, { optional: true });
    this._transloco = inject(TranslocoService, { optional: true });
    this._el = inject(ElementRef);
    this._renderer = inject(Renderer2);
    this._destroyRef = inject(DestroyRef);
    this._tuple = signal(null);
    this._isRestricted = false;
    this._captureClickHandler = (event) => {
      this._handleRestrictedClick(event);
    };
    const nativeEl = this._el.nativeElement;
    nativeEl.addEventListener("click", this._captureClickHandler, true);
    this._destroyRef.onDestroy(() => {
      nativeEl.removeEventListener("click", this._captureClickHandler, true);
    });
    effect(() => {
      this._permService.state();
      const tuple = this._tuple();
      this._isRestricted = Boolean(tuple && !this._permService.can(tuple[0], tuple[1] ?? "read"));
      const el = this._el.nativeElement;
      if (this._isRestricted) {
        this._renderer.setAttribute(el, "aria-disabled", "true");
        this._renderer.setAttribute(el, "data-staff-locked", "true");
        this._renderer.addClass(el, "opacity-60");
        this._renderer.addClass(el, "cursor-not-allowed");
        const titleMsg = this._transloco?.translate("staffRbac.lockedActionTooltip") || "Requires elevated permission \u2014 click to request access";
        this._renderer.setAttribute(el, "title", titleMsg);
      } else {
        this._renderer.removeAttribute(el, "aria-disabled");
        this._renderer.removeAttribute(el, "data-staff-locked");
        this._renderer.removeClass(el, "opacity-60");
        this._renderer.removeClass(el, "cursor-not-allowed");
        this._renderer.removeAttribute(el, "title");
      }
    });
  }
  get lockedClass() {
    return this._isRestricted;
  }
  _handleRestrictedClick(event) {
    if (!this._isRestricted)
      return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const tuple = this._tuple();
    if (!tuple)
      return;
    if (!this._permService.canRequestResource(tuple[0]) || !this._dialog) {
      this._snackBar?.open(this._transloco?.translate("staffRbac.insufficientPermissionsToast") || "You do not have permission for this action.", void 0, { duration: 4e3 });
      return;
    }
    this._dialog.open(RequestAccessDialogComponent, {
      width: "520px",
      maxWidth: "95vw",
      data: {
        mode: "resource_access",
        resource: tuple[0],
        action: tuple[1] ?? "read"
      }
    });
  }
  static {
    this.\u0275fac = function DisableWithoutPermissionDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DisableWithoutPermissionDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _DisableWithoutPermissionDirective, selectors: [["", "disableWithoutPermission", ""]], hostVars: 2, hostBindings: function DisableWithoutPermissionDirective_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275classProp("staff-permission-locked", ctx.lockedClass);
      }
    }, inputs: { disableWithoutPermission: "disableWithoutPermission" } });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DisableWithoutPermissionDirective, [{
    type: Directive,
    args: [{
      selector: "[disableWithoutPermission]",
      standalone: true
    }]
  }], () => [], { disableWithoutPermission: [{
    type: Input
  }], lockedClass: [{
    type: HostBinding,
    args: ["class.staff-permission-locked"]
  }] });
})();

// src/app/core/permissions/staff-permission.guard.ts
var staffPermissionGuard = (route, state) => {
  const permService = inject(StaffPermissionService);
  const router = inject(Router);
  const requirement = route.data?.["permission"];
  if (!requirement)
    return true;
  if (!permService.isStaff()) {
    return true;
  }
  if (requirement.ownerOnly) {
    return router.createUrlTree(["/access-restricted"], {
      queryParams: {
        resource: requirement.resource || "workspaceSettings",
        action: "delete",
        ownerOnly: "1",
        from: state.url
      }
    });
  }
  if (requirement.any && requirement.any.length > 0) {
    const allowed = permService.canAny(requirement.any);
    if (allowed)
      return true;
    const [primaryResource, primaryAction = "read"] = requirement.any[0];
    return router.createUrlTree(["/access-restricted"], {
      queryParams: {
        resource: primaryResource,
        action: primaryAction,
        from: state.url
      }
    });
  }
  if (requirement.resource) {
    const action = requirement.action ?? "read";
    if (permService.can(requirement.resource, action)) {
      return true;
    }
    return router.createUrlTree(["/access-restricted"], {
      queryParams: {
        resource: requirement.resource,
        action,
        from: state.url
      }
    });
  }
  return true;
};

// src/app/core/permissions/team-filter-select/team-filter-select.component.ts
var _forTrack02 = ($index, $item) => $item._id;
function TeamFilterSelectComponent_Conditional_0_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 4)(1, "span", 5);
    \u0275\u0275element(2, "span", 6);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const team_r3 = ctx.$implicit;
    \u0275\u0275property("value", team_r3._id);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background-color", team_r3.color || "#6366f1");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(team_r3.name);
  }
}
function TeamFilterSelectComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-form-field", 0)(1, "mat-select", 1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275listener("selectionChange", function TeamFilterSelectComponent_Conditional_0_Template_mat_select_selectionChange_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.valueChange.emit($event.value));
    });
    \u0275\u0275elementStart(3, "mat-option", 2);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "mat-option", 3);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(9, TeamFilterSelectComponent_Conditional_0_For_10_Template, 5, 4, "mat-option", 4, _forTrack02);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r1.value());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 4, "staffRbac.members.subTeamColumn"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 6, "staffRbac.teams.filterAllTeams"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 8, "staffRbac.teams.filterUnassigned"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.teams());
  }
}
function extractProjectTeam(team, teams) {
  if (!team)
    return null;
  if (typeof team === "string") {
    const matched = teams?.find((t) => t._id === team);
    if (!matched)
      return null;
    return { _id: matched._id, name: matched.name, color: matched.color || "#6366f1" };
  }
  if (typeof team !== "object")
    return null;
  const ref = team;
  if (ref.name) {
    return {
      _id: ref._id,
      name: ref.name,
      color: ref.color || "#6366f1"
    };
  }
  if (ref._id) {
    const matched = teams?.find((t) => t._id === ref._id);
    if (matched)
      return { _id: matched._id, name: matched.name, color: matched.color || "#6366f1" };
  }
  return null;
}
var TeamFilterSelectComponent = class _TeamFilterSelectComponent {
  constructor() {
    this._perm = inject(StaffPermissionService);
    this._rbacApi = inject(StaffRbacApiService);
    this.value = input("");
    this.valueChange = output();
    this.teamsLoaded = output();
    this.canViewAllTeams = this._perm.canViewAllTeams;
    this.teams = signal([]);
  }
  ngOnInit() {
    if (!this.canViewAllTeams())
      return;
    this._rbacApi.listTeams().subscribe({
      next: (list) => {
        const normalized = Array.isArray(list) ? list : [];
        this.teams.set(normalized);
        this.teamsLoaded.emit(normalized);
      },
      error: () => {
        this.teams.set([]);
        this.teamsLoaded.emit([]);
      }
    });
  }
  static {
    this.\u0275fac = function TeamFilterSelectComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TeamFilterSelectComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TeamFilterSelectComponent, selectors: [["app-team-filter-select"]], inputs: { value: [1, "value"] }, outputs: { valueChange: "valueChange", teamsLoaded: "teamsLoaded" }, decls: 1, vars: 1, consts: [["appearance", "outline", "subscriptSizing", "dynamic", 1, "team-filter-field", "min-w-[200px]"], [3, "selectionChange", "value"], ["value", ""], ["value", "none"], [3, "value"], [1, "inline-flex", "items-center", "gap-2"], [1, "inline-block", "h-2", "w-2", "shrink-0", "rounded-full"]], template: function TeamFilterSelectComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, TeamFilterSelectComponent_Conditional_0_Template, 11, 10, "mat-form-field", 0);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.canViewAllTeams() && ctx.teams().length > 0 ? 0 : -1);
      }
    }, dependencies: [CommonModule, MatFormFieldModule, MatFormField, MatSelectModule, MatSelect, MatOption, MatIconModule, TranslocoModule, TranslocoPipe], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TeamFilterSelectComponent, [{
    type: Component,
    args: [{
      selector: "app-team-filter-select",
      standalone: true,
      imports: [CommonModule, MatFormFieldModule, MatSelectModule, MatIconModule, TranslocoModule],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `
        @if (canViewAllTeams() && teams().length > 0) {
            <mat-form-field
                appearance="outline"
                subscriptSizing="dynamic"
                class="team-filter-field min-w-[200px]"
            >
                <mat-select
                    [value]="value()"
                    (selectionChange)="valueChange.emit($event.value)"
                    [attr.aria-label]="'staffRbac.members.subTeamColumn' | transloco"
                >
                    <mat-option value="">{{ 'staffRbac.teams.filterAllTeams' | transloco }}</mat-option>
                    <mat-option value="none">{{ 'staffRbac.teams.filterUnassigned' | transloco }}</mat-option>
                    @for (team of teams(); track team._id) {
                        <mat-option [value]="team._id">
                            <span class="inline-flex items-center gap-2">
                                <span
                                    class="inline-block h-2 w-2 shrink-0 rounded-full"
                                    [style.backgroundColor]="team.color || '#6366f1'"
                                ></span>
                                <span>{{ team.name }}</span>
                            </span>
                        </mat-option>
                    }
                </mat-select>
            </mat-form-field>
        }
    `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TeamFilterSelectComponent, { className: "TeamFilterSelectComponent", filePath: "src/app/core/permissions/team-filter-select/team-filter-select.component.ts", lineNumber: 75 });
})();

export {
  RequestAccessDialogComponent,
  HasStaffPermissionDirective,
  staffPermissionGuard,
  extractProjectTeam,
  TeamFilterSelectComponent
};
//# sourceMappingURL=chunk-UZJNZTZO.js.map
