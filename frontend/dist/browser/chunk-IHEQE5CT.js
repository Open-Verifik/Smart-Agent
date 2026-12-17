import {
  SmartAccessDeveloperKitComponent,
  buildEnrichedLoginRecord,
  resolveProjectDraftState,
  resolveRecordsViewState,
  resolveSmartAccessHostedUrl,
  resolveSmartAccessWebhookState,
  smartAccessRecordStatusClass
} from "./chunk-BP2V5OM6.js";
import "./chunk-3POM6SLU.js";
import {
  SmartAccessProjectsService,
  normalizeProjectFlows,
  smartAccessLoginFlow
} from "./chunk-R6ED63XQ.js";
import "./chunk-H3FBMRRA.js";
import {
  MatButtonToggle,
  MatButtonToggleGroup,
  MatButtonToggleModule
} from "./chunk-ZXDLB2BJ.js";
import {
  MatDateRangeInput,
  MatDateRangePicker,
  MatDatepickerModule,
  MatDatepickerToggle,
  MatEndDate,
  MatStartDate
} from "./chunk-JKOF7VOP.js";
import {
  MatPaginator,
  MatPaginatorModule
} from "./chunk-JETI2LRZ.js";
import {
  DateTime
} from "./chunk-MTXLDCTH.js";
import "./chunk-SQKV3DX4.js";
import "./chunk-4B7MR3VK.js";
import "./chunk-KEYNDOVH.js";
import "./chunk-YNPVAWOY.js";
import "./chunk-PZPRJNYO.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-PM3ZUNX6.js";
import "./chunk-H7FI7BE5.js";
import {
  MatOption,
  MatSelect,
  MatSelectModule
} from "./chunk-3HYL6F6E.js";
import "./chunk-NOINB7C5.js";
import {
  MatFormField,
  MatFormFieldModule,
  MatLabel,
  MatPrefix,
  MatSuffix
} from "./chunk-CF4IDGAL.js";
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
import "./chunk-PIXJR42P.js";
import "./chunk-67MX4CI5.js";
import "./chunk-M3252ONK.js";
import "./chunk-72TCHCHO.js";
import "./chunk-WFFCZIAA.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-DECLK5W6.js";
import "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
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
} from "./chunk-HJZ4SAGZ.js";
import {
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
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  DecimalPipe,
  NgClass,
  UpperCasePipe,
  catchError,
  computed,
  forkJoin,
  inject,
  map,
  of,
  setClassMetadata,
  signal,
  switchMap,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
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
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵqueryAdvance,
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
  ɵɵviewQuerySignal
} from "./chunk-H6CGBOPK.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-access/projects/project-records/access-project-records.component.ts
var _c0 = ["kitDialog"];
var _c1 = ["recordDialog"];
var _c2 = ["drawerKit"];
var _c3 = (a0) => ["/smart-access/projects", a0];
var _c4 = (a0, a1) => ["/smart-access/projects", a0, "records", a1];
var _forTrack0 = ($index, $item) => $item.row._id;
var _forTrack1 = ($index, $item) => $item.policy;
function AccessProjectRecordsComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 20);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.isDraft() ? "border-zinc-200 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300" : "border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/60 dark:text-emerald-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, ctx_r1.isDraft() ? "smartAccessProjects.list.draft" : "smartAccessProjects.list.active"), " ");
  }
}
function AccessProjectRecordsComponent_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 35);
    \u0275\u0275listener("click", function AccessProjectRecordsComponent_Conditional_43_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goToSetup(0));
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "smartAccessProjects.setup.continue_setup"));
  }
}
function AccessProjectRecordsComponent_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 35);
    \u0275\u0275listener("click", function AccessProjectRecordsComponent_Conditional_44_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openHostedSignIn());
    });
    \u0275\u0275elementStart(1, "mat-icon", 36);
    \u0275\u0275text(2, "open_in_new");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "smartAccessProjects.list.openLiveSignIn"));
  }
}
function AccessProjectRecordsComponent_Case_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275element(1, "mat-spinner", 37);
    \u0275\u0275elementEnd();
  }
}
function AccessProjectRecordsComponent_Case_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 29)(1, "div", 38)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 39);
    \u0275\u0275listener("click", function AccessProjectRecordsComponent_Case_48_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.fetchRecords());
    });
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 2, ctx_r1.errorKey()));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 4, "smartAccessProjects.retry"), " ");
  }
}
function AccessProjectRecordsComponent_Case_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-smart-access-developer-kit", 40);
    \u0275\u0275listener("openWebhookTab", function AccessProjectRecordsComponent_Case_49_Template_app_smart_access_developer_kit_openWebhookTab_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDeveloperKit("webhooks"));
    })("sendTestWebhook", function AccessProjectRecordsComponent_Case_49_Template_app_smart_access_developer_kit_sendTestWebhook_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.triggerTestWebhook());
    })("navigateSection", function AccessProjectRecordsComponent_Case_49_Template_app_smart_access_developer_kit_navigateSection_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.handleKitNavigate($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("project", ctx_r1.project())("projectId", ctx_r1.projectId)("flow", ctx_r1.flow())("webhookSigning", ctx_r1.webhookSigning())("oidcConfig", ctx_r1.oidcConfig())("testingWebhook", ctx_r1.testingWebhook())("webhookTestResult", ctx_r1.webhookTestResult());
  }
}
function AccessProjectRecordsComponent_Case_50_For_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 56);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r8 = ctx.$implicit;
    \u0275\u0275property("value", option_r8);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "smartAccessProjects.status." + option_r8), " ");
  }
}
function AccessProjectRecordsComponent_Case_50_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 61);
    \u0275\u0275listener("click", function AccessProjectRecordsComponent_Case_50_Conditional_40_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.clearFilters());
    });
    \u0275\u0275elementStart(1, "mat-icon", 62);
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "smartAccessProjects.clearFilters"), " ");
  }
}
function AccessProjectRecordsComponent_Case_50_For_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-button-toggle", 56);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const preset_r10 = ctx.$implicit;
    \u0275\u0275property("value", preset_r10);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "smartAccessProjects.datePreset." + preset_r10), " ");
  }
}
function AccessProjectRecordsComponent_Case_50_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-form-field", 59)(1, "mat-label");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-date-range-input", 63)(5, "input", 64);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275listener("dateChange", function AccessProjectRecordsComponent_Case_50_Conditional_45_Template_input_dateChange_5_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onCustomRangeChange());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "input", 65);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275listener("dateChange", function AccessProjectRecordsComponent_Case_50_Conditional_45_Template_input_dateChange_7_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onCustomRangeChange());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275element(9, "mat-datepicker-toggle", 66)(10, "mat-date-range-picker", null, 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const picker_r12 = \u0275\u0275reference(11);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 7, "smartAccessProjects.dateRange"));
    \u0275\u0275advance(2);
    \u0275\u0275property("rangePicker", picker_r12);
    \u0275\u0275advance();
    \u0275\u0275property("formControl", ctx_r1.rangeStart)("placeholder", \u0275\u0275pipeBind1(6, 9, "smartAccessProjects.dateStart"));
    \u0275\u0275advance(2);
    \u0275\u0275property("formControl", ctx_r1.rangeEnd)("placeholder", \u0275\u0275pipeBind1(8, 11, "smartAccessProjects.dateEnd"));
    \u0275\u0275advance(2);
    \u0275\u0275property("for", picker_r12);
  }
}
function AccessProjectRecordsComponent_Case_50_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 60)(1, "h2", 67);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 68);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 69);
    \u0275\u0275listener("click", function AccessProjectRecordsComponent_Case_50_Conditional_46_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.clearFilters());
    });
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, "smartAccessProjects.recordsFilteredEmptyTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 5, "smartAccessProjects.recordsFilteredEmptySubtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 7, "smartAccessProjects.clearFilters"), " ");
  }
}
function AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 85);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r16 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("title", item_r16.failureReason);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r16.failureReason, " ");
  }
}
function AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 88);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r16 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("title", item_r16.row.email);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r16.row.email, " ");
  }
}
function AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 89);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r16 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r16.row.phone, " ");
  }
}
function AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 92);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r16 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r16.authMethod, " ");
  }
}
function AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 93);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_For_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 94);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const claim_r17 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", claim_r17, " ");
  }
}
function AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 97);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r16 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("title", item_r16.geoLabel);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r16.geoLabel, " ");
  }
}
function AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 100);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r16 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" fp:", item_r16.fingerprintHash.slice(0, 10), " ");
  }
}
function AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 103);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r16 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", ctx_r1.formatBotScore(item_r16.botScore), ")");
  }
}
function AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 104);
    \u0275\u0275text(1, " Attack Mode ");
    \u0275\u0275elementEnd();
  }
}
function AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 82);
    \u0275\u0275listener("click", function AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_Template_tr_click_0_listener() {
      const item_r16 = \u0275\u0275restoreView(_r15).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openRecordInspector(item_r16));
    });
    \u0275\u0275elementStart(1, "td");
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementStart(3, "div", 83)(4, "span", 84);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_Conditional_6_Template, 2, 2, "span", 85);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "td", 86)(8, "div", 17)(9, "div", 87);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_Conditional_11_Template, 2, 2, "div", 88)(12, AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_Conditional_12_Template, 2, 1, "div", 89);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td", 90)(14, "div", 91);
    \u0275\u0275template(15, AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_Conditional_15_Template, 2, 1, "span", 92)(16, AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_Conditional_16_Template, 2, 0, "span", 93);
    \u0275\u0275repeaterCreate(17, AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_For_18_Template, 2, 1, "span", 94, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "td", 95)(20, "div", 17)(21, "div", 96);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_Conditional_23_Template, 2, 2, "div", 97);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "td", 98)(25, "div", 17)(26, "div", 99);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275template(28, AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_Conditional_28_Template, 2, 1, "div", 100);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "td", 101)(30, "div", 91)(31, "span", 102);
    \u0275\u0275text(32);
    \u0275\u0275pipe(33, "uppercase");
    \u0275\u0275template(34, AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_Conditional_34_Template, 2, 1, "span", 103);
    \u0275\u0275elementEnd();
    \u0275\u0275template(35, AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_Conditional_35_Template, 2, 0, "span", 104);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "td");
    \u0275\u0275pipe(37, "transloco");
    \u0275\u0275elementStart(38, "span", 105);
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "td", 106)(41, "button", 107);
    \u0275\u0275listener("click", function AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_Template_button_click_41_listener($event) {
      const item_r16 = \u0275\u0275restoreView(_r15).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      ctx_r1.openRecordInspector(item_r16);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(42, "mat-icon", 43);
    \u0275\u0275text(43, "visibility");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "span");
    \u0275\u0275text(45, "Inspect");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_17_0;
    const item_r16 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(2, 19, "smartAccessProjects.colStatus"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r1.statusClass(item_r16.row.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_17_0 = item_r16.row.status) !== null && tmp_17_0 !== void 0 ? tmp_17_0 : "\u2014", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r16.failureReason ? 6 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("title", item_r16.row.name || item_r16.row.email || "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r16.row.name || item_r16.row.email || item_r16.row.phone || "\u2014", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r16.row.email && item_r16.row.name ? 11 : item_r16.row.phone && (item_r16.row.name || item_r16.row.email) ? 12 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(item_r16.authMethod ? 15 : 16);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(item_r16.amr);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", item_r16.ipAddress || "\u2014", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r16.geoLabel ? 23 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("title", item_r16.userAgent || item_r16.deviceSummary);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r16.deviceSummary || (item_r16.userAgent ? "Browser" : "\u2014"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r16.fingerprintHash ? 28 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", item_r16.riskBadgeClass);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r16.riskDecision ? \u0275\u0275pipeBind1(33, 21, item_r16.riskDecision) : "Clear", " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(item_r16.botScore !== null ? 34 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r16.attackModeActive ? 35 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(37, 23, "smartAccessProjects.colCreated"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatDate(item_r16.row.createdAt), " ");
  }
}
function AccessProjectRecordsComponent_Case_50_Conditional_47_For_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 56);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const size_r18 = ctx.$implicit;
    \u0275\u0275property("value", size_r18);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(size_r18);
  }
}
function AccessProjectRecordsComponent_Case_50_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 70)(1, "h2", 71);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "table", 72)(5, "thead")(6, "tr")(7, "th", 73);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 73);
    \u0275\u0275text(11, "Identity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 73);
    \u0275\u0275text(13, "Method / AMR");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 73);
    \u0275\u0275text(15, "IP & Geo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 73);
    \u0275\u0275text(17, "Device");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th", 73);
    \u0275\u0275text(19, "Risk / Bot");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "th", 73)(21, "button", 74);
    \u0275\u0275listener("click", function AccessProjectRecordsComponent_Case_50_Conditional_47_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleCreatedSort());
    });
    \u0275\u0275elementStart(22, "span");
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "mat-icon", 75);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "th", 76);
    \u0275\u0275text(28, "Inspect");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "tbody");
    \u0275\u0275repeaterCreate(30, AccessProjectRecordsComponent_Case_50_Conditional_47_For_31_Template, 46, 25, "tr", 77, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(32, "div", 78)(33, "label", 79)(34, "select", 80);
    \u0275\u0275listener("change", function AccessProjectRecordsComponent_Case_50_Conditional_47_Template_select_change_34_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onPageSizeChange(+$event.target.value));
    });
    \u0275\u0275repeaterCreate(35, AccessProjectRecordsComponent_Case_50_Conditional_47_For_36_Template, 2, 2, "option", 56, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "mat-paginator", 81);
    \u0275\u0275listener("page", function AccessProjectRecordsComponent_Case_50_Conditional_47_Template_mat_paginator_page_37_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onPage($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 9, "smartAccessProjects.recordsTitle"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 11, "smartAccessProjects.colStatus"));
    \u0275\u0275advance(15);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(24, 13, "smartAccessProjects.colCreated"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.sortDirection() === "asc" ? "arrow_upward" : "arrow_downward", " ");
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r1.enrichedRecords());
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r1.pageSize);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.pageSizeOptions);
    \u0275\u0275advance(2);
    \u0275\u0275property("length", ctx_r1.total())("pageIndex", ctx_r1.pageIndex)("pageSize", ctx_r1.pageSize)("hidePageSize", true);
  }
}
function AccessProjectRecordsComponent_Case_50_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 41)(1, "div", 22)(2, "button", 42);
    \u0275\u0275listener("click", function AccessProjectRecordsComponent_Case_50_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.copyStripHostedUrl());
    });
    \u0275\u0275elementStart(3, "mat-icon", 43);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 44);
    \u0275\u0275listener("click", function AccessProjectRecordsComponent_Case_50_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDeveloperKit("api"));
    });
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 44);
    \u0275\u0275listener("click", function AccessProjectRecordsComponent_Case_50_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDeveloperKit("oidc"));
    });
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 45);
    \u0275\u0275listener("click", function AccessProjectRecordsComponent_Case_50_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDeveloperKit("webhooks"));
    });
    \u0275\u0275element(15, "span", 46);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 47);
    \u0275\u0275listener("click", function AccessProjectRecordsComponent_Case_50_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDeveloperKit("mcp"));
    });
    \u0275\u0275elementStart(19, "mat-icon", 43);
    \u0275\u0275text(20, "hub");
    \u0275\u0275elementEnd();
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "button", 48);
    \u0275\u0275listener("click", function AccessProjectRecordsComponent_Case_50_Template_button_click_23_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDeveloperKit("hosted"));
    });
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 49)(27, "div", 50)(28, "mat-form-field", 51)(29, "mat-icon", 52);
    \u0275\u0275text(30, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "input", 53);
    \u0275\u0275pipe(32, "transloco");
    \u0275\u0275listener("ngModelChange", function AccessProjectRecordsComponent_Case_50_Template_input_ngModelChange_31_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSearchInput($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "mat-form-field", 54)(34, "mat-label");
    \u0275\u0275text(35);
    \u0275\u0275pipe(36, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "mat-select", 55);
    \u0275\u0275listener("selectionChange", function AccessProjectRecordsComponent_Case_50_Template_mat_select_selectionChange_37_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onStatusChange($event.value));
    });
    \u0275\u0275repeaterCreate(38, AccessProjectRecordsComponent_Case_50_For_39_Template, 3, 4, "mat-option", 56, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(40, AccessProjectRecordsComponent_Case_50_Conditional_40_Template, 5, 3, "button", 57);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "div", 50)(42, "mat-button-toggle-group", 58);
    \u0275\u0275listener("change", function AccessProjectRecordsComponent_Case_50_Template_mat_button_toggle_group_change_42_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onDatePresetChange($event.value));
    });
    \u0275\u0275repeaterCreate(43, AccessProjectRecordsComponent_Case_50_For_44_Template, 3, 4, "mat-button-toggle", 56, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275template(45, AccessProjectRecordsComponent_Case_50_Conditional_45_Template, 12, 13, "mat-form-field", 59);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(46, AccessProjectRecordsComponent_Case_50_Conditional_46_Template, 10, 9, "div", 60)(47, AccessProjectRecordsComponent_Case_50_Conditional_47_Template, 38, 15);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.stripCopied() ? "check" : "content_copy");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 16, ctx_r1.stripCopied() ? "smartAccessProjects.developerKit.copied" : "smartAccessProjects.developerKit.stripSignIn"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 18, "smartAccessProjects.developerKit.tabs.api"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 20, "smartAccessProjects.developerKit.tabs.oidc"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r1.webhookSummary().active ? "bg-emerald-500" : "bg-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 22, ctx_r1.webhookSummary().active ? "smartAccessProjects.developerKit.stripWebhookActive" : "smartAccessProjects.developerKit.stripWebhookSetup"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(22, 24, "smartAccessProjects.developerKit.stripMcp"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(25, 26, "smartAccessProjects.developerKit.stripOpenKit"), " ");
    \u0275\u0275advance(7);
    \u0275\u0275property("ngModel", ctx_r1.searchInput())("placeholder", \u0275\u0275pipeBind1(32, 28, "smartAccessProjects.searchRecords"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(36, 30, "smartAccessProjects.filterStatus"));
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r1.statusFilter());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.statusOptions);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.activeFilterCount() > 0 ? 40 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r1.datePreset());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.datePresets);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.datePreset() === "custom" ? 45 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.viewState() === "filtered_empty" ? 46 : 47);
  }
}
function AccessProjectRecordsComponent_Conditional_57_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 92);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rec_r20 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", rec_r20.authMethod, " ");
  }
}
function AccessProjectRecordsComponent_Conditional_57_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 109);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "uppercase");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rec_r20 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, rec_r20.acr), " ");
  }
}
function AccessProjectRecordsComponent_Conditional_57_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 115)(1, "div", 149);
    \u0275\u0275text(2, "Failure / Rejection Reason");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 150);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const rec_r20 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(rec_r20.failureReason);
  }
}
function AccessProjectRecordsComponent_Conditional_57_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 121);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rec_r20 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(rec_r20.row.email);
  }
}
function AccessProjectRecordsComponent_Conditional_57_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 122);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rec_r20 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(rec_r20.row.phone);
  }
}
function AccessProjectRecordsComponent_Conditional_57_For_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 125);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const claim_r21 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", claim_r21, " ");
  }
}
function AccessProjectRecordsComponent_Conditional_57_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 126);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rec_r20 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Liveness: ", \u0275\u0275pipeBind2(2, 1, rec_r20.livenessScore * 100, "1.0-0"), "% ");
  }
}
function AccessProjectRecordsComponent_Conditional_57_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 151);
    \u0275\u0275listener("click", function AccessProjectRecordsComponent_Conditional_57_Conditional_39_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r22);
      const rec_r20 = \u0275\u0275nextContext();
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.copyInspectorValue("ip", rec_r20.ipAddress));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.inspectorCopiedKey() === "ip" ? "Copied" : "Copy IP", " ");
  }
}
function AccessProjectRecordsComponent_Conditional_57_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 137);
    \u0275\u0275text(1, " DUPLICATED DEVICE ");
    \u0275\u0275elementEnd();
  }
}
function AccessProjectRecordsComponent_Conditional_57_Conditional_62_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 151);
    \u0275\u0275listener("click", function AccessProjectRecordsComponent_Conditional_57_Conditional_62_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r23);
      const rec_r20 = \u0275\u0275nextContext();
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.copyInspectorValue("fp", rec_r20.fingerprintHash));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.inspectorCopiedKey() === "fp" ? "Copied" : "Copy Fingerprint", " ");
  }
}
function AccessProjectRecordsComponent_Conditional_57_Conditional_88_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 103);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rec_r20 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\xB7 Bot Score ", ctx_r1.formatBotScore(rec_r20.botScore), "");
  }
}
function AccessProjectRecordsComponent_Conditional_57_Conditional_89_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 143);
    \u0275\u0275text(1, " Attack Mode Active ");
    \u0275\u0275elementEnd();
  }
}
function AccessProjectRecordsComponent_Conditional_57_Conditional_90_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 152)(1, "span", 153);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 154);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 155);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const pol_r24 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(pol_r24.policy);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(pol_r24.reason);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", pol_r24.action, " ");
  }
}
function AccessProjectRecordsComponent_Conditional_57_Conditional_90_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 144);
    \u0275\u0275repeaterCreate(1, AccessProjectRecordsComponent_Conditional_57_Conditional_90_For_2_Template, 7, 3, "li", 152, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rec_r20 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(rec_r20.triggeredPolicies);
  }
}
function AccessProjectRecordsComponent_Conditional_57_Conditional_91_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 145);
    \u0275\u0275text(1, " No AuthProtection risk policies triggered for this login attempt. ");
    \u0275\u0275elementEnd();
  }
}
function AccessProjectRecordsComponent_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 34)(1, "header", 108)(2, "div", 17)(3, "div", 22)(4, "span", 84);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, AccessProjectRecordsComponent_Conditional_57_Conditional_6_Template, 2, 1, "span", 92)(7, AccessProjectRecordsComponent_Conditional_57_Conditional_7_Template, 3, 3, "span", 109);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "h2", 110);
    \u0275\u0275text(9, " Login Record Inspector ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 111);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "button", 112);
    \u0275\u0275listener("click", function AccessProjectRecordsComponent_Conditional_57_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeRecordInspector());
    });
    \u0275\u0275elementStart(13, "mat-icon", 113);
    \u0275\u0275text(14, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "div", 114);
    \u0275\u0275template(16, AccessProjectRecordsComponent_Conditional_57_Conditional_16_Template, 5, 1, "div", 115);
    \u0275\u0275elementStart(17, "div", 116)(18, "div", 117)(19, "span", 118);
    \u0275\u0275text(20, "Identity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 119)(22, "div", 120);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275template(24, AccessProjectRecordsComponent_Conditional_57_Conditional_24_Template, 2, 1, "div", 121)(25, AccessProjectRecordsComponent_Conditional_57_Conditional_25_Template, 2, 1, "div", 122);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 117)(27, "span", 118);
    \u0275\u0275text(28, "Auth Method & AMR");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div", 123)(30, "span", 124);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(32, AccessProjectRecordsComponent_Conditional_57_For_33_Template, 2, 1, "span", 125, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275template(34, AccessProjectRecordsComponent_Conditional_57_Conditional_34_Template, 3, 4, "span", 126);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(35, "div", 117)(36, "div", 127)(37, "span", 128);
    \u0275\u0275text(38, "IP & Geo Location");
    \u0275\u0275elementEnd();
    \u0275\u0275template(39, AccessProjectRecordsComponent_Conditional_57_Conditional_39_Template, 2, 1, "button", 129);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "div", 130)(41, "div")(42, "span", 131);
    \u0275\u0275text(43, "IP Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "code", 132);
    \u0275\u0275text(45);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div")(47, "span", 131);
    \u0275\u0275text(48, "Location");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "span", 133);
    \u0275\u0275text(50);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(51, "div")(52, "span", 131);
    \u0275\u0275text(53, "Coordinates");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "code", 134);
    \u0275\u0275text(55);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(56, "div", 117)(57, "div", 135)(58, "span", 128);
    \u0275\u0275text(59, "Device Fingerprint & User-Agent");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "div", 136);
    \u0275\u0275template(61, AccessProjectRecordsComponent_Conditional_57_Conditional_61_Template, 2, 0, "span", 137)(62, AccessProjectRecordsComponent_Conditional_57_Conditional_62_Template, 2, 1, "button", 129);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(63, "div", 138)(64, "div", 139)(65, "div")(66, "span", 131);
    \u0275\u0275text(67, "Device Summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "span", 140);
    \u0275\u0275text(69);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(70, "div")(71, "span", 131);
    \u0275\u0275text(72, "Fingerprint Hash");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "code", 141);
    \u0275\u0275text(74);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(75, "div")(76, "span", 131);
    \u0275\u0275text(77, "User-Agent");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "code", 142);
    \u0275\u0275text(79);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(80, "div", 117)(81, "div", 135)(82, "span", 128);
    \u0275\u0275text(83, "Bot & Risk Evaluation");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(84, "div", 22)(85, "span", 84);
    \u0275\u0275text(86);
    \u0275\u0275pipe(87, "uppercase");
    \u0275\u0275template(88, AccessProjectRecordsComponent_Conditional_57_Conditional_88_Template, 2, 1, "span", 103);
    \u0275\u0275elementEnd();
    \u0275\u0275template(89, AccessProjectRecordsComponent_Conditional_57_Conditional_89_Template, 2, 0, "span", 143);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(90, AccessProjectRecordsComponent_Conditional_57_Conditional_90_Template, 3, 0, "ul", 144)(91, AccessProjectRecordsComponent_Conditional_57_Conditional_91_Template, 2, 0, "p", 145);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(92, "footer", 146)(93, "a", 147);
    \u0275\u0275listener("click", function AccessProjectRecordsComponent_Conditional_57_Template_a_click_93_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeRecordInspector());
    });
    \u0275\u0275elementStart(94, "mat-icon", 75);
    \u0275\u0275text(95, "open_in_new");
    \u0275\u0275elementEnd();
    \u0275\u0275text(96, " Open Full Record Page ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(97, "button", 148);
    \u0275\u0275listener("click", function AccessProjectRecordsComponent_Conditional_57_Template_button_click_97_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeRecordInspector());
    });
    \u0275\u0275text(98, " Close ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_6_0;
    const rec_r20 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", ctx_r1.statusClass(rec_r20.row.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_6_0 = rec_r20.row.status) !== null && tmp_6_0 !== void 0 ? tmp_6_0 : "\u2014", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(rec_r20.authMethod ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(rec_r20.acr ? 7 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", rec_r20.row._id, " \xB7 ", ctx_r1.formatDate(rec_r20.row.createdAt), " ");
    \u0275\u0275advance(5);
    \u0275\u0275conditional(rec_r20.failureReason ? 16 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(rec_r20.row.name || "\u2014");
    \u0275\u0275advance();
    \u0275\u0275conditional(rec_r20.row.email ? 24 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(rec_r20.row.phone ? 25 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", rec_r20.authMethod || "\u2014", " ");
    \u0275\u0275advance();
    \u0275\u0275repeater(rec_r20.amr);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(rec_r20.livenessScore !== null ? 34 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(rec_r20.ipAddress ? 39 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(rec_r20.ipAddress || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(rec_r20.geoLabel || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(rec_r20.coordinatesLabel || "\u2014");
    \u0275\u0275advance(6);
    \u0275\u0275conditional((rec_r20.device == null ? null : rec_r20.device.duplicatedDevice) ? 61 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(rec_r20.fingerprintHash ? 62 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(rec_r20.deviceSummary || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(rec_r20.fingerprintHash || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", rec_r20.userAgent || "\u2014", " ");
    \u0275\u0275advance(6);
    \u0275\u0275property("ngClass", rec_r20.riskBadgeClass);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", rec_r20.riskDecision ? \u0275\u0275pipeBind1(87, 27, rec_r20.riskDecision) : "CLEAR", " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(rec_r20.botScore !== null ? 88 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(rec_r20.attackModeActive ? 89 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(rec_r20.triggeredPolicies.length > 0 ? 90 : 91);
    \u0275\u0275advance(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction2(29, _c4, ctx_r1.projectId, rec_r20.row._id));
  }
}
var STATUS_OPTIONS = [
  "all",
  "STARTED",
  "ONGOING",
  "COMPLETED",
  "FAILED",
  "EXPIRED"
];
var DATE_PRESETS = ["all", "today", "thisWeek", "lastWeek", "thisMonth", "custom"];
var AccessProjectRecordsComponent = class _AccessProjectRecordsComponent {
  constructor() {
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._projectsService = inject(SmartAccessProjectsService);
    this._snackBar = inject(MatSnackBar);
    this._transloco = inject(TranslocoService);
    this._searchDebounce = null;
    this._stripCopyTimer = null;
    this._inspectorCopyTimer = null;
    this.kitDialog = viewChild("kitDialog");
    this.recordDialog = viewChild("recordDialog");
    this.drawerKit = viewChild("drawerKit");
    this.statusOptions = STATUS_OPTIONS;
    this.datePresets = DATE_PRESETS;
    this.dataSource = signal([]);
    this.authSessions = signal([]);
    this.authRiskEvents = signal([]);
    this.authDevices = signal([]);
    this.enrichedRecords = computed(() => {
      const sessions = this.authSessions();
      const riskEvents = this.authRiskEvents();
      const devices = this.authDevices();
      return this.dataSource().map((row) => buildEnrichedLoginRecord(row, sessions, riskEvents, devices));
    });
    this.selectedRecord = signal(null);
    this.inspectorCopiedKey = signal(null);
    this.loading = signal(true);
    this.errorKey = signal(null);
    this.projectId = "";
    this.project = signal(null);
    this.projectName = computed(() => this.project()?.name ?? null);
    this.flow = computed(() => smartAccessLoginFlow(this.project()));
    this.isDraft = computed(() => resolveProjectDraftState(this.project(), this.flow()));
    this.hostedUrl = computed(() => resolveSmartAccessHostedUrl(environment.kycBaseUrl, this.projectId));
    this.webhookSigning = signal(null);
    this.oidcConfig = signal(null);
    this.webhookSummary = computed(() => resolveSmartAccessWebhookState(this.webhookSigning(), this.flow()));
    this.drawerTab = signal("hosted");
    this.testingWebhook = signal(false);
    this.rotatingSecret = signal(false);
    this.webhookTestResult = signal(null);
    this.stripCopied = signal(false);
    this.total = signal(0);
    this.pageSizeOptions = [10, 25, 50];
    this.pageSize = 10;
    this.pageIndex = 0;
    this.searchInput = signal("");
    this.statusFilter = signal("all");
    this.datePreset = signal("all");
    this.rangeStart = new FormControl(null);
    this.rangeEnd = new FormControl(null);
    this.sortDirection = signal("desc");
    this.activeFilterCount = computed(() => {
      let count = 0;
      if (this.searchInput().trim())
        count += 1;
      if (this.statusFilter() !== "all")
        count += 1;
      if (this.datePreset() !== "all")
        count += 1;
      return count;
    });
    this.viewState = computed(() => resolveRecordsViewState({
      loading: this.loading(),
      errorKey: this.errorKey(),
      total: this.total(),
      activeFilterCount: this.activeFilterCount(),
      rowCount: this.dataSource().length
    }));
  }
  ngOnInit() {
    this.projectId = this._route.snapshot.paramMap.get("projectId") ?? "";
    if (!this.projectId) {
      void this._router.navigate(["/smart-access/projects"]);
      return;
    }
    this._loadProjectContext();
    this.fetchRecords();
  }
  ngOnDestroy() {
    if (this._searchDebounce)
      clearTimeout(this._searchDebounce);
    if (this._stripCopyTimer)
      clearTimeout(this._stripCopyTimer);
    if (this._inspectorCopyTimer)
      clearTimeout(this._inspectorCopyTimer);
  }
  onSearchInput(value) {
    this.searchInput.set(value);
    if (this._searchDebounce)
      clearTimeout(this._searchDebounce);
    this._searchDebounce = setTimeout(() => {
      this._searchDebounce = null;
      this.pageIndex = 0;
      this.fetchRecords();
    }, 400);
  }
  onStatusChange(value) {
    this.statusFilter.set(value);
    this.pageIndex = 0;
    this.fetchRecords();
  }
  onDatePresetChange(value) {
    this.datePreset.set(value);
    if (value !== "custom") {
      this.rangeStart.setValue(null, { emitEvent: false });
      this.rangeEnd.setValue(null, { emitEvent: false });
    }
    this.pageIndex = 0;
    this.fetchRecords();
  }
  onCustomRangeChange() {
    if (!this.rangeStart.value && !this.rangeEnd.value)
      return;
    this.datePreset.set("custom");
    this.pageIndex = 0;
    this.fetchRecords();
  }
  toggleCreatedSort() {
    this.sortDirection.update((dir) => dir === "asc" ? "desc" : "asc");
    this.pageIndex = 0;
    this.fetchRecords();
  }
  onPage(ev) {
    this.pageIndex = ev.pageIndex;
    this.pageSize = ev.pageSize;
    this.fetchRecords();
  }
  onPageSizeChange(pageSize) {
    if (!pageSize || pageSize === this.pageSize)
      return;
    this.pageIndex = 0;
    this.pageSize = pageSize;
    this.fetchRecords();
  }
  clearFilters() {
    if (this._searchDebounce) {
      clearTimeout(this._searchDebounce);
      this._searchDebounce = null;
    }
    this.searchInput.set("");
    this.statusFilter.set("all");
    this.datePreset.set("all");
    this.rangeStart.setValue(null, { emitEvent: false });
    this.rangeEnd.setValue(null, { emitEvent: false });
    this.sortDirection.set("desc");
    this.pageIndex = 0;
    this.fetchRecords();
  }
  goToProject() {
    void this._router.navigate(["/smart-access/projects", this.projectId]);
  }
  goToUsers() {
    void this._router.navigate(["/smart-access/projects", this.projectId, "users"]);
  }
  goToSetup(step = 0) {
    void this._router.navigate(["/smart-access/projects", this.projectId, "setup", step]);
  }
  goToList() {
    void this._router.navigate(["/smart-access/projects"]);
  }
  openHostedSignIn() {
    window.open(this.hostedUrl(), "_blank", "noopener,noreferrer");
  }
  copyStripHostedUrl() {
    return __async(this, null, function* () {
      const url = this.hostedUrl();
      if (!url)
        return;
      if (this._stripCopyTimer)
        clearTimeout(this._stripCopyTimer);
      try {
        yield navigator.clipboard.writeText(url);
        this.stripCopied.set(true);
        this._stripCopyTimer = setTimeout(() => {
          this.stripCopied.set(false);
          this._stripCopyTimer = null;
        }, 1800);
      } catch {
        this.stripCopied.set(false);
      }
    });
  }
  openDeveloperKit(tab = "hosted") {
    this.drawerTab.set(tab);
    const dialog = this.kitDialog()?.nativeElement;
    if (dialog && !dialog.open) {
      dialog.returnValue = "";
      dialog.showModal();
    }
  }
  closeDeveloperKit() {
    const dialog = this.kitDialog()?.nativeElement;
    if (dialog) {
      dialog.returnValue = "";
      if (dialog.open)
        dialog.close();
    }
  }
  onKitDialogClose() {
    const dialog = this.kitDialog()?.nativeElement;
    if (dialog)
      dialog.returnValue = "";
  }
  onDrawerBackdropClick(event) {
    const dialog = this.kitDialog()?.nativeElement;
    if (dialog && event.target === dialog) {
      this.closeDeveloperKit();
    }
  }
  openRecordInspector(record) {
    this.selectedRecord.set(record);
    const dialog = this.recordDialog()?.nativeElement;
    if (dialog && !dialog.open) {
      dialog.returnValue = "";
      dialog.showModal();
    }
  }
  closeRecordInspector() {
    const dialog = this.recordDialog()?.nativeElement;
    if (dialog) {
      dialog.returnValue = "";
      if (dialog.open)
        dialog.close();
    }
    this.selectedRecord.set(null);
  }
  onInspectorDialogClose() {
    const dialog = this.recordDialog()?.nativeElement;
    if (dialog)
      dialog.returnValue = "";
    this.selectedRecord.set(null);
  }
  onInspectorBackdropClick(event) {
    const dialog = this.recordDialog()?.nativeElement;
    if (dialog && event.target === dialog) {
      this.closeRecordInspector();
    }
  }
  copyInspectorValue(key, value) {
    return __async(this, null, function* () {
      const clean = String(value || "").trim();
      if (!clean)
        return;
      if (this._inspectorCopyTimer)
        clearTimeout(this._inspectorCopyTimer);
      try {
        yield navigator.clipboard.writeText(clean);
        this.inspectorCopiedKey.set(key);
        this._inspectorCopyTimer = setTimeout(() => {
          this.inspectorCopiedKey.set(null);
          this._inspectorCopyTimer = null;
        }, 1800);
      } catch {
        this.inspectorCopiedKey.set(null);
      }
    });
  }
  formatBotScore(score) {
    if (score === null || !Number.isFinite(score))
      return "Clear";
    const pct = score <= 1 ? Math.round(score * 100) : Math.round(score);
    return `${pct}%`;
  }
  handleKitNavigate(target) {
    this.closeDeveloperKit();
    if (target === "apiKeys") {
      void this._router.navigate(["/settings/api-keys"]);
      return;
    }
    if (target === "setup") {
      this.goToSetup(0);
      return;
    }
    if (target === "users") {
      this.goToUsers();
      return;
    }
    void this._router.navigate(["/smart-access/projects", this.projectId], { fragment: target });
  }
  onWebhookUpdated(event) {
    this.webhookSigning.set(event.webhookSigning);
    this.webhookTestResult.set(null);
    const flowId = this.flow()?._id;
    if (flowId && event.webhookId) {
      this.project.update((cur) => {
        if (!cur)
          return cur;
        const flows = normalizeProjectFlows(cur.projectFlows).map((f) => f._id === flowId ? __spreadProps(__spreadValues({}, f), { webhook: event.webhookId, integrations: __spreadProps(__spreadValues({}, f.integrations), { webhook: event.webhookId }) }) : f);
        return __spreadProps(__spreadValues({}, cur), { projectFlows: flows });
      });
    }
    this._snackBar.open(this._transloco.translate("smartAccessProjects.developerKit.webhookConnect.connectedToast"), this._transloco.translate("smartAccessProjects.close"), { duration: 3500 });
  }
  rotateWebhookSecret() {
    const flowId = this.flow()?._id;
    if (!flowId || this.rotatingSecret())
      return;
    this.rotatingSecret.set(true);
    this._projectsService.rotateWebhookSigningSecret(flowId).subscribe({
      next: (res) => {
        const secret = res?.data?.signingSecret ?? null;
        this.drawerKit()?.setRotatedSecretFromHost(secret);
        this.webhookSigning.update((c) => c ? __spreadProps(__spreadValues({}, c), {
          hasSigningSecret: true,
          signingSecretPreview: res?.data?.signingSecretPreview || c.signingSecretPreview
        }) : c);
        this.rotatingSecret.set(false);
        this._snackBar.open(this._transloco.translate("smartAccessProjects.detail.webhookSigning.rotatedToast"), this._transloco.translate("smartAccessProjects.close"), { duration: 3500 });
      },
      error: () => {
        this.rotatingSecret.set(false);
        this._snackBar.open(this._transloco.translate("smartAccessProjects.setup.api_error"), this._transloco.translate("smartAccessProjects.close"), { duration: 3e3 });
      }
    });
  }
  triggerTestWebhook() {
    const flowId = this.flow()?._id;
    if (!flowId || this.testingWebhook())
      return;
    this.testingWebhook.set(true);
    this.webhookTestResult.set(null);
    this._projectsService.sendTestAuthWebhook(flowId).subscribe({
      next: (res) => {
        const result = res?.data ?? { delivered: false, skipped: false };
        this.webhookTestResult.set(result);
        this.testingWebhook.set(false);
        const msg = result.delivered ? this._transloco.translate("smartAccessProjects.detail.webhookSigning.testDeliveredToast") : result.error || this._transloco.translate("smartAccessProjects.detail.webhookSigning.testFailedToast");
        this._snackBar.open(msg, this._transloco.translate("smartAccessProjects.close"), { duration: 4e3 });
      },
      error: () => {
        this.webhookTestResult.set({ delivered: false, skipped: false });
        this.testingWebhook.set(false);
        this._snackBar.open(this._transloco.translate("smartAccessProjects.detail.webhookSigning.testFailedToast"), this._transloco.translate("smartAccessProjects.close"), { duration: 4e3 });
      }
    });
  }
  statusClass(status) {
    return smartAccessRecordStatusClass(status);
  }
  formatDate(date) {
    if (!date)
      return "\u2014";
    try {
      return DateTime.fromISO(date).toFormat("MMM dd, yyyy HH:mm");
    } catch {
      return date;
    }
  }
  _loadProjectContext() {
    this._projectsService.getProject(this.projectId).pipe(catchError(() => of(null)), switchMap((project) => {
      this.project.set(project);
      const loginFlow = smartAccessLoginFlow(project);
      if (!loginFlow?._id) {
        return of({ signing: null, oidc: null, sessions: [], riskEvents: [], devices: [] });
      }
      return forkJoin({
        signing: this._projectsService.getWebhookSigningConfig(loginFlow._id).pipe(map((res) => res?.data ?? null), catchError(() => of(null))),
        oidc: this._projectsService.getOidcClientConfig(loginFlow._id).pipe(map((res) => res?.data ?? null), catchError(() => of(null))),
        sessions: this._projectsService.listAuthSessions(this.projectId, 1, 100).pipe(map((res) => res?.data ?? []), catchError(() => of([]))),
        riskEvents: this._projectsService.listAuthRiskEvents(loginFlow._id, 1, 100).pipe(map((res) => res?.data ?? []), catchError(() => of([]))),
        devices: this._projectsService.listAuthDevices(loginFlow._id, 1, 50).pipe(map((res) => res?.data ?? []), catchError(() => of([])))
      });
    })).subscribe(({ signing, oidc, sessions, riskEvents, devices }) => {
      this.webhookSigning.set(signing);
      this.oidcConfig.set(oidc);
      this.authSessions.set(sessions);
      this.authRiskEvents.set(riskEvents);
      this.authDevices.set(devices);
    });
  }
  fetchRecords() {
    this.loading.set(true);
    this.errorKey.set(null);
    const filters = __spreadValues({
      search: this.searchInput().trim() || void 0,
      status: this.statusFilter(),
      sort: this.sortDirection() === "asc" ? "createdAt" : "-createdAt"
    }, this._resolveDateRange());
    this._projectsService.listAppLogins(this.projectId, this.pageIndex + 1, this.pageSize, filters).subscribe({
      next: (res) => {
        this.dataSource.set(res.data ?? []);
        this.total.set(res.total ?? 0);
        this.loading.set(false);
      },
      error: () => {
        this.errorKey.set("smartAccessProjects.recordsLoadError");
        this.loading.set(false);
      }
    });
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
        const start = this.rangeStart.value;
        const end = this.rangeEnd.value;
        if (start)
          from = start.startOf("day");
        if (end)
          to = end.endOf("day");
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
    this.\u0275fac = function AccessProjectRecordsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AccessProjectRecordsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccessProjectRecordsComponent, selectors: [["smart-access-project-records"]], viewQuery: function AccessProjectRecordsComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx.kitDialog, _c0, 5);
        \u0275\u0275viewQuerySignal(ctx.recordDialog, _c1, 5);
        \u0275\u0275viewQuerySignal(ctx.drawerKit, _c2, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance(3);
      }
    }, decls: 58, vars: 41, consts: [["kitDialog", ""], ["drawerKit", ""], ["recordDialog", ""], ["picker", ""], [1, "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "border-b", "border-zinc-200/80", "bg-white", "px-5", "py-5", "dark:border-zinc-800", "dark:bg-zinc-950", "md:px-8", "md:py-6"], [1, "mx-auto", "max-w-6xl"], [1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/chat", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], [1, "icon-size-4", "mx-1.5", "text-zinc-400", 3, "svgIcon"], ["routerLink", "/smart-access/projects", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], [1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white", 3, "routerLink"], [1, "cursor-default", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-4"], [1, "flex", "min-w-0", "items-center", "gap-3"], ["type", "button", 1, "inline-flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "text-zinc-600", "shadow-xs", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-300", "dark:hover:bg-zinc-800", "dark:hover:text-white", 3, "click"], [1, "!h-4.5", "!w-4.5", "!text-[18px]"], [1, "min-w-0"], [1, "flex", "flex-wrap", "items-center", "gap-2.5"], [1, "text-xl", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white", "md:text-2xl"], [1, "inline-flex", "items-center", "rounded-full", "border", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", 3, "ngClass"], [1, "mt-0.5", "text-xs", "text-zinc-500", "dark:text-zinc-400", "sm:text-sm"], [1, "flex", "flex-wrap", "items-center", "gap-2"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3.5", "py-2", "text-xs", "font-semibold", "text-zinc-700", "shadow-xs", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-3.5", "py-2", "text-xs", "font-semibold", "text-white", "shadow-xs", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white"], [1, "flex", "flex-auto", "flex-col", "px-5", "pt-8", "pb-24", "md:px-8", "md:pt-10", "md:pb-24"], [1, "mx-auto", "w-full", "max-w-6xl"], [1, "flex", "justify-center", "py-16"], [1, "rounded-2xl", "border", "border-red-200/90", "bg-red-50/90", "p-5", "text-sm", "text-red-800", "dark:border-red-900/50", "dark:bg-red-950/40", "dark:text-red-300"], ["variant", "inline", 3, "project", "projectId", "flow", "webhookSigning", "oidcConfig", "testingWebhook", "webhookTestResult"], ["closedby", "any", "aria-labelledby", "sa-kit-drawer-title", 1, "sa-kit-drawer", 3, "close", "click"], ["variant", "drawer", 1, "block", "h-full", 3, "sendTestWebhook", "rotateSecret", "webhookUpdated", "navigateSection", "closeDrawer", "requestedTab", "project", "projectId", "flow", "webhookSigning", "oidcConfig", "testingWebhook", "rotatingSecret", "webhookTestResult"], ["aria-labelledby", "sa-record-inspector-title", 1, "sa-record-inspector-dialog", 3, "close", "click"], [1, "flex", "max-h-[85dvh]", "flex-col", "bg-white", "text-stone-900", "dark:bg-gray-900", "dark:text-stone-100"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-3.5", "py-2", "text-xs", "font-semibold", "text-white", "shadow-xs", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"], ["diameter", "40"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3"], ["mat-stroked-button", "", "type", "button", 1, "!rounded-xl", 3, "click"], ["variant", "inline", 3, "openWebhookTab", "sendTestWebhook", "navigateSection", "project", "projectId", "flow", "webhookSigning", "oidcConfig", "testingWebhook", "webhookTestResult"], ["aria-label", "Developer integration quick bar", 1, "mb-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "px-4", "py-3", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], ["type", "button", 1, "inline-flex", "min-h-[34px]", "items-center", "gap-1.5", "rounded-full", "border", "border-zinc-200", "bg-zinc-50", "px-3", "py-1", "text-xs", "font-semibold", "text-zinc-800", "transition", "hover:bg-zinc-100", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-100", "dark:hover:bg-zinc-700", 3, "click"], ["aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "!text-sm"], ["type", "button", 1, "inline-flex", "min-h-[34px]", "items-center", "rounded-full", "border", "border-zinc-200", "px-3", "py-1", "text-xs", "font-semibold", "text-zinc-700", "transition", "hover:bg-zinc-100", "dark:border-zinc-700", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], ["type", "button", 1, "inline-flex", "min-h-[34px]", "items-center", "gap-1.5", "rounded-full", "border", "border-zinc-200", "px-3", "py-1", "text-xs", "font-semibold", "text-zinc-700", "transition", "hover:bg-zinc-100", "dark:border-zinc-700", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], [1, "h-2", "w-2", "rounded-full", 3, "ngClass"], ["type", "button", 1, "inline-flex", "min-h-[34px]", "items-center", "gap-1.5", "rounded-full", "border", "border-indigo-200/80", "bg-indigo-50", "px-3", "py-1", "text-xs", "font-semibold", "text-indigo-700", "transition", "hover:bg-indigo-100", "dark:border-indigo-800/70", "dark:bg-indigo-950/50", "dark:text-indigo-300", "dark:hover:bg-indigo-900/50", 3, "click"], ["mat-stroked-button", "", "type", "button", 1, "shrink-0", "!rounded-xl", 3, "click"], [1, "flex", "flex-col", "gap-3"], [1, "flex", "flex-wrap", "items-end", "gap-3"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "w-full", "max-w-md", "flex-1"], ["matPrefix", "", 1, "mr-2"], ["matInput", "", 3, "ngModelChange", "ngModel", "placeholder"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "w-full", "sm:w-56"], [3, "selectionChange", "value"], [3, "value"], ["mat-button", "", "type", "button", 1, "!text-stone-600", "dark:!text-stone-300"], [1, "sa-date-toggles", "!rounded-xl", "!border", "!border-stone-200/90", "dark:!border-gray-700", 3, "change", "value"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "w-full", "sm:w-72"], [1, "mt-6", "flex", "flex-col", "items-center", "justify-center", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "px-6", "py-12", "text-center", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], ["mat-button", "", "type", "button", 1, "!text-stone-600", "dark:!text-stone-300", 3, "click"], [1, "mr-1"], [3, "rangePicker"], ["matStartDate", "", 3, "dateChange", "formControl", "placeholder"], ["matEndDate", "", 3, "dateChange", "formControl", "placeholder"], ["matIconSuffix", "", 3, "for"], [1, "text-base", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-1", "max-w-md", "text-sm", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "mt-4", "inline-flex", "items-center", "rounded-xl", "bg-zinc-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click"], ["tabindex", "0", "role", "region", "aria-labelledby", "sa-records-table-heading", 1, "sa-records-table-card", "mt-4", "overflow-auto", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-xs", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:border-zinc-800", "dark:bg-zinc-900/90", "dark:focus-visible:ring-zinc-100"], ["id", "sa-records-table-heading", 1, "sr-only"], [1, "sa-records-table", "w-full", "border-collapse", "text-left", "text-sm"], ["scope", "col"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "font-semibold", "text-stone-700", "hover:text-stone-950", "dark:text-stone-200", "dark:hover:text-white", 3, "click"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-sm"], ["scope", "col", 1, "text-right"], [1, "cursor-pointer", "transition-colors", "hover:bg-stone-50/90", "dark:hover:bg-gray-800/60"], [1, "mt-4", "flex", "flex-wrap", "items-center", "justify-start", "gap-3"], [1, "flex", "items-center", "gap-2", "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "rounded-lg", "border", "border-stone-200", "bg-white", "px-2.5", "py-1.5", "text-sm", "text-stone-800", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200", 3, "change", "value"], [1, "rounded-xl", "border", "border-stone-200/90", "dark:border-gray-700", 3, "page", "length", "pageIndex", "pageSize", "hidePageSize"], [1, "cursor-pointer", "transition-colors", "hover:bg-stone-50/90", "dark:hover:bg-gray-800/60", 3, "click"], [1, "flex", "flex-col", "items-end", "gap-1", "sm:items-start"], [1, "inline-flex", "items-center", "rounded-full", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", 3, "ngClass"], [1, "max-w-[200px]", "truncate", "text-[11px]", "text-rose-700", "dark:text-rose-300", 3, "title"], ["data-label", "Identity"], [1, "sa-records-cell-truncate", "font-medium", "text-stone-900", "dark:text-white", 3, "title"], [1, "sa-records-cell-truncate", "text-xs", "text-stone-500", "dark:text-stone-400", 3, "title"], [1, "sa-tabular", "text-xs", "text-stone-500", "dark:text-stone-400"], ["data-label", "Method / AMR"], [1, "flex", "flex-wrap", "items-center", "justify-end", "gap-1", "sm:justify-start"], [1, "rounded-md", "border", "border-stone-200", "bg-stone-100", "px-2", "py-0.5", "font-mono", "text-[11px]", "font-semibold", "text-stone-800", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200"], [1, "text-xs", "text-stone-400"], [1, "rounded", "bg-indigo-50", "px-1.5", "py-0.5", "font-mono", "text-[10px]", "font-semibold", "text-indigo-700", "dark:bg-indigo-950/60", "dark:text-indigo-300"], ["data-label", "IP & Geo"], [1, "sa-tabular", "font-mono", "text-xs", "text-stone-800", "dark:text-stone-200"], [1, "sa-records-cell-truncate", "text-[11px]", "text-stone-500", "dark:text-stone-400", 3, "title"], ["data-label", "Device"], [1, "sa-records-cell-truncate", "text-xs", "text-stone-800", "dark:text-stone-200", 3, "title"], [1, "font-mono", "text-[10px]", "text-stone-500", "dark:text-stone-400"], ["data-label", "Risk / Bot"], [1, "inline-flex", "items-center", "rounded-full", "px-2", "py-0.5", "text-[11px]", "font-semibold", 3, "ngClass"], [1, "ml-1", "sa-tabular"], [1, "rounded-full", "bg-rose-100", "px-1.5", "py-0.5", "text-[10px]", "font-semibold", "text-rose-800", "dark:bg-rose-950/60", "dark:text-rose-300"], [1, "sa-tabular", "whitespace-nowrap", "text-xs", "text-stone-700", "dark:text-stone-300"], ["data-label", "Inspect", 1, "text-right"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "border", "border-stone-300", "bg-white", "px-2.5", "py-1", "text-xs", "font-medium", "text-stone-700", "transition", "hover:bg-stone-100", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200", "dark:hover:bg-gray-700", 3, "click"], [1, "flex", "items-start", "justify-between", "gap-4", "border-b", "border-stone-200", "px-6", "py-4", "dark:border-gray-800"], [1, "rounded-full", "bg-sky-100", "px-2", "py-0.5", "font-mono", "text-[11px]", "font-semibold", "text-sky-800", "dark:bg-sky-950/60", "dark:text-sky-300"], ["id", "sa-record-inspector-title", 1, "mt-2", "truncate", "text-lg", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mt-0.5", "break-all", "font-mono", "text-xs", "text-stone-500", "dark:text-stone-400"], ["type", "button", "autofocus", "", "aria-label", "Close login record inspector", 1, "inline-flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-stone-200", "bg-white", "text-stone-700", "transition", "hover:bg-stone-100", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200", "dark:hover:bg-gray-700", 3, "click"], ["aria-hidden", "true", 1, "!h-5", "!w-5"], [1, "flex-1", "space-y-5", "overflow-y-auto", "px-6", "py-5"], [1, "rounded-xl", "border", "border-rose-200", "bg-rose-50", "px-4", "py-3", "text-xs", "text-rose-900", "dark:border-rose-800/70", "dark:bg-rose-950/40", "dark:text-rose-200"], [1, "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2"], [1, "rounded-xl", "border", "border-stone-200", "bg-stone-50/70", "p-3.5", "dark:border-gray-800", "dark:bg-gray-950/50"], [1, "block", "text-[11px]", "font-semibold", "uppercase", "tracking-wide", "text-stone-500", "dark:text-stone-400"], [1, "mt-1", "space-y-1", "text-xs"], [1, "font-medium", "text-stone-900", "dark:text-white"], [1, "break-all", "text-stone-700", "dark:text-stone-300"], [1, "sa-tabular", "text-stone-700", "dark:text-stone-300"], [1, "mt-1.5", "flex", "flex-wrap", "items-center", "gap-1.5"], [1, "rounded-md", "border", "border-stone-200", "bg-white", "px-2", "py-0.5", "font-mono", "text-xs", "font-semibold", "text-stone-800", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200"], [1, "rounded", "bg-indigo-50", "px-2", "py-0.5", "font-mono", "text-xs", "font-semibold", "text-indigo-700", "dark:bg-indigo-950/60", "dark:text-indigo-300"], [1, "rounded", "bg-emerald-50", "px-2", "py-0.5", "font-mono", "text-xs", "font-semibold", "text-emerald-700", "dark:bg-emerald-950/60", "dark:text-emerald-300"], [1, "flex", "items-center", "justify-between", "gap-2"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wide", "text-stone-500", "dark:text-stone-400"], ["type", "button", 1, "rounded-md", "border", "border-stone-300", "bg-white", "px-2", "py-0.5", "text-[11px]", "font-medium", "text-stone-700", "hover:bg-stone-100", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200", "dark:hover:bg-gray-700"], [1, "mt-2", "grid", "grid-cols-1", "gap-2", "text-xs", "sm:grid-cols-3"], [1, "block", "text-[10px]", "uppercase", "text-stone-500", "dark:text-stone-400"], [1, "sa-tabular", "font-mono", "font-semibold", "text-stone-900", "dark:text-stone-100"], [1, "text-stone-800", "dark:text-stone-200"], [1, "sa-tabular", "font-mono", "text-stone-700", "dark:text-stone-300"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], [1, "flex", "items-center", "gap-2"], [1, "rounded-full", "border", "border-indigo-200/80", "bg-indigo-50", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-indigo-700", "dark:border-indigo-900/60", "dark:bg-indigo-950/60", "dark:text-indigo-300"], [1, "mt-2", "space-y-2", "text-xs"], [1, "grid", "grid-cols-1", "gap-2", "sm:grid-cols-2"], [1, "font-medium", "text-stone-900", "dark:text-stone-100"], [1, "block", "break-all", "font-mono", "text-[11px]", "text-stone-800", "dark:text-stone-200"], [1, "mt-0.5", "block", "break-all", "rounded-lg", "border", "border-stone-200", "bg-white", "px-2.5", "py-1.5", "font-mono", "text-[11px]", "text-stone-700", "dark:border-gray-800", "dark:bg-gray-900", "dark:text-stone-300"], [1, "rounded-full", "bg-rose-100", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-rose-800", "dark:bg-rose-950/60", "dark:text-rose-300"], [1, "mt-2.5", "space-y-1.5", "text-xs"], [1, "mt-2", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "border-t", "border-stone-200", "px-6", "py-4", "dark:border-gray-800"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "border", "border-stone-300", "bg-white", "px-4", "py-2", "text-xs", "font-semibold", "text-stone-800", "transition", "hover:bg-stone-100", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200", "dark:hover:bg-gray-700", 3, "click", "routerLink"], ["type", "button", 1, "rounded-xl", "bg-zinc-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click"], [1, "font-semibold", "uppercase", "tracking-wide", "text-[11px]"], [1, "mt-1", "text-sm", "font-medium"], ["type", "button", 1, "rounded-md", "border", "border-stone-300", "bg-white", "px-2", "py-0.5", "text-[11px]", "font-medium", "text-stone-700", "hover:bg-stone-100", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200", "dark:hover:bg-gray-700", 3, "click"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "rounded-lg", "border", "border-stone-200", "bg-white", "px-3", "py-2", "dark:border-gray-800", "dark:bg-gray-900"], [1, "font-mono", "font-semibold", "text-stone-900", "dark:text-stone-100"], [1, "text-stone-600", "dark:text-stone-300"], [1, "rounded", "bg-stone-100", "px-1.5", "py-0.5", "font-mono", "text-[10px]", "uppercase", "text-stone-700", "dark:bg-gray-800", "dark:text-stone-300"]], template: function AccessProjectRecordsComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 4)(1, "header", 5)(2, "div", 6)(3, "div", 7)(4, "a", 8);
        \u0275\u0275text(5, "Verifik");
        \u0275\u0275elementEnd();
        \u0275\u0275element(6, "mat-icon", 9);
        \u0275\u0275elementStart(7, "a", 10);
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275element(10, "mat-icon", 9);
        \u0275\u0275elementStart(11, "a", 11);
        \u0275\u0275text(12);
        \u0275\u0275elementEnd();
        \u0275\u0275element(13, "mat-icon", 9);
        \u0275\u0275elementStart(14, "span", 12);
        \u0275\u0275text(15);
        \u0275\u0275pipe(16, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(17, "div", 13)(18, "div", 14)(19, "button", 15);
        \u0275\u0275pipe(20, "transloco");
        \u0275\u0275listener("click", function AccessProjectRecordsComponent_Template_button_click_19_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.goToProject());
        });
        \u0275\u0275elementStart(21, "mat-icon", 16);
        \u0275\u0275text(22, "arrow_back");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(23, "div", 17)(24, "div", 18)(25, "h1", 19);
        \u0275\u0275text(26);
        \u0275\u0275pipe(27, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275template(28, AccessProjectRecordsComponent_Conditional_28_Template, 3, 4, "span", 20);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "p", 21);
        \u0275\u0275text(30);
        \u0275\u0275pipe(31, "transloco");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(32, "div", 22)(33, "button", 23);
        \u0275\u0275listener("click", function AccessProjectRecordsComponent_Template_button_click_33_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.goToUsers());
        });
        \u0275\u0275elementStart(34, "mat-icon", 24);
        \u0275\u0275text(35, "group");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(36, "span");
        \u0275\u0275text(37);
        \u0275\u0275pipe(38, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(39, "button", 23);
        \u0275\u0275listener("click", function AccessProjectRecordsComponent_Template_button_click_39_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.goToProject());
        });
        \u0275\u0275elementStart(40, "span");
        \u0275\u0275text(41);
        \u0275\u0275pipe(42, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(43, AccessProjectRecordsComponent_Conditional_43_Template, 4, 3, "button", 25)(44, AccessProjectRecordsComponent_Conditional_44_Template, 6, 3, "button", 25);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(45, "main", 26)(46, "div", 27);
        \u0275\u0275template(47, AccessProjectRecordsComponent_Case_47_Template, 2, 0, "div", 28)(48, AccessProjectRecordsComponent_Case_48_Template, 8, 6, "div", 29)(49, AccessProjectRecordsComponent_Case_49_Template, 1, 7, "app-smart-access-developer-kit", 30)(50, AccessProjectRecordsComponent_Case_50_Template, 48, 32);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(51, "dialog", 31, 0);
        \u0275\u0275listener("close", function AccessProjectRecordsComponent_Template_dialog_close_51_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onKitDialogClose());
        })("click", function AccessProjectRecordsComponent_Template_dialog_click_51_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onDrawerBackdropClick($event));
        });
        \u0275\u0275elementStart(53, "app-smart-access-developer-kit", 32, 1);
        \u0275\u0275listener("sendTestWebhook", function AccessProjectRecordsComponent_Template_app_smart_access_developer_kit_sendTestWebhook_53_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.triggerTestWebhook());
        })("rotateSecret", function AccessProjectRecordsComponent_Template_app_smart_access_developer_kit_rotateSecret_53_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.rotateWebhookSecret());
        })("webhookUpdated", function AccessProjectRecordsComponent_Template_app_smart_access_developer_kit_webhookUpdated_53_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onWebhookUpdated($event));
        })("navigateSection", function AccessProjectRecordsComponent_Template_app_smart_access_developer_kit_navigateSection_53_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.handleKitNavigate($event));
        })("closeDrawer", function AccessProjectRecordsComponent_Template_app_smart_access_developer_kit_closeDrawer_53_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.closeDeveloperKit());
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(55, "dialog", 33, 2);
        \u0275\u0275listener("close", function AccessProjectRecordsComponent_Template_dialog_close_55_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onInspectorDialogClose());
        })("click", function AccessProjectRecordsComponent_Template_dialog_click_55_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onInspectorBackdropClick($event));
        });
        \u0275\u0275template(57, AccessProjectRecordsComponent_Conditional_57_Template, 99, 32, "div", 34);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        let tmp_17_0;
        let tmp_27_0;
        \u0275\u0275advance(6);
        \u0275\u0275property("svgIcon", "heroicons_solid:chevron-right");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 25, "smartAccessProjects.title"));
        \u0275\u0275advance(2);
        \u0275\u0275property("svgIcon", "heroicons_solid:chevron-right");
        \u0275\u0275advance();
        \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(39, _c3, ctx.projectId));
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx.projectName() || ctx.projectId);
        \u0275\u0275advance();
        \u0275\u0275property("svgIcon", "heroicons_solid:chevron-right");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 27, "smartAccessProjects.recordsTitle"));
        \u0275\u0275advance(4);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(20, 29, "smartAccessProjects.backToProject"));
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(27, 31, "smartAccessProjects.recordsTitle"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.project() ? 28 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(31, 33, "smartAccessProjects.recordsSubtitle"), " ");
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(38, 35, "smartAccessProjects.developerKit.openUsers"));
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(42, 37, "smartAccessProjects.backToProject"));
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.isDraft() ? 43 : 44);
        \u0275\u0275advance(4);
        \u0275\u0275conditional((tmp_17_0 = ctx.viewState()) === "loading" ? 47 : tmp_17_0 === "error" ? 48 : tmp_17_0 === "true_empty" ? 49 : 50);
        \u0275\u0275advance(6);
        \u0275\u0275property("requestedTab", ctx.drawerTab())("project", ctx.project())("projectId", ctx.projectId)("flow", ctx.flow())("webhookSigning", ctx.webhookSigning())("oidcConfig", ctx.oidcConfig())("testingWebhook", ctx.testingWebhook())("rotatingSecret", ctx.rotatingSecret())("webhookTestResult", ctx.webhookTestResult());
        \u0275\u0275advance(4);
        \u0275\u0275conditional((tmp_27_0 = ctx.selectedRecord()) ? 57 : -1, tmp_27_0);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      UpperCasePipe,
      DecimalPipe,
      FormsModule,
      NgSelectOption,
      \u0275NgSelectMultipleOption,
      DefaultValueAccessor,
      NgControlStatus,
      NgModel,
      ReactiveFormsModule,
      FormControlDirective,
      RouterModule,
      RouterLink,
      MatButtonModule,
      MatButton,
      MatButtonToggleModule,
      MatButtonToggleGroup,
      MatButtonToggle,
      MatDatepickerModule,
      MatDatepickerToggle,
      MatDateRangeInput,
      MatStartDate,
      MatEndDate,
      MatDateRangePicker,
      MatFormFieldModule,
      MatFormField,
      MatLabel,
      MatPrefix,
      MatSuffix,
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
      TranslocoPipe,
      SmartAccessDeveloperKitComponent
    ], styles: ["\n\n.sa-records-table-card[_ngcontent-%COMP%] {\n  container-type: inline-size;\n  container-name: sa-records;\n}\n.sa-records-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  z-index: 2;\n  padding: 0.75rem 1rem;\n  border-bottom: 1px solid rgba(228, 228, 231, 0.85);\n  background: #ffffff;\n  font-size: 0.75rem;\n  font-weight: 600;\n  letter-spacing: 0.02em;\n  color: #52525b;\n  white-space: nowrap;\n}\n.dark[_nghost-%COMP%]   .sa-records-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sa-records-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  border-bottom-color: rgb(39, 39, 42);\n  background: #18181b;\n  color: #a1a1aa;\n}\n.sa-records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 0.75rem 1rem;\n  border-bottom: 1px solid rgb(244, 244, 245);\n  vertical-align: middle;\n}\n.dark[_nghost-%COMP%]   .sa-records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sa-records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border-bottom-color: rgba(39, 39, 42, 0.8);\n}\n.sa-records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: 0;\n}\n.sa-records-cell-truncate[_ngcontent-%COMP%] {\n  max-width: 240px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.sa-tabular[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n}\n[_nghost-%COMP%]     mat-button-toggle-group.sa-date-toggles {\n  display: inline-flex;\n  flex-wrap: wrap;\n  max-width: 100%;\n  white-space: nowrap;\n}\n[_nghost-%COMP%]     mat-button-toggle-group.sa-date-toggles .mat-button-toggle {\n  flex: 0 1 auto;\n}\n@container sa-records (width < 600px) {\n  .sa-records-table-card[_ngcontent-%COMP%] {\n    overflow: visible;\n  }\n  table.sa-records-table[_ngcontent-%COMP%] {\n    display: block;\n    width: 100%;\n    min-width: 0;\n  }\n  table.sa-records-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\n    display: none;\n  }\n  table.sa-records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%] {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr);\n    gap: 0.625rem;\n    width: 100%;\n    padding: 0.75rem;\n  }\n  table.sa-records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr);\n    gap: 0.375rem;\n    width: 100%;\n    height: auto;\n    min-height: 0;\n    padding: 0.875rem;\n    border-radius: 0.875rem;\n    border: 1px solid rgba(231, 229, 228, 0.9);\n    background: #ffffff;\n  }\n  .dark[_nghost-%COMP%]   table.sa-records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   table.sa-records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n    border-color: rgba(55, 65, 81, 0.85);\n    background: rgba(17, 24, 39, 0.65);\n  }\n  table.sa-records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.75rem;\n    width: 100%;\n    min-width: 0;\n    min-height: 0;\n    padding: 0.125rem 0;\n    border: 0;\n    text-align: right;\n  }\n  table.sa-records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]::before {\n    content: attr(data-label);\n    flex-shrink: 0;\n    font-size: 0.6875rem;\n    font-weight: 600;\n    letter-spacing: 0.04em;\n    text-transform: uppercase;\n    color: #78716c;\n    text-align: left;\n  }\n  .dark[_nghost-%COMP%]   table.sa-records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]::before, .dark   [_nghost-%COMP%]   table.sa-records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]::before {\n    color: #9ca3af;\n  }\n  .sa-records-cell-truncate[_ngcontent-%COMP%] {\n    max-width: 65%;\n  }\n}\ndialog.sa-kit-drawer[_ngcontent-%COMP%] {\n  margin: 0 0 0 auto;\n  padding: 0;\n  border: 0;\n  border-left: 1px solid rgba(231, 229, 228, 0.9);\n  width: min(760px, 100vw);\n  max-width: 100vw;\n  height: 100dvh;\n  max-height: 100dvh;\n  background: transparent;\n  color: inherit;\n  box-shadow: -20px 0 48px -12px rgba(15, 23, 42, 0.28);\n}\n.dark[_nghost-%COMP%]   dialog.sa-kit-drawer[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   dialog.sa-kit-drawer[_ngcontent-%COMP%] {\n  border-left-color: rgb(31, 41, 55);\n}\ndialog.sa-kit-drawer[_ngcontent-%COMP%]:modal {\n  overscroll-behavior: contain;\n}\ndialog.sa-kit-drawer[_ngcontent-%COMP%]::backdrop {\n  background: rgba(12, 10, 9, 0.48);\n  backdrop-filter: blur(2px);\n  overflow: hidden;\n  overscroll-behavior: contain;\n}\ndialog.sa-record-inspector-dialog[_ngcontent-%COMP%] {\n  margin: auto;\n  padding: 0;\n  border: 1px solid rgba(231, 229, 228, 0.95);\n  border-radius: 1rem;\n  width: min(680px, 100vw - 1.5rem);\n  max-width: calc(100vw - 1.5rem);\n  max-height: 85dvh;\n  overflow: hidden;\n  background: transparent;\n  color: inherit;\n  box-shadow: 0 24px 60px -12px rgba(15, 23, 42, 0.35);\n}\n.dark[_nghost-%COMP%]   dialog.sa-record-inspector-dialog[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   dialog.sa-record-inspector-dialog[_ngcontent-%COMP%] {\n  border-color: rgba(55, 65, 81, 0.9);\n}\ndialog.sa-record-inspector-dialog[_ngcontent-%COMP%]:modal {\n  overscroll-behavior: contain;\n}\ndialog.sa-record-inspector-dialog[_ngcontent-%COMP%]::backdrop {\n  background: rgba(12, 10, 9, 0.56);\n  backdrop-filter: blur(3px);\n  overflow: hidden;\n  overscroll-behavior: contain;\n}\n@media (prefers-reduced-motion: no-preference) {\n  dialog.sa-kit-drawer[open][_ngcontent-%COMP%] {\n    animation: _ngcontent-%COMP%_sa-kit-drawer-in 180ms cubic-bezier(0.22, 1, 0.36, 1);\n  }\n}\n@keyframes _ngcontent-%COMP%_sa-kit-drawer-in {\n  from {\n    opacity: 0;\n    transform: translateX(24px);\n  }\n  to {\n    opacity: 1;\n    transform: translateX(0);\n  }\n}\n/*# sourceMappingURL=access-project-records.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccessProjectRecordsComponent, [{
    type: Component,
    args: [{ selector: "smart-access-project-records", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      RouterModule,
      MatButtonModule,
      MatButtonToggleModule,
      MatDatepickerModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatPaginatorModule,
      MatProgressSpinnerModule,
      MatSelectModule,
      MatSnackBarModule,
      TranslocoModule,
      SmartAccessDeveloperKitComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="flex min-h-screen min-w-0 flex-auto flex-col bg-[#FAFAFA] dark:bg-zinc-950">
    <header
        class="border-b border-zinc-200/80 bg-white px-5 py-5 dark:border-zinc-800 dark:bg-zinc-950 md:px-8 md:py-6"
    >
        <div class="mx-auto max-w-6xl">
            <div class="flex flex-wrap items-center text-xs font-medium leading-none text-zinc-500 dark:text-zinc-400">
                <a routerLink="/chat" class="cursor-pointer text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white">Verifik</a>
                <mat-icon class="icon-size-4 mx-1.5 text-zinc-400" [svgIcon]="'heroicons_solid:chevron-right'"></mat-icon>
                <a
                    routerLink="/smart-access/projects"
                    class="cursor-pointer text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white"
                    >{{ 'smartAccessProjects.title' | transloco }}</a
                >
                <mat-icon class="icon-size-4 mx-1.5 text-zinc-400" [svgIcon]="'heroicons_solid:chevron-right'"></mat-icon>
                <a
                    [routerLink]="['/smart-access/projects', projectId]"
                    class="cursor-pointer text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white"
                    >{{ projectName() || projectId }}</a
                >
                <mat-icon class="icon-size-4 mx-1.5 text-zinc-400" [svgIcon]="'heroicons_solid:chevron-right'"></mat-icon>
                <span class="cursor-default font-semibold text-zinc-900 dark:text-white">{{ 'smartAccessProjects.recordsTitle' | transloco }}</span>
            </div>

            <div class="mt-4 flex flex-wrap items-center justify-between gap-4">
                <div class="flex min-w-0 items-center gap-3">
                    <button
                        type="button"
                        (click)="goToProject()"
                        class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200/90 bg-white text-zinc-600 shadow-xs transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
                        [attr.aria-label]="'smartAccessProjects.backToProject' | transloco"
                    >
                        <mat-icon class="!h-4.5 !w-4.5 !text-[18px]">arrow_back</mat-icon>
                    </button>
                    <div class="min-w-0">
                        <div class="flex flex-wrap items-center gap-2.5">
                            <h1 class="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white md:text-2xl">
                                {{ 'smartAccessProjects.recordsTitle' | transloco }}
                            </h1>
                            @if (project()) {
                                <span
                                    class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                                    [ngClass]="
                                        isDraft()
                                            ? 'border-zinc-200 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                                            : 'border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/60 dark:text-emerald-300'
                                    "
                                >
                                    {{ (isDraft() ? 'smartAccessProjects.list.draft' : 'smartAccessProjects.list.active') | transloco }}
                                </span>
                            }
                        </div>
                        <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm">
                            {{ 'smartAccessProjects.recordsSubtitle' | transloco }}
                        </p>
                    </div>
                </div>

                <div class="flex flex-wrap items-center gap-2">
                    <button
                        type="button"
                        (click)="goToUsers()"
                        class="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px]">group</mat-icon>
                        <span>{{ 'smartAccessProjects.developerKit.openUsers' | transloco }}</span>
                    </button>
                    <button
                        type="button"
                        (click)="goToProject()"
                        class="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                    >
                        <span>{{ 'smartAccessProjects.backToProject' | transloco }}</span>
                    </button>
                    @if (isDraft()) {
                        <button
                            type="button"
                            (click)="goToSetup(0)"
                            class="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                        >
                            <span>{{ 'smartAccessProjects.setup.continue_setup' | transloco }}</span>
                        </button>
                    } @else {
                        <button
                            type="button"
                            (click)="openHostedSignIn()"
                            class="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                        >
                            <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">open_in_new</mat-icon>
                            <span>{{ 'smartAccessProjects.list.openLiveSignIn' | transloco }}</span>
                        </button>
                    }
                </div>
            </div>
        </div>
    </header>

    <main class="flex flex-auto flex-col px-5 pt-8 pb-24 md:px-8 md:pt-10 md:pb-24">
        <div class="mx-auto w-full max-w-6xl">
            @switch (viewState()) {
                @case ('loading') {
                    <div class="flex justify-center py-16">
                        <mat-spinner diameter="40"></mat-spinner>
                    </div>
                }

                @case ('error') {
                    <div
                        class="rounded-2xl border border-red-200/90 bg-red-50/90 p-5 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300"
                    >
                        <div class="flex flex-wrap items-center justify-between gap-3">
                            <span>{{ errorKey()! | transloco }}</span>
                            <button mat-stroked-button type="button" class="!rounded-xl" (click)="fetchRecords()">
                                {{ 'smartAccessProjects.retry' | transloco }}
                            </button>
                        </div>
                    </div>
                }

                @case ('true_empty') {
                    <!-- Content-First Empty State: Replace filter strip + empty table + 0-of-0 paginator with Guided Developer Kit & MCP Hub -->
                    <app-smart-access-developer-kit
                        variant="inline"
                        [project]="project()"
                        [projectId]="projectId"
                        [flow]="flow()"
                        [webhookSigning]="webhookSigning()"
                        [oidcConfig]="oidcConfig()"
                        [testingWebhook]="testingWebhook()"
                        [webhookTestResult]="webhookTestResult()"
                        (openWebhookTab)="openDeveloperKit('webhooks')"
                        (sendTestWebhook)="triggerTestWebhook()"
                        (navigateSection)="handleKitNavigate($event)"
                    ></app-smart-access-developer-kit>
                }

                @default {
                    <!-- Populated or Filtered-Empty: Always-on Persistent Developer Strip + Clean Filters + Responsive Table -->
                    <section
                        aria-label="Developer integration quick bar"
                        class="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200/85 bg-white px-4 py-3 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                    >
                        <div class="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                class="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
                                (click)="copyStripHostedUrl()"
                            >
                                <mat-icon aria-hidden="true" class="!h-3.5 !w-3.5 !text-sm">{{
                                    stripCopied() ? 'check' : 'content_copy'
                                }}</mat-icon>
                                <span>{{
                                    (stripCopied()
                                        ? 'smartAccessProjects.developerKit.copied'
                                        : 'smartAccessProjects.developerKit.stripSignIn') | transloco
                                }}</span>
                            </button>

                            <button
                                type="button"
                                class="inline-flex min-h-[34px] items-center rounded-full border border-zinc-200 px-3 py-1 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                (click)="openDeveloperKit('api')"
                            >
                                {{ 'smartAccessProjects.developerKit.tabs.api' | transloco }}
                            </button>

                            <button
                                type="button"
                                class="inline-flex min-h-[34px] items-center rounded-full border border-zinc-200 px-3 py-1 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                (click)="openDeveloperKit('oidc')"
                            >
                                {{ 'smartAccessProjects.developerKit.tabs.oidc' | transloco }}
                            </button>

                            <button
                                type="button"
                                class="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-zinc-200 px-3 py-1 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                (click)="openDeveloperKit('webhooks')"
                            >
                                <span
                                    class="h-2 w-2 rounded-full"
                                    [ngClass]="webhookSummary().active ? 'bg-emerald-500' : 'bg-zinc-400'"
                                ></span>
                                {{
                                    (webhookSummary().active
                                        ? 'smartAccessProjects.developerKit.stripWebhookActive'
                                        : 'smartAccessProjects.developerKit.stripWebhookSetup') | transloco
                                }}
                            </button>

                            <button
                                type="button"
                                class="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-indigo-200/80 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100 dark:border-indigo-800/70 dark:bg-indigo-950/50 dark:text-indigo-300 dark:hover:bg-indigo-900/50"
                                (click)="openDeveloperKit('mcp')"
                            >
                                <mat-icon aria-hidden="true" class="!h-3.5 !w-3.5 !text-sm">hub</mat-icon>
                                {{ 'smartAccessProjects.developerKit.stripMcp' | transloco }}
                            </button>
                        </div>

                        <button
                            mat-stroked-button
                            type="button"
                            class="shrink-0 !rounded-xl"
                            (click)="openDeveloperKit('hosted')"
                        >
                            {{ 'smartAccessProjects.developerKit.stripOpenKit' | transloco }}
                        </button>
                    </section>

                    <div class="flex flex-col gap-3">
                        <div class="flex flex-wrap items-end gap-3">
                            <mat-form-field appearance="outline" class="w-full max-w-md flex-1" subscriptSizing="dynamic">
                                <mat-icon matPrefix class="mr-2">search</mat-icon>
                                <input
                                    matInput
                                    [ngModel]="searchInput()"
                                    (ngModelChange)="onSearchInput($event)"
                                    [placeholder]="'smartAccessProjects.searchRecords' | transloco"
                                />
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-full sm:w-56" subscriptSizing="dynamic">
                                <mat-label>{{ 'smartAccessProjects.filterStatus' | transloco }}</mat-label>
                                <mat-select [value]="statusFilter()" (selectionChange)="onStatusChange($event.value)">
                                    @for (option of statusOptions; track option) {
                                        <mat-option [value]="option">
                                            {{ 'smartAccessProjects.status.' + option | transloco }}
                                        </mat-option>
                                    }
                                </mat-select>
                            </mat-form-field>

                            @if (activeFilterCount() > 0) {
                                <button
                                    mat-button
                                    type="button"
                                    class="!text-stone-600 dark:!text-stone-300"
                                    (click)="clearFilters()"
                                >
                                    <mat-icon class="mr-1">close</mat-icon>
                                    {{ 'smartAccessProjects.clearFilters' | transloco }}
                                </button>
                            }
                        </div>

                        <div class="flex flex-wrap items-end gap-3">
                            <mat-button-toggle-group
                                [value]="datePreset()"
                                (change)="onDatePresetChange($event.value)"
                                class="sa-date-toggles !rounded-xl !border !border-stone-200/90 dark:!border-gray-700"
                            >
                                @for (preset of datePresets; track preset) {
                                    <mat-button-toggle [value]="preset">
                                        {{ 'smartAccessProjects.datePreset.' + preset | transloco }}
                                    </mat-button-toggle>
                                }
                            </mat-button-toggle-group>

                            @if (datePreset() === 'custom') {
                                <mat-form-field appearance="outline" class="w-full sm:w-72" subscriptSizing="dynamic">
                                    <mat-label>{{ 'smartAccessProjects.dateRange' | transloco }}</mat-label>
                                    <mat-date-range-input [rangePicker]="picker">
                                        <input
                                            matStartDate
                                            [formControl]="rangeStart"
                                            (dateChange)="onCustomRangeChange()"
                                            [placeholder]="'smartAccessProjects.dateStart' | transloco"
                                        />
                                        <input
                                            matEndDate
                                            [formControl]="rangeEnd"
                                            (dateChange)="onCustomRangeChange()"
                                            [placeholder]="'smartAccessProjects.dateEnd' | transloco"
                                        />
                                    </mat-date-range-input>
                                    <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>
                                    <mat-date-range-picker #picker></mat-date-range-picker>
                                </mat-form-field>
                            }
                        </div>
                    </div>

                    @if (viewState() === 'filtered_empty') {
                        <div
                            class="mt-6 flex flex-col items-center justify-center rounded-2xl border border-zinc-200/85 bg-white px-6 py-12 text-center shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                        >
                            <h2 class="text-base font-semibold text-zinc-900 dark:text-white">
                                {{ 'smartAccessProjects.recordsFilteredEmptyTitle' | transloco }}
                            </h2>
                            <p class="mt-1 max-w-md text-sm text-zinc-500 dark:text-zinc-400">
                                {{ 'smartAccessProjects.recordsFilteredEmptySubtitle' | transloco }}
                            </p>
                            <button
                                type="button"
                                class="mt-4 inline-flex items-center rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                                (click)="clearFilters()"
                            >
                                {{ 'smartAccessProjects.clearFilters' | transloco }}
                            </button>
                        </div>
                    } @else {
                        <div
                            tabindex="0"
                            role="region"
                            aria-labelledby="sa-records-table-heading"
                            class="sa-records-table-card mt-4 overflow-auto rounded-2xl border border-zinc-200/85 bg-white shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/90 dark:focus-visible:ring-zinc-100"
                        >
                            <h2 id="sa-records-table-heading" class="sr-only">
                                {{ 'smartAccessProjects.recordsTitle' | transloco }}
                            </h2>
                            <table class="sa-records-table w-full border-collapse text-left text-sm">
                                <thead>
                                    <tr>
                                        <th scope="col">{{ 'smartAccessProjects.colStatus' | transloco }}</th>
                                        <th scope="col">Identity</th>
                                        <th scope="col">Method / AMR</th>
                                        <th scope="col">IP &amp; Geo</th>
                                        <th scope="col">Device</th>
                                        <th scope="col">Risk / Bot</th>
                                        <th scope="col">
                                            <button
                                                type="button"
                                                (click)="toggleCreatedSort()"
                                                class="inline-flex items-center gap-1 font-semibold text-stone-700 hover:text-stone-950 dark:text-stone-200 dark:hover:text-white"
                                            >
                                                <span>{{ 'smartAccessProjects.colCreated' | transloco }}</span>
                                                <mat-icon aria-hidden="true" class="!h-4 !w-4 !text-sm">
                                                    {{ sortDirection() === 'asc' ? 'arrow_upward' : 'arrow_downward' }}
                                                </mat-icon>
                                            </button>
                                        </th>
                                        <th scope="col" class="text-right">Inspect</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @for (item of enrichedRecords(); track item.row._id) {
                                        <tr
                                            class="cursor-pointer transition-colors hover:bg-stone-50/90 dark:hover:bg-gray-800/60"
                                            (click)="openRecordInspector(item)"
                                        >
                                            <td [attr.data-label]="'smartAccessProjects.colStatus' | transloco">
                                                <div class="flex flex-col items-end gap-1 sm:items-start">
                                                    <span
                                                        class="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                                                        [ngClass]="statusClass(item.row.status)"
                                                    >
                                                        {{ item.row.status ?? '\u2014' }}
                                                    </span>
                                                    @if (item.failureReason) {
                                                        <span class="max-w-[200px] truncate text-[11px] text-rose-700 dark:text-rose-300" [title]="item.failureReason">
                                                            {{ item.failureReason }}
                                                        </span>
                                                    }
                                                </div>
                                            </td>
                                            <td data-label="Identity">
                                                <div class="min-w-0">
                                                    <div class="sa-records-cell-truncate font-medium text-stone-900 dark:text-white" [title]="item.row.name || item.row.email || ''">
                                                        {{ item.row.name || item.row.email || item.row.phone || '\u2014' }}
                                                    </div>
                                                    @if (item.row.email && item.row.name) {
                                                        <div class="sa-records-cell-truncate text-xs text-stone-500 dark:text-stone-400" [title]="item.row.email">
                                                            {{ item.row.email }}
                                                        </div>
                                                    } @else if (item.row.phone && (item.row.name || item.row.email)) {
                                                        <div class="sa-tabular text-xs text-stone-500 dark:text-stone-400">
                                                            {{ item.row.phone }}
                                                        </div>
                                                    }
                                                </div>
                                            </td>
                                            <td data-label="Method / AMR">
                                                <div class="flex flex-wrap items-center justify-end gap-1 sm:justify-start">
                                                    @if (item.authMethod) {
                                                        <span class="rounded-md border border-stone-200 bg-stone-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-stone-800 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200">
                                                            {{ item.authMethod }}
                                                        </span>
                                                    } @else {
                                                        <span class="text-xs text-stone-400">\u2014</span>
                                                    }
                                                    @for (claim of item.amr; track claim) {
                                                        <span class="rounded bg-indigo-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                                                            {{ claim }}
                                                        </span>
                                                    }
                                                </div>
                                            </td>
                                            <td data-label="IP & Geo">
                                                <div class="min-w-0">
                                                    <div class="sa-tabular font-mono text-xs text-stone-800 dark:text-stone-200">
                                                        {{ item.ipAddress || '\u2014' }}
                                                    </div>
                                                    @if (item.geoLabel) {
                                                        <div class="sa-records-cell-truncate text-[11px] text-stone-500 dark:text-stone-400" [title]="item.geoLabel">
                                                            {{ item.geoLabel }}
                                                        </div>
                                                    }
                                                </div>
                                            </td>
                                            <td data-label="Device">
                                                <div class="min-w-0">
                                                    <div class="sa-records-cell-truncate text-xs text-stone-800 dark:text-stone-200" [title]="item.userAgent || item.deviceSummary">
                                                        {{ item.deviceSummary || (item.userAgent ? 'Browser' : '\u2014') }}
                                                    </div>
                                                    @if (item.fingerprintHash) {
                                                        <div class="font-mono text-[10px] text-stone-500 dark:text-stone-400">
                                                            fp:{{ item.fingerprintHash.slice(0, 10) }}
                                                        </div>
                                                    }
                                                </div>
                                            </td>
                                            <td data-label="Risk / Bot">
                                                <div class="flex flex-wrap items-center justify-end gap-1 sm:justify-start">
                                                    <span
                                                        class="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold"
                                                        [ngClass]="item.riskBadgeClass"
                                                    >
                                                        {{ item.riskDecision ? (item.riskDecision | uppercase) : 'Clear' }}
                                                        @if (item.botScore !== null) {
                                                            <span class="ml-1 sa-tabular">({{ formatBotScore(item.botScore) }})</span>
                                                        }
                                                    </span>
                                                    @if (item.attackModeActive) {
                                                        <span class="rounded-full bg-rose-100 px-1.5 py-0.5 text-[10px] font-semibold text-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
                                                            Attack Mode
                                                        </span>
                                                    }
                                                </div>
                                            </td>
                                            <td [attr.data-label]="'smartAccessProjects.colCreated' | transloco">
                                                <span class="sa-tabular whitespace-nowrap text-xs text-stone-700 dark:text-stone-300">
                                                    {{ formatDate(item.row.createdAt) }}
                                                </span>
                                            </td>
                                            <td data-label="Inspect" class="text-right">
                                                <button
                                                    type="button"
                                                    (click)="openRecordInspector(item); $event.stopPropagation()"
                                                    class="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 transition hover:bg-stone-100 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200 dark:hover:bg-gray-700"
                                                >
                                                    <mat-icon aria-hidden="true" class="!h-3.5 !w-3.5 !text-sm">visibility</mat-icon>
                                                    <span>Inspect</span>
                                                </button>
                                            </td>
                                        </tr>
                                    }
                                </tbody>
                            </table>
                        </div>

                        <div class="mt-4 flex flex-wrap items-center justify-start gap-3">
                            <label class="flex items-center gap-2 text-sm text-stone-500 dark:text-stone-400">
                                <select
                                    class="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-sm text-stone-800 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200"
                                    [value]="pageSize"
                                    (change)="onPageSizeChange(+$any($event.target).value)"
                                >
                                    @for (size of pageSizeOptions; track size) {
                                        <option [value]="size">{{ size }}</option>
                                    }
                                </select>
                            </label>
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
                }
            }
        </div>
    </main>

    <!-- Native Top-Layer Right-Side Slide-Over Developer & MCP Kit Drawer (with light-dismiss fallback) -->
    <dialog
        #kitDialog
        class="sa-kit-drawer"
        closedby="any"
        aria-labelledby="sa-kit-drawer-title"
        (close)="onKitDialogClose()"
        (click)="onDrawerBackdropClick($event)"
    >
        <app-smart-access-developer-kit
            #drawerKit
            class="block h-full"
            variant="drawer"
            [requestedTab]="drawerTab()"
            [project]="project()"
            [projectId]="projectId"
            [flow]="flow()"
            [webhookSigning]="webhookSigning()"
            [oidcConfig]="oidcConfig()"
            [testingWebhook]="testingWebhook()"
            [rotatingSecret]="rotatingSecret()"
            [webhookTestResult]="webhookTestResult()"
            (sendTestWebhook)="triggerTestWebhook()"
            (rotateSecret)="rotateWebhookSecret()"
            (webhookUpdated)="onWebhookUpdated($event)"
            (navigateSection)="handleKitNavigate($event)"
            (closeDrawer)="closeDeveloperKit()"
        ></app-smart-access-developer-kit>
    </dialog>

    <!-- Native Top-Layer Login Record Inspector Modal -->
    <dialog
        #recordDialog
        class="sa-record-inspector-dialog"
        aria-labelledby="sa-record-inspector-title"
        (close)="onInspectorDialogClose()"
        (click)="onInspectorBackdropClick($event)"
    >
        @if (selectedRecord(); as rec) {
            <div class="flex max-h-[85dvh] flex-col bg-white text-stone-900 dark:bg-gray-900 dark:text-stone-100">
                <header class="flex items-start justify-between gap-4 border-b border-stone-200 px-6 py-4 dark:border-gray-800">
                    <div class="min-w-0">
                        <div class="flex flex-wrap items-center gap-2">
                            <span
                                class="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                                [ngClass]="statusClass(rec.row.status)"
                            >
                                {{ rec.row.status ?? '\u2014' }}
                            </span>
                            @if (rec.authMethod) {
                                <span class="rounded-md border border-stone-200 bg-stone-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-stone-800 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200">
                                    {{ rec.authMethod }}
                                </span>
                            }
                            @if (rec.acr) {
                                <span class="rounded-full bg-sky-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
                                    {{ rec.acr | uppercase }}
                                </span>
                            }
                        </div>
                        <h2 id="sa-record-inspector-title" class="mt-2 truncate text-lg font-semibold tracking-tight text-stone-900 dark:text-white">
                            Login Record Inspector
                        </h2>
                        <p class="mt-0.5 break-all font-mono text-xs text-stone-500 dark:text-stone-400">
                            {{ rec.row._id }} \xB7 {{ formatDate(rec.row.createdAt) }}
                        </p>
                    </div>

                    <button
                        type="button"
                        autofocus
                        (click)="closeRecordInspector()"
                        aria-label="Close login record inspector"
                        class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 transition hover:bg-stone-100 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200 dark:hover:bg-gray-700"
                    >
                        <mat-icon aria-hidden="true" class="!h-5 !w-5">close</mat-icon>
                    </button>
                </header>

                <div class="flex-1 space-y-5 overflow-y-auto px-6 py-5">
                    @if (rec.failureReason) {
                        <div class="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-900 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-200">
                            <div class="font-semibold uppercase tracking-wide text-[11px]">Failure / Rejection Reason</div>
                            <p class="mt-1 text-sm font-medium">{{ rec.failureReason }}</p>
                        </div>
                    }

                    <!-- Identity & Auth Context -->
                    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-3.5 dark:border-gray-800 dark:bg-gray-950/50">
                            <span class="block text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">Identity</span>
                            <div class="mt-1 space-y-1 text-xs">
                                <div class="font-medium text-stone-900 dark:text-white">{{ rec.row.name || '\u2014' }}</div>
                                @if (rec.row.email) {
                                    <div class="break-all text-stone-700 dark:text-stone-300">{{ rec.row.email }}</div>
                                }
                                @if (rec.row.phone) {
                                    <div class="sa-tabular text-stone-700 dark:text-stone-300">{{ rec.row.phone }}</div>
                                }
                            </div>
                        </div>

                        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-3.5 dark:border-gray-800 dark:bg-gray-950/50">
                            <span class="block text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">Auth Method &amp; AMR</span>
                            <div class="mt-1.5 flex flex-wrap items-center gap-1.5">
                                <span class="rounded-md border border-stone-200 bg-white px-2 py-0.5 font-mono text-xs font-semibold text-stone-800 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200">
                                    {{ rec.authMethod || '\u2014' }}
                                </span>
                                @for (claim of rec.amr; track claim) {
                                    <span class="rounded bg-indigo-50 px-2 py-0.5 font-mono text-xs font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                                        {{ claim }}
                                    </span>
                                }
                                @if (rec.livenessScore !== null) {
                                    <span class="rounded bg-emerald-50 px-2 py-0.5 font-mono text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                                        Liveness: {{ (rec.livenessScore * 100) | number: '1.0-0' }}%
                                    </span>
                                }
                            </div>
                        </div>
                    </div>

                    <!-- IP & Geo Location -->
                    <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-3.5 dark:border-gray-800 dark:bg-gray-950/50">
                        <div class="flex items-center justify-between gap-2">
                            <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">IP &amp; Geo Location</span>
                            @if (rec.ipAddress) {
                                <button
                                    type="button"
                                    (click)="copyInspectorValue('ip', rec.ipAddress)"
                                    class="rounded-md border border-stone-300 bg-white px-2 py-0.5 text-[11px] font-medium text-stone-700 hover:bg-stone-100 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200 dark:hover:bg-gray-700"
                                >
                                    {{ inspectorCopiedKey() === 'ip' ? 'Copied' : 'Copy IP' }}
                                </button>
                            }
                        </div>
                        <div class="mt-2 grid grid-cols-1 gap-2 text-xs sm:grid-cols-3">
                            <div>
                                <span class="block text-[10px] uppercase text-stone-500 dark:text-stone-400">IP Address</span>
                                <code class="sa-tabular font-mono font-semibold text-stone-900 dark:text-stone-100">{{ rec.ipAddress || '\u2014' }}</code>
                            </div>
                            <div>
                                <span class="block text-[10px] uppercase text-stone-500 dark:text-stone-400">Location</span>
                                <span class="text-stone-800 dark:text-stone-200">{{ rec.geoLabel || '\u2014' }}</span>
                            </div>
                            <div>
                                <span class="block text-[10px] uppercase text-stone-500 dark:text-stone-400">Coordinates</span>
                                <code class="sa-tabular font-mono text-stone-700 dark:text-stone-300">{{ rec.coordinatesLabel || '\u2014' }}</code>
                            </div>
                        </div>
                    </div>

                    <!-- Device Fingerprint & User-Agent -->
                    <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-3.5 dark:border-gray-800 dark:bg-gray-950/50">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">Device Fingerprint &amp; User-Agent</span>
                            <div class="flex items-center gap-2">
                                @if (rec.device?.duplicatedDevice) {
                                    <span class="rounded-full border border-indigo-200/80 bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/60 dark:text-indigo-300">
                                        DUPLICATED DEVICE
                                    </span>
                                }
                                @if (rec.fingerprintHash) {
                                    <button
                                        type="button"
                                        (click)="copyInspectorValue('fp', rec.fingerprintHash)"
                                        class="rounded-md border border-stone-300 bg-white px-2 py-0.5 text-[11px] font-medium text-stone-700 hover:bg-stone-100 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200 dark:hover:bg-gray-700"
                                    >
                                        {{ inspectorCopiedKey() === 'fp' ? 'Copied' : 'Copy Fingerprint' }}
                                    </button>
                                }
                            </div>
                        </div>
                        <div class="mt-2 space-y-2 text-xs">
                            <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                <div>
                                    <span class="block text-[10px] uppercase text-stone-500 dark:text-stone-400">Device Summary</span>
                                    <span class="font-medium text-stone-900 dark:text-stone-100">{{ rec.deviceSummary || '\u2014' }}</span>
                                </div>
                                <div>
                                    <span class="block text-[10px] uppercase text-stone-500 dark:text-stone-400">Fingerprint Hash</span>
                                    <code class="block break-all font-mono text-[11px] text-stone-800 dark:text-stone-200">{{ rec.fingerprintHash || '\u2014' }}</code>
                                </div>
                            </div>
                            <div>
                                <span class="block text-[10px] uppercase text-stone-500 dark:text-stone-400">User-Agent</span>
                                <code class="mt-0.5 block break-all rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 font-mono text-[11px] text-stone-700 dark:border-gray-800 dark:bg-gray-900 dark:text-stone-300">
                                    {{ rec.userAgent || '\u2014' }}
                                </code>
                            </div>
                        </div>
                    </div>

                    <!-- Bot & Risk Score -->
                    <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-3.5 dark:border-gray-800 dark:bg-gray-950/50">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">Bot &amp; Risk Evaluation</span>
                            <div class="flex flex-wrap items-center gap-2">
                                <span
                                    class="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                                    [ngClass]="rec.riskBadgeClass"
                                >
                                    {{ rec.riskDecision ? (rec.riskDecision | uppercase) : 'CLEAR' }}
                                    @if (rec.botScore !== null) {
                                        <span class="ml-1 sa-tabular">\xB7 Bot Score {{ formatBotScore(rec.botScore) }}</span>
                                    }
                                </span>
                                @if (rec.attackModeActive) {
                                    <span class="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-semibold text-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
                                        Attack Mode Active
                                    </span>
                                }
                            </div>
                        </div>
                        @if (rec.triggeredPolicies.length > 0) {
                            <ul class="mt-2.5 space-y-1.5 text-xs">
                                @for (pol of rec.triggeredPolicies; track pol.policy) {
                                    <li class="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-stone-200 bg-white px-3 py-2 dark:border-gray-800 dark:bg-gray-900">
                                        <span class="font-mono font-semibold text-stone-900 dark:text-stone-100">{{ pol.policy }}</span>
                                        <span class="text-stone-600 dark:text-stone-300">{{ pol.reason }}</span>
                                        <span class="rounded bg-stone-100 px-1.5 py-0.5 font-mono text-[10px] uppercase text-stone-700 dark:bg-gray-800 dark:text-stone-300">
                                            {{ pol.action }}
                                        </span>
                                    </li>
                                }
                            </ul>
                        } @else {
                            <p class="mt-2 text-xs text-stone-500 dark:text-stone-400">
                                No AuthProtection risk policies triggered for this login attempt.
                            </p>
                        }
                    </div>
                </div>

                <footer class="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 px-6 py-4 dark:border-gray-800">
                    <a
                        [routerLink]="['/smart-access/projects', projectId, 'records', rec.row._id]"
                        (click)="closeRecordInspector()"
                        class="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 transition hover:bg-stone-100 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200 dark:hover:bg-gray-700"
                    >
                        <mat-icon aria-hidden="true" class="!h-4 !w-4 !text-sm">open_in_new</mat-icon>
                        Open Full Record Page
                    </a>
                    <button
                        type="button"
                        (click)="closeRecordInspector()"
                        class="rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                    >
                        Close
                    </button>
                </footer>
            </div>
        }
    </dialog>
</div>
`, styles: ["/* src/app/modules/smart-access/projects/project-records/access-project-records.component.scss */\n.sa-records-table-card {\n  container-type: inline-size;\n  container-name: sa-records;\n}\n.sa-records-table thead th {\n  position: sticky;\n  top: 0;\n  z-index: 2;\n  padding: 0.75rem 1rem;\n  border-bottom: 1px solid rgba(228, 228, 231, 0.85);\n  background: #ffffff;\n  font-size: 0.75rem;\n  font-weight: 600;\n  letter-spacing: 0.02em;\n  color: #52525b;\n  white-space: nowrap;\n}\n:host-context(.dark) .sa-records-table thead th {\n  border-bottom-color: rgb(39, 39, 42);\n  background: #18181b;\n  color: #a1a1aa;\n}\n.sa-records-table tbody td {\n  padding: 0.75rem 1rem;\n  border-bottom: 1px solid rgb(244, 244, 245);\n  vertical-align: middle;\n}\n:host-context(.dark) .sa-records-table tbody td {\n  border-bottom-color: rgba(39, 39, 42, 0.8);\n}\n.sa-records-table tbody tr:last-child td {\n  border-bottom: 0;\n}\n.sa-records-cell-truncate {\n  max-width: 240px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.sa-tabular {\n  font-variant-numeric: tabular-nums;\n}\n:host ::ng-deep mat-button-toggle-group.sa-date-toggles {\n  display: inline-flex;\n  flex-wrap: wrap;\n  max-width: 100%;\n  white-space: nowrap;\n}\n:host ::ng-deep mat-button-toggle-group.sa-date-toggles .mat-button-toggle {\n  flex: 0 1 auto;\n}\n@container sa-records (width < 600px) {\n  .sa-records-table-card {\n    overflow: visible;\n  }\n  table.sa-records-table {\n    display: block;\n    width: 100%;\n    min-width: 0;\n  }\n  table.sa-records-table thead {\n    display: none;\n  }\n  table.sa-records-table tbody {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr);\n    gap: 0.625rem;\n    width: 100%;\n    padding: 0.75rem;\n  }\n  table.sa-records-table tbody tr {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr);\n    gap: 0.375rem;\n    width: 100%;\n    height: auto;\n    min-height: 0;\n    padding: 0.875rem;\n    border-radius: 0.875rem;\n    border: 1px solid rgba(231, 229, 228, 0.9);\n    background: #ffffff;\n  }\n  :host-context(.dark) table.sa-records-table tbody tr {\n    border-color: rgba(55, 65, 81, 0.85);\n    background: rgba(17, 24, 39, 0.65);\n  }\n  table.sa-records-table tbody td {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.75rem;\n    width: 100%;\n    min-width: 0;\n    min-height: 0;\n    padding: 0.125rem 0;\n    border: 0;\n    text-align: right;\n  }\n  table.sa-records-table tbody td::before {\n    content: attr(data-label);\n    flex-shrink: 0;\n    font-size: 0.6875rem;\n    font-weight: 600;\n    letter-spacing: 0.04em;\n    text-transform: uppercase;\n    color: #78716c;\n    text-align: left;\n  }\n  :host-context(.dark) table.sa-records-table tbody td::before {\n    color: #9ca3af;\n  }\n  .sa-records-cell-truncate {\n    max-width: 65%;\n  }\n}\ndialog.sa-kit-drawer {\n  margin: 0 0 0 auto;\n  padding: 0;\n  border: 0;\n  border-left: 1px solid rgba(231, 229, 228, 0.9);\n  width: min(760px, 100vw);\n  max-width: 100vw;\n  height: 100dvh;\n  max-height: 100dvh;\n  background: transparent;\n  color: inherit;\n  box-shadow: -20px 0 48px -12px rgba(15, 23, 42, 0.28);\n}\n:host-context(.dark) dialog.sa-kit-drawer {\n  border-left-color: rgb(31, 41, 55);\n}\ndialog.sa-kit-drawer:modal {\n  overscroll-behavior: contain;\n}\ndialog.sa-kit-drawer::backdrop {\n  background: rgba(12, 10, 9, 0.48);\n  backdrop-filter: blur(2px);\n  overflow: hidden;\n  overscroll-behavior: contain;\n}\ndialog.sa-record-inspector-dialog {\n  margin: auto;\n  padding: 0;\n  border: 1px solid rgba(231, 229, 228, 0.95);\n  border-radius: 1rem;\n  width: min(680px, 100vw - 1.5rem);\n  max-width: calc(100vw - 1.5rem);\n  max-height: 85dvh;\n  overflow: hidden;\n  background: transparent;\n  color: inherit;\n  box-shadow: 0 24px 60px -12px rgba(15, 23, 42, 0.35);\n}\n:host-context(.dark) dialog.sa-record-inspector-dialog {\n  border-color: rgba(55, 65, 81, 0.9);\n}\ndialog.sa-record-inspector-dialog:modal {\n  overscroll-behavior: contain;\n}\ndialog.sa-record-inspector-dialog::backdrop {\n  background: rgba(12, 10, 9, 0.56);\n  backdrop-filter: blur(3px);\n  overflow: hidden;\n  overscroll-behavior: contain;\n}\n@media (prefers-reduced-motion: no-preference) {\n  dialog.sa-kit-drawer[open] {\n    animation: sa-kit-drawer-in 180ms cubic-bezier(0.22, 1, 0.36, 1);\n  }\n}\n@keyframes sa-kit-drawer-in {\n  from {\n    opacity: 0;\n    transform: translateX(24px);\n  }\n  to {\n    opacity: 1;\n    transform: translateX(0);\n  }\n}\n/*# sourceMappingURL=access-project-records.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccessProjectRecordsComponent, { className: "AccessProjectRecordsComponent", filePath: "src/app/modules/smart-access/projects/project-records/access-project-records.component.ts", lineNumber: 100 });
})();
export {
  AccessProjectRecordsComponent
};
//# sourceMappingURL=chunk-IHEQE5CT.js.map
