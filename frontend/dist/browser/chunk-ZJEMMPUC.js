import {
  SmartBusinessService
} from "./chunk-UBJBWB7Y.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-ZHPFQEO4.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-UNY3GGBI.js";
import {
  TranslocoDirective,
  TranslocoModule
} from "./chunk-6OLU52GS.js";
import {
  ActivatedRoute,
  Router,
  RouterModule
} from "./chunk-7WWERYGF.js";
import "./chunk-E7WJJ6NH.js";
import {
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-DECLK5W6.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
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
  ɵɵpureFunction1,
  ɵɵpureFunction3,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-H6CGBOPK.js";
import "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-business/projects/project-records/business-project-records.component.ts
var _c0 = (a0) => ({ count: a0 });
var _c1 = (a0, a1, a2) => ({ "text-emerald-600 dark:text-emerald-400": a0, "text-amber-600 dark:text-amber-400": a1, "text-red-600 dark:text-red-400": a2 });
var _forTrack0 = ($index, $item) => $item._id;
function BusinessProjectRecordsComponent_ng_container_0_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275element(1, "mat-spinner", 11);
    \u0275\u0275elementEnd();
  }
}
function BusinessProjectRecordsComponent_ng_container_0_Conditional_16_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 24);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.records.emptyState") || "No corporate dossiers registered yet.", " ");
  }
}
function BusinessProjectRecordsComponent_ng_container_0_Conditional_16_For_48_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const rec_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", (rec_r6.company == null ? null : rec_r6.company.checkDigit) ? (rec_r6.company == null ? null : rec_r6.company.taxId) + "-" + (rec_r6.company == null ? null : rec_r6.company.checkDigit) : rec_r6.company == null ? null : rec_r6.company.taxId, " ");
  }
}
function BusinessProjectRecordsComponent_ng_container_0_Conditional_16_For_48_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \u2014 ");
  }
}
function BusinessProjectRecordsComponent_ng_container_0_Conditional_16_For_48_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.common.verified"), " ");
  }
}
function BusinessProjectRecordsComponent_ng_container_0_Conditional_16_For_48_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.common.manualReview"), " ");
  }
}
function BusinessProjectRecordsComponent_ng_container_0_Conditional_16_For_48_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.common.rejected"), " ");
  }
}
function BusinessProjectRecordsComponent_ng_container_0_Conditional_16_For_48_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.common.inProgress"), " ");
  }
}
function BusinessProjectRecordsComponent_ng_container_0_Conditional_16_For_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 25);
    \u0275\u0275listener("click", function BusinessProjectRecordsComponent_ng_container_0_Conditional_16_For_48_Template_tr_click_0_listener() {
      const rec_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openRecord(rec_r6));
    });
    \u0275\u0275elementStart(1, "td", 26)(2, "p", 27);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 28);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td", 29);
    \u0275\u0275template(7, BusinessProjectRecordsComponent_ng_container_0_Conditional_16_For_48_Conditional_7_Template, 1, 1)(8, BusinessProjectRecordsComponent_ng_container_0_Conditional_16_For_48_Conditional_8_Template, 1, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 30);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td", 26)(12, "span", 31);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "td", 26)(15, "span", 31);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "td", 26);
    \u0275\u0275template(18, BusinessProjectRecordsComponent_ng_container_0_Conditional_16_For_48_Conditional_18_Template, 2, 1, "span", 32)(19, BusinessProjectRecordsComponent_ng_container_0_Conditional_16_For_48_Conditional_19_Template, 2, 1, "span", 33)(20, BusinessProjectRecordsComponent_ng_container_0_Conditional_16_For_48_Conditional_20_Template, 2, 1, "span", 34)(21, BusinessProjectRecordsComponent_ng_container_0_Conditional_16_For_48_Conditional_21_Template, 2, 1, "span", 35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "td", 26)(23, "span", 36);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "td", 37)(26, "time");
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "td", 38)(30, "button", 39);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const rec_r6 = ctx.$implicit;
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", (rec_r6.company == null ? null : rec_r6.company.legalName) || t_r4("smartBusiness.common.inProgress"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((rec_r6.company == null ? null : rec_r6.company.email) || "ID: " + rec_r6._id.slice(-8));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((rec_r6.company == null ? null : rec_r6.company.taxId) ? 7 : 8);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", (rec_r6.company == null ? null : rec_r6.company.country) || "CO", " \u2022 ", (rec_r6.company == null ? null : rec_r6.company.entityType) || "SAS", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.records.docsCount", \u0275\u0275pureFunction1(16, _c0, (rec_r6.documents == null ? null : rec_r6.documents.length) || 0)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.records.membersCount", \u0275\u0275pureFunction1(18, _c0, (rec_r6.representatives == null ? null : rec_r6.representatives.length) || 0)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(rec_r6.status === "COMPLETED" ? 18 : rec_r6.status === "NEEDS_MANUAL_REVIEW" ? 19 : rec_r6.status === "REJECTED" ? 20 : 21);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(20, _c1, (rec_r6.riskAssessment == null ? null : rec_r6.riskAssessment.score) === "LOW", (rec_r6.riskAssessment == null ? null : rec_r6.riskAssessment.score) === "MEDIUM", (rec_r6.riskAssessment == null ? null : rec_r6.riskAssessment.score) === "HIGH"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (rec_r6.riskAssessment == null ? null : rec_r6.riskAssessment.score) || t_r4("smartBusiness.common.low"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("datetime", rec_r6.updatedAt || rec_r6.createdAt);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(28, 13, rec_r6.updatedAt || rec_r6.createdAt, "short"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.records.viewDetail"), " ");
  }
}
function BusinessProjectRecordsComponent_ng_container_0_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 13)(3, "div", 14)(4, "table", 15)(5, "caption", 16);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "thead", 17)(8, "tr")(9, "th", 18)(10, "button", 19);
    \u0275\u0275listener("click", function BusinessProjectRecordsComponent_ng_container_0_Conditional_16_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r3);
      const t_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleSort("company", t_r4("smartBusiness.records.colCompany")));
    });
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "span", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "th", 18);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 18);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th", 18)(19, "button", 19);
    \u0275\u0275listener("click", function BusinessProjectRecordsComponent_ng_container_0_Conditional_16_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r3);
      const t_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleSort("documents", t_r4("smartBusiness.records.colDocuments")));
    });
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275element(22, "span", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "th", 18)(24, "button", 19);
    \u0275\u0275listener("click", function BusinessProjectRecordsComponent_ng_container_0_Conditional_16_Template_button_click_24_listener() {
      \u0275\u0275restoreView(_r3);
      const t_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleSort("members", t_r4("smartBusiness.records.colMembers")));
    });
    \u0275\u0275elementStart(25, "span");
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275element(27, "span", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "th", 18)(29, "button", 19);
    \u0275\u0275listener("click", function BusinessProjectRecordsComponent_ng_container_0_Conditional_16_Template_button_click_29_listener() {
      \u0275\u0275restoreView(_r3);
      const t_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleSort("status", t_r4("smartBusiness.records.colStatus")));
    });
    \u0275\u0275elementStart(30, "span");
    \u0275\u0275text(31);
    \u0275\u0275elementEnd();
    \u0275\u0275element(32, "span", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "th", 18)(34, "button", 19);
    \u0275\u0275listener("click", function BusinessProjectRecordsComponent_ng_container_0_Conditional_16_Template_button_click_34_listener() {
      \u0275\u0275restoreView(_r3);
      const t_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleSort("risk", t_r4("smartBusiness.records.colRisk")));
    });
    \u0275\u0275elementStart(35, "span");
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275element(37, "span", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "th", 18)(39, "button", 19);
    \u0275\u0275listener("click", function BusinessProjectRecordsComponent_ng_container_0_Conditional_16_Template_button_click_39_listener() {
      \u0275\u0275restoreView(_r3);
      const t_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleSort("updatedAt", t_r4("smartBusiness.records.colUpdated") || "Last Activity"));
    });
    \u0275\u0275elementStart(40, "span");
    \u0275\u0275text(41);
    \u0275\u0275elementEnd();
    \u0275\u0275element(42, "span", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "th", 21);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(45, "tbody", 22);
    \u0275\u0275template(46, BusinessProjectRecordsComponent_ng_container_0_Conditional_16_Conditional_46_Template, 3, 1, "tr");
    \u0275\u0275repeaterCreate(47, BusinessProjectRecordsComponent_ng_container_0_Conditional_16_For_48_Template, 32, 24, "tr", 23, _forTrack0);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.sortStatusAnnouncement());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.records.title"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-sort", ctx_r1.getAriaSort("company"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.records.colCompany"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.records.colTaxId"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.records.colCountryType"));
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-sort", ctx_r1.getAriaSort("documents"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.records.colDocuments"));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-sort", ctx_r1.getAriaSort("members"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.records.colMembers"));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-sort", ctx_r1.getAriaSort("status"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.records.colStatus"));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-sort", ctx_r1.getAriaSort("risk"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.records.colRisk"));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-sort", ctx_r1.getAriaSort("updatedAt"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.records.colUpdated") || "Last Activity");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.records.colAction"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r1.sortedRecords().length ? 46 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.sortedRecords());
  }
}
function BusinessProjectRecordsComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "header", 2)(3, "div", 3)(4, "div", 4)(5, "button", 5);
    \u0275\u0275listener("click", function BusinessProjectRecordsComponent_ng_container_0_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.returnToProjects());
    });
    \u0275\u0275elementStart(6, "mat-icon");
    \u0275\u0275text(7, "arrow_back");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div")(9, "h1", 6);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 7);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(13, "main", 8)(14, "div", 9);
    \u0275\u0275template(15, BusinessProjectRecordsComponent_ng_container_0_Conditional_15_Template, 2, 0, "div", 10)(16, BusinessProjectRecordsComponent_ng_container_0_Conditional_16_Template, 49, 18);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.records.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.records.subtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.loading() ? 15 : 16);
  }
}
var COLLATOR = new Intl.Collator(void 0, { numeric: true, sensitivity: "base" });
var BusinessProjectRecordsComponent = class _BusinessProjectRecordsComponent {
  constructor() {
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._businessService = inject(SmartBusinessService);
    this.projectId = "";
    this.records = signal([]);
    this.loading = signal(true);
    this.sortColumn = signal("updatedAt");
    this.sortDirection = signal("descending");
    this.sortStatusAnnouncement = signal("");
    this.sortedRecords = computed(() => {
      const list = [...this.records()];
      const col = this.sortColumn();
      const dir = this.sortDirection();
      const factor = dir === "ascending" ? 1 : -1;
      return list.sort((a, b) => {
        if (col === "updatedAt") {
          const ta = new Date(a.updatedAt || a.createdAt || 0).getTime();
          const tb = new Date(b.updatedAt || b.createdAt || 0).getTime();
          return factor * (ta - tb);
        }
        if (col === "documents") {
          return factor * ((a.documents?.length || 0) - (b.documents?.length || 0));
        }
        if (col === "members") {
          return factor * ((a.representatives?.length || 0) - (b.representatives?.length || 0));
        }
        if (col === "company") {
          const na = a.company?.legalName || "";
          const nb = b.company?.legalName || "";
          return factor * COLLATOR.compare(na, nb);
        }
        if (col === "status") {
          return factor * COLLATOR.compare(a.status || "", b.status || "");
        }
        if (col === "risk") {
          const rank = { LOW: 1, MEDIUM: 2, HIGH: 3 };
          const ra = rank[a.riskAssessment?.score || "LOW"] || 1;
          const rb = rank[b.riskAssessment?.score || "LOW"] || 1;
          return factor * (ra - rb);
        }
        return 0;
      });
    });
  }
  ngOnInit() {
    this._route.params.subscribe((params) => {
      this.projectId = params["projectId"] || "";
      if (this.projectId) {
        this._loadRecords(this.projectId);
      }
    });
  }
  _loadRecords(projId) {
    this.loading.set(true);
    this._businessService.getCompanyRecords(projId).subscribe({
      next: (list) => {
        this.records.set(list);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }
  toggleSort(column, label) {
    if (this.sortColumn() === column) {
      this.sortDirection.set(this.sortDirection() === "ascending" ? "descending" : "ascending");
    } else {
      this.sortColumn.set(column);
      this.sortDirection.set(column === "updatedAt" ? "descending" : "ascending");
    }
    this.sortStatusAnnouncement.set(`Sorted by ${label}, ${this.sortDirection()}, ${this.records().length} rows`);
  }
  getAriaSort(column) {
    return this.sortColumn() === column ? this.sortDirection() : null;
  }
  openRecord(record) {
    void this._router.navigate(["/smart-business/projects", this.projectId, "records", record._id]);
  }
  returnToProjects() {
    if (this.projectId) {
      void this._router.navigate(["/smart-business/projects", this.projectId]);
      return;
    }
    void this._router.navigate(["/smart-business/projects"]);
  }
  static {
    this.\u0275fac = function BusinessProjectRecordsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BusinessProjectRecordsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BusinessProjectRecordsComponent, selectors: [["business-project-records"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-stone-50", "dark:bg-gray-950"], [1, "border-b", "border-stone-200/90", "bg-white", "px-5", "py-5", "dark:border-gray-800", "dark:bg-gray-900", "md:px-8"], [1, "mx-auto", "flex", "w-full", "max-w-7xl", "items-center", "justify-between"], [1, "flex", "items-center", "gap-3"], ["mat-icon-button", "", 1, "shrink-0", "text-stone-600", "dark:text-stone-300", 3, "click"], [1, "text-xl", "font-bold", "tracking-tight", "text-stone-900", "dark:text-white", "md:text-2xl"], [1, "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "flex", "flex-auto", "flex-col", "px-5", "py-6", "md:px-8"], [1, "mx-auto", "w-full", "max-w-7xl"], [1, "flex", "items-center", "justify-center", "py-20"], ["diameter", "40"], ["role", "status", 1, "sr-status"], [1, "overflow-hidden", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "shadow-xs", "dark:border-gray-800", "dark:bg-gray-900/40"], ["role", "region", "aria-labelledby", "kyb-records-caption", "tabindex", "0", 1, "overflow-x-auto"], [1, "records-table", "w-full", "min-w-[860px]", "text-left", "text-xs"], ["id", "kyb-records-caption", 1, "sr-status"], [1, "border-b", "border-stone-200", "bg-stone-50/70", "text-stone-500", "uppercase", "tracking-wider", "dark:border-gray-800", "dark:bg-gray-800/40", "dark:text-stone-400"], ["scope", "col", 1, "py-3", "px-4"], ["type", "button", 1, "sort-btn", 3, "click"], ["aria-hidden", "true", 1, "sort-icon"], ["scope", "col", 1, "py-3", "px-4", "text-right"], [1, "divide-y", "divide-stone-100", "dark:divide-gray-800"], [1, "cursor-pointer", "transition-colors", "hover:bg-stone-50", "dark:hover:bg-gray-800/40"], ["colspan", "9", 1, "py-12", "px-4", "text-center", "text-xs", "text-stone-400"], [1, "cursor-pointer", "transition-colors", "hover:bg-stone-50", "dark:hover:bg-gray-800/40", 3, "click"], [1, "py-3.5", "px-4"], [1, "font-semibold", "text-stone-900", "dark:text-white"], [1, "text-[10px]", "text-stone-400"], [1, "py-3.5", "px-4", "font-medium", "text-stone-800", "dark:text-stone-200"], [1, "py-3.5", "px-4", "text-stone-600", "dark:text-stone-300"], [1, "rounded", "bg-stone-100", "px-2", "py-0.5", "text-[11px]", "font-medium", "text-stone-700", "dark:bg-gray-800", "dark:text-stone-300"], [1, "rounded-full", "bg-emerald-100", "px-2.5", "py-0.5", "text-[10px]", "font-semibold", "text-emerald-800", "dark:bg-emerald-950/60", "dark:text-emerald-300"], [1, "rounded-full", "bg-amber-100", "px-2.5", "py-0.5", "text-[10px]", "font-semibold", "text-amber-800", "dark:bg-amber-950/60", "dark:text-amber-300"], [1, "rounded-full", "bg-red-100", "px-2.5", "py-0.5", "text-[10px]", "font-semibold", "text-red-800", "dark:bg-red-950/60", "dark:text-red-300"], [1, "rounded-full", "bg-blue-100", "px-2.5", "py-0.5", "text-[10px]", "font-semibold", "text-blue-800", "dark:bg-blue-950/60", "dark:text-blue-300"], [1, "font-semibold", "text-[11px]", 3, "ngClass"], [1, "py-3.5", "px-4", "text-stone-500", "dark:text-stone-400"], [1, "py-3.5", "px-4", "text-right"], ["mat-button", "", 1, "!text-xs", "!text-emerald-600", "dark:!text-emerald-400", "font-semibold"]], template: function BusinessProjectRecordsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, BusinessProjectRecordsComponent_ng_container_0_Template, 17, 3, "ng-container", 0);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      DatePipe,
      RouterModule,
      MatButtonModule,
      MatButton,
      MatIconButton,
      MatIconModule,
      MatIcon,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      TranslocoModule,
      TranslocoDirective
    ], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n.sr-status[_ngcontent-%COMP%] {\n  position: absolute;\n  inline-size: 1px;\n  block-size: 1px;\n  overflow: hidden;\n  clip-path: inset(50%);\n  white-space: nowrap;\n}\n.records-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]:has(> .sort-btn) {\n  padding: 0;\n}\n.records-table[_ngcontent-%COMP%]   .sort-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  inline-size: 100%;\n  min-block-size: 24px;\n  padding: 0.75rem 1rem;\n  border: 0;\n  background: transparent;\n  font: inherit;\n  color: inherit;\n  text-transform: inherit;\n  letter-spacing: inherit;\n  cursor: pointer;\n  text-align: start;\n}\n.records-table[_ngcontent-%COMP%]   .sort-btn[_ngcontent-%COMP%]:hover {\n  color: #1c1917;\n}\n.records-table[_ngcontent-%COMP%]   .sort-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #059669;\n  outline-offset: -2px;\n  border-radius: 6px;\n}\n.records-table[_ngcontent-%COMP%]   .sort-icon[_ngcontent-%COMP%] {\n  display: inline-block;\n  inline-size: 0.5rem;\n  block-size: 0.5rem;\n  opacity: 0.35;\n  border-inline-end: 1.5px solid currentColor;\n  border-block-end: 1.5px solid currentColor;\n  transform: rotate(45deg) translateY(-1px);\n  transition: transform 0.15s ease, opacity 0.15s ease;\n}\n.records-table[_ngcontent-%COMP%]   th[aria-sort=ascending][_ngcontent-%COMP%]   .sort-icon[_ngcontent-%COMP%] {\n  opacity: 1;\n  color: #059669;\n  transform: rotate(-135deg) translateY(-1px);\n}\n.records-table[_ngcontent-%COMP%]   th[aria-sort=descending][_ngcontent-%COMP%]   .sort-icon[_ngcontent-%COMP%] {\n  opacity: 1;\n  color: #059669;\n  transform: rotate(45deg) translateY(-1px);\n}\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   .records-table[_ngcontent-%COMP%]   .sort-btn[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .records-table[_ngcontent-%COMP%]   .sort-btn[_ngcontent-%COMP%]:hover {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .records-table[_ngcontent-%COMP%]   .sort-btn[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .records-table[_ngcontent-%COMP%]   .sort-btn[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #34d399;\n}\n.dark[_nghost-%COMP%]   .records-table[_ngcontent-%COMP%]   th[aria-sort=ascending][_ngcontent-%COMP%]   .sort-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .records-table[_ngcontent-%COMP%]   th[aria-sort=ascending][_ngcontent-%COMP%]   .sort-icon[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .records-table[_ngcontent-%COMP%]   th[aria-sort=descending][_ngcontent-%COMP%]   .sort-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .records-table[_ngcontent-%COMP%]   th[aria-sort=descending][_ngcontent-%COMP%]   .sort-icon[_ngcontent-%COMP%] {\n  color: #34d399;\n}\n/*# sourceMappingURL=business-project-records.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BusinessProjectRecordsComponent, [{
    type: Component,
    args: [{ selector: "business-project-records", standalone: true, imports: [
      CommonModule,
      RouterModule,
      MatButtonModule,
      MatIconModule,
      MatProgressSpinnerModule,
      TranslocoModule
    ], template: `<ng-container *transloco="let t">
    <div class="flex min-h-screen min-w-0 flex-auto flex-col bg-stone-50 dark:bg-gray-950">
        <header class="border-b border-stone-200/90 bg-white px-5 py-5 dark:border-gray-800 dark:bg-gray-900 md:px-8">
            <div class="mx-auto flex w-full max-w-7xl items-center justify-between">
                <div class="flex items-center gap-3">
                    <button mat-icon-button (click)="returnToProjects()" class="shrink-0 text-stone-600 dark:text-stone-300">
                        <mat-icon>arrow_back</mat-icon>
                    </button>
                    <div>
                        <h1 class="text-xl font-bold tracking-tight text-stone-900 dark:text-white md:text-2xl">
                            {{ t('smartBusiness.records.title') }}
                        </h1>
                        <p class="text-xs text-stone-500 dark:text-stone-400">
                            {{ t('smartBusiness.records.subtitle') }}
                        </p>
                    </div>
                </div>
            </div>
        </header>

        <main class="flex flex-auto flex-col px-5 py-6 md:px-8">
            <div class="mx-auto w-full max-w-7xl">
                @if (loading()) {
                    <div class="flex items-center justify-center py-20">
                        <mat-spinner diameter="40"></mat-spinner>
                    </div>
                } @else {
                    <div role="status" class="sr-status">{{ sortStatusAnnouncement() }}</div>
                    <div class="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-xs dark:border-gray-800 dark:bg-gray-900/40">
                        <div class="overflow-x-auto" role="region" aria-labelledby="kyb-records-caption" tabindex="0">
                            <table class="records-table w-full min-w-[860px] text-left text-xs">
                                <caption id="kyb-records-caption" class="sr-status">
                                    {{ t('smartBusiness.records.title') }}
                                </caption>
                                <thead class="border-b border-stone-200 bg-stone-50/70 text-stone-500 uppercase tracking-wider dark:border-gray-800 dark:bg-gray-800/40 dark:text-stone-400">
                                    <tr>
                                        <th scope="col" class="py-3 px-4" [attr.aria-sort]="getAriaSort('company')">
                                            <button type="button" class="sort-btn" (click)="toggleSort('company', t('smartBusiness.records.colCompany'))">
                                                <span>{{ t('smartBusiness.records.colCompany') }}</span>
                                                <span class="sort-icon" aria-hidden="true"></span>
                                            </button>
                                        </th>
                                        <th scope="col" class="py-3 px-4">{{ t('smartBusiness.records.colTaxId') }}</th>
                                        <th scope="col" class="py-3 px-4">{{ t('smartBusiness.records.colCountryType') }}</th>
                                        <th scope="col" class="py-3 px-4" [attr.aria-sort]="getAriaSort('documents')">
                                            <button type="button" class="sort-btn" (click)="toggleSort('documents', t('smartBusiness.records.colDocuments'))">
                                                <span>{{ t('smartBusiness.records.colDocuments') }}</span>
                                                <span class="sort-icon" aria-hidden="true"></span>
                                            </button>
                                        </th>
                                        <th scope="col" class="py-3 px-4" [attr.aria-sort]="getAriaSort('members')">
                                            <button type="button" class="sort-btn" (click)="toggleSort('members', t('smartBusiness.records.colMembers'))">
                                                <span>{{ t('smartBusiness.records.colMembers') }}</span>
                                                <span class="sort-icon" aria-hidden="true"></span>
                                            </button>
                                        </th>
                                        <th scope="col" class="py-3 px-4" [attr.aria-sort]="getAriaSort('status')">
                                            <button type="button" class="sort-btn" (click)="toggleSort('status', t('smartBusiness.records.colStatus'))">
                                                <span>{{ t('smartBusiness.records.colStatus') }}</span>
                                                <span class="sort-icon" aria-hidden="true"></span>
                                            </button>
                                        </th>
                                        <th scope="col" class="py-3 px-4" [attr.aria-sort]="getAriaSort('risk')">
                                            <button type="button" class="sort-btn" (click)="toggleSort('risk', t('smartBusiness.records.colRisk'))">
                                                <span>{{ t('smartBusiness.records.colRisk') }}</span>
                                                <span class="sort-icon" aria-hidden="true"></span>
                                            </button>
                                        </th>
                                        <th scope="col" class="py-3 px-4" [attr.aria-sort]="getAriaSort('updatedAt')">
                                            <button type="button" class="sort-btn" (click)="toggleSort('updatedAt', t('smartBusiness.records.colUpdated') || 'Last Activity')">
                                                <span>{{ t('smartBusiness.records.colUpdated') || 'Last Activity' }}</span>
                                                <span class="sort-icon" aria-hidden="true"></span>
                                            </button>
                                        </th>
                                        <th scope="col" class="py-3 px-4 text-right">{{ t('smartBusiness.records.colAction') }}</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-stone-100 dark:divide-gray-800">
                                    @if (!sortedRecords().length) {
                                        <tr>
                                            <td colspan="9" class="py-12 px-4 text-center text-xs text-stone-400">
                                                {{ t('smartBusiness.records.emptyState') || 'No corporate dossiers registered yet.' }}
                                            </td>
                                        </tr>
                                    }
                                    @for (rec of sortedRecords(); track rec._id) {
                                        <tr (click)="openRecord(rec)" class="cursor-pointer transition-colors hover:bg-stone-50 dark:hover:bg-gray-800/40">
                                            <td class="py-3.5 px-4">
                                                <p class="font-semibold text-stone-900 dark:text-white">
                                                    {{ rec.company?.legalName || t('smartBusiness.common.inProgress') }}
                                                </p>
                                                <span class="text-[10px] text-stone-400">{{ rec.company?.email || ('ID: ' + rec._id.slice(-8)) }}</span>
                                            </td>
                                            <td class="py-3.5 px-4 font-medium text-stone-800 dark:text-stone-200">
                                                @if (rec.company?.taxId) {
                                                    {{ rec.company?.checkDigit ? rec.company?.taxId + '-' + rec.company?.checkDigit : rec.company?.taxId }}
                                                } @else {
                                                    \u2014
                                                }
                                            </td>
                                            <td class="py-3.5 px-4 text-stone-600 dark:text-stone-300">
                                                {{ rec.company?.country || 'CO' }} \u2022 {{ rec.company?.entityType || 'SAS' }}
                                            </td>
                                            <td class="py-3.5 px-4">
                                                <span class="rounded bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-700 dark:bg-gray-800 dark:text-stone-300">
                                                    {{ t('smartBusiness.records.docsCount', { count: rec.documents?.length || 0 }) }}
                                                </span>
                                            </td>
                                            <td class="py-3.5 px-4">
                                                <span class="rounded bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-700 dark:bg-gray-800 dark:text-stone-300">
                                                    {{ t('smartBusiness.records.membersCount', { count: rec.representatives?.length || 0 }) }}
                                                </span>
                                            </td>
                                            <td class="py-3.5 px-4">
                                                @if (rec.status === 'COMPLETED') {
                                                    <span class="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                                                        {{ t('smartBusiness.common.verified') }}
                                                    </span>
                                                } @else if (rec.status === 'NEEDS_MANUAL_REVIEW') {
                                                    <span class="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                                                        {{ t('smartBusiness.common.manualReview') }}
                                                    </span>
                                                } @else if (rec.status === 'REJECTED') {
                                                    <span class="rounded-full bg-red-100 px-2.5 py-0.5 text-[10px] font-semibold text-red-800 dark:bg-red-950/60 dark:text-red-300">
                                                        {{ t('smartBusiness.common.rejected') }}
                                                    </span>
                                                } @else {
                                                    <span class="rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-semibold text-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
                                                        {{ t('smartBusiness.common.inProgress') }}
                                                    </span>
                                                }
                                            </td>
                                            <td class="py-3.5 px-4">
                                                <span
                                                    class="font-semibold text-[11px]"
                                                    [ngClass]="{
                                                        'text-emerald-600 dark:text-emerald-400': rec.riskAssessment?.score === 'LOW',
                                                        'text-amber-600 dark:text-amber-400': rec.riskAssessment?.score === 'MEDIUM',
                                                        'text-red-600 dark:text-red-400': rec.riskAssessment?.score === 'HIGH'
                                                    }"
                                                >
                                                    {{ rec.riskAssessment?.score || t('smartBusiness.common.low') }}
                                                </span>
                                            </td>
                                            <td class="py-3.5 px-4 text-stone-500 dark:text-stone-400">
                                                <time [attr.datetime]="rec.updatedAt || rec.createdAt">
                                                    {{ (rec.updatedAt || rec.createdAt) | date:'short' }}
                                                </time>
                                            </td>
                                            <td class="py-3.5 px-4 text-right">
                                                <button mat-button class="!text-xs !text-emerald-600 dark:!text-emerald-400 font-semibold">
                                                    {{ t('smartBusiness.records.viewDetail') }}
                                                </button>
                                            </td>
                                        </tr>
                                    }
                                </tbody>
                            </table>
                        </div>
                    </div>
                }
            </div>
        </main>
    </div>
</ng-container>
`, styles: ["/* src/app/modules/smart-business/projects/project-records/business-project-records.component.scss */\n:host {\n  display: block;\n  width: 100%;\n}\n.sr-status {\n  position: absolute;\n  inline-size: 1px;\n  block-size: 1px;\n  overflow: hidden;\n  clip-path: inset(50%);\n  white-space: nowrap;\n}\n.records-table th:has(> .sort-btn) {\n  padding: 0;\n}\n.records-table .sort-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  inline-size: 100%;\n  min-block-size: 24px;\n  padding: 0.75rem 1rem;\n  border: 0;\n  background: transparent;\n  font: inherit;\n  color: inherit;\n  text-transform: inherit;\n  letter-spacing: inherit;\n  cursor: pointer;\n  text-align: start;\n}\n.records-table .sort-btn:hover {\n  color: #1c1917;\n}\n.records-table .sort-btn:focus-visible {\n  outline: 2px solid #059669;\n  outline-offset: -2px;\n  border-radius: 6px;\n}\n.records-table .sort-icon {\n  display: inline-block;\n  inline-size: 0.5rem;\n  block-size: 0.5rem;\n  opacity: 0.35;\n  border-inline-end: 1.5px solid currentColor;\n  border-block-end: 1.5px solid currentColor;\n  transform: rotate(45deg) translateY(-1px);\n  transition: transform 0.15s ease, opacity 0.15s ease;\n}\n.records-table th[aria-sort=ascending] .sort-icon {\n  opacity: 1;\n  color: #059669;\n  transform: rotate(-135deg) translateY(-1px);\n}\n.records-table th[aria-sort=descending] .sort-icon {\n  opacity: 1;\n  color: #059669;\n  transform: rotate(45deg) translateY(-1px);\n}\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) .records-table .sort-btn:hover {\n  color: #f8fafc;\n}\n:host-context(.dark) .records-table .sort-btn:focus-visible {\n  outline-color: #34d399;\n}\n:host-context(.dark) .records-table th[aria-sort=ascending] .sort-icon,\n:host-context(.dark) .records-table th[aria-sort=descending] .sort-icon {\n  color: #34d399;\n}\n/*# sourceMappingURL=business-project-records.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BusinessProjectRecordsComponent, { className: "BusinessProjectRecordsComponent", filePath: "src/app/modules/smart-business/projects/project-records/business-project-records.component.ts", lineNumber: 30 });
})();
export {
  BusinessProjectRecordsComponent
};
//# sourceMappingURL=chunk-ZJEMMPUC.js.map
