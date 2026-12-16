import {
  computeVerificationChecks,
  extractRiskSignals,
  formatRelativeTimestamp,
  resolveEnrolleeDocumentTag,
  resolveEnrolleeEmail,
  resolveEnrolleeHeadline,
  resolveEnrolleeInitials,
  resolveEnrolleeName,
  resolveEnrolleePhone,
  resolveStatusTone,
  summarizeFunnelMetrics
} from "./chunk-DZW5ILS6.js";
import {
  SmartEnrollProjectsService
} from "./chunk-ASYDYSIP.js";
import {
  enrollmentSegment,
  readEnrollmentClient
} from "./chunk-56U3HFSP.js";
import {
  isFaceNoStorage,
  isFacePurged,
  pickEnrollmentFaceMedia
} from "./chunk-X2HAE4SE.js";
import {
  isNumericStepValue
} from "./chunk-H3FBMRRA.js";
import {
  MatDateRangeInput,
  MatDateRangePicker,
  MatDatepickerModule,
  MatDatepickerToggle,
  MatEndDate,
  MatStartDate
} from "./chunk-EJ4Z5QCD.js";
import {
  DateTime
} from "./chunk-KEGR3TMU.js";
import "./chunk-UNVOLIH7.js";
import "./chunk-SQ3TT54P.js";
import "./chunk-FQKE4M5F.js";
import {
  MatTooltip,
  MatTooltipModule
} from "./chunk-OF3FUPUM.js";
import {
  MatInputModule
} from "./chunk-J2FMUI47.js";
import "./chunk-K65S2TGO.js";
import "./chunk-7F66QTAM.js";
import "./chunk-BTYSPUED.js";
import {
  MatFormField,
  MatFormFieldModule,
  MatLabel,
  MatSuffix
} from "./chunk-IA6ACO6P.js";
import "./chunk-UEDUUJ4L.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-QDSYXO72.js";
import "./chunk-HO2MG2BD.js";
import {
  StaffPermissionService
} from "./chunk-D2LQ7SSP.js";
import "./chunk-VSMCVSAC.js";
import {
  isSafeRasterImageDataUrl
} from "./chunk-M3252ONK.js";
import "./chunk-VI4P22AJ.js";
import "./chunk-QVB4GSRH.js";
import {
  MatButtonModule
} from "./chunk-ZL5LUXBN.js";
import "./chunk-ZYJCHLOK.js";
import "./chunk-5ZLMNQ7X.js";
import "./chunk-HLKARXJJ.js";
import {
  DefaultValueAccessor,
  FormControl,
  FormControlDirective,
  FormsModule,
  MaxLengthValidator,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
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
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  CommonModule,
  Component,
  DomSanitizer,
  HostListener,
  NgClass,
  ViewChild,
  catchError,
  computed,
  concatMap,
  finalize,
  from,
  inject,
  of,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵqueryRefresh,
  ɵɵreadContextLet,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstoreLet,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuery
} from "./chunk-QFOMXKRG.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/projects/project-records/project-records-export.util.ts
var FORMULA_LEADING_CHARS = /^[=+\-@\t\r]/;
function sanitizeCsvCell(value) {
  if (value === null || value === void 0)
    return "";
  let str = String(value).replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  if (FORMULA_LEADING_CHARS.test(str)) {
    str = `'${str}`;
  }
  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}
var CSV_HEADERS = [
  "Record ID",
  "Name",
  "Email",
  "Phone",
  "Document Type",
  "Document Number",
  "Country",
  "Status",
  "Step",
  "Progress %",
  "Liveness %",
  "Face Match %",
  "HumanID Issued",
  "Signals",
  "Created At",
  "Notes"
];
function buildRecordsCsv(rows) {
  const lines = [CSV_HEADERS.map(sanitizeCsvCell).join(",")];
  for (const row of rows) {
    const checks = computeVerificationChecks(row);
    const docTag = resolveEnrolleeDocumentTag(row);
    const signals = extractRiskSignals(row, checks).map((s) => s.code).join("; ");
    const cells = [
      row._id ?? "",
      resolveEnrolleeName(row) ?? "",
      resolveEnrolleeEmail(row) ?? "",
      resolveEnrolleePhone(row) ?? "",
      docTag?.docType ?? "",
      docTag?.docNumber ?? "",
      docTag?.country ?? "",
      row.status ?? "",
      row.currentStep ?? "",
      `${checks.progressPercent}%`,
      checks.livenessPercent !== null ? `${checks.livenessPercent}%` : "",
      checks.comparePercent !== null ? `${checks.comparePercent}%` : "",
      checks.humanIdIssued ? "Yes" : "No",
      signals,
      row.createdAt ?? "",
      row.notes ?? ""
    ];
    lines.push(cells.map(sanitizeCsvCell).join(","));
  }
  return `\uFEFF${lines.join("\r\n")}\r
`;
}
function buildRecordsCsvFilename(projectName, dateIso) {
  const slug = (projectName || "smart-enroll").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);
  const stamp = (dateIso || (/* @__PURE__ */ new Date()).toISOString()).slice(0, 10);
  return `${slug || "smart-enroll"}-records-${stamp}.csv`;
}
function triggerBlobDownload(blob, filename) {
  if (typeof document === "undefined" || typeof URL === "undefined")
    return;
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = "noopener";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1e3);
}

// src/app/modules/smart-enroll/projects/project-records/project-records.component.ts
var _c0 = ["reviewDialog"];
var _c1 = ["searchField"];
var _c2 = (a0) => ["/smart-enroll/projects", a0];
var _c3 = (a0) => ({ inProgress: a0 });
var _c4 = (a0, a1, a2) => ({ start: a0, end: a1, total: a2 });
var _c5 = (a0, a1) => ["/smart-enroll/projects", a0, "records", a1];
var _c6 = (a0) => ({ number: a0 });
var _c7 = (a0) => ({ count: a0 });
var _forTrack0 = ($index, $item) => $item.row._id;
var _forTrack1 = ($index, $item) => $item.key;
var _forTrack2 = ($index, $item) => $item.code;
function ProjectRecordsComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.funnelMetrics().total, " ");
  }
}
function ProjectRecordsComponent_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 87);
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_47_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.exportFilteredCsv());
    });
    \u0275\u0275elementStart(1, "mat-icon", 26);
    \u0275\u0275text(2, "download");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.exportingCsv());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.exportingCsv() ? \u0275\u0275pipeBind1(5, 2, "smartEnrollProjects.records.exportingCsv") : \u0275\u0275pipeBind1(6, 4, "smartEnrollProjects.records.exportCsv"), " ");
  }
}
function ProjectRecordsComponent_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 88)(1, "mat-icon", 89);
    \u0275\u0275text(2, "share");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 90)(7, "div", 91)(8, "p", 92);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 93);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 94)(15, "span", 95);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 96)(18, "button", 97);
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_48_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.copyLiveUrl());
    });
    \u0275\u0275elementStart(19, "mat-icon", 98);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span");
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "transloco");
    \u0275\u0275pipe(24, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "button", 99);
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_48_Template_button_click_25_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openLiveUrl());
    });
    \u0275\u0275elementStart(26, "mat-icon", 98);
    \u0275\u0275text(27, "open_in_new");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span");
    \u0275\u0275text(29);
    \u0275\u0275pipe(30, "transloco");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 7, "smartEnrollProjects.records.shareLink"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 9, "smartEnrollProjects.records.shareLinkTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 11, "smartEnrollProjects.records.shareLinkSubtitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx, " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.copiedLiveLink() ? "check" : "content_copy", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.copiedLiveLink() ? \u0275\u0275pipeBind1(23, 13, "smartEnrollProjects.records.copied") : \u0275\u0275pipeBind1(24, 15, "smartEnrollProjects.records.copyLink"), " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(30, 17, "smartEnrollProjects.records.openLive"));
  }
}
function ProjectRecordsComponent_For_58_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 101);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tab_r6 = \u0275\u0275nextContext().$implicit;
    const count_r7 = \u0275\u0275readContextLet(0);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.statusFilter() === tab_r6 ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", count_r7, " ");
  }
}
function ProjectRecordsComponent_For_58_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "button", 100);
    \u0275\u0275listener("click", function ProjectRecordsComponent_For_58_Template_button_click_1_listener() {
      const tab_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onStatusChange(tab_r6));
    });
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, ProjectRecordsComponent_For_58_Conditional_6_Template, 2, 2, "span", 101);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tab_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    const count_r8 = \u0275\u0275storeLet(ctx_r1.tabCount(tab_r6));
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-selected", ctx_r1.statusFilter() === tab_r6);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", tab_r6 === "all" ? \u0275\u0275pipeBind1(4, 4, "smartEnrollProjects.records.tabAll") : \u0275\u0275pipeBind1(5, 6, "smartEnrollProjects.status." + tab_r6), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(count_r8 !== null ? 6 : -1);
  }
}
function ProjectRecordsComponent_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "mat-icon", 26);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const toast_r9 = ctx;
    \u0275\u0275property("ngClass", toast_r9.tone === "error" ? "border-rose-200/90 bg-gradient-to-r from-rose-50 via-white to-indigo-50/70 text-rose-900 dark:border-rose-900/70 dark:from-rose-950/90 dark:via-gray-900 dark:to-indigo-950/80 dark:text-rose-100" : toast_r9.tone === "success" ? "border-emerald-200/90 bg-gradient-to-r from-emerald-50 via-teal-50/80 to-white text-emerald-950 dark:border-emerald-800/70 dark:from-emerald-950/90 dark:via-gray-900 dark:to-teal-950/80 dark:text-emerald-100" : "border-indigo-200/90 bg-gradient-to-r from-indigo-50 via-blue-50/80 to-white text-indigo-950 dark:border-indigo-800/70 dark:from-indigo-950/90 dark:via-gray-900 dark:to-blue-950/80 dark:text-indigo-100");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", toast_r9.tone === "error" ? "error_outline" : toast_r9.tone === "success" ? "check_circle" : "info", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(toast_r9.text);
  }
}
function ProjectRecordsComponent_Conditional_107_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 102);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_107_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearSearch());
    });
    \u0275\u0275elementStart(2, "mat-icon", 98);
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "smartEnrollProjects.clearFilters"));
  }
}
function ProjectRecordsComponent_Conditional_108_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "kbd", 51);
    \u0275\u0275text(1, " / ");
    \u0275\u0275elementEnd();
  }
}
function ProjectRecordsComponent_For_113_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 54);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r11 = ctx.$implicit;
    \u0275\u0275property("value", option_r11);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "smartEnrollProjects.step." + option_r11), " ");
  }
}
function ProjectRecordsComponent_For_133_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 103);
    \u0275\u0275listener("click", function ProjectRecordsComponent_For_133_Template_button_click_0_listener() {
      const preset_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onDatePresetChange(preset_r13));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const preset_r13 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.datePreset() === preset_r13 ? "bg-stone-900 text-white shadow-xs dark:bg-white dark:text-stone-900" : "bg-stone-100/90 text-stone-600 hover:bg-stone-200/80 hover:text-stone-900 dark:bg-gray-800/90 dark:text-stone-300 dark:hover:bg-gray-700 dark:hover:text-white");
    \u0275\u0275attribute("aria-pressed", ctx_r1.datePreset() === preset_r13);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, "smartEnrollProjects.datePreset." + preset_r13), " ");
  }
}
function ProjectRecordsComponent_Conditional_134_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-form-field", 61)(1, "mat-label");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-date-range-input", 104)(5, "input", 105);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275listener("dateChange", function ProjectRecordsComponent_Conditional_134_Template_input_dateChange_5_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCustomRangeChange());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "input", 106);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275listener("dateChange", function ProjectRecordsComponent_Conditional_134_Template_input_dateChange_7_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCustomRangeChange());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275element(9, "mat-datepicker-toggle", 107)(10, "mat-date-range-picker", null, 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const picker_r15 = \u0275\u0275reference(11);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 7, "smartEnrollProjects.dateRange"));
    \u0275\u0275advance(2);
    \u0275\u0275property("rangePicker", picker_r15);
    \u0275\u0275advance();
    \u0275\u0275property("formControl", ctx_r1.rangeStart)("placeholder", \u0275\u0275pipeBind1(6, 9, "smartEnrollProjects.dateStart"));
    \u0275\u0275advance(2);
    \u0275\u0275property("formControl", ctx_r1.rangeEnd)("placeholder", \u0275\u0275pipeBind1(8, 11, "smartEnrollProjects.dateEnd"));
    \u0275\u0275advance(2);
    \u0275\u0275property("for", picker_r15);
  }
}
function ProjectRecordsComponent_Conditional_148_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 108);
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_148_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearFilters());
    });
    \u0275\u0275elementStart(1, "mat-icon", 98);
    \u0275\u0275text(2, "filter_alt_off");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(5, 2, "smartEnrollProjects.clearFilters"), " (", ctx_r1.activeFilterCount(), ")");
  }
}
function ProjectRecordsComponent_Conditional_149_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 65)(1, "div", 109)(2, "mat-icon", 110);
    \u0275\u0275text(3, "error_outline");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 111);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 1, ctx_r1.errorKey()));
  }
}
function ProjectRecordsComponent_Conditional_150_Conditional_0_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 115);
    \u0275\u0275element(1, "div", 116);
    \u0275\u0275elementStart(2, "div", 117);
    \u0275\u0275element(3, "div", 118)(4, "div", 119);
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "div", 120)(6, "div", 121)(7, "div", 122);
    \u0275\u0275elementEnd();
  }
}
function ProjectRecordsComponent_Conditional_150_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 112)(1, "div", 114);
    \u0275\u0275repeaterCreate(2, ProjectRecordsComponent_Conditional_150_Conditional_0_For_3_Template, 8, 0, "div", 115, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.skeletonRows);
  }
}
function ProjectRecordsComponent_Conditional_150_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 123)(1, "div", 124);
    \u0275\u0275element(2, "div", 125)(3, "div", 126);
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "div", 127)(5, "div", 128)(6, "div", 129)(7, "div", 130);
    \u0275\u0275elementStart(8, "div", 131);
    \u0275\u0275element(9, "div", 132)(10, "div", 133);
    \u0275\u0275elementEnd()();
  }
}
function ProjectRecordsComponent_Conditional_150_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 113);
    \u0275\u0275repeaterCreate(1, ProjectRecordsComponent_Conditional_150_Conditional_1_For_2_Template, 11, 0, "div", 123, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.skeletonRows);
  }
}
function ProjectRecordsComponent_Conditional_150_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ProjectRecordsComponent_Conditional_150_Conditional_0_Template, 4, 0, "div", 112)(1, ProjectRecordsComponent_Conditional_150_Conditional_1_Template, 3, 0, "div", 113);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.viewMode() === "table" ? 0 : 1);
  }
}
function ProjectRecordsComponent_Conditional_151_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 138);
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_151_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.clearFilters());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartEnrollProjects.clearFilters"), " ");
  }
}
function ProjectRecordsComponent_Conditional_151_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 66)(1, "div", 134)(2, "mat-icon", 135);
    \u0275\u0275text(3, "person_search");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 136);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, ProjectRecordsComponent_Conditional_151_Conditional_7_Template, 3, 3, "button", 137);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 2, "smartEnrollProjects.recordsEmpty"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.activeFilterCount() > 0 ? 7 : -1);
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 166);
  }
  if (rf & 2) {
    const item_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", item_r21.avatarSrc, \u0275\u0275sanitizeUrl);
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 167);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275element(2, "mat-icon", 191);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(1, 2, item_r21.purged ? "smartEnrollProjects.retentionPurgedTooltip" : "smartEnrollProjects.retentionNoStorageTooltip"));
    \u0275\u0275advance(2);
    \u0275\u0275property("svgIcon", item_r21.purged ? "heroicons_outline:trash" : "heroicons_outline:shield-check");
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 168);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r21.initials, " ");
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 172);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r21.headline.secondary);
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 173);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r21.docTag.label, " ");
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, ctx), " ");
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    let tmp_16_0;
    const item_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", (tmp_16_0 = item_r21.row.status) !== null && tmp_16_0 !== void 0 ? tmp_16_0 : "\u2014", " ");
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 178);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275elementStart(2, "mat-icon", 192);
    \u0275\u0275text(3, "verified_user");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " HumanID ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(1, 1, "smartEnrollProjects.records.humanIdIssuedTooltip"));
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_27_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 193)(1, "mat-icon", 194);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const sig_r22 = ctx.$implicit;
    \u0275\u0275property("ngClass", sig_r22.chipClass);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(sig_r22.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 3, sig_r22.labelKey, sig_r22.params));
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 175);
    \u0275\u0275repeaterCreate(1, ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_27_For_2_Template, 6, 6, "span", 193, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(item_r21.signals.slice(0, 2));
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_For_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 182);
  }
  if (rf & 2) {
    const stage_r23 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngClass", ctx_r1.stageSegmentClass(stage_r23.state));
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_37_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementStart(3, "strong", 195);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r21 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "smartEnrollProjects.records.livenessShort"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", item_r21.checks.livenessPercent, "%");
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_37_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementStart(3, "strong", 195);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r21 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "smartEnrollProjects.records.matchShort"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", item_r21.checks.comparePercent, "%");
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 184);
    \u0275\u0275template(1, ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_37_Conditional_1_Template, 5, 4, "span")(2, ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_37_Conditional_2_Template, 5, 4, "span");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r21.checks.livenessPercent !== null ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r21.checks.comparePercent !== null ? 2 : -1);
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, ctx), " ");
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    const item_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, "smartEnrollProjects.step.stepNumber", \u0275\u0275pureFunction1(4, _c6, item_r21.row.currentStep)), " ");
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const item_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", item_r21.row.currentStep, " ");
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "tr", 161);
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Template_tr_click_1_listener($event) {
      const item_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onRowClick(item_r21, $event));
    })("dblclick", function ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Template_tr_dblclick_1_listener() {
      const item_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onRowDoubleClick(item_r21));
    });
    \u0275\u0275elementStart(2, "td", 162)(3, "input", 163);
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Template_input_click_3_listener($event) {
      \u0275\u0275restoreView(_r20);
      return \u0275\u0275resetView($event.stopPropagation());
    })("change", function ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Template_input_change_3_listener($event) {
      const item_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleRowSelection(item_r21.row._id, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "td", 164);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementStart(6, "div", 13)(7, "div", 165);
    \u0275\u0275template(8, ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_8_Template, 1, 1, "img", 166)(9, ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_9_Template, 3, 4, "div", 167)(10, ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_10_Template, 2, 1, "div", 168);
    \u0275\u0275element(11, "span", 169);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 16)(13, "a", 170);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 171);
    \u0275\u0275template(16, ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_16_Template, 2, 1, "span", 172)(17, ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_17_Template, 2, 1, "span", 173);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(18, "td");
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275elementStart(20, "div", 174)(21, "div", 175)(22, "span", 176);
    \u0275\u0275element(23, "span", 177);
    \u0275\u0275template(24, ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_24_Template, 2, 3)(25, ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_25_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(26, ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_26_Template, 5, 3, "span", 178);
    \u0275\u0275elementEnd();
    \u0275\u0275template(27, ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_27_Template, 3, 0, "div", 175);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "td");
    \u0275\u0275pipe(29, "transloco");
    \u0275\u0275elementStart(30, "div", 179)(31, "div", 180)(32, "div", 181);
    \u0275\u0275repeaterCreate(33, ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_For_34_Template, 1, 1, "span", 182, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "span", 183);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(37, ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_37_Template, 3, 2, "div", 184);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "td");
    \u0275\u0275pipe(39, "transloco");
    \u0275\u0275elementStart(40, "span", 185);
    \u0275\u0275template(41, ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_41_Template, 2, 3)(42, ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_42_Template, 2, 6)(43, ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Conditional_43_Template, 1, 1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "td", 186);
    \u0275\u0275pipe(45, "transloco");
    \u0275\u0275text(46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "td", 187);
    \u0275\u0275pipe(48, "transloco");
    \u0275\u0275elementStart(49, "time", 188);
    \u0275\u0275text(50);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(51, "td", 189)(52, "a", 190);
    \u0275\u0275pipe(53, "transloco");
    \u0275\u0275elementStart(54, "mat-icon", 26);
    \u0275\u0275text(55, "arrow_forward");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_14_0;
    let tmp_29_0;
    let tmp_38_0;
    const item_r21 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    const isSelected_r24 = ((tmp_14_0 = ctx_r1.selectedEnriched()) == null ? null : tmp_14_0.row._id) === item_r21.row._id;
    \u0275\u0275advance();
    \u0275\u0275classProp("is-selected", isSelected_r24);
    \u0275\u0275property("ngClass", isSelected_r24 ? "bg-zinc-50/90 dark:bg-zinc-800/50" : "hover:bg-zinc-50/70 dark:hover:bg-zinc-800/35");
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r1.isRowChecked(item_r21.row._id));
    \u0275\u0275attribute("aria-label", item_r21.headline.primary);
    \u0275\u0275advance();
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(5, 32, "smartEnrollProjects.records.colEnrollee"));
    \u0275\u0275advance(4);
    \u0275\u0275conditional(item_r21.avatarSrc ? 8 : item_r21.noStorage || item_r21.purged ? 9 : 10);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", item_r21.tone.dotClass);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction2(46, _c5, ctx_r1.projectId, item_r21.row._id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r21.headline.primary, " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(item_r21.headline.secondary ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r21.docTag ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(19, 34, "smartEnrollProjects.colStatus"));
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", item_r21.tone.pillClass);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", item_r21.tone.dotClass);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_29_0 = ctx_r1.statusLabelKey(item_r21.row.status)) ? 24 : 25, tmp_29_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(item_r21.checks.humanIdIssued ? 26 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r21.signals.length > 0 ? 27 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(29, 36, "smartEnrollProjects.records.colVerification"));
    \u0275\u0275advance(2);
    \u0275\u0275property("matTooltip", ctx_r1.stageTooltip(item_r21.checks));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(item_r21.checks.stages);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", item_r21.checks.progressPercent, "% ");
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r21.checks.livenessPercent !== null || item_r21.checks.comparePercent !== null ? 37 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(39, 38, "smartEnrollProjects.colStep"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_38_0 = ctx_r1.stepLabelKey(item_r21.row.currentStep)) ? 41 : ctx_r1.isNumericStep(item_r21.row.currentStep) ? 42 : 43, tmp_38_0);
    \u0275\u0275advance(3);
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(45, 40, "smartEnrollProjects.colPhone"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", item_r21.phone || "\u2014", " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(48, 42, "smartEnrollProjects.colCreated"));
    \u0275\u0275advance(2);
    \u0275\u0275property("title", item_r21.exactCreated);
    \u0275\u0275attribute("datetime", item_r21.row.createdAt);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r21.relativeCreated, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction2(49, _c5, ctx_r1.projectId, item_r21.row._id));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(53, 44, "smartEnrollProjects.records.openRecord"));
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 139)(1, "div", 149)(2, "table", 150)(3, "caption", 151);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "thead")(7, "tr")(8, "th", 152)(9, "input", 153);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275listener("change", function ProjectRecordsComponent_Conditional_152_Conditional_0_Template_input_change_9_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleSelectAllOnPage());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "th", 154);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 154)(15, "button", 155);
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_152_Conditional_0_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleSort("status"));
    });
    \u0275\u0275elementStart(16, "span");
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "mat-icon", 156);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "th", 154);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "th", 154);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "th", 157);
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "th", 154)(31, "button", 155);
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_152_Conditional_0_Template_button_click_31_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleSort("createdAt"));
    });
    \u0275\u0275elementStart(32, "span");
    \u0275\u0275text(33);
    \u0275\u0275pipe(34, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "mat-icon", 156);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(37, "th", 158)(38, "span", 159);
    \u0275\u0275text(39);
    \u0275\u0275pipe(40, "transloco");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(41, "tbody");
    \u0275\u0275repeaterCreate(42, ProjectRecordsComponent_Conditional_152_Conditional_0_For_43_Template, 56, 52, "tr", 160, _forTrack0);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", ctx_r1.projectName() ? ctx_r1.projectName() + " \u2014 " : "", "", \u0275\u0275pipeBind1(5, 20, "smartEnrollProjects.recordsTitle"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("checked", ctx_r1.allOnPageSelected())("indeterminate", ctx_r1.someOnPageSelected());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(10, 22, "smartEnrollProjects.records.selectAllPage"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 24, "smartEnrollProjects.records.colEnrollee"));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-sort", ctx_r1.ariaSortFor("status"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 26, "smartEnrollProjects.colStatus"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("opacity-40", ctx_r1.sortField() !== "status");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.sortField() === "status" && ctx_r1.sortDirection() === "asc" ? "arrow_upward" : "arrow_downward", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(23, 28, "smartEnrollProjects.records.colVerification"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(26, 30, "smartEnrollProjects.colStep"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(29, 32, "smartEnrollProjects.colPhone"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-sort", ctx_r1.ariaSortFor("createdAt"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(34, 34, "smartEnrollProjects.colCreated"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("opacity-40", ctx_r1.sortField() !== "createdAt");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.sortField() === "createdAt" && ctx_r1.sortDirection() === "asc" ? "arrow_upward" : "arrow_downward", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(40, 36, "smartEnrollProjects.records.openRecord"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.enrichedRows());
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, ctx), " ");
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    let tmp_16_0;
    const item_r26 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", (tmp_16_0 = item_r26.row.status) !== null && tmp_16_0 !== void 0 ? tmp_16_0 : "\u2014", " ");
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 201);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275elementStart(2, "mat-icon", 192);
    \u0275\u0275text(3, "verified_user");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " ID ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(1, 1, "smartEnrollProjects.records.humanIdIssuedTooltip"));
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 204);
  }
  if (rf & 2) {
    const item_r26 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", item_r26.avatarSrc, \u0275\u0275sanitizeUrl);
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 205);
    \u0275\u0275element(1, "mat-icon", 217);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r26 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("svgIcon", item_r26.purged ? "heroicons_outline:trash" : "heroicons_outline:shield-check");
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 206);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r26 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r26.initials, " ");
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 209);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r26 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r26.headline.secondary, " ");
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_24_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 218);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r26 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r26.docTag.label, " ");
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_24_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 219)(1, "mat-icon", 194);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const sig_r27 = ctx.$implicit;
    \u0275\u0275property("ngClass", sig_r27.chipClass);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(sig_r27.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 3, sig_r27.labelKey, sig_r27.params));
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 210);
    \u0275\u0275template(1, ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_24_Conditional_1_Template, 2, 1, "span", 218);
    \u0275\u0275repeaterCreate(2, ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_24_For_3_Template, 6, 6, "span", 219, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r26 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r26.docTag ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(item_r26.signals.slice(0, 2));
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_For_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 212);
  }
  if (rf & 2) {
    const stage_r28 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngClass", ctx_r1.stageSegmentClass(stage_r28.state));
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, ctx), " ");
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    const item_r26 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, "smartEnrollProjects.step.stepNumber", \u0275\u0275pureFunction1(4, _c6, item_r26.row.currentStep)), " ");
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const item_r26 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", item_r26.row.currentStep, " ");
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "article", 197);
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Template_article_click_1_listener($event) {
      const item_r26 = \u0275\u0275restoreView(_r25).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onRowClick(item_r26, $event));
    })("dblclick", function ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Template_article_dblclick_1_listener() {
      const item_r26 = \u0275\u0275restoreView(_r25).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onRowDoubleClick(item_r26));
    });
    \u0275\u0275elementStart(2, "div", 198)(3, "div", 180)(4, "input", 163);
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Template_input_click_4_listener($event) {
      \u0275\u0275restoreView(_r25);
      return \u0275\u0275resetView($event.stopPropagation());
    })("change", function ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Template_input_change_4_listener($event) {
      const item_r26 = \u0275\u0275restoreView(_r25).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleRowSelection(item_r26.row._id, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 199);
    \u0275\u0275element(6, "span", 177);
    \u0275\u0275template(7, ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_7_Template, 2, 3)(8, ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_8_Template, 1, 1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 200);
    \u0275\u0275template(10, ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_10_Template, 5, 3, "span", 201);
    \u0275\u0275elementStart(11, "a", 202);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementStart(13, "mat-icon", 26);
    \u0275\u0275text(14, "open_in_new");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(15, "div", 203)(16, "div", 144);
    \u0275\u0275template(17, ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_17_Template, 1, 1, "img", 204)(18, ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_18_Template, 2, 1, "div", 205)(19, ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_19_Template, 2, 1, "div", 206);
    \u0275\u0275element(20, "span", 207);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "a", 208);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_23_Template, 2, 1, "p", 209)(24, ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_24_Template, 4, 1, "div", 210);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 211)(26, "div", 181);
    \u0275\u0275repeaterCreate(27, ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_For_28_Template, 1, 1, "span", 212, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span", 213);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 214)(32, "span", 215);
    \u0275\u0275template(33, ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_33_Template, 2, 3)(34, ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_34_Template, 2, 6)(35, ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Conditional_35_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "time", 216);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_14_0;
    let tmp_20_0;
    let tmp_33_0;
    const item_r26 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    const isSelected_r29 = ((tmp_14_0 = ctx_r1.selectedEnriched()) == null ? null : tmp_14_0.row._id) === item_r26.row._id;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", isSelected_r29 ? "border-zinc-900 dark:border-zinc-100" : "border-zinc-200/85 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700");
    \u0275\u0275advance(3);
    \u0275\u0275property("checked", ctx_r1.isRowChecked(item_r26.row._id));
    \u0275\u0275attribute("aria-label", item_r26.headline.primary);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", item_r26.tone.pillClass);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", item_r26.tone.dotClass);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_20_0 = ctx_r1.statusLabelKey(item_r26.row.status)) ? 7 : 8, tmp_20_0);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(item_r26.checks.humanIdIssued ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction2(23, _c5, ctx_r1.projectId, item_r26.row._id));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(12, 21, "smartEnrollProjects.records.openRecord"));
    \u0275\u0275advance(6);
    \u0275\u0275conditional(item_r26.avatarSrc ? 17 : item_r26.noStorage || item_r26.purged ? 18 : 19);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", item_r26.tone.dotClass);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction2(26, _c5, ctx_r1.projectId, item_r26.row._id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r26.headline.primary, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r26.headline.secondary ? 23 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r26.docTag || item_r26.signals.length > 0 ? 24 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("matTooltip", ctx_r1.stageTooltip(item_r26.checks));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(item_r26.checks.stages);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", item_r26.checks.progressPercent, "% ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_33_0 = ctx_r1.stepLabelKey(item_r26.row.currentStep)) ? 33 : ctx_r1.isNumericStep(item_r26.row.currentStep) ? 34 : 35, tmp_33_0);
    \u0275\u0275advance(3);
    \u0275\u0275property("title", item_r26.exactCreated);
    \u0275\u0275attribute("datetime", item_r26.row.createdAt);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r26.relativeCreated, " ");
  }
}
function ProjectRecordsComponent_Conditional_152_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 113);
    \u0275\u0275repeaterCreate(1, ProjectRecordsComponent_Conditional_152_Conditional_1_For_2_Template, 38, 29, "article", 196, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.enrichedRows());
  }
}
function ProjectRecordsComponent_Conditional_152_For_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 54);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const size_r30 = ctx.$implicit;
    \u0275\u0275property("value", size_r30);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(size_r30);
  }
}
function ProjectRecordsComponent_Conditional_152_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275template(0, ProjectRecordsComponent_Conditional_152_Conditional_0_Template, 44, 38, "div", 139)(1, ProjectRecordsComponent_Conditional_152_Conditional_1_Template, 3, 0, "div", 113);
    \u0275\u0275elementStart(2, "div", 140)(3, "div", 141)(4, "span", 142);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "label", 143)(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 144)(12, "select", 145);
    \u0275\u0275listener("ngModelChange", function ProjectRecordsComponent_Conditional_152_Template_select_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPageSizeChange(+$event));
    });
    \u0275\u0275repeaterCreate(13, ProjectRecordsComponent_Conditional_152_For_14_Template, 2, 2, "option", 54, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "mat-icon", 146);
    \u0275\u0275text(16, " expand_more ");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(17, "div", 39)(18, "button", 147);
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_152_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.prevPage());
    });
    \u0275\u0275elementStart(19, "mat-icon", 26);
    \u0275\u0275text(20, "chevron_left");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span");
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "span", 148);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "button", 147);
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_152_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.nextPage());
    });
    \u0275\u0275elementStart(27, "span");
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "mat-icon", 26);
    \u0275\u0275text(31, "chevron_right");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.viewMode() === "table" ? 0 : 1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(6, 10, "smartEnrollProjects.records.showingRange", \u0275\u0275pureFunction3(19, _c4, ctx_r1.pageRangeStart(), ctx_r1.pageRangeEnd(), ctx_r1.total())), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 13, "smartEnrollProjects.records.rowsPerPage"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ctx_r1.pageSize());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.pageSizeOptions);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.pageIndex() === 0);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(23, 15, "smartEnrollProjects.records.prev"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", ctx_r1.pageIndex() + 1, " / ", ctx_r1.totalPages(), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.pageIndex() + 1 >= ctx_r1.totalPages());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(29, 17, "smartEnrollProjects.records.next"));
  }
}
function ProjectRecordsComponent_Conditional_209_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 224);
  }
  if (rf & 2) {
    const sel_r32 = \u0275\u0275nextContext();
    \u0275\u0275property("src", sel_r32.avatarSrc, \u0275\u0275sanitizeUrl);
  }
}
function ProjectRecordsComponent_Conditional_209_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 225);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sel_r32 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", sel_r32.initials, " ");
  }
}
function ProjectRecordsComponent_Conditional_209_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 228);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sel_r32 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(sel_r32.email);
  }
}
function ProjectRecordsComponent_Conditional_209_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 229);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sel_r32 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(sel_r32.phone);
  }
}
function ProjectRecordsComponent_Conditional_209_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, ctx), " ");
  }
}
function ProjectRecordsComponent_Conditional_209_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    let tmp_5_0;
    const sel_r32 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", (tmp_5_0 = sel_r32.row.status) !== null && tmp_5_0 !== void 0 ? tmp_5_0 : "\u2014", " ");
  }
}
function ProjectRecordsComponent_Conditional_209_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 231)(1, "mat-icon", 192);
    \u0275\u0275text(2, "verified_user");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " HumanID ");
    \u0275\u0275elementEnd();
  }
}
function ProjectRecordsComponent_Conditional_209_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 232);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sel_r32 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", sel_r32.docTag.label, "", sel_r32.docTag.country && sel_r32.docTag.label !== sel_r32.docTag.country ? " \xB7 " + sel_r32.docTag.country : "", " ");
  }
}
function ProjectRecordsComponent_Conditional_209_Conditional_28_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 246)(1, "mat-icon", 222);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const sig_r33 = ctx.$implicit;
    \u0275\u0275property("ngClass", sig_r33.chipClass);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(sig_r33.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 3, sig_r33.labelKey, sig_r33.params));
  }
}
function ProjectRecordsComponent_Conditional_209_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 233);
    \u0275\u0275repeaterCreate(1, ProjectRecordsComponent_Conditional_209_Conditional_28_For_2_Template, 6, 6, "span", 246, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sel_r32 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(sel_r32.signals);
  }
}
function ProjectRecordsComponent_Conditional_209_Conditional_29_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 247)(2, "span", 248);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 249);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 250);
    \u0275\u0275element(8, "div", 251);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const sel_r32 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 5, "smartEnrollProjects.records.livenessLabel"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", sel_r32.checks.livenessPercent, "% ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", sel_r32.checks.livenessPercent, "%");
    \u0275\u0275property("ngClass", sel_r32.checks.livenessPercent >= 65 ? "bg-zinc-900 dark:bg-zinc-100" : "bg-rose-500");
  }
}
function ProjectRecordsComponent_Conditional_209_Conditional_29_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 247)(2, "span", 252);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 253);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 250);
    \u0275\u0275element(8, "div", 251);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const sel_r32 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 5, "smartEnrollProjects.records.faceMatchLabel"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", sel_r32.checks.comparePercent, "% ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", sel_r32.checks.comparePercent, "%");
    \u0275\u0275property("ngClass", sel_r32.checks.comparePassed === false || sel_r32.checks.comparePercent < 70 ? "bg-rose-500" : "bg-zinc-900 dark:bg-zinc-100");
  }
}
function ProjectRecordsComponent_Conditional_209_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 234);
    \u0275\u0275template(1, ProjectRecordsComponent_Conditional_209_Conditional_29_Conditional_1_Template, 9, 7, "div")(2, ProjectRecordsComponent_Conditional_209_Conditional_29_Conditional_2_Template, 9, 7, "div");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sel_r32 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(sel_r32.checks.livenessPercent !== null ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(sel_r32.checks.comparePercent !== null ? 2 : -1);
  }
}
function ProjectRecordsComponent_Conditional_209_For_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 236)(1, "span", 254);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 255)(5, "mat-icon", 256);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const stage_r34 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, stage_r34.labelKey), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.stageBadgeClass(stage_r34.state));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", stage_r34.state === "passed" ? "check_circle" : stage_r34.state === "failed" ? "cancel" : stage_r34.state === "review" ? "schedule" : stage_r34.state === "skipped" ? "fast_forward" : "radio_button_unchecked", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 6, "smartEnrollProjects.records.stageState." + stage_r34.state));
  }
}
function ProjectRecordsComponent_Conditional_209_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 237)(1, "p", 257);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const sel_r32 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(sel_r32.row.notes);
  }
}
function ProjectRecordsComponent_Conditional_209_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r35 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 258);
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_209_Conditional_35_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r35);
      const sel_r32 = \u0275\u0275nextContext();
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.downloadCompliancePdf(sel_r32));
    });
    \u0275\u0275elementStart(1, "mat-icon", 98);
    \u0275\u0275text(2, "picture_as_pdf");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const sel_r32 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.downloadingPdfId() === sel_r32.row._id);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.downloadingPdfId() === sel_r32.row._id ? \u0275\u0275pipeBind1(5, 2, "smartEnrollProjects.records.downloadingPdf") : \u0275\u0275pipeBind1(6, 4, "smartEnrollProjects.records.downloadPdf"), " ");
  }
}
function ProjectRecordsComponent_Conditional_209_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r36 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 258);
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_209_Conditional_36_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r36);
      const sel_r32 = \u0275\u0275nextContext();
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.resendOrCopyLink(sel_r32, false));
    });
    \u0275\u0275elementStart(1, "mat-icon", 98);
    \u0275\u0275text(2, "link");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const sel_r32 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.resendingLinkId() === sel_r32.row._id);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 2, "smartEnrollProjects.records.copyResumeLink"));
  }
}
function ProjectRecordsComponent_Conditional_209_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r37 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 240)(1, "button", 259);
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_209_Conditional_37_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r37);
      const sel_r32 = \u0275\u0275nextContext();
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openReviewDialog(sel_r32, "COMPLETED"));
    });
    \u0275\u0275elementStart(2, "mat-icon", 260);
    \u0275\u0275text(3, "check");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 261);
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_209_Conditional_37_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r37);
      const sel_r32 = \u0275\u0275nextContext();
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openReviewDialog(sel_r32, "FAILED"));
    });
    \u0275\u0275elementStart(8, "mat-icon", 98);
    \u0275\u0275text(9, "close");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 2, "smartEnrollProjects.records.approveAction"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 4, "smartEnrollProjects.records.declineAction"));
  }
}
function ProjectRecordsComponent_Conditional_209_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 68)(1, "div", 198)(2, "span", 220);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 221);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_209_Template_button_click_5_listener() {
      const sel_r32 = \u0275\u0275restoreView(_r31);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.copyRecordId(sel_r32.row._id));
    });
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "mat-icon", 222);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 223)(12, "div", 165);
    \u0275\u0275template(13, ProjectRecordsComponent_Conditional_209_Conditional_13_Template, 1, 1, "img", 224)(14, ProjectRecordsComponent_Conditional_209_Conditional_14_Template, 2, 1, "div", 225);
    \u0275\u0275element(15, "span", 226);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 79)(17, "h3", 227);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, ProjectRecordsComponent_Conditional_209_Conditional_19_Template, 2, 1, "p", 228)(20, ProjectRecordsComponent_Conditional_209_Conditional_20_Template, 2, 1, "p", 229);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 230)(22, "span", 199);
    \u0275\u0275element(23, "span", 177);
    \u0275\u0275template(24, ProjectRecordsComponent_Conditional_209_Conditional_24_Template, 2, 3)(25, ProjectRecordsComponent_Conditional_209_Conditional_25_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(26, ProjectRecordsComponent_Conditional_209_Conditional_26_Template, 4, 0, "span", 231)(27, ProjectRecordsComponent_Conditional_209_Conditional_27_Template, 2, 2, "span", 232);
    \u0275\u0275elementEnd();
    \u0275\u0275template(28, ProjectRecordsComponent_Conditional_209_Conditional_28_Template, 3, 0, "div", 233)(29, ProjectRecordsComponent_Conditional_209_Conditional_29_Template, 3, 2, "div", 234);
    \u0275\u0275elementStart(30, "div", 235);
    \u0275\u0275repeaterCreate(31, ProjectRecordsComponent_Conditional_209_For_32_Template, 10, 8, "div", 236, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(33, ProjectRecordsComponent_Conditional_209_Conditional_33_Template, 3, 1, "div", 237);
    \u0275\u0275elementStart(34, "div", 238);
    \u0275\u0275template(35, ProjectRecordsComponent_Conditional_209_Conditional_35_Template, 7, 6, "button", 239)(36, ProjectRecordsComponent_Conditional_209_Conditional_36_Template, 6, 4, "button", 239);
    \u0275\u0275elementEnd();
    \u0275\u0275template(37, ProjectRecordsComponent_Conditional_209_Conditional_37_Template, 13, 6, "div", 240);
    \u0275\u0275elementStart(38, "div", 241)(39, "a", 242)(40, "span");
    \u0275\u0275text(41);
    \u0275\u0275pipe(42, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "mat-icon", 26);
    \u0275\u0275text(44, "arrow_forward");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 243)(46, "span", 244)(47, "kbd", 245);
    \u0275\u0275text(48, "J");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "kbd", 245);
    \u0275\u0275text(50, "K");
    \u0275\u0275elementEnd();
    \u0275\u0275text(51);
    \u0275\u0275pipe(52, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "span");
    \u0275\u0275text(54, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "span", 244)(56, "kbd", 245);
    \u0275\u0275text(57, "\u21B5");
    \u0275\u0275elementEnd();
    \u0275\u0275text(58);
    \u0275\u0275pipe(59, "transloco");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_15_0;
    const sel_r32 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 24, "smartEnrollProjects.records.quickInspector"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(6, 26, "smartEnrollProjects.records.copyRecordId"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(sel_r32.shortId);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.copiedId() ? "check" : "content_copy", " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(sel_r32.avatarSrc ? 13 : 14);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", sel_r32.tone.dotClass);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", sel_r32.headline.primary, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(sel_r32.email && sel_r32.email !== sel_r32.headline.primary ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(sel_r32.phone ? 20 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", sel_r32.tone.pillClass);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", sel_r32.tone.dotClass);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_15_0 = ctx_r1.statusLabelKey(sel_r32.row.status)) ? 24 : 25, tmp_15_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(sel_r32.checks.humanIdIssued ? 26 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(sel_r32.docTag ? 27 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(sel_r32.signals.length > 0 ? 28 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(sel_r32.checks.livenessPercent !== null || sel_r32.checks.comparePercent !== null ? 29 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(sel_r32.checks.stages);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(sel_r32.row.notes ? 33 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.canExport() ? 35 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canUpdate() ? 36 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(sel_r32.canInlineReview ? 37 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction2(34, _c5, ctx_r1.projectId, sel_r32.row._id));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(42, 28, "smartEnrollProjects.records.openFullRecord"));
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(52, 30, "smartEnrollProjects.records.kbdNavigate"), " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(59, 32, "smartEnrollProjects.records.kbdOpen"), " ");
  }
}
function ProjectRecordsComponent_Conditional_210_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r39 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 268);
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_210_Conditional_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r39);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.exportSelectedCsv());
    });
    \u0275\u0275elementStart(1, "mat-icon", 269);
    \u0275\u0275text(2, "download");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "smartEnrollProjects.records.exportSelectedCsv"));
  }
}
function ProjectRecordsComponent_Conditional_210_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r40 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 270);
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_210_Conditional_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r40);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.bulkResendLinks());
    });
    \u0275\u0275elementStart(1, "mat-icon", 271);
    \u0275\u0275text(2, "send");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.bulkResending());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.bulkResending() ? \u0275\u0275pipeBind1(5, 2, "smartEnrollProjects.records.bulkSending") : \u0275\u0275pipeBind2(6, 4, "smartEnrollProjects.records.bulkResendLinks", \u0275\u0275pureFunction1(7, _c7, ctx_r1.selectedResendableCount())), " ");
  }
}
function ProjectRecordsComponent_Conditional_210_Template(rf, ctx) {
  if (rf & 1) {
    const _r38 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 84);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275elementStart(2, "span", 262)(3, "span", 263);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(8, "span", 264);
    \u0275\u0275template(9, ProjectRecordsComponent_Conditional_210_Conditional_9_Template, 6, 3, "button", 265)(10, ProjectRecordsComponent_Conditional_210_Conditional_10_Template, 7, 9, "button", 266);
    \u0275\u0275elementStart(11, "button", 267);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_210_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r38);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearSelection());
    });
    \u0275\u0275elementStart(13, "mat-icon", 26);
    \u0275\u0275text(14, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 6, "smartEnrollProjects.records.bulkBarLabel"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.selectedIds().size, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 8, "smartEnrollProjects.records.bulkSelected"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.canExport() ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canUpdate() && ctx_r1.selectedResendableCount() > 0 ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(12, 10, "smartEnrollProjects.records.clearSelection"));
  }
}
function ProjectRecordsComponent_Conditional_213_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 284);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.reviewError(), " ");
  }
}
function ProjectRecordsComponent_Conditional_213_Template(rf, ctx) {
  if (rf & 1) {
    const _r41 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 86)(1, "div", 272)(2, "div", 273)(3, "div", 274)(4, "mat-icon", 275);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div")(7, "h1", 276);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 277);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "button", 278);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_213_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r41);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeReviewDialog());
    });
    \u0275\u0275elementStart(15, "mat-icon", 15);
    \u0275\u0275text(16, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 279)(18, "p", 280);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "transloco");
    \u0275\u0275pipe(21, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "label", 281)(23, "span", 282);
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "textarea", 283);
    \u0275\u0275pipe(27, "transloco");
    \u0275\u0275listener("ngModelChange", function ProjectRecordsComponent_Conditional_213_Template_textarea_ngModelChange_26_listener($event) {
      \u0275\u0275restoreView(_r41);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.reviewNote.set($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(28, ProjectRecordsComponent_Conditional_213_Conditional_28_Template, 2, 1, "p", 284);
    \u0275\u0275elementStart(29, "div", 285)(30, "button", 286);
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_213_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r41);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeReviewDialog());
    });
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "button", 287);
    \u0275\u0275listener("click", function ProjectRecordsComponent_Conditional_213_Template_button_click_33_listener() {
      \u0275\u0275restoreView(_r41);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitReviewDecision());
    });
    \u0275\u0275elementStart(34, "span");
    \u0275\u0275text(35);
    \u0275\u0275pipe(36, "transloco");
    \u0275\u0275pipe(37, "transloco");
    \u0275\u0275pipe(38, "transloco");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const modal_r42 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", modal_r42.targetStatus === "COMPLETED" ? "border-zinc-200 bg-zinc-100 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" : "border-rose-200/90 bg-rose-50 text-rose-600 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-400");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", modal_r42.targetStatus === "COMPLETED" ? "verified_user" : "gpp_bad", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", modal_r42.targetStatus === "COMPLETED" ? \u0275\u0275pipeBind1(9, 16, "smartEnrollProjects.records.reviewApproveTitle") : \u0275\u0275pipeBind1(10, 18, "smartEnrollProjects.records.reviewDeclineTitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", modal_r42.item.headline.primary, " \xB7 ", modal_r42.item.shortId, " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(14, 20, "smartEnrollProjects.records.closeDialog"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", modal_r42.targetStatus === "COMPLETED" ? \u0275\u0275pipeBind1(20, 22, "smartEnrollProjects.records.reviewApproveBody") : \u0275\u0275pipeBind1(21, 24, "smartEnrollProjects.records.reviewDeclineBody"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(25, 26, "smartEnrollProjects.records.reviewNoteLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.reviewNote())("placeholder", \u0275\u0275pipeBind1(27, 28, "smartEnrollProjects.records.reviewNotePlaceholder"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.reviewError() ? 28 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.reviewSubmitting());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(32, 30, "smartEnrollProjects.records.cancel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.reviewSubmitting())("ngClass", modal_r42.targetStatus === "COMPLETED" ? "bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white" : "bg-rose-600 hover:bg-rose-500");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.reviewSubmitting() ? \u0275\u0275pipeBind1(36, 32, "smartEnrollProjects.records.savingDecision") : modal_r42.targetStatus === "COMPLETED" ? \u0275\u0275pipeBind1(37, 34, "smartEnrollProjects.records.confirmApprove") : \u0275\u0275pipeBind1(38, 36, "smartEnrollProjects.records.confirmDecline"), " ");
  }
}
var VIEW_MODE_STORAGE_KEY = "verifik.smartEnroll.records.viewMode";
var LIVE_REFRESH_INTERVAL_MS = 3e4;
var STATUS_TABS = [
  "all",
  "COMPLETED",
  "NEEDS_MANUAL_VERIFICATION",
  "FAILED",
  "ONGOING",
  "STARTED",
  "COMPLETED_WITHOUT_KYC",
  "EXPIRED"
];
var STEP_OPTIONS = [
  "all",
  "1",
  "instructions",
  "signUpForm",
  "basicInformation",
  "document",
  "liveness",
  "form",
  "end",
  "skipKYC"
];
var DATE_PRESETS = ["all", "today", "thisWeek", "lastWeek", "thisMonth", "custom"];
var RING_RADIUS = 38;
var RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
var ProjectRecordsComponent = class _ProjectRecordsComponent {
  constructor() {
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._projectsService = inject(SmartEnrollProjectsService);
    this._perm = inject(StaffPermissionService);
    this._sanitizer = inject(DomSanitizer);
    this._transloco = inject(TranslocoService);
    this._searchDebounce = null;
    this._copyResetTimer = null;
    this._toastTimer = null;
    this._liveTimer = null;
    this._dialogBackdropPressedOutside = false;
    this.statusTabs = STATUS_TABS;
    this.stepOptions = STEP_OPTIONS;
    this.datePresets = DATE_PRESETS;
    this.pageSizeOptions = [10, 25, 50];
    this.skeletonRows = [0, 1, 2, 3, 4, 5];
    this.ringRadius = RING_RADIUS;
    this.ringCircumference = RING_CIRCUMFERENCE;
    this.rows = signal([]);
    this.loading = signal(true);
    this.refreshing = signal(false);
    this.errorKey = signal(null);
    this.projectId = "";
    this.project = signal(null);
    this.projectName = signal(null);
    this.funnel = signal(null);
    this.total = signal(0);
    this.pageSize = signal(10);
    this.pageIndex = signal(0);
    this.viewMode = signal(this._readStoredViewMode());
    this.selectedRecordId = signal(null);
    this.selectedIds = signal(/* @__PURE__ */ new Set());
    this.copiedId = signal(false);
    this.copiedLiveLink = signal(false);
    this.liveRefresh = signal(false);
    this.liveAnnouncement = signal("");
    this.toastMessage = signal(null);
    this.exportingCsv = signal(false);
    this.downloadingPdfId = signal(null);
    this.resendingLinkId = signal(null);
    this.bulkResending = signal(false);
    this.reviewModal = signal(null);
    this.reviewNote = signal("");
    this.reviewSubmitting = signal(false);
    this.reviewError = signal(null);
    this.searchInput = signal("");
    this.statusFilter = signal("all");
    this.stepFilter = signal("all");
    this.datePreset = signal("all");
    this.flaggedOnly = signal(false);
    this.humanIdOnly = signal(false);
    this.rangeStart = new FormControl(null);
    this.rangeEnd = new FormControl(null);
    this.sortField = signal("createdAt");
    this.sortDirection = signal("desc");
    this.canApprove = computed(() => this._perm.can("smartEnrollRecords", "approve"));
    this.canExport = computed(() => this._perm.can("smartEnrollRecords", "export"));
    this.canUpdate = computed(() => this._perm.can("smartEnrollRecords", "update"));
    this.activeFilterCount = computed(() => {
      let count = 0;
      if (this.searchInput().trim())
        count += 1;
      if (this.statusFilter() !== "all")
        count += 1;
      if (this.stepFilter() !== "all")
        count += 1;
      if (this.datePreset() !== "all")
        count += 1;
      if (this.flaggedOnly())
        count += 1;
      if (this.humanIdOnly())
        count += 1;
      return count;
    });
    this.funnelMetrics = computed(() => summarizeFunnelMetrics(this.funnel(), this.total()));
    this.ringDashOffset = computed(() => {
      const pct = Math.max(0, Math.min(100, this.funnelMetrics().completionRatePercent));
      return RING_CIRCUMFERENCE * (1 - pct / 100);
    });
    this.liveEnrollmentUrl = computed(() => {
      const p = this.project();
      if (!p?._id)
        return null;
      const base = (environment.kycBaseUrl ?? "").replace(/\/+$/, "");
      if (!base)
        return null;
      const flow = this._currentProjectFlow(p);
      const isHumanIdFlow = flow?.type === "humanAuthn" || Boolean(flow?.humanAuthn?.enabled);
      const segment = isHumanIdFlow ? "verify" : enrollmentSegment(readEnrollmentClient(flow));
      return `${base}/${segment}/${p._id}`;
    });
    this.enrichedRows = computed(() => {
      const retention = this.project()?.dataRetention;
      const allowReview = this.canApprove();
      return this.rows().map((row) => {
        const checks = computeVerificationChecks(row);
        const signals = extractRiskSignals(row, checks);
        const statusUpper = (row.status ?? "").toUpperCase();
        return {
          row,
          headline: resolveEnrolleeHeadline(row),
          initials: resolveEnrolleeInitials(row),
          email: resolveEnrolleeEmail(row),
          phone: resolveEnrolleePhone(row),
          docTag: resolveEnrolleeDocumentTag(row),
          checks,
          signals,
          tone: resolveStatusTone(row.status),
          avatarSrc: this._resolveAvatarSrc(row),
          noStorage: isFaceNoStorage(row, retention),
          purged: isFacePurged(row),
          relativeCreated: formatRelativeTimestamp(row.createdAt),
          exactCreated: this.formatDate(row.createdAt),
          shortId: row._id ? `#${row._id.slice(-6).toUpperCase()}` : "\u2014",
          canInlineReview: allowReview && statusUpper !== "COMPLETED"
        };
      });
    });
    this.selectedEnriched = computed(() => {
      const list = this.enrichedRows();
      if (!list.length)
        return null;
      const id = this.selectedRecordId();
      return list.find((item) => item.row._id === id) ?? list[0];
    });
    this.allOnPageSelected = computed(() => {
      const list = this.enrichedRows();
      if (!list.length)
        return false;
      const set = this.selectedIds();
      return list.every((item) => set.has(item.row._id));
    });
    this.someOnPageSelected = computed(() => {
      const list = this.enrichedRows();
      const set = this.selectedIds();
      return list.some((item) => set.has(item.row._id)) && !this.allOnPageSelected();
    });
    this.selectedRowsForBulk = computed(() => {
      const set = this.selectedIds();
      return this.enrichedRows().filter((item) => set.has(item.row._id));
    });
    this.selectedResendableCount = computed(() => this.selectedRowsForBulk().filter((item) => Boolean(item.email) && (item.row.status ?? "").toUpperCase() !== "COMPLETED").length);
    this.pageRangeStart = computed(() => {
      if (this.total() === 0)
        return 0;
      return this.pageIndex() * this.pageSize() + 1;
    });
    this.pageRangeEnd = computed(() => {
      if (this.total() === 0)
        return 0;
      return Math.min(this.total(), (this.pageIndex() + 1) * this.pageSize());
    });
    this.totalPages = computed(() => {
      const size = this.pageSize();
      return size > 0 ? Math.max(1, Math.ceil(this.total() / size)) : 1;
    });
  }
  ngOnInit() {
    this.projectId = this._route.snapshot.paramMap.get("projectId") ?? "";
    if (!this.projectId) {
      this._router.navigate(["/smart-enroll/projects"]);
      return;
    }
    this._hydrateFiltersFromQueryParams();
    this._loadProjectName();
    this._loadFunnel();
    this.fetchRecords();
  }
  ngOnDestroy() {
    if (this._searchDebounce)
      clearTimeout(this._searchDebounce);
    if (this._copyResetTimer)
      clearTimeout(this._copyResetTimer);
    if (this._toastTimer)
      clearTimeout(this._toastTimer);
    if (this._liveTimer)
      clearInterval(this._liveTimer);
  }
  onWindowKeydown(event) {
    if (event.metaKey || event.ctrlKey || event.altKey)
      return;
    const dialogEl = this._reviewDialogRef?.nativeElement;
    if (dialogEl?.open)
      return;
    const target = event.target;
    if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable)) {
      return;
    }
    if (event.key === "/") {
      event.preventDefault();
      this._searchFieldRef?.nativeElement?.focus();
      return;
    }
    const list = this.enrichedRows();
    if (!list.length)
      return;
    if (event.key === "j" || event.key === "ArrowDown") {
      event.preventDefault();
      this._stepSelectedRecord(1);
    } else if (event.key === "k" || event.key === "ArrowUp") {
      event.preventDefault();
      this._stepSelectedRecord(-1);
    } else if (event.key === "Enter" && target?.tagName !== "BUTTON" && target?.tagName !== "A") {
      const current = this.selectedEnriched();
      if (current) {
        event.preventDefault();
        this.openRecord(current.row);
      }
    }
  }
  setViewMode(mode) {
    this.viewMode.set(mode);
    try {
      localStorage.setItem(VIEW_MODE_STORAGE_KEY, mode);
    } catch {
    }
  }
  toggleLiveRefresh() {
    const next = !this.liveRefresh();
    this.liveRefresh.set(next);
    if (this._liveTimer) {
      clearInterval(this._liveTimer);
      this._liveTimer = null;
    }
    if (next) {
      this._liveTimer = setInterval(() => {
        if (typeof document !== "undefined" && document.hidden)
          return;
        if (this._reviewDialogRef?.nativeElement?.open)
          return;
        this.refreshNow(true);
      }, LIVE_REFRESH_INTERVAL_MS);
      this._showToast(this._transloco.translate("smartEnrollProjects.records.liveEnabledToast"), "success");
    } else {
      this._showToast(this._transloco.translate("smartEnrollProjects.records.livePausedToast"), "info");
    }
  }
  refreshNow(silent = false) {
    if (!silent) {
      this.refreshing.set(true);
    }
    this._loadFunnel();
    this.fetchRecords(false, true);
  }
  onSearchModelChange(value) {
    this.searchInput.set(value);
    if (this._searchDebounce)
      clearTimeout(this._searchDebounce);
    this._searchDebounce = setTimeout(() => {
      this._searchDebounce = null;
      this.pageIndex.set(0);
      this._syncQueryParams();
      this.fetchRecords();
    }, 350);
  }
  clearSearch() {
    this.searchInput.set("");
    if (this._searchDebounce) {
      clearTimeout(this._searchDebounce);
      this._searchDebounce = null;
    }
    this.pageIndex.set(0);
    this._syncQueryParams();
    this.fetchRecords();
  }
  onStatusChange(value) {
    if (this.statusFilter() === value)
      return;
    this.statusFilter.set(value);
    this.pageIndex.set(0);
    this._syncQueryParams();
    this.fetchRecords(true);
  }
  onKpiTileClick(status) {
    const next = this.statusFilter() === status && status !== "all" ? "all" : status;
    this.onStatusChange(next);
  }
  toggleFlaggedOnly() {
    this.flaggedOnly.set(!this.flaggedOnly());
    this.pageIndex.set(0);
    this._syncQueryParams();
    this.fetchRecords(true);
  }
  toggleHumanIdOnly() {
    this.humanIdOnly.set(!this.humanIdOnly());
    this.pageIndex.set(0);
    this._syncQueryParams();
    this.fetchRecords(true);
  }
  onStepChange(value) {
    this.stepFilter.set(value);
    this.pageIndex.set(0);
    this._syncQueryParams();
    this.fetchRecords(true);
  }
  onDatePresetChange(value) {
    this.datePreset.set(value);
    if (value !== "custom") {
      this.rangeStart.setValue(null, { emitEvent: false });
      this.rangeEnd.setValue(null, { emitEvent: false });
    }
    this.pageIndex.set(0);
    this._syncQueryParams();
    this.fetchRecords(true);
  }
  onCustomRangeChange() {
    if (!this.rangeStart.value && !this.rangeEnd.value)
      return;
    this.datePreset.set("custom");
    this.pageIndex.set(0);
    this._syncQueryParams();
    this.fetchRecords(true);
  }
  toggleSort(field) {
    if (this.sortField() === field) {
      this.sortDirection.set(this.sortDirection() === "asc" ? "desc" : "asc");
    } else {
      this.sortField.set(field);
      this.sortDirection.set(field === "createdAt" ? "desc" : "asc");
    }
    this.pageIndex.set(0);
    this._syncQueryParams();
    this.fetchRecords(true);
  }
  ariaSortFor(field) {
    if (this.sortField() !== field)
      return "none";
    return this.sortDirection() === "asc" ? "ascending" : "descending";
  }
  onRowClick(item, event) {
    const target = event?.target;
    if (target?.closest("a, button, input, label")) {
      return;
    }
    if (typeof window !== "undefined" && window.innerWidth < 1280) {
      this.openRecord(item.row);
      return;
    }
    this.selectedRecordId.set(item.row._id);
  }
  onRowDoubleClick(item) {
    this.openRecord(item.row);
  }
  openRecord(row) {
    this._router.navigate(["/smart-enroll/projects", this.projectId, "records", row._id]);
  }
  // --- Multi-Select Bulk Selection ---
  toggleSelectAllOnPage() {
    const list = this.enrichedRows();
    const next = new Set(this.selectedIds());
    if (this.allOnPageSelected()) {
      for (const item of list)
        next.delete(item.row._id);
    } else {
      for (const item of list)
        next.add(item.row._id);
    }
    this.selectedIds.set(next);
  }
  toggleRowSelection(id, event) {
    event?.stopPropagation();
    const next = new Set(this.selectedIds());
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    this.selectedIds.set(next);
  }
  isRowChecked(id) {
    return this.selectedIds().has(id);
  }
  clearSelection() {
    this.selectedIds.set(/* @__PURE__ */ new Set());
  }
  // --- Share Live Enrollment Link ---
  copyLiveUrl() {
    const url = this.liveEnrollmentUrl();
    if (!url || typeof navigator === "undefined" || !navigator.clipboard)
      return;
    void navigator.clipboard.writeText(url).then(() => {
      this.copiedLiveLink.set(true);
      this._showToast(this._transloco.translate("smartEnrollProjects.records.liveLinkCopied"), "success");
      setTimeout(() => this.copiedLiveLink.set(false), 1800);
    });
  }
  openLiveUrl() {
    const url = this.liveEnrollmentUrl();
    if (!url || typeof window === "undefined")
      return;
    window.open(url, "_blank", "noopener,noreferrer");
  }
  copyRecordId(id) {
    if (!id || typeof navigator === "undefined" || !navigator.clipboard)
      return;
    void navigator.clipboard.writeText(id).then(() => {
      this.copiedId.set(true);
      this._announce(this._transloco.translate("smartEnrollProjects.records.idCopied"));
      if (this._copyResetTimer)
        clearTimeout(this._copyResetTimer);
      this._copyResetTimer = setTimeout(() => {
        this.copiedId.set(false);
      }, 1800);
    });
  }
  // --- Exports (Instant Filtered CSV + Selected CSV + 1-Click PDF) ---
  exportFilteredCsv() {
    if (this.exportingCsv() || !this.canExport())
      return;
    this.exportingCsv.set(true);
    const filters = this._buildCurrentFilters();
    this._projectsService.listAppRegistrations(this.projectId, 1, 500, filters).pipe(finalize(() => this.exportingCsv.set(false))).subscribe({
      next: (res) => {
        const list = res.data ?? [];
        if (!list.length) {
          this._showToast(this._transloco.translate("smartEnrollProjects.recordsEmpty"), "info");
          return;
        }
        const csv = buildRecordsCsv(list);
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        triggerBlobDownload(blob, buildRecordsCsvFilename(this.projectName()));
        this._showToast(this._transloco.translate("smartEnrollProjects.records.csvExported", { count: list.length }), "success");
      },
      error: () => {
        this._showToast(this._transloco.translate("smartEnrollProjects.records.exportError"), "error");
      }
    });
  }
  exportSelectedCsv() {
    const selected = this.selectedRowsForBulk().map((i) => i.row);
    if (!selected.length)
      return;
    const csv = buildRecordsCsv(selected);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    triggerBlobDownload(blob, buildRecordsCsvFilename(this.projectName()));
    this._showToast(this._transloco.translate("smartEnrollProjects.records.csvExported", { count: selected.length }), "success");
  }
  downloadCompliancePdf(item) {
    if (this.downloadingPdfId() || !this.canExport())
      return;
    this.downloadingPdfId.set(item.row._id);
    const lang = this._transloco.getActiveLang() || "en";
    this._projectsService.exportAppRegistrationCV(item.row._id, lang, item.headline.primary).pipe(finalize(() => this.downloadingPdfId.set(null))).subscribe({
      next: ({ blob, filename }) => {
        triggerBlobDownload(blob, filename);
        this._showToast(this._transloco.translate("smartEnrollProjects.records.pdfDownloaded"), "success");
      },
      error: () => {
        this._showToast(this._transloco.translate("smartEnrollProjects.records.exportError"), "error");
      }
    });
  }
  resendOrCopyLink(item, sendEmail) {
    if (this.resendingLinkId() || !this.canUpdate())
      return;
    this.resendingLinkId.set(item.row._id);
    this._projectsService.resendAppRegistrationLink(item.row._id, sendEmail).pipe(finalize(() => this.resendingLinkId.set(null))).subscribe({
      next: (res) => {
        const link = res?.data?.link;
        if (!sendEmail && link && typeof navigator !== "undefined" && navigator.clipboard) {
          void navigator.clipboard.writeText(link);
          this._showToast(this._transloco.translate("smartEnrollProjects.records.resumeLinkCopied"), "success");
        } else {
          this._showToast(this._transloco.translate("smartEnrollProjects.records.reminderSent"), "success");
        }
      },
      error: () => {
        this._showToast(this._transloco.translate("smartEnrollProjects.records.actionError"), "error");
      }
    });
  }
  bulkResendLinks() {
    if (this.bulkResending() || !this.canUpdate())
      return;
    const targets = this.selectedRowsForBulk().filter((item) => Boolean(item.email) && (item.row.status ?? "").toUpperCase() !== "COMPLETED");
    if (!targets.length)
      return;
    this.bulkResending.set(true);
    let sentCount = 0;
    from(targets).pipe(concatMap((item) => this._projectsService.resendAppRegistrationLink(item.row._id, true).pipe(catchError(() => of(null)))), finalize(() => {
      this.bulkResending.set(false);
      this.clearSelection();
      this._showToast(this._transloco.translate("smartEnrollProjects.records.bulkRemindersSent", {
        count: sentCount
      }), sentCount > 0 ? "success" : "error");
    })).subscribe((res) => {
      if (res?.data?.link)
        sentCount += 1;
    });
  }
  // --- Native <dialog> Inline Compliance Review (Approve / Decline) ---
  openReviewDialog(item, targetStatus) {
    if (!this.canApprove())
      return;
    this.reviewModal.set({ item, targetStatus });
    this.reviewNote.set("");
    this.reviewError.set(null);
    setTimeout(() => {
      const dialog = this._reviewDialogRef?.nativeElement;
      if (dialog && !dialog.open) {
        dialog.returnValue = "";
        dialog.showModal();
      }
    });
  }
  closeReviewDialog() {
    const dialog = this._reviewDialogRef?.nativeElement;
    if (dialog?.open) {
      dialog.close("cancel");
    }
    this.reviewModal.set(null);
    this.reviewError.set(null);
  }
  onReviewDialogClose() {
    const dialog = this._reviewDialogRef?.nativeElement;
    if (dialog)
      dialog.returnValue = "";
    this.reviewModal.set(null);
    this.reviewError.set(null);
  }
  onReviewDialogPointerDown(event) {
    if ("closedBy" in HTMLDialogElement.prototype)
      return;
    this._dialogBackdropPressedOutside = this._isPointerOutsideDialog(event);
  }
  onReviewDialogPointerUp(event) {
    if ("closedBy" in HTMLDialogElement.prototype)
      return;
    if (this._dialogBackdropPressedOutside && this._isPointerOutsideDialog(event)) {
      this.closeReviewDialog();
    }
    this._dialogBackdropPressedOutside = false;
  }
  submitReviewDecision() {
    const modal = this.reviewModal();
    if (!modal || this.reviewSubmitting())
      return;
    this.reviewSubmitting.set(true);
    this.reviewError.set(null);
    const note = this.reviewNote().trim() || void 0;
    this._projectsService.overrideAppRegistrationStatus(modal.item.row._id, modal.targetStatus, note).pipe(finalize(() => this.reviewSubmitting.set(false))).subscribe({
      next: (res) => {
        const updatedStatus = res?.data?.status ?? modal.targetStatus;
        this.rows.update((list) => list.map((r) => r._id === modal.item.row._id ? __spreadProps(__spreadValues({}, r), { status: updatedStatus, notes: note ? note : r.notes }) : r));
        this._loadFunnel();
        this.closeReviewDialog();
        const toastKey = modal.targetStatus === "COMPLETED" ? "smartEnrollProjects.records.reviewApprovedToast" : "smartEnrollProjects.records.reviewDeclinedToast";
        this._showToast(this._transloco.translate(toastKey), "success");
      },
      error: () => {
        this.reviewError.set(this._transloco.translate("smartEnrollProjects.records.actionError"));
      }
    });
  }
  onPageSizeChange(size) {
    if (!size || size === this.pageSize())
      return;
    this.pageSize.set(size);
    this.pageIndex.set(0);
    this.fetchRecords();
  }
  prevPage() {
    if (this.pageIndex() <= 0)
      return;
    this.pageIndex.set(this.pageIndex() - 1);
    this.fetchRecords();
  }
  nextPage() {
    if (this.pageIndex() + 1 >= this.totalPages())
      return;
    this.pageIndex.set(this.pageIndex() + 1);
    this.fetchRecords();
  }
  clearFilters() {
    this.searchInput.set("");
    this.statusFilter.set("all");
    this.stepFilter.set("all");
    this.datePreset.set("all");
    this.flaggedOnly.set(false);
    this.humanIdOnly.set(false);
    this.rangeStart.setValue(null, { emitEvent: false });
    this.rangeEnd.setValue(null, { emitEvent: false });
    this.sortField.set("createdAt");
    this.sortDirection.set("desc");
    this.pageIndex.set(0);
    this._syncQueryParams();
    this.fetchRecords(true);
  }
  goToProject() {
    this._router.navigate(["/smart-enroll/projects", this.projectId]);
  }
  goToList() {
    this._router.navigate(["/smart-enroll/projects"]);
  }
  tabCount(status) {
    const f = this.funnel();
    if (!f)
      return null;
    if (status === "all")
      return this.funnelMetrics().total;
    return this.funnelMetrics().statusCounts[status] ?? 0;
  }
  formatDate(date) {
    if (!date)
      return "\u2014";
    return DateTime.fromISO(date).toFormat("MMM dd, yyyy HH:mm");
  }
  statusLabelKey(status) {
    if (!status)
      return "";
    return STATUS_TABS.includes(status) ? `smartEnrollProjects.status.${status}` : "";
  }
  isNumericStep(step) {
    return isNumericStepValue(step);
  }
  stepLabelKey(step) {
    if (!step)
      return "smartEnrollProjects.step.1";
    return STEP_OPTIONS.includes(step) ? `smartEnrollProjects.step.${step}` : "";
  }
  stageSegmentClass(state) {
    switch (state) {
      case "passed":
        return "bg-zinc-800 dark:bg-zinc-200";
      case "review":
      case "skipped":
        return "bg-zinc-400 dark:bg-zinc-500";
      case "failed":
        return "bg-rose-500 dark:bg-rose-400";
      case "pending":
      default:
        return "bg-zinc-200/90 dark:bg-zinc-800";
    }
  }
  stageBadgeClass(state) {
    switch (state) {
      case "passed":
      case "skipped":
        return "text-zinc-600 dark:text-zinc-300";
      case "review":
        return "font-semibold text-zinc-900 dark:text-zinc-100";
      case "failed":
        return "font-semibold text-rose-600 dark:text-rose-400";
      case "pending":
      default:
        return "text-zinc-400 dark:text-zinc-500";
    }
  }
  stageTooltip(checks) {
    const parts = [`${checks.progressPercent}%`];
    if (checks.livenessPercent !== null) {
      parts.push(`${this._transloco.translate("smartEnrollProjects.records.livenessLabel")}: ${checks.livenessPercent}%`);
    }
    if (checks.comparePercent !== null) {
      parts.push(`${this._transloco.translate("smartEnrollProjects.records.faceMatchLabel")}: ${checks.comparePercent}%`);
    }
    return parts.join(" \xB7 ");
  }
  _stepSelectedRecord(delta) {
    const list = this.enrichedRows();
    if (!list.length)
      return;
    const currentId = this.selectedEnriched()?.row._id;
    const currentIdx = list.findIndex((item) => item.row._id === currentId);
    const nextIdx = currentIdx < 0 ? 0 : Math.max(0, Math.min(list.length - 1, currentIdx + delta));
    this.selectedRecordId.set(list[nextIdx].row._id);
  }
  _isPointerOutsideDialog(event) {
    const dialog = this._reviewDialogRef?.nativeElement;
    if (!dialog)
      return false;
    const r = dialog.getBoundingClientRect();
    return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
  }
  _hydrateFiltersFromQueryParams() {
    const qp = this._route.snapshot.queryParamMap;
    const step = qp.get("step");
    if (step && STEP_OPTIONS.includes(step)) {
      this.stepFilter.set(step);
    }
    const status = qp.get("status");
    if (status && STATUS_TABS.includes(status)) {
      this.statusFilter.set(status);
    }
    const search = qp.get("search");
    if (search)
      this.searchInput.set(search);
    const datePreset = qp.get("datePreset");
    if (datePreset && DATE_PRESETS.includes(datePreset) && datePreset !== "custom") {
      this.datePreset.set(datePreset);
    }
    if (qp.get("flagged") === "true")
      this.flaggedOnly.set(true);
    if (qp.get("humanId") === "true")
      this.humanIdOnly.set(true);
    const sort = qp.get("sort");
    if (sort === "createdAt" || sort === "-createdAt" || sort === "status" || sort === "-status") {
      this.sortDirection.set(sort.startsWith("-") ? "desc" : "asc");
      this.sortField.set(sort.replace(/^-/, ""));
    }
  }
  _syncQueryParams() {
    const sortParam = this.sortDirection() === "asc" ? this.sortField() : `-${this.sortField()}`;
    const queryParams = {
      status: this.statusFilter() !== "all" ? this.statusFilter() : null,
      step: this.stepFilter() !== "all" ? this.stepFilter() : null,
      search: this.searchInput().trim() || null,
      datePreset: this.datePreset() !== "all" && this.datePreset() !== "custom" ? this.datePreset() : null,
      flagged: this.flaggedOnly() ? "true" : null,
      humanId: this.humanIdOnly() ? "true" : null,
      sort: sortParam !== "-createdAt" ? sortParam : null
    };
    void this._router.navigate([], {
      relativeTo: this._route,
      queryParams,
      queryParamsHandling: "merge",
      replaceUrl: true
    });
  }
  _currentProjectFlow(project) {
    const flows = project.projectFlows ?? [];
    if (!flows.length)
      return null;
    return flows.find((f) => f.status === "active") ?? flows[0] ?? null;
  }
  _announce(text) {
    this.liveAnnouncement.set("");
    setTimeout(() => this.liveAnnouncement.set(text), 20);
  }
  _showToast(text, tone = "info") {
    this.toastMessage.set({ text, tone });
    this._announce(text);
    if (this._toastTimer)
      clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      this.toastMessage.set(null);
    }, 3200);
  }
  _readStoredViewMode() {
    try {
      const raw = localStorage.getItem(VIEW_MODE_STORAGE_KEY);
      if (raw === "cards" || raw === "table")
        return raw;
    } catch {
    }
    return "table";
  }
  _resolveAvatarSrc(row) {
    const f = pickEnrollmentFaceMedia(row);
    if (!f)
      return null;
    if (f.base64) {
      const cleaned = String(f.base64 || "").replace(/^data:.*;base64,/, "").trim();
      const candidate = `data:image/jpeg;base64,${cleaned}`;
      if (cleaned && isSafeRasterImageDataUrl(candidate)) {
        return this._sanitizer.bypassSecurityTrustUrl(candidate);
      }
      return null;
    }
    if (f.url && isSafeRasterImageDataUrl(f.url)) {
      return this._sanitizer.bypassSecurityTrustUrl(f.url.trim());
    }
    return null;
  }
  _loadProjectName() {
    this._projectsService.getProject(this.projectId).subscribe({
      next: (p) => {
        this.project.set(p);
        this.projectName.set(p?.name ?? null);
      },
      error: () => {
        this.project.set(null);
        this.projectName.set(null);
      }
    });
  }
  _loadFunnel() {
    this._projectsService.getProjectFunnel(this.projectId).subscribe({
      next: (f) => this.funnel.set(f),
      error: () => this.funnel.set(null)
    });
  }
  _buildCurrentFilters() {
    const sortKey = this.sortField();
    const sortParam = this.sortDirection() === "asc" ? sortKey : `-${sortKey}`;
    return __spreadValues({
      search: this.searchInput().trim() || void 0,
      status: this.statusFilter(),
      currentStep: this.stepFilter(),
      sort: sortParam,
      flaggedOnly: this.flaggedOnly() || void 0,
      humanIdOnly: this.humanIdOnly() || void 0
    }, this._resolveDateRange());
  }
  fetchRecords(announce = false, silent = false) {
    if (!silent) {
      this.loading.set(true);
    }
    this.errorKey.set(null);
    const filters = this._buildCurrentFilters();
    this._projectsService.listAppRegistrations(this.projectId, this.pageIndex() + 1, this.pageSize(), filters).subscribe({
      next: (res) => {
        const list = res.data ?? [];
        this.rows.set(list);
        this.total.set(res.total ?? list.length);
        if (list.length > 0) {
          const currentSelected = this.selectedRecordId();
          if (!currentSelected || !list.some((r) => r._id === currentSelected)) {
            this.selectedRecordId.set(list[0]._id);
          }
        } else {
          this.selectedRecordId.set(null);
        }
        this.loading.set(false);
        this.refreshing.set(false);
        if (announce) {
          this._announce(this._transloco.translate("smartEnrollProjects.records.liveResultsCount", {
            count: res.total ?? list.length
          }));
        }
      },
      error: () => {
        this.errorKey.set("smartEnrollProjects.recordsLoadError");
        this.loading.set(false);
        this.refreshing.set(false);
      }
    });
  }
  _resolveDateRange() {
    const preset = this.datePreset();
    if (preset === "all")
      return {};
    const now = DateTime.local();
    let fromDt = null;
    let toDt = null;
    switch (preset) {
      case "today":
        fromDt = now.startOf("day");
        toDt = now.endOf("day");
        break;
      case "thisWeek":
        fromDt = now.startOf("week");
        toDt = now.endOf("week");
        break;
      case "lastWeek": {
        const lastWeek = now.minus({ weeks: 1 });
        fromDt = lastWeek.startOf("week");
        toDt = lastWeek.endOf("week");
        break;
      }
      case "thisMonth":
        fromDt = now.startOf("month");
        toDt = now.endOf("month");
        break;
      case "custom": {
        const start = this.rangeStart.value;
        const end = this.rangeEnd.value;
        if (start)
          fromDt = start.startOf("day");
        if (end)
          toDt = end.endOf("day");
        break;
      }
    }
    const range = {};
    if (fromDt?.isValid)
      range.createdFrom = fromDt.toUTC().toISO() ?? void 0;
    if (toDt?.isValid)
      range.createdTo = toDt.toUTC().toISO() ?? void 0;
    return range;
  }
  static {
    this.\u0275fac = function ProjectRecordsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProjectRecordsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProjectRecordsComponent, selectors: [["project-records"]], viewQuery: function ProjectRecordsComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
        \u0275\u0275viewQuery(_c1, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._reviewDialogRef = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._searchFieldRef = _t.first);
      }
    }, hostBindings: function ProjectRecordsComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown", function ProjectRecordsComponent_keydown_HostBindingHandler($event) {
          return ctx.onWindowKeydown($event);
        }, false, \u0275\u0275resolveWindow);
      }
    }, decls: 214, vars: 159, consts: [["searchField", ""], ["reviewDialog", ""], ["picker", ""], [1, "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "border-b", "border-zinc-200/80", "bg-white", "dark:border-zinc-800", "dark:bg-zinc-950"], [1, "mx-auto", "max-w-[1480px]", "px-5", "pt-5", "md:px-7", "md:pt-6"], ["aria-label", "Breadcrumb", 1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-stone-500", "dark:text-stone-400"], ["routerLink", "/chat", 1, "cursor-pointer", "text-stone-600", "underline-offset-4", "transition-colors", "hover:text-stone-900", "hover:underline", "dark:text-stone-400", "dark:hover:text-white"], [1, "icon-size-4", "mx-1.5", "text-stone-400", 3, "svgIcon"], ["routerLink", "/smart-enroll/projects", 1, "cursor-pointer", "text-stone-600", "underline-offset-4", "transition-colors", "hover:text-stone-900", "hover:underline", "dark:text-stone-400", "dark:hover:text-white"], [1, "max-w-[240px]", "cursor-pointer", "truncate", "text-stone-600", "underline-offset-4", "transition-colors", "hover:text-stone-900", "hover:underline", "dark:text-stone-400", "dark:hover:text-white", 3, "routerLink"], [1, "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-4", "pb-4"], [1, "flex", "min-w-0", "items-center", "gap-3"], ["type", "button", 1, "inline-flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-stone-200/90", "bg-white", "text-stone-600", "shadow-xs", "transition-colors", "hover:border-stone-300", "hover:bg-stone-50", "hover:text-stone-900", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-300", "dark:hover:bg-gray-800", "dark:hover:text-white", 3, "click"], [1, "!h-4.5", "!w-4.5", "!text-[18px]"], [1, "min-w-0"], [1, "flex", "flex-wrap", "items-center", "gap-2.5"], [1, "text-xl", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white", "md:text-2xl"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100", "px-2.5", "py-0.5", "text-xs", "font-semibold", "tabular-nums", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], [1, "mt-0.5", "truncate", "text-xs", "text-stone-500", "dark:text-stone-400", "sm:text-sm"], ["role", "toolbar", 1, "flex", "flex-wrap", "items-center", "gap-2"], ["role", "group", 1, "flex", "items-center", "gap-1.5"], ["type", "button", 1, "inline-flex", "min-h-[34px]", "items-center", "gap-1.5", "rounded-xl", "border", "px-3", "py-1.5", "text-xs", "font-semibold", "transition-all", 3, "click", "title", "ngClass"], ["aria-hidden", "true", 1, "h-2", "w-2", "rounded-full", 3, "ngClass"], ["type", "button", 1, "inline-flex", "h-[34px]", "w-[34px]", "items-center", "justify-center", "rounded-xl", "border", "border-stone-200/90", "bg-white", "text-stone-600", "shadow-xs", "transition-colors", "hover:bg-stone-50", "hover:text-stone-900", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-300", "dark:hover:bg-gray-800", 3, "click", "title"], [1, "!h-4", "!w-4", "!text-[16px]"], ["type", "button", 1, "inline-flex", "min-h-[34px]", "items-center", "gap-1.5", "rounded-xl", "border", "border-stone-200/90", "bg-white", "px-3", "py-1.5", "text-xs", "font-semibold", "text-stone-700", "shadow-xs", "transition-colors", "hover:bg-stone-50", "hover:text-stone-900", "disabled:opacity-50", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200", "dark:hover:bg-gray-800", 3, "disabled"], ["type", "button", 1, "inline-flex", "min-h-[34px]", "items-center", "gap-1.5", "rounded-xl", "border", "border-stone-200/90", "bg-white", "px-3", "py-1.5", "text-xs", "font-medium", "text-stone-700", "shadow-xs", "transition-colors", "hover:bg-stone-50", "hover:text-stone-900", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200", "dark:hover:bg-gray-800", 3, "click"], [1, "hidden", "sm:inline"], ["role", "tablist", 1, "records-tablist", "-mx-1", "border-t", "border-stone-100", "px-1", "dark:border-gray-800/80"], ["type", "button", "role", "tab", 1, "records-tab"], ["role", "status", "aria-live", "polite", 1, "sr-only"], [1, "fixed", "right-6", "top-20", "z-50", "flex", "items-center", "gap-2", "rounded-xl", "border", "px-3.5", "py-2.5", "text-xs", "font-semibold", "shadow-lg", "backdrop-blur-md", 3, "ngClass"], [1, "flex", "flex-auto", "flex-col", "px-5", "pb-28", "pt-6", "md:px-7", "md:pt-7"], [1, "mx-auto", "grid", "w-full", "max-w-[1480px]", "grid-cols-1", "gap-5", "lg:grid-cols-[minmax(0,1fr)_316px]"], [1, "flex", "min-w-0", "flex-col", "gap-4"], [1, "grid", "grid-cols-2", "gap-2.5", "sm:grid-cols-4", "lg:hidden"], ["type", "button", 1, "flex", "flex-col", "rounded-xl", "border", "bg-white", "p-3", "text-left", "transition-all", "dark:bg-zinc-900/90", 3, "click", "ngClass"], [1, "flex", "items-center", "gap-1.5"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-zinc-400"], [1, "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-1.5", "text-xl", "font-semibold", "tabular-nums", "text-zinc-900", "dark:text-white"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-emerald-500"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-zinc-500"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-rose-500"], [1, "rounded-2xl", "border", "border-stone-200/85", "bg-white", "p-3.5", "shadow-xs", "dark:border-gray-800", "dark:bg-gray-900/90"], [1, "relative", "min-w-[210px]", "flex-1"], [1, "pointer-events-none", "absolute", "left-3", "top-1/2", "!h-4.5", "!w-4.5", "-translate-y-1/2", "!text-[18px]", "text-stone-400", "dark:text-stone-500"], ["type", "search", 1, "w-full", "rounded-xl", "border", "border-stone-200/90", "bg-stone-50/70", "py-2", "pl-9", "pr-12", "text-sm", "text-stone-900", "placeholder:text-stone-400", "transition-colors", "focus:border-indigo-500", "focus:bg-white", "focus:outline-none", "focus:ring-2", "focus:ring-indigo-500/20", "dark:border-gray-700", "dark:bg-gray-950/70", "dark:text-white", "dark:placeholder:text-stone-500", "dark:focus:border-indigo-400", "dark:focus:bg-gray-900", 3, "ngModelChange", "ngModel", "placeholder"], ["type", "button", 1, "absolute", "right-2.5", "top-1/2", "inline-flex", "h-5", "w-5", "-translate-y-1/2", "items-center", "justify-center", "rounded-full", "text-stone-400", "hover:bg-stone-200/80", "hover:text-stone-700", "dark:hover:bg-gray-700", "dark:hover:text-stone-200"], ["aria-hidden", "true", 1, "pointer-events-none", "absolute", "right-2.5", "top-1/2", "hidden", "-translate-y-1/2", "rounded-md", "border", "border-stone-200", "bg-white", "px-1.5", "py-0.5", "font-mono", "text-[10px]", "font-semibold", "text-stone-400", "sm:inline-block", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-500"], [1, "relative", "w-full", "sm:w-44"], ["name", "stepFilter", 1, "records-select", "w-full", "rounded-xl", "border", "border-stone-200/90", "bg-stone-50/70", "py-2", "pl-3.5", "pr-9", "text-sm", "font-medium", "text-stone-700", "transition-colors", "focus:border-indigo-500", "focus:bg-white", "focus:outline-none", "focus:ring-2", "focus:ring-indigo-500/20", "dark:border-gray-700", "dark:bg-gray-950/70", "dark:text-stone-200", "dark:focus:border-indigo-400", "dark:focus:bg-gray-900", 3, "ngModelChange", "ngModel"], [3, "value"], [1, "records-select-chevron", "pointer-events-none", "absolute", "right-2.5", "top-1/2", "!h-4", "!w-4", "-translate-y-1/2", "!text-[16px]", "text-stone-400", "dark:text-stone-500"], ["role", "group", 1, "inline-flex", "shrink-0", "items-center", "rounded-xl", "border", "border-stone-200/90", "bg-stone-100/80", "p-1", "dark:border-gray-700", "dark:bg-gray-950"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "px-2.5", "py-1.5", "text-xs", "font-semibold", "transition-all", 3, "click", "ngClass"], [1, "mt-3", "flex", "flex-wrap", "items-center", "justify-between", "gap-2.5", "border-t", "border-stone-100", "pt-3", "dark:border-gray-800/80"], [1, "flex", "flex-wrap", "items-center", "gap-1.5"], ["type", "button", 1, "inline-flex", "items-center", "rounded-full", "px-3", "py-1", "text-xs", "font-medium", "transition-all", 3, "ngClass"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "ml-1", "w-64"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-full", "px-2.5", "py-1", "text-xs", "font-medium", "transition-all", 3, "click", "ngClass"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", 3, "ngClass"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100", "px-2.5", "py-1", "text-xs", "font-medium", "text-zinc-700", "transition-colors", "hover:bg-zinc-200", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200", "dark:hover:bg-zinc-700"], ["role", "alert", 1, "flex", "items-center", "gap-3", "rounded-2xl", "border", "border-rose-200/90", "bg-gradient-to-r", "from-rose-50", "via-white", "to-indigo-50/70", "p-4", "text-sm", "text-rose-950", "dark:border-rose-900/60", "dark:from-rose-950/55", "dark:via-gray-900/90", "dark:to-indigo-950/40", "dark:text-rose-100"], [1, "flex", "flex-col", "items-center", "justify-center", "rounded-2xl", "border", "border-dashed", "border-stone-300/90", "bg-white", "px-6", "py-16", "text-center", "shadow-xs", "dark:border-gray-700", "dark:bg-gray-900/60"], [1, "hidden", "flex-col", "gap-4", "self-start", "pb-16", "lg:sticky", "lg:top-6", "lg:flex"], [1, "rounded-xl", "border", "border-zinc-200/85", "bg-white", "p-5", "dark:border-zinc-800", "dark:bg-zinc-900/90", 2, "box-shadow", "0 1px 2px rgba(15, 23, 42, 0.03)"], [1, "flex", "items-center", "justify-between"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "font-mono", "text-xs", "font-medium", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-4", "flex", "items-center", "gap-4"], [1, "relative", "flex", "h-20", "w-20", "shrink-0", "items-center", "justify-center"], ["viewBox", "0 0 96 96", "aria-hidden", "true", 1, "h-20", "w-20", "-rotate-90"], ["cx", "48", "cy", "48", "fill", "none", "stroke", "currentColor", "stroke-width", "5.5", 1, "text-zinc-100", "dark:text-zinc-800"], ["cx", "48", "cy", "48", "fill", "none", "stroke", "currentColor", "stroke-width", "5.5", "stroke-linecap", "round", 1, "radial-ring-progress", "text-zinc-900", "dark:text-zinc-100"], [1, "absolute", "inset-0", "flex", "flex-col", "items-center", "justify-center"], [1, "text-lg", "font-semibold", "tabular-nums", "text-zinc-900", "dark:text-white"], [1, "min-w-0", "flex-1"], [1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-1", "text-xs", "leading-relaxed", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-5", "grid", "grid-cols-2", "gap-2.5"], ["type", "button", 1, "group", "flex", "flex-col", "rounded-xl", "border", "bg-zinc-50/70", "p-3", "text-left", "transition-colors", "hover:bg-white", "dark:bg-zinc-950/60", "dark:hover:bg-zinc-800/70", 3, "click", "ngClass"], ["role", "region", 1, "fixed", "bottom-6", "left-1/2", "z-40", "flex", "-translate-x-1/2", "flex-wrap", "items-center", "gap-2", "rounded-xl", "border", "border-zinc-700/80", "bg-zinc-900/95", "px-4", "py-2.5", "text-xs", "font-medium", "text-white", "shadow-2xl", "backdrop-blur-md", "dark:border-zinc-700", "dark:bg-zinc-900/95"], ["id", "records-review-dialog", "aria-labelledby", "records-review-title", "closedby", "any", 1, "records-dialog", 3, "close", "pointerdown", "pointerup"], [1, "overflow-hidden", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "shadow-2xl", "dark:border-gray-700", "dark:bg-gray-900"], ["type", "button", 1, "inline-flex", "min-h-[34px]", "items-center", "gap-1.5", "rounded-xl", "border", "border-stone-200/90", "bg-white", "px-3", "py-1.5", "text-xs", "font-semibold", "text-stone-700", "shadow-xs", "transition-colors", "hover:bg-stone-50", "hover:text-stone-900", "disabled:opacity-50", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200", "dark:hover:bg-gray-800", 3, "click", "disabled"], ["type", "button", "popovertarget", "share-link-popover", 1, "inline-flex", "min-h-[34px]", "items-center", "gap-1.5", "rounded-lg", "bg-zinc-900", "px-3.5", "py-1.5", "text-xs", "font-medium", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"], ["id", "share-link-popover", "popover", "auto", 1, "records-popover"], [1, "w-80", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-4", "shadow-xl", "dark:border-gray-700", "dark:bg-gray-900"], [1, "text-xs", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-0.5", "text-[11px]", "text-stone-500", "dark:text-stone-400"], [1, "mt-3", "flex", "items-center", "gap-2", "rounded-xl", "border", "border-stone-200/90", "bg-stone-50", "px-2.5", "py-2", "dark:border-gray-700", "dark:bg-gray-950"], [1, "min-w-0", "flex-1", "truncate", "font-mono", "text-[11px]", "text-stone-700", "dark:text-stone-300"], [1, "mt-3", "flex", "items-center", "gap-2"], ["type", "button", 1, "inline-flex", "flex-1", "items-center", "justify-center", "gap-1.5", "rounded-lg", "bg-zinc-900", "px-3", "py-2", "text-xs", "font-medium", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], ["type", "button", 1, "inline-flex", "items-center", "justify-center", "gap-1", "rounded-xl", "border", "border-stone-200/90", "bg-white", "px-3", "py-2", "text-xs", "font-semibold", "text-stone-700", "transition-colors", "hover:bg-stone-50", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200", "dark:hover:bg-gray-700", 3, "click"], ["type", "button", "role", "tab", 1, "records-tab", 3, "click"], [1, "inline-flex", "min-w-[20px]", "items-center", "justify-center", "rounded-full", "px-1.5", "py-0.5", "text-[11px]", "font-semibold", "tabular-nums", "transition-colors", 3, "ngClass"], ["type", "button", 1, "absolute", "right-2.5", "top-1/2", "inline-flex", "h-5", "w-5", "-translate-y-1/2", "items-center", "justify-center", "rounded-full", "text-stone-400", "hover:bg-stone-200/80", "hover:text-stone-700", "dark:hover:bg-gray-700", "dark:hover:text-stone-200", 3, "click"], ["type", "button", 1, "inline-flex", "items-center", "rounded-full", "px-3", "py-1", "text-xs", "font-medium", "transition-all", 3, "click", "ngClass"], [3, "rangePicker"], ["matStartDate", "", 3, "dateChange", "formControl", "placeholder"], ["matEndDate", "", 3, "dateChange", "formControl", "placeholder"], ["matIconSuffix", "", 3, "for"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100", "px-2.5", "py-1", "text-xs", "font-medium", "text-zinc-700", "transition-colors", "hover:bg-zinc-200", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200", "dark:hover:bg-zinc-700", 3, "click"], [1, "flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-xl", "bg-rose-600", "text-white"], [1, "!h-4.5", "!w-4.5", "!text-[18px]", "!text-white"], [1, "font-medium"], [1, "overflow-hidden", "rounded-2xl", "border", "border-stone-200/85", "bg-white", "p-4", "shadow-xs", "dark:border-gray-800", "dark:bg-gray-900/90"], [1, "grid", "grid-cols-1", "gap-4", "sm:grid-cols-2", "xl:grid-cols-3"], [1, "flex", "flex-col", "gap-3"], [1, "flex", "items-center", "gap-4", "border-b", "border-stone-100", "pb-3", "last:border-none", "last:pb-0", "dark:border-gray-800"], [1, "records-skeleton", "h-10", "w-10", "shrink-0", "rounded-full"], [1, "flex", "flex-1", "flex-col", "gap-1.5"], [1, "records-skeleton", "h-3.5", "w-40", "rounded-md"], [1, "records-skeleton", "h-3", "w-56", "rounded-md"], [1, "records-skeleton", "hidden", "h-6", "w-24", "rounded-full", "sm:block"], [1, "records-skeleton", "hidden", "h-3", "w-28", "rounded-full", "md:block"], [1, "records-skeleton", "hidden", "h-3.5", "w-24", "rounded-md", "lg:block"], [1, "flex", "flex-col", "items-center", "rounded-2xl", "border", "border-stone-200/85", "bg-white", "p-5", "shadow-xs", "dark:border-gray-800", "dark:bg-gray-900/90"], [1, "flex", "w-full", "justify-between"], [1, "records-skeleton", "h-5", "w-20", "rounded-full"], [1, "records-skeleton", "h-5", "w-14", "rounded-full"], [1, "records-skeleton", "mt-4", "h-14", "w-14", "rounded-full"], [1, "records-skeleton", "mt-3", "h-4", "w-32", "rounded-md"], [1, "records-skeleton", "mt-1.5", "h-3", "w-44", "rounded-md"], [1, "records-skeleton", "mt-5", "h-2", "w-full", "rounded-full"], [1, "mt-4", "flex", "w-full", "justify-between", "border-t", "border-stone-100", "pt-3", "dark:border-gray-800"], [1, "records-skeleton", "h-3", "w-20", "rounded-md"], [1, "records-skeleton", "h-3", "w-16", "rounded-md"], [1, "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-2xl", "bg-gradient-to-br", "from-indigo-50", "to-blue-50", "text-indigo-600", "ring-1", "ring-inset", "ring-indigo-200/70", "dark:from-indigo-950/70", "dark:to-blue-950/60", "dark:text-indigo-300", "dark:ring-indigo-800/60"], [1, "!h-6", "!w-6", "!text-[24px]"], [1, "mt-4", "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], ["type", "button", 1, "mt-4", "inline-flex", "items-center", "gap-1.5", "rounded-xl", "bg-stone-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-stone-800", "dark:bg-white", "dark:text-stone-900", "dark:hover:bg-stone-100"], ["type", "button", 1, "mt-4", "inline-flex", "items-center", "gap-1.5", "rounded-xl", "bg-stone-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-stone-800", "dark:bg-white", "dark:text-stone-900", "dark:hover:bg-stone-100", 3, "click"], [1, "overflow-hidden", "rounded-2xl", "border", "border-stone-200/85", "bg-white", "shadow-xs", "dark:border-gray-800", "dark:bg-gray-900/90"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "rounded-2xl", "border", "border-stone-200/85", "bg-white", "px-4", "py-3", "text-xs", "shadow-xs", "dark:border-gray-800", "dark:bg-gray-900/90"], [1, "flex", "flex-wrap", "items-center", "gap-3", "text-stone-500", "dark:text-stone-400"], [1, "tabular-nums"], [1, "inline-flex", "items-center", "gap-2"], [1, "relative"], ["name", "pageSize", 1, "records-select", "rounded-lg", "border", "border-stone-200", "bg-stone-50", "py-1", "pl-2.5", "pr-7", "text-xs", "font-semibold", "text-stone-800", "focus:border-indigo-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200", 3, "ngModelChange", "ngModel"], [1, "records-select-chevron", "pointer-events-none", "absolute", "right-1.5", "top-1/2", "!h-3.5", "!w-3.5", "-translate-y-1/2", "!text-[14px]", "text-stone-400"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "border", "border-stone-200", "bg-white", "px-2.5", "py-1.5", "font-medium", "text-stone-700", "transition-colors", "hover:bg-stone-50", "disabled:cursor-not-allowed", "disabled:opacity-40", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200", "dark:hover:bg-gray-800", 3, "click", "disabled"], [1, "px-2", "font-semibold", "tabular-nums", "text-stone-700", "dark:text-stone-300"], ["tabindex", "0", "role", "region", "aria-labelledby", "records-table-caption", 1, "records-table-wrap"], [1, "records-table"], ["id", "records-table-caption", 1, "sr-only"], ["scope", "col", 1, "w-9", "pr-0"], ["type", "checkbox", 1, "records-checkbox", "h-4", "w-4", "cursor-pointer", "rounded", "border", "border-stone-300", "bg-white", "accent-indigo-600", "focus:ring-indigo-500", "dark:border-gray-600", "dark:bg-gray-900", 3, "change", "checked", "indeterminate"], ["scope", "col"], ["type", "button", "aria-description", "Sortable", 1, "sort-btn", 3, "click"], ["aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "!text-[14px]"], ["scope", "col", 1, "lg:hidden", "min-[1580px]:table-cell"], ["scope", "col", 1, "w-10", "text-right"], [1, "sr-only"], [1, "records-row", 3, "is-selected", "ngClass"], [1, "records-row", 3, "click", "dblclick", "ngClass"], [1, "records-select-cell", "w-9", "pr-0"], ["type", "checkbox", 1, "records-checkbox", "h-4", "w-4", "cursor-pointer", "rounded", "border", "border-stone-300", "bg-white", "accent-indigo-600", "focus:ring-indigo-500", "dark:border-gray-600", "dark:bg-gray-900", 3, "click", "change", "checked"], [1, "records-enrollee-cell"], [1, "relative", "shrink-0"], ["alt", "", "loading", "lazy", "decoding", "async", 1, "h-10", "w-10", "rounded-full", "object-cover", "ring-2", "ring-white", "dark:ring-gray-900", 3, "src"], [1, "relative", "flex", "h-10", "w-10", "items-center", "justify-center", "overflow-hidden", "rounded-full", "border", "border-indigo-200/90", "bg-gradient-to-br", "from-indigo-50", "via-blue-50", "to-violet-50", "dark:border-indigo-800/70", "dark:from-indigo-950/60", "dark:via-gray-900", "dark:to-violet-950/60", 3, "matTooltip"], ["aria-hidden", "true", 1, "flex", "h-10", "w-10", "items-center", "justify-center", "rounded-full", "bg-gradient-to-br", "from-stone-100", "to-stone-200/80", "text-xs", "font-bold", "tracking-wide", "text-stone-600", "ring-1", "ring-inset", "ring-stone-200/90", "dark:from-gray-800", "dark:to-gray-700", "dark:text-stone-300", "dark:ring-gray-700"], ["aria-hidden", "true", 1, "absolute", "-bottom-0.5", "-right-0.5", "h-3", "w-3", "rounded-full", "ring-2", "ring-white", "dark:ring-gray-900", 3, "ngClass"], [1, "block", "max-w-[175px]", "truncate", "text-sm", "font-semibold", "text-stone-900", "underline-offset-2", "hover:text-indigo-600", "hover:underline", "dark:text-white", "dark:hover:text-indigo-400", 3, "routerLink"], [1, "mt-0.5", "flex", "flex-wrap", "items-center", "gap-1.5", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "max-w-[165px]", "truncate"], [1, "inline-flex", "items-center", "rounded", "bg-stone-100", "px-1.5", "py-0.5", "font-mono", "text-[10px]", "font-medium", "text-stone-600", "dark:bg-gray-800", "dark:text-stone-300"], [1, "flex", "flex-col", "items-start", "gap-1"], [1, "flex", "flex-wrap", "items-center", "gap-1"], [1, "inline-flex", "items-center", "gap-1.5", "whitespace-nowrap", "rounded-full", "px-2.5", "py-0.5", "text-xs", "font-semibold", 3, "ngClass"], [1, "h-1.5", "w-1.5", "rounded-full", 3, "ngClass"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100/90", "px-2", "py-0.5", "text-[10px]", "font-medium", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200", 3, "matTooltip"], [1, "flex", "min-w-[128px]", "flex-col", "gap-1.5", 3, "matTooltip"], [1, "flex", "items-center", "gap-2"], ["aria-hidden", "true", 1, "grid", "flex-1", "grid-cols-4", "gap-1"], [1, "h-1.5", "rounded-full", "transition-colors", 3, "ngClass"], [1, "w-8", "text-right", "text-xs", "font-semibold", "tabular-nums", "text-stone-700", "dark:text-stone-300"], [1, "flex", "items-center", "gap-2", "text-[11px]", "tabular-nums", "text-stone-500", "dark:text-stone-400"], [1, "inline-flex", "whitespace-nowrap", "rounded-lg", "bg-stone-100/90", "px-2.5", "py-1", "text-xs", "font-medium", "text-stone-700", "dark:bg-gray-800", "dark:text-stone-300"], [1, "whitespace-nowrap", "text-xs", "font-medium", "tabular-nums", "text-stone-600", "dark:text-stone-300", "lg:hidden", "min-[1580px]:table-cell"], [1, "whitespace-nowrap", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "tabular-nums", 3, "title"], [1, "text-right"], [1, "inline-flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "text-stone-400", "transition-colors", "hover:bg-indigo-50", "hover:text-indigo-600", "dark:text-stone-500", "dark:hover:bg-indigo-950/60", "dark:hover:text-indigo-300", 3, "routerLink"], [1, "!h-4", "!w-4", "text-indigo-600", "dark:text-indigo-400", 3, "svgIcon"], [1, "!h-3", "!w-3", "!text-[12px]", "text-zinc-500", "dark:text-zinc-400"], [1, "inline-flex", "items-center", "gap-1", "rounded-md", "px-1.5", "py-0.5", "text-[10px]", "font-semibold", 3, "ngClass"], [1, "!h-3", "!w-3", "!text-[11px]"], [1, "font-semibold", "text-stone-700", "dark:text-stone-200"], [1, "group", "relative", "flex", "cursor-pointer", "flex-col", "rounded-2xl", "border", "bg-white", "p-5", "shadow-xs", "transition-all", "hover:-translate-y-0.5", "hover:shadow-md", "dark:bg-gray-900/90", 3, "ngClass"], [1, "group", "relative", "flex", "cursor-pointer", "flex-col", "rounded-2xl", "border", "bg-white", "p-5", "shadow-xs", "transition-all", "hover:-translate-y-0.5", "hover:shadow-md", "dark:bg-gray-900/90", 3, "click", "dblclick", "ngClass"], [1, "flex", "items-center", "justify-between", "gap-2"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", 3, "ngClass"], [1, "flex", "items-center", "gap-1"], [1, "inline-flex", "items-center", "gap-0.5", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100", "px-2", "py-0.5", "text-[10px]", "font-medium", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200", 3, "matTooltip"], [1, "inline-flex", "h-7", "w-7", "items-center", "justify-center", "rounded-lg", "text-stone-400", "transition-colors", "hover:bg-indigo-50", "hover:text-indigo-600", "dark:hover:bg-indigo-950/60", "dark:hover:text-indigo-300", 3, "routerLink"], [1, "mt-4", "flex", "flex-col", "items-center", "text-center"], ["alt", "", "loading", "lazy", "decoding", "async", 1, "h-14", "w-14", "rounded-full", "object-cover", "ring-4", "ring-stone-50", "dark:ring-gray-800", 3, "src"], [1, "flex", "h-14", "w-14", "items-center", "justify-center", "rounded-full", "border", "border-indigo-200/90", "bg-gradient-to-br", "from-indigo-50", "via-blue-50", "to-violet-50", "dark:border-indigo-800/70", "dark:from-indigo-950/60", "dark:via-gray-900", "dark:to-violet-950/60"], [1, "flex", "h-14", "w-14", "items-center", "justify-center", "rounded-full", "bg-gradient-to-br", "from-stone-100", "to-stone-200", "text-base", "font-bold", "text-stone-600", "ring-4", "ring-stone-50", "dark:from-gray-800", "dark:to-gray-700", "dark:text-stone-200", "dark:ring-gray-800/70"], ["aria-hidden", "true", 1, "absolute", "bottom-0", "right-0", "h-3.5", "w-3.5", "rounded-full", "ring-2", "ring-white", "dark:ring-gray-900", 3, "ngClass"], [1, "mt-3", "max-w-full", "truncate", "text-sm", "font-semibold", "text-stone-900", "hover:text-indigo-600", "hover:underline", "dark:text-white", "dark:hover:text-indigo-400", 3, "routerLink"], [1, "mt-0.5", "max-w-full", "truncate", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "mt-2", "flex", "flex-wrap", "items-center", "justify-center", "gap-1"], [1, "mt-5", "flex", "items-center", "gap-2.5", 3, "matTooltip"], [1, "h-1.5", "rounded-full", 3, "ngClass"], [1, "text-xs", "font-bold", "tabular-nums", "text-stone-700", "dark:text-stone-200"], [1, "mt-4", "flex", "items-center", "justify-between", "gap-2", "border-t", "border-stone-100", "pt-3", "dark:border-gray-800/80"], [1, "truncate", "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "text-stone-500", "dark:text-stone-400"], [1, "shrink-0", "text-[11px]", "font-medium", "tabular-nums", "text-stone-400", "dark:text-stone-500", 3, "title"], [1, "!h-6", "!w-6", "text-indigo-600", "dark:text-indigo-400", 3, "svgIcon"], [1, "inline-flex", "items-center", "rounded-md", "bg-stone-100", "px-2", "py-0.5", "font-mono", "text-[10px]", "font-medium", "text-stone-600", "dark:bg-gray-800", "dark:text-stone-300"], [1, "inline-flex", "items-center", "gap-0.5", "rounded-md", "px-1.5", "py-0.5", "text-[10px]", "font-semibold", 3, "ngClass"], [1, "text-[10px]", "font-bold", "uppercase", "tracking-widest", "text-stone-400", "dark:text-stone-500"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-md", "bg-stone-100", "px-2", "py-0.5", "font-mono", "text-[10px]", "font-semibold", "text-stone-600", "transition-colors", "hover:bg-stone-200", "dark:bg-gray-800", "dark:text-stone-300", "dark:hover:bg-gray-700", 3, "click", "matTooltip"], [1, "!h-3", "!w-3", "!text-[12px]"], [1, "mt-3.5", "flex", "items-center", "gap-3"], ["alt", "", 1, "h-12", "w-12", "rounded-full", "object-cover", "ring-2", "ring-stone-100", "dark:ring-gray-800", 3, "src"], [1, "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100", "text-sm", "font-semibold", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], [1, "absolute", "-bottom-0.5", "-right-0.5", "h-3.5", "w-3.5", "rounded-full", "ring-2", "ring-white", "dark:ring-gray-900", 3, "ngClass"], [1, "truncate", "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], [1, "truncate", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "mt-0.5", "text-xs", "tabular-nums", "text-stone-500", "dark:text-stone-400"], [1, "mt-3", "flex", "flex-wrap", "items-center", "gap-1.5"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100", "px-2", "py-0.5", "text-[10px]", "font-medium", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], [1, "inline-flex", "items-center", "rounded-full", "bg-stone-100", "px-2", "py-0.5", "font-mono", "text-[10px]", "font-medium", "text-stone-700", "dark:bg-gray-800", "dark:text-stone-300"], [1, "mt-2.5", "flex", "flex-wrap", "items-center", "gap-1"], [1, "mt-3.5", "grid", "grid-cols-2", "gap-2.5", "rounded-xl", "bg-stone-50/90", "p-3", "dark:bg-gray-950/70"], [1, "mt-3.5", "flex", "flex-col", "gap-1.5", "border-t", "border-zinc-100", "pt-3", "dark:border-zinc-800/80"], [1, "flex", "items-center", "justify-between", "text-xs"], [1, "mt-3", "rounded-lg", "border", "border-zinc-200/90", "bg-zinc-50/80", "p-3", "text-xs", "leading-relaxed", "text-zinc-700", "dark:border-zinc-800", "dark:bg-zinc-950/60", "dark:text-zinc-300"], [1, "mt-3.5", "grid", "grid-cols-2", "gap-2", "border-t", "border-stone-100", "pt-3.5", "dark:border-gray-800/80"], ["type", "button", 1, "inline-flex", "items-center", "justify-center", "gap-1.5", "rounded-xl", "border", "border-stone-200/90", "bg-white", "px-2.5", "py-2", "text-[11px]", "font-semibold", "text-stone-700", "transition-colors", "hover:bg-stone-50", "disabled:opacity-50", "dark:border-gray-700", "dark:bg-gray-800/80", "dark:text-stone-200", "dark:hover:bg-gray-800", 3, "disabled"], [1, "mt-2", "grid", "grid-cols-2", "gap-2"], [1, "mt-3"], [1, "inline-flex", "w-full", "items-center", "justify-center", "gap-2", "rounded-lg", "border", "border-zinc-200/90", "bg-zinc-50", "px-4", "py-2", "text-xs", "font-medium", "text-zinc-900", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-100", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-100", "dark:hover:bg-zinc-700", 3, "routerLink"], [1, "mt-2.5", "flex", "items-center", "justify-center", "gap-2", "text-[10px]", "text-stone-400", "dark:text-stone-500"], [1, "inline-flex", "items-center", "gap-1"], [1, "rounded", "border", "border-stone-200", "bg-stone-50", "px-1", "py-0.5", "font-mono", "text-[9px]", "dark:border-gray-700", "dark:bg-gray-800"], [1, "inline-flex", "items-center", "gap-1", "rounded-md", "px-2", "py-0.5", "text-[10px]", "font-semibold", 3, "ngClass"], [1, "flex", "items-center", "justify-between", "text-[11px]"], [1, "font-medium", "text-stone-500", "dark:text-stone-400"], [1, "font-bold", "tabular-nums", "text-stone-900", "dark:text-white"], [1, "mt-1.5", "h-1.5", "overflow-hidden", "rounded-full", "bg-zinc-200", "dark:bg-zinc-800"], [1, "h-full", "rounded-full", 3, "ngClass"], [1, "font-medium", "text-zinc-500", "dark:text-zinc-400"], [1, "font-semibold", "tabular-nums", "text-zinc-900", "dark:text-white"], [1, "font-medium", "text-zinc-600", "dark:text-zinc-300"], [1, "inline-flex", "items-center", "gap-1", "text-[11px]", "font-medium", 3, "ngClass"], [1, "!h-3.5", "!w-3.5", "!text-[13px]"], [1, "line-clamp-3"], ["type", "button", 1, "inline-flex", "items-center", "justify-center", "gap-1.5", "rounded-xl", "border", "border-stone-200/90", "bg-white", "px-2.5", "py-2", "text-[11px]", "font-semibold", "text-stone-700", "transition-colors", "hover:bg-stone-50", "disabled:opacity-50", "dark:border-gray-700", "dark:bg-gray-800/80", "dark:text-stone-200", "dark:hover:bg-gray-800", 3, "click", "disabled"], ["type", "button", 1, "inline-flex", "items-center", "justify-center", "gap-1.5", "rounded-lg", "bg-zinc-900", "px-2.5", "py-2", "text-[11px]", "font-medium", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "!text-white", "dark:!text-zinc-900"], ["type", "button", 1, "inline-flex", "items-center", "justify-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-2.5", "py-2", "text-[11px]", "font-medium", "text-zinc-700", "transition-colors", "hover:border-rose-300", "hover:bg-rose-50/50", "hover:text-rose-700", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:border-rose-800", "dark:hover:bg-rose-950/30", "dark:hover:text-rose-400", 3, "click"], [1, "inline-flex", "items-center", "gap-1.5", "pr-1", "font-semibold", "tabular-nums"], [1, "flex", "h-5", "min-w-[20px]", "items-center", "justify-center", "rounded-full", "bg-white", "px-1.5", "text-[11px]", "font-bold", "text-zinc-900"], ["aria-hidden", "true", 1, "h-4", "w-px", "bg-stone-700"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "bg-white/10", "px-3", "py-1.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-white/20"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "bg-white", "px-3", "py-1.5", "text-xs", "font-semibold", "text-zinc-900", "transition-colors", "hover:bg-zinc-200", "disabled:opacity-50", 3, "disabled"], ["type", "button", 1, "inline-flex", "h-7", "w-7", "items-center", "justify-center", "rounded-lg", "text-stone-400", "transition-colors", "hover:bg-white/10", "hover:text-white", 3, "click"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "bg-white/10", "px-3", "py-1.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-white/20", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "!text-white"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "bg-white", "px-3", "py-1.5", "text-xs", "font-semibold", "text-zinc-900", "transition-colors", "hover:bg-zinc-200", "disabled:opacity-50", 3, "click", "disabled"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "!text-zinc-900"], [1, "flex", "items-start", "justify-between", "gap-3", "border-b", "border-zinc-100", "bg-white", "px-5", "py-4", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "flex", "items-center", "gap-3"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", 3, "ngClass"], [1, "!h-5", "!w-5", "!text-[18px]"], ["id", "records-review-title", 1, "text-base", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "text-stone-600", "dark:text-stone-400"], ["type", "button", 1, "inline-flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "text-stone-400", "transition-colors", "hover:bg-stone-100", "hover:text-stone-700", "dark:hover:bg-gray-800", "dark:hover:text-stone-200", 3, "click"], [1, "p-5"], [1, "text-xs", "leading-relaxed", "text-stone-600", "dark:text-stone-300"], [1, "mt-4", "block"], [1, "text-xs", "font-semibold", "text-stone-700", "dark:text-stone-200"], ["rows", "3", "maxlength", "500", 1, "mt-1.5", "w-full", "rounded-xl", "border", "border-stone-200/90", "bg-stone-50/70", "p-3", "text-xs", "text-stone-900", "placeholder:text-stone-400", "focus:border-indigo-500", "focus:bg-white", "focus:outline-none", "focus:ring-2", "focus:ring-indigo-500/20", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", "dark:placeholder:text-stone-500", 3, "ngModelChange", "ngModel", "placeholder"], ["role", "alert", 1, "mt-2", "text-xs", "font-medium", "text-rose-600", "dark:text-rose-400"], [1, "mt-5", "flex", "items-center", "justify-end", "gap-2"], ["type", "button", "autofocus", "", 1, "rounded-xl", "border", "border-stone-200/90", "bg-white", "px-4", "py-2", "text-xs", "font-semibold", "text-stone-700", "transition-colors", "hover:bg-stone-50", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200", "dark:hover:bg-gray-700", 3, "click", "disabled"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "shadow-xs", "transition-colors", "disabled:opacity-50", 3, "click", "disabled", "ngClass"]], template: function ProjectRecordsComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 3)(1, "header", 4)(2, "div", 5)(3, "nav", 6)(4, "a", 7);
        \u0275\u0275text(5, " Verifik ");
        \u0275\u0275elementEnd();
        \u0275\u0275element(6, "mat-icon", 8);
        \u0275\u0275elementStart(7, "a", 9);
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275element(10, "mat-icon", 8);
        \u0275\u0275elementStart(11, "a", 10);
        \u0275\u0275text(12);
        \u0275\u0275elementEnd();
        \u0275\u0275element(13, "mat-icon", 8);
        \u0275\u0275elementStart(14, "span", 11);
        \u0275\u0275text(15);
        \u0275\u0275pipe(16, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(17, "div", 12)(18, "div", 13)(19, "button", 14);
        \u0275\u0275pipe(20, "transloco");
        \u0275\u0275listener("click", function ProjectRecordsComponent_Template_button_click_19_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.goToProject());
        });
        \u0275\u0275elementStart(21, "mat-icon", 15);
        \u0275\u0275text(22, "arrow_back");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(23, "div", 16)(24, "div", 17)(25, "h1", 18);
        \u0275\u0275text(26);
        \u0275\u0275pipe(27, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275template(28, ProjectRecordsComponent_Conditional_28_Template, 2, 1, "span", 19);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "p", 20);
        \u0275\u0275text(30);
        \u0275\u0275pipe(31, "transloco");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(32, "div", 21);
        \u0275\u0275pipe(33, "transloco");
        \u0275\u0275elementStart(34, "div", 22);
        \u0275\u0275pipe(35, "transloco");
        \u0275\u0275elementStart(36, "button", 23);
        \u0275\u0275pipe(37, "transloco");
        \u0275\u0275listener("click", function ProjectRecordsComponent_Template_button_click_36_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.toggleLiveRefresh());
        });
        \u0275\u0275element(38, "span", 24);
        \u0275\u0275elementStart(39, "span");
        \u0275\u0275text(40);
        \u0275\u0275pipe(41, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(42, "button", 25);
        \u0275\u0275pipe(43, "transloco");
        \u0275\u0275pipe(44, "transloco");
        \u0275\u0275listener("click", function ProjectRecordsComponent_Template_button_click_42_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.refreshNow());
        });
        \u0275\u0275elementStart(45, "mat-icon", 26);
        \u0275\u0275text(46, "refresh");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(47, ProjectRecordsComponent_Conditional_47_Template, 7, 6, "button", 27)(48, ProjectRecordsComponent_Conditional_48_Template, 31, 19);
        \u0275\u0275elementStart(49, "button", 28);
        \u0275\u0275listener("click", function ProjectRecordsComponent_Template_button_click_49_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.goToProject());
        });
        \u0275\u0275elementStart(50, "mat-icon", 26);
        \u0275\u0275text(51, "tune");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(52, "span", 29);
        \u0275\u0275text(53);
        \u0275\u0275pipe(54, "transloco");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(55, "div", 30);
        \u0275\u0275pipe(56, "transloco");
        \u0275\u0275repeaterCreate(57, ProjectRecordsComponent_For_58_Template, 7, 8, "button", 31, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(59, "div", 32);
        \u0275\u0275text(60);
        \u0275\u0275elementEnd();
        \u0275\u0275template(61, ProjectRecordsComponent_Conditional_61_Template, 5, 3, "div", 33);
        \u0275\u0275elementStart(62, "main", 34)(63, "div", 35)(64, "section", 36)(65, "div", 37)(66, "button", 38);
        \u0275\u0275listener("click", function ProjectRecordsComponent_Template_button_click_66_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onKpiTileClick("all"));
        });
        \u0275\u0275elementStart(67, "div", 39);
        \u0275\u0275element(68, "span", 40);
        \u0275\u0275elementStart(69, "span", 41);
        \u0275\u0275text(70);
        \u0275\u0275pipe(71, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(72, "span", 42);
        \u0275\u0275text(73);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(74, "button", 38);
        \u0275\u0275listener("click", function ProjectRecordsComponent_Template_button_click_74_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onKpiTileClick("COMPLETED"));
        });
        \u0275\u0275elementStart(75, "div", 39);
        \u0275\u0275element(76, "span", 43);
        \u0275\u0275elementStart(77, "span", 41);
        \u0275\u0275text(78);
        \u0275\u0275pipe(79, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(80, "span", 42);
        \u0275\u0275text(81);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(82, "button", 38);
        \u0275\u0275listener("click", function ProjectRecordsComponent_Template_button_click_82_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onKpiTileClick("NEEDS_MANUAL_VERIFICATION"));
        });
        \u0275\u0275elementStart(83, "div", 39);
        \u0275\u0275element(84, "span", 44);
        \u0275\u0275elementStart(85, "span", 41);
        \u0275\u0275text(86);
        \u0275\u0275pipe(87, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(88, "span", 42);
        \u0275\u0275text(89);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(90, "button", 38);
        \u0275\u0275listener("click", function ProjectRecordsComponent_Template_button_click_90_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onKpiTileClick("FAILED"));
        });
        \u0275\u0275elementStart(91, "div", 39);
        \u0275\u0275element(92, "span", 45);
        \u0275\u0275elementStart(93, "span", 41);
        \u0275\u0275text(94);
        \u0275\u0275pipe(95, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(96, "span", 42);
        \u0275\u0275text(97);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(98, "div", 46)(99, "div", 17)(100, "div", 47)(101, "mat-icon", 48);
        \u0275\u0275text(102, " search ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(103, "input", 49, 0);
        \u0275\u0275pipe(105, "transloco");
        \u0275\u0275pipe(106, "transloco");
        \u0275\u0275listener("ngModelChange", function ProjectRecordsComponent_Template_input_ngModelChange_103_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onSearchModelChange($event));
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(107, ProjectRecordsComponent_Conditional_107_Template, 4, 3, "button", 50)(108, ProjectRecordsComponent_Conditional_108_Template, 2, 0, "kbd", 51);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(109, "div", 52)(110, "select", 53);
        \u0275\u0275pipe(111, "transloco");
        \u0275\u0275listener("ngModelChange", function ProjectRecordsComponent_Template_select_ngModelChange_110_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onStepChange($event));
        });
        \u0275\u0275repeaterCreate(112, ProjectRecordsComponent_For_113_Template, 3, 4, "option", 54, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(114, "mat-icon", 55);
        \u0275\u0275text(115, " expand_more ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(116, "div", 56);
        \u0275\u0275pipe(117, "transloco");
        \u0275\u0275elementStart(118, "button", 57);
        \u0275\u0275listener("click", function ProjectRecordsComponent_Template_button_click_118_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.setViewMode("table"));
        });
        \u0275\u0275elementStart(119, "mat-icon", 26);
        \u0275\u0275text(120, "table_rows");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(121, "span");
        \u0275\u0275text(122);
        \u0275\u0275pipe(123, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(124, "button", 57);
        \u0275\u0275listener("click", function ProjectRecordsComponent_Template_button_click_124_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.setViewMode("cards"));
        });
        \u0275\u0275elementStart(125, "mat-icon", 26);
        \u0275\u0275text(126, "grid_view");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(127, "span");
        \u0275\u0275text(128);
        \u0275\u0275pipe(129, "transloco");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(130, "div", 58)(131, "div", 59);
        \u0275\u0275repeaterCreate(132, ProjectRecordsComponent_For_133_Template, 3, 5, "button", 60, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275template(134, ProjectRecordsComponent_Conditional_134_Template, 12, 13, "mat-form-field", 61);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(135, "div", 59)(136, "button", 62);
        \u0275\u0275listener("click", function ProjectRecordsComponent_Template_button_click_136_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.toggleFlaggedOnly());
        });
        \u0275\u0275elementStart(137, "mat-icon", 63);
        \u0275\u0275text(138, "flag");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(139, "span");
        \u0275\u0275text(140);
        \u0275\u0275pipe(141, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(142, "button", 62);
        \u0275\u0275listener("click", function ProjectRecordsComponent_Template_button_click_142_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.toggleHumanIdOnly());
        });
        \u0275\u0275elementStart(143, "mat-icon", 63);
        \u0275\u0275text(144, "verified_user");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(145, "span");
        \u0275\u0275text(146);
        \u0275\u0275pipe(147, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(148, ProjectRecordsComponent_Conditional_148_Template, 6, 4, "button", 64);
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(149, ProjectRecordsComponent_Conditional_149_Template, 7, 3, "div", 65)(150, ProjectRecordsComponent_Conditional_150_Template, 2, 1)(151, ProjectRecordsComponent_Conditional_151_Template, 8, 4, "div", 66)(152, ProjectRecordsComponent_Conditional_152_Template, 32, 23);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(153, "aside", 67)(154, "div", 68)(155, "div", 69)(156, "h2", 70);
        \u0275\u0275text(157);
        \u0275\u0275pipe(158, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(159, "span", 71);
        \u0275\u0275text(160);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(161, "div", 72)(162, "div", 73);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(163, "svg", 74);
        \u0275\u0275element(164, "circle", 75)(165, "circle", 76);
        \u0275\u0275elementEnd();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(166, "div", 77)(167, "span", 78);
        \u0275\u0275text(168);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(169, "div", 79)(170, "p", 80);
        \u0275\u0275text(171);
        \u0275\u0275pipe(172, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(173, "p", 81);
        \u0275\u0275text(174);
        \u0275\u0275pipe(175, "transloco");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(176, "div", 82)(177, "button", 83);
        \u0275\u0275listener("click", function ProjectRecordsComponent_Template_button_click_177_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onKpiTileClick("all"));
        });
        \u0275\u0275elementStart(178, "div", 39);
        \u0275\u0275element(179, "span", 40);
        \u0275\u0275elementStart(180, "span", 41);
        \u0275\u0275text(181);
        \u0275\u0275pipe(182, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(183, "span", 42);
        \u0275\u0275text(184);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(185, "button", 83);
        \u0275\u0275listener("click", function ProjectRecordsComponent_Template_button_click_185_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onKpiTileClick("COMPLETED"));
        });
        \u0275\u0275elementStart(186, "div", 39);
        \u0275\u0275element(187, "span", 43);
        \u0275\u0275elementStart(188, "span", 41);
        \u0275\u0275text(189);
        \u0275\u0275pipe(190, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(191, "span", 42);
        \u0275\u0275text(192);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(193, "button", 83);
        \u0275\u0275listener("click", function ProjectRecordsComponent_Template_button_click_193_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onKpiTileClick("NEEDS_MANUAL_VERIFICATION"));
        });
        \u0275\u0275elementStart(194, "div", 39);
        \u0275\u0275element(195, "span", 44);
        \u0275\u0275elementStart(196, "span", 41);
        \u0275\u0275text(197);
        \u0275\u0275pipe(198, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(199, "span", 42);
        \u0275\u0275text(200);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(201, "button", 83);
        \u0275\u0275listener("click", function ProjectRecordsComponent_Template_button_click_201_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onKpiTileClick("FAILED"));
        });
        \u0275\u0275elementStart(202, "div", 39);
        \u0275\u0275element(203, "span", 45);
        \u0275\u0275elementStart(204, "span", 41);
        \u0275\u0275text(205);
        \u0275\u0275pipe(206, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(207, "span", 42);
        \u0275\u0275text(208);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275template(209, ProjectRecordsComponent_Conditional_209_Template, 60, 37, "div", 68);
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(210, ProjectRecordsComponent_Conditional_210_Template, 15, 12, "div", 84);
        \u0275\u0275elementStart(211, "dialog", 85, 1);
        \u0275\u0275listener("close", function ProjectRecordsComponent_Template_dialog_close_211_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onReviewDialogClose());
        })("pointerdown", function ProjectRecordsComponent_Template_dialog_pointerdown_211_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onReviewDialogPointerDown($event));
        })("pointerup", function ProjectRecordsComponent_Template_dialog_pointerup_211_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onReviewDialogPointerUp($event));
        });
        \u0275\u0275template(213, ProjectRecordsComponent_Conditional_213_Template, 39, 38, "div", 86);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        let tmp_24_0;
        let tmp_29_0;
        let tmp_89_0;
        let tmp_91_0;
        \u0275\u0275advance(6);
        \u0275\u0275property("svgIcon", "heroicons_solid:chevron-right");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 90, "smartEnrollProjects.title"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("svgIcon", "heroicons_solid:chevron-right");
        \u0275\u0275advance();
        \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(155, _c2, ctx.projectId));
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.projectName() || ctx.projectId, " ");
        \u0275\u0275advance();
        \u0275\u0275property("svgIcon", "heroicons_solid:chevron-right");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 92, "smartEnrollProjects.recordsTitle"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(20, 94, "smartEnrollProjects.backToProject"));
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(27, 96, "smartEnrollProjects.recordsTitle"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.funnelMetrics().total > 0 ? 28 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate2(" ", ctx.projectName() ? ctx.projectName() + " \xB7 " : "", "", \u0275\u0275pipeBind1(31, 98, "smartEnrollProjects.recordsSubtitle"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(33, 100, "smartEnrollProjects.records.commandToolbarLabel"));
        \u0275\u0275advance(2);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(35, 102, "smartEnrollProjects.records.liveGroupLabel"));
        \u0275\u0275advance(2);
        \u0275\u0275property("title", \u0275\u0275pipeBind1(37, 104, "smartEnrollProjects.records.liveTooltip"))("ngClass", ctx.liveRefresh() ? "border-zinc-300 bg-zinc-100 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" : "border-zinc-200/90 bg-white text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800");
        \u0275\u0275attribute("aria-pressed", ctx.liveRefresh());
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.liveRefresh() ? "animate-pulse bg-emerald-500" : "bg-stone-300 dark:bg-gray-600");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(41, 106, "smartEnrollProjects.records.liveButton"));
        \u0275\u0275advance(2);
        \u0275\u0275property("title", \u0275\u0275pipeBind1(43, 108, "smartEnrollProjects.records.refreshNow"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(44, 110, "smartEnrollProjects.records.refreshNow"));
        \u0275\u0275advance(3);
        \u0275\u0275classProp("animate-spin", ctx.refreshing());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.canExport() ? 47 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_24_0 = ctx.liveEnrollmentUrl()) ? 48 : -1, tmp_24_0);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(54, 112, "smartEnrollProjects.records.projectSettings"));
        \u0275\u0275advance(2);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(56, 114, "smartEnrollProjects.filterStatus"));
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.statusTabs);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.liveAnnouncement());
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_29_0 = ctx.toastMessage()) ? 61 : -1, tmp_29_0);
        \u0275\u0275advance(5);
        \u0275\u0275property("ngClass", ctx.statusFilter() === "all" ? "border-zinc-900 dark:border-zinc-100" : "border-zinc-200/85 dark:border-zinc-800");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(71, 116, "smartEnrollProjects.records.kpiTotal"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.funnelMetrics().total, " ");
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.statusFilter() === "COMPLETED" ? "border-zinc-900 dark:border-zinc-100" : "border-zinc-200/85 dark:border-zinc-800");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(79, 118, "smartEnrollProjects.records.kpiVerified"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.funnelMetrics().completed, " ");
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.statusFilter() === "NEEDS_MANUAL_VERIFICATION" ? "border-zinc-900 dark:border-zinc-100" : "border-zinc-200/85 dark:border-zinc-800");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(87, 120, "smartEnrollProjects.records.kpiReview"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.funnelMetrics().needsReview, " ");
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.statusFilter() === "FAILED" ? "border-zinc-900 dark:border-zinc-100" : "border-zinc-200/85 dark:border-zinc-800");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(95, 122, "smartEnrollProjects.records.kpiFailed"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.funnelMetrics().failed, " ");
        \u0275\u0275advance(6);
        \u0275\u0275property("ngModel", ctx.searchInput())("placeholder", \u0275\u0275pipeBind1(105, 124, "smartEnrollProjects.searchRecords"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(106, 126, "smartEnrollProjects.searchRecords"));
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.searchInput() ? 107 : 108);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngModel", ctx.stepFilter());
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(111, 128, "smartEnrollProjects.filterStep"));
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.stepOptions);
        \u0275\u0275advance(4);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(117, 130, "smartEnrollProjects.records.viewToggleLabel"));
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.viewMode() === "table" ? "bg-white text-stone-900 shadow-xs dark:bg-gray-800 dark:text-white" : "text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200");
        \u0275\u0275attribute("aria-pressed", ctx.viewMode() === "table");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(123, 132, "smartEnrollProjects.records.viewTable"));
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.viewMode() === "cards" ? "bg-white text-stone-900 shadow-xs dark:bg-gray-800 dark:text-white" : "text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200");
        \u0275\u0275attribute("aria-pressed", ctx.viewMode() === "cards");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(129, 134, "smartEnrollProjects.records.viewCards"));
        \u0275\u0275advance(4);
        \u0275\u0275repeater(ctx.datePresets);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.datePreset() === "custom" ? 134 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.flaggedOnly() ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "border border-zinc-200/90 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-zinc-100");
        \u0275\u0275attribute("aria-pressed", ctx.flaggedOnly());
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.flaggedOnly() ? "!text-white dark:!text-zinc-900" : "");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(141, 136, "smartEnrollProjects.records.filterFlagged"));
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.humanIdOnly() ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "border border-zinc-200/90 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-zinc-100");
        \u0275\u0275attribute("aria-pressed", ctx.humanIdOnly());
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.humanIdOnly() ? "!text-white dark:!text-zinc-900" : "");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(147, 138, "smartEnrollProjects.records.filterHumanId"));
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.activeFilterCount() > 0 ? 148 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.errorKey() ? 149 : ctx.loading() ? 150 : ctx.enrichedRows().length === 0 ? 151 : 152);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(158, 140, "smartEnrollProjects.records.verificationRate"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate2(" ", ctx.funnelMetrics().completed, "/", ctx.funnelMetrics().total, " ");
        \u0275\u0275advance(4);
        \u0275\u0275attribute("r", ctx.ringRadius);
        \u0275\u0275advance();
        \u0275\u0275attribute("r", ctx.ringRadius)("stroke-dasharray", ctx.ringCircumference)("stroke-dashoffset", ctx.ringDashOffset());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.funnelMetrics().completionRatePercent, "% ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(172, 142, "smartEnrollProjects.records.verifiedHeadline"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(175, 144, "smartEnrollProjects.records.verifiedSubcopy", \u0275\u0275pureFunction1(157, _c3, ctx.funnelMetrics().inProgress)), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("ngClass", ctx.statusFilter() === "all" ? "border-zinc-900 bg-white dark:border-zinc-100 dark:bg-zinc-900" : "border-zinc-200/80 hover:border-zinc-300 dark:border-zinc-800");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(182, 147, "smartEnrollProjects.records.kpiTotal"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.funnelMetrics().total, " ");
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.statusFilter() === "COMPLETED" ? "border-zinc-900 bg-white dark:border-zinc-100 dark:bg-zinc-900" : "border-zinc-200/80 hover:border-zinc-300 dark:border-zinc-800");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(190, 149, "smartEnrollProjects.records.kpiVerified"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.funnelMetrics().completed, " ");
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.statusFilter() === "NEEDS_MANUAL_VERIFICATION" ? "border-zinc-900 bg-white dark:border-zinc-100 dark:bg-zinc-900" : "border-zinc-200/80 hover:border-zinc-300 dark:border-zinc-800");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(198, 151, "smartEnrollProjects.records.kpiReview"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.funnelMetrics().needsReview, " ");
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.statusFilter() === "FAILED" ? "border-zinc-900 bg-white dark:border-zinc-100 dark:bg-zinc-900" : "border-zinc-200/80 hover:border-zinc-300 dark:border-zinc-800");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(206, 153, "smartEnrollProjects.records.kpiFailed"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.funnelMetrics().failed, " ");
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_89_0 = ctx.selectedEnriched()) ? 209 : -1, tmp_89_0);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.selectedIds().size > 0 ? 210 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional((tmp_91_0 = ctx.reviewModal()) ? 213 : -1, tmp_91_0);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      FormsModule,
      NgSelectOption,
      \u0275NgSelectMultipleOption,
      DefaultValueAccessor,
      SelectControlValueAccessor,
      NgControlStatus,
      MaxLengthValidator,
      NgModel,
      ReactiveFormsModule,
      FormControlDirective,
      RouterModule,
      RouterLink,
      MatButtonModule,
      MatDatepickerModule,
      MatDatepickerToggle,
      MatDateRangeInput,
      MatStartDate,
      MatEndDate,
      MatDateRangePicker,
      MatFormFieldModule,
      MatFormField,
      MatLabel,
      MatSuffix,
      MatIconModule,
      MatIcon,
      MatInputModule,
      MatTooltipModule,
      MatTooltip,
      TranslocoModule,
      TranslocoPipe
    ], styles: ['\n\n[_nghost-%COMP%] {\n  display: block;\n}\ninput.records-checkbox[_ngcontent-%COMP%] {\n  accent-color: #18181b;\n  color-scheme: light;\n}\n.dark[_nghost-%COMP%]   input.records-checkbox[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   input.records-checkbox[_ngcontent-%COMP%] {\n  accent-color: #f4f4f5;\n  color-scheme: dark;\n}\nselect.records-select[_ngcontent-%COMP%] {\n  appearance: none !important;\n  -webkit-appearance: none !important;\n  -moz-appearance: none !important;\n  background-image: none !important;\n}\nselect.records-select[_ngcontent-%COMP%]::-ms-expand {\n  display: none;\n}\n@supports (appearance: base-select) {\n  select.records-select[_ngcontent-%COMP%], \n   select.records-select[_ngcontent-%COMP%]::picker(select) {\n    appearance: base-select !important;\n  }\n  select.records-select[_ngcontent-%COMP%] {\n    display: inline-flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.5rem;\n    padding-inline-end: 0.75rem !important;\n  }\n  select.records-select[_ngcontent-%COMP%]::picker-icon {\n    color: rgb(100, 116, 139);\n    font-size: 0.7rem;\n    margin-inline-start: auto;\n    transition: transform 150ms ease;\n  }\n  select.records-select[_ngcontent-%COMP%]:open::picker-icon {\n    transform: rotate(180deg);\n  }\n  select.records-select[_ngcontent-%COMP%]::picker(select) {\n    margin-block-start: 0.375rem;\n    padding: 0.35rem;\n    border-radius: 0.875rem;\n    border: 1px solid rgb(226, 232, 240);\n    background-color: #ffffff;\n    color: rgb(15, 23, 42);\n    box-shadow: 0 12px 28px -8px rgba(15, 23, 42, 0.16);\n  }\n  select.records-select[_ngcontent-%COMP%]   option[_ngcontent-%COMP%] {\n    padding: 0.45rem 0.65rem;\n    border-radius: 0.5rem;\n    font-size: 0.8125rem;\n    font-weight: 500;\n    cursor: pointer;\n  }\n  select.records-select[_ngcontent-%COMP%]   option[_ngcontent-%COMP%]:hover {\n    background-color: rgb(241, 245, 249);\n  }\n  select.records-select[_ngcontent-%COMP%]   option[_ngcontent-%COMP%]:checked {\n    background-color: rgb(244, 244, 245);\n    color: rgb(24, 24, 27);\n    font-weight: 600;\n  }\n  select.records-select[_ngcontent-%COMP%]   option[_ngcontent-%COMP%]::checkmark {\n    color: #18181b;\n    font-size: 0.75rem;\n  }\n  .records-select-chevron[_ngcontent-%COMP%] {\n    display: none !important;\n  }\n  .dark[_nghost-%COMP%]   select.records-select[_ngcontent-%COMP%]::picker(select), .dark   [_nghost-%COMP%]   select.records-select[_ngcontent-%COMP%]::picker(select) {\n    border-color: rgb(55, 65, 81);\n    background-color: rgb(17, 24, 39);\n    color: rgb(248, 250, 252);\n    box-shadow: 0 14px 32px -8px rgba(0, 0, 0, 0.55);\n  }\n  .dark[_nghost-%COMP%]   select.records-select[_ngcontent-%COMP%]   option[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   select.records-select[_ngcontent-%COMP%]   option[_ngcontent-%COMP%]:hover {\n    background-color: rgb(31, 41, 55);\n  }\n  .dark[_nghost-%COMP%]   select.records-select[_ngcontent-%COMP%]   option[_ngcontent-%COMP%]:checked, .dark   [_nghost-%COMP%]   select.records-select[_ngcontent-%COMP%]   option[_ngcontent-%COMP%]:checked {\n    background-color: rgb(39, 39, 42);\n    color: rgb(250, 250, 250);\n  }\n  .dark[_nghost-%COMP%]   select.records-select[_ngcontent-%COMP%]::picker-icon, .dark   [_nghost-%COMP%]   select.records-select[_ngcontent-%COMP%]::picker-icon {\n    color: rgb(148, 163, 184);\n  }\n}\ndialog.records-dialog[_ngcontent-%COMP%] {\n  padding: 0;\n  border: 0;\n  background: transparent;\n  max-width: min(92vw, 480px);\n  width: 100%;\n  margin: auto;\n  overflow: visible;\n}\ndialog.records-dialog[_ngcontent-%COMP%]:modal {\n  overscroll-behavior: contain;\n}\ndialog.records-dialog[_ngcontent-%COMP%]::backdrop {\n  background-color: rgba(15, 23, 42, 0.55);\n  backdrop-filter: blur(4px);\n  overflow: hidden;\n  overscroll-behavior: contain;\n}\n.records-popover[_ngcontent-%COMP%] {\n  padding: 0;\n  border: 0;\n  background: transparent;\n  overflow: visible;\n}\n@supports (position-area: block-end) {\n  .records-popover[_ngcontent-%COMP%] {\n    inset: auto;\n    margin: 0;\n    margin-block-start: 0.5rem;\n    position-area: block-end span-inline-start;\n    position-try-fallbacks:\n      flip-block,\n      flip-inline,\n      flip-block flip-inline;\n  }\n}\n.records-tablist[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: nowrap;\n  align-items: center;\n  gap: 0.25rem;\n  overflow-x: auto;\n  overscroll-behavior-x: contain;\n  scroll-padding-inline: 1rem;\n  scrollbar-width: none;\n  -webkit-overflow-scrolling: touch;\n}\n.records-tablist[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.records-tab[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex: 0 0 auto;\n  padding: 0.75rem 0.875rem;\n  font-size: 0.8125rem;\n  font-weight: 500;\n  line-height: 1.25;\n  white-space: nowrap;\n  color: rgb(100, 116, 139);\n  transition: color 150ms ease;\n  cursor: pointer;\n}\n.records-tab[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  inset-inline: 0.5rem;\n  inset-block-end: 0;\n  block-size: 2px;\n  border-radius: 9999px;\n  background-color: transparent;\n  transition: background-color 150ms ease;\n}\n.records-tab[_ngcontent-%COMP%]:hover {\n  color: rgb(15, 23, 42);\n}\n.records-tab[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: -2px;\n  border-radius: 0.375rem;\n}\n.records-tab[aria-selected=true][_ngcontent-%COMP%] {\n  color: rgb(24, 24, 27);\n  font-weight: 600;\n}\n.records-tab[aria-selected=true][_ngcontent-%COMP%]::after {\n  background-color: #18181b;\n  border-block-end: 2px solid currentColor;\n}\n.dark[_nghost-%COMP%]   .records-tab[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .records-tab[_ngcontent-%COMP%] {\n  color: rgb(161, 161, 170);\n}\n.dark[_nghost-%COMP%]   .records-tab[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .records-tab[_ngcontent-%COMP%]:hover {\n  color: rgb(250, 250, 250);\n}\n.dark[_nghost-%COMP%]   .records-tab[aria-selected=true][_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .records-tab[aria-selected=true][_ngcontent-%COMP%] {\n  color: rgb(255, 255, 255);\n}\n.dark[_nghost-%COMP%]   .records-tab[aria-selected=true][_ngcontent-%COMP%]::after, .dark   [_nghost-%COMP%]   .records-tab[aria-selected=true][_ngcontent-%COMP%]::after {\n  background-color: #fafafa;\n}\n.records-table-wrap[_ngcontent-%COMP%] {\n  container-type: inline-size;\n  overflow-x: auto;\n  overscroll-behavior-x: contain;\n  max-height: 70vh;\n  overflow-y: auto;\n}\n.records-table-wrap[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: -2px;\n}\n.records-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: separate;\n  border-spacing: 0;\n  text-align: left;\n}\n.records-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  position: sticky;\n  inset-block-start: 0;\n  z-index: 2;\n  padding: 0.7rem 0.65rem;\n  font-size: 0.6875rem;\n  font-weight: 600;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n  white-space: nowrap;\n  border-bottom: 1px solid rgba(226, 232, 240, 0.9);\n  background-color: rgba(248, 250, 252, 0.96);\n  backdrop-filter: blur(8px);\n  color: rgb(100, 116, 139);\n}\n.records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 0.75rem 0.65rem;\n  vertical-align: middle;\n  border-bottom: 1px solid rgb(241, 245, 249);\n}\n.records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.dark[_nghost-%COMP%]   .records-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .records-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  border-bottom-color: rgb(31, 41, 55);\n  background-color: rgba(17, 24, 39, 0.96);\n  color: rgb(156, 163, 175);\n}\n.dark[_nghost-%COMP%]   .records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border-bottom-color: rgba(31, 41, 55, 0.75);\n}\n.sort-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.25rem;\n  font: inherit;\n  letter-spacing: inherit;\n  text-transform: inherit;\n  color: inherit;\n  background: transparent;\n  border: 0;\n  padding: 0.125rem 0.25rem;\n  margin-inline-start: -0.25rem;\n  border-radius: 0.375rem;\n  cursor: pointer;\n  transition: color 150ms ease, background-color 150ms ease;\n}\n.sort-btn[_ngcontent-%COMP%]:hover {\n  color: rgb(15, 23, 42);\n  background-color: rgba(226, 232, 240, 0.55);\n}\n.sort-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: 2px;\n}\n.dark[_nghost-%COMP%]   .sort-btn[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .sort-btn[_ngcontent-%COMP%]:hover {\n  color: rgb(248, 250, 252);\n  background-color: rgba(55, 65, 81, 0.6);\n}\n.records-row[_ngcontent-%COMP%] {\n  transition: background-color 140ms ease;\n  cursor: pointer;\n}\n.records-row.is-selected[_ngcontent-%COMP%] {\n  box-shadow: inset 2px 0 0 0 #18181b;\n}\n.dark[_nghost-%COMP%]   .records-row.is-selected[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .records-row.is-selected[_ngcontent-%COMP%] {\n  box-shadow: inset 2px 0 0 0 #fafafa;\n}\n@container (width < 680px) {\n  .records-table-wrap[_ngcontent-%COMP%] {\n    max-height: none;\n  }\n  .records-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\n    position: absolute;\n    width: 1px;\n    height: 1px;\n    padding: 0;\n    margin: -1px;\n    overflow: hidden;\n    clip: rect(0, 0, 0, 0);\n    white-space: nowrap;\n    border: 0;\n  }\n  .records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n    gap: 0.75rem;\n    padding: 0.75rem;\n  }\n  .records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n    display: block;\n    border-radius: 1rem;\n    border: 1px solid rgb(226, 232, 240);\n    padding: 0.875rem 1rem;\n    background-color: #ffffff;\n  }\n  .records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.75rem;\n    padding: 0.4rem 0;\n    border-bottom: 1px dashed rgb(241, 245, 249);\n    text-align: right;\n  }\n  .records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td.records-select-cell[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td.records-enrollee-cell[_ngcontent-%COMP%] {\n    padding-top: 0;\n    padding-bottom: 0.65rem;\n    text-align: left;\n    justify-content: flex-start;\n  }\n  .records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td.records-enrollee-cell[_ngcontent-%COMP%]::before {\n    display: none;\n  }\n  .records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]:last-child {\n    border-bottom: none;\n    padding-bottom: 0;\n  }\n  .records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]::before {\n    content: attr(data-label);\n    font-size: 0.6875rem;\n    font-weight: 600;\n    letter-spacing: 0.04em;\n    text-transform: uppercase;\n    color: rgb(100, 116, 139);\n    text-align: left;\n    flex-shrink: 0;\n  }\n  .dark[_nghost-%COMP%]   .records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n    border-color: rgb(31, 41, 55);\n    background-color: rgba(17, 24, 39, 0.85);\n  }\n  .dark[_nghost-%COMP%]   .records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n    border-bottom-color: rgba(31, 41, 55, 0.8);\n  }\n  .dark[_nghost-%COMP%]   .records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]::before, .dark   [_nghost-%COMP%]   .records-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]::before {\n    color: rgb(156, 163, 175);\n  }\n}\n.radial-ring-progress[_ngcontent-%COMP%] {\n  transition: stroke-dashoffset 450ms cubic-bezier(0.22, 1, 0.36, 1);\n}\n.records-skeleton[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      rgb(241, 245, 249) 25%,\n      rgba(226, 232, 240, 0.75) 50%,\n      rgb(241, 245, 249) 75%);\n  background-size: 200% 100%;\n  animation: _ngcontent-%COMP%_records-shimmer 1.4s ease-in-out infinite;\n}\n.dark[_nghost-%COMP%]   .records-skeleton[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .records-skeleton[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      rgb(31, 41, 55) 25%,\n      rgba(55, 65, 81, 0.75) 50%,\n      rgb(31, 41, 55) 75%);\n  background-size: 200% 100%;\n}\n@keyframes _ngcontent-%COMP%_records-shimmer {\n  0% {\n    background-position: 200% 0;\n  }\n  100% {\n    background-position: -200% 0;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .records-skeleton[_ngcontent-%COMP%] {\n    animation: none;\n  }\n  .radial-ring-progress[_ngcontent-%COMP%] {\n    transition: none;\n  }\n}\n/*# sourceMappingURL=project-records.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProjectRecordsComponent, [{
    type: Component,
    args: [{ selector: "project-records", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      RouterModule,
      MatButtonModule,
      MatDatepickerModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatTooltipModule,
      TranslocoModule
    ], template: `<div class="flex min-h-screen min-w-0 flex-auto flex-col bg-[#FAFAFA] dark:bg-zinc-950">
    <!-- Top Command Header + Scrollable Status Tablist -->
    <header class="border-b border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div class="mx-auto max-w-[1480px] px-5 pt-5 md:px-7 md:pt-6">
            <!-- Breadcrumb -->
            <nav
                aria-label="Breadcrumb"
                class="flex flex-wrap items-center text-xs font-medium leading-none text-stone-500 dark:text-stone-400"
            >
                <a
                    routerLink="/chat"
                    class="cursor-pointer text-stone-600 underline-offset-4 transition-colors hover:text-stone-900 hover:underline dark:text-stone-400 dark:hover:text-white"
                >
                    Verifik
                </a>
                <mat-icon class="icon-size-4 mx-1.5 text-stone-400" [svgIcon]="'heroicons_solid:chevron-right'"></mat-icon>
                <a
                    routerLink="/smart-enroll/projects"
                    class="cursor-pointer text-stone-600 underline-offset-4 transition-colors hover:text-stone-900 hover:underline dark:text-stone-400 dark:hover:text-white"
                >
                    {{ 'smartEnrollProjects.title' | transloco }}
                </a>
                <mat-icon class="icon-size-4 mx-1.5 text-stone-400" [svgIcon]="'heroicons_solid:chevron-right'"></mat-icon>
                <a
                    [routerLink]="['/smart-enroll/projects', projectId]"
                    class="max-w-[240px] cursor-pointer truncate text-stone-600 underline-offset-4 transition-colors hover:text-stone-900 hover:underline dark:text-stone-400 dark:hover:text-white"
                >
                    {{ projectName() || projectId }}
                </a>
                <mat-icon class="icon-size-4 mx-1.5 text-stone-400" [svgIcon]="'heroicons_solid:chevron-right'"></mat-icon>
                <span class="font-semibold text-stone-900 dark:text-white">
                    {{ 'smartEnrollProjects.recordsTitle' | transloco }}
                </span>
            </nav>

            <!-- Title + Command Toolbar Row -->
            <div class="mt-4 flex flex-wrap items-center justify-between gap-4 pb-4">
                <div class="flex min-w-0 items-center gap-3">
                    <button
                        type="button"
                        (click)="goToProject()"
                        class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-stone-200/90 bg-white text-stone-600 shadow-xs transition-colors hover:border-stone-300 hover:bg-stone-50 hover:text-stone-900 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-300 dark:hover:bg-gray-800 dark:hover:text-white"
                        [attr.aria-label]="'smartEnrollProjects.backToProject' | transloco"
                    >
                        <mat-icon class="!h-4.5 !w-4.5 !text-[18px]">arrow_back</mat-icon>
                    </button>
                    <div class="min-w-0">
                        <div class="flex flex-wrap items-center gap-2.5">
                            <h1 class="text-xl font-semibold tracking-tight text-stone-900 dark:text-white md:text-2xl">
                                {{ 'smartEnrollProjects.recordsTitle' | transloco }}
                            </h1>
                            @if (funnelMetrics().total > 0) {
                                <span
                                    class="inline-flex items-center rounded-full border border-zinc-200/90 bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                >
                                    {{ funnelMetrics().total }}
                                </span>
                            }
                        </div>
                        <p class="mt-0.5 truncate text-xs text-stone-500 dark:text-stone-400 sm:text-sm">
                            {{ projectName() ? projectName() + ' \xB7 ' : '' }}{{ 'smartEnrollProjects.recordsSubtitle' | transloco }}
                        </p>
                    </div>
                </div>

                <!-- Command Actions Toolbar (Modern Web Guidance \`toolbar\`) -->
                <div
                    role="toolbar"
                    [attr.aria-label]="'smartEnrollProjects.records.commandToolbarLabel' | transloco"
                    class="flex flex-wrap items-center gap-2"
                >
                    <div role="group" [attr.aria-label]="'smartEnrollProjects.records.liveGroupLabel' | transloco" class="flex items-center gap-1.5">
                        <!-- Live 30s Auto-Refresh Toggle -->
                        <button
                            type="button"
                            (click)="toggleLiveRefresh()"
                            [attr.aria-pressed]="liveRefresh()"
                            [title]="'smartEnrollProjects.records.liveTooltip' | transloco"
                            class="inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all"
                            [ngClass]="
                                liveRefresh()
                                    ? 'border-zinc-300 bg-zinc-100 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100'
                                    : 'border-zinc-200/90 bg-white text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                            "
                        >
                            <span
                                class="h-2 w-2 rounded-full"
                                [ngClass]="liveRefresh() ? 'animate-pulse bg-emerald-500' : 'bg-stone-300 dark:bg-gray-600'"
                                aria-hidden="true"
                            ></span>
                            <span>{{ 'smartEnrollProjects.records.liveButton' | transloco }}</span>
                        </button>

                        <!-- Manual Refresh -->
                        <button
                            type="button"
                            (click)="refreshNow()"
                            [attr.aria-label]="'smartEnrollProjects.records.refreshNow' | transloco"
                            [title]="'smartEnrollProjects.records.refreshNow' | transloco"
                            class="inline-flex h-[34px] w-[34px] items-center justify-center rounded-xl border border-stone-200/90 bg-white text-stone-600 shadow-xs transition-colors hover:bg-stone-50 hover:text-stone-900 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-300 dark:hover:bg-gray-800"
                        >
                            <mat-icon class="!h-4 !w-4 !text-[16px]" [class.animate-spin]="refreshing()">refresh</mat-icon>
                        </button>
                    </div>

                    <!-- Export Filtered CSV -->
                    @if (canExport()) {
                        <button
                            type="button"
                            (click)="exportFilteredCsv()"
                            [disabled]="exportingCsv()"
                            class="inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border border-stone-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 shadow-xs transition-colors hover:bg-stone-50 hover:text-stone-900 disabled:opacity-50 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200 dark:hover:bg-gray-800"
                        >
                            <mat-icon class="!h-4 !w-4 !text-[16px]">download</mat-icon>
                            <span>
                                {{
                                    exportingCsv()
                                        ? ('smartEnrollProjects.records.exportingCsv' | transloco)
                                        : ('smartEnrollProjects.records.exportCsv' | transloco)
                                }}
                            </span>
                        </button>
                    }

                    <!-- Share Enrollment Link Popover (Modern Web Guidance \`viewport-aware-dropdowns\`) -->
                    @if (liveEnrollmentUrl(); as liveUrl) {
                        <button
                            type="button"
                            popovertarget="share-link-popover"
                            class="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                        >
                            <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">share</mat-icon>
                            <span>{{ 'smartEnrollProjects.records.shareLink' | transloco }}</span>
                        </button>
                        <div id="share-link-popover" popover="auto" class="records-popover">
                            <div
                                class="w-80 rounded-2xl border border-stone-200/90 bg-white p-4 shadow-xl dark:border-gray-700 dark:bg-gray-900"
                            >
                                <p class="text-xs font-semibold text-stone-900 dark:text-white">
                                    {{ 'smartEnrollProjects.records.shareLinkTitle' | transloco }}
                                </p>
                                <p class="mt-0.5 text-[11px] text-stone-500 dark:text-stone-400">
                                    {{ 'smartEnrollProjects.records.shareLinkSubtitle' | transloco }}
                                </p>
                                <div
                                    class="mt-3 flex items-center gap-2 rounded-xl border border-stone-200/90 bg-stone-50 px-2.5 py-2 dark:border-gray-700 dark:bg-gray-950"
                                >
                                    <span class="min-w-0 flex-1 truncate font-mono text-[11px] text-stone-700 dark:text-stone-300">
                                        {{ liveUrl }}
                                    </span>
                                </div>
                                <div class="mt-3 flex items-center gap-2">
                                    <button
                                        type="button"
                                        (click)="copyLiveUrl()"
                                        class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                                    >
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">
                                            {{ copiedLiveLink() ? 'check' : 'content_copy' }}
                                        </mat-icon>
                                        <span>
                                            {{
                                                copiedLiveLink()
                                                    ? ('smartEnrollProjects.records.copied' | transloco)
                                                    : ('smartEnrollProjects.records.copyLink' | transloco)
                                            }}
                                        </span>
                                    </button>
                                    <button
                                        type="button"
                                        (click)="openLiveUrl()"
                                        class="inline-flex items-center justify-center gap-1 rounded-xl border border-stone-200/90 bg-white px-3 py-2 text-xs font-semibold text-stone-700 transition-colors hover:bg-stone-50 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200 dark:hover:bg-gray-700"
                                    >
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">open_in_new</mat-icon>
                                        <span>{{ 'smartEnrollProjects.records.openLive' | transloco }}</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    }

                    <button
                        type="button"
                        (click)="goToProject()"
                        class="inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border border-stone-200/90 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 shadow-xs transition-colors hover:bg-stone-50 hover:text-stone-900 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200 dark:hover:bg-gray-800"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px]">tune</mat-icon>
                        <span class="hidden sm:inline">{{ 'smartEnrollProjects.records.projectSettings' | transloco }}</span>
                    </button>
                </div>
            </div>

            <!-- Single-Row Scrollable Status Filter Tablist (Modern Web Guidance \`tabs\`) -->
            <div
                role="tablist"
                [attr.aria-label]="'smartEnrollProjects.filterStatus' | transloco"
                class="records-tablist -mx-1 border-t border-stone-100 px-1 dark:border-gray-800/80"
            >
                @for (tab of statusTabs; track tab) {
                    @let count = tabCount(tab);
                    <button
                        type="button"
                        role="tab"
                        class="records-tab"
                        [attr.aria-selected]="statusFilter() === tab"
                        (click)="onStatusChange(tab)"
                    >
                        <span>
                            {{
                                tab === 'all'
                                    ? ('smartEnrollProjects.records.tabAll' | transloco)
                                    : ('smartEnrollProjects.status.' + tab | transloco)
                            }}
                        </span>
                        @if (count !== null) {
                            <span
                                class="inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums transition-colors"
                                [ngClass]="
                                    statusFilter() === tab
                                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                        : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                                "
                            >
                                {{ count }}
                            </span>
                        }
                    </button>
                }
            </div>
        </div>
    </header>

    <!-- Live region for screen-reader filter/sort/action announcements -->
    <div role="status" aria-live="polite" class="sr-only">{{ liveAnnouncement() }}</div>

    <!-- Subtle Floating Action Toast -->
    @if (toastMessage(); as toast) {
        <div
            class="fixed right-6 top-20 z-50 flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold shadow-lg backdrop-blur-md"
            [ngClass]="
                toast.tone === 'error'
                    ? 'border-rose-200/90 bg-gradient-to-r from-rose-50 via-white to-indigo-50/70 text-rose-900 dark:border-rose-900/70 dark:from-rose-950/90 dark:via-gray-900 dark:to-indigo-950/80 dark:text-rose-100'
                    : toast.tone === 'success'
                      ? 'border-emerald-200/90 bg-gradient-to-r from-emerald-50 via-teal-50/80 to-white text-emerald-950 dark:border-emerald-800/70 dark:from-emerald-950/90 dark:via-gray-900 dark:to-teal-950/80 dark:text-emerald-100'
                      : 'border-indigo-200/90 bg-gradient-to-r from-indigo-50 via-blue-50/80 to-white text-indigo-950 dark:border-indigo-800/70 dark:from-indigo-950/90 dark:via-gray-900 dark:to-blue-950/80 dark:text-indigo-100'
            "
        >
            <mat-icon class="!h-4 !w-4 !text-[16px]">
                {{ toast.tone === 'error' ? 'error_outline' : toast.tone === 'success' ? 'check_circle' : 'info' }}
            </mat-icon>
            <span>{{ toast.text }}</span>
        </div>
    }

    <!-- Main 2-Column Workspace -->
    <main class="flex flex-auto flex-col px-5 pb-28 pt-6 md:px-7 md:pt-7">
        <div class="mx-auto grid w-full max-w-[1480px] grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_316px]">
            <!-- LEFT / MAIN DIRECTORY COLUMN -->
            <section class="flex min-w-0 flex-col gap-4">
                <!-- Compact Insights Strip for screens < lg (where right rail is hidden) -->
                <div class="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:hidden">
                    <button
                        type="button"
                        (click)="onKpiTileClick('all')"
                        class="flex flex-col rounded-xl border bg-white p-3 text-left transition-all dark:bg-zinc-900/90"
                        [ngClass]="statusFilter() === 'all' ? 'border-zinc-900 dark:border-zinc-100' : 'border-zinc-200/85 dark:border-zinc-800'"
                    >
                        <div class="flex items-center gap-1.5">
                            <span class="h-1.5 w-1.5 rounded-full bg-zinc-400"></span>
                            <span class="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                {{ 'smartEnrollProjects.records.kpiTotal' | transloco }}
                            </span>
                        </div>
                        <span class="mt-1.5 text-xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                            {{ funnelMetrics().total }}
                        </span>
                    </button>
                    <button
                        type="button"
                        (click)="onKpiTileClick('COMPLETED')"
                        class="flex flex-col rounded-xl border bg-white p-3 text-left transition-all dark:bg-zinc-900/90"
                        [ngClass]="statusFilter() === 'COMPLETED' ? 'border-zinc-900 dark:border-zinc-100' : 'border-zinc-200/85 dark:border-zinc-800'"
                    >
                        <div class="flex items-center gap-1.5">
                            <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                            <span class="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                {{ 'smartEnrollProjects.records.kpiVerified' | transloco }}
                            </span>
                        </div>
                        <span class="mt-1.5 text-xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                            {{ funnelMetrics().completed }}
                        </span>
                    </button>
                    <button
                        type="button"
                        (click)="onKpiTileClick('NEEDS_MANUAL_VERIFICATION')"
                        class="flex flex-col rounded-xl border bg-white p-3 text-left transition-all dark:bg-zinc-900/90"
                        [ngClass]="statusFilter() === 'NEEDS_MANUAL_VERIFICATION' ? 'border-zinc-900 dark:border-zinc-100' : 'border-zinc-200/85 dark:border-zinc-800'"
                    >
                        <div class="flex items-center gap-1.5">
                            <span class="h-1.5 w-1.5 rounded-full bg-zinc-500"></span>
                            <span class="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                {{ 'smartEnrollProjects.records.kpiReview' | transloco }}
                            </span>
                        </div>
                        <span class="mt-1.5 text-xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                            {{ funnelMetrics().needsReview }}
                        </span>
                    </button>
                    <button
                        type="button"
                        (click)="onKpiTileClick('FAILED')"
                        class="flex flex-col rounded-xl border bg-white p-3 text-left transition-all dark:bg-zinc-900/90"
                        [ngClass]="statusFilter() === 'FAILED' ? 'border-zinc-900 dark:border-zinc-100' : 'border-zinc-200/85 dark:border-zinc-800'"
                    >
                        <div class="flex items-center gap-1.5">
                            <span class="h-1.5 w-1.5 rounded-full bg-rose-500"></span>
                            <span class="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                {{ 'smartEnrollProjects.records.kpiFailed' | transloco }}
                            </span>
                        </div>
                        <span class="mt-1.5 text-xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                            {{ funnelMetrics().failed }}
                        </span>
                    </button>
                </div>

                <!-- Unified Filter & View Toolbar -->
                <div class="rounded-2xl border border-stone-200/85 bg-white p-3.5 shadow-xs dark:border-gray-800 dark:bg-gray-900/90">
                    <div class="flex flex-wrap items-center gap-2.5">
                        <!-- Search Input (\`/\` shortcut) -->
                        <div class="relative min-w-[210px] flex-1">
                            <mat-icon
                                class="pointer-events-none absolute left-3 top-1/2 !h-4.5 !w-4.5 -translate-y-1/2 !text-[18px] text-stone-400 dark:text-stone-500"
                            >
                                search
                            </mat-icon>
                            <input
                                #searchField
                                type="search"
                                [ngModel]="searchInput()"
                                (ngModelChange)="onSearchModelChange($event)"
                                [placeholder]="'smartEnrollProjects.searchRecords' | transloco"
                                [attr.aria-label]="'smartEnrollProjects.searchRecords' | transloco"
                                class="w-full rounded-xl border border-stone-200/90 bg-stone-50/70 py-2 pl-9 pr-12 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-gray-700 dark:bg-gray-950/70 dark:text-white dark:placeholder:text-stone-500 dark:focus:border-indigo-400 dark:focus:bg-gray-900"
                            />
                            @if (searchInput()) {
                                <button
                                    type="button"
                                    (click)="clearSearch()"
                                    [attr.aria-label]="'smartEnrollProjects.clearFilters' | transloco"
                                    class="absolute right-2.5 top-1/2 inline-flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-stone-400 hover:bg-stone-200/80 hover:text-stone-700 dark:hover:bg-gray-700 dark:hover:text-stone-200"
                                >
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">close</mat-icon>
                                </button>
                            } @else {
                                <kbd
                                    aria-hidden="true"
                                    class="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded-md border border-stone-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-stone-400 sm:inline-block dark:border-gray-700 dark:bg-gray-900 dark:text-stone-500"
                                >
                                    /
                                </kbd>
                            }
                        </div>

                        <!-- Branded Step Filter Select -->
                        <div class="relative w-full sm:w-44">
                            <select
                                name="stepFilter"
                                [ngModel]="stepFilter()"
                                (ngModelChange)="onStepChange($event)"
                                [attr.aria-label]="'smartEnrollProjects.filterStep' | transloco"
                                class="records-select w-full rounded-xl border border-stone-200/90 bg-stone-50/70 py-2 pl-3.5 pr-9 text-sm font-medium text-stone-700 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-gray-700 dark:bg-gray-950/70 dark:text-stone-200 dark:focus:border-indigo-400 dark:focus:bg-gray-900"
                            >
                                @for (option of stepOptions; track option) {
                                    <option [value]="option">
                                        {{ 'smartEnrollProjects.step.' + option | transloco }}
                                    </option>
                                }
                            </select>
                            <mat-icon
                                class="records-select-chevron pointer-events-none absolute right-2.5 top-1/2 !h-4 !w-4 -translate-y-1/2 !text-[16px] text-stone-400 dark:text-stone-500"
                            >
                                expand_more
                            </mat-icon>
                        </div>

                        <!-- Table | Cards Segmented Toggle -->
                        <div
                            role="group"
                            [attr.aria-label]="'smartEnrollProjects.records.viewToggleLabel' | transloco"
                            class="inline-flex shrink-0 items-center rounded-xl border border-stone-200/90 bg-stone-100/80 p-1 dark:border-gray-700 dark:bg-gray-950"
                        >
                            <button
                                type="button"
                                (click)="setViewMode('table')"
                                [attr.aria-pressed]="viewMode() === 'table'"
                                class="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all"
                                [ngClass]="
                                    viewMode() === 'table'
                                        ? 'bg-white text-stone-900 shadow-xs dark:bg-gray-800 dark:text-white'
                                        : 'text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200'
                                "
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px]">table_rows</mat-icon>
                                <span>{{ 'smartEnrollProjects.records.viewTable' | transloco }}</span>
                            </button>
                            <button
                                type="button"
                                (click)="setViewMode('cards')"
                                [attr.aria-pressed]="viewMode() === 'cards'"
                                class="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all"
                                [ngClass]="
                                    viewMode() === 'cards'
                                        ? 'bg-white text-stone-900 shadow-xs dark:bg-gray-800 dark:text-white'
                                        : 'text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200'
                                "
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px]">grid_view</mat-icon>
                                <span>{{ 'smartEnrollProjects.records.viewCards' | transloco }}</span>
                            </button>
                        </div>
                    </div>

                    <!-- Second Row: Date Presets + Smart Signal Filter Chips (Flagged / HumanID) + Clear -->
                    <div class="mt-3 flex flex-wrap items-center justify-between gap-2.5 border-t border-stone-100 pt-3 dark:border-gray-800/80">
                        <div class="flex flex-wrap items-center gap-1.5">
                            @for (preset of datePresets; track preset) {
                                <button
                                    type="button"
                                    (click)="onDatePresetChange(preset)"
                                    [attr.aria-pressed]="datePreset() === preset"
                                    class="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-all"
                                    [ngClass]="
                                        datePreset() === preset
                                            ? 'bg-stone-900 text-white shadow-xs dark:bg-white dark:text-stone-900'
                                            : 'bg-stone-100/90 text-stone-600 hover:bg-stone-200/80 hover:text-stone-900 dark:bg-gray-800/90 dark:text-stone-300 dark:hover:bg-gray-700 dark:hover:text-white'
                                    "
                                >
                                    {{ 'smartEnrollProjects.datePreset.' + preset | transloco }}
                                </button>
                            }

                            @if (datePreset() === 'custom') {
                                <mat-form-field appearance="outline" class="ml-1 w-64" subscriptSizing="dynamic">
                                    <mat-label>{{ 'smartEnrollProjects.dateRange' | transloco }}</mat-label>
                                    <mat-date-range-input [rangePicker]="picker">
                                        <input
                                            matStartDate
                                            [formControl]="rangeStart"
                                            (dateChange)="onCustomRangeChange()"
                                            [placeholder]="'smartEnrollProjects.dateStart' | transloco"
                                        />
                                        <input
                                            matEndDate
                                            [formControl]="rangeEnd"
                                            (dateChange)="onCustomRangeChange()"
                                            [placeholder]="'smartEnrollProjects.dateEnd' | transloco"
                                        />
                                    </mat-date-range-input>
                                    <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>
                                    <mat-date-range-picker #picker></mat-date-range-picker>
                                </mat-form-field>
                            }
                        </div>

                        <!-- Smart Quick Filter Chips -->
                        <div class="flex flex-wrap items-center gap-1.5">
                            <button
                                type="button"
                                (click)="toggleFlaggedOnly()"
                                [attr.aria-pressed]="flaggedOnly()"
                                class="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-all"
                                [ngClass]="
                                    flaggedOnly()
                                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                        : 'border border-zinc-200/90 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-zinc-100'
                                "
                            >
                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" [ngClass]="flaggedOnly() ? '!text-white dark:!text-zinc-900' : ''">flag</mat-icon>
                                <span>{{ 'smartEnrollProjects.records.filterFlagged' | transloco }}</span>
                            </button>

                            <button
                                type="button"
                                (click)="toggleHumanIdOnly()"
                                [attr.aria-pressed]="humanIdOnly()"
                                class="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-all"
                                [ngClass]="
                                    humanIdOnly()
                                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                        : 'border border-zinc-200/90 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-zinc-100'
                                "
                            >
                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" [ngClass]="humanIdOnly() ? '!text-white dark:!text-zinc-900' : ''">verified_user</mat-icon>
                                <span>{{ 'smartEnrollProjects.records.filterHumanId' | transloco }}</span>
                            </button>

                            @if (activeFilterCount() > 0) {
                                <button
                                    type="button"
                                    (click)="clearFilters()"
                                    class="inline-flex items-center gap-1 rounded-full border border-zinc-200/90 bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-200 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
                                >
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">filter_alt_off</mat-icon>
                                    <span>{{ 'smartEnrollProjects.clearFilters' | transloco }} ({{ activeFilterCount() }})</span>
                                </button>
                            }
                        </div>
                    </div>
                </div>

                <!-- Error Banner (Layered rose-to-indigo gradient per AGENTS.md) -->
                @if (errorKey()) {
                    <div
                        role="alert"
                        class="flex items-center gap-3 rounded-2xl border border-rose-200/90 bg-gradient-to-r from-rose-50 via-white to-indigo-50/70 p-4 text-sm text-rose-950 dark:border-rose-900/60 dark:from-rose-950/55 dark:via-gray-900/90 dark:to-indigo-950/40 dark:text-rose-100"
                    >
                        <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white">
                            <mat-icon class="!h-4.5 !w-4.5 !text-[18px] !text-white">error_outline</mat-icon>
                        </div>
                        <span class="font-medium">{{ errorKey()! | transloco }}</span>
                    </div>
                } @else if (loading()) {
                    <!-- Shimmer Skeleton States -->
                    @if (viewMode() === 'table') {
                        <div class="overflow-hidden rounded-2xl border border-stone-200/85 bg-white p-4 shadow-xs dark:border-gray-800 dark:bg-gray-900/90">
                            <div class="flex flex-col gap-3">
                                @for (idx of skeletonRows; track idx) {
                                    <div class="flex items-center gap-4 border-b border-stone-100 pb-3 last:border-none last:pb-0 dark:border-gray-800">
                                        <div class="records-skeleton h-10 w-10 shrink-0 rounded-full"></div>
                                        <div class="flex flex-1 flex-col gap-1.5">
                                            <div class="records-skeleton h-3.5 w-40 rounded-md"></div>
                                            <div class="records-skeleton h-3 w-56 rounded-md"></div>
                                        </div>
                                        <div class="records-skeleton hidden h-6 w-24 rounded-full sm:block"></div>
                                        <div class="records-skeleton hidden h-3 w-28 rounded-full md:block"></div>
                                        <div class="records-skeleton hidden h-3.5 w-24 rounded-md lg:block"></div>
                                    </div>
                                }
                            </div>
                        </div>
                    } @else {
                        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                            @for (idx of skeletonRows; track idx) {
                                <div class="flex flex-col items-center rounded-2xl border border-stone-200/85 bg-white p-5 shadow-xs dark:border-gray-800 dark:bg-gray-900/90">
                                    <div class="flex w-full justify-between">
                                        <div class="records-skeleton h-5 w-20 rounded-full"></div>
                                        <div class="records-skeleton h-5 w-14 rounded-full"></div>
                                    </div>
                                    <div class="records-skeleton mt-4 h-14 w-14 rounded-full"></div>
                                    <div class="records-skeleton mt-3 h-4 w-32 rounded-md"></div>
                                    <div class="records-skeleton mt-1.5 h-3 w-44 rounded-md"></div>
                                    <div class="records-skeleton mt-5 h-2 w-full rounded-full"></div>
                                    <div class="mt-4 flex w-full justify-between border-t border-stone-100 pt-3 dark:border-gray-800">
                                        <div class="records-skeleton h-3 w-20 rounded-md"></div>
                                        <div class="records-skeleton h-3 w-16 rounded-md"></div>
                                    </div>
                                </div>
                            }
                        </div>
                    }
                } @else if (enrichedRows().length === 0) {
                    <!-- Empty State -->
                    <div
                        class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-stone-300/90 bg-white px-6 py-16 text-center shadow-xs dark:border-gray-700 dark:bg-gray-900/60"
                    >
                        <div
                            class="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-50 to-blue-50 text-indigo-600 ring-1 ring-inset ring-indigo-200/70 dark:from-indigo-950/70 dark:to-blue-950/60 dark:text-indigo-300 dark:ring-indigo-800/60"
                        >
                            <mat-icon class="!h-6 !w-6 !text-[24px]">person_search</mat-icon>
                        </div>
                        <p class="mt-4 text-sm font-semibold text-stone-900 dark:text-white">
                            {{ 'smartEnrollProjects.recordsEmpty' | transloco }}
                        </p>
                        @if (activeFilterCount() > 0) {
                            <button
                                type="button"
                                (click)="clearFilters()"
                                class="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-stone-800 dark:bg-white dark:text-stone-900 dark:hover:bg-stone-100"
                            >
                                {{ 'smartEnrollProjects.clearFilters' | transloco }}
                            </button>
                        }
                    </div>
                } @else {
                    <!-- TABLE VIEW (Default) -->
                    @if (viewMode() === 'table') {
                        <div class="overflow-hidden rounded-2xl border border-stone-200/85 bg-white shadow-xs dark:border-gray-800 dark:bg-gray-900/90">
                            <div
                                tabindex="0"
                                role="region"
                                aria-labelledby="records-table-caption"
                                class="records-table-wrap"
                            >
                                <table class="records-table">
                                    <caption id="records-table-caption" class="sr-only">
                                        {{ projectName() ? projectName() + ' \u2014 ' : '' }}{{ 'smartEnrollProjects.recordsTitle' | transloco }}
                                    </caption>
                                    <thead>
                                        <tr>
                                            <th scope="col" class="w-9 pr-0">
                                                <input
                                                    type="checkbox"
                                                    [checked]="allOnPageSelected()"
                                                    [indeterminate]="someOnPageSelected()"
                                                    (change)="toggleSelectAllOnPage()"
                                                    [attr.aria-label]="'smartEnrollProjects.records.selectAllPage' | transloco"
                                                    class="records-checkbox h-4 w-4 cursor-pointer rounded border border-stone-300 bg-white accent-indigo-600 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-900"
                                                />
                                            </th>
                                            <th scope="col">{{ 'smartEnrollProjects.records.colEnrollee' | transloco }}</th>
                                            <th scope="col" [attr.aria-sort]="ariaSortFor('status')">
                                                <button
                                                    type="button"
                                                    class="sort-btn"
                                                    aria-description="Sortable"
                                                    (click)="toggleSort('status')"
                                                >
                                                    <span>{{ 'smartEnrollProjects.colStatus' | transloco }}</span>
                                                    <mat-icon
                                                        aria-hidden="true"
                                                        class="!h-3.5 !w-3.5 !text-[14px]"
                                                        [class.opacity-40]="sortField() !== 'status'"
                                                    >
                                                        {{
                                                            sortField() === 'status' && sortDirection() === 'asc'
                                                                ? 'arrow_upward'
                                                                : 'arrow_downward'
                                                        }}
                                                    </mat-icon>
                                                </button>
                                            </th>
                                            <th scope="col">{{ 'smartEnrollProjects.records.colVerification' | transloco }}</th>
                                            <th scope="col">{{ 'smartEnrollProjects.colStep' | transloco }}</th>
                                            <th scope="col" class="lg:hidden min-[1580px]:table-cell">
                                                {{ 'smartEnrollProjects.colPhone' | transloco }}
                                            </th>
                                            <th scope="col" [attr.aria-sort]="ariaSortFor('createdAt')">
                                                <button
                                                    type="button"
                                                    class="sort-btn"
                                                    aria-description="Sortable"
                                                    (click)="toggleSort('createdAt')"
                                                >
                                                    <span>{{ 'smartEnrollProjects.colCreated' | transloco }}</span>
                                                    <mat-icon
                                                        aria-hidden="true"
                                                        class="!h-3.5 !w-3.5 !text-[14px]"
                                                        [class.opacity-40]="sortField() !== 'createdAt'"
                                                    >
                                                        {{
                                                            sortField() === 'createdAt' && sortDirection() === 'asc'
                                                                ? 'arrow_upward'
                                                                : 'arrow_downward'
                                                        }}
                                                    </mat-icon>
                                                </button>
                                            </th>
                                            <th scope="col" class="w-10 text-right">
                                                <span class="sr-only">{{ 'smartEnrollProjects.records.openRecord' | transloco }}</span>
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        @for (item of enrichedRows(); track item.row._id) {
                                            @let isSelected = selectedEnriched()?.row._id === item.row._id;
                                            <tr
                                                class="records-row"
                                                [class.is-selected]="isSelected"
                                                [ngClass]="
                                                    isSelected
                                                        ? 'bg-zinc-50/90 dark:bg-zinc-800/50'
                                                        : 'hover:bg-zinc-50/70 dark:hover:bg-zinc-800/35'
                                                "
                                                (click)="onRowClick(item, $event)"
                                                (dblclick)="onRowDoubleClick(item)"
                                            >
                                                <!-- Multi-select Checkbox -->
                                                <td class="records-select-cell w-9 pr-0">
                                                    <input
                                                        type="checkbox"
                                                        [checked]="isRowChecked(item.row._id)"
                                                        (click)="$event.stopPropagation()"
                                                        (change)="toggleRowSelection(item.row._id, $event)"
                                                        [attr.aria-label]="item.headline.primary"
                                                        class="records-checkbox h-4 w-4 cursor-pointer rounded border border-stone-300 bg-white accent-indigo-600 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-900"
                                                    />
                                                </td>

                                                <!-- Enrollee Cell -->
                                                <td
                                                    class="records-enrollee-cell"
                                                    [attr.data-label]="'smartEnrollProjects.records.colEnrollee' | transloco"
                                                >
                                                    <div class="flex min-w-0 items-center gap-3">
                                                        <!-- Avatar + Corner Status Dot -->
                                                        <div class="relative shrink-0">
                                                            @if (item.avatarSrc) {
                                                                <img
                                                                    [src]="item.avatarSrc"
                                                                    alt=""
                                                                    loading="lazy"
                                                                    decoding="async"
                                                                    class="h-10 w-10 rounded-full object-cover ring-2 ring-white dark:ring-gray-900"
                                                                />
                                                            } @else if (item.noStorage || item.purged) {
                                                                <div
                                                                    class="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-indigo-200/90 bg-gradient-to-br from-indigo-50 via-blue-50 to-violet-50 dark:border-indigo-800/70 dark:from-indigo-950/60 dark:via-gray-900 dark:to-violet-950/60"
                                                                    [matTooltip]="
                                                                        (item.purged
                                                                            ? 'smartEnrollProjects.retentionPurgedTooltip'
                                                                            : 'smartEnrollProjects.retentionNoStorageTooltip')
                                                                            | transloco
                                                                    "
                                                                >
                                                                    <mat-icon
                                                                        class="!h-4 !w-4 text-indigo-600 dark:text-indigo-400"
                                                                        [svgIcon]="
                                                                            item.purged
                                                                                ? 'heroicons_outline:trash'
                                                                                : 'heroicons_outline:shield-check'
                                                                        "
                                                                    ></mat-icon>
                                                                </div>
                                                            } @else {
                                                                <div
                                                                    class="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-stone-100 to-stone-200/80 text-xs font-bold tracking-wide text-stone-600 ring-1 ring-inset ring-stone-200/90 dark:from-gray-800 dark:to-gray-700 dark:text-stone-300 dark:ring-gray-700"
                                                                    aria-hidden="true"
                                                                >
                                                                    {{ item.initials }}
                                                                </div>
                                                            }
                                                            <span
                                                                class="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full ring-2 ring-white dark:ring-gray-900"
                                                                [ngClass]="item.tone.dotClass"
                                                                aria-hidden="true"
                                                            ></span>
                                                        </div>

                                                        <div class="min-w-0">
                                                            <a
                                                                [routerLink]="['/smart-enroll/projects', projectId, 'records', item.row._id]"
                                                                class="block max-w-[175px] truncate text-sm font-semibold text-stone-900 underline-offset-2 hover:text-indigo-600 hover:underline dark:text-white dark:hover:text-indigo-400"
                                                            >
                                                                {{ item.headline.primary }}
                                                            </a>
                                                            <div class="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
                                                                @if (item.headline.secondary) {
                                                                    <span class="max-w-[165px] truncate">{{ item.headline.secondary }}</span>
                                                                }
                                                                @if (item.docTag) {
                                                                    <span
                                                                        class="inline-flex items-center rounded bg-stone-100 px-1.5 py-0.5 font-mono text-[10px] font-medium text-stone-600 dark:bg-gray-800 dark:text-stone-300"
                                                                    >
                                                                        {{ item.docTag.label }}
                                                                    </span>
                                                                }
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>

                                                <!-- Status + HumanID + Risk Signal Chips Cell -->
                                                <td [attr.data-label]="'smartEnrollProjects.colStatus' | transloco">
                                                    <div class="flex flex-col items-start gap-1">
                                                        <div class="flex flex-wrap items-center gap-1">
                                                            <span
                                                                class="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold"
                                                                [ngClass]="item.tone.pillClass"
                                                            >
                                                                <span class="h-1.5 w-1.5 rounded-full" [ngClass]="item.tone.dotClass"></span>
                                                                @if (statusLabelKey(item.row.status); as statusKey) {
                                                                    {{ statusKey | transloco }}
                                                                } @else {
                                                                    {{ item.row.status ?? '\u2014' }}
                                                                }
                                                            </span>
                                                            @if (item.checks.humanIdIssued) {
                                                                <span
                                                                    class="inline-flex items-center gap-1 rounded-full border border-zinc-200/90 bg-zinc-100/90 px-2 py-0.5 text-[10px] font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                                                    [matTooltip]="'smartEnrollProjects.records.humanIdIssuedTooltip' | transloco"
                                                                >
                                                                    <mat-icon class="!h-3 !w-3 !text-[12px] text-zinc-500 dark:text-zinc-400">verified_user</mat-icon>
                                                                    HumanID
                                                                </span>
                                                            }
                                                        </div>
                                                        <!-- Up to 2 concise Risk Signal Chips -->
                                                        @if (item.signals.length > 0) {
                                                            <div class="flex flex-wrap items-center gap-1">
                                                                @for (sig of item.signals.slice(0, 2); track sig.code) {
                                                                    <span
                                                                        class="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold"
                                                                        [ngClass]="sig.chipClass"
                                                                    >
                                                                        <mat-icon class="!h-3 !w-3 !text-[11px]">{{ sig.icon }}</mat-icon>
                                                                        <span>{{ sig.labelKey | transloco: sig.params }}</span>
                                                                    </span>
                                                                }
                                                            </div>
                                                        }
                                                    </div>
                                                </td>

                                                <!-- 4-Stage KYC Verification Progress Cell -->
                                                <td [attr.data-label]="'smartEnrollProjects.records.colVerification' | transloco">
                                                    <div
                                                        class="flex min-w-[128px] flex-col gap-1.5"
                                                        [matTooltip]="stageTooltip(item.checks)"
                                                    >
                                                        <div class="flex items-center gap-2">
                                                            <div class="grid flex-1 grid-cols-4 gap-1" aria-hidden="true">
                                                                @for (stage of item.checks.stages; track stage.key) {
                                                                    <span
                                                                        class="h-1.5 rounded-full transition-colors"
                                                                        [ngClass]="stageSegmentClass(stage.state)"
                                                                    ></span>
                                                                }
                                                            </div>
                                                            <span class="w-8 text-right text-xs font-semibold tabular-nums text-stone-700 dark:text-stone-300">
                                                                {{ item.checks.progressPercent }}%
                                                            </span>
                                                        </div>
                                                        @if (item.checks.livenessPercent !== null || item.checks.comparePercent !== null) {
                                                            <div class="flex items-center gap-2 text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
                                                                @if (item.checks.livenessPercent !== null) {
                                                                    <span>
                                                                        {{ 'smartEnrollProjects.records.livenessShort' | transloco }}
                                                                        <strong class="font-semibold text-stone-700 dark:text-stone-200">{{ item.checks.livenessPercent }}%</strong>
                                                                    </span>
                                                                }
                                                                @if (item.checks.comparePercent !== null) {
                                                                    <span>
                                                                        {{ 'smartEnrollProjects.records.matchShort' | transloco }}
                                                                        <strong class="font-semibold text-stone-700 dark:text-stone-200">{{ item.checks.comparePercent }}%</strong>
                                                                    </span>
                                                                }
                                                            </div>
                                                        }
                                                    </div>
                                                </td>

                                                <!-- Current Step Cell -->
                                                <td [attr.data-label]="'smartEnrollProjects.colStep' | transloco">
                                                    <span
                                                        class="inline-flex whitespace-nowrap rounded-lg bg-stone-100/90 px-2.5 py-1 text-xs font-medium text-stone-700 dark:bg-gray-800 dark:text-stone-300"
                                                    >
                                                        @if (stepLabelKey(item.row.currentStep); as key) {
                                                            {{ key | transloco }}
                                                        } @else if (isNumericStep(item.row.currentStep)) {
                                                            {{ 'smartEnrollProjects.step.stepNumber' | transloco: { number: item.row.currentStep } }}
                                                        } @else {
                                                            {{ item.row.currentStep }}
                                                        }
                                                    </span>
                                                </td>

                                                <!-- Phone Cell (hidden at lg..1579px where Quick Inspector sits beside the table) -->
                                                <td
                                                    [attr.data-label]="'smartEnrollProjects.colPhone' | transloco"
                                                    class="whitespace-nowrap text-xs font-medium tabular-nums text-stone-600 dark:text-stone-300 lg:hidden min-[1580px]:table-cell"
                                                >
                                                    {{ item.phone || '\u2014' }}
                                                </td>

                                                <!-- Created Timestamp Cell -->
                                                <td
                                                    [attr.data-label]="'smartEnrollProjects.colCreated' | transloco"
                                                    class="whitespace-nowrap text-xs text-stone-500 dark:text-stone-400"
                                                >
                                                    <time [attr.datetime]="item.row.createdAt" [title]="item.exactCreated" class="tabular-nums">
                                                        {{ item.relativeCreated }}
                                                    </time>
                                                </td>

                                                <!-- Direct Open Link -->
                                                <td class="text-right">
                                                    <a
                                                        [routerLink]="['/smart-enroll/projects', projectId, 'records', item.row._id]"
                                                        [attr.aria-label]="'smartEnrollProjects.records.openRecord' | transloco"
                                                        class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-indigo-50 hover:text-indigo-600 dark:text-stone-500 dark:hover:bg-indigo-950/60 dark:hover:text-indigo-300"
                                                    >
                                                        <mat-icon class="!h-4 !w-4 !text-[16px]">arrow_forward</mat-icon>
                                                    </a>
                                                </td>
                                            </tr>
                                        }
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    } @else {
                        <!-- CARD GRID VIEW (People Directory inspired) -->
                        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                            @for (item of enrichedRows(); track item.row._id) {
                                @let isSelected = selectedEnriched()?.row._id === item.row._id;
                                <article
                                    class="group relative flex cursor-pointer flex-col rounded-2xl border bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md dark:bg-gray-900/90"
                                    [ngClass]="
                                        isSelected
                                            ? 'border-zinc-900 dark:border-zinc-100'
                                            : 'border-zinc-200/85 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700'
                                    "
                                    (click)="onRowClick(item, $event)"
                                    (dblclick)="onRowDoubleClick(item)"
                                >
                                    <!-- Top Row: Checkbox + Status Pill + Open Link -->
                                    <div class="flex items-center justify-between gap-2">
                                        <div class="flex items-center gap-2">
                                            <input
                                                type="checkbox"
                                                [checked]="isRowChecked(item.row._id)"
                                                (click)="$event.stopPropagation()"
                                                (change)="toggleRowSelection(item.row._id, $event)"
                                                [attr.aria-label]="item.headline.primary"
                                                class="records-checkbox h-4 w-4 cursor-pointer rounded border border-stone-300 bg-white accent-indigo-600 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-900"
                                            />
                                            <span
                                                class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                                                [ngClass]="item.tone.pillClass"
                                            >
                                                <span class="h-1.5 w-1.5 rounded-full" [ngClass]="item.tone.dotClass"></span>
                                                @if (statusLabelKey(item.row.status); as statusKey) {
                                                    {{ statusKey | transloco }}
                                                } @else {
                                                    {{ item.row.status ?? '\u2014' }}
                                                }
                                            </span>
                                        </div>

                                        <div class="flex items-center gap-1">
                                            @if (item.checks.humanIdIssued) {
                                                <span
                                                    class="inline-flex items-center gap-0.5 rounded-full border border-zinc-200/90 bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                                    [matTooltip]="'smartEnrollProjects.records.humanIdIssuedTooltip' | transloco"
                                                >
                                                    <mat-icon class="!h-3 !w-3 !text-[12px] text-zinc-500 dark:text-zinc-400">verified_user</mat-icon>
                                                    ID
                                                </span>
                                            }
                                            <a
                                                [routerLink]="['/smart-enroll/projects', projectId, 'records', item.row._id]"
                                                [attr.aria-label]="'smartEnrollProjects.records.openRecord' | transloco"
                                                class="inline-flex h-7 w-7 items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-950/60 dark:hover:text-indigo-300"
                                            >
                                                <mat-icon class="!h-4 !w-4 !text-[16px]">open_in_new</mat-icon>
                                            </a>
                                        </div>
                                    </div>

                                    <!-- Centered Avatar + Status Dot -->
                                    <div class="mt-4 flex flex-col items-center text-center">
                                        <div class="relative">
                                            @if (item.avatarSrc) {
                                                <img
                                                    [src]="item.avatarSrc"
                                                    alt=""
                                                    loading="lazy"
                                                    decoding="async"
                                                    class="h-14 w-14 rounded-full object-cover ring-4 ring-stone-50 dark:ring-gray-800"
                                                />
                                            } @else if (item.noStorage || item.purged) {
                                                <div
                                                    class="flex h-14 w-14 items-center justify-center rounded-full border border-indigo-200/90 bg-gradient-to-br from-indigo-50 via-blue-50 to-violet-50 dark:border-indigo-800/70 dark:from-indigo-950/60 dark:via-gray-900 dark:to-violet-950/60"
                                                >
                                                    <mat-icon
                                                        class="!h-6 !w-6 text-indigo-600 dark:text-indigo-400"
                                                        [svgIcon]="
                                                            item.purged
                                                                ? 'heroicons_outline:trash'
                                                                : 'heroicons_outline:shield-check'
                                                        "
                                                    ></mat-icon>
                                                </div>
                                            } @else {
                                                <div
                                                    class="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-stone-100 to-stone-200 text-base font-bold text-stone-600 ring-4 ring-stone-50 dark:from-gray-800 dark:to-gray-700 dark:text-stone-200 dark:ring-gray-800/70"
                                                >
                                                    {{ item.initials }}
                                                </div>
                                            }
                                            <span
                                                class="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full ring-2 ring-white dark:ring-gray-900"
                                                [ngClass]="item.tone.dotClass"
                                                aria-hidden="true"
                                            ></span>
                                        </div>

                                        <a
                                            [routerLink]="['/smart-enroll/projects', projectId, 'records', item.row._id]"
                                            class="mt-3 max-w-full truncate text-sm font-semibold text-stone-900 hover:text-indigo-600 hover:underline dark:text-white dark:hover:text-indigo-400"
                                        >
                                            {{ item.headline.primary }}
                                        </a>
                                        @if (item.headline.secondary) {
                                            <p class="mt-0.5 max-w-full truncate text-xs text-stone-500 dark:text-stone-400">
                                                {{ item.headline.secondary }}
                                            </p>
                                        }
                                        @if (item.docTag || item.signals.length > 0) {
                                            <div class="mt-2 flex flex-wrap items-center justify-center gap-1">
                                                @if (item.docTag) {
                                                    <span
                                                        class="inline-flex items-center rounded-md bg-stone-100 px-2 py-0.5 font-mono text-[10px] font-medium text-stone-600 dark:bg-gray-800 dark:text-stone-300"
                                                    >
                                                        {{ item.docTag.label }}
                                                    </span>
                                                }
                                                @for (sig of item.signals.slice(0, 2); track sig.code) {
                                                    <span
                                                        class="inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[10px] font-semibold"
                                                        [ngClass]="sig.chipClass"
                                                    >
                                                        <mat-icon class="!h-3 !w-3 !text-[11px]">{{ sig.icon }}</mat-icon>
                                                        <span>{{ sig.labelKey | transloco: sig.params }}</span>
                                                    </span>
                                                }
                                            </div>
                                        }
                                    </div>

                                    <!-- 4-Segment Progress Bar + Percentage -->
                                    <div class="mt-5 flex items-center gap-2.5" [matTooltip]="stageTooltip(item.checks)">
                                        <div class="grid flex-1 grid-cols-4 gap-1" aria-hidden="true">
                                            @for (stage of item.checks.stages; track stage.key) {
                                                <span
                                                    class="h-1.5 rounded-full"
                                                    [ngClass]="stageSegmentClass(stage.state)"
                                                ></span>
                                            }
                                        </div>
                                        <span class="text-xs font-bold tabular-nums text-stone-700 dark:text-stone-200">
                                            {{ item.checks.progressPercent }}%
                                        </span>
                                    </div>

                                    <!-- Card Footer -->
                                    <div
                                        class="mt-4 flex items-center justify-between gap-2 border-t border-stone-100 pt-3 dark:border-gray-800/80"
                                    >
                                        <span
                                            class="truncate text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400"
                                        >
                                            @if (stepLabelKey(item.row.currentStep); as key) {
                                                {{ key | transloco }}
                                            } @else if (isNumericStep(item.row.currentStep)) {
                                                {{ 'smartEnrollProjects.step.stepNumber' | transloco: { number: item.row.currentStep } }}
                                            } @else {
                                                {{ item.row.currentStep }}
                                            }
                                        </span>
                                        <time
                                            [attr.datetime]="item.row.createdAt"
                                            [title]="item.exactCreated"
                                            class="shrink-0 text-[11px] font-medium tabular-nums text-stone-400 dark:text-stone-500"
                                        >
                                            {{ item.relativeCreated }}
                                        </time>
                                    </div>
                                </article>
                            }
                        </div>
                    }

                    <!-- Clean Pagination Footer -->
                    <div
                        class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200/85 bg-white px-4 py-3 text-xs shadow-xs dark:border-gray-800 dark:bg-gray-900/90"
                    >
                        <div class="flex flex-wrap items-center gap-3 text-stone-500 dark:text-stone-400">
                            <span class="tabular-nums">
                                {{
                                    'smartEnrollProjects.records.showingRange'
                                        | transloco: { start: pageRangeStart(), end: pageRangeEnd(), total: total() }
                                }}
                            </span>
                            <label class="inline-flex items-center gap-2">
                                <span>{{ 'smartEnrollProjects.records.rowsPerPage' | transloco }}</span>
                                <div class="relative">
                                    <select
                                        name="pageSize"
                                        [ngModel]="pageSize()"
                                        (ngModelChange)="onPageSizeChange(+$event)"
                                        class="records-select rounded-lg border border-stone-200 bg-stone-50 py-1 pl-2.5 pr-7 text-xs font-semibold text-stone-800 focus:border-indigo-500 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200"
                                    >
                                        @for (size of pageSizeOptions; track size) {
                                            <option [value]="size">{{ size }}</option>
                                        }
                                    </select>
                                    <mat-icon
                                        class="records-select-chevron pointer-events-none absolute right-1.5 top-1/2 !h-3.5 !w-3.5 -translate-y-1/2 !text-[14px] text-stone-400"
                                    >
                                        expand_more
                                    </mat-icon>
                                </div>
                            </label>
                        </div>

                        <div class="flex items-center gap-1.5">
                            <button
                                type="button"
                                (click)="prevPage()"
                                [disabled]="pageIndex() === 0"
                                class="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 font-medium text-stone-700 transition-colors hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200 dark:hover:bg-gray-800"
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px]">chevron_left</mat-icon>
                                <span>{{ 'smartEnrollProjects.records.prev' | transloco }}</span>
                            </button>
                            <span class="px-2 font-semibold tabular-nums text-stone-700 dark:text-stone-300">
                                {{ pageIndex() + 1 }} / {{ totalPages() }}
                            </span>
                            <button
                                type="button"
                                (click)="nextPage()"
                                [disabled]="pageIndex() + 1 >= totalPages()"
                                class="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 font-medium text-stone-700 transition-colors hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200 dark:hover:bg-gray-800"
                            >
                                <span>{{ 'smartEnrollProjects.records.next' | transloco }}</span>
                                <mat-icon class="!h-4 !w-4 !text-[16px]">chevron_right</mat-icon>
                            </button>
                        </div>
                    </div>
                }
            </section>

            <!-- RIGHT CONTEXTUAL INSIGHTS & ACTIONABLE QUICK INSPECTOR RAIL (Sticky on lg+) -->
            <aside class="hidden flex-col gap-4 self-start pb-16 lg:sticky lg:top-6 lg:flex">
                <!-- Card 1: Verification Rate Ring + 2x2 Monochrome KPI Grid -->
                <div class="rounded-xl border border-zinc-200/85 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/90" style="box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03)">
                    <div class="flex items-center justify-between">
                        <h2 class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                            {{ 'smartEnrollProjects.records.verificationRate' | transloco }}
                        </h2>
                        <span class="font-mono text-xs font-medium tabular-nums text-zinc-500 dark:text-zinc-400">
                            {{ funnelMetrics().completed }}/{{ funnelMetrics().total }}
                        </span>
                    </div>

                    <!-- Thin Architectural Monochrome Radial Ring -->
                    <div class="mt-4 flex items-center gap-4">
                        <div class="relative flex h-20 w-20 shrink-0 items-center justify-center">
                            <svg viewBox="0 0 96 96" class="h-20 w-20 -rotate-90" aria-hidden="true">
                                <circle
                                    cx="48"
                                    cy="48"
                                    [attr.r]="ringRadius"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="5.5"
                                    class="text-zinc-100 dark:text-zinc-800"
                                />
                                <circle
                                    cx="48"
                                    cy="48"
                                    [attr.r]="ringRadius"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="5.5"
                                    stroke-linecap="round"
                                    class="radial-ring-progress text-zinc-900 dark:text-zinc-100"
                                    [attr.stroke-dasharray]="ringCircumference"
                                    [attr.stroke-dashoffset]="ringDashOffset()"
                                />
                            </svg>
                            <div class="absolute inset-0 flex flex-col items-center justify-center">
                                <span class="text-lg font-semibold tabular-nums text-zinc-900 dark:text-white">
                                    {{ funnelMetrics().completionRatePercent }}%
                                </span>
                            </div>
                        </div>

                        <div class="min-w-0 flex-1">
                            <p class="text-sm font-semibold text-zinc-900 dark:text-white">
                                {{ 'smartEnrollProjects.records.verifiedHeadline' | transloco }}
                            </p>
                            <p class="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                                {{
                                    'smartEnrollProjects.records.verifiedSubcopy'
                                        | transloco: { inProgress: funnelMetrics().inProgress }
                                }}
                            </p>
                        </div>
                    </div>

                    <!-- 2x2 Clickable Monochrome KPI Grid -->
                    <div class="mt-5 grid grid-cols-2 gap-2.5">
                        <button
                            type="button"
                            (click)="onKpiTileClick('all')"
                            class="group flex flex-col rounded-xl border bg-zinc-50/70 p-3 text-left transition-colors hover:bg-white dark:bg-zinc-950/60 dark:hover:bg-zinc-800/70"
                            [ngClass]="statusFilter() === 'all' ? 'border-zinc-900 bg-white dark:border-zinc-100 dark:bg-zinc-900' : 'border-zinc-200/80 hover:border-zinc-300 dark:border-zinc-800'"
                        >
                            <div class="flex items-center gap-1.5">
                                <span class="h-1.5 w-1.5 rounded-full bg-zinc-400"></span>
                                <span class="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                    {{ 'smartEnrollProjects.records.kpiTotal' | transloco }}
                                </span>
                            </div>
                            <span class="mt-1.5 text-xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                                {{ funnelMetrics().total }}
                            </span>
                        </button>

                        <button
                            type="button"
                            (click)="onKpiTileClick('COMPLETED')"
                            class="group flex flex-col rounded-xl border bg-zinc-50/70 p-3 text-left transition-colors hover:bg-white dark:bg-zinc-950/60 dark:hover:bg-zinc-800/70"
                            [ngClass]="statusFilter() === 'COMPLETED' ? 'border-zinc-900 bg-white dark:border-zinc-100 dark:bg-zinc-900' : 'border-zinc-200/80 hover:border-zinc-300 dark:border-zinc-800'"
                        >
                            <div class="flex items-center gap-1.5">
                                <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                                <span class="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                    {{ 'smartEnrollProjects.records.kpiVerified' | transloco }}
                                </span>
                            </div>
                            <span class="mt-1.5 text-xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                                {{ funnelMetrics().completed }}
                            </span>
                        </button>

                        <button
                            type="button"
                            (click)="onKpiTileClick('NEEDS_MANUAL_VERIFICATION')"
                            class="group flex flex-col rounded-xl border bg-zinc-50/70 p-3 text-left transition-colors hover:bg-white dark:bg-zinc-950/60 dark:hover:bg-zinc-800/70"
                            [ngClass]="statusFilter() === 'NEEDS_MANUAL_VERIFICATION' ? 'border-zinc-900 bg-white dark:border-zinc-100 dark:bg-zinc-900' : 'border-zinc-200/80 hover:border-zinc-300 dark:border-zinc-800'"
                        >
                            <div class="flex items-center gap-1.5">
                                <span class="h-1.5 w-1.5 rounded-full bg-zinc-500"></span>
                                <span class="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                    {{ 'smartEnrollProjects.records.kpiReview' | transloco }}
                                </span>
                            </div>
                            <span class="mt-1.5 text-xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                                {{ funnelMetrics().needsReview }}
                            </span>
                        </button>

                        <button
                            type="button"
                            (click)="onKpiTileClick('FAILED')"
                            class="group flex flex-col rounded-xl border bg-zinc-50/70 p-3 text-left transition-colors hover:bg-white dark:bg-zinc-950/60 dark:hover:bg-zinc-800/70"
                            [ngClass]="statusFilter() === 'FAILED' ? 'border-zinc-900 bg-white dark:border-zinc-100 dark:bg-zinc-900' : 'border-zinc-200/80 hover:border-zinc-300 dark:border-zinc-800'"
                        >
                            <div class="flex items-center gap-1.5">
                                <span class="h-1.5 w-1.5 rounded-full bg-rose-500"></span>
                                <span class="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                    {{ 'smartEnrollProjects.records.kpiFailed' | transloco }}
                                </span>
                            </div>
                            <span class="mt-1.5 text-xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                                {{ funnelMetrics().failed }}
                            </span>
                        </button>
                    </div>
                </div>

                <!-- Card 2: Actionable Selected Enrollee Quick Inspector -->
                @if (selectedEnriched(); as sel) {
                    <div class="rounded-xl border border-zinc-200/85 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/90" style="box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03)">
                        <div class="flex items-center justify-between gap-2">
                            <span class="text-[10px] font-bold uppercase tracking-widest text-stone-400 dark:text-stone-500">
                                {{ 'smartEnrollProjects.records.quickInspector' | transloco }}
                            </span>
                            <button
                                type="button"
                                (click)="copyRecordId(sel.row._id)"
                                class="inline-flex items-center gap-1 rounded-md bg-stone-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-stone-600 transition-colors hover:bg-stone-200 dark:bg-gray-800 dark:text-stone-300 dark:hover:bg-gray-700"
                                [matTooltip]="'smartEnrollProjects.records.copyRecordId' | transloco"
                            >
                                <span>{{ sel.shortId }}</span>
                                <mat-icon class="!h-3 !w-3 !text-[12px]">
                                    {{ copiedId() ? 'check' : 'content_copy' }}
                                </mat-icon>
                            </button>
                        </div>

                        <!-- Identity Header -->
                        <div class="mt-3.5 flex items-center gap-3">
                            <div class="relative shrink-0">
                                @if (sel.avatarSrc) {
                                    <img
                                        [src]="sel.avatarSrc"
                                        alt=""
                                        class="h-12 w-12 rounded-full object-cover ring-2 ring-stone-100 dark:ring-gray-800"
                                    />
                                } @else {
                                    <div
                                        class="flex h-12 w-12 items-center justify-center rounded-full border border-zinc-200/90 bg-zinc-100 text-sm font-semibold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                    >
                                        {{ sel.initials }}
                                    </div>
                                }
                                <span
                                    class="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full ring-2 ring-white dark:ring-gray-900"
                                    [ngClass]="sel.tone.dotClass"
                                ></span>
                            </div>

                            <div class="min-w-0 flex-1">
                                <h3 class="truncate text-sm font-semibold text-stone-900 dark:text-white">
                                    {{ sel.headline.primary }}
                                </h3>
                                @if (sel.email && sel.email !== sel.headline.primary) {
                                    <p class="truncate text-xs text-stone-500 dark:text-stone-400">{{ sel.email }}</p>
                                }
                                @if (sel.phone) {
                                    <p class="mt-0.5 text-xs tabular-nums text-stone-500 dark:text-stone-400">{{ sel.phone }}</p>
                                }
                            </div>
                        </div>

                        <!-- Status + HumanID + Document + Risk Signal Chips -->
                        <div class="mt-3 flex flex-wrap items-center gap-1.5">
                            <span
                                class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                                [ngClass]="sel.tone.pillClass"
                            >
                                <span class="h-1.5 w-1.5 rounded-full" [ngClass]="sel.tone.dotClass"></span>
                                @if (statusLabelKey(sel.row.status); as statusKey) {
                                    {{ statusKey | transloco }}
                                } @else {
                                    {{ sel.row.status ?? '\u2014' }}
                                }
                            </span>
                            @if (sel.checks.humanIdIssued) {
                                <span
                                    class="inline-flex items-center gap-1 rounded-full border border-zinc-200/90 bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                >
                                    <mat-icon class="!h-3 !w-3 !text-[12px] text-zinc-500 dark:text-zinc-400">verified_user</mat-icon>
                                    HumanID
                                </span>
                            }
                            @if (sel.docTag) {
                                <span
                                    class="inline-flex items-center rounded-full bg-stone-100 px-2 py-0.5 font-mono text-[10px] font-medium text-stone-700 dark:bg-gray-800 dark:text-stone-300"
                                >
                                    {{ sel.docTag.label }}{{ sel.docTag.country && sel.docTag.label !== sel.docTag.country ? ' \xB7 ' + sel.docTag.country : '' }}
                                </span>
                            }
                        </div>

                        @if (sel.signals.length > 0) {
                            <div class="mt-2.5 flex flex-wrap items-center gap-1">
                                @for (sig of sel.signals; track sig.code) {
                                    <span
                                        class="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-semibold"
                                        [ngClass]="sig.chipClass"
                                    >
                                        <mat-icon class="!h-3 !w-3 !text-[12px]">{{ sig.icon }}</mat-icon>
                                        <span>{{ sig.labelKey | transloco: sig.params }}</span>
                                    </span>
                                }
                            </div>
                        }

                        <!-- Biometric Scores -->
                        @if (sel.checks.livenessPercent !== null || sel.checks.comparePercent !== null) {
                            <div class="mt-3.5 grid grid-cols-2 gap-2.5 rounded-xl bg-stone-50/90 p-3 dark:bg-gray-950/70">
                                @if (sel.checks.livenessPercent !== null) {
                                    <div>
                                        <div class="flex items-center justify-between text-[11px]">
                                            <span class="font-medium text-stone-500 dark:text-stone-400">
                                                {{ 'smartEnrollProjects.records.livenessLabel' | transloco }}
                                            </span>
                                            <span class="font-bold tabular-nums text-stone-900 dark:text-white">
                                                {{ sel.checks.livenessPercent }}%
                                            </span>
                                        </div>
                                        <div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                                            <div
                                                class="h-full rounded-full"
                                                [style.width.%]="sel.checks.livenessPercent"
                                                [ngClass]="
                                                    sel.checks.livenessPercent >= 65
                                                        ? 'bg-zinc-900 dark:bg-zinc-100'
                                                        : 'bg-rose-500'
                                                "
                                            ></div>
                                        </div>
                                    </div>
                                }
                                @if (sel.checks.comparePercent !== null) {
                                    <div>
                                        <div class="flex items-center justify-between text-[11px]">
                                            <span class="font-medium text-zinc-500 dark:text-zinc-400">
                                                {{ 'smartEnrollProjects.records.faceMatchLabel' | transloco }}
                                            </span>
                                            <span class="font-semibold tabular-nums text-zinc-900 dark:text-white">
                                                {{ sel.checks.comparePercent }}%
                                            </span>
                                        </div>
                                        <div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                                            <div
                                                class="h-full rounded-full"
                                                [style.width.%]="sel.checks.comparePercent"
                                                [ngClass]="
                                                    sel.checks.comparePassed === false || sel.checks.comparePercent < 70
                                                        ? 'bg-rose-500'
                                                        : 'bg-zinc-900 dark:bg-zinc-100'
                                                "
                                            ></div>
                                        </div>
                                    </div>
                                }
                            </div>
                        }

                        <!-- 4-Stage Calm Monochrome Breakdown -->
                        <div class="mt-3.5 flex flex-col gap-1.5 border-t border-zinc-100 pt-3 dark:border-zinc-800/80">
                            @for (stage of sel.checks.stages; track stage.key) {
                                <div class="flex items-center justify-between text-xs">
                                    <span class="font-medium text-zinc-600 dark:text-zinc-300">
                                        {{ stage.labelKey | transloco }}
                                    </span>
                                    <span
                                        class="inline-flex items-center gap-1 text-[11px] font-medium"
                                        [ngClass]="stageBadgeClass(stage.state)"
                                    >
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[13px]">
                                            {{
                                                stage.state === 'passed'
                                                    ? 'check_circle'
                                                    : stage.state === 'failed'
                                                      ? 'cancel'
                                                      : stage.state === 'review'
                                                        ? 'schedule'
                                                        : stage.state === 'skipped'
                                                          ? 'fast_forward'
                                                          : 'radio_button_unchecked'
                                            }}
                                        </mat-icon>
                                        <span>{{ 'smartEnrollProjects.records.stageState.' + stage.state | transloco }}</span>
                                    </span>
                                </div>
                            }
                        </div>

                        <!-- Notes Snippet -->
                        @if (sel.row.notes) {
                            <div
                                class="mt-3 rounded-lg border border-zinc-200/90 bg-zinc-50/80 p-3 text-xs leading-relaxed text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300"
                            >
                                <p class="line-clamp-3">{{ sel.row.notes }}</p>
                            </div>
                        }

                        <!-- Inline Quick Operational Actions (PDF + Copy/Resend Link) -->
                        <div class="mt-3.5 grid grid-cols-2 gap-2 border-t border-stone-100 pt-3.5 dark:border-gray-800/80">
                            @if (canExport()) {
                                <button
                                    type="button"
                                    (click)="downloadCompliancePdf(sel)"
                                    [disabled]="downloadingPdfId() === sel.row._id"
                                    class="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-200/90 bg-white px-2.5 py-2 text-[11px] font-semibold text-stone-700 transition-colors hover:bg-stone-50 disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800/80 dark:text-stone-200 dark:hover:bg-gray-800"
                                >
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">picture_as_pdf</mat-icon>
                                    <span>
                                        {{
                                            downloadingPdfId() === sel.row._id
                                                ? ('smartEnrollProjects.records.downloadingPdf' | transloco)
                                                : ('smartEnrollProjects.records.downloadPdf' | transloco)
                                        }}
                                    </span>
                                </button>
                            }

                            @if (canUpdate()) {
                                <button
                                    type="button"
                                    (click)="resendOrCopyLink(sel, false)"
                                    [disabled]="resendingLinkId() === sel.row._id"
                                    class="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-200/90 bg-white px-2.5 py-2 text-[11px] font-semibold text-stone-700 transition-colors hover:bg-stone-50 disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800/80 dark:text-stone-200 dark:hover:bg-gray-800"
                                >
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">link</mat-icon>
                                    <span>{{ 'smartEnrollProjects.records.copyResumeLink' | transloco }}</span>
                                </button>
                            }
                        </div>

                        <!-- Inline Manual Compliance Review (Monochrome Enterprise Approve / Decline -> native <dialog>) -->
                        @if (sel.canInlineReview) {
                            <div class="mt-2 grid grid-cols-2 gap-2">
                                <button
                                    type="button"
                                    (click)="openReviewDialog(sel, 'COMPLETED')"
                                    class="inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-900 px-2.5 py-2 text-[11px] font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                                >
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px] !text-white dark:!text-zinc-900">check</mat-icon>
                                    <span>{{ 'smartEnrollProjects.records.approveAction' | transloco }}</span>
                                </button>
                                <button
                                    type="button"
                                    (click)="openReviewDialog(sel, 'FAILED')"
                                    class="inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-2.5 py-2 text-[11px] font-medium text-zinc-700 transition-colors hover:border-rose-300 hover:bg-rose-50/50 hover:text-rose-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-rose-800 dark:hover:bg-rose-950/30 dark:hover:text-rose-400"
                                >
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">close</mat-icon>
                                    <span>{{ 'smartEnrollProjects.records.declineAction' | transloco }}</span>
                                </button>
                            </div>
                        }

                        <!-- Primary Open Full Record CTA + Keyboard Hint -->
                        <div class="mt-3">
                            <a
                                [routerLink]="['/smart-enroll/projects', projectId, 'records', sel.row._id]"
                                class="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-200/90 bg-zinc-50 px-4 py-2 text-xs font-medium text-zinc-900 transition-colors hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
                            >
                                <span>{{ 'smartEnrollProjects.records.openFullRecord' | transloco }}</span>
                                <mat-icon class="!h-4 !w-4 !text-[16px]">arrow_forward</mat-icon>
                            </a>
                            <div class="mt-2.5 flex items-center justify-center gap-2 text-[10px] text-stone-400 dark:text-stone-500">
                                <span class="inline-flex items-center gap-1">
                                    <kbd class="rounded border border-stone-200 bg-stone-50 px-1 py-0.5 font-mono text-[9px] dark:border-gray-700 dark:bg-gray-800">J</kbd>
                                    <kbd class="rounded border border-stone-200 bg-stone-50 px-1 py-0.5 font-mono text-[9px] dark:border-gray-700 dark:bg-gray-800">K</kbd>
                                    {{ 'smartEnrollProjects.records.kbdNavigate' | transloco }}
                                </span>
                                <span>\xB7</span>
                                <span class="inline-flex items-center gap-1">
                                    <kbd class="rounded border border-stone-200 bg-stone-50 px-1 py-0.5 font-mono text-[9px] dark:border-gray-700 dark:bg-gray-800">\u21B5</kbd>
                                    {{ 'smartEnrollProjects.records.kbdOpen' | transloco }}
                                </span>
                            </div>
                        </div>
                    </div>
                }
            </aside>
        </div>
    </main>

    <!-- Floating Obsidian Multi-Select Bulk Action Bar (Safe actions only: Export CSV + Resend Links) -->
    @if (selectedIds().size > 0) {
        <div
            role="region"
            [attr.aria-label]="'smartEnrollProjects.records.bulkBarLabel' | transloco"
            class="fixed bottom-6 left-1/2 z-40 flex -translate-x-1/2 flex-wrap items-center gap-2 rounded-xl border border-zinc-700/80 bg-zinc-900/95 px-4 py-2.5 text-xs font-medium text-white shadow-2xl backdrop-blur-md dark:border-zinc-700 dark:bg-zinc-900/95"
        >
            <span class="inline-flex items-center gap-1.5 pr-1 font-semibold tabular-nums">
                <span class="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-white px-1.5 text-[11px] font-bold text-zinc-900">
                    {{ selectedIds().size }}
                </span>
                <span>{{ 'smartEnrollProjects.records.bulkSelected' | transloco }}</span>
            </span>

            <span class="h-4 w-px bg-stone-700" aria-hidden="true"></span>

            @if (canExport()) {
                <button
                    type="button"
                    (click)="exportSelectedCsv()"
                    class="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                >
                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px] !text-white">download</mat-icon>
                    <span>{{ 'smartEnrollProjects.records.exportSelectedCsv' | transloco }}</span>
                </button>
            }

            @if (canUpdate() && selectedResendableCount() > 0) {
                <button
                    type="button"
                    (click)="bulkResendLinks()"
                    [disabled]="bulkResending()"
                    class="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-zinc-900 transition-colors hover:bg-zinc-200 disabled:opacity-50"
                >
                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px] !text-zinc-900">send</mat-icon>
                    <span>
                        {{
                            bulkResending()
                                ? ('smartEnrollProjects.records.bulkSending' | transloco)
                                : ('smartEnrollProjects.records.bulkResendLinks' | transloco: { count: selectedResendableCount() })
                        }}
                    </span>
                </button>
            }

            <button
                type="button"
                (click)="clearSelection()"
                [attr.aria-label]="'smartEnrollProjects.records.clearSelection' | transloco"
                class="inline-flex h-7 w-7 items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-white/10 hover:text-white"
            >
                <mat-icon class="!h-4 !w-4 !text-[16px]">close</mat-icon>
            </button>
        </div>
    }

    <!-- Native Modal <dialog> for Inline Manual Compliance Review (Modern Web Guidance \`dialog\`) -->
    <dialog
        #reviewDialog
        id="records-review-dialog"
        aria-labelledby="records-review-title"
        closedby="any"
        class="records-dialog"
        (close)="onReviewDialogClose()"
        (pointerdown)="onReviewDialogPointerDown($event)"
        (pointerup)="onReviewDialogPointerUp($event)"
    >
        @if (reviewModal(); as modal) {
            <div class="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-900">
                <!-- Clean Monochrome Review Dialog Header -->
                <div
                    class="flex items-start justify-between gap-3 border-b border-zinc-100 bg-white px-5 py-4 dark:border-zinc-800 dark:bg-zinc-900"
                >
                    <div class="flex items-center gap-3">
                        <div
                            class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border"
                            [ngClass]="
                                modal.targetStatus === 'COMPLETED'
                                    ? 'border-zinc-200 bg-zinc-100 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100'
                                    : 'border-rose-200/90 bg-rose-50 text-rose-600 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-400'
                            "
                        >
                            <mat-icon class="!h-5 !w-5 !text-[18px]">
                                {{ modal.targetStatus === 'COMPLETED' ? 'verified_user' : 'gpp_bad' }}
                            </mat-icon>
                        </div>
                        <div>
                            <h1 id="records-review-title" class="text-base font-semibold text-stone-900 dark:text-white">
                                {{
                                    modal.targetStatus === 'COMPLETED'
                                        ? ('smartEnrollProjects.records.reviewApproveTitle' | transloco)
                                        : ('smartEnrollProjects.records.reviewDeclineTitle' | transloco)
                                }}
                            </h1>
                            <p class="mt-0.5 text-xs text-stone-600 dark:text-stone-400">
                                {{ modal.item.headline.primary }} \xB7 {{ modal.item.shortId }}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        (click)="closeReviewDialog()"
                        [attr.aria-label]="'smartEnrollProjects.records.closeDialog' | transloco"
                        class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-gray-800 dark:hover:text-stone-200"
                    >
                        <mat-icon class="!h-4.5 !w-4.5 !text-[18px]">close</mat-icon>
                    </button>
                </div>

                <!-- Body -->
                <div class="p-5">
                    <p class="text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                        {{
                            modal.targetStatus === 'COMPLETED'
                                ? ('smartEnrollProjects.records.reviewApproveBody' | transloco)
                                : ('smartEnrollProjects.records.reviewDeclineBody' | transloco)
                        }}
                    </p>

                    <label class="mt-4 block">
                        <span class="text-xs font-semibold text-stone-700 dark:text-stone-200">
                            {{ 'smartEnrollProjects.records.reviewNoteLabel' | transloco }}
                        </span>
                        <textarea
                            rows="3"
                            maxlength="500"
                            [ngModel]="reviewNote()"
                            (ngModelChange)="reviewNote.set($event)"
                            [placeholder]="'smartEnrollProjects.records.reviewNotePlaceholder' | transloco"
                            class="mt-1.5 w-full rounded-xl border border-stone-200/90 bg-stone-50/70 p-3 text-xs text-stone-900 placeholder:text-stone-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:placeholder:text-stone-500"
                        ></textarea>
                    </label>

                    @if (reviewError()) {
                        <p role="alert" class="mt-2 text-xs font-medium text-rose-600 dark:text-rose-400">
                            {{ reviewError() }}
                        </p>
                    }

                    <!-- Footer Actions (\`autofocus\` on Cancel for safe default) -->
                    <div class="mt-5 flex items-center justify-end gap-2">
                        <button
                            type="button"
                            autofocus
                            (click)="closeReviewDialog()"
                            [disabled]="reviewSubmitting()"
                            class="rounded-xl border border-stone-200/90 bg-white px-4 py-2 text-xs font-semibold text-stone-700 transition-colors hover:bg-stone-50 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200 dark:hover:bg-gray-700"
                        >
                            {{ 'smartEnrollProjects.records.cancel' | transloco }}
                        </button>
                        <button
                            type="button"
                            (click)="submitReviewDecision()"
                            [disabled]="reviewSubmitting()"
                            class="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors disabled:opacity-50"
                            [ngClass]="
                                modal.targetStatus === 'COMPLETED'
                                    ? 'bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white'
                                    : 'bg-rose-600 hover:bg-rose-500'
                            "
                        >
                            <span>
                                {{
                                    reviewSubmitting()
                                        ? ('smartEnrollProjects.records.savingDecision' | transloco)
                                        : modal.targetStatus === 'COMPLETED'
                                          ? ('smartEnrollProjects.records.confirmApprove' | transloco)
                                          : ('smartEnrollProjects.records.confirmDecline' | transloco)
                                }}
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        }
    </dialog>
</div>
`, styles: ['/* src/app/modules/smart-enroll/projects/project-records/project-records.component.scss */\n:host {\n  display: block;\n}\ninput.records-checkbox {\n  accent-color: #18181b;\n  color-scheme: light;\n}\n:host-context(.dark) input.records-checkbox {\n  accent-color: #f4f4f5;\n  color-scheme: dark;\n}\nselect.records-select {\n  appearance: none !important;\n  -webkit-appearance: none !important;\n  -moz-appearance: none !important;\n  background-image: none !important;\n}\nselect.records-select::-ms-expand {\n  display: none;\n}\n@supports (appearance: base-select) {\n  select.records-select,\n  select.records-select::picker(select) {\n    appearance: base-select !important;\n  }\n  select.records-select {\n    display: inline-flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.5rem;\n    padding-inline-end: 0.75rem !important;\n  }\n  select.records-select::picker-icon {\n    color: rgb(100, 116, 139);\n    font-size: 0.7rem;\n    margin-inline-start: auto;\n    transition: transform 150ms ease;\n  }\n  select.records-select:open::picker-icon {\n    transform: rotate(180deg);\n  }\n  select.records-select::picker(select) {\n    margin-block-start: 0.375rem;\n    padding: 0.35rem;\n    border-radius: 0.875rem;\n    border: 1px solid rgb(226, 232, 240);\n    background-color: #ffffff;\n    color: rgb(15, 23, 42);\n    box-shadow: 0 12px 28px -8px rgba(15, 23, 42, 0.16);\n  }\n  select.records-select option {\n    padding: 0.45rem 0.65rem;\n    border-radius: 0.5rem;\n    font-size: 0.8125rem;\n    font-weight: 500;\n    cursor: pointer;\n  }\n  select.records-select option:hover {\n    background-color: rgb(241, 245, 249);\n  }\n  select.records-select option:checked {\n    background-color: rgb(244, 244, 245);\n    color: rgb(24, 24, 27);\n    font-weight: 600;\n  }\n  select.records-select option::checkmark {\n    color: #18181b;\n    font-size: 0.75rem;\n  }\n  .records-select-chevron {\n    display: none !important;\n  }\n  :host-context(.dark) select.records-select::picker(select) {\n    border-color: rgb(55, 65, 81);\n    background-color: rgb(17, 24, 39);\n    color: rgb(248, 250, 252);\n    box-shadow: 0 14px 32px -8px rgba(0, 0, 0, 0.55);\n  }\n  :host-context(.dark) select.records-select option:hover {\n    background-color: rgb(31, 41, 55);\n  }\n  :host-context(.dark) select.records-select option:checked {\n    background-color: rgb(39, 39, 42);\n    color: rgb(250, 250, 250);\n  }\n  :host-context(.dark) select.records-select::picker-icon {\n    color: rgb(148, 163, 184);\n  }\n}\ndialog.records-dialog {\n  padding: 0;\n  border: 0;\n  background: transparent;\n  max-width: min(92vw, 480px);\n  width: 100%;\n  margin: auto;\n  overflow: visible;\n}\ndialog.records-dialog:modal {\n  overscroll-behavior: contain;\n}\ndialog.records-dialog::backdrop {\n  background-color: rgba(15, 23, 42, 0.55);\n  backdrop-filter: blur(4px);\n  overflow: hidden;\n  overscroll-behavior: contain;\n}\n.records-popover {\n  padding: 0;\n  border: 0;\n  background: transparent;\n  overflow: visible;\n}\n@supports (position-area: block-end) {\n  .records-popover {\n    inset: auto;\n    margin: 0;\n    margin-block-start: 0.5rem;\n    position-area: block-end span-inline-start;\n    position-try-fallbacks:\n      flip-block,\n      flip-inline,\n      flip-block flip-inline;\n  }\n}\n.records-tablist {\n  display: flex;\n  flex-wrap: nowrap;\n  align-items: center;\n  gap: 0.25rem;\n  overflow-x: auto;\n  overscroll-behavior-x: contain;\n  scroll-padding-inline: 1rem;\n  scrollbar-width: none;\n  -webkit-overflow-scrolling: touch;\n}\n.records-tablist::-webkit-scrollbar {\n  display: none;\n}\n.records-tab {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex: 0 0 auto;\n  padding: 0.75rem 0.875rem;\n  font-size: 0.8125rem;\n  font-weight: 500;\n  line-height: 1.25;\n  white-space: nowrap;\n  color: rgb(100, 116, 139);\n  transition: color 150ms ease;\n  cursor: pointer;\n}\n.records-tab::after {\n  content: "";\n  position: absolute;\n  inset-inline: 0.5rem;\n  inset-block-end: 0;\n  block-size: 2px;\n  border-radius: 9999px;\n  background-color: transparent;\n  transition: background-color 150ms ease;\n}\n.records-tab:hover {\n  color: rgb(15, 23, 42);\n}\n.records-tab:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: -2px;\n  border-radius: 0.375rem;\n}\n.records-tab[aria-selected=true] {\n  color: rgb(24, 24, 27);\n  font-weight: 600;\n}\n.records-tab[aria-selected=true]::after {\n  background-color: #18181b;\n  border-block-end: 2px solid currentColor;\n}\n:host-context(.dark) .records-tab {\n  color: rgb(161, 161, 170);\n}\n:host-context(.dark) .records-tab:hover {\n  color: rgb(250, 250, 250);\n}\n:host-context(.dark) .records-tab[aria-selected=true] {\n  color: rgb(255, 255, 255);\n}\n:host-context(.dark) .records-tab[aria-selected=true]::after {\n  background-color: #fafafa;\n}\n.records-table-wrap {\n  container-type: inline-size;\n  overflow-x: auto;\n  overscroll-behavior-x: contain;\n  max-height: 70vh;\n  overflow-y: auto;\n}\n.records-table-wrap:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: -2px;\n}\n.records-table {\n  width: 100%;\n  border-collapse: separate;\n  border-spacing: 0;\n  text-align: left;\n}\n.records-table thead th {\n  position: sticky;\n  inset-block-start: 0;\n  z-index: 2;\n  padding: 0.7rem 0.65rem;\n  font-size: 0.6875rem;\n  font-weight: 600;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n  white-space: nowrap;\n  border-bottom: 1px solid rgba(226, 232, 240, 0.9);\n  background-color: rgba(248, 250, 252, 0.96);\n  backdrop-filter: blur(8px);\n  color: rgb(100, 116, 139);\n}\n.records-table tbody td {\n  padding: 0.75rem 0.65rem;\n  vertical-align: middle;\n  border-bottom: 1px solid rgb(241, 245, 249);\n}\n.records-table tbody tr:last-child td {\n  border-bottom: none;\n}\n:host-context(.dark) .records-table thead th {\n  border-bottom-color: rgb(31, 41, 55);\n  background-color: rgba(17, 24, 39, 0.96);\n  color: rgb(156, 163, 175);\n}\n:host-context(.dark) .records-table tbody td {\n  border-bottom-color: rgba(31, 41, 55, 0.75);\n}\n.sort-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.25rem;\n  font: inherit;\n  letter-spacing: inherit;\n  text-transform: inherit;\n  color: inherit;\n  background: transparent;\n  border: 0;\n  padding: 0.125rem 0.25rem;\n  margin-inline-start: -0.25rem;\n  border-radius: 0.375rem;\n  cursor: pointer;\n  transition: color 150ms ease, background-color 150ms ease;\n}\n.sort-btn:hover {\n  color: rgb(15, 23, 42);\n  background-color: rgba(226, 232, 240, 0.55);\n}\n.sort-btn:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: 2px;\n}\n:host-context(.dark) .sort-btn:hover {\n  color: rgb(248, 250, 252);\n  background-color: rgba(55, 65, 81, 0.6);\n}\n.records-row {\n  transition: background-color 140ms ease;\n  cursor: pointer;\n}\n.records-row.is-selected {\n  box-shadow: inset 2px 0 0 0 #18181b;\n}\n:host-context(.dark) .records-row.is-selected {\n  box-shadow: inset 2px 0 0 0 #fafafa;\n}\n@container (width < 680px) {\n  .records-table-wrap {\n    max-height: none;\n  }\n  .records-table thead {\n    position: absolute;\n    width: 1px;\n    height: 1px;\n    padding: 0;\n    margin: -1px;\n    overflow: hidden;\n    clip: rect(0, 0, 0, 0);\n    white-space: nowrap;\n    border: 0;\n  }\n  .records-table tbody {\n    display: flex;\n    flex-direction: column;\n    gap: 0.75rem;\n    padding: 0.75rem;\n  }\n  .records-table tbody tr {\n    display: block;\n    border-radius: 1rem;\n    border: 1px solid rgb(226, 232, 240);\n    padding: 0.875rem 1rem;\n    background-color: #ffffff;\n  }\n  .records-table tbody td {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.75rem;\n    padding: 0.4rem 0;\n    border-bottom: 1px dashed rgb(241, 245, 249);\n    text-align: right;\n  }\n  .records-table tbody td.records-select-cell {\n    display: none;\n  }\n  .records-table tbody td.records-enrollee-cell {\n    padding-top: 0;\n    padding-bottom: 0.65rem;\n    text-align: left;\n    justify-content: flex-start;\n  }\n  .records-table tbody td.records-enrollee-cell::before {\n    display: none;\n  }\n  .records-table tbody td:last-child {\n    border-bottom: none;\n    padding-bottom: 0;\n  }\n  .records-table tbody td::before {\n    content: attr(data-label);\n    font-size: 0.6875rem;\n    font-weight: 600;\n    letter-spacing: 0.04em;\n    text-transform: uppercase;\n    color: rgb(100, 116, 139);\n    text-align: left;\n    flex-shrink: 0;\n  }\n  :host-context(.dark) .records-table tbody tr {\n    border-color: rgb(31, 41, 55);\n    background-color: rgba(17, 24, 39, 0.85);\n  }\n  :host-context(.dark) .records-table tbody td {\n    border-bottom-color: rgba(31, 41, 55, 0.8);\n  }\n  :host-context(.dark) .records-table tbody td::before {\n    color: rgb(156, 163, 175);\n  }\n}\n.radial-ring-progress {\n  transition: stroke-dashoffset 450ms cubic-bezier(0.22, 1, 0.36, 1);\n}\n.records-skeleton {\n  background:\n    linear-gradient(\n      90deg,\n      rgb(241, 245, 249) 25%,\n      rgba(226, 232, 240, 0.75) 50%,\n      rgb(241, 245, 249) 75%);\n  background-size: 200% 100%;\n  animation: records-shimmer 1.4s ease-in-out infinite;\n}\n:host-context(.dark) .records-skeleton {\n  background:\n    linear-gradient(\n      90deg,\n      rgb(31, 41, 55) 25%,\n      rgba(55, 65, 81, 0.75) 50%,\n      rgb(31, 41, 55) 75%);\n  background-size: 200% 100%;\n}\n@keyframes records-shimmer {\n  0% {\n    background-position: 200% 0;\n  }\n  100% {\n    background-position: -200% 0;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .records-skeleton {\n    animation: none;\n  }\n  .radial-ring-progress {\n    transition: none;\n  }\n}\n/*# sourceMappingURL=project-records.component.css.map */\n'] }]
  }], null, { _reviewDialogRef: [{
    type: ViewChild,
    args: ["reviewDialog"]
  }], _searchFieldRef: [{
    type: ViewChild,
    args: ["searchField"]
  }], onWindowKeydown: [{
    type: HostListener,
    args: ["window:keydown", ["$event"]]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProjectRecordsComponent, { className: "ProjectRecordsComponent", filePath: "src/app/modules/smart-enroll/projects/project-records/project-records.component.ts", lineNumber: 148 });
})();
export {
  ProjectRecordsComponent
};
//# sourceMappingURL=chunk-EOBKT7DX.js.map
