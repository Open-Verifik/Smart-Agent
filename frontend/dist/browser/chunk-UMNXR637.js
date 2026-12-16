import {
  SmartLinkSessionDeleteDialogComponent,
  SmartLinkSessionEditDialogComponent,
  SmartLinkSessionResendDialogComponent,
  buildSessionsCsv,
  formatSessionDate,
  resolveSessionTargetLabel,
  resolveSessionTargetSubLabel,
  sessionStatePillClass
} from "./chunk-RSRH7PNZ.js";
import {
  SmartLinksService
} from "./chunk-MR7U5JPL.js";
import {
  MatSort,
  MatSortHeader,
  MatSortModule
} from "./chunk-NUC5HK6G.js";
import {
  MatButtonToggle,
  MatButtonToggleGroup,
  MatButtonToggleModule
} from "./chunk-L3CMRUWN.js";
import {
  MatDateRangeInput,
  MatDateRangePicker,
  MatDatepickerModule,
  MatDatepickerToggle,
  MatEndDate,
  MatStartDate
} from "./chunk-D2VWJ6S5.js";
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
  MatTableModule
} from "./chunk-ERVVYJ2W.js";
import {
  MatPaginator,
  MatPaginatorModule
} from "./chunk-YKGU4V2X.js";
import {
  Clipboard,
  ClipboardModule
} from "./chunk-MBSBNVYK.js";
import "./chunk-NFH7LBMG.js";
import {
  DateTime
} from "./chunk-6QCC24DR.js";
import "./chunk-KAOY3D2J.js";
import {
  MatCheckbox,
  MatCheckboxModule
} from "./chunk-434WJCSD.js";
import "./chunk-2CBYOEVB.js";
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
import {
  MatInput,
  MatInputModule
} from "./chunk-V5O5XDRI.js";
import "./chunk-4XNUWOE4.js";
import {
  MatOption,
  MatSelect,
  MatSelectModule
} from "./chunk-WF4LQYBZ.js";
import {
  SelectionModel
} from "./chunk-LIVZONM4.js";
import {
  MatFormField,
  MatFormFieldModule,
  MatLabel,
  MatPrefix,
  MatSuffix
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
  MatSnackBar,
  MatSnackBarModule
} from "./chunk-IEDGIT2X.js";
import {
  MatDialog,
  MatDialogModule
} from "./chunk-Q6MQA5OI.js";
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
  FormControl,
  FormControlDirective,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  ReactiveFormsModule,
  ɵNgSelectMultipleOption
} from "./chunk-2WYJ6R7E.js";
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoService
} from "./chunk-MTVFKSFA.js";
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule
} from "./chunk-6EMV4K5Y.js";
import "./chunk-E7WJJ6NH.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  EMPTY,
  NgClass,
  computed,
  expand,
  inject,
  reduce,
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
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵreference,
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
} from "./chunk-ZLFIHVQ6.js";
import {
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-links/sessions/smart-link-sessions.component.ts
var _c0 = (a0) => ["/smart-links/projects", a0];
var _c1 = (a0) => ({ count: a0 });
function SmartLinkSessionsComponent_ng_container_0_For_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r3 = ctx.$implicit;
    const t_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("value", opt_r3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", opt_r3 === "all" ? t_r4("smartLinks.sessions.filterAll") : opt_r3, " ");
  }
}
function SmartLinkSessionsComponent_ng_container_0_For_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ch_r5 = ctx.$implicit;
    const t_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("value", ch_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ch_r5 === "all" ? t_r4("smartLinks.sessions.filterAll") : ch_r5, " ");
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 47);
    \u0275\u0275listener("click", function SmartLinkSessionsComponent_ng_container_0_Conditional_63_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.clearFilters());
    });
    \u0275\u0275elementStart(1, "mat-icon", 48);
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", t_r4("smartLinks.sessions.clearFilters"), " (", ctx_r1.activeFilterCount(), ") ");
  }
}
function SmartLinkSessionsComponent_ng_container_0_For_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-button-toggle", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const preset_r7 = ctx.$implicit;
    const t_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("value", preset_r7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.datePreset." + preset_r7), " ");
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_69_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-form-field", 39)(1, "mat-label");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-date-range-input", 49)(4, "input", 50);
    \u0275\u0275listener("dateChange", function SmartLinkSessionsComponent_ng_container_0_Conditional_69_Template_input_dateChange_4_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onCustomRangeChange());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 51);
    \u0275\u0275listener("dateChange", function SmartLinkSessionsComponent_ng_container_0_Conditional_69_Template_input_dateChange_5_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onCustomRangeChange());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275element(6, "mat-datepicker-toggle", 52)(7, "mat-date-range-picker", null, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const picker_r9 = \u0275\u0275reference(8);
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.dateRange"));
    \u0275\u0275advance();
    \u0275\u0275property("rangePicker", picker_r9);
    \u0275\u0275advance();
    \u0275\u0275property("formControl", ctx_r1.rangeStart)("placeholder", t_r4("smartEnrollProjects.dateStart"));
    \u0275\u0275advance();
    \u0275\u0275property("formControl", ctx_r1.rangeEnd)("placeholder", t_r4("smartEnrollProjects.dateEnd"));
    \u0275\u0275advance();
    \u0275\u0275property("for", picker_r9);
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 42);
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_73_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 21);
    \u0275\u0275text(1, "download");
    \u0275\u0275elementEnd();
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_79_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 44)(1, "span", 53);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 40)(4, "button", 41);
    \u0275\u0275listener("click", function SmartLinkSessionsComponent_ng_container_0_Conditional_79_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.bulkRevoke());
    });
    \u0275\u0275elementStart(5, "mat-icon", 21);
    \u0275\u0275text(6, "block");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 54);
    \u0275\u0275listener("click", function SmartLinkSessionsComponent_ng_container_0_Conditional_79_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openBulkDeleteDialog());
    });
    \u0275\u0275elementStart(9, "mat-icon", 21);
    \u0275\u0275text(10, "delete_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.sessions.selectedCount", \u0275\u0275pureFunction1(6, _c1, ctx_r1.selection.selected.length)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.revokableSelected().length || ctx_r1.bulkBusy());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.actions.revokeSelected"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.deletableSelected().length || ctx_r1.bulkBusy())("matTooltip", !ctx_r1.deletableSelected().length ? t_r4("smartLinks.dialogs.completedCannotDelete") : "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.actions.deleteSelected"), " ");
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_80_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45);
    \u0275\u0275element(1, "mat-progress-spinner", 55);
    \u0275\u0275elementEnd();
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_81_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.errorMessage(), " ");
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_th_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "th", 84)(1, "mat-checkbox", 85);
    \u0275\u0275listener("change", function SmartLinkSessionsComponent_ng_container_0_Conditional_82_th_3_Template_mat_checkbox_change_1_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleAllRows());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.selection.hasValue() && ctx_r1.isAllSelected())("indeterminate", ctx_r1.selection.hasValue() && !ctx_r1.isAllSelected());
    \u0275\u0275attribute("aria-label", t_r4("smartLinks.sessions.selectAll"));
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 86);
    \u0275\u0275listener("click", function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_4_Template_td_click_0_listener($event) {
      \u0275\u0275restoreView(_r13);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(1, "mat-checkbox", 87);
    \u0275\u0275listener("change", function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_4_Template_mat_checkbox_change_1_listener() {
      const row_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selection.toggle(row_r14));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r14 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.selection.isSelected(row_r14));
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_th_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 88);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r4("smartLinks.detail.colCode"));
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 89)(1, "div", 90)(2, "span", 91);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 92);
    \u0275\u0275listener("click", function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_7_Template_button_click_4_listener($event) {
      const row_r16 = \u0275\u0275restoreView(_r15).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyShortCode(row_r16, $event));
    });
    \u0275\u0275elementStart(5, "mat-icon", 93);
    \u0275\u0275text(6, "content_copy");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const row_r16 = ctx.$implicit;
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(row_r16.shortCode);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r4("smartLinks.actions.copy"));
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_th_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 88);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r4("smartLinks.detail.colIdentity"));
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_10_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 96);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 89)(1, "div", 94)(2, "div", 95);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_10_Conditional_4_Template, 2, 1, "div", 96);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_6_0;
    const row_r17 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.targetLabel(row_r17), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_6_0 = ctx_r1.targetSubLabel(row_r17)) ? 4 : -1, tmp_6_0);
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_th_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 88);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r4("smartLinks.detail.colRequirement"));
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 89)(1, "span", 97);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r18 = ctx.$implicit;
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", row_r18.requireDocument ? "bg-amber-100 text-amber-900 dark:bg-amber-950/50 dark:text-amber-200" : "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-200");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r18.requireDocument ? t_r4("smartLinks.detail.badgeDocAndFace") : t_r4("smartLinks.detail.badgeFaceOnly"), " ");
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_th_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 98);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r4("smartLinks.detail.colState"));
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_16_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 101);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.sessions.awaitingReviewBadge"), " ");
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 89)(1, "div", 99)(2, "span", 100);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_16_Conditional_4_Template, 2, 1, "span", 101);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r19 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.stateClass(row_r19.state));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r19.state, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r19.state === "IN_PROGRESS" && (row_r19.pendingAppRegistration || row_r19.pendingBusinessRegistration) ? 4 : -1);
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_th_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 88);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r4("smartLinks.detail.colChannel"));
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 102);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r20 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r20.createdByChannel || "api", " ");
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_th_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 88);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r4("smartLinks.sessions.colUses"));
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_22_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 104);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.sessions.multiUseBadge"), " ");
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_22_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 105);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.sessions.childUseBadge"), " ");
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 103)(1, "div", 99)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_22_Conditional_4_Template, 2, 1, "span", 104)(5, SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_22_Conditional_5_Template, 2, 1, "span", 105);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_5_0;
    const row_r21 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", row_r21.useCount || 0, " / ", row_r21.maxUses === 0 ? "\u221E" : (tmp_5_0 = row_r21.maxUses) !== null && tmp_5_0 !== void 0 ? tmp_5_0 : 1, "");
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r21.isMultiUseTemplate || row_r21.maxUses !== void 0 && row_r21.maxUses !== 1 ? 4 : row_r21.parentSession ? 5 : -1);
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_th_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 106);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r4("smartLinks.sessions.colCreated"));
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 107);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r22 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatDate(row_r22.createdAt), " ");
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_th_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "th", 108);
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_28_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 111);
    \u0275\u0275listener("click", function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_28_Conditional_16_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r25);
      const row_r24 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openResendDialog(row_r24));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "send");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartLinks.actions.resendLink"));
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_28_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 111);
    \u0275\u0275listener("click", function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_28_Conditional_17_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r26);
      const row_r24 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.revokeRow(row_r24));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "block");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartLinks.actions.revoke"));
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_28_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 114);
    \u0275\u0275listener("click", function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_28_Conditional_18_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r27);
      const row_r24 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openDeleteDialog(row_r24));
    });
    \u0275\u0275elementStart(1, "mat-icon", 115);
    \u0275\u0275text(2, "delete_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartLinks.actions.delete"));
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 109);
    \u0275\u0275listener("click", function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_28_Template_td_click_0_listener($event) {
      \u0275\u0275restoreView(_r23);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(1, "button", 110)(2, "mat-icon");
    \u0275\u0275text(3, "more_vert");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "mat-menu", null, 1)(6, "button", 111);
    \u0275\u0275listener("click", function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_28_Template_button_click_6_listener() {
      const row_r24 = \u0275\u0275restoreView(_r23).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openRow(row_r24));
    });
    \u0275\u0275elementStart(7, "mat-icon");
    \u0275\u0275text(8, "visibility");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 111);
    \u0275\u0275listener("click", function SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_28_Template_button_click_11_listener() {
      const row_r24 = \u0275\u0275restoreView(_r23).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openEditDialog(row_r24));
    });
    \u0275\u0275elementStart(12, "mat-icon");
    \u0275\u0275text(13, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(16, SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_28_Conditional_16_Template, 5, 1, "button", 112)(17, SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_28_Conditional_17_Template, 5, 1, "button", 112)(18, SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_28_Conditional_18_Template, 5, 1, "button", 113);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r24 = ctx.$implicit;
    const rowMenu_r28 = \u0275\u0275reference(5);
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("matMenuTriggerFor", rowMenu_r28);
    \u0275\u0275attribute("aria-label", t_r4("smartLinks.sessions.rowActions"));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(t_r4("smartLinks.actions.viewDetails"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r4("smartLinks.actions.editLink"));
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r24.state !== "COMPLETED" && row_r24.state !== "REVOKED" ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r24.state !== "COMPLETED" && row_r24.state !== "REVOKED" && row_r24.state !== "EXPIRED" ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r24.state !== "COMPLETED" ? 18 : -1);
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_tr_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 116);
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_tr_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 117);
    \u0275\u0275listener("click", function SmartLinkSessionsComponent_ng_container_0_Conditional_82_tr_30_Template_tr_click_0_listener() {
      const row_r30 = \u0275\u0275restoreView(_r29).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openRow(row_r30));
    });
    \u0275\u0275elementEnd();
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 80);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.sessions.emptyFiltered"), " ");
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_For_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const size_r31 = ctx.$implicit;
    \u0275\u0275property("value", size_r31);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(size_r31);
  }
}
function SmartLinkSessionsComponent_ng_container_0_Conditional_82_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 56)(1, "table", 57);
    \u0275\u0275listener("matSortChange", function SmartLinkSessionsComponent_ng_container_0_Conditional_82_Template_table_matSortChange_1_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onSortChange($event));
    });
    \u0275\u0275elementContainerStart(2, 58);
    \u0275\u0275template(3, SmartLinkSessionsComponent_ng_container_0_Conditional_82_th_3_Template, 2, 3, "th", 59)(4, SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_4_Template, 2, 1, "td", 60);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(5, 61);
    \u0275\u0275template(6, SmartLinkSessionsComponent_ng_container_0_Conditional_82_th_6_Template, 2, 1, "th", 62)(7, SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_7_Template, 7, 2, "td", 63);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(8, 64);
    \u0275\u0275template(9, SmartLinkSessionsComponent_ng_container_0_Conditional_82_th_9_Template, 2, 1, "th", 62)(10, SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_10_Template, 5, 2, "td", 63);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(11, 65);
    \u0275\u0275template(12, SmartLinkSessionsComponent_ng_container_0_Conditional_82_th_12_Template, 2, 1, "th", 62)(13, SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_13_Template, 3, 2, "td", 63);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(14, 66);
    \u0275\u0275template(15, SmartLinkSessionsComponent_ng_container_0_Conditional_82_th_15_Template, 2, 1, "th", 67)(16, SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_16_Template, 5, 3, "td", 63);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(17, 68);
    \u0275\u0275template(18, SmartLinkSessionsComponent_ng_container_0_Conditional_82_th_18_Template, 2, 1, "th", 62)(19, SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_19_Template, 2, 1, "td", 69);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(20, 70);
    \u0275\u0275template(21, SmartLinkSessionsComponent_ng_container_0_Conditional_82_th_21_Template, 2, 1, "th", 62)(22, SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_22_Template, 6, 3, "td", 71);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(23, 72);
    \u0275\u0275template(24, SmartLinkSessionsComponent_ng_container_0_Conditional_82_th_24_Template, 2, 1, "th", 73)(25, SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_25_Template, 2, 1, "td", 74);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(26, 75);
    \u0275\u0275template(27, SmartLinkSessionsComponent_ng_container_0_Conditional_82_th_27_Template, 1, 0, "th", 76)(28, SmartLinkSessionsComponent_ng_container_0_Conditional_82_td_28_Template, 19, 7, "td", 77);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(29, SmartLinkSessionsComponent_ng_container_0_Conditional_82_tr_29_Template, 1, 0, "tr", 78)(30, SmartLinkSessionsComponent_ng_container_0_Conditional_82_tr_30_Template, 1, 0, "tr", 79);
    \u0275\u0275elementEnd();
    \u0275\u0275template(31, SmartLinkSessionsComponent_ng_container_0_Conditional_82_Conditional_31_Template, 2, 1, "div", 80);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "div", 81)(33, "select", 82);
    \u0275\u0275listener("change", function SmartLinkSessionsComponent_ng_container_0_Conditional_82_Template_select_change_33_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onPageSizeChange(+$event.target.value));
    });
    \u0275\u0275repeaterCreate(34, SmartLinkSessionsComponent_ng_container_0_Conditional_82_For_35_Template, 2, 2, "option", 31, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "mat-paginator", 83);
    \u0275\u0275listener("page", function SmartLinkSessionsComponent_ng_container_0_Conditional_82_Template_mat_paginator_page_36_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onPage($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("dataSource", ctx_r1.dataSource)("matSortActive", ctx_r1.sortActive())("matSortDirection", ctx_r1.sortDirection());
    \u0275\u0275advance(28);
    \u0275\u0275property("matHeaderRowDef", ctx_r1.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r1.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.dataSource.length === 0 ? 31 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r1.pageSize);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.pageSizeOptions);
    \u0275\u0275advance(2);
    \u0275\u0275property("length", ctx_r1.total())("pageIndex", ctx_r1.pageIndex)("pageSize", ctx_r1.pageSize)("hidePageSize", true);
  }
}
function SmartLinkSessionsComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 3)(2, "header", 4)(3, "div", 5)(4, "div", 6)(5, "a", 7);
    \u0275\u0275text(6, "Verifik");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "mat-icon", 8);
    \u0275\u0275elementStart(8, "a", 9);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "mat-icon", 8);
    \u0275\u0275elementStart(11, "a", 10);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "mat-icon", 8);
    \u0275\u0275elementStart(14, "span", 11);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 12)(17, "div", 13)(18, "button", 14);
    \u0275\u0275listener("click", function SmartLinkSessionsComponent_ng_container_0_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goToProject());
    });
    \u0275\u0275elementStart(19, "mat-icon");
    \u0275\u0275text(20, "arrow_back");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 15)(22, "h1", 16);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "p", 17);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "div", 18)(27, "button", 19);
    \u0275\u0275listener("click", function SmartLinkSessionsComponent_ng_container_0_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goToList());
    });
    \u0275\u0275text(28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "button", 20);
    \u0275\u0275listener("click", function SmartLinkSessionsComponent_ng_container_0_Template_button_click_29_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goToProject());
    });
    \u0275\u0275elementStart(30, "mat-icon", 21);
    \u0275\u0275text(31, "add_link");
    \u0275\u0275elementEnd();
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(33, "main", 22)(34, "div", 23)(35, "div", 24)(36, "div", 25)(37, "mat-form-field", 26)(38, "mat-icon", 27);
    \u0275\u0275text(39, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "input", 28);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkSessionsComponent_ng_container_0_Template_input_ngModelChange_40_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.searchInput, $event) || (ctx_r1.searchInput = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function SmartLinkSessionsComponent_ng_container_0_Template_input_ngModelChange_40_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSearchInput());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "mat-form-field", 29)(42, "mat-label");
    \u0275\u0275text(43);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "mat-select", 30);
    \u0275\u0275listener("selectionChange", function SmartLinkSessionsComponent_ng_container_0_Template_mat_select_selectionChange_44_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onStateChange($event.value));
    });
    \u0275\u0275repeaterCreate(45, SmartLinkSessionsComponent_ng_container_0_For_46_Template, 2, 2, "mat-option", 31, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "mat-form-field", 32)(48, "mat-label");
    \u0275\u0275text(49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "mat-select", 30);
    \u0275\u0275listener("selectionChange", function SmartLinkSessionsComponent_ng_container_0_Template_mat_select_selectionChange_50_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onDocFilterChange($event.value));
    });
    \u0275\u0275elementStart(51, "mat-option", 33);
    \u0275\u0275text(52);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "mat-option", 34);
    \u0275\u0275text(54);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "mat-option", 35);
    \u0275\u0275text(56);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(57, "mat-form-field", 29)(58, "mat-label");
    \u0275\u0275text(59);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "mat-select", 30);
    \u0275\u0275listener("selectionChange", function SmartLinkSessionsComponent_ng_container_0_Template_mat_select_selectionChange_60_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onChannelChange($event.value));
    });
    \u0275\u0275repeaterCreate(61, SmartLinkSessionsComponent_ng_container_0_For_62_Template, 2, 2, "mat-option", 31, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(63, SmartLinkSessionsComponent_ng_container_0_Conditional_63_Template, 4, 2, "button", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "div", 37)(65, "div", 25)(66, "mat-button-toggle-group", 38);
    \u0275\u0275listener("change", function SmartLinkSessionsComponent_ng_container_0_Template_mat_button_toggle_group_change_66_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onDatePresetChange($event.value));
    });
    \u0275\u0275repeaterCreate(67, SmartLinkSessionsComponent_ng_container_0_For_68_Template, 2, 2, "mat-button-toggle", 31, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275template(69, SmartLinkSessionsComponent_ng_container_0_Conditional_69_Template, 9, 7, "mat-form-field", 39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "div", 40)(71, "button", 41);
    \u0275\u0275listener("click", function SmartLinkSessionsComponent_ng_container_0_Template_button_click_71_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.exportCsv());
    });
    \u0275\u0275template(72, SmartLinkSessionsComponent_ng_container_0_Conditional_72_Template, 1, 0, "mat-spinner", 42)(73, SmartLinkSessionsComponent_ng_container_0_Conditional_73_Template, 2, 0, "mat-icon", 21);
    \u0275\u0275text(74);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(75, "button", 43);
    \u0275\u0275listener("click", function SmartLinkSessionsComponent_ng_container_0_Template_button_click_75_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.fetchSessions());
    });
    \u0275\u0275elementStart(76, "mat-icon", 21);
    \u0275\u0275text(77, "refresh");
    \u0275\u0275elementEnd();
    \u0275\u0275text(78);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(79, SmartLinkSessionsComponent_ng_container_0_Conditional_79_Template, 12, 8, "div", 44)(80, SmartLinkSessionsComponent_ng_container_0_Conditional_80_Template, 2, 0, "div", 45)(81, SmartLinkSessionsComponent_ng_container_0_Conditional_81_Template, 2, 1, "div", 46)(82, SmartLinkSessionsComponent_ng_container_0_Conditional_82_Template, 37, 11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(29, _c0, ctx_r1.projectId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.projectName() || ctx_r1.projectId, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.sessions.title"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", t_r4("smartLinks.actions.back"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.sessions.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.sessions.subtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.actions.backToList"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.detail.mintBtn"), " ");
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.searchInput);
    \u0275\u0275property("placeholder", t_r4("smartLinks.sessions.searchPlaceholder"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartLinks.sessions.filterState"));
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r1.stateFilter());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.stateOptions);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartLinks.detail.colRequirement"));
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r1.docFilter());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartLinks.sessions.filterAll"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartLinks.detail.badgeFaceOnly"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartLinks.detail.badgeDocAndFace"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartLinks.detail.colChannel"));
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r1.channelFilter());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.channelOptions);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.activeFilterCount() > 0 ? 63 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx_r1.datePreset());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.datePresets);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.datePreset() === "custom" ? 69 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.exportingCsv() || ctx_r1.loading() || ctx_r1.total() === 0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.exportingCsv() ? 72 : 73);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.sessions.exportCsvBtn"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.actions.refresh"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.selection.hasValue() ? 79 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loading() ? 80 : ctx_r1.errorMessage() ? 81 : 82);
  }
}
var STATE_OPTIONS = [
  "all",
  "CREATED",
  "OPENED",
  "ROUTED",
  "IN_PROGRESS",
  "COMPLETED",
  "FAILED",
  "EXPIRED",
  "REVOKED"
];
var CHANNEL_OPTIONS = ["all", "portal", "api", "mcp", "x402", "csv_campaign", "public_slug"];
var DATE_PRESETS = ["all", "today", "thisWeek", "lastWeek", "thisMonth", "custom"];
var SmartLinkSessionsComponent = class _SmartLinkSessionsComponent {
  constructor() {
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._service = inject(SmartLinksService);
    this._dialog = inject(MatDialog);
    this._clipboard = inject(Clipboard);
    this._snack = inject(MatSnackBar);
    this._transloco = inject(TranslocoService);
    this._cdr = inject(ChangeDetectorRef);
    this._searchDebounce = null;
    this.stateOptions = STATE_OPTIONS;
    this.channelOptions = CHANNEL_OPTIONS;
    this.datePresets = DATE_PRESETS;
    this.pageSizeOptions = [10, 25, 50];
    this.displayedColumns = [
      "select",
      "shortCode",
      "identity",
      "requirement",
      "state",
      "channel",
      "uses",
      "createdAt",
      "actions"
    ];
    this.dataSource = [];
    this.selection = new SelectionModel(true, []);
    this.loading = signal(true);
    this.bulkBusy = signal(false);
    this.exportingCsv = signal(false);
    this.errorMessage = signal(null);
    this.projectId = "";
    this.projectName = signal(null);
    this.total = signal(0);
    this.pageSize = 25;
    this.pageIndex = 0;
    this.searchInput = "";
    this.stateFilter = signal("all");
    this.docFilter = signal("all");
    this.channelFilter = signal("all");
    this.datePreset = signal("all");
    this.rangeStart = new FormControl(null);
    this.rangeEnd = new FormControl(null);
    this.sortActive = signal("createdAt");
    this.sortDirection = signal("desc");
    this.activeFilterCount = computed(() => {
      let count = 0;
      if (this.searchInput.trim())
        count += 1;
      if (this.stateFilter() !== "all")
        count += 1;
      if (this.docFilter() !== "all")
        count += 1;
      if (this.channelFilter() !== "all")
        count += 1;
      if (this.datePreset() !== "all")
        count += 1;
      return count;
    });
  }
  ngOnInit() {
    this.projectId = this._route.snapshot.paramMap.get("projectId") ?? "";
    if (!this.projectId) {
      void this._router.navigate(["/smart-links/projects"]);
      return;
    }
    const initialState = this._route.snapshot.queryParamMap.get("state");
    if (initialState) {
      this.stateFilter.set(initialState);
    }
    const initialSearch = this._route.snapshot.queryParamMap.get("search");
    if (initialSearch) {
      this.searchInput = initialSearch;
    }
    this._service.getSmartLinkProject(this.projectId).subscribe({
      next: (proj) => {
        this.projectName.set(proj?.name ?? null);
        this._cdr.markForCheck();
      },
      error: () => {
        this.projectName.set(null);
        this._cdr.markForCheck();
      }
    });
    this.fetchSessions();
  }
  ngOnDestroy() {
    if (this._searchDebounce)
      clearTimeout(this._searchDebounce);
  }
  onSearchInput() {
    if (this._searchDebounce)
      clearTimeout(this._searchDebounce);
    this._searchDebounce = setTimeout(() => {
      this._searchDebounce = null;
      this.pageIndex = 0;
      this.fetchSessions();
    }, 350);
  }
  onStateChange(value) {
    this.stateFilter.set(value || "all");
    this.pageIndex = 0;
    this.fetchSessions();
  }
  onDocFilterChange(value) {
    this.docFilter.set(value || "all");
    this.pageIndex = 0;
    this.fetchSessions();
  }
  onChannelChange(value) {
    this.channelFilter.set(value || "all");
    this.pageIndex = 0;
    this.fetchSessions();
  }
  onDatePresetChange(value) {
    this.datePreset.set(value);
    if (value !== "custom") {
      this.rangeStart.setValue(null, { emitEvent: false });
      this.rangeEnd.setValue(null, { emitEvent: false });
    }
    this.pageIndex = 0;
    this.fetchSessions();
  }
  onCustomRangeChange() {
    if (!this.rangeStart.value && !this.rangeEnd.value)
      return;
    this.datePreset.set("custom");
    this.pageIndex = 0;
    this.fetchSessions();
  }
  onSortChange(sort) {
    const active = sort.active === "expiresAt" || sort.active === "state" ? sort.active : "createdAt";
    this.sortActive.set(active);
    this.sortDirection.set(sort.direction === "asc" ? "asc" : "desc");
    this.pageIndex = 0;
    this.fetchSessions();
  }
  onPage(ev) {
    this.pageIndex = ev.pageIndex;
    this.pageSize = ev.pageSize;
    this.fetchSessions();
  }
  onPageSizeChange(size) {
    if (!size || size === this.pageSize)
      return;
    this.pageSize = size;
    this.pageIndex = 0;
    this.fetchSessions();
  }
  clearFilters() {
    this.searchInput = "";
    this.stateFilter.set("all");
    this.docFilter.set("all");
    this.channelFilter.set("all");
    this.datePreset.set("all");
    this.rangeStart.setValue(null, { emitEvent: false });
    this.rangeEnd.setValue(null, { emitEvent: false });
    this.sortActive.set("createdAt");
    this.sortDirection.set("desc");
    this.pageIndex = 0;
    this.fetchSessions();
  }
  isAllSelected() {
    const numSelected = this.selection.selected.length;
    return numSelected > 0 && numSelected === this.dataSource.length;
  }
  toggleAllRows() {
    if (this.isAllSelected()) {
      this.selection.clear();
    } else {
      this.selection.select(...this.dataSource);
    }
  }
  deletableSelected() {
    return this.selection.selected.filter((s) => s.state !== "COMPLETED");
  }
  revokableSelected() {
    return this.selection.selected.filter((s) => s.state !== "COMPLETED" && s.state !== "REVOKED" && s.state !== "EXPIRED");
  }
  targetLabel(row) {
    return resolveSessionTargetLabel(row, this._transloco.translate("smartLinks.detail.openLinkLabel") || "Open link");
  }
  targetSubLabel(row) {
    return resolveSessionTargetSubLabel(row);
  }
  stateClass(state) {
    return sessionStatePillClass(state);
  }
  formatDate(value) {
    return formatSessionDate(value);
  }
  openRow(row) {
    void this._router.navigate(["/smart-links/projects", this.projectId, "sessions", row._id]);
  }
  copyShortCode(row, event) {
    event.stopPropagation();
    this._clipboard.copy(row.shortCode);
    this._snack.open(this._transloco.translate("smartLinks.actions.copied"), void 0, { duration: 1500 });
  }
  openEditDialog(row, event) {
    event?.stopPropagation();
    const ref = this._dialog.open(SmartLinkSessionEditDialogComponent, {
      width: "580px",
      maxWidth: "95vw",
      data: { session: row }
    });
    ref.afterClosed().subscribe((updated) => {
      if (updated) {
        this._snack.open(this._transloco.translate("smartLinks.dialogs.updatedToast"), void 0, { duration: 2200 });
        this.fetchSessions();
      }
    });
  }
  openResendDialog(row, event) {
    event?.stopPropagation();
    const ref = this._dialog.open(SmartLinkSessionResendDialogComponent, {
      width: "540px",
      maxWidth: "95vw",
      data: { session: row }
    });
    ref.afterClosed().subscribe((res) => {
      if (res) {
        this.fetchSessions();
      }
    });
  }
  revokeRow(row, event) {
    event?.stopPropagation();
    this._service.revokeSession(row._id).subscribe({
      next: () => {
        this._snack.open(this._transloco.translate("smartLinks.dialogs.revokedToast"), void 0, { duration: 2200 });
        this.fetchSessions();
      },
      error: (err) => {
        this._snack.open(err?.error?.message || "Unable to revoke link", void 0, { duration: 3e3 });
      }
    });
  }
  openDeleteDialog(row, event) {
    event?.stopPropagation();
    if (row.state === "COMPLETED")
      return;
    const ref = this._dialog.open(SmartLinkSessionDeleteDialogComponent, {
      width: "460px",
      maxWidth: "95vw",
      data: { mode: "single", session: row }
    });
    ref.afterClosed().subscribe((res) => {
      if (res?.deleted) {
        this._snack.open(this._transloco.translate("smartLinks.dialogs.deletedToast"), void 0, { duration: 2200 });
        this.fetchSessions();
      }
    });
  }
  openBulkDeleteDialog() {
    const deletable = this.deletableSelected();
    if (!deletable.length)
      return;
    const skippedCompletedCount = this.selection.selected.length - deletable.length;
    const ref = this._dialog.open(SmartLinkSessionDeleteDialogComponent, {
      width: "480px",
      maxWidth: "95vw",
      data: {
        mode: "bulk",
        projectId: this.projectId,
        sessionIds: deletable.map((s) => s._id),
        skippedCompletedCount
      }
    });
    ref.afterClosed().subscribe((res) => {
      if (res?.deleted) {
        this.selection.clear();
        this._snack.open(this._transloco.translate("smartLinks.dialogs.bulkDeletedToast", {
          count: res.deletedCount || deletable.length
        }), void 0, { duration: 2500 });
        this.fetchSessions();
      }
    });
  }
  bulkRevoke() {
    const revokable = this.revokableSelected();
    if (!revokable.length || this.bulkBusy())
      return;
    this.bulkBusy.set(true);
    this._service.bulkRevokeSessions(this.projectId, revokable.map((s) => s._id)).subscribe({
      next: (res) => {
        this.bulkBusy.set(false);
        this.selection.clear();
        this._snack.open(this._transloco.translate("smartLinks.dialogs.bulkRevokedToast", {
          count: res.revokedCount
        }), void 0, { duration: 2500 });
        this.fetchSessions();
      },
      error: () => {
        this.bulkBusy.set(false);
        this._cdr.markForCheck();
      }
    });
  }
  goToProject() {
    void this._router.navigate(["/smart-links/projects", this.projectId]);
  }
  goToList() {
    void this._router.navigate(["/smart-links/projects"]);
  }
  exportCsv() {
    if (this.exportingCsv() || this.loading())
      return;
    const openLabel = this._transloco.translate("smartLinks.detail.openLinkLabel") || "Open link";
    if (this.pageIndex === 0 && this.total() <= this.dataSource.length) {
      this._downloadSessionsCsv(this.dataSource, openLabel);
      return;
    }
    const filters = this._currentFilters();
    let page = 1;
    this.exportingCsv.set(true);
    this._cdr.markForCheck();
    this._service.listSessions(this.projectId, page, 100, filters).pipe(expand((res) => {
      const totalPages = res.pages || 1;
      if (page >= totalPages || page >= 20)
        return EMPTY;
      page += 1;
      return this._service.listSessions(this.projectId, page, 100, filters);
    }), reduce((acc, res) => [...acc, ...res.docs || []], [])).subscribe({
      next: (rows) => {
        this.exportingCsv.set(false);
        this._downloadSessionsCsv(rows, openLabel);
        this._cdr.markForCheck();
      },
      error: () => {
        this.exportingCsv.set(false);
        this._downloadSessionsCsv(this.dataSource, openLabel);
        this._cdr.markForCheck();
      }
    });
  }
  fetchSessions() {
    this.loading.set(true);
    this.errorMessage.set(null);
    this.selection.clear();
    const filters = this._currentFilters();
    this._service.listSessions(this.projectId, this.pageIndex + 1, this.pageSize, filters).subscribe({
      next: (res) => {
        this.dataSource = res.docs || [];
        this.total.set(res.total || 0);
        this.loading.set(false);
        this._cdr.markForCheck();
      },
      error: (err) => {
        this.errorMessage.set(err?.error?.message || "Unable to load SmartLink sessions");
        this.loading.set(false);
        this._cdr.markForCheck();
      }
    });
  }
  _currentFilters() {
    return __spreadValues({
      search: this.searchInput.trim() || void 0,
      state: this.stateFilter(),
      requireDocument: this.docFilter(),
      channel: this.channelFilter(),
      sort: this.sortDirection() === "asc" ? this.sortActive() : `-${this.sortActive()}`
    }, this._resolveDateRange());
  }
  _downloadSessionsCsv(rows, openLabel) {
    if (typeof document === "undefined")
      return;
    const csv = buildSessionsCsv(rows, openLabel);
    const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `smartlinks-${this.projectId}-${DateTime.local().toFormat("yyyyMMdd-HHmm")}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    this._snack.open(this._transloco.translate("smartLinks.sessions.exportedCsvToast", { count: rows.length }), void 0, { duration: 2200 });
  }
  _resolveDateRange() {
    const preset = this.datePreset();
    if (preset === "all")
      return {};
    const now = DateTime.local();
    let from = null;
    let to = null;
    switch (preset) {
      case "today":
        from = now.startOf("day");
        to = now.endOf("day");
        break;
      case "thisWeek":
        from = now.startOf("week");
        to = now.endOf("week");
        break;
      case "lastWeek": {
        const lastWeek = now.minus({ weeks: 1 });
        from = lastWeek.startOf("week");
        to = lastWeek.endOf("week");
        break;
      }
      case "thisMonth":
        from = now.startOf("month");
        to = now.endOf("month");
        break;
      case "custom": {
        if (this.rangeStart.value)
          from = this.rangeStart.value.startOf("day");
        if (this.rangeEnd.value)
          to = this.rangeEnd.value.endOf("day");
        break;
      }
    }
    const range = {};
    if (from?.isValid)
      range.createdFrom = from.toUTC().toISO() ?? void 0;
    if (to?.isValid)
      range.createdTo = to.toUTC().toISO() ?? void 0;
    return range;
  }
  static {
    this.\u0275fac = function SmartLinkSessionsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SmartLinkSessionsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SmartLinkSessionsComponent, selectors: [["smart-link-sessions"]], decls: 1, vars: 0, consts: [["picker", ""], ["rowMenu", "matMenu"], [4, "transloco"], [1, "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-stone-50", "dark:bg-gray-950"], [1, "border-b", "border-stone-200/90", "bg-white/90", "px-5", "py-6", "backdrop-blur-sm", "dark:border-gray-800", "dark:bg-gray-950/90", "md:px-8", "md:py-8"], [1, "mx-auto", "max-w-6xl"], [1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-stone-500", "dark:text-stone-400"], ["routerLink", "/chat", 1, "cursor-pointer", "text-stone-700", "underline-offset-4", "hover:underline", "dark:text-stone-300"], ["svgIcon", "heroicons_solid:chevron-right", 1, "icon-size-4", "mx-2", "text-stone-400"], ["routerLink", "/smart-links/projects", 1, "cursor-pointer", "text-stone-700", "underline-offset-4", "hover:underline", "dark:text-stone-300"], [1, "cursor-pointer", "text-stone-700", "underline-offset-4", "hover:underline", "dark:text-stone-300", 3, "routerLink"], [1, "cursor-default", "text-stone-600", "dark:text-stone-300"], [1, "mt-5", "flex", "flex-wrap", "items-start", "justify-between", "gap-4"], [1, "flex", "min-w-0", "items-start", "gap-3"], ["mat-icon-button", "", "type", "button", 1, "shrink-0", "!text-stone-600", "dark:!text-stone-300", 3, "click"], [1, "min-w-0"], [1, "text-2xl", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white", "md:text-3xl"], [1, "mt-1", "text-sm", "text-stone-600", "dark:text-stone-400"], [1, "flex", "flex-wrap", "gap-2"], ["mat-stroked-button", "", "type", "button", 1, "shrink-0", "rounded-xl", "whitespace-nowrap", 3, "click"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "shrink-0", "rounded-xl", "whitespace-nowrap", 3, "click"], [1, "!h-4", "!w-4", "mr-1"], [1, "flex", "flex-auto", "flex-col", "px-5", "py-8", "md:px-8", "md:py-10"], [1, "mx-auto", "w-full", "max-w-6xl"], [1, "flex", "flex-col", "gap-3"], [1, "flex", "flex-wrap", "items-end", "gap-3"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "w-full", "min-w-[14rem]", "max-w-md", "flex-1"], ["matPrefix", "", 1, "mr-2"], ["matInput", "", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "ngModelChange", "ngModel", "placeholder"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "w-full", "sm:w-44"], [3, "selectionChange", "value"], [3, "value"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "w-full", "sm:w-48"], ["value", "all"], ["value", "false"], ["value", "true"], ["mat-button", "", "type", "button", 1, "!text-stone-600", "dark:!text-stone-300", "whitespace-nowrap"], [1, "flex", "flex-wrap", "items-end", "justify-between", "gap-3"], [1, "!rounded-xl", "!border", "!border-stone-200/90", "dark:!border-gray-700", 3, "change", "value"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "w-full", "sm:w-72"], [1, "flex", "flex-wrap", "items-center", "gap-2"], ["mat-stroked-button", "", "type", "button", 1, "rounded-xl", "whitespace-nowrap", 3, "click", "disabled"], ["diameter", "16", 1, "mr-1.5", "inline-block"], ["mat-stroked-button", "", "type", "button", 1, "rounded-xl", "whitespace-nowrap", 3, "click"], [1, "mt-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "rounded-2xl", "border", "border-stone-300", "bg-white", "px-4", "py-3", "shadow-xs", "dark:border-gray-700", "dark:bg-gray-900"], [1, "flex", "justify-center", "py-16"], [1, "mt-4", "rounded-2xl", "border", "border-red-200/90", "bg-red-50/90", "p-4", "text-sm", "text-red-800", "dark:border-red-900/50", "dark:bg-red-950/40", "dark:text-red-300"], ["mat-button", "", "type", "button", 1, "!text-stone-600", "dark:!text-stone-300", "whitespace-nowrap", 3, "click"], [1, "mr-1"], [3, "rangePicker"], ["matStartDate", "", 3, "dateChange", "formControl", "placeholder"], ["matEndDate", "", 3, "dateChange", "formControl", "placeholder"], ["matIconSuffix", "", 3, "for"], [1, "text-sm", "font-medium", "text-stone-800", "dark:text-stone-100"], ["mat-flat-button", "", "color", "warn", "type", "button", 1, "rounded-xl", "whitespace-nowrap", 3, "click", "disabled", "matTooltip"], ["diameter", "40", "mode", "indeterminate"], [1, "mt-4", "overflow-auto", "rounded-2xl", "border", "border-stone-200/90", "dark:border-gray-700"], ["mat-table", "", "matSort", "", "matSortDisableClear", "", 1, "w-full", "bg-white", "dark:bg-gray-900/40", 3, "matSortChange", "dataSource", "matSortActive", "matSortDirection"], ["matColumnDef", "select"], ["mat-header-cell", "", "class", "w-12 pr-0", 4, "matHeaderCellDef"], ["mat-cell", "", "class", "w-12 pr-0", 3, "click", 4, "matCellDef"], ["matColumnDef", "shortCode"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "identity"], ["matColumnDef", "requirement"], ["matColumnDef", "state"], ["mat-header-cell", "", "mat-sort-header", "state", 4, "matHeaderCellDef"], ["matColumnDef", "channel"], ["mat-cell", "", "class", "text-xs text-stone-600 dark:text-stone-300", 4, "matCellDef"], ["matColumnDef", "uses"], ["mat-cell", "", "class", "tabular-nums text-xs text-stone-600 dark:text-stone-300", 4, "matCellDef"], ["matColumnDef", "createdAt"], ["mat-header-cell", "", "mat-sort-header", "createdAt", 4, "matHeaderCellDef"], ["mat-cell", "", "class", "whitespace-nowrap text-xs text-stone-600 dark:text-stone-300", 4, "matCellDef"], ["matColumnDef", "actions"], ["mat-header-cell", "", "class", "w-16 text-right", 4, "matHeaderCellDef"], ["mat-cell", "", "class", "w-16 text-right", 3, "click", 4, "matCellDef"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", "class", "cursor-pointer transition-colors hover:bg-stone-50 dark:hover:bg-gray-800/60", 3, "click", 4, "matRowDef", "matRowDefColumns"], [1, "py-12", "text-center", "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "mt-4", "flex", "flex-wrap", "items-center", "justify-end", "gap-3"], [1, "rounded-lg", "border", "border-stone-200", "bg-white", "px-2.5", "py-1.5", "text-sm", "text-stone-800", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200", 3, "change", "value"], [1, "rounded-xl", "border", "border-stone-200/90", "dark:border-gray-700", 3, "page", "length", "pageIndex", "pageSize", "hidePageSize"], ["mat-header-cell", "", 1, "w-12", "pr-0"], [3, "change", "checked", "indeterminate"], ["mat-cell", "", 1, "w-12", "pr-0", 3, "click"], [3, "change", "checked"], ["mat-header-cell", ""], ["mat-cell", ""], [1, "flex", "items-center", "gap-1.5"], [1, "font-mono", "text-xs", "font-semibold", "text-stone-900", "dark:text-white"], ["type", "button", 1, "rounded", "p-0.5", "text-stone-400", "hover:bg-stone-100", "hover:text-stone-700", "dark:hover:bg-gray-800", "dark:hover:text-stone-200", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "min-w-0", "py-1"], [1, "truncate", "text-sm", "font-medium", "text-stone-900", "dark:text-white"], [1, "truncate", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "inline-flex", "items-center", "rounded-full", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", 3, "ngClass"], ["mat-header-cell", "", "mat-sort-header", "state"], [1, "flex", "flex-wrap", "items-center", "gap-1.5"], [1, "inline-flex", "items-center", "rounded-full", "px-2.5", "py-0.5", "text-xs", "font-semibold", 3, "ngClass"], [1, "inline-flex", "items-center", "rounded-full", "bg-amber-50", "px-2", "py-0.5", "text-[11px]", "font-medium", "text-amber-800", "dark:bg-amber-950/40", "dark:text-amber-200"], ["mat-cell", "", 1, "text-xs", "text-stone-600", "dark:text-stone-300"], ["mat-cell", "", 1, "tabular-nums", "text-xs", "text-stone-600", "dark:text-stone-300"], [1, "inline-flex", "items-center", "rounded-full", "bg-indigo-50", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-indigo-700", "dark:bg-indigo-950/50", "dark:text-indigo-200"], [1, "inline-flex", "items-center", "rounded-full", "bg-stone-100", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-stone-700", "dark:bg-gray-800", "dark:text-stone-200"], ["mat-header-cell", "", "mat-sort-header", "createdAt"], ["mat-cell", "", 1, "whitespace-nowrap", "text-xs", "text-stone-600", "dark:text-stone-300"], ["mat-header-cell", "", 1, "w-16", "text-right"], ["mat-cell", "", 1, "w-16", "text-right", 3, "click"], ["mat-icon-button", "", "type", "button", 3, "matMenuTriggerFor"], ["mat-menu-item", "", "type", "button", 3, "click"], ["mat-menu-item", "", "type", "button"], ["mat-menu-item", "", "type", "button", 1, "!text-red-600", "dark:!text-red-400"], ["mat-menu-item", "", "type", "button", 1, "!text-red-600", "dark:!text-red-400", 3, "click"], [1, "!text-red-600", "dark:!text-red-400"], ["mat-header-row", ""], ["mat-row", "", 1, "cursor-pointer", "transition-colors", "hover:bg-stone-50", "dark:hover:bg-gray-800/60", 3, "click"]], template: function SmartLinkSessionsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, SmartLinkSessionsComponent_ng_container_0_Template, 83, 31, "ng-container", 2);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      FormsModule,
      NgSelectOption,
      \u0275NgSelectMultipleOption,
      DefaultValueAccessor,
      NgControlStatus,
      NgModel,
      ReactiveFormsModule,
      FormControlDirective,
      ClipboardModule,
      RouterModule,
      RouterLink,
      MatButtonModule,
      MatButton,
      MatIconButton,
      MatButtonToggleModule,
      MatButtonToggleGroup,
      MatButtonToggle,
      MatCheckboxModule,
      MatCheckbox,
      MatDatepickerModule,
      MatDatepickerToggle,
      MatDateRangeInput,
      MatStartDate,
      MatEndDate,
      MatDateRangePicker,
      MatDialogModule,
      MatFormFieldModule,
      MatFormField,
      MatLabel,
      MatPrefix,
      MatSuffix,
      MatIconModule,
      MatIcon,
      MatInputModule,
      MatInput,
      MatMenuModule,
      MatMenu,
      MatMenuItem,
      MatMenuTrigger,
      MatPaginatorModule,
      MatPaginator,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSelectModule,
      MatSelect,
      MatOption,
      MatSnackBarModule,
      MatSortModule,
      MatSort,
      MatSortHeader,
      MatTableModule,
      MatTable,
      MatHeaderCellDef,
      MatHeaderRowDef,
      MatColumnDef,
      MatCellDef,
      MatRowDef,
      MatHeaderCell,
      MatCell,
      MatHeaderRow,
      MatRow,
      MatTooltipModule,
      MatTooltip,
      TranslocoModule,
      TranslocoDirective
    ], styles: ["\n\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .overflow-auto[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]), .dark   [_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .overflow-auto[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]) {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   [_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback), .dark   [_nghost-%COMP%]   [_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #f87171;\n  background-color: rgba(127, 29, 29, 0.25);\n}\n.dark[_nghost-%COMP%]   .mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]), .dark   [_nghost-%COMP%]   .mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]) {\n  border-color: #f87171;\n}\n[_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #dc2626;\n  background-color: rgba(254, 242, 242, 0.7);\n}\n.mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]) {\n  border-color: #dc2626;\n}\n:is(button[mat-flat-button][_ngcontent-%COMP%], button[mat-stroked-button][_ngcontent-%COMP%], button[mat-button][_ngcontent-%COMP%], a[mat-flat-button][_ngcontent-%COMP%], a[mat-stroked-button][_ngcontent-%COMP%], a[mat-button][_ngcontent-%COMP%], .action-btn[_ngcontent-%COMP%], .gateway-tile[_ngcontent-%COMP%], .btn-live[_ngcontent-%COMP%], .btn-primary[_ngcontent-%COMP%], .btn-secondary[_ngcontent-%COMP%], .card-create-cta[_ngcontent-%COMP%]) {\n  white-space: nowrap;\n}\n@media (pointer: coarse), (max-width: 767px) {\n  :is(button[mat-flat-button][_ngcontent-%COMP%], button[mat-stroked-button][_ngcontent-%COMP%], button[mat-button][_ngcontent-%COMP%], a[mat-flat-button][_ngcontent-%COMP%], a[mat-stroked-button][_ngcontent-%COMP%], a[mat-button][_ngcontent-%COMP%], .action-btn[_ngcontent-%COMP%], .gateway-tile[_ngcontent-%COMP%], .btn-live[_ngcontent-%COMP%], .btn-primary[_ngcontent-%COMP%], .btn-secondary[_ngcontent-%COMP%], .record-stepper-btn[_ngcontent-%COMP%]) {\n    min-height: 48px;\n  }\n  button[mat-icon-button][_ngcontent-%COMP%] {\n    min-width: 48px;\n    min-height: 48px;\n  }\n}\n[_nghost-%COMP%] {\n  display: block;\n}\n.icon-size-4[_ngcontent-%COMP%] {\n  font-size: 1rem !important;\n  width: 1rem !important;\n  height: 1rem !important;\n}\n/*# sourceMappingURL=smart-link-sessions.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmartLinkSessionsComponent, [{
    type: Component,
    args: [{ selector: "smart-link-sessions", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      ClipboardModule,
      RouterModule,
      MatButtonModule,
      MatButtonToggleModule,
      MatCheckboxModule,
      MatDatepickerModule,
      MatDialogModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatMenuModule,
      MatPaginatorModule,
      MatProgressSpinnerModule,
      MatSelectModule,
      MatSnackBarModule,
      MatSortModule,
      MatTableModule,
      MatTooltipModule,
      TranslocoModule
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <div class="flex min-h-screen min-w-0 flex-auto flex-col bg-stone-50 dark:bg-gray-950">
        <!-- Sticky blurred header mirroring SmartEnroll ProjectRecordsComponent -->
        <header
            class="border-b border-stone-200/90 bg-white/90 px-5 py-6 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-950/90 md:px-8 md:py-8"
        >
            <div class="mx-auto max-w-6xl">
                <div class="flex flex-wrap items-center text-xs font-medium leading-none text-stone-500 dark:text-stone-400">
                    <a routerLink="/chat" class="cursor-pointer text-stone-700 underline-offset-4 hover:underline dark:text-stone-300">Verifik</a>
                    <mat-icon class="icon-size-4 mx-2 text-stone-400" svgIcon="heroicons_solid:chevron-right"></mat-icon>
                    <a routerLink="/smart-links/projects" class="cursor-pointer text-stone-700 underline-offset-4 hover:underline dark:text-stone-300">
                        {{ t('smartLinks.list.title') }}
                    </a>
                    <mat-icon class="icon-size-4 mx-2 text-stone-400" svgIcon="heroicons_solid:chevron-right"></mat-icon>
                    <a
                        [routerLink]="['/smart-links/projects', projectId]"
                        class="cursor-pointer text-stone-700 underline-offset-4 hover:underline dark:text-stone-300"
                    >
                        {{ projectName() || projectId }}
                    </a>
                    <mat-icon class="icon-size-4 mx-2 text-stone-400" svgIcon="heroicons_solid:chevron-right"></mat-icon>
                    <span class="cursor-default text-stone-600 dark:text-stone-300">
                        {{ t('smartLinks.sessions.title') }}
                    </span>
                </div>

                <div class="mt-5 flex flex-wrap items-start justify-between gap-4">
                    <div class="flex min-w-0 items-start gap-3">
                        <button
                            mat-icon-button
                            type="button"
                            (click)="goToProject()"
                            class="shrink-0 !text-stone-600 dark:!text-stone-300"
                            [attr.aria-label]="t('smartLinks.actions.back')"
                        >
                            <mat-icon>arrow_back</mat-icon>
                        </button>
                        <div class="min-w-0">
                            <h1 class="text-2xl font-semibold tracking-tight text-stone-900 dark:text-white md:text-3xl">
                                {{ t('smartLinks.sessions.title') }}
                            </h1>
                            <p class="mt-1 text-sm text-stone-600 dark:text-stone-400">
                                {{ t('smartLinks.sessions.subtitle') }}
                            </p>
                        </div>
                    </div>

                    <div class="flex flex-wrap gap-2">
                        <button mat-stroked-button type="button" class="shrink-0 rounded-xl whitespace-nowrap" (click)="goToList()">
                            {{ t('smartLinks.actions.backToList') }}
                        </button>
                        <button mat-flat-button color="primary" type="button" class="shrink-0 rounded-xl whitespace-nowrap" (click)="goToProject()">
                            <mat-icon class="!h-4 !w-4 mr-1">add_link</mat-icon>
                            {{ t('smartLinks.detail.mintBtn') }}
                        </button>
                    </div>
                </div>
            </div>
        </header>

        <main class="flex flex-auto flex-col px-5 py-8 md:px-8 md:py-10">
            <div class="mx-auto w-full max-w-6xl">
                <!-- Filter Controls -->
                <div class="flex flex-col gap-3">
                    <div class="flex flex-wrap items-end gap-3">
                        <mat-form-field appearance="outline" class="w-full min-w-[14rem] max-w-md flex-1" subscriptSizing="dynamic">
                            <mat-icon matPrefix class="mr-2">search</mat-icon>
                            <input
                                matInput
                                [(ngModel)]="searchInput"
                                (ngModelChange)="onSearchInput()"
                                [placeholder]="t('smartLinks.sessions.searchPlaceholder')"
                                autocorrect="off"
                                autocapitalize="none"
                                spellcheck="false"
                            />
                        </mat-form-field>

                        <mat-form-field appearance="outline" class="w-full sm:w-44" subscriptSizing="dynamic">
                            <mat-label>{{ t('smartLinks.sessions.filterState') }}</mat-label>
                            <mat-select [value]="stateFilter()" (selectionChange)="onStateChange($event.value)">
                                @for (opt of stateOptions; track opt) {
                                    <mat-option [value]="opt">
                                        {{ opt === 'all' ? t('smartLinks.sessions.filterAll') : opt }}
                                    </mat-option>
                                }
                            </mat-select>
                        </mat-form-field>

                        <mat-form-field appearance="outline" class="w-full sm:w-48" subscriptSizing="dynamic">
                            <mat-label>{{ t('smartLinks.detail.colRequirement') }}</mat-label>
                            <mat-select [value]="docFilter()" (selectionChange)="onDocFilterChange($event.value)">
                                <mat-option value="all">{{ t('smartLinks.sessions.filterAll') }}</mat-option>
                                <mat-option value="false">{{ t('smartLinks.detail.badgeFaceOnly') }}</mat-option>
                                <mat-option value="true">{{ t('smartLinks.detail.badgeDocAndFace') }}</mat-option>
                            </mat-select>
                        </mat-form-field>

                        <mat-form-field appearance="outline" class="w-full sm:w-44" subscriptSizing="dynamic">
                            <mat-label>{{ t('smartLinks.detail.colChannel') }}</mat-label>
                            <mat-select [value]="channelFilter()" (selectionChange)="onChannelChange($event.value)">
                                @for (ch of channelOptions; track ch) {
                                    <mat-option [value]="ch">
                                        {{ ch === 'all' ? t('smartLinks.sessions.filterAll') : ch }}
                                    </mat-option>
                                }
                            </mat-select>
                        </mat-form-field>

                        @if (activeFilterCount() > 0) {
                            <button
                                mat-button
                                type="button"
                                class="!text-stone-600 dark:!text-stone-300 whitespace-nowrap"
                                (click)="clearFilters()"
                            >
                                <mat-icon class="mr-1">close</mat-icon>
                                {{ t('smartLinks.sessions.clearFilters') }} ({{ activeFilterCount() }})
                            </button>
                        }
                    </div>

                    <div class="flex flex-wrap items-end justify-between gap-3">
                        <div class="flex flex-wrap items-end gap-3">
                            <mat-button-toggle-group
                                [value]="datePreset()"
                                (change)="onDatePresetChange($event.value)"
                                class="!rounded-xl !border !border-stone-200/90 dark:!border-gray-700"
                            >
                                @for (preset of datePresets; track preset) {
                                    <mat-button-toggle [value]="preset">
                                        {{ t('smartEnrollProjects.datePreset.' + preset) }}
                                    </mat-button-toggle>
                                }
                            </mat-button-toggle-group>

                            @if (datePreset() === 'custom') {
                                <mat-form-field appearance="outline" class="w-full sm:w-72" subscriptSizing="dynamic">
                                    <mat-label>{{ t('smartEnrollProjects.dateRange') }}</mat-label>
                                    <mat-date-range-input [rangePicker]="picker">
                                        <input
                                            matStartDate
                                            [formControl]="rangeStart"
                                            (dateChange)="onCustomRangeChange()"
                                            [placeholder]="t('smartEnrollProjects.dateStart')"
                                        />
                                        <input
                                            matEndDate
                                            [formControl]="rangeEnd"
                                            (dateChange)="onCustomRangeChange()"
                                            [placeholder]="t('smartEnrollProjects.dateEnd')"
                                        />
                                    </mat-date-range-input>
                                    <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>
                                    <mat-date-range-picker #picker></mat-date-range-picker>
                                </mat-form-field>
                            }
                        </div>

                        <div class="flex flex-wrap items-center gap-2">
                            <button
                                mat-stroked-button
                                type="button"
                                class="rounded-xl whitespace-nowrap"
                                [disabled]="exportingCsv() || loading() || total() === 0"
                                (click)="exportCsv()"
                            >
                                @if (exportingCsv()) {
                                    <mat-spinner diameter="16" class="mr-1.5 inline-block"></mat-spinner>
                                } @else {
                                    <mat-icon class="!h-4 !w-4 mr-1">download</mat-icon>
                                }
                                {{ t('smartLinks.sessions.exportCsvBtn') }}
                            </button>
                            <button mat-stroked-button type="button" class="rounded-xl whitespace-nowrap" (click)="fetchSessions()">
                                <mat-icon class="!h-4 !w-4 mr-1">refresh</mat-icon>
                                {{ t('smartLinks.actions.refresh') }}
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Bulk Action Bar -->
                @if (selection.hasValue()) {
                    <div class="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-300 bg-white px-4 py-3 shadow-xs dark:border-gray-700 dark:bg-gray-900">
                        <span class="text-sm font-medium text-stone-800 dark:text-stone-100">
                            {{ t('smartLinks.sessions.selectedCount', { count: selection.selected.length }) }}
                        </span>
                        <div class="flex flex-wrap items-center gap-2">
                            <button
                                mat-stroked-button
                                type="button"
                                class="rounded-xl whitespace-nowrap"
                                [disabled]="!revokableSelected().length || bulkBusy()"
                                (click)="bulkRevoke()"
                            >
                                <mat-icon class="!h-4 !w-4 mr-1">block</mat-icon>
                                {{ t('smartLinks.actions.revokeSelected') }}
                            </button>
                            <button
                                mat-flat-button
                                color="warn"
                                type="button"
                                class="rounded-xl whitespace-nowrap"
                                [disabled]="!deletableSelected().length || bulkBusy()"
                                [matTooltip]="!deletableSelected().length ? t('smartLinks.dialogs.completedCannotDelete') : ''"
                                (click)="openBulkDeleteDialog()"
                            >
                                <mat-icon class="!h-4 !w-4 mr-1">delete_outline</mat-icon>
                                {{ t('smartLinks.actions.deleteSelected') }}
                            </button>
                        </div>
                    </div>
                }

                @if (loading()) {
                    <div class="flex justify-center py-16">
                        <mat-progress-spinner diameter="40" mode="indeterminate"></mat-progress-spinner>
                    </div>
                } @else if (errorMessage()) {
                    <div class="mt-4 rounded-2xl border border-red-200/90 bg-red-50/90 p-4 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300">
                        {{ errorMessage() }}
                    </div>
                } @else {
                    <div class="mt-4 overflow-auto rounded-2xl border border-stone-200/90 dark:border-gray-700">
                        <table
                            mat-table
                            [dataSource]="dataSource"
                            matSort
                            [matSortActive]="sortActive()"
                            [matSortDirection]="sortDirection()"
                            matSortDisableClear
                            (matSortChange)="onSortChange($event)"
                            class="w-full bg-white dark:bg-gray-900/40"
                        >
                            <!-- Select Checkbox -->
                            <ng-container matColumnDef="select">
                                <th mat-header-cell *matHeaderCellDef class="w-12 pr-0">
                                    <mat-checkbox
                                        (change)="toggleAllRows()"
                                        [checked]="selection.hasValue() && isAllSelected()"
                                        [indeterminate]="selection.hasValue() && !isAllSelected()"
                                        [attr.aria-label]="t('smartLinks.sessions.selectAll')"
                                    ></mat-checkbox>
                                </th>
                                <td mat-cell *matCellDef="let row" class="w-12 pr-0" (click)="$event.stopPropagation()">
                                    <mat-checkbox
                                        (change)="selection.toggle(row)"
                                        [checked]="selection.isSelected(row)"
                                    ></mat-checkbox>
                                </td>
                            </ng-container>

                            <!-- Short Code -->
                            <ng-container matColumnDef="shortCode">
                                <th mat-header-cell *matHeaderCellDef>{{ t('smartLinks.detail.colCode') }}</th>
                                <td mat-cell *matCellDef="let row">
                                    <div class="flex items-center gap-1.5">
                                        <span class="font-mono text-xs font-semibold text-stone-900 dark:text-white">{{ row.shortCode }}</span>
                                        <button
                                            type="button"
                                            class="rounded p-0.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-gray-800 dark:hover:text-stone-200"
                                            (click)="copyShortCode(row, $event)"
                                            [attr.aria-label]="t('smartLinks.actions.copy')"
                                        >
                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">content_copy</mat-icon>
                                        </button>
                                    </div>
                                </td>
                            </ng-container>

                            <!-- User / Target Identity -->
                            <ng-container matColumnDef="identity">
                                <th mat-header-cell *matHeaderCellDef>{{ t('smartLinks.detail.colIdentity') }}</th>
                                <td mat-cell *matCellDef="let row">
                                    <div class="min-w-0 py-1">
                                        <div class="truncate text-sm font-medium text-stone-900 dark:text-white">
                                            {{ targetLabel(row) }}
                                        </div>
                                        @if (targetSubLabel(row); as sub) {
                                            <div class="truncate text-xs text-stone-500 dark:text-stone-400">{{ sub }}</div>
                                        }
                                    </div>
                                </td>
                            </ng-container>

                            <!-- Check Requirement -->
                            <ng-container matColumnDef="requirement">
                                <th mat-header-cell *matHeaderCellDef>{{ t('smartLinks.detail.colRequirement') }}</th>
                                <td mat-cell *matCellDef="let row">
                                    <span
                                        class="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                                        [ngClass]="row.requireDocument
                                            ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/50 dark:text-amber-200'
                                            : 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-200'"
                                    >
                                        {{ row.requireDocument ? t('smartLinks.detail.badgeDocAndFace') : t('smartLinks.detail.badgeFaceOnly') }}
                                    </span>
                                </td>
                            </ng-container>

                            <!-- State -->
                            <ng-container matColumnDef="state">
                                <th mat-header-cell *matHeaderCellDef mat-sort-header="state">{{ t('smartLinks.detail.colState') }}</th>
                                <td mat-cell *matCellDef="let row">
                                    <div class="flex flex-wrap items-center gap-1.5">
                                        <span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold" [ngClass]="stateClass(row.state)">
                                            {{ row.state }}
                                        </span>
                                        @if (row.state === 'IN_PROGRESS' && (row.pendingAppRegistration || row.pendingBusinessRegistration)) {
                                            <span class="inline-flex items-center rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                                                {{ t('smartLinks.sessions.awaitingReviewBadge') }}
                                            </span>
                                        }
                                    </div>
                                </td>
                            </ng-container>

                            <!-- Channel -->
                            <ng-container matColumnDef="channel">
                                <th mat-header-cell *matHeaderCellDef>{{ t('smartLinks.detail.colChannel') }}</th>
                                <td mat-cell *matCellDef="let row" class="text-xs text-stone-600 dark:text-stone-300">
                                    {{ row.createdByChannel || 'api' }}
                                </td>
                            </ng-container>

                            <!-- Uses -->
                            <ng-container matColumnDef="uses">
                                <th mat-header-cell *matHeaderCellDef>{{ t('smartLinks.sessions.colUses') }}</th>
                                <td mat-cell *matCellDef="let row" class="tabular-nums text-xs text-stone-600 dark:text-stone-300">
                                    <div class="flex flex-wrap items-center gap-1.5">
                                        <span>{{ row.useCount || 0 }} / {{ row.maxUses === 0 ? '\u221E' : (row.maxUses ?? 1) }}</span>
                                        @if (row.isMultiUseTemplate || (row.maxUses !== undefined && row.maxUses !== 1)) {
                                            <span class="inline-flex items-center rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-200">
                                                {{ t('smartLinks.sessions.multiUseBadge') }}
                                            </span>
                                        } @else if (row.parentSession) {
                                            <span class="inline-flex items-center rounded-full bg-stone-100 px-2 py-0.5 text-[10px] font-semibold text-stone-700 dark:bg-gray-800 dark:text-stone-200">
                                                {{ t('smartLinks.sessions.childUseBadge') }}
                                            </span>
                                        }
                                    </div>
                                </td>
                            </ng-container>

                            <!-- Created At -->
                            <ng-container matColumnDef="createdAt">
                                <th mat-header-cell *matHeaderCellDef mat-sort-header="createdAt">{{ t('smartLinks.sessions.colCreated') }}</th>
                                <td mat-cell *matCellDef="let row" class="whitespace-nowrap text-xs text-stone-600 dark:text-stone-300">
                                    {{ formatDate(row.createdAt) }}
                                </td>
                            </ng-container>

                            <!-- Actions Menu -->
                            <ng-container matColumnDef="actions">
                                <th mat-header-cell *matHeaderCellDef class="w-16 text-right"></th>
                                <td mat-cell *matCellDef="let row" class="w-16 text-right" (click)="$event.stopPropagation()">
                                    <button mat-icon-button type="button" [matMenuTriggerFor]="rowMenu" [attr.aria-label]="t('smartLinks.sessions.rowActions')">
                                        <mat-icon>more_vert</mat-icon>
                                    </button>
                                    <mat-menu #rowMenu="matMenu">
                                        <button mat-menu-item type="button" (click)="openRow(row)">
                                            <mat-icon>visibility</mat-icon>
                                            <span>{{ t('smartLinks.actions.viewDetails') }}</span>
                                        </button>
                                        <button mat-menu-item type="button" (click)="openEditDialog(row)">
                                            <mat-icon>edit</mat-icon>
                                            <span>{{ t('smartLinks.actions.editLink') }}</span>
                                        </button>
                                        @if (row.state !== 'COMPLETED' && row.state !== 'REVOKED') {
                                            <button mat-menu-item type="button" (click)="openResendDialog(row)">
                                                <mat-icon>send</mat-icon>
                                                <span>{{ t('smartLinks.actions.resendLink') }}</span>
                                            </button>
                                        }
                                        @if (row.state !== 'COMPLETED' && row.state !== 'REVOKED' && row.state !== 'EXPIRED') {
                                            <button mat-menu-item type="button" (click)="revokeRow(row)">
                                                <mat-icon>block</mat-icon>
                                                <span>{{ t('smartLinks.actions.revoke') }}</span>
                                            </button>
                                        }
                                        @if (row.state !== 'COMPLETED') {
                                            <button mat-menu-item type="button" class="!text-red-600 dark:!text-red-400" (click)="openDeleteDialog(row)">
                                                <mat-icon class="!text-red-600 dark:!text-red-400">delete_outline</mat-icon>
                                                <span>{{ t('smartLinks.actions.delete') }}</span>
                                            </button>
                                        }
                                    </mat-menu>
                                </td>
                            </ng-container>

                            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
                            <tr
                                mat-row
                                *matRowDef="let row; columns: displayedColumns"
                                class="cursor-pointer transition-colors hover:bg-stone-50 dark:hover:bg-gray-800/60"
                                (click)="openRow(row)"
                            ></tr>
                        </table>

                        @if (dataSource.length === 0) {
                            <div class="py-12 text-center text-sm text-stone-500 dark:text-stone-400">
                                {{ t('smartLinks.sessions.emptyFiltered') }}
                            </div>
                        }
                    </div>

                    <div class="mt-4 flex flex-wrap items-center justify-end gap-3">
                        <select
                            class="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-sm text-stone-800 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200"
                            [value]="pageSize"
                            (change)="onPageSizeChange(+$any($event.target).value)"
                        >
                            @for (size of pageSizeOptions; track size) {
                                <option [value]="size">{{ size }}</option>
                            }
                        </select>
                        <mat-paginator
                            class="rounded-xl border border-stone-200/90 dark:border-gray-700"
                            [length]="total()"
                            [pageIndex]="pageIndex"
                            [pageSize]="pageSize"
                            [hidePageSize]="true"
                            (page)="onPage($event)"
                        ></mat-paginator>
                    </div>
                }
            </div>
        </main>
    </div>
</ng-container>
`, styles: ["/* src/app/modules/smart-links/sessions/smart-link-sessions.component.scss */\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) :is(pre, .overflow-x-auto, .overflow-auto, mat-dialog-content, select, input, textarea) {\n  color-scheme: dark;\n}\n:host-context(.dark) :is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #f87171;\n  background-color: rgba(127, 29, 29, 0.25);\n}\n:host-context(.dark) .mat-mdc-form-field:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback)) :is(.mdc-notched-outline__leading, .mdc-notched-outline__notch, .mdc-notched-outline__trailing) {\n  border-color: #f87171;\n}\n:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #dc2626;\n  background-color: rgba(254, 242, 242, 0.7);\n}\n.mat-mdc-form-field:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback)) :is(.mdc-notched-outline__leading, .mdc-notched-outline__notch, .mdc-notched-outline__trailing) {\n  border-color: #dc2626;\n}\n:is(button[mat-flat-button], button[mat-stroked-button], button[mat-button], a[mat-flat-button], a[mat-stroked-button], a[mat-button], .action-btn, .gateway-tile, .btn-live, .btn-primary, .btn-secondary, .card-create-cta) {\n  white-space: nowrap;\n}\n@media (pointer: coarse), (max-width: 767px) {\n  :is(button[mat-flat-button], button[mat-stroked-button], button[mat-button], a[mat-flat-button], a[mat-stroked-button], a[mat-button], .action-btn, .gateway-tile, .btn-live, .btn-primary, .btn-secondary, .record-stepper-btn) {\n    min-height: 48px;\n  }\n  button[mat-icon-button] {\n    min-width: 48px;\n    min-height: 48px;\n  }\n}\n:host {\n  display: block;\n}\n.icon-size-4 {\n  font-size: 1rem !important;\n  width: 1rem !important;\n  height: 1rem !important;\n}\n/*# sourceMappingURL=smart-link-sessions.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SmartLinkSessionsComponent, { className: "SmartLinkSessionsComponent", filePath: "src/app/modules/smart-links/sessions/smart-link-sessions.component.ts", lineNumber: 102 });
})();
export {
  SmartLinkSessionsComponent
};
//# sourceMappingURL=chunk-UMNXR637.js.map
