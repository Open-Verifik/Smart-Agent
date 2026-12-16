import {
  SmartAccessProjectsService
} from "./chunk-D2J7A7Z7.js";
import {
  resolveStaffSaveErrorMessage
} from "./chunk-L2EQFRY4.js";
import {
  SettingsService
} from "./chunk-LWMA7QLG.js";
import {
  DateTime
} from "./chunk-KEGR3TMU.js";
import {
  MatCheckbox,
  MatCheckboxModule
} from "./chunk-B2QXEJLA.js";
import "./chunk-ISZHKXZG.js";
import "./chunk-SQ3TT54P.js";
import "./chunk-J2FMUI47.js";
import {
  CountryService
} from "./chunk-XQDXYOXK.js";
import "./chunk-K65S2TGO.js";
import "./chunk-7F66QTAM.js";
import "./chunk-BTYSPUED.js";
import "./chunk-IA6ACO6P.js";
import "./chunk-LQZIFUC2.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-UEDUUJ4L.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-QDSYXO72.js";
import {
  MatSnackBar,
  MatSnackBarModule
} from "./chunk-HO2MG2BD.js";
import "./chunk-XEDYYBMH.js";
import "./chunk-SDA2GAT2.js";
import "./chunk-ZR4PLY7J.js";
import {
  StaffPermissionService
} from "./chunk-D2LQ7SSP.js";
import "./chunk-VSMCVSAC.js";
import "./chunk-M3252ONK.js";
import "./chunk-VI4P22AJ.js";
import "./chunk-QVB4GSRH.js";
import {
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-ZL5LUXBN.js";
import "./chunk-ZYJCHLOK.js";
import "./chunk-5ZLMNQ7X.js";
import "./chunk-HLKARXJJ.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgSelectMultipleOption
} from "./chunk-XSG62WKF.js";
import {
  TranslocoDirective,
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
  CommonModule,
  Component,
  finalize,
  forkJoin,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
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
  ɵɵproperty,
  ɵɵpureFunction2,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-QFOMXKRG.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-access/projects/project-staff/access-project-staff.component.ts
var _c0 = (a0, a1) => ({ current: a0, total: a1 });
var _forTrack0 = ($index, $item) => $item._id;
var _forTrack1 = ($index, $item) => $item.dialCode + $item.name;
function AccessProjectStaffComponent_ng_container_0_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.project().name);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, ctx_r0.loadError()));
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275element(1, "mat-progress-spinner", 10);
    \u0275\u0275elementEnd();
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const member_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.lastActiveDisplay(member_r3.lastActive), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.list.neverLoggedIn"), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const member_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.lastActiveDisplay(member_r3.lastActive), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.list.neverLoggedIn"), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const member_r3 = \u0275\u0275nextContext().$implicit;
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.staff.roles." + member_r3.role));
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Conditional_15_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const role_r6 = ctx.$implicit;
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275property("value", role_r6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.staff.roles." + role_r6));
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "select", 31);
    \u0275\u0275listener("change", function AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Conditional_15_Template_select_change_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const member_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.onMemberRoleChange(member_r3, $event));
    });
    \u0275\u0275repeaterCreate(1, AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Conditional_15_For_2_Template, 2, 2, "option", 32, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const member_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", member_r3.role)("disabled", ctx_r0.isUpdatingOrRemoving(member_r3));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.roles);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.staff.accepted"), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.staff.invited"), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Conditional_20_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const member_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.removeMember(member_r3));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const member_r3 = \u0275\u0275nextContext().$implicit;
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r0.isUpdatingOrRemoving(member_r3));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.staff.removeFromProject"), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "div", 21)(2, "div", 22);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "div", 23);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 24);
    \u0275\u0275template(8, AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Conditional_8_Template, 1, 1)(9, AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Conditional_9_Template, 1, 1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 25);
    \u0275\u0275template(11, AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Conditional_11_Template, 1, 1)(12, AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Conditional_12_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 26);
    \u0275\u0275template(14, AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Conditional_14_Template, 2, 1, "span")(15, AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Conditional_15_Template, 3, 2, "select", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 28);
    \u0275\u0275template(17, AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Conditional_17_Template, 1, 1)(18, AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Conditional_18_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 29);
    \u0275\u0275template(20, AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Conditional_20_Template, 2, 2, "button", 30);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const member_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.formatAcronym(member_r3.staff == null ? null : member_r3.staff.name));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(member_r3.staff == null ? null : member_r3.staff.name);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(member_r3.lastActive ? 8 : 9);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(member_r3.lastActive ? 11 : 12);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(!ctx_r0.canUpdateRole(member_r3) ? 14 : 15);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(member_r3.acceptedAt ? 17 : 18);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.canRemoveMember(member_r3) ? 20 : -1);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "p", 34);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 35);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.staff.noMembers"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.staff.noMembersHint"));
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-checkbox", 43);
    \u0275\u0275listener("change", function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_6_Template_mat_checkbox_change_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.selectAll());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275property("checked", ctx_r0.isAllSelected)("disabled", ctx_r0.saving())("indeterminate", !ctx_r0.isAllSelected && ctx_r0.hasSelectedStaff);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 40);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_For_16_For_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const role_r11 = ctx.$implicit;
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275property("value", role_r11);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.staff.roles." + role_r11));
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_For_16_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.staff.addToProject"), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_For_16_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-progress-spinner", 48);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_For_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 44)(1, "mat-checkbox", 45);
    \u0275\u0275listener("change", function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_For_16_Template_mat_checkbox_change_1_listener() {
      const staff_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.toggleSelection(staff_r10));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 21)(3, "div", 22);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div")(6, "div", 23);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 24);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 25);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 26)(13, "select", 31);
    \u0275\u0275listener("change", function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_For_16_Template_select_change_13_listener($event) {
      const staff_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.onInviteRoleChange(staff_r10, $event));
    });
    \u0275\u0275repeaterCreate(14, AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_For_16_For_15_Template, 2, 2, "option", 32, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 46)(17, "button", 47);
    \u0275\u0275listener("click", function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_For_16_Template_button_click_17_listener() {
      const staff_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.createMember(staff_r10));
    });
    \u0275\u0275template(18, AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_For_16_Conditional_18_Template, 1, 1)(19, AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_For_16_Conditional_19_Template, 1, 0, "mat-progress-spinner", 48);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const staff_r10 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("selected", staff_r10.selected);
    \u0275\u0275advance();
    \u0275\u0275property("checked", staff_r10.selected)("disabled", ctx_r0.isInviting(staff_r10) || ctx_r0.saving());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.formatAcronym(staff_r10.name));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(staff_r10.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(staff_r10.email);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(staff_r10.email);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", staff_r10.role || "viewer")("disabled", ctx_r0.isInviting(staff_r10) || ctx_r0.saving());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.roles);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !ctx_r0.canInvite() || ctx_r0.isInviting(staff_r10) || ctx_r0.saving());
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.isInviting(staff_r10) ? 18 : 19);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 42)(1, "button", 49);
    \u0275\u0275listener("click", function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_17_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.changePage(ctx_r0.currentPage() - 1));
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "chevron_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 50);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 49);
    \u0275\u0275listener("click", function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_17_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.changePage(ctx_r0.currentPage() + 1));
    });
    \u0275\u0275elementStart(7, "mat-icon");
    \u0275\u0275text(8, "chevron_right");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.currentPage() === 1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.staff.page", \u0275\u0275pureFunction2(3, _c0, ctx_r0.currentPage(), ctx_r0.totalPages)));
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.currentPage() === ctx_r0.totalPages);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_18_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "p", 34);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 35);
    \u0275\u0275text(4);
    \u0275\u0275elementStart(5, "a", 51);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.staff.noStaffAvailable"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.staff.noStaffAvailableHintBefore"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.staff.noStaffAvailableHintLink"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", t_r4("smartAccessProjects.staff.noStaffAvailableHintAfter"), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_18_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "p", 34);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 35);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.staff.noStaff"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.staff.noStaffHint"));
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_18_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275elementStart(1, "span", 71);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "span", 71);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementStart(7, "span", 71);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275text(9);
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(5).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", t_r4("settings.team.limit_info_1"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((ctx_r0.selectedSubscription == null ? null : ctx_r0.selectedSubscription.name) === "PyG" ? "PAYG" : ctx_r0.selectedSubscription == null ? null : ctx_r0.selectedSubscription.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("settings.team.limit_info_2"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.staffLimit);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("settings.team.limit_info_3"), " (");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r0.workspaceStaffCount, "/", ctx_r0.staffLimit, "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("settings.team.used"), ") ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_18_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r4("settings.team.no_plan_warning"), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_18_Conditional_2_For_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r14 = ctx.$implicit;
    \u0275\u0275property("value", c_r14.dialCode);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", c_r14.dialCode, " ", c_r14.name, "");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_18_Conditional_2_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r4("settings.team.save"), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_18_Conditional_2_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-progress-spinner", 48);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_18_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 52)(1, "p", 53);
    \u0275\u0275template(2, AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_18_Conditional_2_Conditional_2_Template, 10, 8)(3, AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_18_Conditional_2_Conditional_3_Template, 1, 1);
    \u0275\u0275elementStart(4, "a", 54);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "div", 55)(7, "h3", 56);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 57);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "label", 58);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "input", 59);
    \u0275\u0275elementStart(14, "label", 58);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "input", 60);
    \u0275\u0275elementStart(17, "div", 61)(18, "div")(19, "label", 58);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "select", 62);
    \u0275\u0275repeaterCreate(22, AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_18_Conditional_2_For_23_Template, 2, 3, "option", 32, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div")(25, "label", 58);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275element(27, "input", 63);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "label", 58);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "select", 64)(31, "option", 65);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "option", 66);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "option", 67);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "option", 68);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div", 69)(40, "button", 70);
    \u0275\u0275listener("click", function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_18_Conditional_2_Template_button_click_40_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r0 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r0.saveWorkspaceStaff());
    });
    \u0275\u0275template(41, AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_18_Conditional_2_Conditional_41_Template, 1, 1)(42, AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_18_Conditional_2_Conditional_42_Template, 1, 0, "mat-progress-spinner", 48);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("banner-ok", ctx_r0.hasSubscription && ctx_r0.canAddMoreWorkspaceStaff())("banner-warn", ctx_r0.hasSubscription && !ctx_r0.canAddMoreWorkspaceStaff())("banner-bad", !ctx_r0.hasSubscription);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.hasSubscription ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("settings.team.view_plans"));
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r0.workspaceStaffForm);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.staff.inlineWorkspaceTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.staff.inlineWorkspaceSubtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("settings.team.full_name"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("settings.team.email"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r4("settings.team.country_code"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.countryCodes);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("settings.team.phone"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("settings.team.role"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("settings.team.role_empleado"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("settings.team.role_contabilidad"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("settings.team.role_desarrollador"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("settings.team.role_administrador"));
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.isSavingWorkspaceStaff || ctx_r0.workspaceStaffForm.invalid || !ctx_r0.canAddMoreWorkspaceStaff());
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.isSavingWorkspaceStaff ? 41 : 42);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_18_Conditional_0_Template, 8, 4, "div", 17)(1, AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_18_Conditional_1_Template, 5, 2, "div", 17)(2, AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_18_Conditional_2_Template, 43, 22);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275conditional(ctx_r0.sortedMembers().length ? 0 : 1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.canInvite() && ctx_r0.canManageWorkspaceStaff() && ctx_r0.workspaceStaffContextLoaded ? 2 : -1);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 37);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "section", 11)(5, "div", 38);
    \u0275\u0275template(6, AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_6_Template, 1, 3, "mat-checkbox", 39)(7, AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_7_Template, 1, 0, "span", 40);
    \u0275\u0275elementStart(8, "span", 13);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 14);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 13);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "span", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(15, AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_For_16_Template, 20, 12, "div", 41, _forTrack0);
    \u0275\u0275template(17, AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_17_Template, 9, 6, "div", 42)(18, AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Conditional_18_Template, 3, 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.staff.inviteTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.staff.inviteSubtitle"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.staffs().length ? 6 : 7);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.staff.username"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.staff.email"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.staff.role"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.paginatedStaff());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.totalPages > 1 ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.staffs().length === 0 && !ctx_r0.loading() ? 18 : -1);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_18_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.staff.sendInvitations"), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_18_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-progress-spinner", 48);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 72);
    \u0275\u0275listener("click", function AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_18_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.createMembers());
    });
    \u0275\u0275template(1, AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_18_Conditional_1_Template, 1, 1)(2, AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_18_Conditional_2_Template, 1, 0, "mat-progress-spinner", 48);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r0.isSavingDisabled);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.saving() ? 1 : 2);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 11)(1, "div", 12)(2, "span", 13);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 14);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 13);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 13);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "span", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(11, AccessProjectStaffComponent_ng_container_0_Conditional_14_For_12_Template, 21, 7, "div", 16, _forTrack0);
    \u0275\u0275template(13, AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_13_Template, 5, 2, "div", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_14_Template, 19, 8);
    \u0275\u0275elementStart(15, "footer", 18)(16, "button", 19);
    \u0275\u0275listener("click", function AccessProjectStaffComponent_ng_container_0_Conditional_14_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.goBack());
    });
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275template(18, AccessProjectStaffComponent_ng_container_0_Conditional_14_Conditional_18_Template, 3, 2, "button", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.staff.username"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.staff.lastActive"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.staff.role"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.staff.invitation"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.sortedMembers());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r0.sortedMembers().length && !ctx_r0.loading() ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.canInvite() ? 14 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.staff.goBack"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.canInvite() ? 18 : -1);
  }
}
function AccessProjectStaffComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "div", 2)(3, "header", 3)(4, "div")(5, "h1", 4);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 5);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, AccessProjectStaffComponent_ng_container_0_Conditional_9_Template, 2, 1, "p", 6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "a", 7);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(12, AccessProjectStaffComponent_ng_container_0_Conditional_12_Template, 3, 3, "div", 8)(13, AccessProjectStaffComponent_ng_container_0_Conditional_13_Template, 2, 0, "div", 9)(14, AccessProjectStaffComponent_ng_container_0_Conditional_14_Template, 19, 8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    const t_r4 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.staff.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.staff.subtitle"));
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_4_0 = ctx_r0.project()) == null ? null : tmp_4_0.name) ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r0.docUrl(), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.staff.documentation"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.loadError() ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.loading() && !ctx_r0.projectMembers().length && !ctx_r0.staffs().length ? 13 : ctx_r0.project() ? 14 : -1);
  }
}
var AccessProjectStaffComponent = class _AccessProjectStaffComponent {
  constructor() {
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._projectsService = inject(SmartAccessProjectsService);
    this._settingsService = inject(SettingsService);
    this._formBuilder = inject(FormBuilder);
    this._countryService = inject(CountryService);
    this._snackBar = inject(MatSnackBar);
    this._transloco = inject(TranslocoService);
    this._permService = inject(StaffPermissionService);
    this.project = signal(null);
    this.projectMembers = signal([]);
    this.staffs = signal([]);
    this.loading = signal(true);
    this.loadError = signal(null);
    this.saving = signal(false);
    this.currentUserProjectMember = signal(null);
    this.currentPage = signal(1);
    this.itemsPerPage = 5;
    this.roles = ["viewer", "editor", "admin"];
    this.selectedStaffIdMap = {};
    this.countryCodes = [];
    this.workspaceStaffContextLoaded = false;
    this.hasSubscription = false;
    this.staffLimit = 0;
    this.workspaceStaffCount = 0;
    this.selectedSubscription = null;
    this.isSavingWorkspaceStaff = false;
    this._clientUser = null;
    this.countryCodes = this._countryService.countryDialCodes;
    this.workspaceStaffForm = this._formBuilder.group({
      name: ["", [Validators.required, Validators.minLength(2)]],
      email: ["", [Validators.required, Validators.email]],
      countryCode: ["+1"],
      phone: ["", [Validators.required, Validators.pattern(/^\d{8,15}$/)]],
      role: ["empleado"]
    });
  }
  ngOnInit() {
    this._clientUser = this._parseUser();
    const projectId = this._route.snapshot.paramMap.get("projectId");
    if (!projectId) {
      this._goToProjects();
      return;
    }
    this._projectsService.getProject(projectId).subscribe({
      next: (p) => {
        if (!p) {
          this.loadError.set("smartAccessProjects.projectNotFound");
          this.loading.set(false);
          return;
        }
        this.project.set(p);
        this._loadWorkspaceStaffLimits();
        this._loadMembers();
      },
      error: () => {
        this.loadError.set("smartAccessProjects.loadError");
        this.loading.set(false);
      }
    });
  }
  canManageWorkspaceStaff() {
    return this._permService.can("team", "create");
  }
  canAddMoreWorkspaceStaff() {
    if (!this.hasSubscription || this.staffLimit === 0)
      return false;
    return this.workspaceStaffCount < this.staffLimit;
  }
  saveWorkspaceStaff() {
    if (this.workspaceStaffForm.invalid || this.isSavingWorkspaceStaff)
      return;
    if (!this.canAddMoreWorkspaceStaff()) {
      this._snackBar.open(this._transloco.translate("settings.team.limit_reached"), void 0, { duration: 4e3 });
      return;
    }
    const clientId = this._clientId(this.project());
    if (!clientId)
      return;
    this.isSavingWorkspaceStaff = true;
    const formValue = this.workspaceStaffForm.value;
    const payload = {
      name: formValue.name,
      email: formValue.email,
      countryCode: formValue.countryCode,
      phone: String(formValue.phone),
      role: formValue.role,
      client: clientId
    };
    this._settingsService.createStaff(payload).pipe(finalize(() => {
      this.isSavingWorkspaceStaff = false;
    })).subscribe({
      next: () => {
        this._snackBar.open(this._transloco.translate("settings.team.save_success"), void 0, { duration: 3e3 });
        this.workspaceStaffForm.reset({
          name: "",
          email: "",
          countryCode: "+1",
          phone: "",
          role: "empleado"
        });
        this._loadWorkspaceStaffLimits();
        this._loadMembers();
      },
      error: (error) => {
        const message = resolveStaffSaveErrorMessage(error, (key) => this._transloco.translate(key));
        this._snackBar.open(message, void 0, { duration: 5e3 });
      }
    });
  }
  get isCurrentUserMemberAdminOrOwner() {
    if (!this._permService.isStaff())
      return true;
    const m = this.currentUserProjectMember();
    return m?.role === "admin" || m?.role === "owner" || this._permService.can("smartAccess", "update");
  }
  get hasSelectedStaff() {
    return Object.keys(this.selectedStaffIdMap).length > 0;
  }
  get isAllSelected() {
    const s = this.staffs();
    return s.length > 0 && s.length === Object.keys(this.selectedStaffIdMap).length;
  }
  get isSavingDisabled() {
    return !this.hasSelectedStaff || this.saving();
  }
  paginatedStaff() {
    const s = this.staffs();
    const page = this.currentPage();
    return s.slice((page - 1) * this.itemsPerPage, page * this.itemsPerPage);
  }
  sortedMembers() {
    const list = [...this.projectMembers()];
    return list.sort((a, b) => {
      if (a.role === "owner")
        return -1;
      if (b.role === "owner")
        return 1;
      const tb = DateTime.fromISO(String(b.lastActive || "")).toMillis();
      const ta = DateTime.fromISO(String(a.lastActive || "")).toMillis();
      return tb - ta;
    });
  }
  get totalPages() {
    return Math.ceil(this.staffs().length / this.itemsPerPage) || 0;
  }
  docUrl() {
    const lang = this._transloco.getActiveLang();
    const useEn = lang === "fr" || lang !== "es";
    return useEn ? "https://docs.verifik.co/team-and-access/overview-and-roles" : "https://docs.verifik.co/verifik-es/team-and-access/overview-and-roles";
  }
  canInvite() {
    return this.isCurrentUserMemberAdminOrOwner;
  }
  canRemoveMember(member) {
    return !this.isOwner(member) && this.isCurrentUserMemberAdminOrOwner;
  }
  canUpdateRole(member) {
    return !this.isOwner(member) && this.isCurrentUserMemberAdminOrOwner;
  }
  isOwner(member) {
    return member.role === "owner";
  }
  isInviting(staff) {
    return !!staff.saving;
  }
  isUpdatingOrRemoving(member) {
    return !!member.saving || !!member.removing;
  }
  formatAcronym(name) {
    if (!name?.trim())
      return "?";
    const matches = name.match(/\b(\w)/g);
    return matches?.slice(0, 2).join("").toUpperCase() ?? "?";
  }
  lastActiveDisplay(date) {
    if (!date)
      return "";
    const dt = DateTime.fromISO(date);
    if (!dt.isValid)
      return "";
    return dt.toRelative() ?? "";
  }
  goBack() {
    const id = this.project()?._id;
    if (id) {
      this._router.navigate(["/smart-access/projects"]);
      return;
    }
    this._goToProjects();
  }
  changePage(page) {
    this.currentPage.set(page);
  }
  selectAll() {
    const staffList = this.staffs();
    if (this.isAllSelected) {
      this.selectedStaffIdMap = {};
      staffList.forEach((st) => {
        st.selected = false;
      });
      this.staffs.set([...staffList]);
      return;
    }
    this.selectedStaffIdMap = {};
    staffList.forEach((st) => {
      this.selectedStaffIdMap[st._id] = st;
      st.selected = true;
    });
    this.staffs.set([...staffList]);
  }
  toggleSelection(staff) {
    if (this.selectedStaffIdMap[staff._id]) {
      delete this.selectedStaffIdMap[staff._id];
    } else {
      this.selectedStaffIdMap[staff._id] = staff;
    }
    staff.selected = !staff.selected;
    this.staffs.set([...this.staffs()]);
  }
  createMember(staff) {
    if (staff.saving || this.saving())
      return void 0;
    const proj = this.project();
    const clientId = this._clientId(proj);
    if (!proj || !clientId)
      return void 0;
    staff.saving = true;
    this.staffs.set([...this.staffs()]);
    return this._projectsService.postProjectMember({
      client: clientId,
      project: proj._id,
      role: staff.role || "viewer",
      staff: staff._id
    }).subscribe({
      next: () => {
        staff.saving = false;
        this.selectedStaffIdMap = {};
        this._loadMembers();
      },
      error: () => {
        staff.saving = false;
        this.staffs.set([...this.staffs()]);
      }
    });
  }
  createMembers() {
    if (!this.hasSelectedStaff || this.saving())
      return;
    const proj = this.project();
    const clientId = this._clientId(proj);
    if (!proj || !clientId)
      return;
    this.saving.set(true);
    const observables = Object.values(this.selectedStaffIdMap).map((staff) => this._projectsService.postProjectMember({
      client: clientId,
      project: proj._id,
      role: staff.role || "viewer",
      staff: staff._id
    }));
    if (!observables.length) {
      this.saving.set(false);
      return;
    }
    forkJoin(observables).subscribe({
      next: () => {
        this.saving.set(false);
        this.selectedStaffIdMap = {};
        this._loadMembers();
      },
      error: () => {
        this.saving.set(false);
      }
    });
  }
  removeMember(member) {
    if (member.removing)
      return;
    member.removing = true;
    this.projectMembers.set([...this.projectMembers()]);
    this._projectsService.deleteProjectMember(member._id).subscribe({
      next: () => this._loadMembers(),
      error: () => {
        member.removing = false;
        this.projectMembers.set([...this.projectMembers()]);
      }
    });
  }
  updateRole(member, role) {
    if (member.saving || !this.isCurrentUserMemberAdminOrOwner)
      return;
    if (member.role === role)
      return;
    member.saving = true;
    this.projectMembers.set([...this.projectMembers()]);
    this._projectsService.updateProjectMember(member._id, { role }).subscribe({
      next: () => this._loadMembers(),
      error: () => {
        member.saving = false;
        this.projectMembers.set([...this.projectMembers()]);
      }
    });
  }
  onMemberRoleChange(member, event) {
    const value = event.target.value;
    this.updateRole(member, value);
  }
  onInviteRoleChange(staff, event) {
    staff.role = event.target.value;
    this.staffs.update((s) => [...s]);
  }
  _parseUser() {
    const raw = localStorage.getItem("verifik_account") || localStorage.getItem("user");
    if (!raw)
      return null;
    try {
      const parsed = JSON.parse(raw);
      return {
        _id: parsed._id,
        staff: parsed.staff || (parsed.isStaff ? parsed._id : void 0),
        role: parsed.canonicalRole || parsed.role
      };
    } catch {
      return null;
    }
  }
  _goToProjects() {
    this._router.navigate(["/smart-access/projects"]);
  }
  _clientId(project) {
    if (!project?.client)
      return null;
    return typeof project.client === "string" ? project.client : project.client._id;
  }
  _loadWorkspaceStaffLimits() {
    const clientId = this._clientId(this.project());
    if (!clientId || !this.canManageWorkspaceStaff()) {
      this.workspaceStaffContextLoaded = true;
      return;
    }
    forkJoin({
      sub: this._settingsService.getMySubscription(clientId),
      staff: this._settingsService.getStaff()
    }).pipe(finalize(() => {
      this.workspaceStaffContextLoaded = true;
    })).subscribe({
      next: ({ sub, staff }) => {
        this.workspaceStaffCount = staff?.data?.length ?? 0;
        if (sub?.data?.subscriptionPlan) {
          this.selectedSubscription = sub.data.subscriptionPlan;
          this.hasSubscription = true;
          const chairsAddon = this.selectedSubscription?.changesInPrices?.find((addon) => addon?.addOn === "chairs");
          this.staffLimit = chairsAddon?.count ?? 0;
        } else {
          this.selectedSubscription = { name: "PAYG" };
          this.hasSubscription = false;
          this.staffLimit = 0;
        }
      },
      error: () => {
        this.workspaceStaffCount = 0;
        this.selectedSubscription = { name: "PAYG" };
        this.hasSubscription = false;
        this.staffLimit = 0;
      }
    });
  }
  _loadMembers() {
    const proj = this.project();
    if (!proj)
      return;
    this.loading.set(true);
    this._projectsService.getProjectMembers(proj._id).subscribe({
      next: (rows) => {
        this._prepareProjectMembers(rows);
      },
      error: () => {
        this.loadError.set("smartAccessProjects.staff.loadMembersError");
        this.loading.set(false);
      }
    });
  }
  _prepareProjectMembers(projectMembers) {
    const proj = this.project();
    if (!proj)
      return;
    const members = [];
    const notIn = [];
    const hasProjectMembers = Array.isArray(projectMembers) && projectMembers.length > 0;
    let currentMember = this.currentUserProjectMember();
    if (hasProjectMembers) {
      for (const member of projectMembers) {
        if (!member.staff)
          continue;
        notIn.push(member.staff._id);
        if (this._clientUser?.staff && this._clientUser.staff === member.staff._id) {
          currentMember = member;
        }
        members.push(member);
      }
    }
    const client = proj.client && typeof proj.client !== "string" ? proj.client : null;
    if (client) {
      const ownerRow = {
        _id: "000000000000000000000001",
        lastActive: client.updatedAt,
        role: "owner",
        status: "joined",
        project: proj._id,
        client: client._id,
        acceptedAt: proj.createdAt ? new Date(proj.createdAt) : void 0,
        bannedAt: null,
        staff: {
          avatar: client.avatar,
          email: client.email,
          name: client.name,
          _id: client._id
        }
      };
      members.push(ownerRow);
      if (!this._clientUser?.staff) {
        currentMember = ownerRow;
      }
    }
    this.currentUserProjectMember.set(currentMember);
    this.projectMembers.set(members);
    const params = { where_status: "joined" };
    if (notIn.length) {
      params["notIn__id"] = notIn;
    }
    this._projectsService.getStaffList(params).subscribe({
      next: (result) => {
        const mapped = result.map((s) => __spreadProps(__spreadValues({}, s), {
          role: "viewer"
        }));
        this.staffs.set(mapped);
        this.currentPage.set(1);
        this.loading.set(false);
      },
      error: () => {
        this.loadError.set("smartAccessProjects.staff.loadStaffError");
        this.loading.set(false);
      }
    });
  }
  static {
    this.\u0275fac = function AccessProjectStaffComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AccessProjectStaffComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccessProjectStaffComponent, selectors: [["smart-access-project-staff"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "page"], [1, "inner"], [1, "hero"], [1, "title"], [1, "subtitle"], [1, "project-name"], ["target", "_blank", "rel", "noopener noreferrer", 1, "doc-link", 3, "href"], [1, "banner-error"], [1, "state-loading"], ["diameter", "40", "mode", "indeterminate"], [1, "panel"], [1, "table-head", "grid-row", "members-head"], [1, "th"], [1, "th", "hide-sm"], [1, "th", "th-actions"], [1, "grid-row", "data-row", "members-row"], [1, "empty-block"], [1, "footer-actions"], ["mat-stroked-button", "", "type", "button", 1, "btn-outline", 3, "click"], ["mat-flat-button", "", "color", "primary", "type", "button", 3, "disabled"], [1, "cell-user"], [1, "avatar"], [1, "name"], [1, "muted", "show-sm"], [1, "cell-muted", "hide-sm"], [1, "cell-role"], [1, "role-select", 3, "value", "disabled"], [1, "cell-invite"], [1, "cell-actions"], ["type", "button", 1, "link-danger", 3, "disabled"], [1, "role-select", 3, "change", "value", "disabled"], [3, "value"], ["type", "button", 1, "link-danger", 3, "click", "disabled"], [1, "empty-title"], [1, "empty-sub"], [1, "section-title"], [1, "section-sub"], [1, "table-head", "grid-row", "invite-head"], [1, "chk", 3, "checked", "disabled", "indeterminate"], [1, "chk-spacer"], [1, "grid-row", "invite-row", 3, "selected"], [1, "pager"], [1, "chk", 3, "change", "checked", "disabled", "indeterminate"], [1, "grid-row", "invite-row"], [1, "chk", 3, "change", "checked", "disabled"], [1, "cell-actions", "end"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "btn-add", 3, "click", "disabled"], ["diameter", "20", "mode", "indeterminate"], ["mat-icon-button", "", "type", "button", 3, "click", "disabled"], [1, "pager-label"], ["routerLink", "/settings/team", 1, "hint-here-link"], [1, "workspace-limit-banner"], [1, "workspace-limit-text"], ["routerLink", "/subscription-plans", 1, "workspace-limit-plans"], [1, "inline-workspace-form", 3, "formGroup"], [1, "inline-form-title"], [1, "inline-form-sub"], [1, "inline-label"], ["type", "text", "formControlName", "name", 1, "inline-input"], ["type", "email", "formControlName", "email", 1, "inline-input"], [1, "inline-grid-2"], ["formControlName", "countryCode", 1, "inline-select"], ["type", "tel", "formControlName", "phone", 1, "inline-input"], ["formControlName", "role", 1, "inline-select"], ["value", "empleado"], ["value", "contabilidad"], ["value", "desarrollador"], ["value", "administrador"], [1, "inline-form-actions"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "btn-submit-workspace", 3, "click", "disabled"], [1, "font-semibold"], ["mat-flat-button", "", "color", "primary", "type", "button", 3, "click", "disabled"]], template: function AccessProjectStaffComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, AccessProjectStaffComponent_ng_container_0_Template, 15, 7, "ng-container", 0);
      }
    }, dependencies: [
      CommonModule,
      RouterModule,
      RouterLink,
      ReactiveFormsModule,
      NgSelectOption,
      \u0275NgSelectMultipleOption,
      DefaultValueAccessor,
      SelectControlValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      FormGroupDirective,
      FormControlName,
      MatButtonModule,
      MatButton,
      MatIconButton,
      MatCheckboxModule,
      MatCheckbox,
      MatIconModule,
      MatIcon,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSnackBarModule,
      TranslocoModule,
      TranslocoDirective,
      TranslocoPipe
    ], styles: [`

[_nghost-%COMP%] {
  display: block;
}
.page[_ngcontent-%COMP%] {
  min-height: 100%;
  background: rgb(249, 250, 251);
}
.inner[_ngcontent-%COMP%] {
  max-width: 56rem;
  margin: 0 auto;
  padding: 2rem 1.25rem 3rem;
}
.hero[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
}
.title[_ngcontent-%COMP%] {
  margin: 0;
  font-size: 1.75rem;
  font-weight: 650;
  letter-spacing: -0.03em;
  color: rgb(17, 24, 39);
}
.subtitle[_ngcontent-%COMP%] {
  margin: 0.35rem 0 0;
  font-size: 0.95rem;
  color: rgb(107, 114, 128);
  line-height: 1.45;
  max-width: 40rem;
}
.project-name[_ngcontent-%COMP%] {
  margin: 0.5rem 0 0;
  font-size: 0.9rem;
  font-weight: 600;
  color: rgb(55, 65, 81);
}
.doc-link[_ngcontent-%COMP%] {
  font-size: 0.9rem;
  font-weight: 600;
  color: rgb(37, 99, 235);
  text-decoration: none;
  align-self: center;
}
.doc-link[_ngcontent-%COMP%]:hover {
  text-decoration: underline;
}
.banner-error[_ngcontent-%COMP%] {
  border-radius: 12px;
  border: 1px solid rgb(254, 202, 202);
  background: rgb(254, 242, 242);
  color: rgb(127, 29, 29);
  padding: 0.85rem 1rem;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}
.state-loading[_ngcontent-%COMP%] {
  display: flex;
  justify-content: center;
  padding: 3rem;
}
.panel[_ngcontent-%COMP%] {
  border: 1px solid rgb(229, 231, 235);
  border-radius: 16px;
  background: #fff;
  padding: 0.5rem 0 1rem;
  margin-bottom: 1.5rem;
}
.section-title[_ngcontent-%COMP%] {
  margin: 1.5rem 0 0.25rem;
  font-size: 1.1rem;
  font-weight: 650;
  color: rgb(17, 24, 39);
}
.section-sub[_ngcontent-%COMP%] {
  margin: 0 0 0.75rem;
  font-size: 0.9rem;
  color: rgb(107, 114, 128);
}
.grid-row[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.35rem;
  padding: 0.65rem 1rem;
  align-items: center;
}
@media (min-width: 768px) {
  .members-head[_ngcontent-%COMP%], 
   .members-row[_ngcontent-%COMP%] {
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr) minmax(5.5rem, auto);
  }
  .invite-head[_ngcontent-%COMP%], 
   .invite-row[_ngcontent-%COMP%] {
    grid-template-columns: auto minmax(0, 2fr) minmax(0, 1.5fr) minmax(0, 1fr) minmax(6.5rem, auto);
  }
}
.th[_ngcontent-%COMP%] {
  font-size: 0.72rem;
  font-weight: 650;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: rgb(107, 114, 128);
}
.th-actions[_ngcontent-%COMP%] {
  width: 2.5rem;
}
.hide-sm[_ngcontent-%COMP%] {
  display: none;
}
@media (min-width: 768px) {
  .hide-sm[_ngcontent-%COMP%] {
    display: block;
  }
  .show-sm[_ngcontent-%COMP%] {
    display: none;
  }
}
.data-row[_ngcontent-%COMP%], 
.invite-row[_ngcontent-%COMP%] {
  border-top: 1px solid rgb(243, 244, 246);
}
.invite-row.selected[_ngcontent-%COMP%] {
  background: rgb(249, 250, 251);
}
.cell-user[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  min-width: 0;
}
.avatar[_ngcontent-%COMP%] {
  width: 2rem;
  height: 2rem;
  border-radius: 999px;
  background:
    linear-gradient(
      135deg,
      rgb(59, 130, 246),
      rgb(37, 99, 235));
  color: #fff;
  font-size: 0.65rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.name[_ngcontent-%COMP%] {
  font-weight: 600;
  color: rgb(17, 24, 39);
  font-size: 0.9rem;
}
.muted[_ngcontent-%COMP%] {
  font-size: 0.8rem;
  color: rgb(107, 114, 128);
}
.cell-muted[_ngcontent-%COMP%] {
  font-size: 0.85rem;
  color: rgb(75, 85, 99);
}
.cell-role[_ngcontent-%COMP%] {
  font-size: 0.85rem;
}
.role-trigger[_ngcontent-%COMP%] {
  border: none;
  background: transparent;
  padding: 0.25rem 0;
  font: inherit;
  font-weight: 600;
  color: rgb(17, 24, 39);
  cursor: pointer;
  text-align: left;
}
.cell-invite[_ngcontent-%COMP%] {
  font-size: 0.85rem;
  color: rgb(75, 85, 99);
}
.cell-actions[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-end;
}
.cell-actions.end[_ngcontent-%COMP%] {
  justify-content: flex-end;
}
.chk[_ngcontent-%COMP%] {
  margin-right: 0.25rem;
}
.chk-spacer[_ngcontent-%COMP%] {
  width: 2.5rem;
}
.btn-add[_ngcontent-%COMP%] {
  border-radius: 999px;
}
.pager[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem;
}
.pager-label[_ngcontent-%COMP%] {
  font-size: 0.85rem;
  color: rgb(75, 85, 99);
}
.empty-block[_ngcontent-%COMP%] {
  padding: 1.5rem 1rem 0.5rem;
  text-align: center;
}
.empty-title[_ngcontent-%COMP%] {
  margin: 0;
  font-weight: 650;
  color: rgb(31, 41, 55);
}
.empty-sub[_ngcontent-%COMP%] {
  margin: 0.35rem 0 0;
  font-size: 0.9rem;
  color: rgb(107, 114, 128);
}
.hint-here-link[_ngcontent-%COMP%] {
  font-weight: 600;
  color: rgb(37, 99, 235);
  text-decoration: underline;
  text-underline-offset: 2px;
}
.hint-here-link[_ngcontent-%COMP%]:hover {
  color: rgb(29, 78, 216);
}
.empty-cta[_ngcontent-%COMP%] {
  display: flex;
  justify-content: center;
  padding-bottom: 1rem;
}
.footer-actions[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem;
  margin-top: 1rem;
}
.btn-outline[_ngcontent-%COMP%] {
  border-radius: 999px;
  border-color: rgb(17, 24, 39) !important;
  color: rgb(17, 24, 39) !important;
}
.role-select[_ngcontent-%COMP%] {
  max-width: 100%;
  border-radius: 8px;
  border: 1px solid rgb(229, 231, 235);
  padding: 0.35rem 0.5rem;
  font-size: 0.85rem;
  background: #fff;
  color: rgb(17, 24, 39);
}
.link-danger[_ngcontent-%COMP%] {
  border: none;
  background: none;
  padding: 0;
  font-size: 0.8rem;
  font-weight: 600;
  color: rgb(220, 38, 38);
  cursor: pointer;
  text-decoration: underline;
}
.link-danger[_ngcontent-%COMP%]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.workspace-limit-banner[_ngcontent-%COMP%] {
  margin: 0.75rem 1rem 1rem;
  padding: 0.85rem 1rem;
  border-radius: 12px;
  border: 1px solid rgb(229, 231, 235);
  font-size: 0.85rem;
  line-height: 1.45;
}
.workspace-limit-banner.banner-ok[_ngcontent-%COMP%] {
  background: rgb(239, 246, 255);
  border-color: rgb(191, 219, 254);
  color: rgb(30, 58, 138);
}
.workspace-limit-banner.banner-warn[_ngcontent-%COMP%] {
  background: rgb(255, 251, 235);
  border-color: rgb(253, 230, 138);
  color: rgb(120, 53, 15);
}
.workspace-limit-banner.banner-bad[_ngcontent-%COMP%] {
  background: rgb(254, 242, 242);
  border-color: rgb(254, 202, 202);
  color: rgb(127, 29, 29);
}
.workspace-limit-text[_ngcontent-%COMP%] {
  margin: 0;
}
.workspace-limit-plans[_ngcontent-%COMP%] {
  margin-left: 0.25rem;
  font-weight: 600;
  text-decoration: underline;
  color: inherit;
}
.inline-workspace-form[_ngcontent-%COMP%] {
  margin: 0 1rem 1.25rem;
  padding: 1rem 1.1rem 1.15rem;
  border-radius: 12px;
  border: 1px solid rgb(229, 231, 235);
  background: rgb(252, 252, 252);
}
.inline-form-title[_ngcontent-%COMP%] {
  margin: 0 0 0.35rem;
  font-size: 1rem;
  font-weight: 650;
  color: rgb(17, 24, 39);
}
.inline-form-sub[_ngcontent-%COMP%] {
  margin: 0 0 1rem;
  font-size: 0.85rem;
  color: rgb(107, 114, 128);
  line-height: 1.4;
}
.inline-label[_ngcontent-%COMP%] {
  display: block;
  margin: 0.65rem 0 0.25rem;
  font-size: 0.72rem;
  font-weight: 650;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: rgb(107, 114, 128);
}
.inline-input[_ngcontent-%COMP%], 
.inline-select[_ngcontent-%COMP%] {
  width: 100%;
  box-sizing: border-box;
  border-radius: 10px;
  border: 1px solid rgb(229, 231, 235);
  padding: 0.5rem 0.65rem;
  font-size: 0.9rem;
  background: #fff;
  color: rgb(17, 24, 39);
}
.inline-select[_ngcontent-%COMP%] {
  -webkit-appearance: none !important;
  -moz-appearance: none !important;
  appearance: none !important;
  cursor: pointer;
  padding-right: 2.25rem;
  padding-inline-end: 2.25rem;
  background-color: #fff;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 8l4 4 4-4'/%3E%3C/svg%3E");
  background-position: right 0.75rem center;
  background-repeat: no-repeat;
  background-size: 15px 15px;
}
.inline-select[_ngcontent-%COMP%]::picker-icon {
  display: none !important;
}
.inline-select[_ngcontent-%COMP%]::-ms-expand {
  display: none;
}
.inline-grid-2[_ngcontent-%COMP%] {
  display: grid;
  gap: 0.5rem 0.75rem;
}
@media (min-width: 640px) {
  .inline-grid-2[_ngcontent-%COMP%] {
    grid-template-columns: 1fr 1fr;
  }
}
.inline-form-actions[_ngcontent-%COMP%] {
  margin-top: 1rem;
}
.btn-submit-workspace[_ngcontent-%COMP%] {
  border-radius: 999px;
  width: 100%;
}
@media (min-width: 480px) {
  .btn-submit-workspace[_ngcontent-%COMP%] {
    width: auto;
    min-width: 8rem;
  }
}
/*# sourceMappingURL=access-project-staff.component.css.map */`] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccessProjectStaffComponent, [{
    type: Component,
    args: [{ selector: "smart-access-project-staff", standalone: true, imports: [
      CommonModule,
      RouterModule,
      ReactiveFormsModule,
      MatButtonModule,
      MatCheckboxModule,
      MatIconModule,
      MatProgressSpinnerModule,
      MatSnackBarModule,
      TranslocoModule
    ], template: `<ng-container *transloco="let t">
    <div class="page">
        <div class="inner">
            <header class="hero">
                <div>
                    <h1 class="title">{{ t('smartAccessProjects.staff.title') }}</h1>
                    <p class="subtitle">{{ t('smartAccessProjects.staff.subtitle') }}</p>
                    @if (project()?.name) {
                        <p class="project-name">{{ project()!.name }}</p>
                    }
                </div>
                <a class="doc-link" [href]="docUrl()" target="_blank" rel="noopener noreferrer">
                    {{ t('smartAccessProjects.staff.documentation') }}
                </a>
            </header>

            @if (loadError()) {
                <div class="banner-error">{{ loadError()! | transloco }}</div>
            }

            @if (loading() && !projectMembers().length && !staffs().length) {
                <div class="state-loading">
                    <mat-progress-spinner diameter="40" mode="indeterminate"></mat-progress-spinner>
                </div>
            } @else if (project()) {
                <section class="panel">
                    <div class="table-head grid-row members-head">
                        <span class="th">{{ t('smartAccessProjects.staff.username') }}</span>
                        <span class="th hide-sm">{{ t('smartAccessProjects.staff.lastActive') }}</span>
                        <span class="th">{{ t('smartAccessProjects.staff.role') }}</span>
                        <span class="th">{{ t('smartAccessProjects.staff.invitation') }}</span>
                        <span class="th th-actions"></span>
                    </div>

                    @for (member of sortedMembers(); track member._id) {
                        <div class="grid-row data-row members-row">
                            <div class="cell-user">
                                <div class="avatar">{{ formatAcronym(member.staff?.name) }}</div>
                                <div>
                                    <div class="name">{{ member.staff?.name }}</div>
                                    <div class="muted show-sm">
                                        @if (member.lastActive) {
                                            {{ lastActiveDisplay(member.lastActive) }}
                                        } @else {
                                            {{ t('smartAccessProjects.list.neverLoggedIn') }}
                                        }
                                    </div>
                                </div>
                            </div>
                            <div class="cell-muted hide-sm">
                                @if (member.lastActive) {
                                    {{ lastActiveDisplay(member.lastActive) }}
                                } @else {
                                    {{ t('smartAccessProjects.list.neverLoggedIn') }}
                                }
                            </div>
                            <div class="cell-role">
                                @if (!canUpdateRole(member)) {
                                    <span>{{ t('smartAccessProjects.staff.roles.' + member.role) }}</span>
                                } @else {
                                    <select
                                        class="role-select"
                                        [value]="member.role"
                                        [disabled]="isUpdatingOrRemoving(member)"
                                        (change)="onMemberRoleChange(member, $event)"
                                    >
                                        @for (role of roles; track role) {
                                            <option [value]="role">{{ t('smartAccessProjects.staff.roles.' + role) }}</option>
                                        }
                                    </select>
                                }
                            </div>
                            <div class="cell-invite">
                                @if (member.acceptedAt) {
                                    {{ t('smartAccessProjects.staff.accepted') }}
                                } @else {
                                    {{ t('smartAccessProjects.staff.invited') }}
                                }
                            </div>
                            <div class="cell-actions">
                                @if (canRemoveMember(member)) {
                                    <button
                                        type="button"
                                        class="link-danger"
                                        [disabled]="isUpdatingOrRemoving(member)"
                                        (click)="removeMember(member)"
                                    >
                                        {{ t('smartAccessProjects.staff.removeFromProject') }}
                                    </button>
                                }
                            </div>
                        </div>
                    }

                    @if (!sortedMembers().length && !loading()) {
                        <div class="empty-block">
                            <p class="empty-title">{{ t('smartAccessProjects.staff.noMembers') }}</p>
                            <p class="empty-sub">{{ t('smartAccessProjects.staff.noMembersHint') }}</p>
                        </div>
                    }
                </section>

                @if (canInvite()) {
                    <h2 class="section-title">{{ t('smartAccessProjects.staff.inviteTitle') }}</h2>
                    <p class="section-sub">{{ t('smartAccessProjects.staff.inviteSubtitle') }}</p>

                    <section class="panel">
                        <div class="table-head grid-row invite-head">
                            @if (staffs().length) {
                                <mat-checkbox
                                    class="chk"
                                    [checked]="isAllSelected"
                                    [disabled]="saving()"
                                    [indeterminate]="!isAllSelected && hasSelectedStaff"
                                    (change)="selectAll()"
                                ></mat-checkbox>
                            } @else {
                                <span class="chk-spacer"></span>
                            }
                            <span class="th">{{ t('smartAccessProjects.staff.username') }}</span>
                            <span class="th hide-sm">{{ t('smartAccessProjects.staff.email') }}</span>
                            <span class="th">{{ t('smartAccessProjects.staff.role') }}</span>
                            <span class="th th-actions"></span>
                        </div>

                        @for (staff of paginatedStaff(); track staff._id) {
                            <div class="grid-row invite-row" [class.selected]="staff.selected">
                                <mat-checkbox
                                    class="chk"
                                    [checked]="staff.selected"
                                    [disabled]="isInviting(staff) || saving()"
                                    (change)="toggleSelection(staff)"
                                ></mat-checkbox>
                                <div class="cell-user">
                                    <div class="avatar">{{ formatAcronym(staff.name) }}</div>
                                    <div>
                                        <div class="name">{{ staff.name }}</div>
                                        <div class="muted show-sm">{{ staff.email }}</div>
                                    </div>
                                </div>
                                <div class="cell-muted hide-sm">{{ staff.email }}</div>
                                <div class="cell-role">
                                    <select
                                        class="role-select"
                                        [value]="staff.role || 'viewer'"
                                        [disabled]="isInviting(staff) || saving()"
                                        (change)="onInviteRoleChange(staff, $event)"
                                    >
                                        @for (role of roles; track role) {
                                            <option [value]="role">{{ t('smartAccessProjects.staff.roles.' + role) }}</option>
                                        }
                                    </select>
                                </div>
                                <div class="cell-actions end">
                                    <button
                                        mat-flat-button
                                        color="primary"
                                        type="button"
                                        class="btn-add"
                                        [disabled]="!canInvite() || isInviting(staff) || saving()"
                                        (click)="createMember(staff)"
                                    >
                                        @if (!isInviting(staff)) {
                                            {{ t('smartAccessProjects.staff.addToProject') }}
                                        } @else {
                                            <mat-progress-spinner diameter="20" mode="indeterminate"></mat-progress-spinner>
                                        }
                                    </button>
                                </div>
                            </div>
                        }

                        @if (totalPages > 1) {
                            <div class="pager">
                                <button mat-icon-button type="button" [disabled]="currentPage() === 1" (click)="changePage(currentPage() - 1)">
                                    <mat-icon>chevron_left</mat-icon>
                                </button>
                                <span class="pager-label">{{ t('smartAccessProjects.staff.page', { current: currentPage(), total: totalPages }) }}</span>
                                <button
                                    mat-icon-button
                                    type="button"
                                    [disabled]="currentPage() === totalPages"
                                    (click)="changePage(currentPage() + 1)"
                                >
                                    <mat-icon>chevron_right</mat-icon>
                                </button>
                            </div>
                        }

                        @if (staffs().length === 0 && !loading()) {
                            @if (sortedMembers().length) {
                                <div class="empty-block">
                                    <p class="empty-title">{{ t('smartAccessProjects.staff.noStaffAvailable') }}</p>
                                    <p class="empty-sub">
                                        {{ t('smartAccessProjects.staff.noStaffAvailableHintBefore') }}
                                        <a routerLink="/settings/team" class="hint-here-link">{{
                                            t('smartAccessProjects.staff.noStaffAvailableHintLink')
                                        }}</a>{{ t('smartAccessProjects.staff.noStaffAvailableHintAfter') }}
                                    </p>
                                </div>
                            } @else {
                                <div class="empty-block">
                                    <p class="empty-title">{{ t('smartAccessProjects.staff.noStaff') }}</p>
                                    <p class="empty-sub">{{ t('smartAccessProjects.staff.noStaffHint') }}</p>
                                </div>
                            }

                            @if (canInvite() && canManageWorkspaceStaff() && workspaceStaffContextLoaded) {
                                <div
                                    class="workspace-limit-banner"
                                    [class.banner-ok]="hasSubscription && canAddMoreWorkspaceStaff()"
                                    [class.banner-warn]="hasSubscription && !canAddMoreWorkspaceStaff()"
                                    [class.banner-bad]="!hasSubscription"
                                >
                                    <p class="workspace-limit-text">
                                        @if (hasSubscription) {
                                            {{ t('settings.team.limit_info_1') }}
                                            <span class="font-semibold">{{
                                                selectedSubscription?.name === 'PyG' ? 'PAYG' : selectedSubscription?.name
                                            }}</span>
                                            {{ t('settings.team.limit_info_2') }}
                                            <span class="font-semibold">{{ staffLimit }}</span>
                                            {{ t('settings.team.limit_info_3') }}
                                            (<span class="font-semibold">{{ workspaceStaffCount }}/{{ staffLimit }}</span>
                                            {{ t('settings.team.used') }})
                                        } @else {
                                            {{ t('settings.team.no_plan_warning') }}
                                        }
                                        <a routerLink="/subscription-plans" class="workspace-limit-plans">{{
                                            t('settings.team.view_plans')
                                        }}</a>
                                    </p>
                                </div>

                                <div class="inline-workspace-form" [formGroup]="workspaceStaffForm">
                                    <h3 class="inline-form-title">{{ t('smartAccessProjects.staff.inlineWorkspaceTitle') }}</h3>
                                    <p class="inline-form-sub">{{ t('smartAccessProjects.staff.inlineWorkspaceSubtitle') }}</p>

                                    <label class="inline-label">{{ t('settings.team.full_name') }}</label>
                                    <input class="inline-input" type="text" formControlName="name" />

                                    <label class="inline-label">{{ t('settings.team.email') }}</label>
                                    <input class="inline-input" type="email" formControlName="email" />

                                    <div class="inline-grid-2">
                                        <div>
                                            <label class="inline-label">{{ t('settings.team.country_code') }}</label>
                                            <select class="inline-select" formControlName="countryCode">
                                                @for (c of countryCodes; track c.dialCode + c.name) {
                                                    <option [value]="c.dialCode">{{ c.dialCode }} {{ c.name }}</option>
                                                }
                                            </select>
                                        </div>
                                        <div>
                                            <label class="inline-label">{{ t('settings.team.phone') }}</label>
                                            <input class="inline-input" type="tel" formControlName="phone" />
                                        </div>
                                    </div>

                                    <label class="inline-label">{{ t('settings.team.role') }}</label>
                                    <select class="inline-select" formControlName="role">
                                        <option value="empleado">{{ t('settings.team.role_empleado') }}</option>
                                        <option value="contabilidad">{{ t('settings.team.role_contabilidad') }}</option>
                                        <option value="desarrollador">{{ t('settings.team.role_desarrollador') }}</option>
                                        <option value="administrador">{{ t('settings.team.role_administrador') }}</option>
                                    </select>

                                    <div class="inline-form-actions">
                                        <button
                                            mat-flat-button
                                            color="primary"
                                            type="button"
                                            class="btn-submit-workspace"
                                            [disabled]="
                                                isSavingWorkspaceStaff ||
                                                workspaceStaffForm.invalid ||
                                                !canAddMoreWorkspaceStaff()
                                            "
                                            (click)="saveWorkspaceStaff()"
                                        >
                                            @if (!isSavingWorkspaceStaff) {
                                                {{ t('settings.team.save') }}
                                            } @else {
                                                <mat-progress-spinner diameter="20" mode="indeterminate"></mat-progress-spinner>
                                            }
                                        </button>
                                    </div>
                                </div>
                            }
                        }
                    </section>
                }

                <footer class="footer-actions">
                    <button mat-stroked-button type="button" class="btn-outline" (click)="goBack()">
                        {{ t('smartAccessProjects.staff.goBack') }}
                    </button>
                    @if (canInvite()) {
                        <button
                            mat-flat-button
                            color="primary"
                            type="button"
                            [disabled]="isSavingDisabled"
                            (click)="createMembers()"
                        >
                            @if (!saving()) {
                                {{ t('smartAccessProjects.staff.sendInvitations') }}
                            } @else {
                                <mat-progress-spinner diameter="20" mode="indeterminate"></mat-progress-spinner>
                            }
                        </button>
                    }
                </footer>
            }
        </div>
    </div>
</ng-container>
`, styles: [`/* src/app/modules/smart-access/projects/project-staff/access-project-staff.component.scss */
:host {
  display: block;
}
.page {
  min-height: 100%;
  background: rgb(249, 250, 251);
}
.inner {
  max-width: 56rem;
  margin: 0 auto;
  padding: 2rem 1.25rem 3rem;
}
.hero {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
}
.title {
  margin: 0;
  font-size: 1.75rem;
  font-weight: 650;
  letter-spacing: -0.03em;
  color: rgb(17, 24, 39);
}
.subtitle {
  margin: 0.35rem 0 0;
  font-size: 0.95rem;
  color: rgb(107, 114, 128);
  line-height: 1.45;
  max-width: 40rem;
}
.project-name {
  margin: 0.5rem 0 0;
  font-size: 0.9rem;
  font-weight: 600;
  color: rgb(55, 65, 81);
}
.doc-link {
  font-size: 0.9rem;
  font-weight: 600;
  color: rgb(37, 99, 235);
  text-decoration: none;
  align-self: center;
}
.doc-link:hover {
  text-decoration: underline;
}
.banner-error {
  border-radius: 12px;
  border: 1px solid rgb(254, 202, 202);
  background: rgb(254, 242, 242);
  color: rgb(127, 29, 29);
  padding: 0.85rem 1rem;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}
.state-loading {
  display: flex;
  justify-content: center;
  padding: 3rem;
}
.panel {
  border: 1px solid rgb(229, 231, 235);
  border-radius: 16px;
  background: #fff;
  padding: 0.5rem 0 1rem;
  margin-bottom: 1.5rem;
}
.section-title {
  margin: 1.5rem 0 0.25rem;
  font-size: 1.1rem;
  font-weight: 650;
  color: rgb(17, 24, 39);
}
.section-sub {
  margin: 0 0 0.75rem;
  font-size: 0.9rem;
  color: rgb(107, 114, 128);
}
.grid-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.35rem;
  padding: 0.65rem 1rem;
  align-items: center;
}
@media (min-width: 768px) {
  .members-head,
  .members-row {
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr) minmax(5.5rem, auto);
  }
  .invite-head,
  .invite-row {
    grid-template-columns: auto minmax(0, 2fr) minmax(0, 1.5fr) minmax(0, 1fr) minmax(6.5rem, auto);
  }
}
.th {
  font-size: 0.72rem;
  font-weight: 650;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: rgb(107, 114, 128);
}
.th-actions {
  width: 2.5rem;
}
.hide-sm {
  display: none;
}
@media (min-width: 768px) {
  .hide-sm {
    display: block;
  }
  .show-sm {
    display: none;
  }
}
.data-row,
.invite-row {
  border-top: 1px solid rgb(243, 244, 246);
}
.invite-row.selected {
  background: rgb(249, 250, 251);
}
.cell-user {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  min-width: 0;
}
.avatar {
  width: 2rem;
  height: 2rem;
  border-radius: 999px;
  background:
    linear-gradient(
      135deg,
      rgb(59, 130, 246),
      rgb(37, 99, 235));
  color: #fff;
  font-size: 0.65rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.name {
  font-weight: 600;
  color: rgb(17, 24, 39);
  font-size: 0.9rem;
}
.muted {
  font-size: 0.8rem;
  color: rgb(107, 114, 128);
}
.cell-muted {
  font-size: 0.85rem;
  color: rgb(75, 85, 99);
}
.cell-role {
  font-size: 0.85rem;
}
.role-trigger {
  border: none;
  background: transparent;
  padding: 0.25rem 0;
  font: inherit;
  font-weight: 600;
  color: rgb(17, 24, 39);
  cursor: pointer;
  text-align: left;
}
.cell-invite {
  font-size: 0.85rem;
  color: rgb(75, 85, 99);
}
.cell-actions {
  display: flex;
  justify-content: flex-end;
}
.cell-actions.end {
  justify-content: flex-end;
}
.chk {
  margin-right: 0.25rem;
}
.chk-spacer {
  width: 2.5rem;
}
.btn-add {
  border-radius: 999px;
}
.pager {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem;
}
.pager-label {
  font-size: 0.85rem;
  color: rgb(75, 85, 99);
}
.empty-block {
  padding: 1.5rem 1rem 0.5rem;
  text-align: center;
}
.empty-title {
  margin: 0;
  font-weight: 650;
  color: rgb(31, 41, 55);
}
.empty-sub {
  margin: 0.35rem 0 0;
  font-size: 0.9rem;
  color: rgb(107, 114, 128);
}
.hint-here-link {
  font-weight: 600;
  color: rgb(37, 99, 235);
  text-decoration: underline;
  text-underline-offset: 2px;
}
.hint-here-link:hover {
  color: rgb(29, 78, 216);
}
.empty-cta {
  display: flex;
  justify-content: center;
  padding-bottom: 1rem;
}
.footer-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem;
  margin-top: 1rem;
}
.btn-outline {
  border-radius: 999px;
  border-color: rgb(17, 24, 39) !important;
  color: rgb(17, 24, 39) !important;
}
.role-select {
  max-width: 100%;
  border-radius: 8px;
  border: 1px solid rgb(229, 231, 235);
  padding: 0.35rem 0.5rem;
  font-size: 0.85rem;
  background: #fff;
  color: rgb(17, 24, 39);
}
.link-danger {
  border: none;
  background: none;
  padding: 0;
  font-size: 0.8rem;
  font-weight: 600;
  color: rgb(220, 38, 38);
  cursor: pointer;
  text-decoration: underline;
}
.link-danger:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.workspace-limit-banner {
  margin: 0.75rem 1rem 1rem;
  padding: 0.85rem 1rem;
  border-radius: 12px;
  border: 1px solid rgb(229, 231, 235);
  font-size: 0.85rem;
  line-height: 1.45;
}
.workspace-limit-banner.banner-ok {
  background: rgb(239, 246, 255);
  border-color: rgb(191, 219, 254);
  color: rgb(30, 58, 138);
}
.workspace-limit-banner.banner-warn {
  background: rgb(255, 251, 235);
  border-color: rgb(253, 230, 138);
  color: rgb(120, 53, 15);
}
.workspace-limit-banner.banner-bad {
  background: rgb(254, 242, 242);
  border-color: rgb(254, 202, 202);
  color: rgb(127, 29, 29);
}
.workspace-limit-text {
  margin: 0;
}
.workspace-limit-plans {
  margin-left: 0.25rem;
  font-weight: 600;
  text-decoration: underline;
  color: inherit;
}
.inline-workspace-form {
  margin: 0 1rem 1.25rem;
  padding: 1rem 1.1rem 1.15rem;
  border-radius: 12px;
  border: 1px solid rgb(229, 231, 235);
  background: rgb(252, 252, 252);
}
.inline-form-title {
  margin: 0 0 0.35rem;
  font-size: 1rem;
  font-weight: 650;
  color: rgb(17, 24, 39);
}
.inline-form-sub {
  margin: 0 0 1rem;
  font-size: 0.85rem;
  color: rgb(107, 114, 128);
  line-height: 1.4;
}
.inline-label {
  display: block;
  margin: 0.65rem 0 0.25rem;
  font-size: 0.72rem;
  font-weight: 650;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: rgb(107, 114, 128);
}
.inline-input,
.inline-select {
  width: 100%;
  box-sizing: border-box;
  border-radius: 10px;
  border: 1px solid rgb(229, 231, 235);
  padding: 0.5rem 0.65rem;
  font-size: 0.9rem;
  background: #fff;
  color: rgb(17, 24, 39);
}
.inline-select {
  -webkit-appearance: none !important;
  -moz-appearance: none !important;
  appearance: none !important;
  cursor: pointer;
  padding-right: 2.25rem;
  padding-inline-end: 2.25rem;
  background-color: #fff;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 8l4 4 4-4'/%3E%3C/svg%3E");
  background-position: right 0.75rem center;
  background-repeat: no-repeat;
  background-size: 15px 15px;
}
.inline-select::picker-icon {
  display: none !important;
}
.inline-select::-ms-expand {
  display: none;
}
.inline-grid-2 {
  display: grid;
  gap: 0.5rem 0.75rem;
}
@media (min-width: 640px) {
  .inline-grid-2 {
    grid-template-columns: 1fr 1fr;
  }
}
.inline-form-actions {
  margin-top: 1rem;
}
.btn-submit-workspace {
  border-radius: 999px;
  width: 100%;
}
@media (min-width: 480px) {
  .btn-submit-workspace {
    width: auto;
    min-width: 8rem;
  }
}
/*# sourceMappingURL=access-project-staff.component.css.map */
`] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccessProjectStaffComponent, { className: "AccessProjectStaffComponent", filePath: "src/app/modules/smart-access/projects/project-staff/access-project-staff.component.ts", lineNumber: 44 });
})();
export {
  AccessProjectStaffComponent
};
//# sourceMappingURL=chunk-42M3C5OT.js.map
