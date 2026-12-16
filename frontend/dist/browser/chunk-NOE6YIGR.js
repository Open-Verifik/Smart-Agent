import {
  SmartAccessProjectsService
} from "./chunk-D2J7A7Z7.js";
import {
  MatButtonToggle,
  MatButtonToggleGroup,
  MatButtonToggleModule
} from "./chunk-AV3ESE3E.js";
import {
  MatPaginator,
  MatPaginatorModule
} from "./chunk-AOISIY43.js";
import "./chunk-SQ3TT54P.js";
import "./chunk-OF3FUPUM.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-J2FMUI47.js";
import "./chunk-K65S2TGO.js";
import {
  MatOption,
  MatSelect,
  MatSelectModule
} from "./chunk-7F66QTAM.js";
import "./chunk-BTYSPUED.js";
import {
  MatFormField,
  MatFormFieldModule,
  MatLabel,
  MatPrefix
} from "./chunk-IA6ACO6P.js";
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
import "./chunk-D2LQ7SSP.js";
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
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-XSG62WKF.js";
import {
  TranslocoDirective,
  TranslocoModule,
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
  DatePipe,
  NgClass,
  computed,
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
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-QFOMXKRG.js";
import "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-access/projects/project-users/access-project-users.component.ts
var _c0 = (a0) => ["/smart-access/projects", a0];
var _c1 = () => [];
var _forTrack0 = ($index, $item) => $item._id;
var _forTrack1 = ($index, $item) => $item.provider + ":" + $item.providerId;
function AccessProjectUsersComponent_ng_container_0_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3(ctx_r1.errorKey()), " ");
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_36_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r5 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("value", opt_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.status." + opt_r5));
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275element(1, "mat-spinner", 33);
    \u0275\u0275elementEnd();
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "p", 34);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 35);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.emptyUsersTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.emptyUsersBody"));
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_For_19_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const user_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(user_r8.email);
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_For_19_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const user_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(user_r8.phone);
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_For_19_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 47);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ident_r9 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ident_r9.provider, " ");
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_For_19_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 48)(1, "mat-icon", 57);
    \u0275\u0275text(2, "shield");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " TOTP ");
    \u0275\u0275elementEnd();
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_For_19_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 55);
    \u0275\u0275listener("click", function AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_For_19_Conditional_25_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const user_r8 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.resetUserMfa(user_r8));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const user_r8 = \u0275\u0275nextContext().$implicit;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.busyUserId() === user_r8._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.users.actions.resetMfa"), " ");
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_For_19_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 58);
    \u0275\u0275listener("click", function AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_For_19_Conditional_28_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const user_r8 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.requestEraseUser(user_r8));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 59);
    \u0275\u0275listener("click", function AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_For_19_Conditional_28_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.cancelErase());
    });
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const user_r8 = \u0275\u0275nextContext().$implicit;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.busyUserId() === user_r8._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.users.actions.confirmErase"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("cancel"), " ");
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_For_19_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 60);
    \u0275\u0275listener("click", function AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_For_19_Conditional_29_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const user_r8 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.requestEraseUser(user_r8));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const user_r8 = \u0275\u0275nextContext().$implicit;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.busyUserId() === user_r8._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.users.actions.erase"), " ");
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_For_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 42)(1, "td", 39)(2, "div", 44);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_For_19_Conditional_4_Template, 2, 1, "div", 45)(5, AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_For_19_Conditional_5_Template, 2, 1, "div", 45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td", 39)(7, "div", 46);
    \u0275\u0275repeaterCreate(8, AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_For_19_For_9_Template, 2, 1, "span", 47, _forTrack1);
    \u0275\u0275template(10, AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_For_19_Conditional_10_Template, 4, 0, "span", 48);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "td", 49);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 50);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "td", 39)(17, "span", 51);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "td", 40)(20, "div", 52)(21, "button", 53);
    \u0275\u0275listener("click", function AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_For_19_Template_button_click_21_listener() {
      const user_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.viewUserSessions(user_r8));
    });
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "button", 53);
    \u0275\u0275listener("click", function AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_For_19_Template_button_click_23_listener() {
      const user_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.viewUserPasskeys(user_r8));
    });
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275template(25, AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_For_19_Conditional_25_Template, 2, 2, "button", 54);
    \u0275\u0275elementStart(26, "button", 55);
    \u0275\u0275listener("click", function AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_For_19_Template_button_click_26_listener() {
      const user_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.toggleBlockUser(user_r8));
    });
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275template(28, AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_For_19_Conditional_28_Template, 4, 3)(29, AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_For_19_Conditional_29_Template, 2, 2, "button", 56);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_19_0;
    const user_r8 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.userDisplayLabel(user_r8));
    \u0275\u0275advance();
    \u0275\u0275conditional(user_r8.email ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(user_r8.phone ? 5 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(user_r8.identities || \u0275\u0275pureFunction0(17, _c1));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(user_r8.mfaEnabled ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (tmp_19_0 = user_r8.activeSessionCount) !== null && tmp_19_0 !== void 0 ? tmp_19_0 : 0, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", user_r8.lastLoginAt ? \u0275\u0275pipeBind2(15, 14, user_r8.lastLoginAt, "short") : "\u2014", " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", user_r8.status === "active" ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200" : "bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-200");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.users.status." + user_r8.status), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.users.actions.sessions"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.users.tabs.passkeys"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(user_r8.mfaEnabled ? 25 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.busyUserId() === user_r8._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3(user_r8.status === "blocked" ? "smartAccessProjects.users.actions.unblock" : "smartAccessProjects.users.actions.block"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.confirmEraseUserId() === user_r8._id ? 28 : 29);
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32)(1, "div", 36)(2, "table", 37)(3, "thead", 38)(4, "tr")(5, "th", 39);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th", 39);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th", 39);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th", 39);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th", 39);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th", 40);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "tbody", 41);
    \u0275\u0275repeaterCreate(18, AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_For_19_Template, 30, 18, "tr", 42, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "mat-paginator", 43);
    \u0275\u0275listener("page", function AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_Template_mat_paginator_page_20_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onUsersPageChange($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.cols.user"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.cols.methods"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.cols.activeSessions"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.cols.lastLogin"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.cols.status"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.cols.actions"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.users());
    \u0275\u0275advance(2);
    \u0275\u0275property("length", ctx_r1.usersTotal())("pageSize", ctx_r1.usersPageSize)("pageIndex", ctx_r1.usersPageIndex)("pageSizeOptions", ctx_r1.pageSizeOptions);
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23)(1, "mat-form-field", 24)(2, "mat-icon", 25);
    \u0275\u0275text(3, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 26);
    \u0275\u0275twoWayListener("ngModelChange", function AccessProjectUsersComponent_ng_container_0_Conditional_36_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.userSearchInput, $event) || (ctx_r1.userSearchInput = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function AccessProjectUsersComponent_ng_container_0_Conditional_36_Template_input_ngModelChange_4_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onUserSearchInput());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "mat-form-field", 27)(6, "mat-label");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "mat-select", 28);
    \u0275\u0275listener("selectionChange", function AccessProjectUsersComponent_ng_container_0_Conditional_36_Template_mat_select_selectionChange_8_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onUserStatusChange($event.value));
    });
    \u0275\u0275repeaterCreate(9, AccessProjectUsersComponent_ng_container_0_Conditional_36_For_10_Template, 2, 2, "mat-option", 29, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(11, AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_11_Template, 2, 0, "div", 30)(12, AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_12_Template, 5, 2, "div", 31)(13, AccessProjectUsersComponent_ng_container_0_Conditional_36_Conditional_13_Template, 21, 10, "div", 32);
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.userSearchInput);
    \u0275\u0275property("placeholder", t_r3("smartAccessProjects.users.searchPlaceholder"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.filterStatus"));
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r1.userStatusFilter());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.userStatusOptions);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.usersLoading() ? 11 : ctx_r1.users().length === 0 ? 12 : 13);
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_37_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r14 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("value", opt_r14);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.sessionStatus." + opt_r14));
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 63);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "button", 66);
    \u0275\u0275listener("click", function AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_8_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.clearUserFilter());
    });
    \u0275\u0275elementStart(3, "mat-icon", 67);
    \u0275\u0275text(4, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.userDisplayLabel(ctx), " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r3("smartAccessProjects.clearFilters"));
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 68);
    \u0275\u0275listener("click", function AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.triggerRevokeAll());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 69);
    \u0275\u0275listener("click", function AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_10_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.cancelRevokeAll());
    });
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.users.actions.confirmRevokeAll"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("cancel"));
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 70);
    \u0275\u0275listener("click", function AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.triggerRevokeAll());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", !ctx_r1.hasActiveSessions() || ctx_r1.sessionsTotal() === 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.users.actions.revokeAll"), " ");
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275element(1, "mat-spinner", 33);
    \u0275\u0275elementEnd();
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "p", 34);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 35);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.emptySessionsTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.emptySessionsBody"));
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_14_For_19_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 47);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const factor_r19 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", factor_r19, " ");
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_14_For_19_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 73);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r20 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", s_r20.acr, " ");
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_14_For_19_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 74);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r20 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r20.ipAddress);
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_14_For_19_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 60);
    \u0275\u0275listener("click", function AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_14_For_19_Conditional_23_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r21);
      const s_r20 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.revokeSession(s_r20));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r20 = \u0275\u0275nextContext().$implicit;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.busySessionId() === s_r20._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.users.actions.revoke"), " ");
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_14_For_19_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 76);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r20 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r20.revokedReason || "\u2014");
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_14_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 42)(1, "td", 71);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 39)(4, "div", 72);
    \u0275\u0275repeaterCreate(5, AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_14_For_19_For_6_Template, 2, 1, "span", 47, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275template(7, AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_14_For_19_Conditional_7_Template, 2, 1, "span", 73);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td", 50)(9, "div");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_14_For_19_Conditional_11_Template, 2, 1, "div", 74);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 50)(13, "div");
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 75);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "td", 39)(20, "span", 51);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "td", 40);
    \u0275\u0275template(23, AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_14_For_19_Conditional_23_Template, 2, 2, "button", 56)(24, AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_14_For_19_Conditional_24_Template, 2, 1, "span", 76);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r20 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.userDisplayLabel(s_r20.authUser), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(s_r20.amr || \u0275\u0275pureFunction0(15, _c1));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(s_r20.acr ? 7 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.deviceLabel(s_r20));
    \u0275\u0275advance();
    \u0275\u0275conditional(s_r20.ipAddress ? 11 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(15, 9, s_r20.createdAt, "short"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("\u2192 ", \u0275\u0275pipeBind2(18, 12, s_r20.expiresAt, "short"), "");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", s_r20.status === "active" ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200" : s_r20.status === "revoked" ? "bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-200" : "bg-stone-200 text-stone-700 dark:bg-gray-800 dark:text-stone-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.users.sessionStatus." + s_r20.status), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(s_r20.status === "active" ? 23 : 24);
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32)(1, "div", 36)(2, "table", 37)(3, "thead", 38)(4, "tr")(5, "th", 39);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th", 39);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th", 39);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th", 39);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th", 39);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th", 40);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "tbody", 41);
    \u0275\u0275repeaterCreate(18, AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_14_For_19_Template, 25, 16, "tr", 42, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "mat-paginator", 43);
    \u0275\u0275listener("page", function AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_14_Template_mat_paginator_page_20_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onSessionsPageChange($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.cols.user"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.cols.factors"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.cols.deviceIp"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.cols.expiresAt"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.cols.status"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.cols.actions"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.sessions());
    \u0275\u0275advance(2);
    \u0275\u0275property("length", ctx_r1.sessionsTotal())("pageSize", ctx_r1.sessionsPageSize)("pageIndex", ctx_r1.sessionsPageIndex)("pageSizeOptions", ctx_r1.pageSizeOptions);
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 61)(1, "div", 62)(2, "mat-form-field", 27)(3, "mat-label");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-select", 28);
    \u0275\u0275listener("selectionChange", function AccessProjectUsersComponent_ng_container_0_Conditional_37_Template_mat_select_selectionChange_5_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onSessionStatusChange($event.value));
    });
    \u0275\u0275repeaterCreate(6, AccessProjectUsersComponent_ng_container_0_Conditional_37_For_7_Template, 2, 2, "mat-option", 29, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_8_Template, 5, 2, "span", 63);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 64);
    \u0275\u0275template(10, AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_10_Template, 4, 2)(11, AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_11_Template, 2, 2, "button", 65);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(12, AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_12_Template, 2, 0, "div", 30)(13, AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_13_Template, 5, 2, "div", 31)(14, AccessProjectUsersComponent_ng_container_0_Conditional_37_Conditional_14_Template, 21, 10, "div", 32);
  }
  if (rf & 2) {
    let tmp_6_0;
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.filterStatus"));
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r1.sessionStatusFilter());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.sessionStatusOptions);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_6_0 = ctx_r1.selectedUserFilter()) ? 8 : -1, tmp_6_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.confirmRevokeAll() ? 10 : 11);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.sessionsLoading() ? 12 : ctx_r1.sessions().length === 0 ? 13 : 14);
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_38_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r23 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("value", opt_r23);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.passkeyStatus." + opt_r23));
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_38_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 63);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "button", 66);
    \u0275\u0275listener("click", function AccessProjectUsersComponent_ng_container_0_Conditional_38_Conditional_7_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.clearUserFilter());
    });
    \u0275\u0275elementStart(3, "mat-icon", 67);
    \u0275\u0275text(4, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.userDisplayLabel(ctx), " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r3("smartAccessProjects.clearFilters"));
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_38_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275element(1, "mat-spinner", 33);
    \u0275\u0275elementEnd();
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_38_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "p", 34);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 35);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.emptyPasskeysTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.emptyPasskeysBody"));
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_38_Conditional_10_For_19_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 47);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pk_r26 = \u0275\u0275nextContext().$implicit;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", pk_r26.deviceType === "multiDevice" ? t_r3("smartAccessProjects.users.synced") : t_r3("smartAccessProjects.users.singleDevice"), " ");
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_38_Conditional_10_For_19_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 80);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.users.backedUp"), " ");
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_38_Conditional_10_For_19_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 60);
    \u0275\u0275listener("click", function AccessProjectUsersComponent_ng_container_0_Conditional_38_Conditional_10_For_19_Conditional_19_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r27);
      const pk_r26 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.revokePasskey(pk_r26));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pk_r26 = \u0275\u0275nextContext().$implicit;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.busyPasskeyId() === pk_r26._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.users.actions.revoke"), " ");
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_38_Conditional_10_For_19_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 76);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_38_Conditional_10_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 42)(1, "td", 71);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 78)(4, "div", 79);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 74);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td", 39)(9, "div", 72);
    \u0275\u0275template(10, AccessProjectUsersComponent_ng_container_0_Conditional_38_Conditional_10_For_19_Conditional_10_Template, 2, 1, "span", 47)(11, AccessProjectUsersComponent_ng_container_0_Conditional_38_Conditional_10_For_19_Conditional_11_Template, 2, 1, "span", 80);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "td", 50);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td", 39)(16, "span", 51);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "td", 40);
    \u0275\u0275template(19, AccessProjectUsersComponent_ng_container_0_Conditional_38_Conditional_10_For_19_Conditional_19_Template, 2, 2, "button", 56)(20, AccessProjectUsersComponent_ng_container_0_Conditional_38_Conditional_10_For_19_Conditional_20_Template, 2, 0, "span", 76);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const pk_r26 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.userDisplayLabel(pk_r26.authUser), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(pk_r26.deviceName || "Passkey");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(pk_r26.rpId || "\u2014");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(pk_r26.deviceType ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(pk_r26.backedUp ? 11 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", pk_r26.lastUsedAt ? \u0275\u0275pipeBind2(14, 9, pk_r26.lastUsedAt, "short") : "\u2014", " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", pk_r26.status === "active" ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200" : "bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-200");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.users.passkeyStatus." + pk_r26.status), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(pk_r26.status === "active" ? 19 : 20);
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_38_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32)(1, "div", 36)(2, "table", 37)(3, "thead", 38)(4, "tr")(5, "th", 39);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th", 39);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th", 39);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th", 39);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th", 39);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th", 40);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "tbody", 41);
    \u0275\u0275repeaterCreate(18, AccessProjectUsersComponent_ng_container_0_Conditional_38_Conditional_10_For_19_Template, 21, 12, "tr", 42, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "mat-paginator", 43);
    \u0275\u0275listener("page", function AccessProjectUsersComponent_ng_container_0_Conditional_38_Conditional_10_Template_mat_paginator_page_20_listener($event) {
      \u0275\u0275restoreView(_r25);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onPasskeysPageChange($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.cols.user"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.cols.device"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.cols.syncBackup"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.cols.lastUsed"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.cols.status"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.cols.actions"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.passkeys());
    \u0275\u0275advance(2);
    \u0275\u0275property("length", ctx_r1.passkeysTotal())("pageSize", ctx_r1.passkeysPageSize)("pageIndex", ctx_r1.passkeysPageIndex)("pageSizeOptions", ctx_r1.pageSizeOptions);
  }
}
function AccessProjectUsersComponent_ng_container_0_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 77)(1, "mat-form-field", 27)(2, "mat-label");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-select", 28);
    \u0275\u0275listener("selectionChange", function AccessProjectUsersComponent_ng_container_0_Conditional_38_Template_mat_select_selectionChange_4_listener($event) {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onPasskeyStatusChange($event.value));
    });
    \u0275\u0275repeaterCreate(5, AccessProjectUsersComponent_ng_container_0_Conditional_38_For_6_Template, 2, 2, "mat-option", 29, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, AccessProjectUsersComponent_ng_container_0_Conditional_38_Conditional_7_Template, 5, 2, "span", 63);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, AccessProjectUsersComponent_ng_container_0_Conditional_38_Conditional_8_Template, 2, 0, "div", 30)(9, AccessProjectUsersComponent_ng_container_0_Conditional_38_Conditional_9_Template, 5, 2, "div", 31)(10, AccessProjectUsersComponent_ng_container_0_Conditional_38_Conditional_10_Template, 21, 10, "div", 32);
  }
  if (rf & 2) {
    let tmp_6_0;
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.filterStatus"));
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r1.passkeyStatusFilter());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.passkeyStatusOptions);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_6_0 = ctx_r1.selectedUserFilter()) ? 7 : -1, tmp_6_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.passkeysLoading() ? 8 : ctx_r1.passkeys().length === 0 ? 9 : 10);
  }
}
function AccessProjectUsersComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "header", 2)(3, "div", 3)(4, "div", 4)(5, "a", 5);
    \u0275\u0275text(6, "Verifik");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "mat-icon", 6);
    \u0275\u0275elementStart(8, "a", 7);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "mat-icon", 6);
    \u0275\u0275elementStart(11, "a", 8);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "mat-icon", 6);
    \u0275\u0275elementStart(14, "span", 9);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 10)(17, "div", 11)(18, "button", 12);
    \u0275\u0275listener("click", function AccessProjectUsersComponent_ng_container_0_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goToProject());
    });
    \u0275\u0275elementStart(19, "mat-icon");
    \u0275\u0275text(20, "arrow_back");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 13)(22, "h1", 14);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "p", 15);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "mat-button-toggle-group", 16);
    \u0275\u0275listener("change", function AccessProjectUsersComponent_ng_container_0_Template_mat_button_toggle_group_change_26_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.switchTab($event.value));
    });
    \u0275\u0275elementStart(27, "mat-button-toggle", 17);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "mat-button-toggle", 18);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "mat-button-toggle", 19);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(33, "main", 20)(34, "div", 21);
    \u0275\u0275template(35, AccessProjectUsersComponent_ng_container_0_Conditional_35_Template, 2, 1, "div", 22)(36, AccessProjectUsersComponent_ng_container_0_Conditional_36_Template, 14, 5)(37, AccessProjectUsersComponent_ng_container_0_Conditional_37_Template, 15, 5)(38, AccessProjectUsersComponent_ng_container_0_Conditional_38_Template, 11, 4);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(15, _c0, ctx_r1.projectId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.projectName() || ctx_r1.projectId, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.title"));
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", t_r3("smartAccessProjects.backToProject"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.users.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.users.subtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r1.activeTab());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.tabs.users"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.tabs.sessions"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.tabs.passkeys"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.errorKey() ? 35 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.activeTab() === "users" ? 36 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.activeTab() === "sessions" ? 37 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.activeTab() === "passkeys" ? 38 : -1);
  }
}
var AccessProjectUsersComponent = class _AccessProjectUsersComponent {
  constructor() {
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._projectsService = inject(SmartAccessProjectsService);
    this._snack = inject(MatSnackBar);
    this._transloco = inject(TranslocoService);
    this._searchDebounce = null;
    this.userStatusOptions = ["all", "active", "blocked"];
    this.sessionStatusOptions = ["active", "revoked", "expired", "all"];
    this.passkeyStatusOptions = ["active", "revoked", "all"];
    this.pageSizeOptions = [10, 20, 50];
    this.projectId = "";
    this.projectName = signal(null);
    this.activeTab = signal("users");
    this.users = signal([]);
    this.usersTotal = signal(0);
    this.usersLoading = signal(true);
    this.usersPageIndex = 0;
    this.usersPageSize = 20;
    this.userSearchInput = "";
    this.userStatusFilter = signal("all");
    this.busyUserId = signal(null);
    this.confirmEraseUserId = signal(null);
    this.sessions = signal([]);
    this.sessionsTotal = signal(0);
    this.sessionsLoading = signal(false);
    this.sessionsPageIndex = 0;
    this.sessionsPageSize = 20;
    this.sessionStatusFilter = signal("active");
    this.selectedUserFilter = signal(null);
    this.busySessionId = signal(null);
    this.confirmRevokeAll = signal(false);
    this.passkeys = signal([]);
    this.passkeysTotal = signal(0);
    this.passkeysLoading = signal(false);
    this.passkeysPageIndex = 0;
    this.passkeysPageSize = 20;
    this.passkeyStatusFilter = signal("active");
    this.busyPasskeyId = signal(null);
    this.errorKey = signal(null);
    this.hasActiveSessions = computed(() => this.sessions().some((s) => s.status === "active") || this.sessionStatusFilter() === "active");
  }
  ngOnInit() {
    this.projectId = this._route.snapshot.paramMap.get("projectId") ?? "";
    if (!this.projectId) {
      void this._router.navigate(["/smart-access/projects"]);
      return;
    }
    const initialTab = this._route.snapshot.queryParamMap.get("tab");
    if (initialTab === "sessions" || initialTab === "passkeys") {
      this.activeTab.set(initialTab);
    }
    this._projectsService.getProject(this.projectId).subscribe({
      next: (proj) => this.projectName.set(proj?.name ?? null)
    });
    this.fetchUsers();
    if (this.activeTab() === "sessions") {
      this.fetchSessions();
    } else if (this.activeTab() === "passkeys") {
      this.fetchPasskeys();
    }
  }
  ngOnDestroy() {
    if (this._searchDebounce)
      clearTimeout(this._searchDebounce);
  }
  switchTab(tab) {
    if (!tab || this.activeTab() === tab)
      return;
    this.activeTab.set(tab);
    this.confirmEraseUserId.set(null);
    this.confirmRevokeAll.set(false);
    if (tab === "users") {
      this.fetchUsers();
    } else if (tab === "sessions") {
      this.fetchSessions();
    } else {
      this.fetchPasskeys();
    }
  }
  onUserSearchInput() {
    if (this._searchDebounce)
      clearTimeout(this._searchDebounce);
    this._searchDebounce = setTimeout(() => {
      this._searchDebounce = null;
      this.usersPageIndex = 0;
      this.fetchUsers();
    }, 350);
  }
  onUserStatusChange(status) {
    this.userStatusFilter.set(status);
    this.usersPageIndex = 0;
    this.fetchUsers();
  }
  onUsersPageChange(event) {
    this.usersPageIndex = event.pageIndex;
    this.usersPageSize = event.pageSize;
    this.fetchUsers();
  }
  onSessionStatusChange(status) {
    this.sessionStatusFilter.set(status);
    this.sessionsPageIndex = 0;
    this.fetchSessions();
  }
  onSessionsPageChange(event) {
    this.sessionsPageIndex = event.pageIndex;
    this.sessionsPageSize = event.pageSize;
    this.fetchSessions();
  }
  fetchUsers() {
    this.usersLoading.set(true);
    this.errorKey.set(null);
    this._projectsService.listAuthUsers(this.projectId, this.usersPageIndex + 1, this.usersPageSize, {
      search: this.userSearchInput,
      status: this.userStatusFilter()
    }).subscribe({
      next: (res) => {
        this.users.set(res?.data ?? []);
        this.usersTotal.set(res?.total ?? 0);
        this.usersLoading.set(false);
      },
      error: () => {
        this.errorKey.set("smartAccessProjects.loadError");
        this.usersLoading.set(false);
      }
    });
  }
  fetchSessions() {
    this.sessionsLoading.set(true);
    this.errorKey.set(null);
    this._projectsService.listAuthSessions(this.projectId, this.sessionsPageIndex + 1, this.sessionsPageSize, {
      authUser: this.selectedUserFilter()?._id,
      status: this.sessionStatusFilter()
    }).subscribe({
      next: (res) => {
        this.sessions.set(res?.data ?? []);
        this.sessionsTotal.set(res?.total ?? 0);
        this.sessionsLoading.set(false);
      },
      error: () => {
        this.errorKey.set("smartAccessProjects.loadError");
        this.sessionsLoading.set(false);
      }
    });
  }
  viewUserSessions(user) {
    this.selectedUserFilter.set(user);
    this.sessionsPageIndex = 0;
    this.activeTab.set("sessions");
    this.fetchSessions();
  }
  viewUserPasskeys(user) {
    this.selectedUserFilter.set(user);
    this.passkeysPageIndex = 0;
    this.activeTab.set("passkeys");
    this.fetchPasskeys();
  }
  onPasskeyStatusChange(status) {
    this.passkeyStatusFilter.set(status);
    this.passkeysPageIndex = 0;
    this.fetchPasskeys();
  }
  onPasskeysPageChange(event) {
    this.passkeysPageIndex = event.pageIndex;
    this.passkeysPageSize = event.pageSize;
    this.fetchPasskeys();
  }
  fetchPasskeys() {
    this.passkeysLoading.set(true);
    this.errorKey.set(null);
    this._projectsService.listPasskeys(this.projectId, this.passkeysPageIndex + 1, this.passkeysPageSize, {
      authUser: this.selectedUserFilter()?._id,
      status: this.passkeyStatusFilter()
    }).subscribe({
      next: (res) => {
        this.passkeys.set(res?.data ?? []);
        this.passkeysTotal.set(res?.total ?? 0);
        this.passkeysLoading.set(false);
      },
      error: () => {
        this.errorKey.set("smartAccessProjects.loadError");
        this.passkeysLoading.set(false);
      }
    });
  }
  revokePasskey(passkey) {
    if (this.busyPasskeyId() || passkey.status !== "active")
      return;
    this.busyPasskeyId.set(passkey._id);
    this._projectsService.revokePasskey(passkey._id).subscribe({
      next: () => {
        this.busyPasskeyId.set(null);
        this._toast("smartAccessProjects.users.passkeyRevokedToast");
        this.fetchPasskeys();
      },
      error: () => {
        this.busyPasskeyId.set(null);
        this._toast("smartAccessProjects.setup.api_error");
      }
    });
  }
  clearUserFilter() {
    this.selectedUserFilter.set(null);
    this.sessionsPageIndex = 0;
    this.passkeysPageIndex = 0;
    if (this.activeTab() === "passkeys") {
      this.fetchPasskeys();
    } else {
      this.fetchSessions();
    }
  }
  resetUserMfa(user) {
    if (this.busyUserId() || !user.mfaEnabled)
      return;
    this.busyUserId.set(user._id);
    this.confirmEraseUserId.set(null);
    this._projectsService.resetAuthUserMfa(user._id).subscribe({
      next: () => {
        this.busyUserId.set(null);
        this._toast("smartAccessProjects.users.mfaResetToast");
        this.fetchUsers();
      },
      error: () => {
        this.busyUserId.set(null);
        this._toast("smartAccessProjects.setup.api_error");
      }
    });
  }
  toggleBlockUser(user) {
    if (this.busyUserId())
      return;
    this.busyUserId.set(user._id);
    this.confirmEraseUserId.set(null);
    const req$ = user.status === "blocked" ? this._projectsService.unblockAuthUser(user._id) : this._projectsService.blockAuthUser(user._id, "admin_blocked");
    req$.subscribe({
      next: () => {
        this.busyUserId.set(null);
        this._toast(user.status === "blocked" ? "smartAccessProjects.users.unblockedToast" : "smartAccessProjects.users.blockedToast");
        this.fetchUsers();
      },
      error: () => {
        this.busyUserId.set(null);
        this._toast("smartAccessProjects.setup.api_error");
      }
    });
  }
  requestEraseUser(user) {
    if (this.confirmEraseUserId() !== user._id) {
      this.confirmEraseUserId.set(user._id);
      return;
    }
    if (this.busyUserId())
      return;
    this.busyUserId.set(user._id);
    this.confirmEraseUserId.set(null);
    this._projectsService.eraseAuthUser(user._id).subscribe({
      next: () => {
        this.busyUserId.set(null);
        this._toast("smartAccessProjects.users.erasedToast");
        this.fetchUsers();
      },
      error: () => {
        this.busyUserId.set(null);
        this._toast("smartAccessProjects.setup.api_error");
      }
    });
  }
  cancelErase() {
    this.confirmEraseUserId.set(null);
  }
  revokeSession(session) {
    if (this.busySessionId() || session.status !== "active")
      return;
    this.busySessionId.set(session._id);
    this._projectsService.revokeAuthSession(session._id).subscribe({
      next: () => {
        this.busySessionId.set(null);
        this._toast("smartAccessProjects.users.sessionRevokedToast");
        this.fetchSessions();
      },
      error: () => {
        this.busySessionId.set(null);
        this._toast("smartAccessProjects.setup.api_error");
      }
    });
  }
  triggerRevokeAll() {
    if (!this.confirmRevokeAll()) {
      this.confirmRevokeAll.set(true);
      return;
    }
    this.confirmRevokeAll.set(false);
    const filterUser = this.selectedUserFilter();
    const payload = filterUser ? { authUser: filterUser._id } : { project: this.projectId };
    this._projectsService.revokeAllAuthSessions(payload).subscribe({
      next: () => {
        this._toast("smartAccessProjects.users.allRevokedToast");
        this.fetchSessions();
        this.fetchUsers();
      },
      error: () => this._toast("smartAccessProjects.setup.api_error")
    });
  }
  cancelRevokeAll() {
    this.confirmRevokeAll.set(false);
  }
  userDisplayLabel(user) {
    if (!user || typeof user === "string")
      return typeof user === "string" ? user : "\u2014";
    return user.fullName?.trim() || user.email || user.phone || user.externalUserId || user._id;
  }
  deviceLabel(session) {
    const browser = session.deviceInfo?.browser;
    const os = session.deviceInfo?.os;
    if (browser && browser !== "unknown" && os && os !== "unknown")
      return `${browser} \xB7 ${os}`;
    if (browser && browser !== "unknown")
      return browser;
    if (os && os !== "unknown")
      return os;
    return session.deviceInfo?.device || "\u2014";
  }
  goToProject() {
    void this._router.navigate(["/smart-access/projects", this.projectId]);
  }
  _toast(key) {
    this._snack.open(this._transloco.translate(key), this._transloco.translate("close"), { duration: 2800 });
  }
  static {
    this.\u0275fac = function AccessProjectUsersComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AccessProjectUsersComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccessProjectUsersComponent, selectors: [["smart-access-project-users"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-stone-50", "dark:bg-gray-950"], [1, "border-b", "border-stone-200/90", "bg-white/90", "px-5", "py-6", "backdrop-blur-sm", "dark:border-gray-800", "dark:bg-gray-950/90", "md:px-8", "md:py-8"], [1, "mx-auto", "max-w-6xl"], [1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-stone-500", "dark:text-stone-400"], ["routerLink", "/chat", 1, "cursor-pointer", "text-stone-700", "underline-offset-4", "hover:underline", "dark:text-stone-300"], ["svgIcon", "heroicons_solid:chevron-right", 1, "icon-size-4", "mx-2", "text-stone-400"], ["routerLink", "/smart-access/projects", 1, "cursor-pointer", "text-stone-700", "underline-offset-4", "hover:underline", "dark:text-stone-300"], [1, "cursor-pointer", "text-stone-700", "underline-offset-4", "hover:underline", "dark:text-stone-300", 3, "routerLink"], [1, "cursor-default", "text-stone-600", "dark:text-stone-300"], [1, "mt-5", "flex", "flex-wrap", "items-start", "justify-between", "gap-4"], [1, "flex", "min-w-0", "items-start", "gap-3"], ["mat-icon-button", "", "type", "button", 1, "shrink-0", "!text-stone-600", "dark:!text-stone-300", 3, "click"], [1, "min-w-0"], [1, "text-2xl", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white", "md:text-3xl"], [1, "mt-1", "text-sm", "text-stone-600", "dark:text-stone-400"], [1, "!rounded-xl", "!border", "!border-stone-200/90", "dark:!border-gray-700", 3, "change", "value"], ["value", "users"], ["value", "sessions"], ["value", "passkeys"], [1, "flex", "flex-auto", "flex-col", "px-5", "py-8", "md:px-8", "md:py-10"], [1, "mx-auto", "w-full", "max-w-6xl"], [1, "mb-4", "rounded-2xl", "border", "border-red-200/90", "bg-red-50/90", "p-4", "text-sm", "text-red-800", "dark:border-red-900/50", "dark:bg-red-950/40", "dark:text-red-300"], [1, "mb-4", "flex", "flex-wrap", "items-end", "gap-3"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "w-full", "max-w-md", "flex-1"], ["matPrefix", "", 1, "mr-2"], ["matInput", "", 3, "ngModelChange", "ngModel", "placeholder"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "w-full", "sm:w-52"], [3, "selectionChange", "value"], [3, "value"], [1, "flex", "justify-center", "py-16"], [1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-10", "text-center", "dark:border-gray-700", "dark:bg-gray-900/40"], [1, "overflow-hidden", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "dark:border-gray-700", "dark:bg-gray-900/40"], ["diameter", "40"], [1, "text-base", "font-medium", "text-stone-800", "dark:text-stone-100"], [1, "mt-1", "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "overflow-x-auto"], [1, "min-w-full", "divide-y", "divide-stone-200", "text-left", "text-sm", "dark:divide-gray-800"], [1, "bg-stone-50/90", "text-xs", "font-semibold", "uppercase", "tracking-wide", "text-stone-500", "dark:bg-gray-900", "dark:text-stone-400"], [1, "px-4", "py-3"], [1, "px-4", "py-3", "text-right"], [1, "divide-y", "divide-stone-100", "dark:divide-gray-800"], [1, "hover:bg-stone-50/70", "dark:hover:bg-gray-900/60"], [3, "page", "length", "pageSize", "pageIndex", "pageSizeOptions"], [1, "font-medium", "text-stone-900", "dark:text-white"], [1, "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "flex", "flex-wrap", "gap-1"], [1, "rounded-full", "border", "border-stone-200", "bg-stone-50", "px-2", "py-0.5", "text-xs", "font-medium", "text-stone-700", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200"], [1, "inline-flex", "items-center", "gap-0.5", "rounded-full", "border", "border-emerald-200", "bg-emerald-50", "px-2", "py-0.5", "text-xs", "font-semibold", "text-emerald-700", "dark:border-emerald-900", "dark:bg-emerald-950/40", "dark:text-emerald-200"], [1, "px-4", "py-3", "font-medium", "text-stone-800", "dark:text-stone-100"], [1, "px-4", "py-3", "text-xs", "text-stone-600", "dark:text-stone-300"], [1, "inline-flex", "rounded-full", "px-2.5", "py-0.5", "text-xs", "font-semibold", 3, "ngClass"], [1, "inline-flex", "flex-wrap", "items-center", "justify-end", "gap-1.5"], ["mat-stroked-button", "", "type", "button", 1, "rounded-lg", "text-xs", 3, "click"], ["mat-stroked-button", "", "type", "button", 1, "rounded-lg", "text-xs", 3, "disabled"], ["mat-stroked-button", "", "type", "button", 1, "rounded-lg", "text-xs", 3, "click", "disabled"], ["mat-stroked-button", "", "color", "warn", "type", "button", 1, "rounded-lg", "text-xs", 3, "disabled"], [1, "!h-3", "!w-3", "!text-[12px]"], ["mat-flat-button", "", "color", "warn", "type", "button", 1, "rounded-lg", "text-xs", 3, "click", "disabled"], ["mat-button", "", "type", "button", 1, "text-xs", 3, "click"], ["mat-stroked-button", "", "color", "warn", "type", "button", 1, "rounded-lg", "text-xs", 3, "click", "disabled"], [1, "mb-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-3"], [1, "flex", "flex-wrap", "items-center", "gap-3"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-indigo-200", "bg-indigo-50", "px-3", "py-1", "text-xs", "font-medium", "text-indigo-800", "dark:border-indigo-900", "dark:bg-indigo-950/50", "dark:text-indigo-200"], [1, "flex", "items-center", "gap-2"], ["mat-stroked-button", "", "color", "warn", "type", "button", 1, "rounded-xl", 3, "disabled"], ["type", "button", 1, "inline-flex", "items-center", "hover:opacity-75", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], ["mat-flat-button", "", "color", "warn", "type", "button", 1, "rounded-xl", 3, "click"], ["mat-button", "", "type", "button", 3, "click"], ["mat-stroked-button", "", "color", "warn", "type", "button", 1, "rounded-xl", 3, "click", "disabled"], [1, "px-4", "py-3", "font-medium", "text-stone-900", "dark:text-white"], [1, "flex", "flex-wrap", "items-center", "gap-1"], [1, "rounded-full", "bg-indigo-50", "px-2", "py-0.5", "text-[11px]", "font-semibold", "uppercase", "text-indigo-700", "dark:bg-indigo-950/40", "dark:text-indigo-200"], [1, "font-mono", "text-[11px]", "text-stone-400"], [1, "text-stone-400"], [1, "text-xs", "text-stone-400"], [1, "mb-4", "flex", "flex-wrap", "items-center", "gap-3"], [1, "px-4", "py-3", "text-xs", "text-stone-700", "dark:text-stone-200"], [1, "font-medium"], [1, "rounded-full", "bg-indigo-50", "px-2", "py-0.5", "text-[11px]", "font-semibold", "text-indigo-700", "dark:bg-indigo-950/40", "dark:text-indigo-200"]], template: function AccessProjectUsersComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, AccessProjectUsersComponent_ng_container_0_Template, 39, 17, "ng-container", 0);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      DatePipe,
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      NgModel,
      RouterModule,
      RouterLink,
      MatButtonModule,
      MatButton,
      MatIconButton,
      MatButtonToggleModule,
      MatButtonToggleGroup,
      MatButtonToggle,
      MatFormFieldModule,
      MatFormField,
      MatLabel,
      MatPrefix,
      MatIconModule,
      MatIcon,
      MatInputModule,
      MatInput,
      MatPaginatorModule,
      MatPaginator,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSelectModule,
      MatSelect,
      MatOption,
      MatSnackBarModule,
      TranslocoModule,
      TranslocoDirective
    ], styles: ["\n\n[_nghost-%COMP%] {\n  display: flex;\n  flex: 1 1 auto;\n  min-width: 0;\n}\n/*# sourceMappingURL=access-project-users.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccessProjectUsersComponent, [{
    type: Component,
    args: [{ selector: "smart-access-project-users", standalone: true, imports: [
      CommonModule,
      FormsModule,
      RouterModule,
      MatButtonModule,
      MatButtonToggleModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatPaginatorModule,
      MatProgressSpinnerModule,
      MatSelectModule,
      MatSnackBarModule,
      TranslocoModule
    ], template: `<ng-container *transloco="let t">
    <div class="flex min-h-screen min-w-0 flex-auto flex-col bg-stone-50 dark:bg-gray-950">
        <!-- Header -->
        <header class="border-b border-stone-200/90 bg-white/90 px-5 py-6 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-950/90 md:px-8 md:py-8">
            <div class="mx-auto max-w-6xl">
                <div class="flex flex-wrap items-center text-xs font-medium leading-none text-stone-500 dark:text-stone-400">
                    <a routerLink="/chat" class="cursor-pointer text-stone-700 underline-offset-4 hover:underline dark:text-stone-300">Verifik</a>
                    <mat-icon class="icon-size-4 mx-2 text-stone-400" svgIcon="heroicons_solid:chevron-right"></mat-icon>
                    <a routerLink="/smart-access/projects" class="cursor-pointer text-stone-700 underline-offset-4 hover:underline dark:text-stone-300">
                        {{ t('smartAccessProjects.title') }}
                    </a>
                    <mat-icon class="icon-size-4 mx-2 text-stone-400" svgIcon="heroicons_solid:chevron-right"></mat-icon>
                    <a [routerLink]="['/smart-access/projects', projectId]" class="cursor-pointer text-stone-700 underline-offset-4 hover:underline dark:text-stone-300">
                        {{ projectName() || projectId }}
                    </a>
                    <mat-icon class="icon-size-4 mx-2 text-stone-400" svgIcon="heroicons_solid:chevron-right"></mat-icon>
                    <span class="cursor-default text-stone-600 dark:text-stone-300">{{ t('smartAccessProjects.users.title') }}</span>
                </div>

                <div class="mt-5 flex flex-wrap items-start justify-between gap-4">
                    <div class="flex min-w-0 items-start gap-3">
                        <button
                            mat-icon-button
                            type="button"
                            (click)="goToProject()"
                            class="shrink-0 !text-stone-600 dark:!text-stone-300"
                            [attr.aria-label]="t('smartAccessProjects.backToProject')"
                        >
                            <mat-icon>arrow_back</mat-icon>
                        </button>
                        <div class="min-w-0">
                            <h1 class="text-2xl font-semibold tracking-tight text-stone-900 dark:text-white md:text-3xl">
                                {{ t('smartAccessProjects.users.title') }}
                            </h1>
                            <p class="mt-1 text-sm text-stone-600 dark:text-stone-400">
                                {{ t('smartAccessProjects.users.subtitle') }}
                            </p>
                        </div>
                    </div>

                    <mat-button-toggle-group
                        [value]="activeTab()"
                        (change)="switchTab($event.value)"
                        class="!rounded-xl !border !border-stone-200/90 dark:!border-gray-700"
                    >
                        <mat-button-toggle value="users">{{ t('smartAccessProjects.users.tabs.users') }}</mat-button-toggle>
                        <mat-button-toggle value="sessions">{{ t('smartAccessProjects.users.tabs.sessions') }}</mat-button-toggle>
                        <mat-button-toggle value="passkeys">{{ t('smartAccessProjects.users.tabs.passkeys') }}</mat-button-toggle>
                    </mat-button-toggle-group>
                </div>
            </div>
        </header>

        <main class="flex flex-auto flex-col px-5 py-8 md:px-8 md:py-10">
            <div class="mx-auto w-full max-w-6xl">
                @if (errorKey()) {
                    <div class="mb-4 rounded-2xl border border-red-200/90 bg-red-50/90 p-4 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300">
                        {{ t(errorKey()!) }}
                    </div>
                }

                <!-- USERS TAB -->
                @if (activeTab() === 'users') {
                    <div class="mb-4 flex flex-wrap items-end gap-3">
                        <mat-form-field appearance="outline" class="w-full max-w-md flex-1" subscriptSizing="dynamic">
                            <mat-icon matPrefix class="mr-2">search</mat-icon>
                            <input
                                matInput
                                [(ngModel)]="userSearchInput"
                                (ngModelChange)="onUserSearchInput()"
                                [placeholder]="t('smartAccessProjects.users.searchPlaceholder')"
                            />
                        </mat-form-field>

                        <mat-form-field appearance="outline" class="w-full sm:w-52" subscriptSizing="dynamic">
                            <mat-label>{{ t('smartAccessProjects.filterStatus') }}</mat-label>
                            <mat-select [value]="userStatusFilter()" (selectionChange)="onUserStatusChange($event.value)">
                                @for (opt of userStatusOptions; track opt) {
                                    <mat-option [value]="opt">{{ t('smartAccessProjects.users.status.' + opt) }}</mat-option>
                                }
                            </mat-select>
                        </mat-form-field>
                    </div>

                    @if (usersLoading()) {
                        <div class="flex justify-center py-16">
                            <mat-spinner diameter="40"></mat-spinner>
                        </div>
                    } @else if (users().length === 0) {
                        <div class="rounded-2xl border border-stone-200/90 bg-white p-10 text-center dark:border-gray-700 dark:bg-gray-900/40">
                            <p class="text-base font-medium text-stone-800 dark:text-stone-100">{{ t('smartAccessProjects.users.emptyUsersTitle') }}</p>
                            <p class="mt-1 text-sm text-stone-500 dark:text-stone-400">{{ t('smartAccessProjects.users.emptyUsersBody') }}</p>
                        </div>
                    } @else {
                        <div class="overflow-hidden rounded-2xl border border-stone-200/90 bg-white dark:border-gray-700 dark:bg-gray-900/40">
                            <div class="overflow-x-auto">
                                <table class="min-w-full divide-y divide-stone-200 text-left text-sm dark:divide-gray-800">
                                    <thead class="bg-stone-50/90 text-xs font-semibold uppercase tracking-wide text-stone-500 dark:bg-gray-900 dark:text-stone-400">
                                        <tr>
                                            <th class="px-4 py-3">{{ t('smartAccessProjects.users.cols.user') }}</th>
                                            <th class="px-4 py-3">{{ t('smartAccessProjects.users.cols.methods') }}</th>
                                            <th class="px-4 py-3">{{ t('smartAccessProjects.users.cols.activeSessions') }}</th>
                                            <th class="px-4 py-3">{{ t('smartAccessProjects.users.cols.lastLogin') }}</th>
                                            <th class="px-4 py-3">{{ t('smartAccessProjects.users.cols.status') }}</th>
                                            <th class="px-4 py-3 text-right">{{ t('smartAccessProjects.users.cols.actions') }}</th>
                                        </tr>
                                    </thead>
                                    <tbody class="divide-y divide-stone-100 dark:divide-gray-800">
                                        @for (user of users(); track user._id) {
                                            <tr class="hover:bg-stone-50/70 dark:hover:bg-gray-900/60">
                                                <td class="px-4 py-3">
                                                    <div class="font-medium text-stone-900 dark:text-white">{{ userDisplayLabel(user) }}</div>
                                                    @if (user.email) {
                                                        <div class="text-xs text-stone-500 dark:text-stone-400">{{ user.email }}</div>
                                                    }
                                                    @if (user.phone) {
                                                        <div class="text-xs text-stone-500 dark:text-stone-400">{{ user.phone }}</div>
                                                    }
                                                </td>
                                                <td class="px-4 py-3">
                                                    <div class="flex flex-wrap gap-1">
                                                        @for (ident of user.identities || []; track ident.provider + ':' + ident.providerId) {
                                                            <span class="rounded-full border border-stone-200 bg-stone-50 px-2 py-0.5 text-xs font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200">
                                                                {{ ident.provider }}
                                                            </span>
                                                        }
                                                        @if (user.mfaEnabled) {
                                                            <span class="inline-flex items-center gap-0.5 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
                                                                <mat-icon class="!h-3 !w-3 !text-[12px]">shield</mat-icon>
                                                                TOTP
                                                            </span>
                                                        }
                                                    </div>
                                                </td>
                                                <td class="px-4 py-3 font-medium text-stone-800 dark:text-stone-100">
                                                    {{ user.activeSessionCount ?? 0 }}
                                                </td>
                                                <td class="px-4 py-3 text-xs text-stone-600 dark:text-stone-300">
                                                    {{ user.lastLoginAt ? (user.lastLoginAt | date:'short') : '\u2014' }}
                                                </td>
                                                <td class="px-4 py-3">
                                                    <span
                                                        class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold"
                                                        [ngClass]="user.status === 'active'
                                                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                                                            : 'bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-200'"
                                                    >
                                                        {{ t('smartAccessProjects.users.status.' + user.status) }}
                                                    </span>
                                                </td>
                                                <td class="px-4 py-3 text-right">
                                                    <div class="inline-flex flex-wrap items-center justify-end gap-1.5">
                                                        <button mat-stroked-button type="button" class="rounded-lg text-xs" (click)="viewUserSessions(user)">
                                                            {{ t('smartAccessProjects.users.actions.sessions') }}
                                                        </button>
                                                        <button mat-stroked-button type="button" class="rounded-lg text-xs" (click)="viewUserPasskeys(user)">
                                                            {{ t('smartAccessProjects.users.tabs.passkeys') }}
                                                        </button>
                                                        @if (user.mfaEnabled) {
                                                            <button
                                                                mat-stroked-button
                                                                type="button"
                                                                class="rounded-lg text-xs"
                                                                [disabled]="busyUserId() === user._id"
                                                                (click)="resetUserMfa(user)"
                                                            >
                                                                {{ t('smartAccessProjects.users.actions.resetMfa') }}
                                                            </button>
                                                        }
                                                        <button
                                                            mat-stroked-button
                                                            type="button"
                                                            class="rounded-lg text-xs"
                                                            [disabled]="busyUserId() === user._id"
                                                            (click)="toggleBlockUser(user)"
                                                        >
                                                            {{ t(user.status === 'blocked' ? 'smartAccessProjects.users.actions.unblock' : 'smartAccessProjects.users.actions.block') }}
                                                        </button>
                                                        @if (confirmEraseUserId() === user._id) {
                                                            <button
                                                                mat-flat-button
                                                                color="warn"
                                                                type="button"
                                                                class="rounded-lg text-xs"
                                                                [disabled]="busyUserId() === user._id"
                                                                (click)="requestEraseUser(user)"
                                                            >
                                                                {{ t('smartAccessProjects.users.actions.confirmErase') }}
                                                            </button>
                                                            <button mat-button type="button" class="text-xs" (click)="cancelErase()">
                                                                {{ t('cancel') }}
                                                            </button>
                                                        } @else {
                                                            <button
                                                                mat-stroked-button
                                                                color="warn"
                                                                type="button"
                                                                class="rounded-lg text-xs"
                                                                [disabled]="busyUserId() === user._id"
                                                                (click)="requestEraseUser(user)"
                                                            >
                                                                {{ t('smartAccessProjects.users.actions.erase') }}
                                                            </button>
                                                        }
                                                    </div>
                                                </td>
                                            </tr>
                                        }
                                    </tbody>
                                </table>
                            </div>
                            <mat-paginator
                                [length]="usersTotal()"
                                [pageSize]="usersPageSize"
                                [pageIndex]="usersPageIndex"
                                [pageSizeOptions]="pageSizeOptions"
                                (page)="onUsersPageChange($event)"
                            ></mat-paginator>
                        </div>
                    }
                }

                <!-- SESSIONS TAB -->
                @if (activeTab() === 'sessions') {
                    <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <div class="flex flex-wrap items-center gap-3">
                            <mat-form-field appearance="outline" class="w-full sm:w-52" subscriptSizing="dynamic">
                                <mat-label>{{ t('smartAccessProjects.filterStatus') }}</mat-label>
                                <mat-select [value]="sessionStatusFilter()" (selectionChange)="onSessionStatusChange($event.value)">
                                    @for (opt of sessionStatusOptions; track opt) {
                                        <mat-option [value]="opt">{{ t('smartAccessProjects.users.sessionStatus.' + opt) }}</mat-option>
                                    }
                                </mat-select>
                            </mat-form-field>

                            @if (selectedUserFilter(); as u) {
                                <span class="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-800 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-200">
                                    {{ userDisplayLabel(u) }}
                                    <button type="button" (click)="clearUserFilter()" class="inline-flex items-center hover:opacity-75" [attr.aria-label]="t('smartAccessProjects.clearFilters')">
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">close</mat-icon>
                                    </button>
                                </span>
                            }
                        </div>

                        <div class="flex items-center gap-2">
                            @if (confirmRevokeAll()) {
                                <button mat-flat-button color="warn" type="button" class="rounded-xl" (click)="triggerRevokeAll()">
                                    {{ t('smartAccessProjects.users.actions.confirmRevokeAll') }}
                                </button>
                                <button mat-button type="button" (click)="cancelRevokeAll()">{{ t('cancel') }}</button>
                            } @else {
                                <button
                                    mat-stroked-button
                                    color="warn"
                                    type="button"
                                    class="rounded-xl"
                                    [disabled]="!hasActiveSessions() || sessionsTotal() === 0"
                                    (click)="triggerRevokeAll()"
                                >
                                    {{ t('smartAccessProjects.users.actions.revokeAll') }}
                                </button>
                            }
                        </div>
                    </div>

                    @if (sessionsLoading()) {
                        <div class="flex justify-center py-16">
                            <mat-spinner diameter="40"></mat-spinner>
                        </div>
                    } @else if (sessions().length === 0) {
                        <div class="rounded-2xl border border-stone-200/90 bg-white p-10 text-center dark:border-gray-700 dark:bg-gray-900/40">
                            <p class="text-base font-medium text-stone-800 dark:text-stone-100">{{ t('smartAccessProjects.users.emptySessionsTitle') }}</p>
                            <p class="mt-1 text-sm text-stone-500 dark:text-stone-400">{{ t('smartAccessProjects.users.emptySessionsBody') }}</p>
                        </div>
                    } @else {
                        <div class="overflow-hidden rounded-2xl border border-stone-200/90 bg-white dark:border-gray-700 dark:bg-gray-900/40">
                            <div class="overflow-x-auto">
                                <table class="min-w-full divide-y divide-stone-200 text-left text-sm dark:divide-gray-800">
                                    <thead class="bg-stone-50/90 text-xs font-semibold uppercase tracking-wide text-stone-500 dark:bg-gray-900 dark:text-stone-400">
                                        <tr>
                                            <th class="px-4 py-3">{{ t('smartAccessProjects.users.cols.user') }}</th>
                                            <th class="px-4 py-3">{{ t('smartAccessProjects.users.cols.factors') }}</th>
                                            <th class="px-4 py-3">{{ t('smartAccessProjects.users.cols.deviceIp') }}</th>
                                            <th class="px-4 py-3">{{ t('smartAccessProjects.users.cols.expiresAt') }}</th>
                                            <th class="px-4 py-3">{{ t('smartAccessProjects.users.cols.status') }}</th>
                                            <th class="px-4 py-3 text-right">{{ t('smartAccessProjects.users.cols.actions') }}</th>
                                        </tr>
                                    </thead>
                                    <tbody class="divide-y divide-stone-100 dark:divide-gray-800">
                                        @for (s of sessions(); track s._id) {
                                            <tr class="hover:bg-stone-50/70 dark:hover:bg-gray-900/60">
                                                <td class="px-4 py-3 font-medium text-stone-900 dark:text-white">
                                                    {{ userDisplayLabel(s.authUser) }}
                                                </td>
                                                <td class="px-4 py-3">
                                                    <div class="flex flex-wrap items-center gap-1">
                                                        @for (factor of s.amr || []; track factor) {
                                                            <span class="rounded-full border border-stone-200 bg-stone-50 px-2 py-0.5 text-xs font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200">
                                                                {{ factor }}
                                                            </span>
                                                        }
                                                        @if (s.acr) {
                                                            <span class="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold uppercase text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-200">
                                                                {{ s.acr }}
                                                            </span>
                                                        }
                                                    </div>
                                                </td>
                                                <td class="px-4 py-3 text-xs text-stone-600 dark:text-stone-300">
                                                    <div>{{ deviceLabel(s) }}</div>
                                                    @if (s.ipAddress) {
                                                        <div class="font-mono text-[11px] text-stone-400">{{ s.ipAddress }}</div>
                                                    }
                                                </td>
                                                <td class="px-4 py-3 text-xs text-stone-600 dark:text-stone-300">
                                                    <div>{{ s.createdAt | date:'short' }}</div>
                                                    <div class="text-stone-400">\u2192 {{ s.expiresAt | date:'short' }}</div>
                                                </td>
                                                <td class="px-4 py-3">
                                                    <span
                                                        class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold"
                                                        [ngClass]="s.status === 'active'
                                                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                                                            : s.status === 'revoked'
                                                                ? 'bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-200'
                                                                : 'bg-stone-200 text-stone-700 dark:bg-gray-800 dark:text-stone-300'"
                                                    >
                                                        {{ t('smartAccessProjects.users.sessionStatus.' + s.status) }}
                                                    </span>
                                                </td>
                                                <td class="px-4 py-3 text-right">
                                                    @if (s.status === 'active') {
                                                        <button
                                                            mat-stroked-button
                                                            color="warn"
                                                            type="button"
                                                            class="rounded-lg text-xs"
                                                            [disabled]="busySessionId() === s._id"
                                                            (click)="revokeSession(s)"
                                                        >
                                                            {{ t('smartAccessProjects.users.actions.revoke') }}
                                                        </button>
                                                    } @else {
                                                        <span class="text-xs text-stone-400">{{ s.revokedReason || '\u2014' }}</span>
                                                    }
                                                </td>
                                            </tr>
                                        }
                                    </tbody>
                                </table>
                            </div>
                            <mat-paginator
                                [length]="sessionsTotal()"
                                [pageSize]="sessionsPageSize"
                                [pageIndex]="sessionsPageIndex"
                                [pageSizeOptions]="pageSizeOptions"
                                (page)="onSessionsPageChange($event)"
                            ></mat-paginator>
                        </div>
                    }
                }

                <!-- PASSKEYS TAB -->
                @if (activeTab() === 'passkeys') {
                    <div class="mb-4 flex flex-wrap items-center gap-3">
                        <mat-form-field appearance="outline" class="w-full sm:w-52" subscriptSizing="dynamic">
                            <mat-label>{{ t('smartAccessProjects.filterStatus') }}</mat-label>
                            <mat-select [value]="passkeyStatusFilter()" (selectionChange)="onPasskeyStatusChange($event.value)">
                                @for (opt of passkeyStatusOptions; track opt) {
                                    <mat-option [value]="opt">{{ t('smartAccessProjects.users.passkeyStatus.' + opt) }}</mat-option>
                                }
                            </mat-select>
                        </mat-form-field>

                        @if (selectedUserFilter(); as u) {
                            <span class="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-800 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-200">
                                {{ userDisplayLabel(u) }}
                                <button type="button" (click)="clearUserFilter()" class="inline-flex items-center hover:opacity-75" [attr.aria-label]="t('smartAccessProjects.clearFilters')">
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">close</mat-icon>
                                </button>
                            </span>
                        }
                    </div>

                    @if (passkeysLoading()) {
                        <div class="flex justify-center py-16">
                            <mat-spinner diameter="40"></mat-spinner>
                        </div>
                    } @else if (passkeys().length === 0) {
                        <div class="rounded-2xl border border-stone-200/90 bg-white p-10 text-center dark:border-gray-700 dark:bg-gray-900/40">
                            <p class="text-base font-medium text-stone-800 dark:text-stone-100">{{ t('smartAccessProjects.users.emptyPasskeysTitle') }}</p>
                            <p class="mt-1 text-sm text-stone-500 dark:text-stone-400">{{ t('smartAccessProjects.users.emptyPasskeysBody') }}</p>
                        </div>
                    } @else {
                        <div class="overflow-hidden rounded-2xl border border-stone-200/90 bg-white dark:border-gray-700 dark:bg-gray-900/40">
                            <div class="overflow-x-auto">
                                <table class="min-w-full divide-y divide-stone-200 text-left text-sm dark:divide-gray-800">
                                    <thead class="bg-stone-50/90 text-xs font-semibold uppercase tracking-wide text-stone-500 dark:bg-gray-900 dark:text-stone-400">
                                        <tr>
                                            <th class="px-4 py-3">{{ t('smartAccessProjects.users.cols.user') }}</th>
                                            <th class="px-4 py-3">{{ t('smartAccessProjects.users.cols.device') }}</th>
                                            <th class="px-4 py-3">{{ t('smartAccessProjects.users.cols.syncBackup') }}</th>
                                            <th class="px-4 py-3">{{ t('smartAccessProjects.users.cols.lastUsed') }}</th>
                                            <th class="px-4 py-3">{{ t('smartAccessProjects.users.cols.status') }}</th>
                                            <th class="px-4 py-3 text-right">{{ t('smartAccessProjects.users.cols.actions') }}</th>
                                        </tr>
                                    </thead>
                                    <tbody class="divide-y divide-stone-100 dark:divide-gray-800">
                                        @for (pk of passkeys(); track pk._id) {
                                            <tr class="hover:bg-stone-50/70 dark:hover:bg-gray-900/60">
                                                <td class="px-4 py-3 font-medium text-stone-900 dark:text-white">
                                                    {{ userDisplayLabel(pk.authUser) }}
                                                </td>
                                                <td class="px-4 py-3 text-xs text-stone-700 dark:text-stone-200">
                                                    <div class="font-medium">{{ pk.deviceName || 'Passkey' }}</div>
                                                    <div class="font-mono text-[11px] text-stone-400">{{ pk.rpId || '\u2014' }}</div>
                                                </td>
                                                <td class="px-4 py-3">
                                                    <div class="flex flex-wrap items-center gap-1">
                                                        @if (pk.deviceType) {
                                                            <span class="rounded-full border border-stone-200 bg-stone-50 px-2 py-0.5 text-xs font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200">
                                                                {{ pk.deviceType === 'multiDevice' ? t('smartAccessProjects.users.synced') : t('smartAccessProjects.users.singleDevice') }}
                                                            </span>
                                                        }
                                                        @if (pk.backedUp) {
                                                            <span class="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-200">
                                                                {{ t('smartAccessProjects.users.backedUp') }}
                                                            </span>
                                                        }
                                                    </div>
                                                </td>
                                                <td class="px-4 py-3 text-xs text-stone-600 dark:text-stone-300">
                                                    {{ pk.lastUsedAt ? (pk.lastUsedAt | date:'short') : '\u2014' }}
                                                </td>
                                                <td class="px-4 py-3">
                                                    <span
                                                        class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold"
                                                        [ngClass]="pk.status === 'active'
                                                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                                                            : 'bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-200'"
                                                    >
                                                        {{ t('smartAccessProjects.users.passkeyStatus.' + pk.status) }}
                                                    </span>
                                                </td>
                                                <td class="px-4 py-3 text-right">
                                                    @if (pk.status === 'active') {
                                                        <button
                                                            mat-stroked-button
                                                            color="warn"
                                                            type="button"
                                                            class="rounded-lg text-xs"
                                                            [disabled]="busyPasskeyId() === pk._id"
                                                            (click)="revokePasskey(pk)"
                                                        >
                                                            {{ t('smartAccessProjects.users.actions.revoke') }}
                                                        </button>
                                                    } @else {
                                                        <span class="text-xs text-stone-400">\u2014</span>
                                                    }
                                                </td>
                                            </tr>
                                        }
                                    </tbody>
                                </table>
                            </div>
                            <mat-paginator
                                [length]="passkeysTotal()"
                                [pageSize]="passkeysPageSize"
                                [pageIndex]="passkeysPageIndex"
                                [pageSizeOptions]="pageSizeOptions"
                                (page)="onPasskeysPageChange($event)"
                            ></mat-paginator>
                        </div>
                    }
                }
            </div>
        </main>
    </div>
</ng-container>
`, styles: ["/* src/app/modules/smart-access/projects/project-users/access-project-users.component.scss */\n:host {\n  display: flex;\n  flex: 1 1 auto;\n  min-width: 0;\n}\n/*# sourceMappingURL=access-project-users.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccessProjectUsersComponent, { className: "AccessProjectUsersComponent", filePath: "src/app/modules/smart-access/projects/project-users/access-project-users.component.ts", lineNumber: 45 });
})();
export {
  AccessProjectUsersComponent
};
//# sourceMappingURL=chunk-NOE6YIGR.js.map
