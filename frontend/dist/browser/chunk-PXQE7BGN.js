import {
  SmartEnrollProjectsService
} from "./chunk-5XQMMD3V.js";
import {
  resolveStaffSaveErrorMessage
} from "./chunk-L2EQFRY4.js";
import {
  SettingsService
} from "./chunk-YF57SMYB.js";
import {
  resolveDocsBaseUrl
} from "./chunk-DCUT7NRX.js";
import {
  MatCheckbox,
  MatCheckboxModule
} from "./chunk-WHLWPUT4.js";
import "./chunk-KEYNDOVH.js";
import {
  DateTime
} from "./chunk-MTXLDCTH.js";
import "./chunk-QDNISMRT.js";
import "./chunk-BMRKNOZU.js";
import {
  CountryService
} from "./chunk-EWT2CZE3.js";
import "./chunk-H7FI7BE5.js";
import "./chunk-X3UUREAC.js";
import "./chunk-NOINB7C5.js";
import "./chunk-CF4IDGAL.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  MinLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  ReactiveFormsModule,
  RequiredValidator,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-HJZ4SAGZ.js";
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
  MatSnackBar,
  MatSnackBarModule
} from "./chunk-HBAA5N5A.js";
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
} from "./chunk-6OLU52GS.js";
import "./chunk-PGNMFAPX.js";
import "./chunk-26JZGUXI.js";
import "./chunk-P3KVGDMC.js";
import {
  StaffPermissionService
} from "./chunk-PIXJR42P.js";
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
import "./chunk-DECLK5W6.js";
import "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
import {
  CommonModule,
  Component,
  NgClass,
  computed,
  finalize,
  forkJoin,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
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
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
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
} from "./chunk-H6CGBOPK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/projects/project-staff/project-staff.component.ts
var _c0 = (a0) => ["/smart-enroll/projects", a0];
var _c1 = (a0, a1) => ({ current: a0, total: a1 });
var _c2 = (a0, a1, a2) => ({ "border-indigo-200/80 bg-gradient-to-r from-indigo-50/90 via-blue-50/70 to-white text-indigo-950 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 dark:text-indigo-100": a0, "border-indigo-300/90 bg-gradient-to-r from-indigo-50 via-blue-50/80 to-white text-indigo-950 dark:border-indigo-800/70 dark:from-indigo-950/70 dark:via-slate-900 dark:to-zinc-900 dark:text-indigo-100": a1, "border-rose-200/80 bg-gradient-to-r from-rose-50/90 via-indigo-50/40 to-white text-rose-950 dark:border-rose-900/60 dark:from-rose-950/40 dark:via-indigo-950/20 dark:to-zinc-900 dark:text-rose-100": a2 });
var _c3 = (a0, a1) => ({ "text-indigo-600 dark:text-indigo-400": a0, "text-rose-600 dark:text-rose-400": a1 });
var _c4 = (a0, a1) => ({ "text-indigo-700 dark:text-indigo-300": a0, "text-rose-700 dark:text-rose-300": a1 });
var _forTrack0 = ($index, $item) => $item._id;
var _forTrack1 = ($index, $item) => $item.dialCode + $item.name;
function ProjectStaffComponent_ng_container_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-icon", 6);
    \u0275\u0275elementStart(1, "a", 23);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("svgIcon", "heroicons_solid:chevron-right");
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(3, _c0, ctx_r1.project()._id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.project().name || ctx_r1.project()._id, " ");
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.sortedMembers().length, " ");
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "mat-icon", 24);
    \u0275\u0275text(2, " error_outline ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 25);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, ctx_r1.loadError()), " ");
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275element(1, "mat-progress-spinner", 26);
    \u0275\u0275elementEnd();
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const member_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", member_r4.staff.email, " ");
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const member_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.lastActiveDisplay(member_r4.lastActive), " ");
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r5("smartEnrollProjects.list.neverLoggedIn"));
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 50);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const member_r4 = \u0275\u0275nextContext().$implicit;
    const t_r5 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.roles." + member_r4.role), " ");
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_14_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 58);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const role_r7 = ctx.$implicit;
    const t_r5 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275property("value", role_r7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.roles." + role_r7), " ");
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 51)(1, "select", 57);
    \u0275\u0275listener("change", function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_14_Template_select_change_1_listener($event) {
      \u0275\u0275restoreView(_r6);
      const member_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onMemberRoleChange(member_r4, $event));
    });
    \u0275\u0275repeaterCreate(2, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_14_For_3_Template, 2, 2, "option", 58, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-icon", 59);
    \u0275\u0275text(5, " expand_more ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const member_r4 = \u0275\u0275nextContext().$implicit;
    const t_r5 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("value", member_r4.role)("disabled", ctx_r1.isUpdatingOrRemoving(member_r4));
    \u0275\u0275attribute("aria-label", t_r5("smartEnrollProjects.staff.role") + ": " + ((member_r4.staff == null ? null : member_r4.staff.name) || ""));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.roles);
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 53);
    \u0275\u0275element(1, "span", 60);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.accepted"), " ");
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 54);
    \u0275\u0275element(1, "span", 61);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.invited"), " ");
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_19_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-progress-spinner", 63);
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_19_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 32);
    \u0275\u0275text(1, " person_remove ");
    \u0275\u0275elementEnd();
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 62);
    \u0275\u0275listener("click", function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_19_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const member_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.removeMember(member_r4));
    });
    \u0275\u0275template(1, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_19_Conditional_1_Template, 1, 0, "mat-progress-spinner", 63)(2, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_19_Conditional_2_Template, 2, 0, "mat-icon", 32);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const member_r4 = \u0275\u0275nextContext().$implicit;
    const t_r5 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.isUpdatingOrRemoving(member_r4));
    \u0275\u0275advance();
    \u0275\u0275conditional(member_r4.removing ? 1 : 2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r5("smartEnrollProjects.staff.removeFromProject"));
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 41)(1, "th", 42)(2, "div", 43)(3, "div", 44);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 13)(6, "div", 45);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_8_Template, 2, 1, "div", 46);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "td", 47);
    \u0275\u0275template(10, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_10_Template, 1, 1)(11, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_11_Template, 2, 1, "span", 48);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 49);
    \u0275\u0275template(13, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_13_Template, 2, 1, "span", 50)(14, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_14_Template, 6, 3, "div", 51);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td", 52);
    \u0275\u0275template(16, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_16_Template, 3, 1, "span", 53)(17, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_17_Template, 3, 1, "span", 54);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "td", 55);
    \u0275\u0275template(19, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Conditional_19_Template, 5, 3, "button", 56);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const member_r4 = ctx.$implicit;
    const t_r5 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatAcronym(member_r4.staff == null ? null : member_r4.staff.name), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", member_r4.staff == null ? null : member_r4.staff.name, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((member_r4.staff == null ? null : member_r4.staff.email) ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("data-label", t_r5("smartEnrollProjects.staff.lastActive"));
    \u0275\u0275advance();
    \u0275\u0275conditional(member_r4.lastActive ? 10 : 11);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("data-label", t_r5("smartEnrollProjects.staff.role"));
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.canUpdateRole(member_r4) ? 13 : 14);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("data-label", t_r5("smartEnrollProjects.staff.invitation"));
    \u0275\u0275advance();
    \u0275\u0275conditional(member_r4.acceptedAt ? 16 : 17);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.canRemoveMember(member_r4) ? 19 : -1);
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28)(1, "table", 34)(2, "thead", 35)(3, "tr")(4, "th", 36);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 37);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 37);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 37);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 38)(13, "span", 39);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(15, "tbody", 40);
    \u0275\u0275repeaterCreate(16, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_For_17_Template, 20, 10, "tr", 41, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.username"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.lastActive"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.role"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.invitation"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r5("smartEnrollProjects.staff.removeFromProject"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.sortedMembers());
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29)(1, "div", 64)(2, "mat-icon", 65);
    \u0275\u0275text(3, "group");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 66);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 67);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.noMembers"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.noMembersHint"), " ");
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_9_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 80);
    \u0275\u0275listener("click", function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_9_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.clearInviteSearch());
    });
    \u0275\u0275elementStart(1, "mat-icon", 19);
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275attribute("aria-label", t_r5("projectList.clearFilters"));
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "search", 73)(1, "div", 76)(2, "mat-icon", 77);
    \u0275\u0275text(3, " search ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 78);
    \u0275\u0275listener("input", function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_9_Template_input_input_4_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onInviteSearchChange($event.target.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_9_Conditional_5_Template, 3, 1, "button", 79);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r1.inviteSearch())("placeholder", t_r5("smartEnrollProjects.staff.username") + " / " + t_r5("smartEnrollProjects.staff.email"));
    \u0275\u0275attribute("aria-label", t_r5("smartEnrollProjects.staff.username") + " / " + t_r5("smartEnrollProjects.staff.email"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.inviteSearch() ? 5 : -1);
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_11_For_17_For_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 58);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const role_r14 = ctx.$implicit;
    const t_r5 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275property("value", role_r14);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.roles." + role_r14), " ");
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_11_For_17_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r5("smartEnrollProjects.staff.addToProject"));
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_11_For_17_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-progress-spinner", 93);
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_11_For_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 87)(1, "td", 88)(2, "mat-checkbox", 89);
    \u0275\u0275listener("change", function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_11_For_17_Template_mat_checkbox_change_2_listener() {
      const staff_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.toggleSelection(staff_r13));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "th", 90)(4, "div", 43)(5, "div", 44);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 13)(8, "div", 45);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(10, "td", 91);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 49)(13, "div", 51)(14, "select", 57);
    \u0275\u0275listener("change", function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_11_For_17_Template_select_change_14_listener($event) {
      const staff_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.onInviteRoleChange(staff_r13, $event));
    });
    \u0275\u0275repeaterCreate(15, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_11_For_17_For_16_Template, 2, 2, "option", 58, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "mat-icon", 59);
    \u0275\u0275text(18, " expand_more ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "td", 55)(20, "button", 92);
    \u0275\u0275listener("click", function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_11_For_17_Template_button_click_20_listener() {
      const staff_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.createMember(staff_r13));
    });
    \u0275\u0275template(21, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_11_For_17_Conditional_21_Template, 2, 1, "span")(22, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_11_For_17_Conditional_22_Template, 1, 0, "mat-progress-spinner", 93);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const staff_r13 = ctx.$implicit;
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("is-selected", staff_r13.selected);
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", staff_r13.selected)("disabled", ctx_r1.isInviting(staff_r13) || ctx_r1.saving());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatAcronym(staff_r13.name), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", staff_r13.name, " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("data-label", t_r5("smartEnrollProjects.staff.email"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", staff_r13.email, " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("data-label", t_r5("smartEnrollProjects.staff.role"));
    \u0275\u0275advance(2);
    \u0275\u0275property("value", staff_r13.role || "viewer")("disabled", ctx_r1.isInviting(staff_r13) || ctx_r1.saving());
    \u0275\u0275attribute("aria-label", t_r5("smartEnrollProjects.staff.role") + ": " + (staff_r13.name || ""));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.roles);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", !ctx_r1.canInvite() || ctx_r1.isInviting(staff_r13) || ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.isInviting(staff_r13) ? 21 : 22);
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_11_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 86)(1, "span", 94);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 95)(4, "button", 96);
    \u0275\u0275listener("click", function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_11_Conditional_18_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.changePage(ctx_r1.currentPage() - 1));
    });
    \u0275\u0275elementStart(5, "mat-icon", 32);
    \u0275\u0275text(6, "chevron_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 96);
    \u0275\u0275listener("click", function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_11_Conditional_18_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.changePage(ctx_r1.currentPage() + 1));
    });
    \u0275\u0275elementStart(8, "mat-icon", 32);
    \u0275\u0275text(9, "chevron_right");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.page", \u0275\u0275pureFunction2(3, _c1, ctx_r1.currentPage(), ctx_r1.totalPages)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.currentPage() === 1);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.currentPage() === ctx_r1.totalPages);
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 81)(1, "table", 82)(2, "thead", 35)(3, "tr")(4, "th", 83)(5, "mat-checkbox", 84);
    \u0275\u0275listener("change", function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_11_Template_mat_checkbox_change_5_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.selectAll());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "th", 37);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 37);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 37);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 38)(13, "span", 39);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(15, "tbody", 40);
    \u0275\u0275repeaterCreate(16, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_11_For_17_Template, 23, 14, "tr", 85, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(18, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_11_Conditional_18_Template, 10, 6, "div", 86);
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("checked", ctx_r1.isAllSelected)("disabled", ctx_r1.saving())("indeterminate", !ctx_r1.isAllSelected && ctx_r1.hasSelectedFilteredStaff);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.username"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.email"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.role"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r5("smartEnrollProjects.staff.addToProject"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.paginatedStaff());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.totalPages > 1 ? 18 : -1);
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 75)(1, "p", 66);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 97)(4, "button", 98);
    \u0275\u0275listener("click", function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_12_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.clearInviteSearch());
    });
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.noStaffAvailable"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("projectList.clearFilters"), " ");
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_13_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 99)(1, "div", 64)(2, "mat-icon", 65);
    \u0275\u0275text(3, "person_add");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 66);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 67);
    \u0275\u0275text(7);
    \u0275\u0275elementStart(8, "a", 100);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.noStaffAvailable"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.noStaffAvailableHintBefore"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5("smartEnrollProjects.staff.noStaffAvailableHintLink"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", t_r5("smartEnrollProjects.staff.noStaffAvailableHintAfter"), " ");
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_13_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 99)(1, "div", 64)(2, "mat-icon", 65);
    \u0275\u0275text(3, "group_add");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 66);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 67);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.noStaff"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.noStaffHint"), " ");
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_13_Conditional_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275elementStart(1, "span", 130);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "span", 131);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementStart(7, "span", 131);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275text(9);
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(5).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.limit_info_1"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((ctx_r1.selectedSubscription == null ? null : ctx_r1.selectedSubscription.name) === "PyG" ? "PAYG" : ctx_r1.selectedSubscription == null ? null : ctx_r1.selectedSubscription.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.limit_info_2"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.staffLimit);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.limit_info_3"), " (");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r1.workspaceStaffCount, "/", ctx_r1.staffLimit, "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.used"), ") ");
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_13_Conditional_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.no_plan_warning"), " ");
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_13_Conditional_2_For_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 58);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r18 = ctx.$implicit;
    \u0275\u0275property("value", c_r18.dialCode);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", c_r18.dialCode, " ", c_r18.name, "");
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_13_Conditional_2_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r5("settings.team.save"));
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_13_Conditional_2_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-progress-spinner", 129);
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_13_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 101)(1, "mat-icon", 102);
    \u0275\u0275text(2, " info_outline ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 103);
    \u0275\u0275template(4, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_13_Conditional_2_Conditional_4_Template, 10, 8)(5, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_13_Conditional_2_Conditional_5_Template, 1, 1);
    \u0275\u0275elementStart(6, "a", 104);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "form", 105);
    \u0275\u0275listener("ngSubmit", function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_13_Conditional_2_Template_form_ngSubmit_8_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.saveWorkspaceStaff());
    });
    \u0275\u0275elementStart(9, "h3", 106);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 107);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 108)(14, "div")(15, "label", 109);
    \u0275\u0275text(16);
    \u0275\u0275elementStart(17, "span", 110);
    \u0275\u0275text(18, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(19, "input", 111);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div")(21, "label", 112);
    \u0275\u0275text(22);
    \u0275\u0275elementStart(23, "span", 110);
    \u0275\u0275text(24, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(25, "input", 113);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div")(27, "label", 114);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div", 115)(30, "select", 116);
    \u0275\u0275repeaterCreate(31, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_13_Conditional_2_For_32_Template, 2, 3, "option", 58, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "mat-icon", 117);
    \u0275\u0275text(34, " expand_more ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(35, "div")(36, "label", 118);
    \u0275\u0275text(37);
    \u0275\u0275elementStart(38, "span", 110);
    \u0275\u0275text(39, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(40, "input", 119);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "div", 120)(42, "label", 121);
    \u0275\u0275text(43);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "div", 115)(45, "select", 122)(46, "option", 123);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "option", 124);
    \u0275\u0275text(49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "option", 125);
    \u0275\u0275text(51);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "option", 126);
    \u0275\u0275text(53);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(54, "mat-icon", 117);
    \u0275\u0275text(55, " expand_more ");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(56, "div", 127)(57, "button", 128);
    \u0275\u0275template(58, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_13_Conditional_2_Conditional_58_Template, 2, 1, "span")(59, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_13_Conditional_2_Conditional_59_Template, 1, 0, "mat-progress-spinner", 129);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_15_0;
    let tmp_17_0;
    let tmp_21_0;
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(22, _c2, ctx_r1.hasSubscription && ctx_r1.canAddMoreWorkspaceStaff(), ctx_r1.hasSubscription && !ctx_r1.canAddMoreWorkspaceStaff(), !ctx_r1.hasSubscription));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(26, _c3, ctx_r1.hasSubscription, !ctx_r1.hasSubscription));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.hasSubscription ? 4 : 5);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(29, _c4, ctx_r1.hasSubscription, !ctx_r1.hasSubscription));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r5("settings.team.view_plans"));
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.workspaceStaffForm);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.inlineWorkspaceTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.inlineWorkspaceSubtitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.full_name"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-invalid", ((tmp_15_0 = ctx_r1.workspaceStaffForm.get("name")) == null ? null : tmp_15_0.touched) && ((tmp_15_0 = ctx_r1.workspaceStaffForm.get("name")) == null ? null : tmp_15_0.invalid) ? "true" : null);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.email"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-invalid", ((tmp_17_0 = ctx_r1.workspaceStaffForm.get("email")) == null ? null : tmp_17_0.touched) && ((tmp_17_0 = ctx_r1.workspaceStaffForm.get("email")) == null ? null : tmp_17_0.invalid) ? "true" : null);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.country_code"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.countryCodes);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.phone"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-invalid", ((tmp_21_0 = ctx_r1.workspaceStaffForm.get("phone")) == null ? null : tmp_21_0.touched) && ((tmp_21_0 = ctx_r1.workspaceStaffForm.get("phone")) == null ? null : tmp_21_0.invalid) ? "true" : null);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.role"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r5("settings.team.role_empleado"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.role_contabilidad"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.role_desarrollador"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.role_administrador"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.isSavingWorkspaceStaff || ctx_r1.workspaceStaffForm.invalid || !ctx_r1.canAddMoreWorkspaceStaff());
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.isSavingWorkspaceStaff ? 58 : 59);
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_13_Conditional_0_Template, 11, 4, "div", 99)(1, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_13_Conditional_1_Template, 8, 2, "div", 99)(2, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_13_Conditional_2_Template, 60, 32);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275conditional(ctx_r1.sortedMembers().length ? 0 : 1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.canInvite() && ctx_r1.canManageWorkspaceStaff() && ctx_r1.workspaceStaffContextLoaded ? 2 : -1);
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68)(1, "div", 13)(2, "div", 69)(3, "h2", 70);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 71);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "p", 72);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_9_Template, 6, 4, "search", 73);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "section", 74);
    \u0275\u0275template(11, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_11_Template, 19, 8)(12, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_12_Template, 6, 2, "div", 75)(13, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Conditional_13_Template, 3, 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.inviteTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.staffs().length, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.inviteSubtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.staffs().length > 3 ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.staffs().length > 0 && ctx_r1.filteredStaffs().length > 0 ? 11 : ctx_r1.staffs().length > 0 && ctx_r1.filteredStaffs().length === 0 ? 12 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.staffs().length === 0 && !ctx_r1.loading() ? 13 : -1);
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_10_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 133);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.selectedCount, " ");
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_10_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_10_Conditional_1_Conditional_2_Template, 2, 1, "span", 133);
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r5("smartEnrollProjects.staff.sendInvitations"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.selectedCount > 0 ? 2 : -1);
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_10_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-progress-spinner", 129);
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 132);
    \u0275\u0275listener("click", function ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.createMembers());
    });
    \u0275\u0275template(1, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_10_Conditional_1_Template, 3, 2)(2, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_10_Conditional_2_Template, 1, 0, "mat-progress-spinner", 129);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r1.isSavingDisabled);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.saving() ? 1 : 2);
  }
}
function ProjectStaffComponent_ng_container_0_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 27);
    \u0275\u0275template(1, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_1_Template, 18, 5, "div", 28)(2, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_2_Template, 8, 2, "div", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_3_Template, 14, 6);
    \u0275\u0275elementStart(4, "footer", 30)(5, "button", 31);
    \u0275\u0275listener("click", function ProjectStaffComponent_ng_container_0_Conditional_34_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goBack());
    });
    \u0275\u0275elementStart(6, "mat-icon", 32);
    \u0275\u0275text(7, "arrow_back");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, ProjectStaffComponent_ng_container_0_Conditional_34_Conditional_10_Template, 3, 2, "button", 33);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.sortedMembers().length > 0 ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.sortedMembers().length && !ctx_r1.loading() ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canInvite() ? 3 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r5("smartEnrollProjects.staff.goBack"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canInvite() ? 10 : -1);
  }
}
function ProjectStaffComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "header", 2)(3, "div", 3)(4, "nav", 4)(5, "a", 5);
    \u0275\u0275text(6, " Verifik ");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "mat-icon", 6);
    \u0275\u0275elementStart(8, "a", 7);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, ProjectStaffComponent_ng_container_0_Conditional_10_Template, 3, 5);
    \u0275\u0275element(11, "mat-icon", 6);
    \u0275\u0275elementStart(12, "span", 8);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 9)(15, "div", 10)(16, "button", 11);
    \u0275\u0275listener("click", function ProjectStaffComponent_ng_container_0_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goBack());
    });
    \u0275\u0275elementStart(17, "mat-icon", 12);
    \u0275\u0275text(18, "arrow_back");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 13)(20, "div", 14)(21, "h1", 15);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, ProjectStaffComponent_ng_container_0_Conditional_23_Template, 2, 1, "span", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "p", 17);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "a", 18)(27, "span");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "mat-icon", 19);
    \u0275\u0275text(30, "north_east");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(31, "main", 20);
    \u0275\u0275template(32, ProjectStaffComponent_ng_container_0_Conditional_32_Template, 6, 3, "div", 21)(33, ProjectStaffComponent_ng_container_0_Conditional_33_Template, 2, 0, "div", 22)(34, ProjectStaffComponent_ng_container_0_Conditional_34_Template, 11, 5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275property("svgIcon", "heroicons_solid:chevron-right");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("nav.smart_enroll"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.project() ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("svgIcon", "heroicons_solid:chevron-right");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.title"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", t_r5("smartEnrollProjects.staff.goBack"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.title"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.sortedMembers().length > 0 ? 23 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.staff.subtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r1.docUrl(), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5("smartEnrollProjects.staff.documentation"));
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.loadError() ? 32 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loading() && !ctx_r1.projectMembers().length && !ctx_r1.staffs().length ? 33 : ctx_r1.project() ? 34 : -1);
  }
}
var ProjectStaffComponent = class _ProjectStaffComponent {
  constructor() {
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._projectsService = inject(SmartEnrollProjectsService);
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
    this.inviteSearch = signal("");
    this.filteredStaffs = computed(() => {
      const list = this.staffs();
      const query = this.inviteSearch().trim().toLowerCase();
      if (!query)
        return list;
      return list.filter((st) => (st.name ?? "").toLowerCase().includes(query) || (st.email ?? "").toLowerCase().includes(query));
    });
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
          this.loadError.set("smartEnrollProjects.projectNotFound");
          this.loading.set(false);
          return;
        }
        this.project.set(p);
        this._loadWorkspaceStaffLimits();
        this._loadMembers();
      },
      error: () => {
        this.loadError.set("smartEnrollProjects.loadError");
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
    return m?.role === "admin" || m?.role === "owner" || this._permService.can("smartEnrollProjects", "update");
  }
  get selectedCount() {
    return Object.keys(this.selectedStaffIdMap).length;
  }
  get hasSelectedStaff() {
    return this.selectedCount > 0;
  }
  get hasSelectedFilteredStaff() {
    return this.filteredStaffs().some((st) => !!this.selectedStaffIdMap[st._id]);
  }
  get isAllSelected() {
    const s = this.filteredStaffs();
    return s.length > 0 && s.every((st) => !!this.selectedStaffIdMap[st._id]);
  }
  get isSavingDisabled() {
    return !this.hasSelectedStaff || this.saving();
  }
  paginatedStaff() {
    const s = this.filteredStaffs();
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
    return Math.ceil(this.filteredStaffs().length / this.itemsPerPage) || 0;
  }
  docUrl() {
    const lang = this._transloco.getActiveLang();
    const useEn = lang === "fr" || lang !== "es";
    const base = resolveDocsBaseUrl();
    return useEn ? `${base}/team-and-access/overview-and-roles` : `${base}/verifik-es/team-and-access/overview-and-roles`;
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
    return dt.setLocale(this._transloco.getActiveLang() || "en").toRelative() ?? "";
  }
  goBack() {
    const id = this.project()?._id;
    if (id) {
      this._router.navigate(["/smart-enroll/projects"]);
      return;
    }
    this._goToProjects();
  }
  changePage(page) {
    if (page < 1 || this.totalPages > 0 && page > this.totalPages)
      return;
    this.currentPage.set(page);
  }
  onInviteSearchChange(value) {
    this.inviteSearch.set(value);
    this.currentPage.set(1);
  }
  clearInviteSearch() {
    this.inviteSearch.set("");
    this.currentPage.set(1);
  }
  selectAll() {
    const target = this.filteredStaffs();
    if (this.isAllSelected) {
      target.forEach((st) => {
        delete this.selectedStaffIdMap[st._id];
        st.selected = false;
      });
      this.staffs.set([...this.staffs()]);
      return;
    }
    target.forEach((st) => {
      this.selectedStaffIdMap[st._id] = st;
      st.selected = true;
    });
    this.staffs.set([...this.staffs()]);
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
    this._router.navigate(["/smart-enroll/projects"]);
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
        this.loadError.set("smartEnrollProjects.staff.loadMembersError");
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
        this.loadError.set("smartEnrollProjects.staff.loadStaffError");
        this.loading.set(false);
      }
    });
  }
  static {
    this.\u0275fac = function ProjectStaffComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProjectStaffComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProjectStaffComponent, selectors: [["project-staff"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "flex", "min-h-full", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "border-b", "border-zinc-200/80", "bg-white", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "mx-auto", "w-full", "max-w-5xl", "px-5", "py-5", "md:px-8", "md:py-6"], ["aria-label", "Breadcrumb", 1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/chat", 1, "cursor-pointer", "text-zinc-500", "underline-offset-4", "transition-colors", "hover:text-zinc-950", "hover:underline", "dark:text-zinc-400", "dark:hover:text-zinc-50"], ["aria-hidden", "true", 1, "mx-1.5", "!h-3.5", "!w-3.5", "!text-[14px]", "text-zinc-400", "dark:text-zinc-600", 3, "svgIcon"], ["routerLink", "/smart-enroll/projects", 1, "cursor-pointer", "text-zinc-500", "underline-offset-4", "transition-colors", "hover:text-zinc-950", "hover:underline", "dark:text-zinc-400", "dark:hover:text-zinc-50"], ["aria-current", "page", 1, "font-semibold", "text-zinc-950", "dark:text-zinc-50"], [1, "mt-4", "flex", "flex-wrap", "items-start", "justify-between", "gap-4"], [1, "flex", "min-w-0", "flex-1", "items-start", "gap-3"], ["type", "button", 1, "mt-0.5", "inline-flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "text-zinc-600", "shadow-sm", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/20", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-300", "dark:hover:border-zinc-600", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-50", "dark:focus-visible:ring-zinc-100/20", 3, "click"], ["aria-hidden", "true", 1, "!h-[18px]", "!w-[18px]", "!text-[18px]"], [1, "min-w-0"], [1, "flex", "flex-wrap", "items-center", "gap-2.5"], ["id", "project-staff-heading", 1, "text-2xl", "font-semibold", "tracking-tight", "text-zinc-950", "dark:text-zinc-50"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100", "px-2.5", "py-0.5", "text-xs", "font-semibold", "tabular-nums", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], [1, "mt-1", "max-w-2xl", "text-sm", "leading-relaxed", "text-zinc-500", "dark:text-zinc-400"], ["target", "_blank", "rel", "noopener noreferrer", 1, "inline-flex", "min-h-[38px]", "shrink-0", "items-center", "gap-1.5", "rounded-full", "border", "border-zinc-200/90", "bg-white", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-zinc-800", "shadow-sm", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/20", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-200", "dark:hover:border-zinc-600", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-50", "dark:focus-visible:ring-zinc-100/20", 3, "href"], ["aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "mx-auto", "w-full", "max-w-5xl", "flex-1", "px-5", "py-7", "md:px-8", "md:py-9"], ["role", "alert", "aria-live", "polite", 1, "mb-5", "flex", "items-start", "gap-3", "rounded-2xl", "border", "border-rose-200/90", "bg-rose-50/90", "px-4", "py-3.5", "text-sm", "dark:border-rose-900/60", "dark:bg-rose-950/40"], ["role", "status", 1, "flex", "flex-col", "items-center", "justify-center", "rounded-2xl", "border", "border-zinc-200/80", "bg-white", "py-20", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "max-w-[220px]", "cursor-pointer", "truncate", "text-zinc-500", "underline-offset-4", "transition-colors", "hover:text-zinc-950", "hover:underline", "dark:text-zinc-400", "dark:hover:text-zinc-50", 3, "routerLink"], ["aria-hidden", "true", 1, "mt-0.5", "shrink-0", "!h-5", "!w-5", "!text-[20px]", "text-rose-600", "dark:text-rose-400"], [1, "m-0", "flex-1", "leading-relaxed", "text-rose-950", "dark:text-rose-100"], ["diameter", "36", "mode", "indeterminate"], ["aria-labelledby", "project-staff-heading", 1, "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/80", "bg-white", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900"], ["role", "region", "tabindex", "0", "aria-labelledby", "project-staff-heading", 1, "staff-table-region", "overflow-x-auto"], [1, "px-6", "py-12", "text-center"], [1, "mt-7", "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "border-t", "border-zinc-200/80", "pt-5", "dark:border-zinc-800"], ["type", "button", 1, "inline-flex", "min-h-[42px]", "items-center", "gap-2", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-4", "py-2", "text-sm", "font-medium", "text-zinc-700", "shadow-sm", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/15", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:border-zinc-600", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-50", "dark:focus-visible:ring-zinc-100/15", 3, "click"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-[16px]"], ["type", "button", 1, "inline-flex", "min-h-[42px]", "items-center", "justify-center", "gap-2", "rounded-xl", "bg-zinc-950", "px-5", "py-2", "text-sm", "font-semibold", "text-white", "shadow-sm", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/30", "disabled:cursor-not-allowed", "disabled:opacity-45", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200", "dark:focus-visible:ring-zinc-100/30", 3, "disabled"], [1, "staff-table", "members-table", "w-full", "border-collapse", "text-left"], [1, "border-b", "border-zinc-200/80", "bg-zinc-50/80", "dark:border-zinc-800", "dark:bg-zinc-950/60"], ["scope", "col", 1, "px-5", "py-3", "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], ["scope", "col", 1, "px-4", "py-3", "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], ["scope", "col", 1, "px-5", "py-3", "text-right"], [1, "sr-only"], [1, "divide-y", "divide-zinc-100", "dark:divide-zinc-800/80"], [1, "transition-colors", "hover:bg-zinc-50/70", "dark:hover:bg-zinc-800/40"], ["scope", "row", 1, "staff-row-header", "px-5", "py-3.5", "font-normal"], [1, "flex", "min-w-0", "items-center", "gap-3"], ["aria-hidden", "true", 1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-full", "bg-zinc-900", "text-xs", "font-semibold", "tracking-tight", "text-white", "dark:bg-zinc-100", "dark:text-zinc-950"], [1, "truncate", "text-sm", "font-semibold", "text-zinc-950", "dark:text-zinc-50"], [1, "truncate", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "whitespace-nowrap", "px-4", "py-3.5", "text-sm", "tabular-nums", "text-zinc-600", "dark:text-zinc-400"], [1, "text-zinc-400", "dark:text-zinc-500"], [1, "px-4", "py-3.5", "text-sm"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100/90", "px-2.5", "py-1", "text-xs", "font-semibold", "text-zinc-800", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], [1, "relative", "inline-flex", "min-w-[136px]", "items-center"], [1, "whitespace-nowrap", "px-4", "py-3.5", "text-sm"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-emerald-200/80", "bg-emerald-50/80", "px-2.5", "py-0.5", "text-xs", "font-medium", "text-emerald-700", "dark:border-emerald-900/60", "dark:bg-emerald-950/40", "dark:text-emerald-300"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100/80", "px-2.5", "py-0.5", "text-xs", "font-medium", "text-zinc-600", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-300"], [1, "staff-actions-cell", "whitespace-nowrap", "px-5", "py-3.5", "text-right"], ["type", "button", 1, "inline-flex", "min-h-[34px]", "items-center", "gap-1.5", "rounded-xl", "px-2.5", "py-1.5", "text-xs", "font-semibold", "text-zinc-500", "transition-colors", "hover:bg-rose-50", "hover:text-rose-600", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-rose-500/30", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:text-zinc-400", "dark:hover:bg-rose-950/40", "dark:hover:text-rose-400", 3, "disabled"], [1, "staff-native-select", "w-full", "appearance-none", "rounded-xl", "border", "border-zinc-200", "bg-white", "py-1.5", "pl-3", "pr-9", "text-sm", "font-medium", "text-zinc-900", "transition-colors", "hover:border-zinc-300", "focus:border-zinc-400", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/15", "disabled:cursor-not-allowed", "disabled:opacity-60", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-100", "dark:hover:border-zinc-600", "dark:focus:border-zinc-500", "dark:focus-visible:ring-zinc-100/15", 3, "change", "value", "disabled"], [3, "value"], ["aria-hidden", "true", 1, "pointer-events-none", "absolute", "right-2.5", "!h-4", "!w-4", "!text-[16px]", "text-zinc-500", "dark:text-zinc-400"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full", "bg-emerald-500"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full", "bg-zinc-400", "dark:bg-zinc-500"], ["type", "button", 1, "inline-flex", "min-h-[34px]", "items-center", "gap-1.5", "rounded-xl", "px-2.5", "py-1.5", "text-xs", "font-semibold", "text-zinc-500", "transition-colors", "hover:bg-rose-50", "hover:text-rose-600", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-rose-500/30", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:text-zinc-400", "dark:hover:bg-rose-950/40", "dark:hover:text-rose-400", 3, "click", "disabled"], ["diameter", "14", "mode", "indeterminate"], [1, "mx-auto", "mb-3", "flex", "h-11", "w-11", "items-center", "justify-center", "rounded-2xl", "border", "border-zinc-200/80", "bg-zinc-50", "text-zinc-500", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-400"], ["aria-hidden", "true", 1, "!h-5", "!w-5", "!text-[20px]"], [1, "text-sm", "font-semibold", "text-zinc-950", "dark:text-zinc-50"], [1, "mt-1", "text-sm", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-9", "mb-3.5", "flex", "flex-wrap", "items-end", "justify-between", "gap-3"], [1, "flex", "items-center", "gap-2"], ["id", "invite-staff-heading", 1, "text-base", "font-semibold", "tracking-tight", "text-zinc-950", "dark:text-zinc-50"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100", "px-2", "py-0.5", "text-[11px]", "font-semibold", "tabular-nums", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], [1, "mt-0.5", "text-sm", "text-zinc-500", "dark:text-zinc-400"], [1, "w-full", "sm:w-64"], ["aria-labelledby", "invite-staff-heading", 1, "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/80", "bg-white", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "px-6", "py-10", "text-center"], [1, "relative", "flex", "items-center"], ["aria-hidden", "true", 1, "pointer-events-none", "absolute", "left-3", "!h-4", "!w-4", "!text-[16px]", "text-zinc-400", "dark:text-zinc-500"], ["type", "search", "name", "inviteSearch", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", "enterkeyhint", "search", 1, "h-9", "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "pl-9", "pr-8", "text-sm", "text-zinc-900", "placeholder:text-zinc-400", "transition-colors", "hover:border-zinc-300", "focus:border-zinc-400", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/15", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-100", "dark:placeholder:text-zinc-500", "dark:hover:border-zinc-600", "dark:focus:border-zinc-500", "dark:focus-visible:ring-zinc-100/15", 3, "input", "value", "placeholder"], ["type", "button", 1, "absolute", "right-2", "inline-flex", "h-6", "w-6", "items-center", "justify-center", "rounded-lg", "text-zinc-400", "transition-colors", "hover:bg-zinc-100", "hover:text-zinc-700", "dark:text-zinc-500", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-200"], ["type", "button", 1, "absolute", "right-2", "inline-flex", "h-6", "w-6", "items-center", "justify-center", "rounded-lg", "text-zinc-400", "transition-colors", "hover:bg-zinc-100", "hover:text-zinc-700", "dark:text-zinc-500", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-200", 3, "click"], ["role", "region", "tabindex", "0", "aria-labelledby", "invite-staff-heading", 1, "staff-table-region", "overflow-x-auto"], [1, "staff-table", "invite-table", "w-full", "border-collapse", "text-left"], ["scope", "col", 1, "w-12", "py-3", "pl-5", "pr-2"], [3, "change", "checked", "disabled", "indeterminate"], [1, "invite-row", "transition-colors", "hover:bg-zinc-50/70", "dark:hover:bg-zinc-800/40", 3, "is-selected"], [1, "flex", "items-center", "justify-between", "border-t", "border-zinc-200/80", "bg-zinc-50/50", "px-5", "py-3", "dark:border-zinc-800", "dark:bg-zinc-950/40"], [1, "invite-row", "transition-colors", "hover:bg-zinc-50/70", "dark:hover:bg-zinc-800/40"], [1, "staff-checkbox-cell", "w-12", "py-3.5", "pl-5", "pr-2"], [3, "change", "checked", "disabled"], ["scope", "row", 1, "staff-row-header", "px-4", "py-3.5", "font-normal"], [1, "max-w-[260px]", "truncate", "px-4", "py-3.5", "text-sm", "text-zinc-600", "dark:text-zinc-400"], ["type", "button", 1, "inline-flex", "min-h-[36px]", "min-w-[76px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-950", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-white", "shadow-sm", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/30", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200", "dark:focus-visible:ring-zinc-100/30", 3, "click", "disabled"], ["diameter", "16", "mode", "indeterminate", 1, "obsidian-spinner"], [1, "text-xs", "font-medium", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "items-center", "gap-1.5"], ["type", "button", 1, "inline-flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "text-zinc-600", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/15", "disabled:cursor-not-allowed", "disabled:opacity-40", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-300", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-50", 3, "click", "disabled"], [1, "mt-3"], ["type", "button", 1, "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-zinc-700", "shadow-sm", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], [1, "px-6", "pt-10", "pb-6", "text-center"], ["routerLink", "/settings/team", 1, "font-semibold", "text-zinc-900", "underline", "decoration-zinc-400", "underline-offset-4", "transition-colors", "hover:text-zinc-700", "hover:decoration-zinc-700", "dark:text-zinc-100", "dark:decoration-zinc-500", "dark:hover:text-white"], [1, "mx-5", "mb-5", "flex", "items-start", "gap-3", "rounded-xl", "border", "px-4", "py-3.5", "text-sm", "md:mx-6", 3, "ngClass"], ["aria-hidden", "true", 1, "mt-0.5", "shrink-0", "!h-5", "!w-5", "!text-[20px]", 3, "ngClass"], [1, "m-0", "flex-1", "leading-relaxed"], ["routerLink", "/subscription-plans", 1, "ml-1.5", "font-semibold", "underline", "underline-offset-2", "transition-opacity", "hover:opacity-80", 3, "ngClass"], ["aria-labelledby", "inline-workspace-form-title", "novalidate", "", 1, "mx-5", "mb-6", "rounded-xl", "border", "border-zinc-200/80", "bg-zinc-50/70", "p-5", "dark:border-zinc-800", "dark:bg-zinc-950/60", "md:mx-6", "md:p-6", 3, "ngSubmit", "formGroup"], ["id", "inline-workspace-form-title", 1, "text-sm", "font-semibold", "text-zinc-950", "dark:text-zinc-50"], [1, "mt-1", "text-xs", "leading-relaxed", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-5", "grid", "gap-4", "sm:grid-cols-2"], ["for", "ws-staff-name", 1, "block", "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-zinc-600", "dark:text-zinc-400"], ["aria-hidden", "true", 1, "text-rose-500"], ["id", "ws-staff-name", "name", "name", "type", "text", "formControlName", "name", "autocomplete", "name", "enterkeyhint", "next", "required", "", "minlength", "2", 1, "staff-form-control", "mt-1.5", "h-11", "w-full", "rounded-xl", "border", "border-zinc-200", "bg-white", "px-3.5", "text-sm", "text-zinc-950", "transition-colors", "hover:border-zinc-300", "focus:border-zinc-400", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/15", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-100", "dark:hover:border-zinc-600", "dark:focus:border-zinc-500", "dark:focus-visible:ring-zinc-100/15"], ["for", "ws-staff-email", 1, "block", "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-zinc-600", "dark:text-zinc-400"], ["id", "ws-staff-email", "name", "email", "type", "email", "formControlName", "email", "autocomplete", "email", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", "enterkeyhint", "next", "required", "", 1, "staff-form-control", "mt-1.5", "h-11", "w-full", "rounded-xl", "border", "border-zinc-200", "bg-white", "px-3.5", "text-sm", "text-zinc-950", "transition-colors", "hover:border-zinc-300", "focus:border-zinc-400", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/15", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-100", "dark:hover:border-zinc-600", "dark:focus:border-zinc-500", "dark:focus-visible:ring-zinc-100/15"], ["for", "ws-staff-country", 1, "block", "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-zinc-600", "dark:text-zinc-400"], [1, "relative", "mt-1.5", "flex", "items-center"], ["id", "ws-staff-country", "name", "countryCode", "formControlName", "countryCode", "autocomplete", "tel-country-code", 1, "staff-native-select", "h-11", "w-full", "appearance-none", "rounded-xl", "border", "border-zinc-200", "bg-white", "pl-3.5", "pr-10", "text-sm", "text-zinc-950", "transition-colors", "hover:border-zinc-300", "focus:border-zinc-400", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/15", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-100", "dark:hover:border-zinc-600", "dark:focus:border-zinc-500", "dark:focus-visible:ring-zinc-100/15"], ["aria-hidden", "true", 1, "pointer-events-none", "absolute", "right-3", "!h-4", "!w-4", "!text-[16px]", "text-zinc-500", "dark:text-zinc-400"], ["for", "ws-staff-phone", 1, "block", "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-zinc-600", "dark:text-zinc-400"], ["id", "ws-staff-phone", "name", "phone", "type", "tel", "inputmode", "tel", "formControlName", "phone", "autocomplete", "tel-national", "enterkeyhint", "next", "required", "", 1, "staff-form-control", "mt-1.5", "h-11", "w-full", "rounded-xl", "border", "border-zinc-200", "bg-white", "px-3.5", "text-sm", "text-zinc-950", "transition-colors", "hover:border-zinc-300", "focus:border-zinc-400", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/15", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-100", "dark:hover:border-zinc-600", "dark:focus:border-zinc-500", "dark:focus-visible:ring-zinc-100/15"], [1, "sm:col-span-2", "sm:max-w-xs"], ["for", "ws-staff-role", 1, "block", "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-zinc-600", "dark:text-zinc-400"], ["id", "ws-staff-role", "name", "role", "formControlName", "role", 1, "staff-native-select", "h-11", "w-full", "appearance-none", "rounded-xl", "border", "border-zinc-200", "bg-white", "pl-3.5", "pr-10", "text-sm", "text-zinc-950", "transition-colors", "hover:border-zinc-300", "focus:border-zinc-400", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/15", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-100", "dark:hover:border-zinc-600", "dark:focus:border-zinc-500", "dark:focus-visible:ring-zinc-100/15"], ["value", "empleado"], ["value", "contabilidad"], ["value", "desarrollador"], ["value", "administrador"], [1, "mt-5"], ["type", "submit", 1, "inline-flex", "min-h-[42px]", "w-full", "items-center", "justify-center", "gap-2", "rounded-xl", "bg-zinc-950", "px-5", "py-2", "text-sm", "font-semibold", "text-white", "shadow-sm", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/30", "disabled:cursor-not-allowed", "disabled:opacity-45", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200", "dark:focus-visible:ring-zinc-100/30", "sm:w-auto", "sm:min-w-[132px]", 3, "disabled"], ["diameter", "18", "mode", "indeterminate", 1, "obsidian-spinner"], [1, "font-semibold"], [1, "font-semibold", "tabular-nums"], ["type", "button", 1, "inline-flex", "min-h-[42px]", "items-center", "justify-center", "gap-2", "rounded-xl", "bg-zinc-950", "px-5", "py-2", "text-sm", "font-semibold", "text-white", "shadow-sm", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/30", "disabled:cursor-not-allowed", "disabled:opacity-45", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200", "dark:focus-visible:ring-zinc-100/30", 3, "click", "disabled"], [1, "inline-flex", "min-w-[20px]", "items-center", "justify-center", "rounded-full", "bg-white/20", "px-1.5", "py-0.5", "text-xs", "font-semibold", "tabular-nums", "text-white", "dark:bg-zinc-950/15", "dark:text-zinc-950"]], template: function ProjectStaffComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, ProjectStaffComponent_ng_container_0_Template, 35, 13, "ng-container", 0);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      RouterModule,
      RouterLink,
      ReactiveFormsModule,
      \u0275NgNoValidate,
      NgSelectOption,
      \u0275NgSelectMultipleOption,
      DefaultValueAccessor,
      SelectControlValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      MinLengthValidator,
      FormGroupDirective,
      FormControlName,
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
    ], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.obsidian-spinner[_ngcontent-%COMP%] {\n  --mdc-circular-progress-active-indicator-color: currentColor;\n}\n.staff-table-region[_ngcontent-%COMP%] {\n  container-type: inline-size;\n}\n.staff-table-region[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid rgba(24, 24, 27, 0.35);\n  outline-offset: -2px;\n}\n.staff-native-select[_ngcontent-%COMP%] {\n  -webkit-appearance: none;\n  -moz-appearance: none;\n  appearance: none;\n  background-image: none;\n  cursor: pointer;\n}\n.staff-native-select[_ngcontent-%COMP%]::picker-icon {\n  display: none;\n}\n.staff-native-select[_ngcontent-%COMP%]::-ms-expand {\n  display: none;\n}\n.staff-form-control[_ngcontent-%COMP%]:user-invalid {\n  border-color: rgba(225, 29, 72, 0.7);\n}\n.invite-row.is-selected[_ngcontent-%COMP%] {\n  background-color: rgba(244, 244, 245, 0.75);\n}\n.dark[_nghost-%COMP%]   .staff-table-region[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .staff-table-region[_ngcontent-%COMP%]:focus-visible {\n  outline-color: rgba(244, 244, 245, 0.35);\n}\n.dark[_nghost-%COMP%]   .staff-form-control[_ngcontent-%COMP%]:user-invalid, .dark   [_nghost-%COMP%]   .staff-form-control[_ngcontent-%COMP%]:user-invalid {\n  border-color: rgba(251, 113, 133, 0.65);\n}\n.dark[_nghost-%COMP%]   .invite-row.is-selected[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .invite-row.is-selected[_ngcontent-%COMP%] {\n  background-color: rgba(39, 39, 42, 0.65);\n}\n@container (width < 640px) {\n  .staff-table[_ngcontent-%COMP%] {\n    display: block;\n  }\n  .staff-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .staff-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%] {\n    display: block;\n  }\n  .staff-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n    display: grid;\n    grid-template-columns: 1fr;\n    gap: 0.5rem;\n    padding: 1rem 1.25rem;\n  }\n  .staff-table[_ngcontent-%COMP%]   th.staff-row-header[_ngcontent-%COMP%], \n   .staff-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.75rem;\n    padding: 0;\n    max-width: none;\n  }\n  .staff-table[_ngcontent-%COMP%]   th.staff-row-header[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n  }\n  .staff-table[_ngcontent-%COMP%]   td[data-label][_ngcontent-%COMP%]::before {\n    content: attr(data-label);\n    font-size: 0.6875rem;\n    font-weight: 600;\n    letter-spacing: 0.05em;\n    text-transform: uppercase;\n    color: rgb(113, 113, 122);\n    flex-shrink: 0;\n  }\n  .staff-table[_ngcontent-%COMP%]   td.staff-checkbox-cell[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n    width: auto;\n  }\n  .staff-table[_ngcontent-%COMP%]   td.staff-actions-cell[_ngcontent-%COMP%] {\n    justify-content: flex-end;\n    padding-top: 0.25rem;\n  }\n  .dark[_nghost-%COMP%]   .staff-table[_ngcontent-%COMP%]   td[data-label][_ngcontent-%COMP%]::before, .dark   [_nghost-%COMP%]   .staff-table[_ngcontent-%COMP%]   td[data-label][_ngcontent-%COMP%]::before {\n    color: rgb(161, 161, 170);\n  }\n}\n/*# sourceMappingURL=project-staff.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProjectStaffComponent, [{
    type: Component,
    args: [{ selector: "project-staff", standalone: true, imports: [
      CommonModule,
      RouterModule,
      ReactiveFormsModule,
      MatCheckboxModule,
      MatIconModule,
      MatProgressSpinnerModule,
      MatSnackBarModule,
      TranslocoModule
    ], template: `<ng-container *transloco="let t">
    <div class="flex min-h-full min-w-0 flex-auto flex-col bg-[#FAFAFA] dark:bg-zinc-950">
        <!-- Full-Bleed Monochrome Enterprise Header -->
        <header class="border-b border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-900">
            <div class="mx-auto w-full max-w-5xl px-5 py-5 md:px-8 md:py-6">
                <!-- Breadcrumb -->
                <nav
                    aria-label="Breadcrumb"
                    class="flex flex-wrap items-center text-xs font-medium leading-none text-zinc-500 dark:text-zinc-400"
                >
                    <a
                        routerLink="/chat"
                        class="cursor-pointer text-zinc-500 underline-offset-4 transition-colors hover:text-zinc-950 hover:underline dark:text-zinc-400 dark:hover:text-zinc-50"
                    >
                        Verifik
                    </a>
                    <mat-icon
                        aria-hidden="true"
                        class="mx-1.5 !h-3.5 !w-3.5 !text-[14px] text-zinc-400 dark:text-zinc-600"
                        [svgIcon]="'heroicons_solid:chevron-right'"
                    ></mat-icon>
                    <a
                        routerLink="/smart-enroll/projects"
                        class="cursor-pointer text-zinc-500 underline-offset-4 transition-colors hover:text-zinc-950 hover:underline dark:text-zinc-400 dark:hover:text-zinc-50"
                    >
                        {{ t('nav.smart_enroll') }}
                    </a>
                    @if (project()) {
                        <mat-icon
                            aria-hidden="true"
                            class="mx-1.5 !h-3.5 !w-3.5 !text-[14px] text-zinc-400 dark:text-zinc-600"
                            [svgIcon]="'heroicons_solid:chevron-right'"
                        ></mat-icon>
                        <a
                            [routerLink]="['/smart-enroll/projects', project()!._id]"
                            class="max-w-[220px] cursor-pointer truncate text-zinc-500 underline-offset-4 transition-colors hover:text-zinc-950 hover:underline dark:text-zinc-400 dark:hover:text-zinc-50"
                        >
                            {{ project()!.name || project()!._id }}
                        </a>
                    }
                    <mat-icon
                        aria-hidden="true"
                        class="mx-1.5 !h-3.5 !w-3.5 !text-[14px] text-zinc-400 dark:text-zinc-600"
                        [svgIcon]="'heroicons_solid:chevron-right'"
                    ></mat-icon>
                    <span aria-current="page" class="font-semibold text-zinc-950 dark:text-zinc-50">
                        {{ t('smartEnrollProjects.staff.title') }}
                    </span>
                </nav>

                <!-- Title + Actions Row -->
                <div class="mt-4 flex flex-wrap items-start justify-between gap-4">
                    <div class="flex min-w-0 flex-1 items-start gap-3">
                        <button
                            type="button"
                            (click)="goBack()"
                            [attr.aria-label]="t('smartEnrollProjects.staff.goBack')"
                            class="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200/90 bg-white text-zinc-600 shadow-sm transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-100/20"
                        >
                            <mat-icon aria-hidden="true" class="!h-[18px] !w-[18px] !text-[18px]">arrow_back</mat-icon>
                        </button>
                        <div class="min-w-0">
                            <div class="flex flex-wrap items-center gap-2.5">
                                <h1
                                    id="project-staff-heading"
                                    class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
                                >
                                    {{ t('smartEnrollProjects.staff.title') }}
                                </h1>
                                @if (sortedMembers().length > 0) {
                                    <span
                                        class="inline-flex items-center rounded-full border border-zinc-200/90 bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                    >
                                        {{ sortedMembers().length }}
                                    </span>
                                }
                            </div>
                            <p class="mt-1 max-w-2xl text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                                {{ t('smartEnrollProjects.staff.subtitle') }}
                            </p>
                        </div>
                    </div>

                    <a
                        class="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full border border-zinc-200/90 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-800 shadow-sm transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-100/20"
                        [href]="docUrl()"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <span>{{ t('smartEnrollProjects.staff.documentation') }}</span>
                        <mat-icon aria-hidden="true" class="!h-3.5 !w-3.5 !text-[14px]">north_east</mat-icon>
                    </a>
                </div>
            </div>
        </header>

        <!-- Main Content Container -->
        <main class="mx-auto w-full max-w-5xl flex-1 px-5 py-7 md:px-8 md:py-9">
            @if (loadError()) {
                <div
                    class="mb-5 flex items-start gap-3 rounded-2xl border border-rose-200/90 bg-rose-50/90 px-4 py-3.5 text-sm dark:border-rose-900/60 dark:bg-rose-950/40"
                    role="alert"
                    aria-live="polite"
                >
                    <mat-icon
                        aria-hidden="true"
                        class="mt-0.5 shrink-0 !h-5 !w-5 !text-[20px] text-rose-600 dark:text-rose-400"
                    >
                        error_outline
                    </mat-icon>
                    <p class="m-0 flex-1 leading-relaxed text-rose-950 dark:text-rose-100">
                        {{ loadError()! | transloco }}
                    </p>
                </div>
            }

            @if (loading() && !projectMembers().length && !staffs().length) {
                <div
                    class="flex flex-col items-center justify-center rounded-2xl border border-zinc-200/80 bg-white py-20 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
                    role="status"
                >
                    <mat-progress-spinner diameter="36" mode="indeterminate"></mat-progress-spinner>
                </div>
            } @else if (project()) {
                <!-- Current Project Members Card -->
                <section
                    aria-labelledby="project-staff-heading"
                    class="overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
                >
                    @if (sortedMembers().length > 0) {
                        <div
                            class="staff-table-region overflow-x-auto"
                            role="region"
                            tabindex="0"
                            aria-labelledby="project-staff-heading"
                        >
                            <table class="staff-table members-table w-full border-collapse text-left">
                                <thead class="border-b border-zinc-200/80 bg-zinc-50/80 dark:border-zinc-800 dark:bg-zinc-950/60">
                                    <tr>
                                        <th
                                            scope="col"
                                            class="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                        >
                                            {{ t('smartEnrollProjects.staff.username') }}
                                        </th>
                                        <th
                                            scope="col"
                                            class="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                        >
                                            {{ t('smartEnrollProjects.staff.lastActive') }}
                                        </th>
                                        <th
                                            scope="col"
                                            class="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                        >
                                            {{ t('smartEnrollProjects.staff.role') }}
                                        </th>
                                        <th
                                            scope="col"
                                            class="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                        >
                                            {{ t('smartEnrollProjects.staff.invitation') }}
                                        </th>
                                        <th scope="col" class="px-5 py-3 text-right">
                                            <span class="sr-only">{{ t('smartEnrollProjects.staff.removeFromProject') }}</span>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                                    @for (member of sortedMembers(); track member._id) {
                                        <tr class="transition-colors hover:bg-zinc-50/70 dark:hover:bg-zinc-800/40">
                                            <th scope="row" class="staff-row-header px-5 py-3.5 font-normal">
                                                <div class="flex min-w-0 items-center gap-3">
                                                    <div
                                                        aria-hidden="true"
                                                        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-xs font-semibold tracking-tight text-white dark:bg-zinc-100 dark:text-zinc-950"
                                                    >
                                                        {{ formatAcronym(member.staff?.name) }}
                                                    </div>
                                                    <div class="min-w-0">
                                                        <div class="truncate text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                                                            {{ member.staff?.name }}
                                                        </div>
                                                        @if (member.staff?.email) {
                                                            <div class="truncate text-xs text-zinc-500 dark:text-zinc-400">
                                                                {{ member.staff!.email }}
                                                            </div>
                                                        }
                                                    </div>
                                                </div>
                                            </th>
                                            <td
                                                class="whitespace-nowrap px-4 py-3.5 text-sm tabular-nums text-zinc-600 dark:text-zinc-400"
                                                [attr.data-label]="t('smartEnrollProjects.staff.lastActive')"
                                            >
                                                @if (member.lastActive) {
                                                    {{ lastActiveDisplay(member.lastActive) }}
                                                } @else {
                                                    <span class="text-zinc-400 dark:text-zinc-500">{{
                                                        t('smartEnrollProjects.list.neverLoggedIn')
                                                    }}</span>
                                                }
                                            </td>
                                            <td
                                                class="px-4 py-3.5 text-sm"
                                                [attr.data-label]="t('smartEnrollProjects.staff.role')"
                                            >
                                                @if (!canUpdateRole(member)) {
                                                    <span
                                                        class="inline-flex items-center rounded-full border border-zinc-200/90 bg-zinc-100/90 px-2.5 py-1 text-xs font-semibold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                                    >
                                                        {{ t('smartEnrollProjects.staff.roles.' + member.role) }}
                                                    </span>
                                                } @else {
                                                    <div class="relative inline-flex min-w-[136px] items-center">
                                                        <select
                                                            class="staff-native-select w-full appearance-none rounded-xl border border-zinc-200 bg-white py-1.5 pl-3 pr-9 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-300 focus:border-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/15 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-zinc-600 dark:focus:border-zinc-500 dark:focus-visible:ring-zinc-100/15"
                                                            [attr.aria-label]="
                                                                t('smartEnrollProjects.staff.role') +
                                                                ': ' +
                                                                (member.staff?.name || '')
                                                            "
                                                            [value]="member.role"
                                                            [disabled]="isUpdatingOrRemoving(member)"
                                                            (change)="onMemberRoleChange(member, $event)"
                                                        >
                                                            @for (role of roles; track role) {
                                                                <option [value]="role">
                                                                    {{ t('smartEnrollProjects.staff.roles.' + role) }}
                                                                </option>
                                                            }
                                                        </select>
                                                        <mat-icon
                                                            aria-hidden="true"
                                                            class="pointer-events-none absolute right-2.5 !h-4 !w-4 !text-[16px] text-zinc-500 dark:text-zinc-400"
                                                        >
                                                            expand_more
                                                        </mat-icon>
                                                    </div>
                                                }
                                            </td>
                                            <td
                                                class="whitespace-nowrap px-4 py-3.5 text-sm"
                                                [attr.data-label]="t('smartEnrollProjects.staff.invitation')"
                                            >
                                                @if (member.acceptedAt) {
                                                    <span
                                                        class="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
                                                    >
                                                        <span
                                                            aria-hidden="true"
                                                            class="h-1.5 w-1.5 rounded-full bg-emerald-500"
                                                        ></span>
                                                        {{ t('smartEnrollProjects.staff.accepted') }}
                                                    </span>
                                                } @else {
                                                    <span
                                                        class="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-zinc-100/80 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                                                    >
                                                        <span
                                                            aria-hidden="true"
                                                            class="h-1.5 w-1.5 rounded-full bg-zinc-400 dark:bg-zinc-500"
                                                        ></span>
                                                        {{ t('smartEnrollProjects.staff.invited') }}
                                                    </span>
                                                }
                                            </td>
                                            <td class="staff-actions-cell whitespace-nowrap px-5 py-3.5 text-right">
                                                @if (canRemoveMember(member)) {
                                                    <button
                                                        type="button"
                                                        class="inline-flex min-h-[34px] items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-zinc-500 transition-colors hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/30 disabled:cursor-not-allowed disabled:opacity-50 dark:text-zinc-400 dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
                                                        [disabled]="isUpdatingOrRemoving(member)"
                                                        (click)="removeMember(member)"
                                                    >
                                                        @if (member.removing) {
                                                            <mat-progress-spinner
                                                                diameter="14"
                                                                mode="indeterminate"
                                                            ></mat-progress-spinner>
                                                        } @else {
                                                            <mat-icon
                                                                aria-hidden="true"
                                                                class="!h-4 !w-4 !text-[16px]"
                                                            >
                                                                person_remove
                                                            </mat-icon>
                                                        }
                                                        <span>{{ t('smartEnrollProjects.staff.removeFromProject') }}</span>
                                                    </button>
                                                }
                                            </td>
                                        </tr>
                                    }
                                </tbody>
                            </table>
                        </div>
                    }

                    @if (!sortedMembers().length && !loading()) {
                        <div class="px-6 py-12 text-center">
                            <div
                                class="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200/80 bg-zinc-50 text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
                            >
                                <mat-icon aria-hidden="true" class="!h-5 !w-5 !text-[20px]">group</mat-icon>
                            </div>
                            <p class="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                                {{ t('smartEnrollProjects.staff.noMembers') }}
                            </p>
                            <p class="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                                {{ t('smartEnrollProjects.staff.noMembersHint') }}
                            </p>
                        </div>
                    }
                </section>

                <!-- People to Invite Section -->
                @if (canInvite()) {
                    <div class="mt-9 mb-3.5 flex flex-wrap items-end justify-between gap-3">
                        <div class="min-w-0">
                            <div class="flex items-center gap-2">
                                <h2
                                    id="invite-staff-heading"
                                    class="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
                                >
                                    {{ t('smartEnrollProjects.staff.inviteTitle') }}
                                </h2>
                                <span
                                    class="inline-flex items-center rounded-full border border-zinc-200/90 bg-zinc-100 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                >
                                    {{ staffs().length }}
                                </span>
                            </div>
                            <p class="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
                                {{ t('smartEnrollProjects.staff.inviteSubtitle') }}
                            </p>
                        </div>

                        @if (staffs().length > 3) {
                            <search class="w-full sm:w-64">
                                <div class="relative flex items-center">
                                    <mat-icon
                                        aria-hidden="true"
                                        class="pointer-events-none absolute left-3 !h-4 !w-4 !text-[16px] text-zinc-400 dark:text-zinc-500"
                                    >
                                        search
                                    </mat-icon>
                                    <input
                                        type="search"
                                        name="inviteSearch"
                                        [value]="inviteSearch()"
                                        (input)="onInviteSearchChange($any($event.target).value)"
                                        [attr.aria-label]="
                                            t('smartEnrollProjects.staff.username') +
                                            ' / ' +
                                            t('smartEnrollProjects.staff.email')
                                        "
                                        [placeholder]="
                                            t('smartEnrollProjects.staff.username') +
                                            ' / ' +
                                            t('smartEnrollProjects.staff.email')
                                        "
                                        autocorrect="off"
                                        autocapitalize="none"
                                        spellcheck="false"
                                        enterkeyhint="search"
                                        class="h-9 w-full rounded-xl border border-zinc-200/90 bg-white pl-9 pr-8 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors hover:border-zinc-300 focus:border-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/15 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:hover:border-zinc-600 dark:focus:border-zinc-500 dark:focus-visible:ring-zinc-100/15"
                                    />
                                    @if (inviteSearch()) {
                                        <button
                                            type="button"
                                            (click)="clearInviteSearch()"
                                            [attr.aria-label]="t('projectList.clearFilters')"
                                            class="absolute right-2 inline-flex h-6 w-6 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                                        >
                                            <mat-icon aria-hidden="true" class="!h-3.5 !w-3.5 !text-[14px]">close</mat-icon>
                                        </button>
                                    }
                                </div>
                            </search>
                        }
                    </div>

                    <section
                        aria-labelledby="invite-staff-heading"
                        class="overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
                    >
                        @if (staffs().length > 0 && filteredStaffs().length > 0) {
                            <div
                                class="staff-table-region overflow-x-auto"
                                role="region"
                                tabindex="0"
                                aria-labelledby="invite-staff-heading"
                            >
                                <table class="staff-table invite-table w-full border-collapse text-left">
                                    <thead
                                        class="border-b border-zinc-200/80 bg-zinc-50/80 dark:border-zinc-800 dark:bg-zinc-950/60"
                                    >
                                        <tr>
                                            <th scope="col" class="w-12 py-3 pl-5 pr-2">
                                                <mat-checkbox
                                                    [checked]="isAllSelected"
                                                    [disabled]="saving()"
                                                    [indeterminate]="!isAllSelected && hasSelectedFilteredStaff"
                                                    (change)="selectAll()"
                                                ></mat-checkbox>
                                            </th>
                                            <th
                                                scope="col"
                                                class="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                            >
                                                {{ t('smartEnrollProjects.staff.username') }}
                                            </th>
                                            <th
                                                scope="col"
                                                class="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                            >
                                                {{ t('smartEnrollProjects.staff.email') }}
                                            </th>
                                            <th
                                                scope="col"
                                                class="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                            >
                                                {{ t('smartEnrollProjects.staff.role') }}
                                            </th>
                                            <th scope="col" class="px-5 py-3 text-right">
                                                <span class="sr-only">{{ t('smartEnrollProjects.staff.addToProject') }}</span>
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody class="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                                        @for (staff of paginatedStaff(); track staff._id) {
                                            <tr
                                                class="invite-row transition-colors hover:bg-zinc-50/70 dark:hover:bg-zinc-800/40"
                                                [class.is-selected]="staff.selected"
                                            >
                                                <td class="staff-checkbox-cell w-12 py-3.5 pl-5 pr-2">
                                                    <mat-checkbox
                                                        [checked]="staff.selected"
                                                        [disabled]="isInviting(staff) || saving()"
                                                        (change)="toggleSelection(staff)"
                                                    ></mat-checkbox>
                                                </td>
                                                <th scope="row" class="staff-row-header px-4 py-3.5 font-normal">
                                                    <div class="flex min-w-0 items-center gap-3">
                                                        <div
                                                            aria-hidden="true"
                                                            class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-xs font-semibold tracking-tight text-white dark:bg-zinc-100 dark:text-zinc-950"
                                                        >
                                                            {{ formatAcronym(staff.name) }}
                                                        </div>
                                                        <div class="min-w-0">
                                                            <div
                                                                class="truncate text-sm font-semibold text-zinc-950 dark:text-zinc-50"
                                                            >
                                                                {{ staff.name }}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </th>
                                                <td
                                                    class="max-w-[260px] truncate px-4 py-3.5 text-sm text-zinc-600 dark:text-zinc-400"
                                                    [attr.data-label]="t('smartEnrollProjects.staff.email')"
                                                >
                                                    {{ staff.email }}
                                                </td>
                                                <td
                                                    class="px-4 py-3.5 text-sm"
                                                    [attr.data-label]="t('smartEnrollProjects.staff.role')"
                                                >
                                                    <div class="relative inline-flex min-w-[136px] items-center">
                                                        <select
                                                            class="staff-native-select w-full appearance-none rounded-xl border border-zinc-200 bg-white py-1.5 pl-3 pr-9 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-300 focus:border-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/15 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-zinc-600 dark:focus:border-zinc-500 dark:focus-visible:ring-zinc-100/15"
                                                            [attr.aria-label]="
                                                                t('smartEnrollProjects.staff.role') + ': ' + (staff.name || '')
                                                            "
                                                            [value]="staff.role || 'viewer'"
                                                            [disabled]="isInviting(staff) || saving()"
                                                            (change)="onInviteRoleChange(staff, $event)"
                                                        >
                                                            @for (role of roles; track role) {
                                                                <option [value]="role">
                                                                    {{ t('smartEnrollProjects.staff.roles.' + role) }}
                                                                </option>
                                                            }
                                                        </select>
                                                        <mat-icon
                                                            aria-hidden="true"
                                                            class="pointer-events-none absolute right-2.5 !h-4 !w-4 !text-[16px] text-zinc-500 dark:text-zinc-400"
                                                        >
                                                            expand_more
                                                        </mat-icon>
                                                    </div>
                                                </td>
                                                <td class="staff-actions-cell whitespace-nowrap px-5 py-3.5 text-right">
                                                    <button
                                                        type="button"
                                                        class="inline-flex min-h-[36px] min-w-[76px] items-center justify-center gap-1.5 rounded-xl bg-zinc-950 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:ring-zinc-100/30"
                                                        [disabled]="!canInvite() || isInviting(staff) || saving()"
                                                        (click)="createMember(staff)"
                                                    >
                                                        @if (!isInviting(staff)) {
                                                            <span>{{ t('smartEnrollProjects.staff.addToProject') }}</span>
                                                        } @else {
                                                            <mat-progress-spinner
                                                                class="obsidian-spinner"
                                                                diameter="16"
                                                                mode="indeterminate"
                                                            ></mat-progress-spinner>
                                                        }
                                                    </button>
                                                </td>
                                            </tr>
                                        }
                                    </tbody>
                                </table>
                            </div>

                            @if (totalPages > 1) {
                                <div
                                    class="flex items-center justify-between border-t border-zinc-200/80 bg-zinc-50/50 px-5 py-3 dark:border-zinc-800 dark:bg-zinc-950/40"
                                >
                                    <span class="text-xs font-medium tabular-nums text-zinc-500 dark:text-zinc-400">
                                        {{
                                            t('smartEnrollProjects.staff.page', {
                                                current: currentPage(),
                                                total: totalPages,
                                            })
                                        }}
                                    </span>
                                    <div class="flex items-center gap-1.5">
                                        <button
                                            type="button"
                                            class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200/90 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/15 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
                                            [disabled]="currentPage() === 1"
                                            (click)="changePage(currentPage() - 1)"
                                        >
                                            <mat-icon aria-hidden="true" class="!h-4 !w-4 !text-[16px]">chevron_left</mat-icon>
                                        </button>
                                        <button
                                            type="button"
                                            class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200/90 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/15 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
                                            [disabled]="currentPage() === totalPages"
                                            (click)="changePage(currentPage() + 1)"
                                        >
                                            <mat-icon aria-hidden="true" class="!h-4 !w-4 !text-[16px]">chevron_right</mat-icon>
                                        </button>
                                    </div>
                                </div>
                            }
                        } @else if (staffs().length > 0 && filteredStaffs().length === 0) {
                            <div class="px-6 py-10 text-center">
                                <p class="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                                    {{ t('smartEnrollProjects.staff.noStaffAvailable') }}
                                </p>
                                <div class="mt-3">
                                    <button
                                        type="button"
                                        (click)="clearInviteSearch()"
                                        class="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 shadow-sm transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                    >
                                        {{ t('projectList.clearFilters') }}
                                    </button>
                                </div>
                            </div>
                        }

                        @if (staffs().length === 0 && !loading()) {
                            @if (sortedMembers().length) {
                                <div class="px-6 pt-10 pb-6 text-center">
                                    <div
                                        class="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200/80 bg-zinc-50 text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
                                    >
                                        <mat-icon aria-hidden="true" class="!h-5 !w-5 !text-[20px]">person_add</mat-icon>
                                    </div>
                                    <p class="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                                        {{ t('smartEnrollProjects.staff.noStaffAvailable') }}
                                    </p>
                                    <p class="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                                        {{ t('smartEnrollProjects.staff.noStaffAvailableHintBefore') }}
                                        <a
                                            routerLink="/settings/team"
                                            class="font-semibold text-zinc-900 underline decoration-zinc-400 underline-offset-4 transition-colors hover:text-zinc-700 hover:decoration-zinc-700 dark:text-zinc-100 dark:decoration-zinc-500 dark:hover:text-white"
                                            >{{ t('smartEnrollProjects.staff.noStaffAvailableHintLink') }}</a
                                        >{{ t('smartEnrollProjects.staff.noStaffAvailableHintAfter') }}
                                    </p>
                                </div>
                            } @else {
                                <div class="px-6 pt-10 pb-6 text-center">
                                    <div
                                        class="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200/80 bg-zinc-50 text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
                                    >
                                        <mat-icon aria-hidden="true" class="!h-5 !w-5 !text-[20px]">group_add</mat-icon>
                                    </div>
                                    <p class="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                                        {{ t('smartEnrollProjects.staff.noStaff') }}
                                    </p>
                                    <p class="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                                        {{ t('smartEnrollProjects.staff.noStaffHint') }}
                                    </p>
                                </div>
                            }

                            @if (canInvite() && canManageWorkspaceStaff() && workspaceStaffContextLoaded) {
                                <!-- Workspace Seat Limit Banner (Zero-Yellow Alert Rule) -->
                                <div
                                    class="mx-5 mb-5 flex items-start gap-3 rounded-xl border px-4 py-3.5 text-sm md:mx-6"
                                    [ngClass]="{
                                        'border-indigo-200/80 bg-gradient-to-r from-indigo-50/90 via-blue-50/70 to-white text-indigo-950 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 dark:text-indigo-100':
                                            hasSubscription && canAddMoreWorkspaceStaff(),
                                        'border-indigo-300/90 bg-gradient-to-r from-indigo-50 via-blue-50/80 to-white text-indigo-950 dark:border-indigo-800/70 dark:from-indigo-950/70 dark:via-slate-900 dark:to-zinc-900 dark:text-indigo-100':
                                            hasSubscription && !canAddMoreWorkspaceStaff(),
                                        'border-rose-200/80 bg-gradient-to-r from-rose-50/90 via-indigo-50/40 to-white text-rose-950 dark:border-rose-900/60 dark:from-rose-950/40 dark:via-indigo-950/20 dark:to-zinc-900 dark:text-rose-100':
                                            !hasSubscription,
                                    }"
                                >
                                    <mat-icon
                                        aria-hidden="true"
                                        class="mt-0.5 shrink-0 !h-5 !w-5 !text-[20px]"
                                        [ngClass]="{
                                            'text-indigo-600 dark:text-indigo-400': hasSubscription,
                                            'text-rose-600 dark:text-rose-400': !hasSubscription,
                                        }"
                                    >
                                        info_outline
                                    </mat-icon>
                                    <p class="m-0 flex-1 leading-relaxed">
                                        @if (hasSubscription) {
                                            {{ t('settings.team.limit_info_1') }}
                                            <span class="font-semibold">{{
                                                selectedSubscription?.name === 'PyG' ? 'PAYG' : selectedSubscription?.name
                                            }}</span>
                                            {{ t('settings.team.limit_info_2') }}
                                            <span class="font-semibold tabular-nums">{{ staffLimit }}</span>
                                            {{ t('settings.team.limit_info_3') }}
                                            (<span class="font-semibold tabular-nums"
                                                >{{ workspaceStaffCount }}/{{ staffLimit }}</span
                                            >
                                            {{ t('settings.team.used') }})
                                        } @else {
                                            {{ t('settings.team.no_plan_warning') }}
                                        }
                                        <a
                                            routerLink="/subscription-plans"
                                            class="ml-1.5 font-semibold underline underline-offset-2 transition-opacity hover:opacity-80"
                                            [ngClass]="{
                                                'text-indigo-700 dark:text-indigo-300': hasSubscription,
                                                'text-rose-700 dark:text-rose-300': !hasSubscription,
                                            }"
                                            >{{ t('settings.team.view_plans') }}</a
                                        >
                                    </p>
                                </div>

                                <!-- Inline Workspace Staff Form (Accessible Form Pattern) -->
                                <form
                                    class="mx-5 mb-6 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-5 dark:border-zinc-800 dark:bg-zinc-950/60 md:mx-6 md:p-6"
                                    [formGroup]="workspaceStaffForm"
                                    (ngSubmit)="saveWorkspaceStaff()"
                                    aria-labelledby="inline-workspace-form-title"
                                    novalidate
                                >
                                    <h3
                                        id="inline-workspace-form-title"
                                        class="text-sm font-semibold text-zinc-950 dark:text-zinc-50"
                                    >
                                        {{ t('smartEnrollProjects.staff.inlineWorkspaceTitle') }}
                                    </h3>
                                    <p class="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                                        {{ t('smartEnrollProjects.staff.inlineWorkspaceSubtitle') }}
                                    </p>

                                    <div class="mt-5 grid gap-4 sm:grid-cols-2">
                                        <div>
                                            <label
                                                for="ws-staff-name"
                                                class="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                                            >
                                                {{ t('settings.team.full_name') }}
                                                <span aria-hidden="true" class="text-rose-500">*</span>
                                            </label>
                                            <input
                                                id="ws-staff-name"
                                                name="name"
                                                type="text"
                                                formControlName="name"
                                                autocomplete="name"
                                                enterkeyhint="next"
                                                required
                                                minlength="2"
                                                [attr.aria-invalid]="
                                                    workspaceStaffForm.get('name')?.touched &&
                                                    workspaceStaffForm.get('name')?.invalid
                                                        ? 'true'
                                                        : null
                                                "
                                                class="staff-form-control mt-1.5 h-11 w-full rounded-xl border border-zinc-200 bg-white px-3.5 text-sm text-zinc-950 transition-colors hover:border-zinc-300 focus:border-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/15 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-600 dark:focus:border-zinc-500 dark:focus-visible:ring-zinc-100/15"
                                            />
                                        </div>

                                        <div>
                                            <label
                                                for="ws-staff-email"
                                                class="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                                            >
                                                {{ t('settings.team.email') }}
                                                <span aria-hidden="true" class="text-rose-500">*</span>
                                            </label>
                                            <input
                                                id="ws-staff-email"
                                                name="email"
                                                type="email"
                                                formControlName="email"
                                                autocomplete="email"
                                                autocorrect="off"
                                                autocapitalize="none"
                                                spellcheck="false"
                                                enterkeyhint="next"
                                                required
                                                [attr.aria-invalid]="
                                                    workspaceStaffForm.get('email')?.touched &&
                                                    workspaceStaffForm.get('email')?.invalid
                                                        ? 'true'
                                                        : null
                                                "
                                                class="staff-form-control mt-1.5 h-11 w-full rounded-xl border border-zinc-200 bg-white px-3.5 text-sm text-zinc-950 transition-colors hover:border-zinc-300 focus:border-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/15 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-600 dark:focus:border-zinc-500 dark:focus-visible:ring-zinc-100/15"
                                            />
                                        </div>

                                        <div>
                                            <label
                                                for="ws-staff-country"
                                                class="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                                            >
                                                {{ t('settings.team.country_code') }}
                                            </label>
                                            <div class="relative mt-1.5 flex items-center">
                                                <select
                                                    id="ws-staff-country"
                                                    name="countryCode"
                                                    formControlName="countryCode"
                                                    autocomplete="tel-country-code"
                                                    class="staff-native-select h-11 w-full appearance-none rounded-xl border border-zinc-200 bg-white pl-3.5 pr-10 text-sm text-zinc-950 transition-colors hover:border-zinc-300 focus:border-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/15 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-600 dark:focus:border-zinc-500 dark:focus-visible:ring-zinc-100/15"
                                                >
                                                    @for (c of countryCodes; track c.dialCode + c.name) {
                                                        <option [value]="c.dialCode">{{ c.dialCode }} {{ c.name }}</option>
                                                    }
                                                </select>
                                                <mat-icon
                                                    aria-hidden="true"
                                                    class="pointer-events-none absolute right-3 !h-4 !w-4 !text-[16px] text-zinc-500 dark:text-zinc-400"
                                                >
                                                    expand_more
                                                </mat-icon>
                                            </div>
                                        </div>

                                        <div>
                                            <label
                                                for="ws-staff-phone"
                                                class="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                                            >
                                                {{ t('settings.team.phone') }}
                                                <span aria-hidden="true" class="text-rose-500">*</span>
                                            </label>
                                            <input
                                                id="ws-staff-phone"
                                                name="phone"
                                                type="tel"
                                                inputmode="tel"
                                                formControlName="phone"
                                                autocomplete="tel-national"
                                                enterkeyhint="next"
                                                required
                                                [attr.aria-invalid]="
                                                    workspaceStaffForm.get('phone')?.touched &&
                                                    workspaceStaffForm.get('phone')?.invalid
                                                        ? 'true'
                                                        : null
                                                "
                                                class="staff-form-control mt-1.5 h-11 w-full rounded-xl border border-zinc-200 bg-white px-3.5 text-sm text-zinc-950 transition-colors hover:border-zinc-300 focus:border-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/15 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-600 dark:focus:border-zinc-500 dark:focus-visible:ring-zinc-100/15"
                                            />
                                        </div>

                                        <div class="sm:col-span-2 sm:max-w-xs">
                                            <label
                                                for="ws-staff-role"
                                                class="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                                            >
                                                {{ t('settings.team.role') }}
                                            </label>
                                            <div class="relative mt-1.5 flex items-center">
                                                <select
                                                    id="ws-staff-role"
                                                    name="role"
                                                    formControlName="role"
                                                    class="staff-native-select h-11 w-full appearance-none rounded-xl border border-zinc-200 bg-white pl-3.5 pr-10 text-sm text-zinc-950 transition-colors hover:border-zinc-300 focus:border-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/15 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-600 dark:focus:border-zinc-500 dark:focus-visible:ring-zinc-100/15"
                                                >
                                                    <option value="empleado">{{ t('settings.team.role_empleado') }}</option>
                                                    <option value="contabilidad">
                                                        {{ t('settings.team.role_contabilidad') }}
                                                    </option>
                                                    <option value="desarrollador">
                                                        {{ t('settings.team.role_desarrollador') }}
                                                    </option>
                                                    <option value="administrador">
                                                        {{ t('settings.team.role_administrador') }}
                                                    </option>
                                                </select>
                                                <mat-icon
                                                    aria-hidden="true"
                                                    class="pointer-events-none absolute right-3 !h-4 !w-4 !text-[16px] text-zinc-500 dark:text-zinc-400"
                                                >
                                                    expand_more
                                                </mat-icon>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="mt-5">
                                        <button
                                            type="submit"
                                            class="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30 disabled:cursor-not-allowed disabled:opacity-45 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:ring-zinc-100/30 sm:w-auto sm:min-w-[132px]"
                                            [disabled]="
                                                isSavingWorkspaceStaff ||
                                                workspaceStaffForm.invalid ||
                                                !canAddMoreWorkspaceStaff()
                                            "
                                        >
                                            @if (!isSavingWorkspaceStaff) {
                                                <span>{{ t('settings.team.save') }}</span>
                                            } @else {
                                                <mat-progress-spinner
                                                    class="obsidian-spinner"
                                                    diameter="18"
                                                    mode="indeterminate"
                                                ></mat-progress-spinner>
                                            }
                                        </button>
                                    </div>
                                </form>
                            }
                        }
                    </section>
                }

                <!-- Footer Action Bar -->
                <footer
                    class="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 pt-5 dark:border-zinc-800"
                >
                    <button
                        type="button"
                        class="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-zinc-200/90 bg-white px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/15 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-100/15"
                        (click)="goBack()"
                    >
                        <mat-icon aria-hidden="true" class="!h-4 !w-4 !text-[16px]">arrow_back</mat-icon>
                        <span>{{ t('smartEnrollProjects.staff.goBack') }}</span>
                    </button>

                    @if (canInvite()) {
                        <button
                            type="button"
                            class="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30 disabled:cursor-not-allowed disabled:opacity-45 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:ring-zinc-100/30"
                            [disabled]="isSavingDisabled"
                            (click)="createMembers()"
                        >
                            @if (!saving()) {
                                <span>{{ t('smartEnrollProjects.staff.sendInvitations') }}</span>
                                @if (selectedCount > 0) {
                                    <span
                                        class="inline-flex min-w-[20px] items-center justify-center rounded-full bg-white/20 px-1.5 py-0.5 text-xs font-semibold tabular-nums text-white dark:bg-zinc-950/15 dark:text-zinc-950"
                                    >
                                        {{ selectedCount }}
                                    </span>
                                }
                            } @else {
                                <mat-progress-spinner
                                    class="obsidian-spinner"
                                    diameter="18"
                                    mode="indeterminate"
                                ></mat-progress-spinner>
                            }
                        </button>
                    }
                </footer>
            }
        </main>
    </div>
</ng-container>
`, styles: ["/* src/app/modules/smart-enroll/projects/project-staff/project-staff.component.scss */\n:host {\n  display: block;\n}\n.obsidian-spinner {\n  --mdc-circular-progress-active-indicator-color: currentColor;\n}\n.staff-table-region {\n  container-type: inline-size;\n}\n.staff-table-region:focus-visible {\n  outline: 2px solid rgba(24, 24, 27, 0.35);\n  outline-offset: -2px;\n}\n.staff-native-select {\n  -webkit-appearance: none;\n  -moz-appearance: none;\n  appearance: none;\n  background-image: none;\n  cursor: pointer;\n}\n.staff-native-select::picker-icon {\n  display: none;\n}\n.staff-native-select::-ms-expand {\n  display: none;\n}\n.staff-form-control:user-invalid {\n  border-color: rgba(225, 29, 72, 0.7);\n}\n.invite-row.is-selected {\n  background-color: rgba(244, 244, 245, 0.75);\n}\n:host-context(.dark) .staff-table-region:focus-visible {\n  outline-color: rgba(244, 244, 245, 0.35);\n}\n:host-context(.dark) .staff-form-control:user-invalid {\n  border-color: rgba(251, 113, 133, 0.65);\n}\n:host-context(.dark) .invite-row.is-selected {\n  background-color: rgba(39, 39, 42, 0.65);\n}\n@container (width < 640px) {\n  .staff-table {\n    display: block;\n  }\n  .staff-table thead {\n    display: none;\n  }\n  .staff-table tbody {\n    display: block;\n  }\n  .staff-table tr {\n    display: grid;\n    grid-template-columns: 1fr;\n    gap: 0.5rem;\n    padding: 1rem 1.25rem;\n  }\n  .staff-table th.staff-row-header,\n  .staff-table td {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.75rem;\n    padding: 0;\n    max-width: none;\n  }\n  .staff-table th.staff-row-header {\n    justify-content: flex-start;\n  }\n  .staff-table td[data-label]::before {\n    content: attr(data-label);\n    font-size: 0.6875rem;\n    font-weight: 600;\n    letter-spacing: 0.05em;\n    text-transform: uppercase;\n    color: rgb(113, 113, 122);\n    flex-shrink: 0;\n  }\n  .staff-table td.staff-checkbox-cell {\n    justify-content: flex-start;\n    width: auto;\n  }\n  .staff-table td.staff-actions-cell {\n    justify-content: flex-end;\n    padding-top: 0.25rem;\n  }\n  :host-context(.dark) .staff-table td[data-label]::before {\n    color: rgb(161, 161, 170);\n  }\n}\n/*# sourceMappingURL=project-staff.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProjectStaffComponent, { className: "ProjectStaffComponent", filePath: "src/app/modules/smart-enroll/projects/project-staff/project-staff.component.ts", lineNumber: 43 });
})();
export {
  ProjectStaffComponent
};
//# sourceMappingURL=chunk-PXQE7BGN.js.map
