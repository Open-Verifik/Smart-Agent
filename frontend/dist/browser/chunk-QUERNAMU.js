import {
  SmartAccessProjectsService
} from "./chunk-R6ED63XQ.js";
import {
  resolveStaffSaveErrorMessage
} from "./chunk-L2EQFRY4.js";
import {
  SettingsService
} from "./chunk-GBQTCPO3.js";
import {
  resolveDocsBaseUrl
} from "./chunk-DCUT7NRX.js";
import {
  DateTime
} from "./chunk-MTXLDCTH.js";
import "./chunk-YNPVAWOY.js";
import "./chunk-PM3ZUNX6.js";
import {
  CountryService
} from "./chunk-EWT2CZE3.js";
import "./chunk-H7FI7BE5.js";
import "./chunk-3HYL6F6E.js";
import "./chunk-NOINB7C5.js";
import "./chunk-CF4IDGAL.js";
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
import "./chunk-BOPQWDYI.js";
import "./chunk-XLFNIMH2.js";
import "./chunk-YMC5AB4W.js";
import {
  StaffPermissionService
} from "./chunk-PIXJR42P.js";
import "./chunk-67MX4CI5.js";
import "./chunk-M3252ONK.js";
import "./chunk-72TCHCHO.js";
import "./chunk-WFFCZIAA.js";
import "./chunk-DECLK5W6.js";
import "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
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
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
} from "./chunk-6OLU52GS.js";
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule
} from "./chunk-7WWERYGF.js";
import "./chunk-E7WJJ6NH.js";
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

// src/app/modules/smart-access/projects/project-staff/access-project-staff.component.ts
var _c0 = (a0) => ["/smart-access/projects", a0];
var _c1 = (a0, a1) => ({ current: a0, total: a1 });
var _forTrack0 = ($index, $item) => $item._id;
var _forTrack1 = ($index, $item) => $item.dialCode + $item.name;
function AccessProjectStaffComponent_ng_container_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-icon", 6);
    \u0275\u0275elementStart(1, "a", 27);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(2, _c0, ctx_r1.project()._id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.project().name, " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_22_Template(rf, ctx) {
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
function AccessProjectStaffComponent_ng_container_0_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275element(1, "mat-icon", 28);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 1, ctx_r1.loadError()));
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275element(1, "mat-progress-spinner", 29);
    \u0275\u0275elementEnd();
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const member_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", member_r4.staff.email, " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const member_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.lastActiveDisplay(member_r4.lastActive), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.list.neverLoggedIn"), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const member_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.lastActiveDisplay(member_r4.lastActive), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 55);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.list.neverLoggedIn"), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 57);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const member_r4 = \u0275\u0275nextContext().$implicit;
    const t_r5 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.roles." + member_r4.role), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_17_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 64);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const role_r7 = ctx.$implicit;
    const t_r5 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275property("value", role_r7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.roles." + role_r7), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 58)(1, "select", 63);
    \u0275\u0275listener("change", function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_17_Template_select_change_1_listener($event) {
      \u0275\u0275restoreView(_r6);
      const member_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onMemberRoleChange(member_r4, $event));
    });
    \u0275\u0275repeaterCreate(2, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_17_For_3_Template, 2, 2, "option", 64, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "mat-icon", 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const member_r4 = \u0275\u0275nextContext().$implicit;
    const t_r5 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("value", member_r4.role)("disabled", ctx_r1.isUpdatingOrRemoving(member_r4));
    \u0275\u0275attribute("aria-label", t_r5("smartAccessProjects.staff.role") + ": " + ((member_r4.staff == null ? null : member_r4.staff.name) || ""));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.roles);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 59);
    \u0275\u0275element(1, "span", 66);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.accepted"), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 60);
    \u0275\u0275element(1, "span", 67);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.invited"), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 68);
    \u0275\u0275listener("click", function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_22_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const member_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.removeMember(member_r4));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const member_r4 = \u0275\u0275nextContext().$implicit;
    const t_r5 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.isUpdatingOrRemoving(member_r4));
    \u0275\u0275attribute("aria-label", t_r5("smartAccessProjects.staff.removeFromProject") + ": " + ((member_r4.staff == null ? null : member_r4.staff.name) || ""));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.removeFromProject"), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 47)(1, "th", 48)(2, "div", 49)(3, "div", 50);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 13)(6, "div", 51);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_8_Template, 2, 1, "div", 52);
    \u0275\u0275elementStart(9, "div", 53);
    \u0275\u0275template(10, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_10_Template, 1, 1)(11, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_11_Template, 1, 1);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(12, "td", 54);
    \u0275\u0275template(13, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_13_Template, 1, 1)(14, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_14_Template, 2, 1, "span", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td", 56);
    \u0275\u0275template(16, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_16_Template, 2, 1, "span", 57)(17, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_17_Template, 5, 3, "div", 58);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "td", 56);
    \u0275\u0275template(19, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_19_Template, 3, 1, "span", 59)(20, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_20_Template, 3, 1, "span", 60);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "td", 61);
    \u0275\u0275template(22, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Conditional_22_Template, 2, 3, "button", 62);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const member_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatAcronym(member_r4.staff == null ? null : member_r4.staff.name), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", member_r4.staff == null ? null : member_r4.staff.name, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((member_r4.staff == null ? null : member_r4.staff.email) ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(member_r4.lastActive ? 10 : 11);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(member_r4.lastActive ? 13 : 14);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(!ctx_r1.canUpdateRole(member_r4) ? 16 : 17);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(member_r4.acceptedAt ? 19 : 20);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.canRemoveMember(member_r4) ? 22 : -1);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36)(1, "table", 41)(2, "caption", 42);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "thead", 43)(5, "tr")(6, "th", 44);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 45);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 44);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 44);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 46)(15, "span", 42);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(17, "tbody");
    \u0275\u0275repeaterCreate(18, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_For_19_Template, 23, 8, "tr", 47, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.list.members"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.username"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.lastActive"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.role"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.invitation"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r5("settings.team.actions"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.sortedMembers());
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37)(1, "div", 69);
    \u0275\u0275element(2, "mat-icon", 70);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 71);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 72);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.noMembers"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.noMembersHint"), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_10_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 83);
    \u0275\u0275listener("click", function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_10_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.onInviteSearchChange(""));
    });
    \u0275\u0275element(1, "mat-icon", 84);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275attribute("aria-label", t_r5("projectList.clearFilters"));
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "search", 76)(1, "label", 78);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 79);
    \u0275\u0275element(4, "mat-icon", 80);
    \u0275\u0275elementStart(5, "input", 81);
    \u0275\u0275listener("input", function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_10_Template_input_input_5_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onInviteSearchChange($event.target.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_10_Conditional_6_Template, 2, 1, "button", 82);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.searchRecords"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx_r1.inviteSearch())("placeholder", t_r5("smartAccessProjects.searchRecords"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.inviteSearch() ? 6 : -1);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_12_Conditional_0_For_19_For_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 64);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const role_r14 = ctx.$implicit;
    const t_r5 = \u0275\u0275nextContext(6).$implicit;
    \u0275\u0275property("value", role_r14);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.roles." + role_r14), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_12_Conditional_0_For_19_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(6).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.addToProject"), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_12_Conditional_0_For_19_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 96);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_12_Conditional_0_For_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 89)(1, "td", 91)(2, "input", 92);
    \u0275\u0275listener("change", function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_12_Conditional_0_For_19_Template_input_change_2_listener() {
      const staff_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r1.toggleSelection(staff_r13));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "th", 48)(4, "div", 49)(5, "div", 50);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 13)(8, "div", 51);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 93);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(12, "td", 94);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td", 56)(15, "div", 58)(16, "select", 63);
    \u0275\u0275listener("change", function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_12_Conditional_0_For_19_Template_select_change_16_listener($event) {
      const staff_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r1.onInviteRoleChange(staff_r13, $event));
    });
    \u0275\u0275repeaterCreate(17, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_12_Conditional_0_For_19_For_18_Template, 2, 2, "option", 64, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275element(19, "mat-icon", 65);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "td", 61)(21, "button", 95);
    \u0275\u0275listener("click", function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_12_Conditional_0_For_19_Template_button_click_21_listener() {
      const staff_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r1.createMember(staff_r13));
    });
    \u0275\u0275template(22, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_12_Conditional_0_For_19_Conditional_22_Template, 1, 1)(23, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_12_Conditional_0_For_19_Conditional_23_Template, 1, 0, "span", 96);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const staff_r13 = ctx.$implicit;
    const t_r5 = \u0275\u0275nextContext(5).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", staff_r13.selected ? "bg-zinc-50/90 dark:bg-zinc-800/50" : "");
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", !!staff_r13.selected)("disabled", ctx_r1.isInviting(staff_r13) || ctx_r1.saving());
    \u0275\u0275attribute("aria-label", staff_r13.name || staff_r13.email);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatAcronym(staff_r13.name), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", staff_r13.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", staff_r13.email, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", staff_r13.email, " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("value", staff_r13.role || "viewer")("disabled", ctx_r1.isInviting(staff_r13) || ctx_r1.saving());
    \u0275\u0275attribute("aria-label", t_r5("smartAccessProjects.staff.role") + ": " + (staff_r13.name || staff_r13.email));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.roles);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", !ctx_r1.canInvite() || ctx_r1.isInviting(staff_r13) || ctx_r1.saving());
    \u0275\u0275attribute("aria-label", t_r5("smartAccessProjects.staff.addToProject") + ": " + (staff_r13.name || staff_r13.email));
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.isInviting(staff_r13) ? 22 : 23);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_12_Conditional_0_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 90)(1, "span", 97);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 98)(4, "button", 99);
    \u0275\u0275listener("click", function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_12_Conditional_0_Conditional_20_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r1.changePage(ctx_r1.currentPage() - 1));
    });
    \u0275\u0275elementStart(5, "mat-icon", 100);
    \u0275\u0275text(6, " chevron_left ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 99);
    \u0275\u0275listener("click", function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_12_Conditional_0_Conditional_20_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r1.changePage(ctx_r1.currentPage() + 1));
    });
    \u0275\u0275elementStart(8, "mat-icon", 100);
    \u0275\u0275text(9, " chevron_right ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(5).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.page", \u0275\u0275pureFunction2(5, _c1, ctx_r1.currentPage(), ctx_r1.totalPages)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.currentPage() === 1);
    \u0275\u0275attribute("aria-label", t_r5("smartAccessProjects.staff.page", \u0275\u0275pureFunction2(8, _c1, ctx_r1.currentPage() - 1, ctx_r1.totalPages)));
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.currentPage() === ctx_r1.totalPages);
    \u0275\u0275attribute("aria-label", t_r5("smartAccessProjects.staff.page", \u0275\u0275pureFunction2(11, _c1, ctx_r1.currentPage() + 1, ctx_r1.totalPages)));
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_12_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 86)(1, "table", 41)(2, "caption", 42);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "thead", 43)(5, "tr")(6, "th", 87)(7, "input", 88);
    \u0275\u0275listener("change", function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_12_Conditional_0_Template_input_change_7_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.selectAll());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "th", 44);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 45);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 44);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 46)(15, "span", 42);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(17, "tbody");
    \u0275\u0275repeaterCreate(18, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_12_Conditional_0_For_19_Template, 24, 14, "tr", 89, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(20, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_12_Conditional_0_Conditional_20_Template, 10, 14, "div", 90);
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.inviteTitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("checked", ctx_r1.isAllSelected)("indeterminate", !ctx_r1.isAllSelected && ctx_r1.hasSomeFilteredSelected)("disabled", ctx_r1.saving());
    \u0275\u0275attribute("aria-label", t_r5("smartAccessProjects.staff.inviteTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.username"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.email"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.role"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r5("settings.team.actions"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.paginatedStaff());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.totalPages > 1 ? 20 : -1);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 85)(1, "p", 71);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 101);
    \u0275\u0275listener("click", function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_12_Conditional_1_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.onInviteSearchChange(""));
    });
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.recordsEmpty"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("projectList.clearFilters"), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_12_Conditional_0_Template, 21, 10)(1, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_12_Conditional_1_Template, 5, 2, "div", 85);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275conditional(ctx_r1.filteredStaffs().length > 0 ? 0 : 1);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_13_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 71);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 72);
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "a", 103);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.noStaffAvailable"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.noStaffAvailableHintBefore"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.noStaffAvailableHintLink"), " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.noStaffAvailableHintAfter"), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_13_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 71);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 72);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.noStaff"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.noStaffHint"), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_13_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275elementStart(1, "span", 133);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "span", 134);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementStart(7, "span", 134);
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
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_13_Conditional_6_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.no_plan_warning"), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_13_Conditional_6_For_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 64);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r18 = ctx.$implicit;
    \u0275\u0275property("value", c_r18.dialCode);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", c_r18.dialCode, " ", c_r18.name, " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_13_Conditional_6_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.save"), " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_13_Conditional_6_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 132);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_13_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 104);
    \u0275\u0275element(1, "mat-icon", 105);
    \u0275\u0275elementStart(2, "p", 106);
    \u0275\u0275template(3, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_13_Conditional_6_Conditional_3_Template, 10, 8)(4, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_13_Conditional_6_Conditional_4_Template, 1, 1);
    \u0275\u0275elementStart(5, "a", 107);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "form", 108);
    \u0275\u0275listener("ngSubmit", function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_13_Conditional_6_Template_form_ngSubmit_7_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.saveWorkspaceStaff());
    });
    \u0275\u0275elementStart(8, "h3", 109);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 110);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 111)(13, "div", 112)(14, "label", 113);
    \u0275\u0275text(15);
    \u0275\u0275elementStart(16, "span", 114);
    \u0275\u0275text(17, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(18, "input", 115);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 112)(20, "label", 116);
    \u0275\u0275text(21);
    \u0275\u0275elementStart(22, "span", 114);
    \u0275\u0275text(23, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(24, "input", 117);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 112)(26, "label", 118);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 79)(29, "select", 119);
    \u0275\u0275repeaterCreate(30, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_13_Conditional_6_For_31_Template, 2, 3, "option", 64, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275element(32, "mat-icon", 65);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 112)(34, "label", 120);
    \u0275\u0275text(35);
    \u0275\u0275elementStart(36, "span", 114);
    \u0275\u0275text(37, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(38, "input", 121);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "div", 122)(40, "label", 123);
    \u0275\u0275text(41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "div", 124)(43, "select", 125)(44, "option", 126);
    \u0275\u0275text(45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "option", 127);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "option", 128);
    \u0275\u0275text(49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "option", 129);
    \u0275\u0275text(51);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(52, "mat-icon", 65);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(53, "div", 130)(54, "button", 131);
    \u0275\u0275template(55, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_13_Conditional_6_Conditional_55_Template, 1, 1)(56, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_13_Conditional_6_Conditional_56_Template, 1, 0, "span", 132);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.hasSubscription ? "border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white text-indigo-950 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-blue-950/30 dark:to-zinc-900 dark:text-indigo-100" : "border-rose-200/90 bg-gradient-to-r from-rose-50/90 via-white to-indigo-50/60 text-rose-950 dark:border-rose-900/60 dark:from-rose-950/40 dark:via-zinc-900 dark:to-indigo-950/30 dark:text-rose-100");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.hasSubscription ? "text-indigo-600 dark:text-indigo-300" : "text-rose-600 dark:text-rose-300")("svgIcon", ctx_r1.hasSubscription ? "heroicons_outline:information-circle" : "heroicons_outline:exclamation-circle");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.hasSubscription ? 3 : 4);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.view_plans"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.workspaceStaffForm);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.inlineWorkspaceTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.inlineWorkspaceSubtitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.full_name"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.email"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.country_code"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.countryCodes);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.phone"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.role"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.role_empleado"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.role_contabilidad"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.role_desarrollador"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("settings.team.role_administrador"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.isSavingWorkspaceStaff || ctx_r1.workspaceStaffForm.invalid || !ctx_r1.canAddMoreWorkspaceStaff());
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.isSavingWorkspaceStaff ? 55 : 56);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 77)(1, "div", 102)(2, "div", 69);
    \u0275\u0275element(3, "mat-icon", 70);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_13_Conditional_4_Template, 7, 4)(5, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_13_Conditional_5_Template, 4, 2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_13_Conditional_6_Template, 57, 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.sortedMembers().length ? 4 : 5);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.canInvite() && ctx_r1.canManageWorkspaceStaff() && ctx_r1.workspaceStaffContextLoaded ? 6 : -1);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 30)(1, "div", 73)(2, "div", 13)(3, "div", 32)(4, "h2", 74);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 34);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "p", 75);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_10_Template, 7, 4, "search", 76);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 35);
    \u0275\u0275template(12, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_12_Template, 2, 1)(13, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Conditional_13_Template, 7, 2, "div", 77);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.inviteTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.staffs().length, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.inviteSubtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.staffs().length > 3 ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.staffs().length > 0 ? 12 : !ctx_r1.loading() ? 13 : -1);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_16_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 136);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.selectedCount, " ");
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_16_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_16_Conditional_1_Conditional_2_Template, 2, 1, "span", 136);
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r5("smartAccessProjects.staff.sendInvitations"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.selectedCount > 0 ? 2 : -1);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_16_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 132);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 135);
    \u0275\u0275listener("click", function AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_16_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.createMembers());
    });
    \u0275\u0275template(1, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_16_Conditional_1_Template, 3, 2)(2, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_16_Conditional_2_Template, 1, 0, "span", 132);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r1.isSavingDisabled);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.saving() ? 1 : 2);
  }
}
function AccessProjectStaffComponent_ng_container_0_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 30)(1, "div", 31)(2, "div", 32)(3, "h2", 33);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 34);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "div", 35);
    \u0275\u0275template(8, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_8_Template, 20, 6, "div", 36)(9, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_9_Template, 7, 2, "div", 37);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_10_Template, 14, 5, "section", 30);
    \u0275\u0275elementStart(11, "footer", 38)(12, "button", 39);
    \u0275\u0275listener("click", function AccessProjectStaffComponent_ng_container_0_Conditional_41_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goBack());
    });
    \u0275\u0275element(13, "mat-icon", 12);
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(16, AccessProjectStaffComponent_ng_container_0_Conditional_41_Conditional_16_Template, 3, 2, "button", 40);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.list.members"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.sortedMembers().length, " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.sortedMembers().length > 0 ? 8 : !ctx_r1.loading() ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.canInvite() ? 10 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r5("smartAccessProjects.staff.goBack"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canInvite() ? 16 : -1);
  }
}
function AccessProjectStaffComponent_ng_container_0_Template(rf, ctx) {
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
    \u0275\u0275template(10, AccessProjectStaffComponent_ng_container_0_Conditional_10_Template, 3, 4);
    \u0275\u0275element(11, "mat-icon", 6);
    \u0275\u0275elementStart(12, "span", 8);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 9)(15, "div", 10)(16, "button", 11);
    \u0275\u0275listener("click", function AccessProjectStaffComponent_ng_container_0_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goBack());
    });
    \u0275\u0275element(17, "mat-icon", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 13)(19, "div", 14)(20, "h1", 15);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275template(22, AccessProjectStaffComponent_ng_container_0_Conditional_22_Template, 2, 1, "span", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "p", 17);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "div", 18)(26, "a", 19);
    \u0275\u0275element(27, "mat-icon", 20);
    \u0275\u0275elementStart(28, "span");
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span", 21);
    \u0275\u0275text(31, "\u203A");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span");
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "a", 22)(35, "span");
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275element(37, "mat-icon", 23);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(38, "main", 24);
    \u0275\u0275template(39, AccessProjectStaffComponent_ng_container_0_Conditional_39_Template, 5, 3, "div", 25)(40, AccessProjectStaffComponent_ng_container_0_Conditional_40_Template, 2, 0, "div", 26)(41, AccessProjectStaffComponent_ng_container_0_Conditional_41_Template, 17, 6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const t_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r5("nav.smart_access"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_3_0 = ctx_r1.project()) == null ? null : tmp_3_0._id) && ((tmp_3_0 = ctx_r1.project()) == null ? null : tmp_3_0.name) ? 10 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.title"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", t_r5("smartAccessProjects.staff.goBack"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.title"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.loading() && ctx_r1.sortedMembers().length > 0 ? 22 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.staff.subtitle"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r5("nav.settings"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r5("settings.team.title"));
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r1.docUrl(), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5("smartAccessProjects.staff.documentation"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.loadError() ? 39 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loading() && !ctx_r1.projectMembers().length && !ctx_r1.staffs().length ? 40 : ctx_r1.project() ? 41 : -1);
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
    this.inviteSearch = signal("");
    this.itemsPerPage = 5;
    this.roles = ["viewer", "editor", "admin"];
    this.selectedStaffIdMap = {};
    this.filteredStaffs = computed(() => {
      const list = this.staffs();
      const query = this.inviteSearch().trim().toLowerCase();
      if (!query)
        return list;
      return list.filter((staff) => (staff.name ?? "").toLowerCase().includes(query) || (staff.email ?? "").toLowerCase().includes(query));
    });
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
  get selectedCount() {
    return Object.keys(this.selectedStaffIdMap).length;
  }
  get hasSelectedStaff() {
    return this.selectedCount > 0;
  }
  get isAllSelected() {
    const visible = this.filteredStaffs();
    return visible.length > 0 && visible.every((st) => !!this.selectedStaffIdMap[st._id]);
  }
  get hasSomeFilteredSelected() {
    const visible = this.filteredStaffs();
    return visible.some((st) => !!this.selectedStaffIdMap[st._id]);
  }
  get isSavingDisabled() {
    return !this.hasSelectedStaff || this.saving();
  }
  onInviteSearchChange(value) {
    this.inviteSearch.set(value);
    this.currentPage.set(1);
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
    const base = resolveDocsBaseUrl();
    const lang = this._transloco.getActiveLang();
    const useEn = lang === "fr" || lang !== "es";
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
      this._router.navigate(["/smart-access/projects"]);
      return;
    }
    this._goToProjects();
  }
  changePage(page) {
    this.currentPage.set(page);
  }
  selectAll() {
    const staffList = this.filteredStaffs();
    if (this.isAllSelected) {
      staffList.forEach((st) => {
        delete this.selectedStaffIdMap[st._id];
        st.selected = false;
      });
      this.staffs.set([...this.staffs()]);
      return;
    }
    staffList.forEach((st) => {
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
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccessProjectStaffComponent, selectors: [["smart-access-project-staff"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "flex", "min-h-full", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "border-b", "border-zinc-200/80", "bg-white", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "mx-auto", "max-w-5xl", "px-5", "py-5", "md:px-7", "md:py-6"], ["aria-label", "Breadcrumb", 1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/chat", 1, "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-950", "hover:underline", "dark:text-zinc-400", "dark:hover:text-zinc-100"], ["aria-hidden", "true", "svgIcon", "heroicons_solid:chevron-right", 1, "icon-size-4", "mx-1.5", "text-zinc-400", "dark:text-zinc-600"], ["routerLink", "/smart-access/projects", 1, "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-950", "hover:underline", "dark:text-zinc-400", "dark:hover:text-zinc-100"], ["aria-current", "page", 1, "font-semibold", "text-zinc-950", "dark:text-zinc-50"], [1, "mt-4", "flex", "flex-wrap", "items-start", "justify-between", "gap-4"], [1, "flex", "min-w-0", "items-start", "gap-3"], ["type", "button", 1, "mt-0.5", "inline-flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200", "bg-white", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-2", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-300", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-50", "dark:focus-visible:ring-zinc-100", "dark:focus-visible:ring-offset-zinc-900", 3, "click"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:arrow-left", 1, "!h-4", "!w-4", "!text-[16px]"], [1, "min-w-0"], [1, "flex", "flex-wrap", "items-center", "gap-2.5"], [1, "text-2xl", "font-semibold", "tracking-tight", "text-zinc-950", "dark:text-zinc-50"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100", "px-2.5", "py-0.5", "text-xs", "font-semibold", "tabular-nums", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], [1, "mt-1", "max-w-2xl", "text-sm", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "flex-wrap", "items-center", "gap-2"], ["routerLink", "/settings/team", 1, "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/80", "bg-zinc-50/80", "px-3", "py-2", "text-xs", "font-medium", "text-zinc-700", "transition-colors", "hover:bg-zinc-100", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-2", "dark:border-zinc-800", "dark:bg-zinc-950/60", "dark:text-zinc-300", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-50", "dark:focus-visible:ring-zinc-100", "dark:focus-visible:ring-offset-zinc-900"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:cog-6-tooth", 1, "!h-3.5", "!w-3.5", "!text-[14px]", "text-zinc-500", "dark:text-zinc-400"], ["aria-hidden", "true", 1, "text-zinc-400", "dark:text-zinc-500"], ["target", "_blank", "rel", "noopener noreferrer", 1, "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200", "bg-white", "px-3.5", "py-2", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-2", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", "dark:hover:text-white", "dark:focus-visible:ring-zinc-100", "dark:focus-visible:ring-offset-zinc-900", 3, "href"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:arrow-top-right-on-square", 1, "!h-3.5", "!w-3.5", "!text-[14px]", "text-zinc-500", "dark:text-zinc-400"], [1, "mx-auto", "flex", "w-full", "max-w-5xl", "flex-1", "flex-col", "gap-6", "px-5", "py-6", "md:px-7", "md:py-7"], ["role", "alert", 1, "flex", "items-start", "gap-2.5", "rounded-2xl", "border", "border-rose-200/90", "bg-gradient-to-r", "from-rose-50/90", "via-white", "to-indigo-50/50", "px-4", "py-3", "text-sm", "font-medium", "text-rose-900", "dark:border-rose-900/60", "dark:from-rose-950/40", "dark:via-zinc-900", "dark:to-indigo-950/30", "dark:text-rose-200"], [1, "flex", "flex-col", "items-center", "justify-center", "rounded-2xl", "border", "border-zinc-200/80", "bg-white", "py-16", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "max-w-[200px]", "truncate", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-950", "hover:underline", "dark:text-zinc-400", "dark:hover:text-zinc-100", 3, "routerLink"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:exclamation-circle", 1, "mt-0.5", "!h-4", "!w-4", "shrink-0", "!text-[16px]", "text-rose-600", "dark:text-rose-400"], ["diameter", "36", "mode", "indeterminate"], [1, "flex", "flex-col", "gap-3"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], [1, "flex", "items-center", "gap-2"], ["id", "project-members-heading", 1, "text-base", "font-semibold", "tracking-tight", "text-zinc-950", "dark:text-zinc-50"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100", "px-2", "py-0.5", "text-[11px]", "font-semibold", "tabular-nums", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], [1, "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/80", "bg-white", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900"], ["tabindex", "0", "role", "region", "aria-labelledby", "project-members-heading", 1, "staff-table-wrap", "overflow-x-auto"], [1, "flex", "flex-col", "items-center", "justify-center", "px-6", "py-12", "text-center"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "border-t", "border-zinc-200/80", "pt-5", "dark:border-zinc-800"], ["type", "button", 1, "inline-flex", "min-h-[40px]", "items-center", "gap-2", "rounded-xl", "border", "border-zinc-200", "bg-white", "px-4", "py-2", "text-sm", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-950", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-2", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", "dark:hover:text-white", "dark:focus-visible:ring-zinc-100", "dark:focus-visible:ring-offset-zinc-950", 3, "click"], ["type", "button", 1, "inline-flex", "min-h-[40px]", "min-w-[160px]", "items-center", "justify-center", "gap-2", "rounded-xl", "bg-zinc-950", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-2", "disabled:cursor-not-allowed", "disabled:opacity-40", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200", "dark:focus-visible:ring-zinc-100", "dark:focus-visible:ring-offset-zinc-950", 3, "disabled"], [1, "staff-table", "w-full", "text-left"], [1, "sr-only"], [1, "bg-zinc-50/80", "dark:bg-zinc-950/60"], ["scope", "col", 1, "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], ["scope", "col", 1, "hidden", "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400", "sm:table-cell"], ["scope", "col", 1, "text-right"], [1, "transition-colors", "hover:bg-zinc-50/70", "dark:hover:bg-zinc-800/40"], ["scope", "row", 1, "font-normal"], [1, "flex", "min-w-0", "items-center", "gap-3"], ["aria-hidden", "true", 1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-full", "bg-zinc-900", "text-xs", "font-semibold", "text-white", "dark:bg-zinc-100", "dark:text-zinc-950"], [1, "truncate", "text-sm", "font-semibold", "text-zinc-950", "dark:text-zinc-50"], [1, "truncate", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-0.5", "text-xs", "text-zinc-500", "dark:text-zinc-400", "sm:hidden"], [1, "hidden", "whitespace-nowrap", "text-sm", "text-zinc-600", "dark:text-zinc-400", "sm:table-cell"], [1, "text-zinc-400", "dark:text-zinc-500"], [1, "whitespace-nowrap"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100/90", "px-2.5", "py-0.5", "text-xs", "font-semibold", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], [1, "relative", "inline-flex", "items-center"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-emerald-200/80", "bg-emerald-50/70", "px-2.5", "py-0.5", "text-xs", "font-medium", "text-emerald-700", "dark:border-emerald-900/60", "dark:bg-emerald-950/40", "dark:text-emerald-300"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-zinc-200", "bg-zinc-50", "px-2.5", "py-0.5", "text-xs", "font-medium", "text-zinc-600", "dark:border-zinc-700", "dark:bg-zinc-800/80", "dark:text-zinc-300"], [1, "whitespace-nowrap", "text-right"], ["type", "button", 1, "inline-flex", "min-h-[32px]", "items-center", "rounded-lg", "px-2.5", "py-1.5", "text-xs", "font-semibold", "text-rose-600", "transition-colors", "hover:bg-rose-50", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-rose-600", "disabled:cursor-not-allowed", "disabled:opacity-45", "dark:text-rose-400", "dark:hover:bg-rose-950/40", "dark:focus-visible:ring-rose-400", 3, "disabled"], [1, "staff-select", "appearance-none", "rounded-xl", "border", "border-zinc-200", "bg-white", "py-1.5", "pl-3", "pr-9", "text-sm", "font-medium", "text-zinc-900", "transition-colors", "hover:border-zinc-300", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-100", "dark:hover:border-zinc-600", "dark:focus-visible:ring-zinc-100", 3, "change", "value", "disabled"], [3, "value"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:chevron-down", 1, "pointer-events-none", "absolute", "right-2.5", "!h-4", "!w-4", "!text-[16px]", "text-zinc-500", "dark:text-zinc-400"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full", "bg-emerald-500"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full", "bg-zinc-400", "dark:bg-zinc-500"], ["type", "button", 1, "inline-flex", "min-h-[32px]", "items-center", "rounded-lg", "px-2.5", "py-1.5", "text-xs", "font-semibold", "text-rose-600", "transition-colors", "hover:bg-rose-50", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-rose-600", "disabled:cursor-not-allowed", "disabled:opacity-45", "dark:text-rose-400", "dark:hover:bg-rose-950/40", "dark:focus-visible:ring-rose-400", 3, "click", "disabled"], [1, "mb-3", "flex", "h-11", "w-11", "items-center", "justify-center", "rounded-2xl", "border", "border-zinc-200", "bg-zinc-50", "text-zinc-500", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-400"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:user-group", 1, "!h-5", "!w-5", "!text-[20px]"], [1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-1", "max-w-md", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "flex-wrap", "items-end", "justify-between", "gap-3"], ["id", "invite-staff-heading", 1, "text-base", "font-semibold", "tracking-tight", "text-zinc-950", "dark:text-zinc-50"], [1, "mt-0.5", "text-sm", "text-zinc-500", "dark:text-zinc-400"], [1, "w-full", "sm:w-64"], [1, "flex", "flex-col", "gap-5", "p-5", "sm:p-6"], ["for", "invite-staff-search", 1, "sr-only"], [1, "relative", "flex", "items-center"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:magnifying-glass", 1, "pointer-events-none", "absolute", "left-3", "!h-4", "!w-4", "!text-[16px]", "text-zinc-400", "dark:text-zinc-500"], ["id", "invite-staff-search", "type", "search", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 1, "w-full", "rounded-xl", "border", "border-zinc-200", "bg-white", "py-2", "pl-9", "pr-8", "text-xs", "text-zinc-900", "placeholder:text-zinc-400", "transition-colors", "hover:border-zinc-300", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-100", "dark:placeholder:text-zinc-500", "dark:hover:border-zinc-600", "dark:focus-visible:ring-zinc-100", 3, "input", "value", "placeholder"], ["type", "button", 1, "absolute", "right-2", "inline-flex", "h-6", "w-6", "items-center", "justify-center", "rounded-lg", "text-zinc-400", "transition-colors", "hover:bg-zinc-100", "hover:text-zinc-700", "dark:text-zinc-500", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-200"], ["type", "button", 1, "absolute", "right-2", "inline-flex", "h-6", "w-6", "items-center", "justify-center", "rounded-lg", "text-zinc-400", "transition-colors", "hover:bg-zinc-100", "hover:text-zinc-700", "dark:text-zinc-500", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-200", 3, "click"], ["aria-hidden", "true", "svgIcon", "heroicons_outline:x-mark", 1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "flex", "flex-col", "items-center", "justify-center", "px-6", "py-10", "text-center"], ["tabindex", "0", "role", "region", "aria-labelledby", "invite-staff-heading", 1, "staff-table-wrap", "overflow-x-auto"], ["scope", "col", 1, "w-11"], ["type", "checkbox", 1, "staff-checkbox", 3, "change", "checked", "indeterminate", "disabled"], [1, "transition-colors", "hover:bg-zinc-50/70", "dark:hover:bg-zinc-800/40", 3, "ngClass"], [1, "flex", "items-center", "justify-between", "border-t", "border-zinc-100", "bg-zinc-50/60", "px-4", "py-2.5", "dark:border-zinc-800", "dark:bg-zinc-950/40"], [1, "w-11"], ["type", "checkbox", 1, "staff-checkbox", 3, "change", "checked", "disabled"], [1, "truncate", "text-xs", "text-zinc-500", "dark:text-zinc-400", "sm:hidden"], [1, "hidden", "text-sm", "text-zinc-600", "dark:text-zinc-400", "sm:table-cell"], ["type", "button", 1, "inline-flex", "min-h-[32px]", "min-w-[68px]", "items-center", "justify-center", "rounded-xl", "bg-zinc-950", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-2", "disabled:cursor-not-allowed", "disabled:opacity-40", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200", "dark:focus-visible:ring-zinc-100", "dark:focus-visible:ring-offset-zinc-900", 3, "click", "disabled"], ["aria-hidden", "true", 1, "h-3.5", "w-3.5", "animate-spin", "rounded-full", "border-2", "border-current", "border-t-transparent"], [1, "text-xs", "font-medium", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "items-center", "gap-1.5"], ["type", "button", 1, "inline-flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200", "bg-white", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "disabled:cursor-not-allowed", "disabled:opacity-40", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click", "disabled"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-[18px]"], ["type", "button", 1, "mt-3", "inline-flex", "min-h-[34px]", "items-center", "rounded-xl", "border", "border-zinc-200", "bg-white", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], [1, "flex", "flex-col", "items-center", "justify-center", "py-4", "text-center"], ["routerLink", "/settings/team", 1, "font-semibold", "text-zinc-950", "underline", "decoration-zinc-400", "underline-offset-2", "transition-colors", "hover:decoration-zinc-950", "dark:text-zinc-100", "dark:decoration-zinc-500", "dark:hover:decoration-zinc-100"], ["role", "status", 1, "flex", "items-start", "gap-3", "rounded-2xl", "border", "px-4", "py-3.5", "text-sm", "leading-relaxed", 3, "ngClass"], ["aria-hidden", "true", 1, "mt-0.5", "!h-4", "!w-4", "shrink-0", "!text-[16px]", 3, "ngClass", "svgIcon"], [1, "m-0", "text-xs", "sm:text-sm"], ["routerLink", "/subscription-plans", 1, "ml-1.5", "font-semibold", "underline", "underline-offset-2", "transition-opacity", "hover:opacity-80"], ["aria-labelledby", "inline-workspace-form-heading", 1, "rounded-2xl", "border", "border-zinc-200/80", "bg-zinc-50/60", "p-5", "dark:border-zinc-800", "dark:bg-zinc-950/50", 3, "ngSubmit", "formGroup"], ["id", "inline-workspace-form-heading", 1, "text-sm", "font-semibold", "text-zinc-950", "dark:text-zinc-50"], [1, "mt-1", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-4", "grid", "grid-cols-1", "gap-4", "sm:grid-cols-2"], [1, "flex", "flex-col", "gap-1.5"], ["for", "workspace-staff-name", 1, "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], ["aria-hidden", "true", 1, "text-rose-500"], ["id", "workspace-staff-name", "name", "name", "type", "text", "autocomplete", "name", "required", "", "formControlName", "name", 1, "w-full", "rounded-xl", "border", "border-zinc-200", "bg-white", "px-3", "py-2", "text-sm", "text-zinc-900", "transition-colors", "hover:border-zinc-300", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-100", "dark:hover:border-zinc-600", "dark:focus-visible:ring-zinc-100"], ["for", "workspace-staff-email", 1, "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], ["id", "workspace-staff-email", "name", "email", "type", "email", "autocomplete", "email", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", "required", "", "formControlName", "email", 1, "w-full", "rounded-xl", "border", "border-zinc-200", "bg-white", "px-3", "py-2", "text-sm", "text-zinc-900", "transition-colors", "hover:border-zinc-300", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-100", "dark:hover:border-zinc-600", "dark:focus-visible:ring-zinc-100"], ["for", "workspace-staff-country", 1, "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], ["id", "workspace-staff-country", "name", "countryCode", "formControlName", "countryCode", 1, "staff-select", "w-full", "appearance-none", "rounded-xl", "border", "border-zinc-200", "bg-white", "py-2", "pl-3", "pr-9", "text-sm", "font-medium", "text-zinc-900", "transition-colors", "hover:border-zinc-300", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-100", "dark:hover:border-zinc-600", "dark:focus-visible:ring-zinc-100"], ["for", "workspace-staff-phone", 1, "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], ["id", "workspace-staff-phone", "name", "phone", "type", "tel", "inputmode", "tel", "autocomplete", "tel-national", "required", "", "formControlName", "phone", 1, "w-full", "rounded-xl", "border", "border-zinc-200", "bg-white", "px-3", "py-2", "text-sm", "text-zinc-900", "transition-colors", "hover:border-zinc-300", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-100", "dark:hover:border-zinc-600", "dark:focus-visible:ring-zinc-100"], [1, "flex", "flex-col", "gap-1.5", "sm:col-span-2"], ["for", "workspace-staff-role", 1, "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "relative", "flex", "items-center", "sm:max-w-xs"], ["id", "workspace-staff-role", "name", "role", "formControlName", "role", 1, "staff-select", "w-full", "appearance-none", "rounded-xl", "border", "border-zinc-200", "bg-white", "py-2", "pl-3", "pr-9", "text-sm", "font-medium", "text-zinc-900", "transition-colors", "hover:border-zinc-300", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-100", "dark:hover:border-zinc-600", "dark:focus-visible:ring-zinc-100"], ["value", "empleado"], ["value", "contabilidad"], ["value", "desarrollador"], ["value", "administrador"], [1, "mt-5", "flex", "justify-end"], ["type", "submit", 1, "inline-flex", "min-h-[38px]", "min-w-[120px]", "items-center", "justify-center", "rounded-xl", "bg-zinc-950", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-2", "disabled:cursor-not-allowed", "disabled:opacity-40", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200", "dark:focus-visible:ring-zinc-100", "dark:focus-visible:ring-offset-zinc-900", 3, "disabled"], ["aria-hidden", "true", 1, "h-4", "w-4", "animate-spin", "rounded-full", "border-2", "border-current", "border-t-transparent"], [1, "font-semibold"], [1, "font-semibold", "tabular-nums"], ["type", "button", 1, "inline-flex", "min-h-[40px]", "min-w-[160px]", "items-center", "justify-center", "gap-2", "rounded-xl", "bg-zinc-950", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-2", "disabled:cursor-not-allowed", "disabled:opacity-40", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200", "dark:focus-visible:ring-zinc-100", "dark:focus-visible:ring-offset-zinc-950", 3, "click", "disabled"], [1, "inline-flex", "min-w-[20px]", "items-center", "justify-center", "rounded-full", "bg-white/20", "px-1.5", "py-0.5", "text-xs", "font-semibold", "tabular-nums", "dark:bg-zinc-950/15"]], template: function AccessProjectStaffComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, AccessProjectStaffComponent_ng_container_0_Template, 42, 13, "ng-container", 0);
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
      FormGroupDirective,
      FormControlName,
      MatIconModule,
      MatIcon,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSnackBarModule,
      TranslocoModule,
      TranslocoDirective,
      TranslocoPipe
    ], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.staff-table-wrap[_ngcontent-%COMP%] {\n  container-type: inline-size;\n  overscroll-behavior-x: contain;\n}\n.staff-table-wrap[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #09090b;\n  outline-offset: -2px;\n}\n.staff-table[_ngcontent-%COMP%] {\n  border-collapse: separate;\n  border-spacing: 0;\n}\n.staff-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  position: sticky;\n  inset-block-start: 0;\n  z-index: 1;\n  padding: 0.75rem 1rem;\n  white-space: nowrap;\n  border-bottom: 1px solid rgba(228, 228, 231, 0.9);\n}\n.staff-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.staff-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 0.85rem 1rem;\n  vertical-align: middle;\n  border-bottom: 1px solid rgb(244, 244, 245);\n}\n.staff-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   th[_ngcontent-%COMP%], \n.staff-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.staff-select[_ngcontent-%COMP%]::picker-icon {\n  display: none;\n}\n.staff-select[_ngcontent-%COMP%]::-ms-expand {\n  display: none;\n}\n.staff-checkbox[_ngcontent-%COMP%] {\n  width: 1rem;\n  height: 1rem;\n  border-radius: 0.25rem;\n  accent-color: #09090b;\n  cursor: pointer;\n}\n.staff-checkbox[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.dark[_nghost-%COMP%]   .staff-table-wrap[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .staff-table-wrap[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #fafafa;\n}\n.dark[_nghost-%COMP%]   .staff-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .staff-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  border-bottom-color: rgb(39, 39, 42);\n}\n.dark[_nghost-%COMP%]   .staff-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .staff-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .staff-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .staff-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border-bottom-color: rgba(39, 39, 42, 0.8);\n}\n.dark[_nghost-%COMP%]   .staff-checkbox[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .staff-checkbox[_ngcontent-%COMP%] {\n  accent-color: #fafafa;\n}\n/*# sourceMappingURL=access-project-staff.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccessProjectStaffComponent, [{
    type: Component,
    args: [{ selector: "smart-access-project-staff", standalone: true, imports: [
      CommonModule,
      RouterModule,
      ReactiveFormsModule,
      MatIconModule,
      MatProgressSpinnerModule,
      MatSnackBarModule,
      TranslocoModule
    ], template: `<ng-container *transloco="let t">
    <div class="flex min-h-full min-w-0 flex-auto flex-col bg-[#FAFAFA] dark:bg-zinc-950">
        <!-- Full-Bleed Monochrome Enterprise Header -->
        <header class="border-b border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-900">
            <div class="mx-auto max-w-5xl px-5 py-5 md:px-7 md:py-6">
                <!-- Breadcrumb -->
                <nav
                    aria-label="Breadcrumb"
                    class="flex flex-wrap items-center text-xs font-medium leading-none text-zinc-500 dark:text-zinc-400"
                >
                    <a
                        routerLink="/chat"
                        class="text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-950 hover:underline dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                        Verifik
                    </a>
                    <mat-icon
                        aria-hidden="true"
                        class="icon-size-4 mx-1.5 text-zinc-400 dark:text-zinc-600"
                        svgIcon="heroicons_solid:chevron-right"
                    ></mat-icon>
                    <a
                        routerLink="/smart-access/projects"
                        class="text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-950 hover:underline dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                        {{ t('nav.smart_access') }}
                    </a>
                    @if (project()?._id && project()?.name) {
                        <mat-icon
                            aria-hidden="true"
                            class="icon-size-4 mx-1.5 text-zinc-400 dark:text-zinc-600"
                            svgIcon="heroicons_solid:chevron-right"
                        ></mat-icon>
                        <a
                            [routerLink]="['/smart-access/projects', project()!._id]"
                            class="max-w-[200px] truncate text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-950 hover:underline dark:text-zinc-400 dark:hover:text-zinc-100"
                        >
                            {{ project()!.name }}
                        </a>
                    }
                    <mat-icon
                        aria-hidden="true"
                        class="icon-size-4 mx-1.5 text-zinc-400 dark:text-zinc-600"
                        svgIcon="heroicons_solid:chevron-right"
                    ></mat-icon>
                    <span aria-current="page" class="font-semibold text-zinc-950 dark:text-zinc-50">
                        {{ t('smartAccessProjects.staff.title') }}
                    </span>
                </nav>

                <!-- Heading + Right Actions -->
                <div class="mt-4 flex flex-wrap items-start justify-between gap-4">
                    <div class="flex min-w-0 items-start gap-3">
                        <button
                            type="button"
                            (click)="goBack()"
                            [attr.aria-label]="t('smartAccessProjects.staff.goBack')"
                            class="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-900"
                        >
                            <mat-icon
                                aria-hidden="true"
                                class="!h-4 !w-4 !text-[16px]"
                                svgIcon="heroicons_outline:arrow-left"
                            ></mat-icon>
                        </button>

                        <div class="min-w-0">
                            <div class="flex flex-wrap items-center gap-2.5">
                                <h1 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                                    {{ t('smartAccessProjects.staff.title') }}
                                </h1>
                                @if (!loading() && sortedMembers().length > 0) {
                                    <span
                                        class="inline-flex items-center rounded-full border border-zinc-200/90 bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                    >
                                        {{ sortedMembers().length }}
                                    </span>
                                }
                            </div>
                            <p class="mt-1 max-w-2xl text-sm text-zinc-500 dark:text-zinc-400">
                                {{ t('smartAccessProjects.staff.subtitle') }}
                            </p>
                        </div>
                    </div>

                    <div class="flex flex-wrap items-center gap-2">
                        <a
                            routerLink="/settings/team"
                            class="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-zinc-200/80 bg-zinc-50/80 px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-900"
                        >
                            <mat-icon
                                aria-hidden="true"
                                class="!h-3.5 !w-3.5 !text-[14px] text-zinc-500 dark:text-zinc-400"
                                svgIcon="heroicons_outline:cog-6-tooth"
                            ></mat-icon>
                            <span>{{ t('nav.settings') }}</span>
                            <span aria-hidden="true" class="text-zinc-400 dark:text-zinc-500">&rsaquo;</span>
                            <span>{{ t('settings.team.title') }}</span>
                        </a>

                        <a
                            [href]="docUrl()"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:hover:text-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-900"
                        >
                            <span>{{ t('smartAccessProjects.staff.documentation') }}</span>
                            <mat-icon
                                aria-hidden="true"
                                class="!h-3.5 !w-3.5 !text-[14px] text-zinc-500 dark:text-zinc-400"
                                svgIcon="heroicons_outline:arrow-top-right-on-square"
                            ></mat-icon>
                        </a>
                    </div>
                </div>
            </div>
        </header>

        <!-- Main Workspace -->
        <main class="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-5 py-6 md:px-7 md:py-7">
            @if (loadError()) {
                <div
                    role="alert"
                    class="flex items-start gap-2.5 rounded-2xl border border-rose-200/90 bg-gradient-to-r from-rose-50/90 via-white to-indigo-50/50 px-4 py-3 text-sm font-medium text-rose-900 dark:border-rose-900/60 dark:from-rose-950/40 dark:via-zinc-900 dark:to-indigo-950/30 dark:text-rose-200"
                >
                    <mat-icon
                        aria-hidden="true"
                        class="mt-0.5 !h-4 !w-4 shrink-0 !text-[16px] text-rose-600 dark:text-rose-400"
                        svgIcon="heroicons_outline:exclamation-circle"
                    ></mat-icon>
                    <span>{{ loadError()! | transloco }}</span>
                </div>
            }

            @if (loading() && !projectMembers().length && !staffs().length) {
                <div
                    class="flex flex-col items-center justify-center rounded-2xl border border-zinc-200/80 bg-white py-16 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
                >
                    <mat-progress-spinner diameter="36" mode="indeterminate"></mat-progress-spinner>
                </div>
            } @else if (project()) {
                <!-- Current Project Members -->
                <section class="flex flex-col gap-3">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="flex items-center gap-2">
                            <h2
                                id="project-members-heading"
                                class="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
                            >
                                {{ t('smartAccessProjects.list.members') }}
                            </h2>
                            <span
                                class="inline-flex items-center rounded-full border border-zinc-200/90 bg-zinc-100 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                            >
                                {{ sortedMembers().length }}
                            </span>
                        </div>
                    </div>

                    <div
                        class="overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
                    >
                        @if (sortedMembers().length > 0) {
                            <div
                                tabindex="0"
                                role="region"
                                aria-labelledby="project-members-heading"
                                class="staff-table-wrap overflow-x-auto"
                            >
                                <table class="staff-table w-full text-left">
                                    <caption class="sr-only">
                                        {{ t('smartAccessProjects.list.members') }}
                                    </caption>
                                    <thead class="bg-zinc-50/80 dark:bg-zinc-950/60">
                                        <tr>
                                            <th
                                                scope="col"
                                                class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                            >
                                                {{ t('smartAccessProjects.staff.username') }}
                                            </th>
                                            <th
                                                scope="col"
                                                class="hidden text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 sm:table-cell"
                                            >
                                                {{ t('smartAccessProjects.staff.lastActive') }}
                                            </th>
                                            <th
                                                scope="col"
                                                class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                            >
                                                {{ t('smartAccessProjects.staff.role') }}
                                            </th>
                                            <th
                                                scope="col"
                                                class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                            >
                                                {{ t('smartAccessProjects.staff.invitation') }}
                                            </th>
                                            <th scope="col" class="text-right">
                                                <span class="sr-only">{{ t('settings.team.actions') }}</span>
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        @for (member of sortedMembers(); track member._id) {
                                            <tr class="transition-colors hover:bg-zinc-50/70 dark:hover:bg-zinc-800/40">
                                                <th scope="row" class="font-normal">
                                                    <div class="flex min-w-0 items-center gap-3">
                                                        <div
                                                            aria-hidden="true"
                                                            class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950"
                                                        >
                                                            {{ formatAcronym(member.staff?.name) }}
                                                        </div>
                                                        <div class="min-w-0">
                                                            <div
                                                                class="truncate text-sm font-semibold text-zinc-950 dark:text-zinc-50"
                                                            >
                                                                {{ member.staff?.name }}
                                                            </div>
                                                            @if (member.staff?.email) {
                                                                <div
                                                                    class="truncate text-xs text-zinc-500 dark:text-zinc-400"
                                                                >
                                                                    {{ member.staff!.email }}
                                                                </div>
                                                            }
                                                            <div
                                                                class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400 sm:hidden"
                                                            >
                                                                @if (member.lastActive) {
                                                                    {{ lastActiveDisplay(member.lastActive) }}
                                                                } @else {
                                                                    {{ t('smartAccessProjects.list.neverLoggedIn') }}
                                                                }
                                                            </div>
                                                        </div>
                                                    </div>
                                                </th>

                                                <td
                                                    class="hidden whitespace-nowrap text-sm text-zinc-600 dark:text-zinc-400 sm:table-cell"
                                                >
                                                    @if (member.lastActive) {
                                                        {{ lastActiveDisplay(member.lastActive) }}
                                                    } @else {
                                                        <span class="text-zinc-400 dark:text-zinc-500">
                                                            {{ t('smartAccessProjects.list.neverLoggedIn') }}
                                                        </span>
                                                    }
                                                </td>

                                                <td class="whitespace-nowrap">
                                                    @if (!canUpdateRole(member)) {
                                                        <span
                                                            class="inline-flex items-center rounded-full border border-zinc-200/90 bg-zinc-100/90 px-2.5 py-0.5 text-xs font-semibold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                                        >
                                                            {{ t('smartAccessProjects.staff.roles.' + member.role) }}
                                                        </span>
                                                    } @else {
                                                        <div class="relative inline-flex items-center">
                                                            <select
                                                                class="staff-select appearance-none rounded-xl border border-zinc-200 bg-white py-1.5 pl-3 pr-9 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-zinc-600 dark:focus-visible:ring-zinc-100"
                                                                [attr.aria-label]="
                                                                    t('smartAccessProjects.staff.role') +
                                                                    ': ' +
                                                                    (member.staff?.name || '')
                                                                "
                                                                [value]="member.role"
                                                                [disabled]="isUpdatingOrRemoving(member)"
                                                                (change)="onMemberRoleChange(member, $event)"
                                                            >
                                                                @for (role of roles; track role) {
                                                                    <option [value]="role">
                                                                        {{ t('smartAccessProjects.staff.roles.' + role) }}
                                                                    </option>
                                                                }
                                                            </select>
                                                            <mat-icon
                                                                aria-hidden="true"
                                                                class="pointer-events-none absolute right-2.5 !h-4 !w-4 !text-[16px] text-zinc-500 dark:text-zinc-400"
                                                                svgIcon="heroicons_outline:chevron-down"
                                                            ></mat-icon>
                                                        </div>
                                                    }
                                                </td>

                                                <td class="whitespace-nowrap">
                                                    @if (member.acceptedAt) {
                                                        <span
                                                            class="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/70 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
                                                        >
                                                            <span
                                                                aria-hidden="true"
                                                                class="h-1.5 w-1.5 rounded-full bg-emerald-500"
                                                            ></span>
                                                            {{ t('smartAccessProjects.staff.accepted') }}
                                                        </span>
                                                    } @else {
                                                        <span
                                                            class="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-300"
                                                        >
                                                            <span
                                                                aria-hidden="true"
                                                                class="h-1.5 w-1.5 rounded-full bg-zinc-400 dark:bg-zinc-500"
                                                            ></span>
                                                            {{ t('smartAccessProjects.staff.invited') }}
                                                        </span>
                                                    }
                                                </td>

                                                <td class="whitespace-nowrap text-right">
                                                    @if (canRemoveMember(member)) {
                                                        <button
                                                            type="button"
                                                            [disabled]="isUpdatingOrRemoving(member)"
                                                            [attr.aria-label]="
                                                                t('smartAccessProjects.staff.removeFromProject') +
                                                                ': ' +
                                                                (member.staff?.name || '')
                                                            "
                                                            (click)="removeMember(member)"
                                                            class="inline-flex min-h-[32px] items-center rounded-lg px-2.5 py-1.5 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 disabled:cursor-not-allowed disabled:opacity-45 dark:text-rose-400 dark:hover:bg-rose-950/40 dark:focus-visible:ring-rose-400"
                                                        >
                                                            {{ t('smartAccessProjects.staff.removeFromProject') }}
                                                        </button>
                                                    }
                                                </td>
                                            </tr>
                                        }
                                    </tbody>
                                </table>
                            </div>
                        } @else if (!loading()) {
                            <div class="flex flex-col items-center justify-center px-6 py-12 text-center">
                                <div
                                    class="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
                                >
                                    <mat-icon
                                        aria-hidden="true"
                                        class="!h-5 !w-5 !text-[20px]"
                                        svgIcon="heroicons_outline:user-group"
                                    ></mat-icon>
                                </div>
                                <p class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                    {{ t('smartAccessProjects.staff.noMembers') }}
                                </p>
                                <p class="mt-1 max-w-md text-xs text-zinc-500 dark:text-zinc-400">
                                    {{ t('smartAccessProjects.staff.noMembersHint') }}
                                </p>
                            </div>
                        }
                    </div>
                </section>

                <!-- People to Invite -->
                @if (canInvite()) {
                    <section class="flex flex-col gap-3">
                        <div class="flex flex-wrap items-end justify-between gap-3">
                            <div class="min-w-0">
                                <div class="flex items-center gap-2">
                                    <h2
                                        id="invite-staff-heading"
                                        class="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
                                    >
                                        {{ t('smartAccessProjects.staff.inviteTitle') }}
                                    </h2>
                                    <span
                                        class="inline-flex items-center rounded-full border border-zinc-200/90 bg-zinc-100 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                    >
                                        {{ staffs().length }}
                                    </span>
                                </div>
                                <p class="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
                                    {{ t('smartAccessProjects.staff.inviteSubtitle') }}
                                </p>
                            </div>

                            @if (staffs().length > 3) {
                                <search class="w-full sm:w-64">
                                    <label for="invite-staff-search" class="sr-only">
                                        {{ t('smartAccessProjects.searchRecords') }}
                                    </label>
                                    <div class="relative flex items-center">
                                        <mat-icon
                                            aria-hidden="true"
                                            class="pointer-events-none absolute left-3 !h-4 !w-4 !text-[16px] text-zinc-400 dark:text-zinc-500"
                                            svgIcon="heroicons_outline:magnifying-glass"
                                        ></mat-icon>
                                        <input
                                            id="invite-staff-search"
                                            type="search"
                                            autocorrect="off"
                                            autocapitalize="none"
                                            spellcheck="false"
                                            [value]="inviteSearch()"
                                            (input)="onInviteSearchChange($any($event.target).value)"
                                            [placeholder]="t('smartAccessProjects.searchRecords')"
                                            class="w-full rounded-xl border border-zinc-200 bg-white py-2 pl-9 pr-8 text-xs text-zinc-900 placeholder:text-zinc-400 transition-colors hover:border-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:hover:border-zinc-600 dark:focus-visible:ring-zinc-100"
                                        />
                                        @if (inviteSearch()) {
                                            <button
                                                type="button"
                                                (click)="onInviteSearchChange('')"
                                                [attr.aria-label]="t('projectList.clearFilters')"
                                                class="absolute right-2 inline-flex h-6 w-6 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                                            >
                                                <mat-icon
                                                    aria-hidden="true"
                                                    class="!h-3.5 !w-3.5 !text-[14px]"
                                                    svgIcon="heroicons_outline:x-mark"
                                                ></mat-icon>
                                            </button>
                                        }
                                    </div>
                                </search>
                            }
                        </div>

                        <div
                            class="overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
                        >
                            @if (staffs().length > 0) {
                                @if (filteredStaffs().length > 0) {
                                    <div
                                        tabindex="0"
                                        role="region"
                                        aria-labelledby="invite-staff-heading"
                                        class="staff-table-wrap overflow-x-auto"
                                    >
                                        <table class="staff-table w-full text-left">
                                            <caption class="sr-only">
                                                {{ t('smartAccessProjects.staff.inviteTitle') }}
                                            </caption>
                                            <thead class="bg-zinc-50/80 dark:bg-zinc-950/60">
                                                <tr>
                                                    <th scope="col" class="w-11">
                                                        <input
                                                            type="checkbox"
                                                            class="staff-checkbox"
                                                            [checked]="isAllSelected"
                                                            [indeterminate]="!isAllSelected && hasSomeFilteredSelected"
                                                            [disabled]="saving()"
                                                            [attr.aria-label]="t('smartAccessProjects.staff.inviteTitle')"
                                                            (change)="selectAll()"
                                                        />
                                                    </th>
                                                    <th
                                                        scope="col"
                                                        class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                                    >
                                                        {{ t('smartAccessProjects.staff.username') }}
                                                    </th>
                                                    <th
                                                        scope="col"
                                                        class="hidden text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 sm:table-cell"
                                                    >
                                                        {{ t('smartAccessProjects.staff.email') }}
                                                    </th>
                                                    <th
                                                        scope="col"
                                                        class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                                    >
                                                        {{ t('smartAccessProjects.staff.role') }}
                                                    </th>
                                                    <th scope="col" class="text-right">
                                                        <span class="sr-only">{{ t('settings.team.actions') }}</span>
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                @for (staff of paginatedStaff(); track staff._id) {
                                                    <tr
                                                        class="transition-colors hover:bg-zinc-50/70 dark:hover:bg-zinc-800/40"
                                                        [ngClass]="
                                                            staff.selected
                                                                ? 'bg-zinc-50/90 dark:bg-zinc-800/50'
                                                                : ''
                                                        "
                                                    >
                                                        <td class="w-11">
                                                            <input
                                                                type="checkbox"
                                                                class="staff-checkbox"
                                                                [checked]="!!staff.selected"
                                                                [disabled]="isInviting(staff) || saving()"
                                                                [attr.aria-label]="staff.name || staff.email"
                                                                (change)="toggleSelection(staff)"
                                                            />
                                                        </td>

                                                        <th scope="row" class="font-normal">
                                                            <div class="flex min-w-0 items-center gap-3">
                                                                <div
                                                                    aria-hidden="true"
                                                                    class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950"
                                                                >
                                                                    {{ formatAcronym(staff.name) }}
                                                                </div>
                                                                <div class="min-w-0">
                                                                    <div
                                                                        class="truncate text-sm font-semibold text-zinc-950 dark:text-zinc-50"
                                                                    >
                                                                        {{ staff.name }}
                                                                    </div>
                                                                    <div
                                                                        class="truncate text-xs text-zinc-500 dark:text-zinc-400 sm:hidden"
                                                                    >
                                                                        {{ staff.email }}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </th>

                                                        <td
                                                            class="hidden text-sm text-zinc-600 dark:text-zinc-400 sm:table-cell"
                                                        >
                                                            {{ staff.email }}
                                                        </td>

                                                        <td class="whitespace-nowrap">
                                                            <div class="relative inline-flex items-center">
                                                                <select
                                                                    class="staff-select appearance-none rounded-xl border border-zinc-200 bg-white py-1.5 pl-3 pr-9 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-zinc-600 dark:focus-visible:ring-zinc-100"
                                                                    [attr.aria-label]="
                                                                        t('smartAccessProjects.staff.role') +
                                                                        ': ' +
                                                                        (staff.name || staff.email)
                                                                    "
                                                                    [value]="staff.role || 'viewer'"
                                                                    [disabled]="isInviting(staff) || saving()"
                                                                    (change)="onInviteRoleChange(staff, $event)"
                                                                >
                                                                    @for (role of roles; track role) {
                                                                        <option [value]="role">
                                                                            {{
                                                                                t('smartAccessProjects.staff.roles.' + role)
                                                                            }}
                                                                        </option>
                                                                    }
                                                                </select>
                                                                <mat-icon
                                                                    aria-hidden="true"
                                                                    class="pointer-events-none absolute right-2.5 !h-4 !w-4 !text-[16px] text-zinc-500 dark:text-zinc-400"
                                                                    svgIcon="heroicons_outline:chevron-down"
                                                                ></mat-icon>
                                                            </div>
                                                        </td>

                                                        <td class="whitespace-nowrap text-right">
                                                            <button
                                                                type="button"
                                                                [disabled]="!canInvite() || isInviting(staff) || saving()"
                                                                [attr.aria-label]="
                                                                    t('smartAccessProjects.staff.addToProject') +
                                                                    ': ' +
                                                                    (staff.name || staff.email)
                                                                "
                                                                (click)="createMember(staff)"
                                                                class="inline-flex min-h-[32px] min-w-[68px] items-center justify-center rounded-xl bg-zinc-950 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-900"
                                                            >
                                                                @if (!isInviting(staff)) {
                                                                    {{ t('smartAccessProjects.staff.addToProject') }}
                                                                } @else {
                                                                    <span
                                                                        aria-hidden="true"
                                                                        class="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
                                                                    ></span>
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
                                            class="flex items-center justify-between border-t border-zinc-100 bg-zinc-50/60 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/40"
                                        >
                                            <span class="text-xs font-medium tabular-nums text-zinc-500 dark:text-zinc-400">
                                                {{
                                                    t('smartAccessProjects.staff.page', {
                                                        current: currentPage(),
                                                        total: totalPages,
                                                    })
                                                }}
                                            </span>
                                            <div class="flex items-center gap-1.5">
                                                <button
                                                    type="button"
                                                    [disabled]="currentPage() === 1"
                                                    [attr.aria-label]="
                                                        t('smartAccessProjects.staff.page', {
                                                            current: currentPage() - 1,
                                                            total: totalPages,
                                                        })
                                                    "
                                                    (click)="changePage(currentPage() - 1)"
                                                    class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                                >
                                                    <mat-icon aria-hidden="true" class="!h-4 !w-4 !text-[18px]">
                                                        chevron_left
                                                    </mat-icon>
                                                </button>
                                                <button
                                                    type="button"
                                                    [disabled]="currentPage() === totalPages"
                                                    [attr.aria-label]="
                                                        t('smartAccessProjects.staff.page', {
                                                            current: currentPage() + 1,
                                                            total: totalPages,
                                                        })
                                                    "
                                                    (click)="changePage(currentPage() + 1)"
                                                    class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                                >
                                                    <mat-icon aria-hidden="true" class="!h-4 !w-4 !text-[18px]">
                                                        chevron_right
                                                    </mat-icon>
                                                </button>
                                            </div>
                                        </div>
                                    }
                                } @else {
                                    <div class="flex flex-col items-center justify-center px-6 py-10 text-center">
                                        <p class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                            {{ t('smartAccessProjects.recordsEmpty') }}
                                        </p>
                                        <button
                                            type="button"
                                            (click)="onInviteSearchChange('')"
                                            class="mt-3 inline-flex min-h-[34px] items-center rounded-xl border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                        >
                                            {{ t('projectList.clearFilters') }}
                                        </button>
                                    </div>
                                }
                            } @else if (!loading()) {
                                <div class="flex flex-col gap-5 p-5 sm:p-6">
                                    <!-- Empty Staff Notice -->
                                    <div class="flex flex-col items-center justify-center py-4 text-center">
                                        <div
                                            class="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
                                        >
                                            <mat-icon
                                                aria-hidden="true"
                                                class="!h-5 !w-5 !text-[20px]"
                                                svgIcon="heroicons_outline:user-group"
                                            ></mat-icon>
                                        </div>
                                        @if (sortedMembers().length) {
                                            <p class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                                {{ t('smartAccessProjects.staff.noStaffAvailable') }}
                                            </p>
                                            <p class="mt-1 max-w-md text-xs text-zinc-500 dark:text-zinc-400">
                                                {{ t('smartAccessProjects.staff.noStaffAvailableHintBefore') }}
                                                <a
                                                    routerLink="/settings/team"
                                                    class="font-semibold text-zinc-950 underline decoration-zinc-400 underline-offset-2 transition-colors hover:decoration-zinc-950 dark:text-zinc-100 dark:decoration-zinc-500 dark:hover:decoration-zinc-100"
                                                >
                                                    {{ t('smartAccessProjects.staff.noStaffAvailableHintLink') }}
                                                </a>
                                                {{ t('smartAccessProjects.staff.noStaffAvailableHintAfter') }}
                                            </p>
                                        } @else {
                                            <p class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                                {{ t('smartAccessProjects.staff.noStaff') }}
                                            </p>
                                            <p class="mt-1 max-w-md text-xs text-zinc-500 dark:text-zinc-400">
                                                {{ t('smartAccessProjects.staff.noStaffHint') }}
                                            </p>
                                        }
                                    </div>

                                    <!-- Workspace Seat Limit Banner + Inline Create Staff Form -->
                                    @if (canInvite() && canManageWorkspaceStaff() && workspaceStaffContextLoaded) {
                                        <div
                                            role="status"
                                            class="flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-sm leading-relaxed"
                                            [ngClass]="
                                                hasSubscription
                                                    ? 'border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white text-indigo-950 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-blue-950/30 dark:to-zinc-900 dark:text-indigo-100'
                                                    : 'border-rose-200/90 bg-gradient-to-r from-rose-50/90 via-white to-indigo-50/60 text-rose-950 dark:border-rose-900/60 dark:from-rose-950/40 dark:via-zinc-900 dark:to-indigo-950/30 dark:text-rose-100'
                                            "
                                        >
                                            <mat-icon
                                                aria-hidden="true"
                                                class="mt-0.5 !h-4 !w-4 shrink-0 !text-[16px]"
                                                [ngClass]="
                                                    hasSubscription
                                                        ? 'text-indigo-600 dark:text-indigo-300'
                                                        : 'text-rose-600 dark:text-rose-300'
                                                "
                                                [svgIcon]="
                                                    hasSubscription
                                                        ? 'heroicons_outline:information-circle'
                                                        : 'heroicons_outline:exclamation-circle'
                                                "
                                            ></mat-icon>
                                            <p class="m-0 text-xs sm:text-sm">
                                                @if (hasSubscription) {
                                                    {{ t('settings.team.limit_info_1') }}
                                                    <span class="font-semibold">{{
                                                        selectedSubscription?.name === 'PyG'
                                                            ? 'PAYG'
                                                            : selectedSubscription?.name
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
                                                >
                                                    {{ t('settings.team.view_plans') }}
                                                </a>
                                            </p>
                                        </div>

                                        <form
                                            [formGroup]="workspaceStaffForm"
                                            (ngSubmit)="saveWorkspaceStaff()"
                                            aria-labelledby="inline-workspace-form-heading"
                                            class="rounded-2xl border border-zinc-200/80 bg-zinc-50/60 p-5 dark:border-zinc-800 dark:bg-zinc-950/50"
                                        >
                                            <h3
                                                id="inline-workspace-form-heading"
                                                class="text-sm font-semibold text-zinc-950 dark:text-zinc-50"
                                            >
                                                {{ t('smartAccessProjects.staff.inlineWorkspaceTitle') }}
                                            </h3>
                                            <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                                                {{ t('smartAccessProjects.staff.inlineWorkspaceSubtitle') }}
                                            </p>

                                            <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                                <div class="flex flex-col gap-1.5">
                                                    <label
                                                        for="workspace-staff-name"
                                                        class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                                    >
                                                        {{ t('settings.team.full_name') }}
                                                        <span aria-hidden="true" class="text-rose-500">*</span>
                                                    </label>
                                                    <input
                                                        id="workspace-staff-name"
                                                        name="name"
                                                        type="text"
                                                        autocomplete="name"
                                                        required
                                                        formControlName="name"
                                                        class="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 transition-colors hover:border-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-zinc-600 dark:focus-visible:ring-zinc-100"
                                                    />
                                                </div>

                                                <div class="flex flex-col gap-1.5">
                                                    <label
                                                        for="workspace-staff-email"
                                                        class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                                    >
                                                        {{ t('settings.team.email') }}
                                                        <span aria-hidden="true" class="text-rose-500">*</span>
                                                    </label>
                                                    <input
                                                        id="workspace-staff-email"
                                                        name="email"
                                                        type="email"
                                                        autocomplete="email"
                                                        autocorrect="off"
                                                        autocapitalize="none"
                                                        spellcheck="false"
                                                        required
                                                        formControlName="email"
                                                        class="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 transition-colors hover:border-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-zinc-600 dark:focus-visible:ring-zinc-100"
                                                    />
                                                </div>

                                                <div class="flex flex-col gap-1.5">
                                                    <label
                                                        for="workspace-staff-country"
                                                        class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                                    >
                                                        {{ t('settings.team.country_code') }}
                                                    </label>
                                                    <div class="relative flex items-center">
                                                        <select
                                                            id="workspace-staff-country"
                                                            name="countryCode"
                                                            formControlName="countryCode"
                                                            class="staff-select w-full appearance-none rounded-xl border border-zinc-200 bg-white py-2 pl-3 pr-9 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-zinc-600 dark:focus-visible:ring-zinc-100"
                                                        >
                                                            @for (c of countryCodes; track c.dialCode + c.name) {
                                                                <option [value]="c.dialCode">
                                                                    {{ c.dialCode }} {{ c.name }}
                                                                </option>
                                                            }
                                                        </select>
                                                        <mat-icon
                                                            aria-hidden="true"
                                                            class="pointer-events-none absolute right-2.5 !h-4 !w-4 !text-[16px] text-zinc-500 dark:text-zinc-400"
                                                            svgIcon="heroicons_outline:chevron-down"
                                                        ></mat-icon>
                                                    </div>
                                                </div>

                                                <div class="flex flex-col gap-1.5">
                                                    <label
                                                        for="workspace-staff-phone"
                                                        class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                                    >
                                                        {{ t('settings.team.phone') }}
                                                        <span aria-hidden="true" class="text-rose-500">*</span>
                                                    </label>
                                                    <input
                                                        id="workspace-staff-phone"
                                                        name="phone"
                                                        type="tel"
                                                        inputmode="tel"
                                                        autocomplete="tel-national"
                                                        required
                                                        formControlName="phone"
                                                        class="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 transition-colors hover:border-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-zinc-600 dark:focus-visible:ring-zinc-100"
                                                    />
                                                </div>

                                                <div class="flex flex-col gap-1.5 sm:col-span-2">
                                                    <label
                                                        for="workspace-staff-role"
                                                        class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                                    >
                                                        {{ t('settings.team.role') }}
                                                    </label>
                                                    <div class="relative flex items-center sm:max-w-xs">
                                                        <select
                                                            id="workspace-staff-role"
                                                            name="role"
                                                            formControlName="role"
                                                            class="staff-select w-full appearance-none rounded-xl border border-zinc-200 bg-white py-2 pl-3 pr-9 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-zinc-600 dark:focus-visible:ring-zinc-100"
                                                        >
                                                            <option value="empleado">
                                                                {{ t('settings.team.role_empleado') }}
                                                            </option>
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
                                                            class="pointer-events-none absolute right-2.5 !h-4 !w-4 !text-[16px] text-zinc-500 dark:text-zinc-400"
                                                            svgIcon="heroicons_outline:chevron-down"
                                                        ></mat-icon>
                                                    </div>
                                                </div>
                                            </div>

                                            <div class="mt-5 flex justify-end">
                                                <button
                                                    type="submit"
                                                    [disabled]="
                                                        isSavingWorkspaceStaff ||
                                                        workspaceStaffForm.invalid ||
                                                        !canAddMoreWorkspaceStaff()
                                                    "
                                                    class="inline-flex min-h-[38px] min-w-[120px] items-center justify-center rounded-xl bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-900"
                                                >
                                                    @if (!isSavingWorkspaceStaff) {
                                                        {{ t('settings.team.save') }}
                                                    } @else {
                                                        <span
                                                            aria-hidden="true"
                                                            class="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
                                                        ></span>
                                                    }
                                                </button>
                                            </div>
                                        </form>
                                    }
                                </div>
                            }
                        </div>
                    </section>
                }

                <!-- Footer Action Bar -->
                <footer
                    class="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 pt-5 dark:border-zinc-800"
                >
                    <button
                        type="button"
                        (click)="goBack()"
                        class="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:hover:text-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950"
                    >
                        <mat-icon
                            aria-hidden="true"
                            class="!h-4 !w-4 !text-[16px]"
                            svgIcon="heroicons_outline:arrow-left"
                        ></mat-icon>
                        <span>{{ t('smartAccessProjects.staff.goBack') }}</span>
                    </button>

                    @if (canInvite()) {
                        <button
                            type="button"
                            [disabled]="isSavingDisabled"
                            (click)="createMembers()"
                            class="inline-flex min-h-[40px] min-w-[160px] items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950"
                        >
                            @if (!saving()) {
                                <span>{{ t('smartAccessProjects.staff.sendInvitations') }}</span>
                                @if (selectedCount > 0) {
                                    <span
                                        class="inline-flex min-w-[20px] items-center justify-center rounded-full bg-white/20 px-1.5 py-0.5 text-xs font-semibold tabular-nums dark:bg-zinc-950/15"
                                    >
                                        {{ selectedCount }}
                                    </span>
                                }
                            } @else {
                                <span
                                    aria-hidden="true"
                                    class="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
                                ></span>
                            }
                        </button>
                    }
                </footer>
            }
        </main>
    </div>
</ng-container>
`, styles: ["/* src/app/modules/smart-access/projects/project-staff/access-project-staff.component.scss */\n:host {\n  display: block;\n}\n.staff-table-wrap {\n  container-type: inline-size;\n  overscroll-behavior-x: contain;\n}\n.staff-table-wrap:focus-visible {\n  outline: 2px solid #09090b;\n  outline-offset: -2px;\n}\n.staff-table {\n  border-collapse: separate;\n  border-spacing: 0;\n}\n.staff-table thead th {\n  position: sticky;\n  inset-block-start: 0;\n  z-index: 1;\n  padding: 0.75rem 1rem;\n  white-space: nowrap;\n  border-bottom: 1px solid rgba(228, 228, 231, 0.9);\n}\n.staff-table tbody th,\n.staff-table tbody td {\n  padding: 0.85rem 1rem;\n  vertical-align: middle;\n  border-bottom: 1px solid rgb(244, 244, 245);\n}\n.staff-table tbody tr:last-child th,\n.staff-table tbody tr:last-child td {\n  border-bottom: none;\n}\n.staff-select::picker-icon {\n  display: none;\n}\n.staff-select::-ms-expand {\n  display: none;\n}\n.staff-checkbox {\n  width: 1rem;\n  height: 1rem;\n  border-radius: 0.25rem;\n  accent-color: #09090b;\n  cursor: pointer;\n}\n.staff-checkbox:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n:host-context(.dark) .staff-table-wrap:focus-visible {\n  outline-color: #fafafa;\n}\n:host-context(.dark) .staff-table thead th {\n  border-bottom-color: rgb(39, 39, 42);\n}\n:host-context(.dark) .staff-table tbody th,\n:host-context(.dark) .staff-table tbody td {\n  border-bottom-color: rgba(39, 39, 42, 0.8);\n}\n:host-context(.dark) .staff-checkbox {\n  accent-color: #fafafa;\n}\n/*# sourceMappingURL=access-project-staff.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccessProjectStaffComponent, { className: "AccessProjectStaffComponent", filePath: "src/app/modules/smart-access/projects/project-staff/access-project-staff.component.ts", lineNumber: 41 });
})();
export {
  AccessProjectStaffComponent
};
//# sourceMappingURL=chunk-QUERNAMU.js.map
