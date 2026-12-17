import {
  triggerBlobDownload
} from "./chunk-7IM4JNUZ.js";
import {
  formatRelativeTimestamp
} from "./chunk-XD3MVMUK.js";
import {
  getRetentionBadge,
  isEphemeral,
  isNoStorage,
  isPurged,
  resolveEnrollmentRecordLink
} from "./chunk-EDRQ4HAC.js";
import {
  normalizeLivenessPercent,
  resolveDocumentLivenessObject
} from "./chunk-SUJVP6DZ.js";
import {
  SmartScanService
} from "./chunk-IO5LOIWW.js";
import "./chunk-X2HAE4SE.js";
import {
  VerifikDocsLinkComponent
} from "./chunk-4UDVPEZS.js";
import {
  AuthRequiredGateService
} from "./chunk-SJGNYDR4.js";
import {
  MatDateRangeInput,
  MatDateRangePicker,
  MatDatepickerModule,
  MatDatepickerToggle,
  MatEndDate,
  MatStartDate
} from "./chunk-JWHMAKGK.js";
import "./chunk-DCUT7NRX.js";
import {
  DateTime
} from "./chunk-MTXLDCTH.js";
import "./chunk-SQKV3DX4.js";
import "./chunk-QDNISMRT.js";
import "./chunk-PMNUIYE2.js";
import {
  MatTooltip,
  MatTooltipModule
} from "./chunk-PZPRJNYO.js";
import "./chunk-KYSZ2X3I.js";
import "./chunk-CZGV5BIJ.js";
import {
  MatInputModule
} from "./chunk-BMRKNOZU.js";
import "./chunk-EWT2CZE3.js";
import "./chunk-H7FI7BE5.js";
import "./chunk-X3UUREAC.js";
import "./chunk-NOINB7C5.js";
import {
  MatFormField,
  MatFormFieldModule,
  MatLabel,
  MatSuffix
} from "./chunk-CF4IDGAL.js";
import {
  DefaultValueAccessor,
  FormControl,
  FormControlDirective,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-HJZ4SAGZ.js";
import "./chunk-3ID7RUMT.js";
import "./chunk-LQZIFUC2.js";
import "./chunk-ZHPFQEO4.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-UNY3GGBI.js";
import "./chunk-HBAA5N5A.js";
import {
  TranslocoModule,
  TranslocoPipe,
  TranslocoService,
  takeUntilDestroyed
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
import {
  MatButtonModule
} from "./chunk-DECLK5W6.js";
import "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
import {
  CommonModule,
  Component,
  DestroyRef,
  HostListener,
  NgClass,
  ViewChild,
  computed,
  inject,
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
  ɵɵtextInterpolate3,
  ɵɵviewQuery
} from "./chunk-H6CGBOPK.js";
import "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/smart-scan/scan-list/scan-list.util.ts
var ISO_COUNTRY_NAMES = {
  AR: "Argentina",
  BO: "Bolivia",
  BR: "Brazil",
  CA: "Canada",
  CL: "Chile",
  CO: "Colombia",
  CR: "Costa Rica",
  DO: "Dominican Republic",
  EC: "Ecuador",
  ES: "Spain",
  FR: "France",
  GB: "United Kingdom",
  UK: "United Kingdom",
  GT: "Guatemala",
  HN: "Honduras",
  IT: "Italy",
  KR: "South Korea",
  MX: "Mexico",
  NI: "Nicaragua",
  PA: "Panama",
  PE: "Peru",
  PT: "Portugal",
  PY: "Paraguay",
  SV: "El Salvador",
  US: "United States",
  USA: "United States",
  UY: "Uruguay",
  VE: "Venezuela",
  DE: "Germany",
  GLOBAL: "Global"
};
var MONO_PILL_CLASS = "border border-zinc-200/90 bg-white text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200";
var FAILED_PILL_CLASS = "border border-rose-200/90 bg-rose-50/70 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200";
var DANGER_SIGNAL_CLASS = "border border-rose-200/80 bg-rose-50/40 text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300";
var REVIEW_SIGNAL_CLASS = "border border-zinc-200/90 bg-zinc-50 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-300";
function normalizeCountryLabel(country) {
  if (!country)
    return "";
  const trimmed = country.trim();
  if (!trimmed)
    return "";
  const upper = trimmed.toUpperCase();
  if (ISO_COUNTRY_NAMES[upper]) {
    return ISO_COUNTRY_NAMES[upper];
  }
  const spaced = trimmed.replace(/_/g, " ");
  return spaced.replace(/\b\w/g, (ch) => ch.toUpperCase());
}
function buildCountryFilterOptions(rawCountries) {
  const grouped = /* @__PURE__ */ new Map();
  for (const raw of rawCountries) {
    if (!raw || !raw.trim())
      continue;
    const label = normalizeCountryLabel(raw);
    if (!label)
      continue;
    if (!grouped.has(label)) {
      grouped.set(label, /* @__PURE__ */ new Set());
    }
    grouped.get(label).add(raw);
  }
  return [...grouped.entries()].map(([label, rawSet]) => ({
    label,
    rawValues: [...rawSet]
  })).sort((a, b) => a.label.localeCompare(b.label));
}
function statusesForTab(tab) {
  switch (tab) {
    case "ACTIVE":
      return ["ACTIVE", "ACTIVE_BUT_UNVERIFIED"];
    case "ASSESSING":
      return ["ASSESSING"];
    case "NEEDS_MANUAL_VERIFICATION":
      return ["NEEDS_MANUAL_VERIFICATION"];
    case "FAILED":
      return ["FAILED", "NOT_FOUND"];
    case "EXPIRED":
      return ["EXPIRED"];
    case "all":
    default:
      return [];
  }
}
function resolveScanStatusTone(status) {
  const upper = (status ?? "").toUpperCase();
  switch (upper) {
    case "ACTIVE":
    case "ACTIVE_BUT_UNVERIFIED":
      return {
        pillClass: MONO_PILL_CLASS,
        dotClass: "bg-emerald-500",
        labelKey: "smartScan.statusActive"
      };
    case "NEEDS_MANUAL_VERIFICATION":
      return {
        pillClass: MONO_PILL_CLASS,
        dotClass: "bg-zinc-500",
        labelKey: "smartScan.list.statusNeedsReview"
      };
    case "EXPIRED":
      return {
        pillClass: MONO_PILL_CLASS,
        dotClass: "bg-zinc-400",
        labelKey: "smartScan.list.statusExpired"
      };
    case "FAILED":
    case "NOT_FOUND":
      return {
        pillClass: FAILED_PILL_CLASS,
        dotClass: "bg-rose-500",
        labelKey: "smartScan.statusFailed"
      };
    case "ASSESSING":
    default:
      return {
        pillClass: MONO_PILL_CLASS,
        dotClass: "bg-zinc-400",
        labelKey: "smartScan.statusAssessing"
      };
  }
}
function resolveScanName(scan) {
  const ocr = scan?.OCRExtraction;
  if (!ocr)
    return "";
  const legal = String(ocr["legalName"] ?? ocr["companyName"] ?? ocr["razonSocial"] ?? "").trim();
  if (legal)
    return legal;
  const first = String(ocr["firstName"] ?? "").trim();
  const last = String(ocr["lastName"] ?? "").trim();
  if (first || last)
    return `${first} ${last}`.trim();
  return String(ocr["fullName"] ?? "").trim();
}
function resolveScanHeadline(scan) {
  const name = resolveScanName(scan);
  const docNum = scan.documentNumber?.trim() || null;
  const shortId = scan._id ? `#${scan._id.slice(-6).toUpperCase()}` : "\u2014";
  if (name) {
    const isMasked = /^\*+[\s*]*$/.test(name);
    return {
      primary: name,
      secondary: docNum,
      isMasked
    };
  }
  if (docNum) {
    return {
      primary: docNum,
      secondary: scan.documentType || null,
      isMasked: false
    };
  }
  return {
    primary: scan.documentType ? `${scan.documentType} \xB7 ${shortId}` : shortId,
    secondary: null,
    isMasked: false
  };
}
function countExtractedOcrFields(ocr) {
  if (!ocr || typeof ocr !== "object")
    return 0;
  let count = 0;
  for (const [key, value] of Object.entries(ocr)) {
    if (key === "documentClassification" || key.startsWith("_"))
      continue;
    if (value === null || value === void 0)
      continue;
    if (typeof value === "string" && !value.trim())
      continue;
    if (typeof value === "object" && !Array.isArray(value) && Object.keys(value).length === 0)
      continue;
    count += 1;
  }
  return count;
}
function computeScanChecks(scan) {
  const statusUpper = (scan.status ?? "").toUpperCase();
  const ocrFieldCount = countExtractedOcrFields(scan.OCRExtraction);
  let ocrState = "pending";
  if (ocrFieldCount > 0 || scan.documentNumber) {
    ocrState = "passed";
  } else if (statusUpper === "FAILED" || statusUpper === "NOT_FOUND") {
    ocrState = "failed";
  }
  const livObj = resolveDocumentLivenessObject(scan.documentLiveness);
  const liveness = livObj ? {
    isLive: Boolean(livObj.isLive),
    score: normalizeLivenessPercent(livObj.aggregatedScore),
    recommendation: livObj.forensicAnalysis?.recommendation ?? null,
    summary: livObj.forensicAnalysis?.summary ?? null
  } : null;
  let livenessState = "pending";
  if (liveness) {
    livenessState = liveness.isLive ? "passed" : "failed";
  } else if (statusUpper === "ACTIVE" || statusUpper === "ACTIVE_BUT_UNVERIFIED") {
    livenessState = "skipped";
  }
  const smartCheck = scan.smartCheck ?? scan.scoreValidation ?? null;
  const rawCheckStatus = smartCheck?.status;
  let checkState = "pending";
  let smartCheckStatus = null;
  if (rawCheckStatus === "completed") {
    smartCheckStatus = "completed";
    checkState = "passed";
  } else if (rawCheckStatus === "failed") {
    smartCheckStatus = "failed";
    checkState = "failed";
  } else if (rawCheckStatus === "skipped") {
    smartCheckStatus = "skipped";
    checkState = "skipped";
  } else if (statusUpper === "ACTIVE") {
    checkState = "passed";
  } else if (statusUpper === "NEEDS_MANUAL_VERIFICATION") {
    checkState = "review";
  } else if (statusUpper === "FAILED" || statusUpper === "NOT_FOUND") {
    checkState = "failed";
  }
  const stages = [
    { key: "ocr", labelKey: "smartScan.list.stageOcr", state: ocrState },
    { key: "liveness", labelKey: "smartScan.list.stageLiveness", state: livenessState },
    { key: "check", labelKey: "smartScan.list.stageCheck", state: checkState }
  ];
  const passedUnits = stages.reduce((sum, s) => {
    if (s.state === "passed")
      return sum + 1;
    if (s.state === "skipped")
      return sum + 0.5;
    if (s.state === "review")
      return sum + 0.5;
    return sum;
  }, 0);
  const progressPercent = Math.min(100, Math.round(passedUnits / stages.length * 100));
  return {
    stages,
    progressPercent,
    ocrFieldCount,
    liveness,
    smartCheckStatus
  };
}
function extractScanSignals(scan, checks = computeScanChecks(scan)) {
  const signals = [];
  const statusUpper = (scan.status ?? "").toUpperCase();
  if (checks.liveness && !checks.liveness.isLive) {
    signals.push({
      code: "spoof_detected",
      labelKey: "smartScan.list.signalSpoof",
      severity: "danger",
      chipClass: DANGER_SIGNAL_CLASS,
      icon: "gpp_bad"
    });
  }
  if (statusUpper === "NEEDS_MANUAL_VERIFICATION") {
    signals.push({
      code: "manual_review",
      labelKey: "smartScan.list.signalManualReview",
      severity: "review",
      chipClass: REVIEW_SIGNAL_CLASS,
      icon: "policy"
    });
  }
  if (checks.smartCheckStatus === "failed") {
    signals.push({
      code: "registry_failed",
      labelKey: "smartScan.list.signalRegistryFailed",
      severity: "danger",
      chipClass: DANGER_SIGNAL_CLASS,
      icon: "fact_check"
    });
  } else if ((statusUpper === "FAILED" || statusUpper === "NOT_FOUND") && signals.length === 0) {
    signals.push({
      code: "scan_failed",
      labelKey: "smartScan.list.signalScanFailed",
      severity: "danger",
      chipClass: DANGER_SIGNAL_CLASS,
      icon: "error_outline"
    });
  }
  return signals;
}
function summarizeScanMetrics(summary, fallbackScans = [], fallbackTotal = 0) {
  if (summary) {
    const bs = summary.byStatus || {};
    const active2 = (bs["ACTIVE"] ?? 0) + (bs["ACTIVE_BUT_UNVERIFIED"] ?? 0);
    const assessing2 = bs["ASSESSING"] ?? 0;
    const needsReview2 = bs["NEEDS_MANUAL_VERIFICATION"] ?? 0;
    const failed2 = (bs["FAILED"] ?? 0) + (bs["NOT_FOUND"] ?? 0);
    const expired2 = bs["EXPIRED"] ?? 0;
    const total2 = summary.total ?? 0;
    const activeRatePercent2 = total2 > 0 ? Math.round(active2 / total2 * 100) : 0;
    return {
      total: total2,
      active: active2,
      assessing: assessing2,
      needsReview: needsReview2,
      failed: failed2,
      expired: expired2,
      inReviewOrAssessing: assessing2 + needsReview2,
      activeRatePercent: activeRatePercent2,
      livenessChecked: summary.liveness?.checked ?? 0,
      livenessLive: summary.liveness?.live ?? 0,
      livenessSpoof: summary.liveness?.spoof ?? 0,
      tabCounts: {
        all: total2,
        ACTIVE: active2,
        ASSESSING: assessing2,
        NEEDS_MANUAL_VERIFICATION: needsReview2,
        FAILED: failed2,
        EXPIRED: expired2
      }
    };
  }
  const counts = {};
  let livenessChecked = 0;
  let livenessLive = 0;
  let livenessSpoof = 0;
  for (const scan of fallbackScans) {
    const st = (scan.status ?? "").toUpperCase();
    counts[st] = (counts[st] ?? 0) + 1;
    const liv = resolveDocumentLivenessObject(scan.documentLiveness);
    if (liv) {
      livenessChecked += 1;
      if (liv.isLive)
        livenessLive += 1;
      else
        livenessSpoof += 1;
    }
  }
  const active = (counts["ACTIVE"] ?? 0) + (counts["ACTIVE_BUT_UNVERIFIED"] ?? 0);
  const assessing = counts["ASSESSING"] ?? 0;
  const needsReview = counts["NEEDS_MANUAL_VERIFICATION"] ?? 0;
  const failed = (counts["FAILED"] ?? 0) + (counts["NOT_FOUND"] ?? 0);
  const expired = counts["EXPIRED"] ?? 0;
  const total = fallbackTotal || fallbackScans.length;
  const denom = fallbackScans.length || total;
  const activeRatePercent = denom > 0 ? Math.round(active / denom * 100) : 0;
  return {
    total,
    active,
    assessing,
    needsReview,
    failed,
    expired,
    inReviewOrAssessing: assessing + needsReview,
    activeRatePercent,
    livenessChecked,
    livenessLive,
    livenessSpoof,
    tabCounts: {
      all: total,
      ACTIVE: active,
      ASSESSING: assessing,
      NEEDS_MANUAL_VERIFICATION: needsReview,
      FAILED: failed,
      EXPIRED: expired
    }
  };
}

// src/app/modules/smart-enroll/smart-scan/scan-list/scan-list-export.util.ts
var FORMULA_PREFIX_RE = /^[=+\-@\t\r]/;
function sanitizeCsvCell(value) {
  if (value === null || value === void 0)
    return "";
  let str = String(value);
  if (FORMULA_PREFIX_RE.test(str)) {
    str = `'${str}`;
  }
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}
function buildScansCsv(scans) {
  const headers = [
    "Scan ID",
    "Document Type",
    "Document Number",
    "Name",
    "Country",
    "Status",
    "Method",
    "Document Liveness",
    "Liveness Score (%)",
    "Retention",
    "Created At"
  ];
  const lines = [headers.map(sanitizeCsvCell).join(",")];
  for (const scan of scans) {
    const liv = resolveDocumentLivenessObject(scan.documentLiveness);
    const livenessVerdict = liv ? liv.isLive ? "LIVE" : "SPOOF" : "NOT_RUN";
    const livenessScore = liv ? String(normalizeLivenessPercent(liv.aggregatedScore)) : "";
    let retentionLabel = "STANDARD";
    if (isPurged(scan.retention))
      retentionLabel = "PURGED";
    else if (isNoStorage(scan.retention))
      retentionLabel = "NO_STORAGE";
    else if (isEphemeral(scan.retention))
      retentionLabel = "EPHEMERAL";
    const row = [
      scan._id ?? "",
      scan.documentType ?? "",
      scan.documentNumber ?? "",
      resolveScanName(scan),
      normalizeCountryLabel(scan.country),
      scan.status ?? "",
      scan.validationMethod ?? "",
      livenessVerdict,
      livenessScore,
      retentionLabel,
      scan.createdAt ?? ""
    ];
    lines.push(row.map(sanitizeCsvCell).join(","));
  }
  return `\uFEFF${lines.join("\r\n")}`;
}
function buildScansCsvFilename(isBusinessMode) {
  const dateStamp = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const prefix = isBusinessMode ? "smart-business-scans" : "smart-scan-history";
  return `${prefix}-${dateStamp}.csv`;
}

// src/app/modules/smart-enroll/smart-scan/scan-list/scan-list.component.ts
var _c0 = ["searchField"];
var _c1 = ["deleteDialog"];
var _c2 = (a0, a1) => ({ checked: a0, spoof: a1 });
var _c3 = (a0, a1, a2) => ({ start: a0, end: a1, total: a2 });
var _c4 = (a0, a1) => [a0, a1];
var _c5 = (a0, a1) => ["/smart-enroll/projects", a0, "records", a1];
var _forTrack0 = ($index, $item) => $item.label;
var _forTrack1 = ($index, $item) => $item.scan._id;
var _forTrack2 = ($index, $item) => $item.key;
var _forTrack3 = ($index, $item) => $item.code;
function ScanListComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 89);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "mat-icon", 8);
    \u0275\u0275elementStart(4, "span", 9);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, "nav.smart_business"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("svgIcon", "heroicons_solid:chevron-right");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 5, "nav.smart_business_scan"));
  }
}
function ScanListComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 9);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "nav.smart_scan"));
  }
}
function ScanListComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.metrics().total, " ");
  }
}
function ScanListComponent_For_55_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "button", 90);
    \u0275\u0275listener("click", function ScanListComponent_For_55_Template_button_click_1_listener() {
      const tab_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onStatusChange(tab_r4));
    });
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 91);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tab_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    const count_r5 = ctx_r1.tabCount(tab_r4);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-selected", ctx_r1.statusFilter() === tab_r4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 4, ctx_r1.tabLabelKey(tab_r4)));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.statusFilter() === tab_r4 ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", count_r5, " ");
  }
}
function ScanListComponent_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "mat-icon", 22);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const toast_r6 = ctx;
    \u0275\u0275property("ngClass", toast_r6.tone === "error" ? "border-rose-200/90 bg-gradient-to-r from-rose-50 via-white to-indigo-50/70 text-rose-900 dark:border-rose-900/70 dark:from-rose-950/90 dark:via-zinc-900 dark:to-indigo-950/80 dark:text-rose-100" : toast_r6.tone === "success" ? "border-emerald-200/90 bg-gradient-to-r from-emerald-50 via-teal-50/80 to-white text-emerald-950 dark:border-emerald-800/70 dark:from-emerald-950/90 dark:via-zinc-900 dark:to-teal-950/80 dark:text-emerald-100" : "border-indigo-200/90 bg-gradient-to-r from-indigo-50 via-blue-50/80 to-white text-indigo-950 dark:border-indigo-800/70 dark:from-indigo-950/90 dark:via-zinc-900 dark:to-blue-950/80 dark:text-indigo-100");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", toast_r6.tone === "error" ? "error_outline" : toast_r6.tone === "success" ? "check_circle" : "info", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(toast_r6.text);
  }
}
function ScanListComponent_Conditional_104_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 92);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275listener("click", function ScanListComponent_Conditional_104_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearSearch());
    });
    \u0275\u0275elementStart(2, "mat-icon", 93);
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "smartScan.list.clearFilters"));
  }
}
function ScanListComponent_Conditional_105_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "kbd", 51);
    \u0275\u0275text(1, " / ");
    \u0275\u0275elementEnd();
  }
}
function ScanListComponent_For_113_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 55);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const docType_r8 = ctx.$implicit;
    \u0275\u0275property("value", docType_r8);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(docType_r8);
  }
}
function ScanListComponent_For_123_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 55);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r9 = ctx.$implicit;
    \u0275\u0275property("value", opt_r9.label);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(opt_r9.label);
  }
}
function ScanListComponent_For_143_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 94);
    \u0275\u0275listener("click", function ScanListComponent_For_143_Template_button_click_0_listener() {
      const preset_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onDatePresetChange(preset_r11));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const preset_r11 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.datePreset() === preset_r11 ? "bg-zinc-900 text-white shadow-xs dark:bg-white dark:text-zinc-900" : "bg-zinc-100/90 text-zinc-600 hover:bg-zinc-200/80 hover:text-zinc-900 dark:bg-zinc-800/90 dark:text-zinc-300 dark:hover:bg-zinc-700 dark:hover:text-white");
    \u0275\u0275attribute("aria-pressed", ctx_r1.datePreset() === preset_r11);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, "smartEnrollProjects.datePreset." + preset_r11), " ");
  }
}
function ScanListComponent_Conditional_144_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-form-field", 63)(1, "mat-label");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-date-range-input", 95)(5, "input", 96);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275listener("dateChange", function ScanListComponent_Conditional_144_Template_input_dateChange_5_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCustomRangeChange());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "input", 97);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275listener("dateChange", function ScanListComponent_Conditional_144_Template_input_dateChange_7_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCustomRangeChange());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275element(9, "mat-datepicker-toggle", 98)(10, "mat-date-range-picker", null, 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const scanPicker_r13 = \u0275\u0275reference(11);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 7, "smartEnrollProjects.dateRange"));
    \u0275\u0275advance(2);
    \u0275\u0275property("rangePicker", scanPicker_r13);
    \u0275\u0275advance();
    \u0275\u0275property("formControl", ctx_r1.rangeStart)("placeholder", \u0275\u0275pipeBind1(6, 9, "smartEnrollProjects.dateStart"));
    \u0275\u0275advance(2);
    \u0275\u0275property("formControl", ctx_r1.rangeEnd)("placeholder", \u0275\u0275pipeBind1(8, 11, "smartEnrollProjects.dateEnd"));
    \u0275\u0275advance(2);
    \u0275\u0275property("for", scanPicker_r13);
  }
}
function ScanListComponent_Conditional_158_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 99);
    \u0275\u0275listener("click", function ScanListComponent_Conditional_158_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearFilters());
    });
    \u0275\u0275elementStart(1, "mat-icon", 93);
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
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(5, 2, "smartScan.list.clearFilters"), " (", ctx_r1.activeFilterCount(), ")");
  }
}
function ScanListComponent_Conditional_159_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 67)(1, "div", 100)(2, "mat-icon", 101);
    \u0275\u0275text(3, "error_outline");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 102);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.error());
  }
}
function ScanListComponent_Conditional_160_Conditional_0_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 106);
    \u0275\u0275element(1, "div", 107);
    \u0275\u0275elementStart(2, "div", 108);
    \u0275\u0275element(3, "div", 109)(4, "div", 110);
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "div", 111)(6, "div", 112)(7, "div", 113);
    \u0275\u0275elementEnd();
  }
}
function ScanListComponent_Conditional_160_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 103)(1, "div", 105);
    \u0275\u0275repeaterCreate(2, ScanListComponent_Conditional_160_Conditional_0_For_3_Template, 8, 0, "div", 106, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.skeletonRows);
  }
}
function ScanListComponent_Conditional_160_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 114)(1, "div", 71);
    \u0275\u0275element(2, "div", 115)(3, "div", 116);
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "div", 117)(5, "div", 118)(6, "div", 119);
    \u0275\u0275elementStart(7, "div", 120);
    \u0275\u0275element(8, "div", 121)(9, "div", 122);
    \u0275\u0275elementEnd()();
  }
}
function ScanListComponent_Conditional_160_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 104);
    \u0275\u0275repeaterCreate(1, ScanListComponent_Conditional_160_Conditional_1_For_2_Template, 10, 0, "div", 114, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.skeletonRows);
  }
}
function ScanListComponent_Conditional_160_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ScanListComponent_Conditional_160_Conditional_0_Template, 4, 0, "div", 103)(1, ScanListComponent_Conditional_160_Conditional_1_Template, 3, 0, "div", 104);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.viewMode() === "table" ? 0 : 1);
  }
}
function ScanListComponent_Conditional_161_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 126);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartScan.noScansDesc"), " ");
  }
}
function ScanListComponent_Conditional_161_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 129);
    \u0275\u0275listener("click", function ScanListComponent_Conditional_161_Conditional_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.clearFilters());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartScan.list.clearFilters"), " ");
  }
}
function ScanListComponent_Conditional_161_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 129);
    \u0275\u0275listener("click", function ScanListComponent_Conditional_161_Conditional_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goToNewScan());
    });
    \u0275\u0275elementStart(1, "mat-icon", 130);
    \u0275\u0275text(2, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "smartScan.newScan"));
  }
}
function ScanListComponent_Conditional_161_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68)(1, "div", 123);
    \u0275\u0275element(2, "mat-icon", 124);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 125);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, ScanListComponent_Conditional_161_Conditional_6_Template, 3, 3, "p", 126);
    \u0275\u0275elementStart(7, "div", 127);
    \u0275\u0275template(8, ScanListComponent_Conditional_161_Conditional_8_Template, 3, 3, "button", 128)(9, ScanListComponent_Conditional_161_Conditional_9_Template, 6, 3, "button", 128);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("svgIcon", ctx_r1.activeFilterCount() > 0 ? "heroicons_outline:magnifying-glass" : "heroicons_outline:document-magnifying-glass");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 4, ctx_r1.activeFilterCount() > 0 ? "smartScan.noResults" : "smartScan.noScans"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.activeFilterCount() === 0 ? 6 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.activeFilterCount() > 0 ? 8 : 9);
  }
}
function ScanListComponent_Conditional_162_Conditional_0_For_44_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 187);
    \u0275\u0275listener("error", function ScanListComponent_Conditional_162_Conditional_0_For_44_Conditional_8_Template_img_error_0_listener() {
      \u0275\u0275restoreView(_r21);
      const item_r20 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onImageError(item_r20.scan._id));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r20 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", item_r20.scan.url, \u0275\u0275sanitizeUrl)("alt", item_r20.scan.documentType);
  }
}
function ScanListComponent_Conditional_162_Conditional_0_For_44_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 160);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275element(2, "mat-icon", 188);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r20 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(1, 2, item_r20.purged ? "smartScan.retentionPurgedTooltip" : "smartScan.retentionNoStorageTooltip"));
    \u0275\u0275advance(2);
    \u0275\u0275property("svgIcon", item_r20.purged ? "heroicons_outline:shield-check" : "heroicons_outline:shield-exclamation");
  }
}
function ScanListComponent_Conditional_162_Conditional_0_For_44_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 161);
    \u0275\u0275element(1, "mat-icon", 188);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("svgIcon", "heroicons_outline:document");
  }
}
function ScanListComponent_Conditional_162_Conditional_0_For_44_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 166);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r20 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r20.headline.secondary, " ");
  }
}
function ScanListComponent_Conditional_162_Conditional_0_For_44_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 167);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r20 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xB7 ", item_r20.countryLabel, " ");
  }
}
function ScanListComponent_Conditional_162_Conditional_0_For_44_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 172);
    \u0275\u0275element(1, "span", 171);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const liv_r22 = ctx;
    \u0275\u0275property("ngClass", liv_r22.isLive ? "border-zinc-200/90 bg-zinc-50 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200" : "border-rose-200/90 bg-rose-50/70 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", liv_r22.isLive ? "bg-emerald-500" : "bg-rose-500");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", liv_r22.isLive ? \u0275\u0275pipeBind1(3, 3, "smartScan.liveness.shortLive") + " " + liv_r22.score + "%" : \u0275\u0275pipeBind1(4, 5, "smartScan.liveness.shortSpoof"), " ");
  }
}
function ScanListComponent_Conditional_162_Conditional_0_For_44_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 173);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ret_r23 = ctx;
    \u0275\u0275property("ngClass", ret_r23.class)("matTooltip", \u0275\u0275pipeBind1(1, 3, ret_r23.tooltip));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 5, ret_r23.label), " ");
  }
}
function ScanListComponent_Conditional_162_Conditional_0_For_44_Conditional_30_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 189)(1, "mat-icon", 190);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const sig_r24 = ctx.$implicit;
    \u0275\u0275property("ngClass", sig_r24.chipClass);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(sig_r24.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 3, sig_r24.labelKey));
  }
}
function ScanListComponent_Conditional_162_Conditional_0_For_44_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 169);
    \u0275\u0275repeaterCreate(1, ScanListComponent_Conditional_162_Conditional_0_For_44_Conditional_30_For_2_Template, 6, 5, "span", 189, _forTrack3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r20 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(item_r20.signals.slice(0, 2));
  }
}
function ScanListComponent_Conditional_162_Conditional_0_For_44_For_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 177);
  }
  if (rf & 2) {
    const stage_r25 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngClass", ctx_r1.stageSegmentClass(stage_r25.state));
  }
}
function ScanListComponent_Conditional_162_Conditional_0_For_44_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx.score, "%");
  }
}
function ScanListComponent_Conditional_162_Conditional_0_For_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "tr", 153);
    \u0275\u0275listener("click", function ScanListComponent_Conditional_162_Conditional_0_For_44_Template_tr_click_1_listener($event) {
      const item_r20 = \u0275\u0275restoreView(_r19).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onRowClick(item_r20, $event));
    })("dblclick", function ScanListComponent_Conditional_162_Conditional_0_For_44_Template_tr_dblclick_1_listener() {
      const item_r20 = \u0275\u0275restoreView(_r19).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onRowDoubleClick(item_r20));
    });
    \u0275\u0275elementStart(2, "td", 154)(3, "input", 155);
    \u0275\u0275listener("click", function ScanListComponent_Conditional_162_Conditional_0_For_44_Template_input_click_3_listener($event) {
      \u0275\u0275restoreView(_r19);
      return \u0275\u0275resetView($event.stopPropagation());
    })("change", function ScanListComponent_Conditional_162_Conditional_0_For_44_Template_input_change_3_listener($event) {
      const item_r20 = \u0275\u0275restoreView(_r19).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleRowSelection(item_r20.scan._id, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "td", 156);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementStart(6, "div", 157)(7, "div", 158);
    \u0275\u0275template(8, ScanListComponent_Conditional_162_Conditional_0_For_44_Conditional_8_Template, 1, 2, "img", 159)(9, ScanListComponent_Conditional_162_Conditional_0_For_44_Conditional_9_Template, 3, 4, "div", 160)(10, ScanListComponent_Conditional_162_Conditional_0_For_44_Conditional_10_Template, 2, 1, "div", 161);
    \u0275\u0275element(11, "span", 162);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 11)(13, "a", 163);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 164)(16, "span", 165);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275template(18, ScanListComponent_Conditional_162_Conditional_0_For_44_Conditional_18_Template, 2, 1, "span", 166)(19, ScanListComponent_Conditional_162_Conditional_0_For_44_Conditional_19_Template, 2, 1, "span", 167);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(20, "td");
    \u0275\u0275pipe(21, "transloco");
    \u0275\u0275elementStart(22, "div", 168)(23, "div", 169)(24, "span", 170);
    \u0275\u0275element(25, "span", 171);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(28, ScanListComponent_Conditional_162_Conditional_0_For_44_Conditional_28_Template, 5, 7, "span", 172)(29, ScanListComponent_Conditional_162_Conditional_0_For_44_Conditional_29_Template, 4, 7, "span", 173);
    \u0275\u0275elementEnd();
    \u0275\u0275template(30, ScanListComponent_Conditional_162_Conditional_0_For_44_Conditional_30_Template, 3, 0, "div", 169);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "td");
    \u0275\u0275pipe(32, "transloco");
    \u0275\u0275elementStart(33, "div", 174)(34, "div", 175)(35, "div", 176);
    \u0275\u0275repeaterCreate(36, ScanListComponent_Conditional_162_Conditional_0_For_44_For_37_Template, 1, 1, "span", 177, _forTrack2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "span", 178);
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "div", 179)(41, "span");
    \u0275\u0275text(42);
    \u0275\u0275pipe(43, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(44, ScanListComponent_Conditional_162_Conditional_0_For_44_Conditional_44_Template, 4, 1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(45, "td", 180);
    \u0275\u0275pipe(46, "transloco");
    \u0275\u0275elementStart(47, "div", 168)(48, "span", 181);
    \u0275\u0275text(49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "span", 182);
    \u0275\u0275text(51);
    \u0275\u0275pipe(52, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(53, "td", 183);
    \u0275\u0275pipe(54, "transloco");
    \u0275\u0275elementStart(55, "time", 184);
    \u0275\u0275text(56);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(57, "td", 185)(58, "a", 186);
    \u0275\u0275pipe(59, "transloco");
    \u0275\u0275elementStart(60, "mat-icon", 22);
    \u0275\u0275text(61, "arrow_forward");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_14_0;
    let tmp_32_0;
    let tmp_33_0;
    let tmp_40_0;
    const item_r20 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    const isSelected_r26 = ((tmp_14_0 = ctx_r1.selectedEnriched()) == null ? null : tmp_14_0.scan._id) === item_r20.scan._id;
    \u0275\u0275advance();
    \u0275\u0275classProp("is-selected", isSelected_r26);
    \u0275\u0275property("ngClass", isSelected_r26 ? "bg-zinc-50/90 dark:bg-zinc-800/50" : "hover:bg-zinc-50/70 dark:hover:bg-zinc-800/35");
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r1.isRowChecked(item_r20.scan._id));
    \u0275\u0275attribute("aria-label", item_r20.headline.primary);
    \u0275\u0275advance();
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(5, 37, "smartScan.list.colDocument"));
    \u0275\u0275advance(4);
    \u0275\u0275conditional(item_r20.scan.url && !ctx_r1.hasImageFailed(item_r20.scan._id) ? 8 : item_r20.purged || item_r20.noStorage ? 9 : 10);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", item_r20.tone.dotClass);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("font-mono", item_r20.headline.isMasked);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction2(55, _c4, ctx_r1.basePath, item_r20.scan._id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r20.headline.primary, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", item_r20.scan.documentType, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r20.headline.secondary ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r20.countryLabel ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(21, 39, "smartScan.status"));
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", item_r20.tone.pillClass);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", item_r20.tone.dotClass);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(27, 41, item_r20.tone.labelKey), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_32_0 = item_r20.checks.liveness) ? 28 : -1, tmp_32_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_33_0 = item_r20.retentionBadge) ? 29 : -1, tmp_33_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r20.signals.length > 0 ? 30 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(32, 43, "smartScan.list.colChecks"));
    \u0275\u0275advance(2);
    \u0275\u0275property("matTooltip", ctx_r1.stageTooltip(item_r20.checks));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(item_r20.checks.stages);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", item_r20.checks.progressPercent, "% ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", item_r20.checks.ocrFieldCount, " ", \u0275\u0275pipeBind1(43, 45, "smartScan.list.fieldsShort"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_40_0 = item_r20.checks.liveness) ? 44 : -1, tmp_40_0);
    \u0275\u0275advance();
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(46, 47, "smartScan.list.colOrigin"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", item_r20.countryLabel || "\u2014", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(52, 49, ctx_r1.getMethodLabel(item_r20.scan.validationMethod)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(54, 51, "smartScan.date"));
    \u0275\u0275advance(2);
    \u0275\u0275property("title", item_r20.exactCreated);
    \u0275\u0275attribute("datetime", item_r20.scan.createdAt);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r20.relativeCreated, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction2(58, _c4, ctx_r1.basePath, item_r20.scan._id));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(59, 53, "smartScan.list.openScan"));
  }
}
function ScanListComponent_Conditional_162_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 131)(1, "div", 141)(2, "table", 142)(3, "caption", 143);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "thead")(7, "tr")(8, "th", 144)(9, "input", 145);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275listener("change", function ScanListComponent_Conditional_162_Conditional_0_Template_input_change_9_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleSelectAllOnPage());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "th", 146)(12, "button", 147);
    \u0275\u0275listener("click", function ScanListComponent_Conditional_162_Conditional_0_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleSort("documentType"));
    });
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "mat-icon", 148);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "th", 146)(19, "button", 147);
    \u0275\u0275listener("click", function ScanListComponent_Conditional_162_Conditional_0_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleSort("status"));
    });
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "mat-icon", 148);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "th", 146);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "th", 149);
    \u0275\u0275text(29);
    \u0275\u0275pipe(30, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "th", 146)(32, "button", 147);
    \u0275\u0275listener("click", function ScanListComponent_Conditional_162_Conditional_0_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleSort("createdAt"));
    });
    \u0275\u0275elementStart(33, "span");
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "mat-icon", 148);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(38, "th", 150)(39, "span", 151);
    \u0275\u0275text(40);
    \u0275\u0275pipe(41, "transloco");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(42, "tbody");
    \u0275\u0275repeaterCreate(43, ScanListComponent_Conditional_162_Conditional_0_For_44_Template, 62, 61, "tr", 152, _forTrack1);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 22, ctx_r1.isBusinessMode ? "smartScan.kybTitle" : "smartScan.title"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("checked", ctx_r1.allOnPageSelected())("indeterminate", ctx_r1.someOnPageSelected());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(10, 24, "smartScan.list.selectAllPage"));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-sort", ctx_r1.ariaSortFor("documentType"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 26, "smartScan.list.colDocument"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("opacity-40", ctx_r1.sortField() !== "documentType");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.sortField() === "documentType" && ctx_r1.sortDirection() === "asc" ? "arrow_upward" : "arrow_downward", " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-sort", ctx_r1.ariaSortFor("status"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 28, "smartScan.status"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("opacity-40", ctx_r1.sortField() !== "status");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.sortField() === "status" && ctx_r1.sortDirection() === "asc" ? "arrow_upward" : "arrow_downward", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(27, 30, "smartScan.list.colChecks"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(30, 32, "smartScan.list.colOrigin"));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-sort", ctx_r1.ariaSortFor("createdAt"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(35, 34, "smartScan.date"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("opacity-40", ctx_r1.sortField() !== "createdAt");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.sortField() === "createdAt" && ctx_r1.sortDirection() === "asc" ? "arrow_upward" : "arrow_downward", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(41, 36, "smartScan.list.openScan"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.enrichedScans());
  }
}
function ScanListComponent_Conditional_162_Conditional_1_For_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 172);
    \u0275\u0275element(1, "span", 171);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const liv_r29 = ctx;
    \u0275\u0275property("ngClass", liv_r29.isLive ? "border-zinc-200/90 bg-zinc-50 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200" : "border-rose-200/90 bg-rose-50/70 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", liv_r29.isLive ? "bg-emerald-500" : "bg-rose-500");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", liv_r29.isLive ? \u0275\u0275pipeBind1(3, 3, "smartScan.liveness.shortLive") + " " + liv_r29.score + "%" : \u0275\u0275pipeBind1(4, 5, "smartScan.liveness.shortSpoof"), " ");
  }
}
function ScanListComponent_Conditional_162_Conditional_1_For_2_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 213);
    \u0275\u0275listener("error", function ScanListComponent_Conditional_162_Conditional_1_For_2_Conditional_15_Template_img_error_0_listener() {
      \u0275\u0275restoreView(_r30);
      const item_r28 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onImageError(item_r28.scan._id));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r28 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", item_r28.scan.url, \u0275\u0275sanitizeUrl)("alt", item_r28.scan.documentType);
  }
}
function ScanListComponent_Conditional_162_Conditional_1_For_2_Conditional_16_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 214);
    \u0275\u0275element(1, "mat-icon", 215);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 216);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 217);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("svgIcon", "heroicons_outline:shield-check");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 3, "smartScan.retentionPurged"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 5, "smartScan.retentionPurgedNotice"));
  }
}
function ScanListComponent_Conditional_162_Conditional_1_For_2_Conditional_16_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 214);
    \u0275\u0275element(1, "mat-icon", 215);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 216);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 217);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("svgIcon", "heroicons_outline:shield-exclamation");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 3, "smartScan.retentionNoStorage"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 5, "smartScan.retentionNoStorageNotice"));
  }
}
function ScanListComponent_Conditional_162_Conditional_1_For_2_Conditional_16_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 218)(1, "mat-icon", 219);
    \u0275\u0275text(2, "broken_image");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "span", 216);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "smartScan.imageLoadErrorTitle"));
  }
}
function ScanListComponent_Conditional_162_Conditional_1_For_2_Conditional_16_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 220);
    \u0275\u0275element(1, "mat-icon", 215);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 221);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("svgIcon", "heroicons_outline:document");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 2, "smartScan.imageUnavailableDesc"));
  }
}
function ScanListComponent_Conditional_162_Conditional_1_For_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 200);
    \u0275\u0275template(1, ScanListComponent_Conditional_162_Conditional_1_For_2_Conditional_16_Conditional_1_Template, 8, 7)(2, ScanListComponent_Conditional_162_Conditional_1_For_2_Conditional_16_Conditional_2_Template, 8, 7)(3, ScanListComponent_Conditional_162_Conditional_1_For_2_Conditional_16_Conditional_3_Template, 6, 3)(4, ScanListComponent_Conditional_162_Conditional_1_For_2_Conditional_16_Conditional_4_Template, 5, 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r28 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r28.purged ? 1 : item_r28.noStorage ? 2 : ctx_r1.hasImageFailed(item_r28.scan._id) ? 3 : 4);
  }
}
function ScanListComponent_Conditional_162_Conditional_1_For_2_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 205);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r28 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("title", item_r28.headline.secondary);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r28.headline.secondary, " ");
  }
}
function ScanListComponent_Conditional_162_Conditional_1_For_2_Conditional_27_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 222);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ret_r31 = ctx;
    \u0275\u0275property("ngClass", ret_r31.class)("matTooltip", \u0275\u0275pipeBind1(1, 3, ret_r31.tooltip));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 5, ret_r31.label), " ");
  }
}
function ScanListComponent_Conditional_162_Conditional_1_For_2_Conditional_27_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 189)(1, "mat-icon", 190);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const sig_r32 = ctx.$implicit;
    \u0275\u0275property("ngClass", sig_r32.chipClass);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(sig_r32.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 3, sig_r32.labelKey));
  }
}
function ScanListComponent_Conditional_162_Conditional_1_For_2_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 206);
    \u0275\u0275template(1, ScanListComponent_Conditional_162_Conditional_1_For_2_Conditional_27_Conditional_1_Template, 4, 7, "span", 222);
    \u0275\u0275repeaterCreate(2, ScanListComponent_Conditional_162_Conditional_1_For_2_Conditional_27_For_3_Template, 6, 5, "span", 189, _forTrack3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_16_0;
    const item_r28 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_16_0 = item_r28.retentionBadge) ? 1 : -1, tmp_16_0);
    \u0275\u0275advance();
    \u0275\u0275repeater(item_r28.signals.slice(0, 2));
  }
}
function ScanListComponent_Conditional_162_Conditional_1_For_2_For_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 210);
  }
  if (rf & 2) {
    const stage_r33 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngClass", ctx_r1.stageSegmentClass(stage_r33.state));
  }
}
function ScanListComponent_Conditional_162_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "article", 192);
    \u0275\u0275listener("click", function ScanListComponent_Conditional_162_Conditional_1_For_2_Template_article_click_1_listener($event) {
      const item_r28 = \u0275\u0275restoreView(_r27).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onRowClick(item_r28, $event));
    })("dblclick", function ScanListComponent_Conditional_162_Conditional_1_For_2_Template_article_dblclick_1_listener() {
      const item_r28 = \u0275\u0275restoreView(_r27).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onRowDoubleClick(item_r28));
    });
    \u0275\u0275elementStart(2, "div", 193)(3, "div", 194)(4, "input", 195);
    \u0275\u0275listener("click", function ScanListComponent_Conditional_162_Conditional_1_For_2_Template_input_click_4_listener($event) {
      \u0275\u0275restoreView(_r27);
      return \u0275\u0275resetView($event.stopPropagation());
    })("change", function ScanListComponent_Conditional_162_Conditional_1_For_2_Template_input_change_4_listener($event) {
      const item_r28 = \u0275\u0275restoreView(_r27).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleRowSelection(item_r28.scan._id, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 196);
    \u0275\u0275element(6, "span", 171);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, ScanListComponent_Conditional_162_Conditional_1_For_2_Conditional_9_Template, 5, 7, "span", 172);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "a", 197);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementStart(12, "mat-icon", 22);
    \u0275\u0275text(13, "open_in_new");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 198);
    \u0275\u0275template(15, ScanListComponent_Conditional_162_Conditional_1_For_2_Conditional_15_Template, 1, 2, "img", 199)(16, ScanListComponent_Conditional_162_Conditional_1_For_2_Conditional_16_Template, 5, 1, "div", 200);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 201)(18, "div", 193)(19, "span", 202);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span", 203);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "a", 204);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd();
    \u0275\u0275template(26, ScanListComponent_Conditional_162_Conditional_1_For_2_Conditional_26_Template, 2, 2, "p", 205)(27, ScanListComponent_Conditional_162_Conditional_1_For_2_Conditional_27_Template, 4, 1, "div", 206);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 207)(29, "div", 208)(30, "div", 209);
    \u0275\u0275repeaterCreate(31, ScanListComponent_Conditional_162_Conditional_1_For_2_For_32_Template, 1, 1, "span", 210, _forTrack2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span", 211);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "time", 212);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_14_0;
    let tmp_21_0;
    const item_r28 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    const isSelected_r34 = ((tmp_14_0 = ctx_r1.selectedEnriched()) == null ? null : tmp_14_0.scan._id) === item_r28.scan._id;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", isSelected_r34 ? "border-zinc-900 dark:border-zinc-100" : "border-zinc-200/85 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700");
    \u0275\u0275advance(3);
    \u0275\u0275property("checked", ctx_r1.isRowChecked(item_r28.scan._id));
    \u0275\u0275attribute("aria-label", item_r28.headline.primary);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", item_r28.tone.pillClass);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", item_r28.tone.dotClass);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 23, item_r28.tone.labelKey), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_21_0 = item_r28.checks.liveness) ? 9 : -1, tmp_21_0);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction2(29, _c4, ctx_r1.basePath, item_r28.scan._id));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(11, 25, "smartScan.list.openScan"));
    \u0275\u0275advance(5);
    \u0275\u0275conditional(item_r28.scan.url && !ctx_r1.hasImageFailed(item_r28.scan._id) ? 15 : 16);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", item_r28.scan.documentType, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", item_r28.countryLabel || \u0275\u0275pipeBind1(23, 27, ctx_r1.getMethodLabel(item_r28.scan.validationMethod)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("font-mono", item_r28.headline.isMasked);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction2(32, _c4, ctx_r1.basePath, item_r28.scan._id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r28.headline.primary, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r28.headline.secondary ? 26 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r28.retentionBadge || item_r28.signals.length > 0 ? 27 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("matTooltip", ctx_r1.stageTooltip(item_r28.checks));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(item_r28.checks.stages);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", item_r28.checks.progressPercent, "% ");
    \u0275\u0275advance();
    \u0275\u0275property("title", item_r28.exactCreated);
    \u0275\u0275attribute("datetime", item_r28.scan.createdAt);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r28.relativeCreated, " ");
  }
}
function ScanListComponent_Conditional_162_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 104);
    \u0275\u0275repeaterCreate(1, ScanListComponent_Conditional_162_Conditional_1_For_2_Template, 37, 35, "article", 191, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.enrichedScans());
  }
}
function ScanListComponent_Conditional_162_For_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 55);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const size_r35 = ctx.$implicit;
    \u0275\u0275property("value", size_r35);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(size_r35);
  }
}
function ScanListComponent_Conditional_162_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275template(0, ScanListComponent_Conditional_162_Conditional_0_Template, 45, 38, "div", 131)(1, ScanListComponent_Conditional_162_Conditional_1_Template, 3, 0, "div", 104);
    \u0275\u0275elementStart(2, "div", 132)(3, "div", 133)(4, "span", 134);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "label", 135)(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 136)(12, "select", 137);
    \u0275\u0275listener("ngModelChange", function ScanListComponent_Conditional_162_Template_select_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPageSizeChange(+$event));
    });
    \u0275\u0275repeaterCreate(13, ScanListComponent_Conditional_162_For_14_Template, 2, 2, "option", 55, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "mat-icon", 138);
    \u0275\u0275text(16, " expand_more ");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(17, "div", 39)(18, "button", 139);
    \u0275\u0275listener("click", function ScanListComponent_Conditional_162_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.prevPage());
    });
    \u0275\u0275elementStart(19, "mat-icon", 22);
    \u0275\u0275text(20, "chevron_left");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span");
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "span", 140);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "button", 139);
    \u0275\u0275listener("click", function ScanListComponent_Conditional_162_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.nextPage());
    });
    \u0275\u0275elementStart(27, "span");
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "mat-icon", 22);
    \u0275\u0275text(31, "chevron_right");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.viewMode() === "table" ? 0 : 1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(6, 10, "smartEnrollProjects.records.showingRange", \u0275\u0275pureFunction3(19, _c3, ctx_r1.pageRangeStart(), ctx_r1.pageRangeEnd(), ctx_r1.total())), " ");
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
function ScanListComponent_Conditional_219_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r38 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 227)(1, "img", 245);
    \u0275\u0275listener("error", function ScanListComponent_Conditional_219_Conditional_14_Template_img_error_1_listener() {
      \u0275\u0275restoreView(_r38);
      const sel_r37 = \u0275\u0275nextContext();
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onImageError(sel_r37.scan._id, ctx_r1.inspectorSide() === "back" && sel_r37.scan.backUrl ? "back" : "front"));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const sel_r37 = \u0275\u0275nextContext();
    const activeUrl_r39 = \u0275\u0275readContextLet(12);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction2(3, _c4, ctx_r1.basePath, sel_r37.scan._id));
    \u0275\u0275advance();
    \u0275\u0275property("src", activeUrl_r39, \u0275\u0275sanitizeUrl)("alt", sel_r37.scan.documentType);
  }
}
function ScanListComponent_Conditional_219_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 228);
    \u0275\u0275element(1, "mat-icon", 246);
    \u0275\u0275elementStart(2, "span", 247);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const sel_r37 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("svgIcon", sel_r37.purged ? "heroicons_outline:shield-check" : sel_r37.noStorage ? "heroicons_outline:shield-exclamation" : "heroicons_outline:document");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, sel_r37.purged ? "smartScan.retentionPurged" : sel_r37.noStorage ? "smartScan.retentionNoStorage" : "smartScan.imageUnavailableDesc"), " ");
  }
}
function ScanListComponent_Conditional_219_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r40 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 229)(1, "button", 248);
    \u0275\u0275listener("click", function ScanListComponent_Conditional_219_Conditional_16_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r40);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.inspectorSide.set("front"));
    });
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 248);
    \u0275\u0275listener("click", function ScanListComponent_Conditional_219_Conditional_16_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r40);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.inspectorSide.set("back"));
    });
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.inspectorSide() === "front" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-600 dark:text-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, "smartScan.list.sideFront"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.inspectorSide() === "back" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-600 dark:text-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 6, "smartScan.list.sideBack"), " ");
  }
}
function ScanListComponent_Conditional_219_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 234);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ret_r41 = ctx;
    \u0275\u0275property("ngClass", ret_r41.class);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, ret_r41.label), " ");
  }
}
function ScanListComponent_Conditional_219_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 235)(1, "mat-icon", 225);
    \u0275\u0275text(2, "link");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const link_r42 = ctx;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction2(4, _c5, link_r42.projectId, link_r42.recordId));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 2, "smartScan.viewEnrollmentRecord"));
  }
}
function ScanListComponent_Conditional_219_Conditional_32_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 254);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const liv_r43 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", liv_r43.summary, " ");
  }
}
function ScanListComponent_Conditional_219_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 236)(1, "div", 249)(2, "span", 250);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 251);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 252);
    \u0275\u0275element(10, "div", 253);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, ScanListComponent_Conditional_219_Conditional_32_Conditional_11_Template, 2, 1, "p", 254);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const liv_r43 = ctx;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 8, "smartScan.liveness.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", liv_r43.isLive ? "text-zinc-900 dark:text-white" : "text-rose-600 dark:text-rose-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", liv_r43.isLive ? \u0275\u0275pipeBind1(7, 10, "smartScan.liveness.shortLive") : \u0275\u0275pipeBind1(8, 12, "smartScan.liveness.shortSpoof"), " \xB7 ", liv_r43.score, "% ");
    \u0275\u0275advance(4);
    \u0275\u0275styleProp("width", liv_r43.score, "%");
    \u0275\u0275property("ngClass", liv_r43.isLive ? "bg-zinc-900 dark:bg-zinc-100" : "bg-rose-500");
    \u0275\u0275advance();
    \u0275\u0275conditional(liv_r43.summary ? 11 : -1);
  }
}
function ScanListComponent_Conditional_219_For_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 238)(1, "span", 255);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 256)(5, "mat-icon", 257);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const stage_r44 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, stage_r44.labelKey), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.stageBadgeClass(stage_r44.state));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", stage_r44.state === "passed" ? "check_circle" : stage_r44.state === "failed" ? "cancel" : stage_r44.state === "review" ? "schedule" : stage_r44.state === "skipped" ? "fast_forward" : "radio_button_unchecked", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 6, "smartScan.list.stageState." + stage_r44.state));
  }
}
function ScanListComponent_Conditional_219_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r45 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 258);
    \u0275\u0275listener("click", function ScanListComponent_Conditional_219_Conditional_43_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r45);
      const sel_r37 = \u0275\u0275nextContext();
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDeleteDialog(sel_r37));
    });
    \u0275\u0275elementStart(1, "mat-icon", 93);
    \u0275\u0275text(2, "delete_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "smartScan.deleteScan"));
  }
}
function ScanListComponent_Conditional_219_Template(rf, ctx) {
  if (rf & 1) {
    const _r36 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 70)(1, "div", 193)(2, "span", 223);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 224);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275listener("click", function ScanListComponent_Conditional_219_Template_button_click_5_listener() {
      const sel_r37 = \u0275\u0275restoreView(_r36);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.copyScanId(sel_r37.scan._id));
    });
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "mat-icon", 225);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 226);
    \u0275\u0275declareLet(12)(13);
    \u0275\u0275template(14, ScanListComponent_Conditional_219_Conditional_14_Template, 2, 6, "a", 227)(15, ScanListComponent_Conditional_219_Conditional_15_Template, 5, 4, "div", 228)(16, ScanListComponent_Conditional_219_Conditional_16_Template, 7, 8, "div", 229);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 230)(18, "h3", 231);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "p", 232);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "p", 217);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 233)(26, "span", 196);
    \u0275\u0275element(27, "span", 171);
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(30, ScanListComponent_Conditional_219_Conditional_30_Template, 3, 4, "span", 234)(31, ScanListComponent_Conditional_219_Conditional_31_Template, 6, 7, "a", 235);
    \u0275\u0275elementEnd();
    \u0275\u0275template(32, ScanListComponent_Conditional_219_Conditional_32_Template, 12, 14, "div", 236);
    \u0275\u0275elementStart(33, "div", 237);
    \u0275\u0275repeaterCreate(34, ScanListComponent_Conditional_219_For_35_Template, 10, 8, "div", 238, _forTrack2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "div", 239)(37, "a", 240)(38, "span");
    \u0275\u0275text(39);
    \u0275\u0275pipe(40, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "mat-icon", 130);
    \u0275\u0275text(42, "arrow_forward");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(43, ScanListComponent_Conditional_219_Conditional_43_Template, 6, 3, "button", 241);
    \u0275\u0275elementStart(44, "div", 242)(45, "span", 243)(46, "kbd", 244);
    \u0275\u0275text(47, "J");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "kbd", 244);
    \u0275\u0275text(49, "K");
    \u0275\u0275elementEnd();
    \u0275\u0275text(50);
    \u0275\u0275pipe(51, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "span");
    \u0275\u0275text(53, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "span", 243)(55, "kbd", 244);
    \u0275\u0275text(56, "\u21B5");
    \u0275\u0275elementEnd();
    \u0275\u0275text(57);
    \u0275\u0275pipe(58, "transloco");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_19_0;
    let tmp_20_0;
    let tmp_21_0;
    const sel_r37 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 25, "smartScan.list.quickInspector"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(6, 27, "smartScan.list.copyScanId"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(sel_r37.shortId);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.copiedId() ? "check" : "content_copy", " ");
    \u0275\u0275advance(2);
    const activeUrl_r46 = \u0275\u0275storeLet(ctx_r1.inspectorSide() === "back" && sel_r37.scan.backUrl ? sel_r37.scan.backUrl : sel_r37.scan.url);
    const activeFailed_r47 = ctx_r1.hasImageFailed(sel_r37.scan._id, ctx_r1.inspectorSide() === "back" && sel_r37.scan.backUrl ? "back" : "front");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(activeUrl_r46 && !activeFailed_r47 ? 14 : 15);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(sel_r37.scan.backUrl ? 16 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("font-mono", sel_r37.headline.isMasked);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", sel_r37.headline.primary, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", sel_r37.scan.documentType, "", sel_r37.scan.documentNumber ? " \xB7 " + sel_r37.scan.documentNumber : "", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3(" ", sel_r37.countryLabel || "\u2014", " \xB7 ", \u0275\u0275pipeBind1(24, 30, ctx_r1.getMethodLabel(sel_r37.scan.validationMethod)), " \xB7 ", sel_r37.exactCreated, " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", sel_r37.tone.pillClass);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", sel_r37.tone.dotClass);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(29, 32, sel_r37.tone.labelKey), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_19_0 = sel_r37.retentionBadge) ? 30 : -1, tmp_19_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_20_0 = sel_r37.enrollmentLink) ? 31 : -1, tmp_20_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_21_0 = sel_r37.checks.liveness) ? 32 : -1, tmp_21_0);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(sel_r37.checks.stages);
    \u0275\u0275advance(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction2(40, _c4, ctx_r1.basePath, sel_r37.scan._id));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(40, 34, "smartScan.list.openFullScan"));
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.canDelete() ? 43 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(51, 36, "smartEnrollProjects.records.kbdNavigate"), " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(58, 38, "smartEnrollProjects.records.kbdOpen"), " ");
  }
}
function ScanListComponent_Conditional_220_Template(rf, ctx) {
  if (rf & 1) {
    const _r48 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 86);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275elementStart(2, "span", 259)(3, "span", 260);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(8, "span", 261);
    \u0275\u0275elementStart(9, "button", 262);
    \u0275\u0275listener("click", function ScanListComponent_Conditional_220_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r48);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.exportSelectedCsv());
    });
    \u0275\u0275elementStart(10, "mat-icon", 263);
    \u0275\u0275text(11, "download");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "button", 264);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275listener("click", function ScanListComponent_Conditional_220_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r48);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearSelection());
    });
    \u0275\u0275elementStart(17, "mat-icon", 22);
    \u0275\u0275text(18, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 5, "smartScan.list.bulkBarLabel"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.selectedIds().size, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 7, "smartEnrollProjects.records.bulkSelected"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 9, "smartEnrollProjects.records.exportSelectedCsv"));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(16, 11, "smartEnrollProjects.records.clearSelection"));
  }
}
function ScanListComponent_Conditional_223_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 275);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.deleteError(), " ");
  }
}
function ScanListComponent_Conditional_223_Template(rf, ctx) {
  if (rf & 1) {
    const _r49 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 88)(1, "div", 265)(2, "div", 266)(3, "div", 267)(4, "mat-icon", 268);
    \u0275\u0275text(5, "delete_outline");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div")(7, "h2", 269);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 270);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "button", 271);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275listener("click", function ScanListComponent_Conditional_223_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r49);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDeleteDialog());
    });
    \u0275\u0275elementStart(14, "mat-icon", 272);
    \u0275\u0275text(15, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div", 273)(17, "p", 274);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, ScanListComponent_Conditional_223_Conditional_20_Template, 2, 1, "p", 275);
    \u0275\u0275elementStart(21, "div", 276)(22, "button", 277);
    \u0275\u0275listener("click", function ScanListComponent_Conditional_223_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r49);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDeleteDialog());
    });
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "button", 278);
    \u0275\u0275listener("click", function ScanListComponent_Conditional_223_Template_button_click_25_listener() {
      \u0275\u0275restoreView(_r49);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmDeleteScan());
    });
    \u0275\u0275elementStart(26, "span");
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "transloco");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const target_r50 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 10, "smartScan.deleteScanTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", target_r50.headline.primary, " \xB7 ", target_r50.shortId, " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(13, 12, "smartScan.deleteScanCancel"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 14, "smartScan.deleteScanMessage"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.deleteError() ? 20 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.deleting());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(24, 16, "smartScan.deleteScanCancel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.deleting());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(28, 18, "smartScan.deleteScanConfirm"));
  }
}
var VIEW_MODE_STORAGE_KEY = "verifik.smartScan.list.viewMode";
var LIVE_REFRESH_INTERVAL_MS = 3e4;
var STATUS_TABS = [
  "all",
  "ACTIVE",
  "ASSESSING",
  "NEEDS_MANUAL_VERIFICATION",
  "FAILED",
  "EXPIRED"
];
var DATE_PRESETS = ["all", "today", "thisWeek", "lastWeek", "thisMonth", "custom"];
var RING_RADIUS = 38;
var RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
var ScanListComponent = class _ScanListComponent {
  constructor() {
    this._scanService = inject(SmartScanService);
    this._router = inject(Router);
    this._route = inject(ActivatedRoute);
    this._authGate = inject(AuthRequiredGateService);
    this._perm = inject(StaffPermissionService);
    this._transloco = inject(TranslocoService);
    this._destroyRef = inject(DestroyRef);
    this._searchDebounce = null;
    this._copyResetTimer = null;
    this._toastTimer = null;
    this._liveTimer = null;
    this._dialogBackdropPressedOutside = false;
    this.statusTabs = STATUS_TABS;
    this.datePresets = DATE_PRESETS;
    this.pageSizeOptions = [12, 24, 48];
    this.skeletonRows = [0, 1, 2, 3, 4, 5];
    this.ringRadius = RING_RADIUS;
    this.ringCircumference = RING_CIRCUMFERENCE;
    this.scans = this._scanService.scans;
    this.total = this._scanService.total;
    this.loading = this._scanService.loading;
    this.error = this._scanService.error;
    this.pageSize = this._scanService.pageSize;
    this.pageIndex = this._scanService.pageIndex;
    this.summary = signal(null);
    this.viewMode = signal(this._readStoredViewMode());
    this.selectedScanId = signal(null);
    this.selectedIds = signal(/* @__PURE__ */ new Set());
    this.inspectorSide = signal("front");
    this.failedImageIds = signal(/* @__PURE__ */ new Set());
    this.failedBackImageIds = signal(/* @__PURE__ */ new Set());
    this.refreshing = signal(false);
    this.liveRefresh = signal(false);
    this.exportingCsv = signal(false);
    this.copiedId = signal(false);
    this.liveAnnouncement = signal("");
    this.toastMessage = signal(null);
    this.deleteModalScan = signal(null);
    this.deleting = signal(false);
    this.deleteError = signal(null);
    this.searchInput = signal("");
    this.statusFilter = signal("all");
    this.documentTypeFilter = signal("all");
    this.countryFilter = signal("all");
    this.datePreset = signal("all");
    this.livenessCheckedOnly = signal(false);
    this.flaggedOnly = signal(false);
    this.rangeStart = new FormControl(null);
    this.rangeEnd = new FormControl(null);
    this.sortField = signal("createdAt");
    this.sortDirection = signal("desc");
    this.canDelete = computed(() => this._perm.can(this.isBusinessMode ? "smartBusinessProjects" : "smartEnrollScan", "delete"));
    this.documentTypeOptions = computed(() => {
      const fromSummary = this.summary()?.documentTypes ?? [];
      const fromPage = this.scans().map((s) => s.documentType).filter((v) => Boolean(v));
      return [.../* @__PURE__ */ new Set([...fromSummary, ...fromPage])].sort((a, b) => a.localeCompare(b));
    });
    this.countryOptions = computed(() => {
      const fromSummary = this.summary()?.countries ?? [];
      const fromPage = this.scans().map((s) => s.country).filter((v) => Boolean(v));
      return buildCountryFilterOptions([...fromSummary, ...fromPage]);
    });
    this.activeFilterCount = computed(() => {
      let count = 0;
      if (this.searchInput().trim())
        count += 1;
      if (this.statusFilter() !== "all")
        count += 1;
      if (this.documentTypeFilter() !== "all")
        count += 1;
      if (this.countryFilter() !== "all")
        count += 1;
      if (this.datePreset() !== "all")
        count += 1;
      if (this.livenessCheckedOnly())
        count += 1;
      if (this.flaggedOnly())
        count += 1;
      return count;
    });
    this.metrics = computed(() => summarizeScanMetrics(this.summary(), this.scans(), this.total()));
    this.ringDashOffset = computed(() => {
      const pct = Math.max(0, Math.min(100, this.metrics().activeRatePercent));
      return RING_CIRCUMFERENCE * (1 - pct / 100);
    });
    this.enrichedScans = computed(() => this.scans().map((scan) => {
      const checks = computeScanChecks(scan);
      const signals = extractScanSignals(scan, checks);
      return {
        scan,
        headline: resolveScanHeadline(scan),
        countryLabel: normalizeCountryLabel(scan.country),
        tone: resolveScanStatusTone(scan.status),
        checks,
        signals,
        retentionBadge: getRetentionBadge(scan.retention),
        purged: isPurged(scan.retention),
        noStorage: isNoStorage(scan.retention),
        ephemeral: isEphemeral(scan.retention),
        enrollmentLink: resolveEnrollmentRecordLink(scan),
        relativeCreated: formatRelativeTimestamp(scan.createdAt),
        exactCreated: this.formatDate(scan.createdAt),
        shortId: scan._id ? `#${scan._id.slice(-6).toUpperCase()}` : "\u2014"
      };
    }));
    this.selectedEnriched = computed(() => {
      const list = this.enrichedScans();
      if (!list.length)
        return null;
      const id = this.selectedScanId();
      return list.find((item) => item.scan._id === id) ?? list[0];
    });
    this.allOnPageSelected = computed(() => {
      const list = this.enrichedScans();
      if (!list.length)
        return false;
      const set = this.selectedIds();
      return list.every((item) => set.has(item.scan._id));
    });
    this.someOnPageSelected = computed(() => {
      const list = this.enrichedScans();
      const set = this.selectedIds();
      return list.some((item) => set.has(item.scan._id)) && !this.allOnPageSelected();
    });
    this.selectedScansForBulk = computed(() => {
      const set = this.selectedIds();
      return this.enrichedScans().filter((item) => set.has(item.scan._id)).map((item) => item.scan);
    });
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
  get isBusinessMode() {
    return this._router.url.startsWith("/smart-business");
  }
  get scanTarget() {
    return this.isBusinessMode ? "business" : "personal";
  }
  get basePath() {
    return this.isBusinessMode ? "/smart-business/smart-scan" : "/smart-enroll/smart-scan";
  }
  get templatesRoute() {
    return this.isBusinessMode ? ["/smart-business/document-templates"] : ["/smart-enroll/document-templates"];
  }
  ngOnInit() {
    this._authGate.runWithAuthOrDialog({
      onAuthenticated: () => this._initScanListFromRoute(),
      panelClass: "auth-required-dialog"
    });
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
  _initScanListFromRoute() {
    let hasLoaded = false;
    this._route.queryParams.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((params) => {
      const view = params["view"];
      if (view === "cards" || view === "table") {
        if (this.viewMode() !== view) {
          this.viewMode.set(view);
        }
      }
      if (!hasLoaded) {
        hasLoaded = true;
        this._hydrateFiltersFromParams(params);
        this._loadSummary();
        this.loadData();
      }
    });
  }
  _hydrateFiltersFromParams(params) {
    if (params["search"])
      this.searchInput.set(params["search"]);
    if (params["status"] && STATUS_TABS.includes(params["status"])) {
      this.statusFilter.set(params["status"]);
    }
    if (params["docType"])
      this.documentTypeFilter.set(params["docType"]);
    if (params["country"])
      this.countryFilter.set(params["country"]);
    if (params["date"] && DATE_PRESETS.includes(params["date"])) {
      this.datePreset.set(params["date"]);
    }
    if (params["liveness"] === "1")
      this.livenessCheckedOnly.set(true);
    if (params["flagged"] === "1")
      this.flaggedOnly.set(true);
  }
  _syncQueryParams() {
    const queryParams = {
      view: this.viewMode(),
      search: this.searchInput().trim() || null,
      status: this.statusFilter() !== "all" ? this.statusFilter() : null,
      docType: this.documentTypeFilter() !== "all" ? this.documentTypeFilter() : null,
      country: this.countryFilter() !== "all" ? this.countryFilter() : null,
      date: this.datePreset() !== "all" ? this.datePreset() : null,
      liveness: this.livenessCheckedOnly() ? "1" : null,
      flagged: this.flaggedOnly() ? "1" : null
    };
    this._router.navigate([], {
      relativeTo: this._route,
      queryParams,
      queryParamsHandling: "merge",
      replaceUrl: true
    });
  }
  onWindowKeydown(event) {
    if (event.metaKey || event.ctrlKey || event.altKey)
      return;
    if (this._deleteDialogRef?.nativeElement?.open)
      return;
    const target = event.target;
    if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable)) {
      return;
    }
    if (event.key === "/") {
      event.preventDefault();
      event.stopPropagation();
      this._searchFieldRef?.nativeElement?.focus();
      return;
    }
    const list = this.enrichedScans();
    if (!list.length)
      return;
    if (event.key === "j" || event.key === "ArrowDown") {
      event.preventDefault();
      this._stepSelectedScan(1);
    } else if (event.key === "k" || event.key === "ArrowUp") {
      event.preventDefault();
      this._stepSelectedScan(-1);
    } else if (event.key === "Enter" && target?.tagName !== "BUTTON" && target?.tagName !== "A") {
      const current = this.selectedEnriched();
      if (current) {
        event.preventDefault();
        this.goToDetail(current.scan._id);
      }
    }
  }
  _stepSelectedScan(delta) {
    const list = this.enrichedScans();
    if (!list.length)
      return;
    const currentId = this.selectedEnriched()?.scan._id;
    const currentIdx = list.findIndex((i) => i.scan._id === currentId);
    const nextIdx = Math.max(0, Math.min(list.length - 1, (currentIdx < 0 ? 0 : currentIdx) + delta));
    this.selectedScanId.set(list[nextIdx].scan._id);
    this.inspectorSide.set("front");
  }
  _readStoredViewMode() {
    try {
      const stored = localStorage.getItem(VIEW_MODE_STORAGE_KEY);
      if (stored === "cards" || stored === "table")
        return stored;
    } catch {
    }
    return "table";
  }
  setViewMode(mode) {
    this.viewMode.set(mode);
    try {
      localStorage.setItem(VIEW_MODE_STORAGE_KEY, mode);
    } catch {
    }
    this._syncQueryParams();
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
        if (this._deleteDialogRef?.nativeElement?.open)
          return;
        this.refreshNow(true);
      }, LIVE_REFRESH_INTERVAL_MS);
      this._showToast(this._transloco.translate("smartScan.list.liveEnabledToast"), "success");
    } else {
      this._showToast(this._transloco.translate("smartScan.list.livePausedToast"), "info");
    }
  }
  refreshNow(silent = false) {
    if (!silent)
      this.refreshing.set(true);
    this._loadSummary();
    this.loadData(silent);
  }
  _resolveDateRange() {
    const preset = this.datePreset();
    const now = DateTime.local();
    switch (preset) {
      case "today":
        return {
          dateFrom: now.startOf("day").toUTC().toISO() ?? void 0,
          dateTo: now.endOf("day").toUTC().toISO() ?? void 0
        };
      case "thisWeek":
        return {
          dateFrom: now.startOf("week").toUTC().toISO() ?? void 0,
          dateTo: now.endOf("day").toUTC().toISO() ?? void 0
        };
      case "lastWeek": {
        const lastWeek = now.minus({ weeks: 1 });
        return {
          dateFrom: lastWeek.startOf("week").toUTC().toISO() ?? void 0,
          dateTo: lastWeek.endOf("week").toUTC().toISO() ?? void 0
        };
      }
      case "thisMonth":
        return {
          dateFrom: now.startOf("month").toUTC().toISO() ?? void 0,
          dateTo: now.endOf("day").toUTC().toISO() ?? void 0
        };
      case "custom": {
        const start = this.rangeStart.value;
        const end = this.rangeEnd.value;
        return {
          dateFrom: start?.isValid ? start.startOf("day").toUTC().toISO() ?? void 0 : void 0,
          dateTo: end?.isValid ? end.endOf("day").toUTC().toISO() ?? void 0 : void 0
        };
      }
      case "all":
      default:
        return {};
    }
  }
  _buildCurrentFilters() {
    const filters = {};
    const sortPrefix = this.sortDirection() === "desc" ? "-" : "";
    filters.sort = `${sortPrefix}${this.sortField()}`;
    const search = this.searchInput().trim();
    if (search)
      filters.search = search;
    const tabStatuses = statusesForTab(this.statusFilter());
    if (tabStatuses.length === 1) {
      filters.status = tabStatuses[0];
    } else if (tabStatuses.length > 1) {
      filters.statuses = tabStatuses;
    }
    if (this.documentTypeFilter() !== "all") {
      filters.documentType = this.documentTypeFilter();
    }
    if (this.countryFilter() !== "all") {
      const matchOpt = this.countryOptions().find((opt) => opt.label === this.countryFilter());
      if (matchOpt && matchOpt.rawValues.length > 1) {
        filters.countries = matchOpt.rawValues;
      } else if (matchOpt && matchOpt.rawValues.length === 1) {
        filters.country = matchOpt.rawValues[0];
      } else {
        filters.country = this.countryFilter();
      }
    }
    const { dateFrom, dateTo } = this._resolveDateRange();
    if (dateFrom)
      filters.dateFrom = dateFrom;
    if (dateTo)
      filters.dateTo = dateTo;
    if (this.flaggedOnly()) {
      filters.livenessFilter = "flagged";
    } else if (this.livenessCheckedOnly()) {
      filters.livenessFilter = "checked";
    }
    return filters;
  }
  _loadSummary() {
    const { dateFrom, dateTo } = this._resolveDateRange();
    this._scanService.getScanSummary({
      target: this.scanTarget,
      dateFrom,
      dateTo
    }).pipe(takeUntilDestroyed(this._destroyRef)).subscribe((res) => {
      if (res)
        this.summary.set(res);
    });
  }
  loadData(silent = false) {
    if (!silent) {
      this.failedImageIds.set(/* @__PURE__ */ new Set());
      this.failedBackImageIds.set(/* @__PURE__ */ new Set());
    }
    this._scanService.pageIndex.set(this.pageIndex());
    this._scanService.pageSize.set(this.pageSize());
    const filters = this._buildCurrentFilters();
    this._scanService.getScans(this.pageIndex() + 1, this.pageSize(), filters, this.scanTarget, silent).pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: () => {
        this.refreshing.set(false);
        const list = this.scans();
        const cur = this.selectedScanId();
        if (!cur || !list.some((s) => s._id === cur)) {
          this.selectedScanId.set(list[0]?._id ?? null);
          this.inspectorSide.set("front");
        }
      },
      error: () => {
        this.refreshing.set(false);
      }
    });
  }
  // Filter handlers
  onSearchModelChange(value) {
    this.searchInput.set(value);
    if (this._searchDebounce)
      clearTimeout(this._searchDebounce);
    this._searchDebounce = setTimeout(() => {
      this._searchDebounce = null;
      this.pageIndex.set(0);
      this._syncQueryParams();
      this.loadData();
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
    this.loadData();
  }
  onStatusChange(tab) {
    if (this.statusFilter() === tab)
      return;
    this.statusFilter.set(tab);
    this.pageIndex.set(0);
    this._syncQueryParams();
    this._announce(this._transloco.translate("smartScan.list.filterUpdatedAnnouncement"));
    this.loadData();
  }
  onKpiTileClick(tab) {
    this.onStatusChange(this.statusFilter() === tab && tab !== "all" ? "all" : tab);
  }
  onDocumentTypeChange(value) {
    this.documentTypeFilter.set(value || "all");
    this.pageIndex.set(0);
    this._syncQueryParams();
    this.loadData();
  }
  onCountryChange(value) {
    this.countryFilter.set(value || "all");
    this.pageIndex.set(0);
    this._syncQueryParams();
    this.loadData();
  }
  onDatePresetChange(preset) {
    this.datePreset.set(preset);
    this.pageIndex.set(0);
    this._syncQueryParams();
    if (preset !== "custom") {
      this._loadSummary();
      this.loadData();
    }
  }
  onCustomRangeChange() {
    if (this.rangeStart.value && this.rangeEnd.value) {
      this.pageIndex.set(0);
      this._loadSummary();
      this.loadData();
    }
  }
  toggleLivenessCheckedOnly() {
    const next = !this.livenessCheckedOnly();
    this.livenessCheckedOnly.set(next);
    if (next)
      this.flaggedOnly.set(false);
    this.pageIndex.set(0);
    this._syncQueryParams();
    this.loadData();
  }
  toggleFlaggedOnly() {
    const next = !this.flaggedOnly();
    this.flaggedOnly.set(next);
    if (next)
      this.livenessCheckedOnly.set(false);
    this.pageIndex.set(0);
    this._syncQueryParams();
    this.loadData();
  }
  clearFilters() {
    this.searchInput.set("");
    this.statusFilter.set("all");
    this.documentTypeFilter.set("all");
    this.countryFilter.set("all");
    this.datePreset.set("all");
    this.livenessCheckedOnly.set(false);
    this.flaggedOnly.set(false);
    this.rangeStart.setValue(null);
    this.rangeEnd.setValue(null);
    this.pageIndex.set(0);
    this._syncQueryParams();
    this._loadSummary();
    this.loadData();
  }
  // Sorting
  toggleSort(field) {
    if (this.sortField() === field) {
      this.sortDirection.set(this.sortDirection() === "desc" ? "asc" : "desc");
    } else {
      this.sortField.set(field);
      this.sortDirection.set(field === "createdAt" ? "desc" : "asc");
    }
    this.pageIndex.set(0);
    this._announce(`Sorted by ${field}, ${this.sortDirection()}`);
    this.loadData();
  }
  ariaSortFor(field) {
    if (this.sortField() !== field)
      return null;
    return this.sortDirection() === "asc" ? "ascending" : "descending";
  }
  // Selection & Row Interactions
  onRowClick(item, event) {
    const target = event.target;
    if (target?.closest("a, button, input"))
      return;
    this.selectedScanId.set(item.scan._id);
    this.inspectorSide.set("front");
  }
  onRowDoubleClick(item) {
    this.goToDetail(item.scan._id);
  }
  isRowChecked(id) {
    return this.selectedIds().has(id);
  }
  toggleRowSelection(id, event) {
    event.stopPropagation();
    const next = new Set(this.selectedIds());
    if (next.has(id))
      next.delete(id);
    else
      next.add(id);
    this.selectedIds.set(next);
  }
  toggleSelectAllOnPage() {
    const list = this.enrichedScans();
    const next = new Set(this.selectedIds());
    if (this.allOnPageSelected()) {
      for (const item of list)
        next.delete(item.scan._id);
    } else {
      for (const item of list)
        next.add(item.scan._id);
    }
    this.selectedIds.set(next);
  }
  clearSelection() {
    this.selectedIds.set(/* @__PURE__ */ new Set());
  }
  // Pagination
  onPageSizeChange(size) {
    if (!size || size === this.pageSize())
      return;
    this.pageIndex.set(0);
    this.pageSize.set(size);
    this.loadData();
  }
  prevPage() {
    if (this.pageIndex() <= 0)
      return;
    this.pageIndex.set(this.pageIndex() - 1);
    this.loadData();
  }
  nextPage() {
    if (this.pageIndex() + 1 >= this.totalPages())
      return;
    this.pageIndex.set(this.pageIndex() + 1);
    this.loadData();
  }
  // CSV Export
  exportFilteredCsv() {
    if (this.exportingCsv())
      return;
    this.exportingCsv.set(true);
    const filters = this._buildCurrentFilters();
    this._scanService.getScans(1, Math.min(Math.max(this.total(), 100), 500), filters, this.scanTarget, true).pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: (res) => {
        const rows = Array.isArray(res.data) ? res.data : res.data ? [res.data] : [];
        const csv = buildScansCsv(rows);
        triggerBlobDownload(new Blob([csv], { type: "text/csv;charset=utf-8;" }), buildScansCsvFilename(this.isBusinessMode));
        this.exportingCsv.set(false);
        this._showToast(this._transloco.translate("smartScan.list.csvExportedToast", { count: rows.length }), "success");
        this.loadData(true);
      },
      error: () => {
        this.exportingCsv.set(false);
        this._showToast(this._transloco.translate("smartScan.list.csvExportError"), "error");
      }
    });
  }
  exportSelectedCsv() {
    const selected = this.selectedScansForBulk();
    if (!selected.length)
      return;
    const csv = buildScansCsv(selected);
    triggerBlobDownload(new Blob([csv], { type: "text/csv;charset=utf-8;" }), buildScansCsvFilename(this.isBusinessMode));
    this._showToast(this._transloco.translate("smartScan.list.csvExportedToast", { count: selected.length }), "success");
  }
  // Navigation & Inspector Actions
  goToNewScan() {
    this._router.navigate([`${this.basePath}/new`]);
  }
  goToDetail(id) {
    this._router.navigate([this.basePath, id]);
  }
  copyScanId(id) {
    if (!id || typeof navigator === "undefined" || !navigator.clipboard)
      return;
    navigator.clipboard.writeText(id).then(() => {
      this.copiedId.set(true);
      if (this._copyResetTimer)
        clearTimeout(this._copyResetTimer);
      this._copyResetTimer = setTimeout(() => this.copiedId.set(false), 1800);
    });
  }
  // Native <dialog> delete confirmation
  openDeleteDialog(item) {
    this.deleteError.set(null);
    this.deleteModalScan.set(item);
    queueMicrotask(() => {
      const dialog = this._deleteDialogRef?.nativeElement;
      if (dialog && !dialog.open) {
        dialog.showModal();
      }
    });
  }
  closeDeleteDialog() {
    const dialog = this._deleteDialogRef?.nativeElement;
    if (dialog?.open)
      dialog.close();
    this.deleteModalScan.set(null);
    this.deleteError.set(null);
  }
  onDeleteDialogClose() {
    this.deleteModalScan.set(null);
    this.deleteError.set(null);
  }
  onDeleteDialogPointerDown(event) {
    this._dialogBackdropPressedOutside = event.target === this._deleteDialogRef?.nativeElement;
  }
  onDeleteDialogPointerUp(event) {
    if (this._dialogBackdropPressedOutside && event.target === this._deleteDialogRef?.nativeElement) {
      this.closeDeleteDialog();
    }
    this._dialogBackdropPressedOutside = false;
  }
  confirmDeleteScan() {
    const target = this.deleteModalScan();
    if (!target || this.deleting())
      return;
    this.deleting.set(true);
    this.deleteError.set(null);
    this._scanService.deleteScan(target.scan._id).pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: () => {
        this.deleting.set(false);
        const nextSelected = new Set(this.selectedIds());
        nextSelected.delete(target.scan._id);
        this.selectedIds.set(nextSelected);
        this.closeDeleteDialog();
        this._showToast(this._transloco.translate("smartScan.list.deletedToast"), "success");
        this._loadSummary();
        this.loadData();
      },
      error: () => {
        this.deleting.set(false);
        this.deleteError.set(this._transloco.translate("smartScan.deleteScanError"));
      }
    });
  }
  // Image error tracking
  onImageError(scanId, side = "front") {
    if (!scanId)
      return;
    const sig = side === "back" ? this.failedBackImageIds : this.failedImageIds;
    if (sig().has(scanId))
      return;
    const next = new Set(sig());
    next.add(scanId);
    sig.set(next);
  }
  hasImageFailed(scanId, side = "front") {
    const sig = side === "back" ? this.failedBackImageIds : this.failedImageIds;
    return Boolean(scanId && sig().has(scanId));
  }
  // Display helpers
  tabLabelKey(tab) {
    switch (tab) {
      case "all":
        return "smartScan.list.tabAll";
      case "ACTIVE":
        return "smartScan.statusActive";
      case "ASSESSING":
        return "smartScan.statusAssessing";
      case "NEEDS_MANUAL_VERIFICATION":
        return "smartScan.list.statusNeedsReview";
      case "FAILED":
        return "smartScan.statusFailed";
      case "EXPIRED":
        return "smartScan.list.statusExpired";
    }
  }
  tabCount(tab) {
    return this.metrics().tabCounts[tab] ?? 0;
  }
  stageSegmentClass(state) {
    switch (state) {
      case "passed":
        return "bg-zinc-900 dark:bg-zinc-100";
      case "failed":
        return "bg-rose-500";
      case "review":
        return "bg-zinc-500 dark:bg-zinc-400";
      case "skipped":
        return "bg-zinc-300 dark:bg-zinc-600";
      case "pending":
      default:
        return "bg-zinc-200 dark:bg-zinc-800";
    }
  }
  stageBadgeClass(state) {
    switch (state) {
      case "passed":
        return "text-zinc-900 dark:text-zinc-100";
      case "failed":
        return "text-rose-600 dark:text-rose-400";
      case "review":
        return "text-zinc-700 dark:text-zinc-300";
      case "skipped":
      case "pending":
      default:
        return "text-zinc-400 dark:text-zinc-500";
    }
  }
  stageTooltip(checks) {
    return checks.stages.map((s) => `${this._transloco.translate(s.labelKey)}: ${this._transloco.translate("smartScan.list.stageState." + s.state)}`).join(" \xB7 ");
  }
  getMethodLabel(method) {
    if (method === "SCAN_AGENT")
      return "smartScan.methodScanAgent";
    if (method === "SCAN_STUDIO")
      return "smartScan.methodScanStudio";
    if (method === "SCAN_PROMPT")
      return "smartScan.methodScanPrompt";
    return method;
  }
  formatDate(date) {
    if (!date)
      return "\u2014";
    return DateTime.fromISO(date).toFormat("MMM dd, yyyy HH:mm");
  }
  _announce(message) {
    this.liveAnnouncement.set("");
    queueMicrotask(() => this.liveAnnouncement.set(message));
  }
  _showToast(text, tone) {
    this.toastMessage.set({ text, tone });
    if (this._toastTimer)
      clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => this.toastMessage.set(null), 3200);
  }
  static {
    this.\u0275fac = function ScanListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ScanListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ScanListComponent, selectors: [["scan-list"]], viewQuery: function ScanListComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
        \u0275\u0275viewQuery(_c1, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._searchFieldRef = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._deleteDialogRef = _t.first);
      }
    }, hostBindings: function ScanListComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown", function ScanListComponent_keydown_HostBindingHandler($event) {
          return ctx.onWindowKeydown($event);
        }, false, \u0275\u0275resolveWindow);
      }
    }, decls: 224, vars: 165, consts: [["searchField", ""], ["deleteDialog", ""], ["scanPicker", ""], [1, "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "border-b", "border-zinc-200/80", "bg-white", "dark:border-zinc-800", "dark:bg-zinc-950"], [1, "mx-auto", "max-w-[1480px]", "px-5", "pt-5", "md:px-7", "md:pt-6"], ["aria-label", "Breadcrumb", 1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/chat", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], [1, "icon-size-4", "mx-1.5", "text-zinc-400", 3, "svgIcon"], [1, "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-4", "pb-4"], [1, "min-w-0"], [1, "flex", "flex-wrap", "items-center", "gap-2.5"], [1, "text-xl", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white", "md:text-2xl"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100", "px-2.5", "py-0.5", "text-xs", "font-semibold", "tabular-nums", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], ["topic", "smartScan"], [1, "mt-0.5", "truncate", "text-xs", "text-zinc-500", "dark:text-zinc-400", "sm:text-sm"], ["role", "toolbar", 1, "flex", "flex-wrap", "items-center", "gap-2"], ["role", "group", 1, "flex", "items-center", "gap-1.5"], ["type", "button", 1, "inline-flex", "min-h-[34px]", "items-center", "gap-1.5", "rounded-xl", "border", "px-3", "py-1.5", "text-xs", "font-semibold", "transition-all", 3, "click", "title", "ngClass"], ["aria-hidden", "true", 1, "h-2", "w-2", "rounded-full", 3, "ngClass"], ["type", "button", 1, "inline-flex", "h-[34px]", "w-[34px]", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "text-zinc-600", "shadow-xs", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-300", "dark:hover:bg-zinc-800", 3, "click", "title"], [1, "!h-4", "!w-4", "!text-[16px]"], ["type", "button", 1, "inline-flex", "min-h-[34px]", "items-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "py-1.5", "text-xs", "font-semibold", "text-zinc-700", "shadow-xs", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "disabled:opacity-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click", "disabled"], [1, "hidden", "sm:inline"], [1, "inline-flex", "min-h-[34px]", "items-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "py-1.5", "text-xs", "font-semibold", "text-zinc-700", "shadow-xs", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "routerLink"], [1, "!h-4", "!w-4", "!text-[16px]", 3, "svgIcon"], [1, "hidden", "md:inline"], ["type", "button", 1, "inline-flex", "min-h-[34px]", "items-center", "gap-1.5", "rounded-lg", "bg-zinc-900", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900", 3, "svgIcon"], ["role", "tablist", 1, "scans-tablist", "-mx-1", "border-t", "border-zinc-100", "px-1", "dark:border-zinc-800/80"], ["type", "button", "role", "tab", 1, "scans-tab"], ["role", "status", "aria-live", "polite", 1, "sr-only"], [1, "fixed", "right-6", "top-20", "z-50", "flex", "items-center", "gap-2", "rounded-xl", "border", "px-3.5", "py-2.5", "text-xs", "font-semibold", "shadow-lg", "backdrop-blur-md", 3, "ngClass"], [1, "flex", "flex-auto", "flex-col", "px-5", "pb-28", "pt-6", "md:px-7", "md:pt-7"], [1, "mx-auto", "grid", "w-full", "max-w-[1480px]", "grid-cols-1", "gap-5", "lg:grid-cols-[minmax(0,1fr)_316px]"], [1, "flex", "min-w-0", "flex-col", "gap-4"], [1, "grid", "grid-cols-2", "gap-2.5", "sm:grid-cols-4", "lg:hidden"], ["type", "button", 1, "flex", "flex-col", "rounded-xl", "border", "bg-white", "p-3", "text-left", "transition-all", "dark:bg-zinc-900/90", 3, "click", "ngClass"], [1, "flex", "items-center", "gap-1.5"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-zinc-400"], [1, "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-1.5", "text-xl", "font-semibold", "tabular-nums", "text-zinc-900", "dark:text-white"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-emerald-500"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-zinc-500"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-rose-500"], [1, "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-3.5", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "relative", "min-w-[210px]", "flex-1"], [1, "pointer-events-none", "absolute", "left-3", "top-1/2", "!h-4.5", "!w-4.5", "-translate-y-1/2", "!text-[18px]", "text-zinc-400", "dark:text-zinc-500"], ["type", "search", 1, "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-50/70", "py-2", "pl-9", "pr-12", "text-sm", "text-zinc-900", "placeholder:text-zinc-400", "transition-colors", "focus:border-zinc-900", "focus:bg-white", "focus:outline-none", "focus:ring-2", "focus:ring-zinc-900/10", "dark:border-zinc-700", "dark:bg-zinc-950/70", "dark:text-white", "dark:placeholder:text-zinc-500", "dark:focus:border-zinc-300", "dark:focus:bg-zinc-900", 3, "ngModelChange", "ngModel", "placeholder"], ["type", "button", 1, "absolute", "right-2.5", "top-1/2", "inline-flex", "h-5", "w-5", "-translate-y-1/2", "items-center", "justify-center", "rounded-full", "text-zinc-400", "hover:bg-zinc-200/80", "hover:text-zinc-700", "dark:hover:bg-zinc-700", "dark:hover:text-zinc-200"], ["aria-hidden", "true", 1, "pointer-events-none", "absolute", "right-2.5", "top-1/2", "hidden", "-translate-y-1/2", "rounded-md", "border", "border-zinc-200", "bg-white", "px-1.5", "py-0.5", "font-mono", "text-[10px]", "font-semibold", "text-zinc-400", "sm:inline-block", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-500"], [1, "relative", "w-full", "sm:w-40"], ["name", "documentTypeFilter", 1, "scans-select", "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-50/70", "py-2", "pl-3.5", "pr-9", "text-sm", "font-medium", "text-zinc-700", "transition-colors", "focus:border-zinc-900", "focus:bg-white", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-950/70", "dark:text-zinc-200", "dark:focus:border-zinc-300", "dark:focus:bg-zinc-900", 3, "ngModelChange", "ngModel"], ["value", "all"], [3, "value"], [1, "scans-select-chevron", "pointer-events-none", "absolute", "right-2.5", "top-1/2", "!h-4", "!w-4", "-translate-y-1/2", "!text-[16px]", "text-zinc-400", "dark:text-zinc-500"], ["name", "countryFilter", 1, "scans-select", "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-50/70", "py-2", "pl-3.5", "pr-9", "text-sm", "font-medium", "text-zinc-700", "transition-colors", "focus:border-zinc-900", "focus:bg-white", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-950/70", "dark:text-zinc-200", "dark:focus:border-zinc-300", "dark:focus:bg-zinc-900", 3, "ngModelChange", "ngModel"], ["role", "group", 1, "inline-flex", "shrink-0", "items-center", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-100/80", "p-1", "dark:border-zinc-700", "dark:bg-zinc-950"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "px-2.5", "py-1.5", "text-xs", "font-semibold", "transition-all", 3, "click", "ngClass"], [1, "mt-3", "flex", "flex-wrap", "items-center", "justify-between", "gap-2.5", "border-t", "border-zinc-100", "pt-3", "dark:border-zinc-800/80"], [1, "flex", "flex-wrap", "items-center", "gap-1.5"], ["type", "button", 1, "inline-flex", "items-center", "rounded-full", "px-3", "py-1", "text-xs", "font-medium", "transition-all", 3, "ngClass"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "ml-1", "w-64"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-full", "px-2.5", "py-1", "text-xs", "font-medium", "transition-all", 3, "click", "ngClass"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", 3, "ngClass"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100", "px-2.5", "py-1", "text-xs", "font-medium", "text-zinc-700", "transition-colors", "hover:bg-zinc-200", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200", "dark:hover:bg-zinc-700"], ["role", "alert", 1, "flex", "items-center", "gap-3", "rounded-2xl", "border", "border-rose-200/90", "bg-gradient-to-r", "from-rose-50", "via-white", "to-indigo-50/70", "p-4", "text-sm", "text-rose-950", "dark:border-rose-900/60", "dark:from-rose-950/55", "dark:via-zinc-900/90", "dark:to-indigo-950/40", "dark:text-rose-100"], [1, "flex", "flex-col", "items-center", "justify-center", "rounded-2xl", "border", "border-dashed", "border-zinc-300/90", "bg-white", "px-6", "py-16", "text-center", "shadow-xs", "dark:border-zinc-700", "dark:bg-zinc-900/60"], [1, "hidden", "flex-col", "gap-4", "self-start", "pb-16", "lg:sticky", "lg:top-6", "lg:flex"], [1, "rounded-xl", "border", "border-zinc-200/85", "bg-white", "p-5", "dark:border-zinc-800", "dark:bg-zinc-900/90", 2, "box-shadow", "0 1px 2px rgba(15, 23, 42, 0.03)"], [1, "flex", "items-center", "justify-between"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "font-mono", "text-xs", "font-medium", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-4", "flex", "items-center", "gap-4"], [1, "relative", "flex", "h-20", "w-20", "shrink-0", "items-center", "justify-center"], ["viewBox", "0 0 96 96", "aria-hidden", "true", 1, "h-20", "w-20", "-rotate-90"], ["cx", "48", "cy", "48", "fill", "none", "stroke", "currentColor", "stroke-width", "5.5", 1, "text-zinc-100", "dark:text-zinc-800"], ["cx", "48", "cy", "48", "fill", "none", "stroke", "currentColor", "stroke-width", "5.5", "stroke-linecap", "round", 1, "radial-ring-progress", "text-zinc-900", "dark:text-zinc-100"], [1, "absolute", "inset-0", "flex", "flex-col", "items-center", "justify-center"], [1, "text-lg", "font-semibold", "tabular-nums", "text-zinc-900", "dark:text-white"], [1, "min-w-0", "flex-1"], [1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-1", "text-xs", "leading-relaxed", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-5", "grid", "grid-cols-2", "gap-2.5"], ["type", "button", 1, "group", "flex", "flex-col", "rounded-xl", "border", "bg-zinc-50/70", "p-3", "text-left", "transition-colors", "hover:bg-white", "dark:bg-zinc-950/60", "dark:hover:bg-zinc-800/70", 3, "click", "ngClass"], ["role", "region", 1, "fixed", "bottom-6", "left-1/2", "z-40", "flex", "-translate-x-1/2", "flex-wrap", "items-center", "gap-2", "rounded-xl", "border", "border-zinc-700/80", "bg-zinc-900/95", "px-4", "py-2.5", "text-xs", "font-medium", "text-white", "shadow-2xl", "backdrop-blur-md", "dark:border-zinc-700", "dark:bg-zinc-900/95"], ["id", "scans-delete-dialog", "aria-labelledby", "scans-delete-title", "closedby", "any", 1, "scans-dialog", 3, "close", "pointerdown", "pointerup"], [1, "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/90", "bg-white", "shadow-2xl", "dark:border-zinc-700", "dark:bg-zinc-900"], ["routerLink", "/smart-business/projects", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], ["type", "button", "role", "tab", 1, "scans-tab", 3, "click"], [1, "inline-flex", "min-w-[20px]", "items-center", "justify-center", "rounded-full", "px-1.5", "py-0.5", "text-[11px]", "font-semibold", "tabular-nums", "transition-colors", 3, "ngClass"], ["type", "button", 1, "absolute", "right-2.5", "top-1/2", "inline-flex", "h-5", "w-5", "-translate-y-1/2", "items-center", "justify-center", "rounded-full", "text-zinc-400", "hover:bg-zinc-200/80", "hover:text-zinc-700", "dark:hover:bg-zinc-700", "dark:hover:text-zinc-200", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], ["type", "button", 1, "inline-flex", "items-center", "rounded-full", "px-3", "py-1", "text-xs", "font-medium", "transition-all", 3, "click", "ngClass"], [3, "rangePicker"], ["matStartDate", "", 3, "dateChange", "formControl", "placeholder"], ["matEndDate", "", 3, "dateChange", "formControl", "placeholder"], ["matIconSuffix", "", 3, "for"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100", "px-2.5", "py-1", "text-xs", "font-medium", "text-zinc-700", "transition-colors", "hover:bg-zinc-200", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200", "dark:hover:bg-zinc-700", 3, "click"], [1, "flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-xl", "bg-rose-600", "text-white"], [1, "!h-4.5", "!w-4.5", "!text-[18px]", "!text-white"], [1, "font-medium"], [1, "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-4", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "grid", "grid-cols-1", "gap-4", "sm:grid-cols-2", "xl:grid-cols-3"], [1, "flex", "flex-col", "gap-3"], [1, "flex", "items-center", "gap-4", "border-b", "border-zinc-100", "pb-3", "last:border-none", "last:pb-0", "dark:border-zinc-800"], [1, "scans-skeleton", "h-9", "w-12", "shrink-0", "rounded-lg"], [1, "flex", "flex-1", "flex-col", "gap-1.5"], [1, "scans-skeleton", "h-3.5", "w-44", "rounded-md"], [1, "scans-skeleton", "h-3", "w-28", "rounded-md"], [1, "scans-skeleton", "hidden", "h-6", "w-24", "rounded-full", "sm:block"], [1, "scans-skeleton", "hidden", "h-3", "w-24", "rounded-full", "md:block"], [1, "scans-skeleton", "hidden", "h-3.5", "w-20", "rounded-md", "lg:block"], [1, "flex", "flex-col", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-4", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "scans-skeleton", "h-5", "w-20", "rounded-full"], [1, "scans-skeleton", "h-5", "w-14", "rounded-full"], [1, "scans-skeleton", "mt-3", "aspect-[16/10]", "w-full", "rounded-xl"], [1, "scans-skeleton", "mt-3.5", "h-4", "w-3/4", "rounded-md"], [1, "scans-skeleton", "mt-2", "h-3", "w-1/2", "rounded-md"], [1, "mt-4", "flex", "justify-between", "border-t", "border-zinc-100", "pt-3", "dark:border-zinc-800"], [1, "scans-skeleton", "h-2", "w-24", "rounded-full"], [1, "scans-skeleton", "h-3", "w-16", "rounded-md"], [1, "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-2xl", "border", "border-zinc-200/90", "bg-zinc-50", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], [1, "!h-6", "!w-6", 3, "svgIcon"], [1, "mt-4", "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-1", "max-w-md", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-5", "flex", "items-center", "gap-2"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-white", "dark:text-zinc-900", "dark:hover:bg-zinc-100"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-white", "dark:text-zinc-900", "dark:hover:bg-zinc-100", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"], [1, "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "px-4", "py-3", "text-xs", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "flex", "flex-wrap", "items-center", "gap-3", "text-zinc-500", "dark:text-zinc-400"], [1, "tabular-nums"], [1, "inline-flex", "items-center", "gap-2"], [1, "relative"], ["name", "pageSize", 1, "scans-select", "rounded-lg", "border", "border-zinc-200", "bg-zinc-50", "py-1", "pl-2.5", "pr-7", "text-xs", "font-semibold", "text-zinc-800", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200", 3, "ngModelChange", "ngModel"], [1, "scans-select-chevron", "pointer-events-none", "absolute", "right-1.5", "top-1/2", "!h-3.5", "!w-3.5", "-translate-y-1/2", "!text-[14px]", "text-zinc-400"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "border", "border-zinc-200", "bg-white", "px-2.5", "py-1.5", "font-medium", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "disabled:cursor-not-allowed", "disabled:opacity-40", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click", "disabled"], [1, "px-2", "font-semibold", "tabular-nums", "text-zinc-700", "dark:text-zinc-300"], ["tabindex", "0", "role", "region", "aria-labelledby", "scans-table-caption", 1, "scans-table-wrap"], [1, "scans-table"], ["id", "scans-table-caption", 1, "sr-only"], ["scope", "col", 1, "w-9", "pr-0"], ["type", "checkbox", 1, "scans-checkbox", "h-4", "w-4", "cursor-pointer", "rounded", "border", "border-zinc-300", "bg-white", "dark:border-zinc-600", "dark:bg-zinc-900", 3, "change", "checked", "indeterminate"], ["scope", "col"], ["type", "button", "aria-description", "Sortable", 1, "sort-btn", 3, "click"], ["aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "!text-[14px]"], ["scope", "col", 1, "hidden", "md:table-cell", "lg:hidden", "min-[1560px]:table-cell"], ["scope", "col", 1, "w-10", "text-right"], [1, "sr-only"], [1, "scans-row", 3, "is-selected", "ngClass"], [1, "scans-row", 3, "click", "dblclick", "ngClass"], [1, "scans-select-cell", "w-9", "pr-0"], ["type", "checkbox", 1, "scans-checkbox", "h-4", "w-4", "cursor-pointer", "rounded", "border", "border-zinc-300", "bg-white", "dark:border-zinc-600", "dark:bg-zinc-900", 3, "click", "change", "checked"], [1, "scans-doc-cell"], [1, "flex", "min-w-0", "items-center", "gap-3"], [1, "relative", "shrink-0"], ["loading", "lazy", "decoding", "async", 1, "h-10", "w-14", "rounded-lg", "border", "border-zinc-200/80", "object-cover", "dark:border-zinc-700", 3, "src", "alt"], [1, "flex", "h-10", "w-14", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/90", "bg-zinc-100", "text-zinc-500", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-400", 3, "matTooltip"], [1, "flex", "h-10", "w-14", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/80", "bg-zinc-50", "text-zinc-400", "dark:border-zinc-700", "dark:bg-zinc-800/80", "dark:text-zinc-500"], ["aria-hidden", "true", 1, "absolute", "-bottom-0.5", "-right-0.5", "h-2.5", "w-2.5", "rounded-full", "ring-2", "ring-white", "dark:ring-zinc-900", 3, "ngClass"], [1, "block", "max-w-[185px]", "truncate", "text-sm", "font-semibold", "text-zinc-900", "underline-offset-2", "hover:underline", "dark:text-white", 3, "routerLink"], [1, "mt-0.5", "flex", "flex-wrap", "items-center", "gap-1.5", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "inline-flex", "items-center", "rounded", "bg-zinc-100", "px-1.5", "py-0.5", "font-mono", "text-[10px]", "font-semibold", "text-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-300"], [1, "max-w-[130px]", "truncate", "font-mono", "text-[11px]", "tabular-nums"], [1, "hidden", "text-[11px]", "text-zinc-400", "lg:inline", "min-[1560px]:hidden"], [1, "flex", "flex-col", "items-start", "gap-1"], [1, "flex", "flex-wrap", "items-center", "gap-1"], [1, "inline-flex", "items-center", "gap-1.5", "whitespace-nowrap", "rounded-full", "px-2.5", "py-0.5", "text-xs", "font-semibold", 3, "ngClass"], [1, "h-1.5", "w-1.5", "rounded-full", 3, "ngClass"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "px-2", "py-0.5", "text-[10px]", "font-semibold", "tabular-nums", 3, "ngClass"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "px-2", "py-0.5", "text-[10px]", "font-medium", 3, "ngClass", "matTooltip"], [1, "flex", "min-w-[100px]", "flex-col", "gap-1.5", 3, "matTooltip"], [1, "flex", "items-center", "gap-2"], ["aria-hidden", "true", 1, "grid", "flex-1", "grid-cols-3", "gap-1"], [1, "h-1.5", "rounded-full", "transition-colors", 3, "ngClass"], [1, "w-8", "text-right", "text-xs", "font-semibold", "tabular-nums", "text-zinc-700", "dark:text-zinc-300"], [1, "flex", "items-center", "gap-2", "text-[11px]", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "hidden", "md:table-cell", "lg:hidden", "min-[1560px]:table-cell"], [1, "text-xs", "font-medium", "text-zinc-800", "dark:text-zinc-200"], [1, "rounded-md", "bg-zinc-100", "px-1.5", "py-0.5", "text-[10px]", "font-medium", "text-zinc-600", "dark:bg-zinc-800", "dark:text-zinc-400"], [1, "whitespace-nowrap", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "tabular-nums", 3, "title"], [1, "text-right"], [1, "inline-flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "text-zinc-400", "transition-colors", "hover:bg-zinc-100", "hover:text-zinc-900", "dark:text-zinc-500", "dark:hover:bg-zinc-800", "dark:hover:text-white", 3, "routerLink"], ["loading", "lazy", "decoding", "async", 1, "h-10", "w-14", "rounded-lg", "border", "border-zinc-200/80", "object-cover", "dark:border-zinc-700", 3, "error", "src", "alt"], [1, "!h-4.5", "!w-4.5", 3, "svgIcon"], [1, "inline-flex", "items-center", "gap-1", "rounded-md", "px-1.5", "py-0.5", "text-[10px]", "font-semibold", 3, "ngClass"], [1, "!h-3", "!w-3", "!text-[11px]"], [1, "group", "relative", "flex", "cursor-pointer", "flex-col", "rounded-2xl", "border", "bg-white", "p-4", "shadow-xs", "transition-all", "hover:-translate-y-0.5", "hover:shadow-md", "dark:bg-zinc-900/90", 3, "ngClass"], [1, "group", "relative", "flex", "cursor-pointer", "flex-col", "rounded-2xl", "border", "bg-white", "p-4", "shadow-xs", "transition-all", "hover:-translate-y-0.5", "hover:shadow-md", "dark:bg-zinc-900/90", 3, "click", "dblclick", "ngClass"], [1, "flex", "items-center", "justify-between", "gap-2"], [1, "flex", "min-w-0", "flex-wrap", "items-center", "gap-1.5"], ["type", "checkbox", 1, "scans-checkbox", "h-4", "w-4", "shrink-0", "cursor-pointer", "rounded", "border", "border-zinc-300", "bg-white", "dark:border-zinc-600", "dark:bg-zinc-900", 3, "click", "change", "checked"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", 3, "ngClass"], [1, "inline-flex", "h-7", "w-7", "shrink-0", "items-center", "justify-center", "rounded-lg", "text-zinc-400", "transition-colors", "hover:bg-zinc-100", "hover:text-zinc-900", "dark:hover:bg-zinc-800", "dark:hover:text-white", 3, "routerLink"], [1, "mt-3", "aspect-[16/10]", "overflow-hidden", "rounded-xl", "border", "border-zinc-200/75", "bg-zinc-100", "dark:border-zinc-800", "dark:bg-zinc-950"], ["loading", "lazy", "decoding", "async", 1, "h-full", "w-full", "object-cover", "transition-transform", "duration-300", "group-hover:scale-[1.02]", 3, "src", "alt"], [1, "flex", "h-full", "flex-col", "items-center", "justify-center", "p-4", "text-center"], [1, "mt-3.5", "min-w-0", "flex-1"], [1, "inline-flex", "items-center", "rounded", "bg-zinc-100", "px-1.5", "py-0.5", "font-mono", "text-[11px]", "font-semibold", "text-zinc-800", "dark:bg-zinc-800", "dark:text-zinc-200"], [1, "truncate", "text-[11px]", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-2", "block", "truncate", "text-sm", "font-semibold", "text-zinc-900", "underline-offset-2", "hover:underline", "dark:text-white", 3, "routerLink"], [1, "mt-0.5", "truncate", "font-mono", "text-xs", "tabular-nums", "text-zinc-500", "dark:text-zinc-400", 3, "title"], [1, "mt-2.5", "flex", "flex-wrap", "items-center", "gap-1"], [1, "mt-3.5", "flex", "items-center", "justify-between", "gap-3", "border-t", "border-zinc-100", "pt-3", "dark:border-zinc-800"], [1, "flex", "flex-1", "items-center", "gap-2", 3, "matTooltip"], ["aria-hidden", "true", 1, "grid", "max-w-[84px]", "flex-1", "grid-cols-3", "gap-1"], [1, "h-1.5", "rounded-full", 3, "ngClass"], [1, "text-[11px]", "font-semibold", "tabular-nums", "text-zinc-600", "dark:text-zinc-400"], [1, "shrink-0", "text-[11px]", "font-medium", "tabular-nums", "text-zinc-400", "dark:text-zinc-500", 3, "title"], ["loading", "lazy", "decoding", "async", 1, "h-full", "w-full", "object-cover", "transition-transform", "duration-300", "group-hover:scale-[1.02]", 3, "error", "src", "alt"], [1, "mb-2", "flex", "h-10", "w-10", "items-center", "justify-center", "rounded-full", "border", "border-zinc-200", "bg-white", "text-zinc-600", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-300"], [1, "!h-5", "!w-5", 3, "svgIcon"], [1, "text-xs", "font-semibold", "text-zinc-700", "dark:text-zinc-200"], [1, "mt-0.5", "text-[11px]", "text-zinc-500", "dark:text-zinc-400"], [1, "mb-2", "flex", "h-10", "w-10", "items-center", "justify-center", "rounded-full", "border", "border-zinc-200", "bg-white", "text-zinc-500", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-400"], [1, "!h-5", "!w-5"], [1, "mb-2", "flex", "h-10", "w-10", "items-center", "justify-center", "rounded-full", "border", "border-zinc-200", "bg-white", "text-zinc-400", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-500"], [1, "text-[11px]", "text-zinc-500", "dark:text-zinc-400"], [1, "inline-flex", "items-center", "gap-1", "rounded-md", "px-1.5", "py-0.5", "text-[10px]", "font-medium", 3, "ngClass", "matTooltip"], [1, "text-[10px]", "font-bold", "uppercase", "tracking-widest", "text-zinc-400", "dark:text-zinc-500"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-md", "bg-zinc-100", "px-2", "py-0.5", "font-mono", "text-[10px]", "font-semibold", "text-zinc-600", "transition-colors", "hover:bg-zinc-200", "dark:bg-zinc-800", "dark:text-zinc-300", "dark:hover:bg-zinc-700", 3, "click", "matTooltip"], [1, "!h-3", "!w-3", "!text-[12px]"], [1, "relative", "mt-3", "aspect-[16/10]", "overflow-hidden", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-100", "dark:border-zinc-800", "dark:bg-zinc-950"], [1, "block", "h-full", "w-full", 3, "routerLink"], [1, "flex", "h-full", "flex-col", "items-center", "justify-center", "p-3", "text-center"], [1, "absolute", "bottom-2", "right-2", "inline-flex", "rounded-lg", "border", "border-zinc-200/90", "bg-white/95", "p-0.5", "text-[10px]", "font-semibold", "shadow-sm", "backdrop-blur-sm", "dark:border-zinc-700", "dark:bg-zinc-900/95"], [1, "mt-3.5"], [1, "truncate", "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-0.5", "truncate", "font-mono", "text-xs", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-3", "flex", "flex-wrap", "items-center", "gap-1.5"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "px-2", "py-0.5", "text-[10px]", "font-medium", 3, "ngClass"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-50", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-100", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200", 3, "routerLink"], [1, "mt-3.5", "rounded-xl", "bg-zinc-50/90", "p-3", "dark:bg-zinc-950/70"], [1, "mt-3.5", "flex", "flex-col", "gap-1.5", "border-t", "border-zinc-100", "pt-3", "dark:border-zinc-800/80"], [1, "flex", "items-center", "justify-between", "text-xs"], [1, "mt-4", "flex", "flex-col", "gap-2", "border-t", "border-zinc-100", "pt-3.5", "dark:border-zinc-800/80"], [1, "inline-flex", "w-full", "items-center", "justify-center", "gap-2", "rounded-lg", "bg-zinc-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "routerLink"], ["type", "button", 1, "inline-flex", "w-full", "items-center", "justify-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-1.5", "text-[11px]", "font-medium", "text-zinc-600", "transition-colors", "hover:border-rose-300", "hover:bg-rose-50/50", "hover:text-rose-700", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-300", "dark:hover:border-rose-800", "dark:hover:bg-rose-950/30", "dark:hover:text-rose-400"], [1, "mt-1", "flex", "items-center", "justify-center", "gap-2", "text-[10px]", "text-zinc-400", "dark:text-zinc-500"], [1, "inline-flex", "items-center", "gap-1"], [1, "rounded", "border", "border-zinc-200", "bg-zinc-50", "px-1", "py-0.5", "font-mono", "text-[9px]", "dark:border-zinc-700", "dark:bg-zinc-800"], [1, "h-full", "w-full", "object-cover", "transition-opacity", "hover:opacity-95", 3, "error", "src", "alt"], [1, "!h-7", "!w-7", "text-zinc-400", 3, "svgIcon"], [1, "mt-1.5", "text-[11px]", "font-medium", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "rounded-md", "px-2", "py-0.5", "transition-colors", 3, "click", "ngClass"], [1, "flex", "items-center", "justify-between", "text-[11px]"], [1, "font-medium", "text-zinc-500", "dark:text-zinc-400"], [1, "font-semibold", "tabular-nums", 3, "ngClass"], [1, "mt-1.5", "h-1.5", "overflow-hidden", "rounded-full", "bg-zinc-200", "dark:bg-zinc-800"], [1, "h-full", "rounded-full", 3, "ngClass"], [1, "mt-2", "line-clamp-2", "text-[11px]", "leading-relaxed", "text-zinc-600", "dark:text-zinc-400"], [1, "font-medium", "text-zinc-600", "dark:text-zinc-300"], [1, "inline-flex", "items-center", "gap-1", "text-[11px]", "font-medium", 3, "ngClass"], [1, "!h-3.5", "!w-3.5", "!text-[13px]"], ["type", "button", 1, "inline-flex", "w-full", "items-center", "justify-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-1.5", "text-[11px]", "font-medium", "text-zinc-600", "transition-colors", "hover:border-rose-300", "hover:bg-rose-50/50", "hover:text-rose-700", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-300", "dark:hover:border-rose-800", "dark:hover:bg-rose-950/30", "dark:hover:text-rose-400", 3, "click"], [1, "inline-flex", "items-center", "gap-1.5", "pr-1", "font-semibold", "tabular-nums"], [1, "flex", "h-5", "min-w-[20px]", "items-center", "justify-center", "rounded-full", "bg-white", "px-1.5", "text-[11px]", "font-bold", "text-zinc-900"], ["aria-hidden", "true", 1, "h-4", "w-px", "bg-zinc-700"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "bg-white/10", "px-3", "py-1.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-white/20", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "!text-white"], ["type", "button", 1, "inline-flex", "h-7", "w-7", "items-center", "justify-center", "rounded-lg", "text-zinc-400", "transition-colors", "hover:bg-white/10", "hover:text-white", 3, "click"], [1, "flex", "items-start", "justify-between", "gap-3", "border-b", "border-zinc-100", "bg-white", "px-5", "py-4", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "flex", "items-center", "gap-3"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-rose-200/90", "bg-rose-50", "text-rose-600", "dark:border-rose-900/60", "dark:bg-rose-950/40", "dark:text-rose-400"], [1, "!h-5", "!w-5", "!text-[18px]"], ["id", "scans-delete-title", 1, "text-base", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "inline-flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "text-zinc-400", "transition-colors", "hover:bg-zinc-100", "hover:text-zinc-700", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-200", 3, "click"], [1, "!h-4.5", "!w-4.5", "!text-[18px]"], [1, "p-5"], [1, "text-xs", "leading-relaxed", "text-zinc-600", "dark:text-zinc-300"], ["role", "alert", 1, "mt-2.5", "text-xs", "font-medium", "text-rose-600", "dark:text-rose-400"], [1, "mt-5", "flex", "items-center", "justify-end", "gap-2"], ["type", "button", "autofocus", "", 1, "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-4", "py-2", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200", "dark:hover:bg-zinc-700", 3, "click", "disabled"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "bg-rose-600", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "shadow-xs", "transition-colors", "hover:bg-rose-500", "disabled:opacity-50", 3, "click", "disabled"]], template: function ScanListComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 3)(1, "header", 4)(2, "div", 5)(3, "nav", 6)(4, "a", 7);
        \u0275\u0275text(5, " Verifik ");
        \u0275\u0275elementEnd();
        \u0275\u0275element(6, "mat-icon", 8);
        \u0275\u0275template(7, ScanListComponent_Conditional_7_Template, 7, 7)(8, ScanListComponent_Conditional_8_Template, 3, 3, "span", 9);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "div", 10)(10, "div", 11)(11, "div", 12)(12, "h1", 13);
        \u0275\u0275text(13);
        \u0275\u0275pipe(14, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275template(15, ScanListComponent_Conditional_15_Template, 2, 1, "span", 14);
        \u0275\u0275element(16, "verifik-docs-link", 15);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "p", 16);
        \u0275\u0275text(18);
        \u0275\u0275pipe(19, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(20, "div", 17);
        \u0275\u0275pipe(21, "transloco");
        \u0275\u0275elementStart(22, "div", 18);
        \u0275\u0275pipe(23, "transloco");
        \u0275\u0275elementStart(24, "button", 19);
        \u0275\u0275pipe(25, "transloco");
        \u0275\u0275listener("click", function ScanListComponent_Template_button_click_24_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.toggleLiveRefresh());
        });
        \u0275\u0275element(26, "span", 20);
        \u0275\u0275elementStart(27, "span");
        \u0275\u0275text(28);
        \u0275\u0275pipe(29, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(30, "button", 21);
        \u0275\u0275pipe(31, "transloco");
        \u0275\u0275pipe(32, "transloco");
        \u0275\u0275listener("click", function ScanListComponent_Template_button_click_30_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.refreshNow());
        });
        \u0275\u0275elementStart(33, "mat-icon", 22);
        \u0275\u0275text(34, "refresh");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(35, "button", 23);
        \u0275\u0275listener("click", function ScanListComponent_Template_button_click_35_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.exportFilteredCsv());
        });
        \u0275\u0275elementStart(36, "mat-icon", 22);
        \u0275\u0275text(37, "download");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(38, "span", 24);
        \u0275\u0275text(39);
        \u0275\u0275pipe(40, "transloco");
        \u0275\u0275pipe(41, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(42, "a", 25);
        \u0275\u0275element(43, "mat-icon", 26);
        \u0275\u0275elementStart(44, "span", 27);
        \u0275\u0275text(45);
        \u0275\u0275pipe(46, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(47, "button", 28);
        \u0275\u0275listener("click", function ScanListComponent_Template_button_click_47_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.goToNewScan());
        });
        \u0275\u0275element(48, "mat-icon", 29);
        \u0275\u0275elementStart(49, "span");
        \u0275\u0275text(50);
        \u0275\u0275pipe(51, "transloco");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(52, "div", 30);
        \u0275\u0275pipe(53, "transloco");
        \u0275\u0275repeaterCreate(54, ScanListComponent_For_55_Template, 7, 6, "button", 31, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(56, "div", 32);
        \u0275\u0275text(57);
        \u0275\u0275elementEnd();
        \u0275\u0275template(58, ScanListComponent_Conditional_58_Template, 5, 3, "div", 33);
        \u0275\u0275elementStart(59, "main", 34)(60, "div", 35)(61, "section", 36)(62, "div", 37)(63, "button", 38);
        \u0275\u0275listener("click", function ScanListComponent_Template_button_click_63_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onKpiTileClick("all"));
        });
        \u0275\u0275elementStart(64, "div", 39);
        \u0275\u0275element(65, "span", 40);
        \u0275\u0275elementStart(66, "span", 41);
        \u0275\u0275text(67);
        \u0275\u0275pipe(68, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(69, "span", 42);
        \u0275\u0275text(70);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(71, "button", 38);
        \u0275\u0275listener("click", function ScanListComponent_Template_button_click_71_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onKpiTileClick("ACTIVE"));
        });
        \u0275\u0275elementStart(72, "div", 39);
        \u0275\u0275element(73, "span", 43);
        \u0275\u0275elementStart(74, "span", 41);
        \u0275\u0275text(75);
        \u0275\u0275pipe(76, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(77, "span", 42);
        \u0275\u0275text(78);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(79, "button", 38);
        \u0275\u0275listener("click", function ScanListComponent_Template_button_click_79_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onKpiTileClick("ASSESSING"));
        });
        \u0275\u0275elementStart(80, "div", 39);
        \u0275\u0275element(81, "span", 44);
        \u0275\u0275elementStart(82, "span", 41);
        \u0275\u0275text(83);
        \u0275\u0275pipe(84, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(85, "span", 42);
        \u0275\u0275text(86);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(87, "button", 38);
        \u0275\u0275listener("click", function ScanListComponent_Template_button_click_87_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onKpiTileClick("FAILED"));
        });
        \u0275\u0275elementStart(88, "div", 39);
        \u0275\u0275element(89, "span", 45);
        \u0275\u0275elementStart(90, "span", 41);
        \u0275\u0275text(91);
        \u0275\u0275pipe(92, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(93, "span", 42);
        \u0275\u0275text(94);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(95, "div", 46)(96, "div", 12)(97, "div", 47)(98, "mat-icon", 48);
        \u0275\u0275text(99, " search ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(100, "input", 49, 0);
        \u0275\u0275pipe(102, "transloco");
        \u0275\u0275pipe(103, "transloco");
        \u0275\u0275listener("ngModelChange", function ScanListComponent_Template_input_ngModelChange_100_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onSearchModelChange($event));
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(104, ScanListComponent_Conditional_104_Template, 4, 3, "button", 50)(105, ScanListComponent_Conditional_105_Template, 2, 0, "kbd", 51);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(106, "div", 52)(107, "select", 53);
        \u0275\u0275pipe(108, "transloco");
        \u0275\u0275listener("ngModelChange", function ScanListComponent_Template_select_ngModelChange_107_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onDocumentTypeChange($event));
        });
        \u0275\u0275elementStart(109, "option", 54);
        \u0275\u0275text(110);
        \u0275\u0275pipe(111, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(112, ScanListComponent_For_113_Template, 2, 2, "option", 55, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(114, "mat-icon", 56);
        \u0275\u0275text(115, " expand_more ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(116, "div", 52)(117, "select", 57);
        \u0275\u0275pipe(118, "transloco");
        \u0275\u0275listener("ngModelChange", function ScanListComponent_Template_select_ngModelChange_117_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onCountryChange($event));
        });
        \u0275\u0275elementStart(119, "option", 54);
        \u0275\u0275text(120);
        \u0275\u0275pipe(121, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(122, ScanListComponent_For_123_Template, 2, 2, "option", 55, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(124, "mat-icon", 56);
        \u0275\u0275text(125, " expand_more ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(126, "div", 58);
        \u0275\u0275pipe(127, "transloco");
        \u0275\u0275elementStart(128, "button", 59);
        \u0275\u0275listener("click", function ScanListComponent_Template_button_click_128_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.setViewMode("table"));
        });
        \u0275\u0275elementStart(129, "mat-icon", 22);
        \u0275\u0275text(130, "table_rows");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(131, "span");
        \u0275\u0275text(132);
        \u0275\u0275pipe(133, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(134, "button", 59);
        \u0275\u0275listener("click", function ScanListComponent_Template_button_click_134_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.setViewMode("cards"));
        });
        \u0275\u0275elementStart(135, "mat-icon", 22);
        \u0275\u0275text(136, "grid_view");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(137, "span");
        \u0275\u0275text(138);
        \u0275\u0275pipe(139, "transloco");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(140, "div", 60)(141, "div", 61);
        \u0275\u0275repeaterCreate(142, ScanListComponent_For_143_Template, 3, 5, "button", 62, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275template(144, ScanListComponent_Conditional_144_Template, 12, 13, "mat-form-field", 63);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(145, "div", 61)(146, "button", 64);
        \u0275\u0275listener("click", function ScanListComponent_Template_button_click_146_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.toggleLivenessCheckedOnly());
        });
        \u0275\u0275elementStart(147, "mat-icon", 65);
        \u0275\u0275text(148, " verified_user ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(149, "span");
        \u0275\u0275text(150);
        \u0275\u0275pipe(151, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(152, "button", 64);
        \u0275\u0275listener("click", function ScanListComponent_Template_button_click_152_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.toggleFlaggedOnly());
        });
        \u0275\u0275elementStart(153, "mat-icon", 65);
        \u0275\u0275text(154, " flag ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(155, "span");
        \u0275\u0275text(156);
        \u0275\u0275pipe(157, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(158, ScanListComponent_Conditional_158_Template, 6, 4, "button", 66);
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(159, ScanListComponent_Conditional_159_Template, 6, 1, "div", 67)(160, ScanListComponent_Conditional_160_Template, 2, 1)(161, ScanListComponent_Conditional_161_Template, 10, 6, "div", 68)(162, ScanListComponent_Conditional_162_Template, 32, 23);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(163, "aside", 69)(164, "div", 70)(165, "div", 71)(166, "h2", 72);
        \u0275\u0275text(167);
        \u0275\u0275pipe(168, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(169, "span", 73);
        \u0275\u0275text(170);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(171, "div", 74)(172, "div", 75);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(173, "svg", 76);
        \u0275\u0275element(174, "circle", 77)(175, "circle", 78);
        \u0275\u0275elementEnd();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(176, "div", 79)(177, "span", 80);
        \u0275\u0275text(178);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(179, "div", 81)(180, "p", 82);
        \u0275\u0275text(181);
        \u0275\u0275pipe(182, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(183, "p", 83);
        \u0275\u0275text(184);
        \u0275\u0275pipe(185, "transloco");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(186, "div", 84)(187, "button", 85);
        \u0275\u0275listener("click", function ScanListComponent_Template_button_click_187_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onKpiTileClick("all"));
        });
        \u0275\u0275elementStart(188, "div", 39);
        \u0275\u0275element(189, "span", 40);
        \u0275\u0275elementStart(190, "span", 41);
        \u0275\u0275text(191);
        \u0275\u0275pipe(192, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(193, "span", 42);
        \u0275\u0275text(194);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(195, "button", 85);
        \u0275\u0275listener("click", function ScanListComponent_Template_button_click_195_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onKpiTileClick("ACTIVE"));
        });
        \u0275\u0275elementStart(196, "div", 39);
        \u0275\u0275element(197, "span", 43);
        \u0275\u0275elementStart(198, "span", 41);
        \u0275\u0275text(199);
        \u0275\u0275pipe(200, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(201, "span", 42);
        \u0275\u0275text(202);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(203, "button", 85);
        \u0275\u0275listener("click", function ScanListComponent_Template_button_click_203_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onKpiTileClick("ASSESSING"));
        });
        \u0275\u0275elementStart(204, "div", 39);
        \u0275\u0275element(205, "span", 44);
        \u0275\u0275elementStart(206, "span", 41);
        \u0275\u0275text(207);
        \u0275\u0275pipe(208, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(209, "span", 42);
        \u0275\u0275text(210);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(211, "button", 85);
        \u0275\u0275listener("click", function ScanListComponent_Template_button_click_211_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onKpiTileClick("FAILED"));
        });
        \u0275\u0275elementStart(212, "div", 39);
        \u0275\u0275element(213, "span", 45);
        \u0275\u0275elementStart(214, "span", 41);
        \u0275\u0275text(215);
        \u0275\u0275pipe(216, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(217, "span", 42);
        \u0275\u0275text(218);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275template(219, ScanListComponent_Conditional_219_Template, 59, 43, "div", 70);
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(220, ScanListComponent_Conditional_220_Template, 19, 13, "div", 86);
        \u0275\u0275elementStart(221, "dialog", 87, 1);
        \u0275\u0275listener("close", function ScanListComponent_Template_dialog_close_221_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onDeleteDialogClose());
        })("pointerdown", function ScanListComponent_Template_dialog_pointerdown_221_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onDeleteDialogPointerDown($event));
        })("pointerup", function ScanListComponent_Template_dialog_pointerup_221_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onDeleteDialogPointerUp($event));
        });
        \u0275\u0275template(223, ScanListComponent_Conditional_223_Template, 29, 20, "div", 88);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        let tmp_27_0;
        let tmp_92_0;
        let tmp_94_0;
        \u0275\u0275advance(6);
        \u0275\u0275property("svgIcon", "heroicons_solid:chevron-right");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isBusinessMode ? 7 : 8);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 91, ctx.isBusinessMode ? "smartScan.kybTitle" : "smartScan.title"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.metrics().total > 0 ? 15 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 93, ctx.isBusinessMode ? "smartScan.kybSubtitle" : "smartScan.subtitle"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(21, 95, "smartScan.list.commandToolbarLabel"));
        \u0275\u0275advance(2);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(23, 97, "smartScan.list.liveGroupLabel"));
        \u0275\u0275advance(2);
        \u0275\u0275property("title", \u0275\u0275pipeBind1(25, 99, "smartScan.list.liveTooltip"))("ngClass", ctx.liveRefresh() ? "border-zinc-300 bg-zinc-100 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" : "border-zinc-200/90 bg-white text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800");
        \u0275\u0275attribute("aria-pressed", ctx.liveRefresh());
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.liveRefresh() ? "animate-pulse bg-emerald-500" : "bg-zinc-300 dark:bg-zinc-600");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(29, 101, "smartScan.list.liveButton"));
        \u0275\u0275advance(2);
        \u0275\u0275property("title", \u0275\u0275pipeBind1(31, 103, "smartScan.list.refreshNow"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(32, 105, "smartScan.list.refreshNow"));
        \u0275\u0275advance(3);
        \u0275\u0275classProp("animate-spin", ctx.refreshing());
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.exportingCsv() || ctx.total() === 0);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", ctx.exportingCsv() ? \u0275\u0275pipeBind1(40, 107, "smartScan.list.exportingCsv") : \u0275\u0275pipeBind1(41, 109, "smartScan.list.exportCsv"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("routerLink", ctx.templatesRoute);
        \u0275\u0275advance();
        \u0275\u0275property("svgIcon", "heroicons_outline:squares-2x2");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(46, 111, "nav.document_templates"));
        \u0275\u0275advance(3);
        \u0275\u0275property("svgIcon", "heroicons_outline:plus");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(51, 113, "smartScan.newScan"));
        \u0275\u0275advance(2);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(53, 115, "smartScan.filterStatus"));
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.statusTabs);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.liveAnnouncement());
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_27_0 = ctx.toastMessage()) ? 58 : -1, tmp_27_0);
        \u0275\u0275advance(5);
        \u0275\u0275property("ngClass", ctx.statusFilter() === "all" ? "border-zinc-900 dark:border-zinc-100" : "border-zinc-200/85 dark:border-zinc-800");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(68, 117, "smartScan.list.kpiTotal"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.metrics().total, " ");
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.statusFilter() === "ACTIVE" ? "border-zinc-900 dark:border-zinc-100" : "border-zinc-200/85 dark:border-zinc-800");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(76, 119, "smartScan.list.kpiActive"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.metrics().active, " ");
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.statusFilter() === "ASSESSING" ? "border-zinc-900 dark:border-zinc-100" : "border-zinc-200/85 dark:border-zinc-800");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(84, 121, "smartScan.list.kpiReview"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.metrics().inReviewOrAssessing, " ");
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.statusFilter() === "FAILED" ? "border-zinc-900 dark:border-zinc-100" : "border-zinc-200/85 dark:border-zinc-800");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(92, 123, "smartScan.list.kpiFailed"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.metrics().failed, " ");
        \u0275\u0275advance(6);
        \u0275\u0275property("ngModel", ctx.searchInput())("placeholder", \u0275\u0275pipeBind1(102, 125, "smartScan.searchHistoryPlaceholder"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(103, 127, "smartScan.searchHistoryPlaceholder"));
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.searchInput() ? 104 : 105);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngModel", ctx.documentTypeFilter());
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(108, 129, "smartScan.filterDocumentType"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(111, 131, "smartScan.list.allDocTypes"));
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.documentTypeOptions());
        \u0275\u0275advance(5);
        \u0275\u0275property("ngModel", ctx.countryFilter());
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(118, 133, "smartScan.filterCountry"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(121, 135, "smartScan.list.allCountries"));
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.countryOptions());
        \u0275\u0275advance(4);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(127, 137, "smartScan.list.viewToggleLabel"));
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.viewMode() === "table" ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-white" : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200");
        \u0275\u0275attribute("aria-pressed", ctx.viewMode() === "table");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(133, 139, "smartScan.viewTable"));
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.viewMode() === "cards" ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-white" : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200");
        \u0275\u0275attribute("aria-pressed", ctx.viewMode() === "cards");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(139, 141, "smartScan.viewCards"));
        \u0275\u0275advance(4);
        \u0275\u0275repeater(ctx.datePresets);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.datePreset() === "custom" ? 144 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.livenessCheckedOnly() ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "border border-zinc-200/90 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-zinc-100");
        \u0275\u0275attribute("aria-pressed", ctx.livenessCheckedOnly());
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.livenessCheckedOnly() ? "!text-white dark:!text-zinc-900" : "");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(151, 143, "smartScan.list.filterLiveness"));
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.flaggedOnly() ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "border border-zinc-200/90 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-zinc-100");
        \u0275\u0275attribute("aria-pressed", ctx.flaggedOnly());
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.flaggedOnly() ? "!text-white dark:!text-zinc-900" : "");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(157, 145, "smartScan.list.filterFlagged"));
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.activeFilterCount() > 0 ? 158 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.error() ? 159 : ctx.loading() ? 160 : ctx.enrichedScans().length === 0 ? 161 : 162);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(168, 147, "smartScan.list.insightsTitle"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate2(" ", ctx.metrics().active, "/", ctx.metrics().total, " ");
        \u0275\u0275advance(4);
        \u0275\u0275attribute("r", ctx.ringRadius);
        \u0275\u0275advance();
        \u0275\u0275attribute("r", ctx.ringRadius)("stroke-dasharray", ctx.ringCircumference)("stroke-dashoffset", ctx.ringDashOffset());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.metrics().activeRatePercent, "% ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(182, 149, "smartScan.list.activeHeadline"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(185, 151, "smartScan.list.livenessSubcopy", \u0275\u0275pureFunction2(162, _c2, ctx.metrics().livenessChecked, ctx.metrics().livenessSpoof)), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("ngClass", ctx.statusFilter() === "all" ? "border-zinc-900 bg-white dark:border-zinc-100 dark:bg-zinc-900" : "border-zinc-200/80 hover:border-zinc-300 dark:border-zinc-800");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(192, 154, "smartScan.list.kpiTotal"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.metrics().total, " ");
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.statusFilter() === "ACTIVE" ? "border-zinc-900 bg-white dark:border-zinc-100 dark:bg-zinc-900" : "border-zinc-200/80 hover:border-zinc-300 dark:border-zinc-800");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(200, 156, "smartScan.list.kpiActive"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.metrics().active, " ");
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.statusFilter() === "ASSESSING" ? "border-zinc-900 bg-white dark:border-zinc-100 dark:bg-zinc-900" : "border-zinc-200/80 hover:border-zinc-300 dark:border-zinc-800");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(208, 158, "smartScan.list.kpiReview"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.metrics().inReviewOrAssessing, " ");
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.statusFilter() === "FAILED" ? "border-zinc-900 bg-white dark:border-zinc-100 dark:bg-zinc-900" : "border-zinc-200/80 hover:border-zinc-300 dark:border-zinc-800");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(216, 160, "smartScan.list.kpiFailed"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.metrics().failed, " ");
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_92_0 = ctx.selectedEnriched()) ? 219 : -1, tmp_92_0);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.selectedIds().size > 0 ? 220 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional((tmp_94_0 = ctx.deleteModalScan()) ? 223 : -1, tmp_94_0);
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
      TranslocoPipe,
      VerifikDocsLinkComponent
    ], styles: ['\n\n[_nghost-%COMP%] {\n  display: block;\n}\ninput.scans-checkbox[_ngcontent-%COMP%] {\n  accent-color: #18181b;\n  color-scheme: light;\n}\n.dark[_nghost-%COMP%]   input.scans-checkbox[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   input.scans-checkbox[_ngcontent-%COMP%] {\n  accent-color: #f4f4f5;\n  color-scheme: dark;\n}\nselect.scans-select[_ngcontent-%COMP%] {\n  appearance: none !important;\n  -webkit-appearance: none !important;\n  -moz-appearance: none !important;\n  background-image: none !important;\n}\nselect.scans-select[_ngcontent-%COMP%]::-ms-expand {\n  display: none;\n}\n@supports (appearance: base-select) {\n  select.scans-select[_ngcontent-%COMP%], \n   select.scans-select[_ngcontent-%COMP%]::picker(select) {\n    appearance: base-select !important;\n  }\n  select.scans-select[_ngcontent-%COMP%] {\n    display: inline-flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.5rem;\n    padding-inline-end: 0.75rem !important;\n  }\n  select.scans-select[_ngcontent-%COMP%]::picker-icon {\n    color: rgb(113, 113, 122);\n    font-size: 0.7rem;\n    margin-inline-start: auto;\n    transition: transform 150ms ease;\n  }\n  select.scans-select[_ngcontent-%COMP%]:open::picker-icon {\n    transform: rotate(180deg);\n  }\n  select.scans-select[_ngcontent-%COMP%]::picker(select) {\n    margin-block-start: 0.375rem;\n    padding: 0.35rem;\n    border-radius: 0.875rem;\n    border: 1px solid rgb(228, 228, 231);\n    background-color: #ffffff;\n    color: rgb(24, 24, 27);\n    box-shadow: 0 12px 28px -8px rgba(15, 23, 42, 0.16);\n  }\n  select.scans-select[_ngcontent-%COMP%]   option[_ngcontent-%COMP%] {\n    padding: 0.45rem 0.65rem;\n    border-radius: 0.5rem;\n    font-size: 0.8125rem;\n    font-weight: 500;\n    cursor: pointer;\n  }\n  select.scans-select[_ngcontent-%COMP%]   option[_ngcontent-%COMP%]:hover {\n    background-color: rgb(244, 244, 245);\n  }\n  select.scans-select[_ngcontent-%COMP%]   option[_ngcontent-%COMP%]:checked {\n    background-color: rgb(244, 244, 245);\n    color: rgb(24, 24, 27);\n    font-weight: 600;\n  }\n  select.scans-select[_ngcontent-%COMP%]   option[_ngcontent-%COMP%]::checkmark {\n    color: #18181b;\n    font-size: 0.75rem;\n  }\n  .scans-select-chevron[_ngcontent-%COMP%] {\n    display: none !important;\n  }\n  .dark[_nghost-%COMP%]   select.scans-select[_ngcontent-%COMP%]::picker(select), .dark   [_nghost-%COMP%]   select.scans-select[_ngcontent-%COMP%]::picker(select) {\n    border-color: rgb(63, 63, 70);\n    background-color: rgb(24, 24, 27);\n    color: rgb(250, 250, 250);\n    box-shadow: 0 14px 32px -8px rgba(0, 0, 0, 0.55);\n  }\n  .dark[_nghost-%COMP%]   select.scans-select[_ngcontent-%COMP%]   option[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   select.scans-select[_ngcontent-%COMP%]   option[_ngcontent-%COMP%]:hover {\n    background-color: rgb(39, 39, 42);\n  }\n  .dark[_nghost-%COMP%]   select.scans-select[_ngcontent-%COMP%]   option[_ngcontent-%COMP%]:checked, .dark   [_nghost-%COMP%]   select.scans-select[_ngcontent-%COMP%]   option[_ngcontent-%COMP%]:checked {\n    background-color: rgb(39, 39, 42);\n    color: rgb(250, 250, 250);\n  }\n  .dark[_nghost-%COMP%]   select.scans-select[_ngcontent-%COMP%]::picker-icon, .dark   [_nghost-%COMP%]   select.scans-select[_ngcontent-%COMP%]::picker-icon {\n    color: rgb(161, 161, 170);\n  }\n}\ndialog.scans-dialog[_ngcontent-%COMP%] {\n  padding: 0;\n  border: 0;\n  background: transparent;\n  max-width: min(92vw, 440px);\n  width: 100%;\n  margin: auto;\n  overflow: visible;\n}\ndialog.scans-dialog[_ngcontent-%COMP%]:modal {\n  overscroll-behavior: contain;\n}\ndialog.scans-dialog[_ngcontent-%COMP%]::backdrop {\n  background-color: rgba(15, 23, 42, 0.55);\n  backdrop-filter: blur(4px);\n  overflow: hidden;\n  overscroll-behavior: contain;\n}\n.scans-tablist[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: nowrap;\n  align-items: center;\n  gap: 0.25rem;\n  overflow-x: auto;\n  overscroll-behavior-x: contain;\n  scroll-padding-inline: 1rem;\n  scrollbar-width: none;\n  -webkit-overflow-scrolling: touch;\n}\n.scans-tablist[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.scans-tab[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex: 0 0 auto;\n  padding: 0.75rem 0.875rem;\n  font-size: 0.8125rem;\n  font-weight: 500;\n  line-height: 1.25;\n  white-space: nowrap;\n  color: rgb(113, 113, 122);\n  transition: color 150ms ease;\n  cursor: pointer;\n}\n.scans-tab[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  inset-inline: 0.5rem;\n  inset-block-end: 0;\n  block-size: 2px;\n  border-radius: 9999px;\n  background-color: transparent;\n  transition: background-color 150ms ease;\n}\n.scans-tab[_ngcontent-%COMP%]:hover {\n  color: rgb(24, 24, 27);\n}\n.scans-tab[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: -2px;\n  border-radius: 0.375rem;\n}\n.scans-tab[aria-selected=true][_ngcontent-%COMP%] {\n  color: rgb(24, 24, 27);\n  font-weight: 600;\n}\n.scans-tab[aria-selected=true][_ngcontent-%COMP%]::after {\n  background-color: #18181b;\n  border-block-end: 2px solid currentColor;\n}\n.dark[_nghost-%COMP%]   .scans-tab[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .scans-tab[_ngcontent-%COMP%] {\n  color: rgb(161, 161, 170);\n}\n.dark[_nghost-%COMP%]   .scans-tab[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .scans-tab[_ngcontent-%COMP%]:hover {\n  color: rgb(250, 250, 250);\n}\n.dark[_nghost-%COMP%]   .scans-tab[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .scans-tab[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #fafafa;\n}\n.dark[_nghost-%COMP%]   .scans-tab[aria-selected=true][_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .scans-tab[aria-selected=true][_ngcontent-%COMP%] {\n  color: rgb(255, 255, 255);\n}\n.dark[_nghost-%COMP%]   .scans-tab[aria-selected=true][_ngcontent-%COMP%]::after, .dark   [_nghost-%COMP%]   .scans-tab[aria-selected=true][_ngcontent-%COMP%]::after {\n  background-color: #fafafa;\n}\n.scans-table-wrap[_ngcontent-%COMP%] {\n  container-type: inline-size;\n  overflow-x: auto;\n  overscroll-behavior-x: contain;\n  max-height: 70vh;\n  overflow-y: auto;\n}\n.scans-table-wrap[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: -2px;\n}\n.scans-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: separate;\n  border-spacing: 0;\n  text-align: left;\n}\n.scans-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  position: sticky;\n  inset-block-start: 0;\n  z-index: 2;\n  padding: 0.65rem 0.55rem;\n  font-size: 0.6875rem;\n  font-weight: 600;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n  white-space: nowrap;\n  border-bottom: 1px solid rgba(228, 228, 231, 0.9);\n  background-color: rgba(250, 250, 250, 0.96);\n  backdrop-filter: blur(8px);\n  color: rgb(113, 113, 122);\n}\n.scans-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 0.7rem 0.55rem;\n  vertical-align: middle;\n  border-bottom: 1px solid rgb(244, 244, 245);\n}\n.scans-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.dark[_nghost-%COMP%]   .scans-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .scans-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  border-bottom-color: rgb(39, 39, 42);\n  background-color: rgba(24, 24, 27, 0.96);\n  color: rgb(161, 161, 170);\n}\n.dark[_nghost-%COMP%]   .scans-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .scans-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border-bottom-color: rgba(39, 39, 42, 0.75);\n}\n.sort-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.25rem;\n  font: inherit;\n  letter-spacing: inherit;\n  text-transform: inherit;\n  color: inherit;\n  background: transparent;\n  border: 0;\n  padding: 0.125rem 0.25rem;\n  margin-inline-start: -0.25rem;\n  border-radius: 0.375rem;\n  cursor: pointer;\n  transition: color 150ms ease, background-color 150ms ease;\n}\n.sort-btn[_ngcontent-%COMP%]:hover {\n  color: rgb(24, 24, 27);\n  background-color: rgba(228, 228, 231, 0.55);\n}\n.sort-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: 2px;\n}\n.dark[_nghost-%COMP%]   .sort-btn[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .sort-btn[_ngcontent-%COMP%]:hover {\n  color: rgb(250, 250, 250);\n  background-color: rgba(63, 63, 70, 0.6);\n}\n.scans-row[_ngcontent-%COMP%] {\n  transition: background-color 140ms ease;\n  cursor: pointer;\n}\n.scans-row.is-selected[_ngcontent-%COMP%] {\n  box-shadow: inset 2px 0 0 0 #18181b;\n}\n.dark[_nghost-%COMP%]   .scans-row.is-selected[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .scans-row.is-selected[_ngcontent-%COMP%] {\n  box-shadow: inset 2px 0 0 0 #fafafa;\n}\n@container (width < 680px) {\n  .scans-table-wrap[_ngcontent-%COMP%] {\n    max-height: none;\n  }\n  .scans-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\n    position: absolute;\n    width: 1px;\n    height: 1px;\n    padding: 0;\n    margin: -1px;\n    overflow: hidden;\n    clip: rect(0, 0, 0, 0);\n    white-space: nowrap;\n    border: 0;\n  }\n  .scans-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n    gap: 0.75rem;\n    padding: 0.75rem;\n  }\n  .scans-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n    display: block;\n    border-radius: 1rem;\n    border: 1px solid rgb(228, 228, 231);\n    padding: 0.875rem 1rem;\n    background-color: #ffffff;\n  }\n  .scans-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.75rem;\n    padding: 0.4rem 0;\n    border-bottom: 1px dashed rgb(244, 244, 245);\n    text-align: right;\n  }\n  .scans-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td.scans-select-cell[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .scans-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td.scans-doc-cell[_ngcontent-%COMP%] {\n    padding-top: 0;\n    padding-bottom: 0.65rem;\n    text-align: left;\n    justify-content: flex-start;\n  }\n  .scans-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td.scans-doc-cell[_ngcontent-%COMP%]::before {\n    display: none;\n  }\n  .scans-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]:last-child {\n    border-bottom: none;\n    padding-bottom: 0;\n  }\n  .scans-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]::before {\n    content: attr(data-label);\n    font-size: 0.6875rem;\n    font-weight: 600;\n    letter-spacing: 0.04em;\n    text-transform: uppercase;\n    color: rgb(113, 113, 122);\n    text-align: left;\n    flex-shrink: 0;\n  }\n  .dark[_nghost-%COMP%]   .scans-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .scans-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n    border-color: rgb(39, 39, 42);\n    background-color: rgba(24, 24, 27, 0.85);\n  }\n  .dark[_nghost-%COMP%]   .scans-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .scans-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n    border-bottom-color: rgba(39, 39, 42, 0.8);\n  }\n  .dark[_nghost-%COMP%]   .scans-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]::before, .dark   [_nghost-%COMP%]   .scans-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]::before {\n    color: rgb(161, 161, 170);\n  }\n}\n.radial-ring-progress[_ngcontent-%COMP%] {\n  transition: stroke-dashoffset 450ms cubic-bezier(0.22, 1, 0.36, 1);\n}\n.scans-skeleton[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      rgb(244, 244, 245) 25%,\n      rgba(228, 228, 231, 0.75) 50%,\n      rgb(244, 244, 245) 75%);\n  background-size: 200% 100%;\n  animation: _ngcontent-%COMP%_scans-shimmer 1.4s ease-in-out infinite;\n}\n.dark[_nghost-%COMP%]   .scans-skeleton[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .scans-skeleton[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      rgb(39, 39, 42) 25%,\n      rgba(63, 63, 70, 0.75) 50%,\n      rgb(39, 39, 42) 75%);\n  background-size: 200% 100%;\n}\n@keyframes _ngcontent-%COMP%_scans-shimmer {\n  0% {\n    background-position: 200% 0;\n  }\n  100% {\n    background-position: -200% 0;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .scans-skeleton[_ngcontent-%COMP%] {\n    animation: none;\n  }\n  .radial-ring-progress[_ngcontent-%COMP%] {\n    transition: none;\n  }\n}\n/*# sourceMappingURL=scan-list.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ScanListComponent, [{
    type: Component,
    args: [{ selector: "scan-list", standalone: true, imports: [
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
      TranslocoModule,
      VerifikDocsLinkComponent
    ], template: `<div class="flex min-h-screen min-w-0 flex-auto flex-col bg-[#FAFAFA] dark:bg-zinc-950">
    <!-- Top Command Header + Scrollable Status Tablist -->
    <header class="border-b border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div class="mx-auto max-w-[1480px] px-5 pt-5 md:px-7 md:pt-6">
            <!-- Breadcrumb -->
            <nav
                aria-label="Breadcrumb"
                class="flex flex-wrap items-center text-xs font-medium leading-none text-zinc-500 dark:text-zinc-400"
            >
                <a
                    routerLink="/chat"
                    class="cursor-pointer text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white"
                >
                    Verifik
                </a>
                <mat-icon class="icon-size-4 mx-1.5 text-zinc-400" [svgIcon]="'heroicons_solid:chevron-right'"></mat-icon>
                @if (isBusinessMode) {
                    <a
                        routerLink="/smart-business/projects"
                        class="cursor-pointer text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white"
                    >
                        {{ 'nav.smart_business' | transloco }}
                    </a>
                    <mat-icon class="icon-size-4 mx-1.5 text-zinc-400" [svgIcon]="'heroicons_solid:chevron-right'"></mat-icon>
                    <span class="font-semibold text-zinc-900 dark:text-white">{{ 'nav.smart_business_scan' | transloco }}</span>
                } @else {
                    <span class="font-semibold text-zinc-900 dark:text-white">{{ 'nav.smart_scan' | transloco }}</span>
                }
            </nav>

            <!-- Title + Command Toolbar Row -->
            <div class="mt-4 flex flex-wrap items-center justify-between gap-4 pb-4">
                <div class="min-w-0">
                    <div class="flex flex-wrap items-center gap-2.5">
                        <h1 class="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white md:text-2xl">
                            {{ (isBusinessMode ? 'smartScan.kybTitle' : 'smartScan.title') | transloco }}
                        </h1>
                        @if (metrics().total > 0) {
                            <span
                                class="inline-flex items-center rounded-full border border-zinc-200/90 bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                            >
                                {{ metrics().total }}
                            </span>
                        }
                        <verifik-docs-link topic="smartScan"></verifik-docs-link>
                    </div>
                    <p class="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm">
                        {{ (isBusinessMode ? 'smartScan.kybSubtitle' : 'smartScan.subtitle') | transloco }}
                    </p>
                </div>

                <!-- Command Actions Toolbar -->
                <div
                    role="toolbar"
                    [attr.aria-label]="'smartScan.list.commandToolbarLabel' | transloco"
                    class="flex flex-wrap items-center gap-2"
                >
                    <div role="group" [attr.aria-label]="'smartScan.list.liveGroupLabel' | transloco" class="flex items-center gap-1.5">
                        <!-- Live 30s Auto-Refresh Toggle -->
                        <button
                            type="button"
                            (click)="toggleLiveRefresh()"
                            [attr.aria-pressed]="liveRefresh()"
                            [title]="'smartScan.list.liveTooltip' | transloco"
                            class="inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all"
                            [ngClass]="
                                liveRefresh()
                                    ? 'border-zinc-300 bg-zinc-100 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100'
                                    : 'border-zinc-200/90 bg-white text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                            "
                        >
                            <span
                                class="h-2 w-2 rounded-full"
                                [ngClass]="liveRefresh() ? 'animate-pulse bg-emerald-500' : 'bg-zinc-300 dark:bg-zinc-600'"
                                aria-hidden="true"
                            ></span>
                            <span>{{ 'smartScan.list.liveButton' | transloco }}</span>
                        </button>

                        <!-- Manual Refresh -->
                        <button
                            type="button"
                            (click)="refreshNow()"
                            [attr.aria-label]="'smartScan.list.refreshNow' | transloco"
                            [title]="'smartScan.list.refreshNow' | transloco"
                            class="inline-flex h-[34px] w-[34px] items-center justify-center rounded-xl border border-zinc-200/90 bg-white text-zinc-600 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                        >
                            <mat-icon class="!h-4 !w-4 !text-[16px]" [class.animate-spin]="refreshing()">refresh</mat-icon>
                        </button>
                    </div>

                    <!-- Export CSV -->
                    <button
                        type="button"
                        (click)="exportFilteredCsv()"
                        [disabled]="exportingCsv() || total() === 0"
                        class="inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px]">download</mat-icon>
                        <span class="hidden sm:inline">
                            {{
                                exportingCsv()
                                    ? ('smartScan.list.exportingCsv' | transloco)
                                    : ('smartScan.list.exportCsv' | transloco)
                            }}
                        </span>
                    </button>

                    <!-- Document Templates -->
                    <a
                        [routerLink]="templatesRoute"
                        class="inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px]" [svgIcon]="'heroicons_outline:squares-2x2'"></mat-icon>
                        <span class="hidden md:inline">{{ 'nav.document_templates' | transloco }}</span>
                    </a>

                    <!-- Primary Obsidian CTA: + New Scan -->
                    <button
                        type="button"
                        (click)="goToNewScan()"
                        class="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900" [svgIcon]="'heroicons_outline:plus'"></mat-icon>
                        <span>{{ 'smartScan.newScan' | transloco }}</span>
                    </button>
                </div>
            </div>

            <!-- Single-Row Scrollable Status Filter Tablist (Modern Web Guidance \`tabs\`) -->
            <div
                role="tablist"
                [attr.aria-label]="'smartScan.filterStatus' | transloco"
                class="scans-tablist -mx-1 border-t border-zinc-100 px-1 dark:border-zinc-800/80"
            >
                @for (tab of statusTabs; track tab) {
                    @let count = tabCount(tab);
                    <button
                        type="button"
                        role="tab"
                        class="scans-tab"
                        [attr.aria-selected]="statusFilter() === tab"
                        (click)="onStatusChange(tab)"
                    >
                        <span>{{ tabLabelKey(tab) | transloco }}</span>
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
                    </button>
                }
            </div>
        </div>
    </header>

    <!-- Live region for screen-reader announcements -->
    <div role="status" aria-live="polite" class="sr-only">{{ liveAnnouncement() }}</div>

    <!-- Subtle Floating Action Toast -->
    @if (toastMessage(); as toast) {
        <div
            class="fixed right-6 top-20 z-50 flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold shadow-lg backdrop-blur-md"
            [ngClass]="
                toast.tone === 'error'
                    ? 'border-rose-200/90 bg-gradient-to-r from-rose-50 via-white to-indigo-50/70 text-rose-900 dark:border-rose-900/70 dark:from-rose-950/90 dark:via-zinc-900 dark:to-indigo-950/80 dark:text-rose-100'
                    : toast.tone === 'success'
                      ? 'border-emerald-200/90 bg-gradient-to-r from-emerald-50 via-teal-50/80 to-white text-emerald-950 dark:border-emerald-800/70 dark:from-emerald-950/90 dark:via-zinc-900 dark:to-teal-950/80 dark:text-emerald-100'
                      : 'border-indigo-200/90 bg-gradient-to-r from-indigo-50 via-blue-50/80 to-white text-indigo-950 dark:border-indigo-800/70 dark:from-indigo-950/90 dark:via-zinc-900 dark:to-blue-950/80 dark:text-indigo-100'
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
                <!-- Compact KPI Strip for screens < lg -->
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
                                {{ 'smartScan.list.kpiTotal' | transloco }}
                            </span>
                        </div>
                        <span class="mt-1.5 text-xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                            {{ metrics().total }}
                        </span>
                    </button>
                    <button
                        type="button"
                        (click)="onKpiTileClick('ACTIVE')"
                        class="flex flex-col rounded-xl border bg-white p-3 text-left transition-all dark:bg-zinc-900/90"
                        [ngClass]="statusFilter() === 'ACTIVE' ? 'border-zinc-900 dark:border-zinc-100' : 'border-zinc-200/85 dark:border-zinc-800'"
                    >
                        <div class="flex items-center gap-1.5">
                            <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                            <span class="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                {{ 'smartScan.list.kpiActive' | transloco }}
                            </span>
                        </div>
                        <span class="mt-1.5 text-xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                            {{ metrics().active }}
                        </span>
                    </button>
                    <button
                        type="button"
                        (click)="onKpiTileClick('ASSESSING')"
                        class="flex flex-col rounded-xl border bg-white p-3 text-left transition-all dark:bg-zinc-900/90"
                        [ngClass]="statusFilter() === 'ASSESSING' ? 'border-zinc-900 dark:border-zinc-100' : 'border-zinc-200/85 dark:border-zinc-800'"
                    >
                        <div class="flex items-center gap-1.5">
                            <span class="h-1.5 w-1.5 rounded-full bg-zinc-500"></span>
                            <span class="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                {{ 'smartScan.list.kpiReview' | transloco }}
                            </span>
                        </div>
                        <span class="mt-1.5 text-xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                            {{ metrics().inReviewOrAssessing }}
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
                                {{ 'smartScan.list.kpiFailed' | transloco }}
                            </span>
                        </div>
                        <span class="mt-1.5 text-xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                            {{ metrics().failed }}
                        </span>
                    </button>
                </div>

                <!-- Unified Filter & View Toolbar -->
                <div class="rounded-2xl border border-zinc-200/85 bg-white p-3.5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
                    <div class="flex flex-wrap items-center gap-2.5">
                        <!-- Search Input (\`/\` shortcut) -->
                        <div class="relative min-w-[210px] flex-1">
                            <mat-icon
                                class="pointer-events-none absolute left-3 top-1/2 !h-4.5 !w-4.5 -translate-y-1/2 !text-[18px] text-zinc-400 dark:text-zinc-500"
                            >
                                search
                            </mat-icon>
                            <input
                                #searchField
                                type="search"
                                [ngModel]="searchInput()"
                                (ngModelChange)="onSearchModelChange($event)"
                                [placeholder]="'smartScan.searchHistoryPlaceholder' | transloco"
                                [attr.aria-label]="'smartScan.searchHistoryPlaceholder' | transloco"
                                class="w-full rounded-xl border border-zinc-200/90 bg-zinc-50/70 py-2 pl-9 pr-12 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors focus:border-zinc-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950/70 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-zinc-300 dark:focus:bg-zinc-900"
                            />
                            @if (searchInput()) {
                                <button
                                    type="button"
                                    (click)="clearSearch()"
                                    [attr.aria-label]="'smartScan.list.clearFilters' | transloco"
                                    class="absolute right-2.5 top-1/2 inline-flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-200/80 hover:text-zinc-700 dark:hover:bg-zinc-700 dark:hover:text-zinc-200"
                                >
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">close</mat-icon>
                                </button>
                            } @else {
                                <kbd
                                    aria-hidden="true"
                                    class="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded-md border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-zinc-400 sm:inline-block dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-500"
                                >
                                    /
                                </kbd>
                            }
                        </div>

                        <!-- Document Type Select -->
                        <div class="relative w-full sm:w-40">
                            <select
                                name="documentTypeFilter"
                                [ngModel]="documentTypeFilter()"
                                (ngModelChange)="onDocumentTypeChange($event)"
                                [attr.aria-label]="'smartScan.filterDocumentType' | transloco"
                                class="scans-select w-full rounded-xl border border-zinc-200/90 bg-zinc-50/70 py-2 pl-3.5 pr-9 text-sm font-medium text-zinc-700 transition-colors focus:border-zinc-900 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-950/70 dark:text-zinc-200 dark:focus:border-zinc-300 dark:focus:bg-zinc-900"
                            >
                                <option value="all">{{ 'smartScan.list.allDocTypes' | transloco }}</option>
                                @for (docType of documentTypeOptions(); track docType) {
                                    <option [value]="docType">{{ docType }}</option>
                                }
                            </select>
                            <mat-icon
                                class="scans-select-chevron pointer-events-none absolute right-2.5 top-1/2 !h-4 !w-4 -translate-y-1/2 !text-[16px] text-zinc-400 dark:text-zinc-500"
                            >
                                expand_more
                            </mat-icon>
                        </div>

                        <!-- Country Select -->
                        <div class="relative w-full sm:w-40">
                            <select
                                name="countryFilter"
                                [ngModel]="countryFilter()"
                                (ngModelChange)="onCountryChange($event)"
                                [attr.aria-label]="'smartScan.filterCountry' | transloco"
                                class="scans-select w-full rounded-xl border border-zinc-200/90 bg-zinc-50/70 py-2 pl-3.5 pr-9 text-sm font-medium text-zinc-700 transition-colors focus:border-zinc-900 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-950/70 dark:text-zinc-200 dark:focus:border-zinc-300 dark:focus:bg-zinc-900"
                            >
                                <option value="all">{{ 'smartScan.list.allCountries' | transloco }}</option>
                                @for (opt of countryOptions(); track opt.label) {
                                    <option [value]="opt.label">{{ opt.label }}</option>
                                }
                            </select>
                            <mat-icon
                                class="scans-select-chevron pointer-events-none absolute right-2.5 top-1/2 !h-4 !w-4 -translate-y-1/2 !text-[16px] text-zinc-400 dark:text-zinc-500"
                            >
                                expand_more
                            </mat-icon>
                        </div>

                        <!-- Table | Cards Segmented Toggle -->
                        <div
                            role="group"
                            [attr.aria-label]="'smartScan.list.viewToggleLabel' | transloco"
                            class="inline-flex shrink-0 items-center rounded-xl border border-zinc-200/90 bg-zinc-100/80 p-1 dark:border-zinc-700 dark:bg-zinc-950"
                        >
                            <button
                                type="button"
                                (click)="setViewMode('table')"
                                [attr.aria-pressed]="viewMode() === 'table'"
                                class="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all"
                                [ngClass]="
                                    viewMode() === 'table'
                                        ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                                        : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200'
                                "
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px]">table_rows</mat-icon>
                                <span>{{ 'smartScan.viewTable' | transloco }}</span>
                            </button>
                            <button
                                type="button"
                                (click)="setViewMode('cards')"
                                [attr.aria-pressed]="viewMode() === 'cards'"
                                class="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all"
                                [ngClass]="
                                    viewMode() === 'cards'
                                        ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                                        : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200'
                                "
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px]">grid_view</mat-icon>
                                <span>{{ 'smartScan.viewCards' | transloco }}</span>
                            </button>
                        </div>
                    </div>

                    <!-- Second Row: Date Presets + Smart Quick Filter Chips + Clear -->
                    <div class="mt-3 flex flex-wrap items-center justify-between gap-2.5 border-t border-zinc-100 pt-3 dark:border-zinc-800/80">
                        <div class="flex flex-wrap items-center gap-1.5">
                            @for (preset of datePresets; track preset) {
                                <button
                                    type="button"
                                    (click)="onDatePresetChange(preset)"
                                    [attr.aria-pressed]="datePreset() === preset"
                                    class="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-all"
                                    [ngClass]="
                                        datePreset() === preset
                                            ? 'bg-zinc-900 text-white shadow-xs dark:bg-white dark:text-zinc-900'
                                            : 'bg-zinc-100/90 text-zinc-600 hover:bg-zinc-200/80 hover:text-zinc-900 dark:bg-zinc-800/90 dark:text-zinc-300 dark:hover:bg-zinc-700 dark:hover:text-white'
                                    "
                                >
                                    {{ 'smartEnrollProjects.datePreset.' + preset | transloco }}
                                </button>
                            }

                            @if (datePreset() === 'custom') {
                                <mat-form-field appearance="outline" class="ml-1 w-64" subscriptSizing="dynamic">
                                    <mat-label>{{ 'smartEnrollProjects.dateRange' | transloco }}</mat-label>
                                    <mat-date-range-input [rangePicker]="scanPicker">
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
                                    <mat-datepicker-toggle matIconSuffix [for]="scanPicker"></mat-datepicker-toggle>
                                    <mat-date-range-picker #scanPicker></mat-date-range-picker>
                                </mat-form-field>
                            }
                        </div>

                        <div class="flex flex-wrap items-center gap-1.5">
                            <!-- Document Liveness Checked Chip -->
                            <button
                                type="button"
                                (click)="toggleLivenessCheckedOnly()"
                                [attr.aria-pressed]="livenessCheckedOnly()"
                                class="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-all"
                                [ngClass]="
                                    livenessCheckedOnly()
                                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                        : 'border border-zinc-200/90 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-zinc-100'
                                "
                            >
                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" [ngClass]="livenessCheckedOnly() ? '!text-white dark:!text-zinc-900' : ''">
                                    verified_user
                                </mat-icon>
                                <span>{{ 'smartScan.list.filterLiveness' | transloco }}</span>
                            </button>

                            <!-- Flagged / Spoof Chip -->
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
                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" [ngClass]="flaggedOnly() ? '!text-white dark:!text-zinc-900' : ''">
                                    flag
                                </mat-icon>
                                <span>{{ 'smartScan.list.filterFlagged' | transloco }}</span>
                            </button>

                            @if (activeFilterCount() > 0) {
                                <button
                                    type="button"
                                    (click)="clearFilters()"
                                    class="inline-flex items-center gap-1 rounded-full border border-zinc-200/90 bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-200 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
                                >
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">filter_alt_off</mat-icon>
                                    <span>{{ 'smartScan.list.clearFilters' | transloco }} ({{ activeFilterCount() }})</span>
                                </button>
                            }
                        </div>
                    </div>
                </div>

                <!-- Error Banner (Layered rose-to-indigo gradient per AGENTS.md) -->
                @if (error()) {
                    <div
                        role="alert"
                        class="flex items-center gap-3 rounded-2xl border border-rose-200/90 bg-gradient-to-r from-rose-50 via-white to-indigo-50/70 p-4 text-sm text-rose-950 dark:border-rose-900/60 dark:from-rose-950/55 dark:via-zinc-900/90 dark:to-indigo-950/40 dark:text-rose-100"
                    >
                        <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white">
                            <mat-icon class="!h-4.5 !w-4.5 !text-[18px] !text-white">error_outline</mat-icon>
                        </div>
                        <span class="font-medium">{{ error() }}</span>
                    </div>
                } @else if (loading()) {
                    <!-- Shimmer Skeleton States -->
                    @if (viewMode() === 'table') {
                        <div class="overflow-hidden rounded-2xl border border-zinc-200/85 bg-white p-4 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
                            <div class="flex flex-col gap-3">
                                @for (idx of skeletonRows; track idx) {
                                    <div class="flex items-center gap-4 border-b border-zinc-100 pb-3 last:border-none last:pb-0 dark:border-zinc-800">
                                        <div class="scans-skeleton h-9 w-12 shrink-0 rounded-lg"></div>
                                        <div class="flex flex-1 flex-col gap-1.5">
                                            <div class="scans-skeleton h-3.5 w-44 rounded-md"></div>
                                            <div class="scans-skeleton h-3 w-28 rounded-md"></div>
                                        </div>
                                        <div class="scans-skeleton hidden h-6 w-24 rounded-full sm:block"></div>
                                        <div class="scans-skeleton hidden h-3 w-24 rounded-full md:block"></div>
                                        <div class="scans-skeleton hidden h-3.5 w-20 rounded-md lg:block"></div>
                                    </div>
                                }
                            </div>
                        </div>
                    } @else {
                        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                            @for (idx of skeletonRows; track idx) {
                                <div class="flex flex-col rounded-2xl border border-zinc-200/85 bg-white p-4 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
                                    <div class="flex items-center justify-between">
                                        <div class="scans-skeleton h-5 w-20 rounded-full"></div>
                                        <div class="scans-skeleton h-5 w-14 rounded-full"></div>
                                    </div>
                                    <div class="scans-skeleton mt-3 aspect-[16/10] w-full rounded-xl"></div>
                                    <div class="scans-skeleton mt-3.5 h-4 w-3/4 rounded-md"></div>
                                    <div class="scans-skeleton mt-2 h-3 w-1/2 rounded-md"></div>
                                    <div class="mt-4 flex justify-between border-t border-zinc-100 pt-3 dark:border-zinc-800">
                                        <div class="scans-skeleton h-2 w-24 rounded-full"></div>
                                        <div class="scans-skeleton h-3 w-16 rounded-md"></div>
                                    </div>
                                </div>
                            }
                        </div>
                    }
                } @else if (enrichedScans().length === 0) {
                    <!-- Empty State -->
                    <div
                        class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300/90 bg-white px-6 py-16 text-center shadow-xs dark:border-zinc-700 dark:bg-zinc-900/60"
                    >
                        <div
                            class="flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200/90 bg-zinc-50 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                        >
                            <mat-icon
                                class="!h-6 !w-6"
                                [svgIcon]="activeFilterCount() > 0 ? 'heroicons_outline:magnifying-glass' : 'heroicons_outline:document-magnifying-glass'"
                            ></mat-icon>
                        </div>
                        <p class="mt-4 text-sm font-semibold text-zinc-900 dark:text-white">
                            {{ (activeFilterCount() > 0 ? 'smartScan.noResults' : 'smartScan.noScans') | transloco }}
                        </p>
                        @if (activeFilterCount() === 0) {
                            <p class="mt-1 max-w-md text-xs text-zinc-500 dark:text-zinc-400">
                                {{ 'smartScan.noScansDesc' | transloco }}
                            </p>
                        }
                        <div class="mt-5 flex items-center gap-2">
                            @if (activeFilterCount() > 0) {
                                <button
                                    type="button"
                                    (click)="clearFilters()"
                                    class="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
                                >
                                    {{ 'smartScan.list.clearFilters' | transloco }}
                                </button>
                            } @else {
                                <button
                                    type="button"
                                    (click)="goToNewScan()"
                                    class="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
                                >
                                    <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">add</mat-icon>
                                    <span>{{ 'smartScan.newScan' | transloco }}</span>
                                </button>
                            }
                        </div>
                    </div>
                } @else {
                    <!-- TABLE VIEW -->
                    @if (viewMode() === 'table') {
                        <div class="overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
                            <div
                                tabindex="0"
                                role="region"
                                aria-labelledby="scans-table-caption"
                                class="scans-table-wrap"
                            >
                                <table class="scans-table">
                                    <caption id="scans-table-caption" class="sr-only">
                                        {{ (isBusinessMode ? 'smartScan.kybTitle' : 'smartScan.title') | transloco }}
                                    </caption>
                                    <thead>
                                        <tr>
                                            <th scope="col" class="w-9 pr-0">
                                                <input
                                                    type="checkbox"
                                                    [checked]="allOnPageSelected()"
                                                    [indeterminate]="someOnPageSelected()"
                                                    (change)="toggleSelectAllOnPage()"
                                                    [attr.aria-label]="'smartScan.list.selectAllPage' | transloco"
                                                    class="scans-checkbox h-4 w-4 cursor-pointer rounded border border-zinc-300 bg-white dark:border-zinc-600 dark:bg-zinc-900"
                                                />
                                            </th>
                                            <th scope="col" [attr.aria-sort]="ariaSortFor('documentType')">
                                                <button
                                                    type="button"
                                                    class="sort-btn"
                                                    aria-description="Sortable"
                                                    (click)="toggleSort('documentType')"
                                                >
                                                    <span>{{ 'smartScan.list.colDocument' | transloco }}</span>
                                                    <mat-icon
                                                        aria-hidden="true"
                                                        class="!h-3.5 !w-3.5 !text-[14px]"
                                                        [class.opacity-40]="sortField() !== 'documentType'"
                                                    >
                                                        {{
                                                            sortField() === 'documentType' && sortDirection() === 'asc'
                                                                ? 'arrow_upward'
                                                                : 'arrow_downward'
                                                        }}
                                                    </mat-icon>
                                                </button>
                                            </th>
                                            <th scope="col" [attr.aria-sort]="ariaSortFor('status')">
                                                <button
                                                    type="button"
                                                    class="sort-btn"
                                                    aria-description="Sortable"
                                                    (click)="toggleSort('status')"
                                                >
                                                    <span>{{ 'smartScan.status' | transloco }}</span>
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
                                            <th scope="col">{{ 'smartScan.list.colChecks' | transloco }}</th>
                                            <th scope="col" class="hidden md:table-cell lg:hidden min-[1560px]:table-cell">{{ 'smartScan.list.colOrigin' | transloco }}</th>
                                            <th scope="col" [attr.aria-sort]="ariaSortFor('createdAt')">
                                                <button
                                                    type="button"
                                                    class="sort-btn"
                                                    aria-description="Sortable"
                                                    (click)="toggleSort('createdAt')"
                                                >
                                                    <span>{{ 'smartScan.date' | transloco }}</span>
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
                                                <span class="sr-only">{{ 'smartScan.list.openScan' | transloco }}</span>
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        @for (item of enrichedScans(); track item.scan._id) {
                                            @let isSelected = selectedEnriched()?.scan._id === item.scan._id;
                                            <tr
                                                class="scans-row"
                                                [class.is-selected]="isSelected"
                                                [ngClass]="
                                                    isSelected
                                                        ? 'bg-zinc-50/90 dark:bg-zinc-800/50'
                                                        : 'hover:bg-zinc-50/70 dark:hover:bg-zinc-800/35'
                                                "
                                                (click)="onRowClick(item, $event)"
                                                (dblclick)="onRowDoubleClick(item)"
                                            >
                                                <!-- Checkbox -->
                                                <td class="scans-select-cell w-9 pr-0">
                                                    <input
                                                        type="checkbox"
                                                        [checked]="isRowChecked(item.scan._id)"
                                                        (click)="$event.stopPropagation()"
                                                        (change)="toggleRowSelection(item.scan._id, $event)"
                                                        [attr.aria-label]="item.headline.primary"
                                                        class="scans-checkbox h-4 w-4 cursor-pointer rounded border border-zinc-300 bg-white dark:border-zinc-600 dark:bg-zinc-900"
                                                    />
                                                </td>

                                                <!-- Document Cell -->
                                                <td
                                                    class="scans-doc-cell"
                                                    [attr.data-label]="'smartScan.list.colDocument' | transloco"
                                                >
                                                    <div class="flex min-w-0 items-center gap-3">
                                                        <!-- Thumbnail + Status Dot -->
                                                        <div class="relative shrink-0">
                                                            @if (item.scan.url && !hasImageFailed(item.scan._id)) {
                                                                <img
                                                                    [src]="item.scan.url"
                                                                    [alt]="item.scan.documentType"
                                                                    loading="lazy"
                                                                    decoding="async"
                                                                    (error)="onImageError(item.scan._id)"
                                                                    class="h-10 w-14 rounded-lg border border-zinc-200/80 object-cover dark:border-zinc-700"
                                                                />
                                                            } @else if (item.purged || item.noStorage) {
                                                                <div
                                                                    class="flex h-10 w-14 items-center justify-center rounded-lg border border-zinc-200/90 bg-zinc-100 text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400"
                                                                    [matTooltip]="(item.purged ? 'smartScan.retentionPurgedTooltip' : 'smartScan.retentionNoStorageTooltip') | transloco"
                                                                >
                                                                    <mat-icon
                                                                        class="!h-4.5 !w-4.5"
                                                                        [svgIcon]="item.purged ? 'heroicons_outline:shield-check' : 'heroicons_outline:shield-exclamation'"
                                                                    ></mat-icon>
                                                                </div>
                                                            } @else {
                                                                <div
                                                                    class="flex h-10 w-14 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-50 text-zinc-400 dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-500"
                                                                >
                                                                    <mat-icon
                                                                        class="!h-4.5 !w-4.5"
                                                                        [svgIcon]="'heroicons_outline:document'"
                                                                    ></mat-icon>
                                                                </div>
                                                            }
                                                            <span
                                                                class="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-white dark:ring-zinc-900"
                                                                [ngClass]="item.tone.dotClass"
                                                                aria-hidden="true"
                                                            ></span>
                                                        </div>

                                                        <div class="min-w-0">
                                                            <a
                                                                [routerLink]="[basePath, item.scan._id]"
                                                                class="block max-w-[185px] truncate text-sm font-semibold text-zinc-900 underline-offset-2 hover:underline dark:text-white"
                                                                [class.font-mono]="item.headline.isMasked"
                                                            >
                                                                {{ item.headline.primary }}
                                                            </a>
                                                            <div class="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                                                                <span
                                                                    class="inline-flex items-center rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                                                                >
                                                                    {{ item.scan.documentType }}
                                                                </span>
                                                                @if (item.headline.secondary) {
                                                                    <span class="max-w-[130px] truncate font-mono text-[11px] tabular-nums">
                                                                        {{ item.headline.secondary }}
                                                                    </span>
                                                                }
                                                                @if (item.countryLabel) {
                                                                    <span class="hidden text-[11px] text-zinc-400 lg:inline min-[1560px]:hidden">
                                                                        \xB7 {{ item.countryLabel }}
                                                                    </span>
                                                                }
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>

                                                <!-- Status + Liveness + Retention Cell -->
                                                <td [attr.data-label]="'smartScan.status' | transloco">
                                                    <div class="flex flex-col items-start gap-1">
                                                        <div class="flex flex-wrap items-center gap-1">
                                                            <span
                                                                class="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold"
                                                                [ngClass]="item.tone.pillClass"
                                                            >
                                                                <span class="h-1.5 w-1.5 rounded-full" [ngClass]="item.tone.dotClass"></span>
                                                                {{ item.tone.labelKey | transloco }}
                                                            </span>

                                                            @if (item.checks.liveness; as liv) {
                                                                <span
                                                                    class="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold tabular-nums"
                                                                    [ngClass]="
                                                                        liv.isLive
                                                                            ? 'border-zinc-200/90 bg-zinc-50 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200'
                                                                            : 'border-rose-200/90 bg-rose-50/70 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200'
                                                                    "
                                                                >
                                                                    <span class="h-1.5 w-1.5 rounded-full" [ngClass]="liv.isLive ? 'bg-emerald-500' : 'bg-rose-500'"></span>
                                                                    {{
                                                                        liv.isLive
                                                                            ? ('smartScan.liveness.shortLive' | transloco) + ' ' + liv.score + '%'
                                                                            : ('smartScan.liveness.shortSpoof' | transloco)
                                                                    }}
                                                                </span>
                                                            }

                                                            @if (item.retentionBadge; as ret) {
                                                                <span
                                                                    class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium"
                                                                    [ngClass]="ret.class"
                                                                    [matTooltip]="ret.tooltip | transloco"
                                                                >
                                                                    {{ ret.label | transloco }}
                                                                </span>
                                                            }
                                                        </div>

                                                        @if (item.signals.length > 0) {
                                                            <div class="flex flex-wrap items-center gap-1">
                                                                @for (sig of item.signals.slice(0, 2); track sig.code) {
                                                                    <span
                                                                        class="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold"
                                                                        [ngClass]="sig.chipClass"
                                                                    >
                                                                        <mat-icon class="!h-3 !w-3 !text-[11px]">{{ sig.icon }}</mat-icon>
                                                                        <span>{{ sig.labelKey | transloco }}</span>
                                                                    </span>
                                                                }
                                                            </div>
                                                        }
                                                    </div>
                                                </td>

                                                <!-- 3-Stage Verification Cell -->
                                                <td [attr.data-label]="'smartScan.list.colChecks' | transloco">
                                                    <div
                                                        class="flex min-w-[100px] flex-col gap-1.5"
                                                        [matTooltip]="stageTooltip(item.checks)"
                                                    >
                                                        <div class="flex items-center gap-2">
                                                            <div class="grid flex-1 grid-cols-3 gap-1" aria-hidden="true">
                                                                @for (stage of item.checks.stages; track stage.key) {
                                                                    <span
                                                                        class="h-1.5 rounded-full transition-colors"
                                                                        [ngClass]="stageSegmentClass(stage.state)"
                                                                    ></span>
                                                                }
                                                            </div>
                                                            <span class="w-8 text-right text-xs font-semibold tabular-nums text-zinc-700 dark:text-zinc-300">
                                                                {{ item.checks.progressPercent }}%
                                                            </span>
                                                        </div>
                                                        <div class="flex items-center gap-2 text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">
                                                            <span>
                                                                {{ item.checks.ocrFieldCount }} {{ 'smartScan.list.fieldsShort' | transloco }}
                                                            </span>
                                                            @if (item.checks.liveness; as liv) {
                                                                <span>\xB7</span>
                                                                <span>{{ liv.score }}%</span>
                                                            }
                                                        </div>
                                                    </div>
                                                </td>

                                                <!-- Method & Country Cell -->
                                                <td
                                                    class="hidden md:table-cell lg:hidden min-[1560px]:table-cell"
                                                    [attr.data-label]="'smartScan.list.colOrigin' | transloco"
                                                >
                                                    <div class="flex flex-col items-start gap-1">
                                                        <span class="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                                                            {{ item.countryLabel || '\u2014' }}
                                                        </span>
                                                        <span class="rounded-md bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                                                            {{ getMethodLabel(item.scan.validationMethod) | transloco }}
                                                        </span>
                                                    </div>
                                                </td>

                                                <!-- Created Cell -->
                                                <td
                                                    [attr.data-label]="'smartScan.date' | transloco"
                                                    class="whitespace-nowrap text-xs text-zinc-500 dark:text-zinc-400"
                                                >
                                                    <time [attr.datetime]="item.scan.createdAt" [title]="item.exactCreated" class="tabular-nums">
                                                        {{ item.relativeCreated }}
                                                    </time>
                                                </td>

                                                <!-- Direct Open Link -->
                                                <td class="text-right">
                                                    <a
                                                        [routerLink]="[basePath, item.scan._id]"
                                                        [attr.aria-label]="'smartScan.list.openScan' | transloco"
                                                        class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-white"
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
                        <!-- REFINED MONOCHROME DOCUMENT CARD GRID VIEW -->
                        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                            @for (item of enrichedScans(); track item.scan._id) {
                                @let isSelected = selectedEnriched()?.scan._id === item.scan._id;
                                <article
                                    class="group relative flex cursor-pointer flex-col rounded-2xl border bg-white p-4 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md dark:bg-zinc-900/90"
                                    [ngClass]="
                                        isSelected
                                            ? 'border-zinc-900 dark:border-zinc-100'
                                            : 'border-zinc-200/85 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700'
                                    "
                                    (click)="onRowClick(item, $event)"
                                    (dblclick)="onRowDoubleClick(item)"
                                >
                                    <!-- Top Row: Checkbox + Status Pill + Liveness + Open Link -->
                                    <div class="flex items-center justify-between gap-2">
                                        <div class="flex min-w-0 flex-wrap items-center gap-1.5">
                                            <input
                                                type="checkbox"
                                                [checked]="isRowChecked(item.scan._id)"
                                                (click)="$event.stopPropagation()"
                                                (change)="toggleRowSelection(item.scan._id, $event)"
                                                [attr.aria-label]="item.headline.primary"
                                                class="scans-checkbox h-4 w-4 shrink-0 cursor-pointer rounded border border-zinc-300 bg-white dark:border-zinc-600 dark:bg-zinc-900"
                                            />
                                            <span
                                                class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                                                [ngClass]="item.tone.pillClass"
                                            >
                                                <span class="h-1.5 w-1.5 rounded-full" [ngClass]="item.tone.dotClass"></span>
                                                {{ item.tone.labelKey | transloco }}
                                            </span>
                                            @if (item.checks.liveness; as liv) {
                                                <span
                                                    class="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold tabular-nums"
                                                    [ngClass]="
                                                        liv.isLive
                                                            ? 'border-zinc-200/90 bg-zinc-50 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200'
                                                            : 'border-rose-200/90 bg-rose-50/70 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200'
                                                    "
                                                >
                                                    <span class="h-1.5 w-1.5 rounded-full" [ngClass]="liv.isLive ? 'bg-emerald-500' : 'bg-rose-500'"></span>
                                                    {{
                                                        liv.isLive
                                                            ? ('smartScan.liveness.shortLive' | transloco) + ' ' + liv.score + '%'
                                                            : ('smartScan.liveness.shortSpoof' | transloco)
                                                    }}
                                                </span>
                                            }
                                        </div>

                                        <a
                                            [routerLink]="[basePath, item.scan._id]"
                                            [attr.aria-label]="'smartScan.list.openScan' | transloco"
                                            class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
                                        >
                                            <mat-icon class="!h-4 !w-4 !text-[16px]">open_in_new</mat-icon>
                                        </a>
                                    </div>

                                    <!-- Clean Document Image Frame (Unobstructed) -->
                                    <div class="mt-3 aspect-[16/10] overflow-hidden rounded-xl border border-zinc-200/75 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950">
                                        @if (item.scan.url && !hasImageFailed(item.scan._id)) {
                                            <img
                                                [src]="item.scan.url"
                                                [alt]="item.scan.documentType"
                                                loading="lazy"
                                                decoding="async"
                                                (error)="onImageError(item.scan._id)"
                                                class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                                            />
                                        } @else {
                                            <div class="flex h-full flex-col items-center justify-center p-4 text-center">
                                                @if (item.purged) {
                                                    <div class="mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                                                        <mat-icon class="!h-5 !w-5" [svgIcon]="'heroicons_outline:shield-check'"></mat-icon>
                                                    </div>
                                                    <span class="text-xs font-semibold text-zinc-700 dark:text-zinc-200">{{ 'smartScan.retentionPurged' | transloco }}</span>
                                                    <span class="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">{{ 'smartScan.retentionPurgedNotice' | transloco }}</span>
                                                } @else if (item.noStorage) {
                                                    <div class="mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                                                        <mat-icon class="!h-5 !w-5" [svgIcon]="'heroicons_outline:shield-exclamation'"></mat-icon>
                                                    </div>
                                                    <span class="text-xs font-semibold text-zinc-700 dark:text-zinc-200">{{ 'smartScan.retentionNoStorage' | transloco }}</span>
                                                    <span class="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">{{ 'smartScan.retentionNoStorageNotice' | transloco }}</span>
                                                } @else if (hasImageFailed(item.scan._id)) {
                                                    <div class="mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400">
                                                        <mat-icon class="!h-5 !w-5">broken_image</mat-icon>
                                                    </div>
                                                    <span class="text-xs font-semibold text-zinc-700 dark:text-zinc-200">{{ 'smartScan.imageLoadErrorTitle' | transloco }}</span>
                                                } @else {
                                                    <div class="mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-500">
                                                        <mat-icon class="!h-5 !w-5" [svgIcon]="'heroicons_outline:document'"></mat-icon>
                                                    </div>
                                                    <span class="text-[11px] text-zinc-500 dark:text-zinc-400">{{ 'smartScan.imageUnavailableDesc' | transloco }}</span>
                                                }
                                            </div>
                                        }
                                    </div>

                                    <!-- Identity Metadata -->
                                    <div class="mt-3.5 min-w-0 flex-1">
                                        <div class="flex items-center justify-between gap-2">
                                            <span class="inline-flex items-center rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                                                {{ item.scan.documentType }}
                                            </span>
                                            <span class="truncate text-[11px] text-zinc-500 dark:text-zinc-400">
                                                {{ item.countryLabel || (getMethodLabel(item.scan.validationMethod) | transloco) }}
                                            </span>
                                        </div>

                                        <a
                                            [routerLink]="[basePath, item.scan._id]"
                                            class="mt-2 block truncate text-sm font-semibold text-zinc-900 underline-offset-2 hover:underline dark:text-white"
                                            [class.font-mono]="item.headline.isMasked"
                                        >
                                            {{ item.headline.primary }}
                                        </a>
                                        @if (item.headline.secondary) {
                                            <p class="mt-0.5 truncate font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400" [title]="item.headline.secondary">
                                                {{ item.headline.secondary }}
                                            </p>
                                        }

                                        @if (item.retentionBadge || item.signals.length > 0) {
                                            <div class="mt-2.5 flex flex-wrap items-center gap-1">
                                                @if (item.retentionBadge; as ret) {
                                                    <span
                                                        class="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium"
                                                        [ngClass]="ret.class"
                                                        [matTooltip]="ret.tooltip | transloco"
                                                    >
                                                        {{ ret.label | transloco }}
                                                    </span>
                                                }
                                                @for (sig of item.signals.slice(0, 2); track sig.code) {
                                                    <span
                                                        class="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold"
                                                        [ngClass]="sig.chipClass"
                                                    >
                                                        <mat-icon class="!h-3 !w-3 !text-[11px]">{{ sig.icon }}</mat-icon>
                                                        <span>{{ sig.labelKey | transloco }}</span>
                                                    </span>
                                                }
                                            </div>
                                        }
                                    </div>

                                    <!-- Footer: 3-Stage Mini Bar + Relative Time -->
                                    <div class="mt-3.5 flex items-center justify-between gap-3 border-t border-zinc-100 pt-3 dark:border-zinc-800">
                                        <div class="flex flex-1 items-center gap-2" [matTooltip]="stageTooltip(item.checks)">
                                            <div class="grid max-w-[84px] flex-1 grid-cols-3 gap-1" aria-hidden="true">
                                                @for (stage of item.checks.stages; track stage.key) {
                                                    <span class="h-1.5 rounded-full" [ngClass]="stageSegmentClass(stage.state)"></span>
                                                }
                                            </div>
                                            <span class="text-[11px] font-semibold tabular-nums text-zinc-600 dark:text-zinc-400">
                                                {{ item.checks.progressPercent }}%
                                            </span>
                                        </div>
                                        <time
                                            [attr.datetime]="item.scan.createdAt"
                                            [title]="item.exactCreated"
                                            class="shrink-0 text-[11px] font-medium tabular-nums text-zinc-400 dark:text-zinc-500"
                                        >
                                            {{ item.relativeCreated }}
                                        </time>
                                    </div>
                                </article>
                            }
                        </div>
                    }

                    <!-- Clean Monochrome Pagination Footer -->
                    <div
                        class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200/85 bg-white px-4 py-3 text-xs shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
                    >
                        <div class="flex flex-wrap items-center gap-3 text-zinc-500 dark:text-zinc-400">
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
                                        class="scans-select rounded-lg border border-zinc-200 bg-zinc-50 py-1 pl-2.5 pr-7 text-xs font-semibold text-zinc-800 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                    >
                                        @for (size of pageSizeOptions; track size) {
                                            <option [value]="size">{{ size }}</option>
                                        }
                                    </select>
                                    <mat-icon
                                        class="scans-select-chevron pointer-events-none absolute right-1.5 top-1/2 !h-3.5 !w-3.5 -translate-y-1/2 !text-[14px] text-zinc-400"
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
                                class="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 font-medium text-zinc-700 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px]">chevron_left</mat-icon>
                                <span>{{ 'smartEnrollProjects.records.prev' | transloco }}</span>
                            </button>
                            <span class="px-2 font-semibold tabular-nums text-zinc-700 dark:text-zinc-300">
                                {{ pageIndex() + 1 }} / {{ totalPages() }}
                            </span>
                            <button
                                type="button"
                                (click)="nextPage()"
                                [disabled]="pageIndex() + 1 >= totalPages()"
                                class="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 font-medium text-zinc-700 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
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
                <!-- Card 1: Scan Pass Rate Radial Ring + 2x2 Monochrome KPI Grid -->
                <div class="rounded-xl border border-zinc-200/85 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/90" style="box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03)">
                    <div class="flex items-center justify-between">
                        <h2 class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                            {{ 'smartScan.list.insightsTitle' | transloco }}
                        </h2>
                        <span class="font-mono text-xs font-medium tabular-nums text-zinc-500 dark:text-zinc-400">
                            {{ metrics().active }}/{{ metrics().total }}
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
                                    {{ metrics().activeRatePercent }}%
                                </span>
                            </div>
                        </div>

                        <div class="min-w-0 flex-1">
                            <p class="text-sm font-semibold text-zinc-900 dark:text-white">
                                {{ 'smartScan.list.activeHeadline' | transloco }}
                            </p>
                            <p class="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                                {{
                                    'smartScan.list.livenessSubcopy'
                                        | transloco: { checked: metrics().livenessChecked, spoof: metrics().livenessSpoof }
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
                                    {{ 'smartScan.list.kpiTotal' | transloco }}
                                </span>
                            </div>
                            <span class="mt-1.5 text-xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                                {{ metrics().total }}
                            </span>
                        </button>

                        <button
                            type="button"
                            (click)="onKpiTileClick('ACTIVE')"
                            class="group flex flex-col rounded-xl border bg-zinc-50/70 p-3 text-left transition-colors hover:bg-white dark:bg-zinc-950/60 dark:hover:bg-zinc-800/70"
                            [ngClass]="statusFilter() === 'ACTIVE' ? 'border-zinc-900 bg-white dark:border-zinc-100 dark:bg-zinc-900' : 'border-zinc-200/80 hover:border-zinc-300 dark:border-zinc-800'"
                        >
                            <div class="flex items-center gap-1.5">
                                <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                                <span class="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                    {{ 'smartScan.list.kpiActive' | transloco }}
                                </span>
                            </div>
                            <span class="mt-1.5 text-xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                                {{ metrics().active }}
                            </span>
                        </button>

                        <button
                            type="button"
                            (click)="onKpiTileClick('ASSESSING')"
                            class="group flex flex-col rounded-xl border bg-zinc-50/70 p-3 text-left transition-colors hover:bg-white dark:bg-zinc-950/60 dark:hover:bg-zinc-800/70"
                            [ngClass]="statusFilter() === 'ASSESSING' ? 'border-zinc-900 bg-white dark:border-zinc-100 dark:bg-zinc-900' : 'border-zinc-200/80 hover:border-zinc-300 dark:border-zinc-800'"
                        >
                            <div class="flex items-center gap-1.5">
                                <span class="h-1.5 w-1.5 rounded-full bg-zinc-500"></span>
                                <span class="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                    {{ 'smartScan.list.kpiReview' | transloco }}
                                </span>
                            </div>
                            <span class="mt-1.5 text-xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                                {{ metrics().inReviewOrAssessing }}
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
                                    {{ 'smartScan.list.kpiFailed' | transloco }}
                                </span>
                            </div>
                            <span class="mt-1.5 text-xl font-semibold tabular-nums text-zinc-900 dark:text-white">
                                {{ metrics().failed }}
                            </span>
                        </button>
                    </div>
                </div>

                <!-- Card 2: Selected Scan Quick Inspector -->
                @if (selectedEnriched(); as sel) {
                    <div class="rounded-xl border border-zinc-200/85 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/90" style="box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03)">
                        <div class="flex items-center justify-between gap-2">
                            <span class="text-[10px] font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
                                {{ 'smartScan.list.quickInspector' | transloco }}
                            </span>
                            <button
                                type="button"
                                (click)="copyScanId(sel.scan._id)"
                                class="inline-flex items-center gap-1 rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-zinc-600 transition-colors hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                                [matTooltip]="'smartScan.list.copyScanId' | transloco"
                            >
                                <span>{{ sel.shortId }}</span>
                                <mat-icon class="!h-3 !w-3 !text-[12px]">
                                    {{ copiedId() ? 'check' : 'content_copy' }}
                                </mat-icon>
                            </button>
                        </div>

                        <!-- Document Preview Frame (with Front/Back Switcher if backUrl exists) -->
                        <div class="relative mt-3 aspect-[16/10] overflow-hidden rounded-xl border border-zinc-200/85 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950">
                            @let activeUrl = inspectorSide() === 'back' && sel.scan.backUrl ? sel.scan.backUrl : sel.scan.url;
                            @let activeFailed = hasImageFailed(sel.scan._id, inspectorSide() === 'back' && sel.scan.backUrl ? 'back' : 'front');
                            @if (activeUrl && !activeFailed) {
                                <a [routerLink]="[basePath, sel.scan._id]" class="block h-full w-full">
                                    <img
                                        [src]="activeUrl"
                                        [alt]="sel.scan.documentType"
                                        (error)="onImageError(sel.scan._id, inspectorSide() === 'back' && sel.scan.backUrl ? 'back' : 'front')"
                                        class="h-full w-full object-cover transition-opacity hover:opacity-95"
                                    />
                                </a>
                            } @else {
                                <div class="flex h-full flex-col items-center justify-center p-3 text-center">
                                    <mat-icon
                                        class="!h-7 !w-7 text-zinc-400"
                                        [svgIcon]="sel.purged ? 'heroicons_outline:shield-check' : sel.noStorage ? 'heroicons_outline:shield-exclamation' : 'heroicons_outline:document'"
                                    ></mat-icon>
                                    <span class="mt-1.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                                        {{
                                            (sel.purged
                                                ? 'smartScan.retentionPurged'
                                                : sel.noStorage
                                                  ? 'smartScan.retentionNoStorage'
                                                  : 'smartScan.imageUnavailableDesc')
                                                | transloco
                                        }}
                                    </span>
                                </div>
                            }

                            @if (sel.scan.backUrl) {
                                <div class="absolute bottom-2 right-2 inline-flex rounded-lg border border-zinc-200/90 bg-white/95 p-0.5 text-[10px] font-semibold shadow-sm backdrop-blur-sm dark:border-zinc-700 dark:bg-zinc-900/95">
                                    <button
                                        type="button"
                                        (click)="inspectorSide.set('front')"
                                        class="rounded-md px-2 py-0.5 transition-colors"
                                        [ngClass]="inspectorSide() === 'front' ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900' : 'text-zinc-600 dark:text-zinc-400'"
                                    >
                                        {{ 'smartScan.list.sideFront' | transloco }}
                                    </button>
                                    <button
                                        type="button"
                                        (click)="inspectorSide.set('back')"
                                        class="rounded-md px-2 py-0.5 transition-colors"
                                        [ngClass]="inspectorSide() === 'back' ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900' : 'text-zinc-600 dark:text-zinc-400'"
                                    >
                                        {{ 'smartScan.list.sideBack' | transloco }}
                                    </button>
                                </div>
                            }
                        </div>

                        <!-- Identity Summary -->
                        <div class="mt-3.5">
                            <h3 class="truncate text-sm font-semibold text-zinc-900 dark:text-white" [class.font-mono]="sel.headline.isMasked">
                                {{ sel.headline.primary }}
                            </h3>
                            <p class="mt-0.5 truncate font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                                {{ sel.scan.documentType }}{{ sel.scan.documentNumber ? ' \xB7 ' + sel.scan.documentNumber : '' }}
                            </p>
                            <p class="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                                {{ sel.countryLabel || '\u2014' }} \xB7 {{ getMethodLabel(sel.scan.validationMethod) | transloco }} \xB7 {{ sel.exactCreated }}
                            </p>
                        </div>

                        <!-- Status + Retention + Enrollment Link Badges -->
                        <div class="mt-3 flex flex-wrap items-center gap-1.5">
                            <span
                                class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                                [ngClass]="sel.tone.pillClass"
                            >
                                <span class="h-1.5 w-1.5 rounded-full" [ngClass]="sel.tone.dotClass"></span>
                                {{ sel.tone.labelKey | transloco }}
                            </span>
                            @if (sel.retentionBadge; as ret) {
                                <span
                                    class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium"
                                    [ngClass]="ret.class"
                                >
                                    {{ ret.label | transloco }}
                                </span>
                            }
                            @if (sel.enrollmentLink; as link) {
                                <a
                                    [routerLink]="['/smart-enroll/projects', link.projectId, 'records', link.recordId]"
                                    class="inline-flex items-center gap-1 rounded-full border border-zinc-200/90 bg-zinc-50 px-2 py-0.5 text-[10px] font-semibold text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                >
                                    <mat-icon class="!h-3 !w-3 !text-[12px]">link</mat-icon>
                                    <span>{{ 'smartScan.viewEnrollmentRecord' | transloco }}</span>
                                </a>
                            }
                        </div>

                        <!-- Document Liveness Score Snapshot -->
                        @if (sel.checks.liveness; as liv) {
                            <div class="mt-3.5 rounded-xl bg-zinc-50/90 p-3 dark:bg-zinc-950/70">
                                <div class="flex items-center justify-between text-[11px]">
                                    <span class="font-medium text-zinc-500 dark:text-zinc-400">
                                        {{ 'smartScan.liveness.title' | transloco }}
                                    </span>
                                    <span class="font-semibold tabular-nums" [ngClass]="liv.isLive ? 'text-zinc-900 dark:text-white' : 'text-rose-600 dark:text-rose-400'">
                                        {{ liv.isLive ? ('smartScan.liveness.shortLive' | transloco) : ('smartScan.liveness.shortSpoof' | transloco) }} \xB7 {{ liv.score }}%
                                    </span>
                                </div>
                                <div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                                    <div
                                        class="h-full rounded-full"
                                        [style.width.%]="liv.score"
                                        [ngClass]="liv.isLive ? 'bg-zinc-900 dark:bg-zinc-100' : 'bg-rose-500'"
                                    ></div>
                                </div>
                                @if (liv.summary) {
                                    <p class="mt-2 line-clamp-2 text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                                        {{ liv.summary }}
                                    </p>
                                }
                            </div>
                        }

                        <!-- 3-Stage Calm Monochrome Breakdown -->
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
                                        <span>{{ 'smartScan.list.stageState.' + stage.state | transloco }}</span>
                                    </span>
                                </div>
                            }
                        </div>

                        <!-- Inspector Actions -->
                        <div class="mt-4 flex flex-col gap-2 border-t border-zinc-100 pt-3.5 dark:border-zinc-800/80">
                            <a
                                [routerLink]="[basePath, sel.scan._id]"
                                class="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                            >
                                <span>{{ 'smartScan.list.openFullScan' | transloco }}</span>
                                <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">arrow_forward</mat-icon>
                            </a>

                            @if (canDelete()) {
                                <button
                                    type="button"
                                    (click)="openDeleteDialog(sel)"
                                    class="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-3 py-1.5 text-[11px] font-medium text-zinc-600 transition-colors hover:border-rose-300 hover:bg-rose-50/50 hover:text-rose-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-rose-800 dark:hover:bg-rose-950/30 dark:hover:text-rose-400"
                                >
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">delete_outline</mat-icon>
                                    <span>{{ 'smartScan.deleteScan' | transloco }}</span>
                                </button>
                            }

                            <div class="mt-1 flex items-center justify-center gap-2 text-[10px] text-zinc-400 dark:text-zinc-500">
                                <span class="inline-flex items-center gap-1">
                                    <kbd class="rounded border border-zinc-200 bg-zinc-50 px-1 py-0.5 font-mono text-[9px] dark:border-zinc-700 dark:bg-zinc-800">J</kbd>
                                    <kbd class="rounded border border-zinc-200 bg-zinc-50 px-1 py-0.5 font-mono text-[9px] dark:border-zinc-700 dark:bg-zinc-800">K</kbd>
                                    {{ 'smartEnrollProjects.records.kbdNavigate' | transloco }}
                                </span>
                                <span>\xB7</span>
                                <span class="inline-flex items-center gap-1">
                                    <kbd class="rounded border border-zinc-200 bg-zinc-50 px-1 py-0.5 font-mono text-[9px] dark:border-zinc-700 dark:bg-zinc-800">\u21B5</kbd>
                                    {{ 'smartEnrollProjects.records.kbdOpen' | transloco }}
                                </span>
                            </div>
                        </div>
                    </div>
                }
            </aside>
        </div>
    </main>

    <!-- Floating Obsidian Multi-Select Bulk Action Bar -->
    @if (selectedIds().size > 0) {
        <div
            role="region"
            [attr.aria-label]="'smartScan.list.bulkBarLabel' | transloco"
            class="fixed bottom-6 left-1/2 z-40 flex -translate-x-1/2 flex-wrap items-center gap-2 rounded-xl border border-zinc-700/80 bg-zinc-900/95 px-4 py-2.5 text-xs font-medium text-white shadow-2xl backdrop-blur-md dark:border-zinc-700 dark:bg-zinc-900/95"
        >
            <span class="inline-flex items-center gap-1.5 pr-1 font-semibold tabular-nums">
                <span class="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-white px-1.5 text-[11px] font-bold text-zinc-900">
                    {{ selectedIds().size }}
                </span>
                <span>{{ 'smartEnrollProjects.records.bulkSelected' | transloco }}</span>
            </span>

            <span class="h-4 w-px bg-zinc-700" aria-hidden="true"></span>

            <button
                type="button"
                (click)="exportSelectedCsv()"
                class="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
            >
                <mat-icon class="!h-3.5 !w-3.5 !text-[14px] !text-white">download</mat-icon>
                <span>{{ 'smartEnrollProjects.records.exportSelectedCsv' | transloco }}</span>
            </button>

            <button
                type="button"
                (click)="clearSelection()"
                [attr.aria-label]="'smartEnrollProjects.records.clearSelection' | transloco"
                class="inline-flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
            >
                <mat-icon class="!h-4 !w-4 !text-[16px]">close</mat-icon>
            </button>
        </div>
    }

    <!-- Native Modal <dialog> for Delete Scan Confirmation (Modern Web Guidance \`dialog\`) -->
    <dialog
        #deleteDialog
        id="scans-delete-dialog"
        aria-labelledby="scans-delete-title"
        closedby="any"
        class="scans-dialog"
        (close)="onDeleteDialogClose()"
        (pointerdown)="onDeleteDialogPointerDown($event)"
        (pointerup)="onDeleteDialogPointerUp($event)"
    >
        @if (deleteModalScan(); as target) {
            <div class="overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-2xl dark:border-zinc-700 dark:bg-zinc-900">
                <div class="flex items-start justify-between gap-3 border-b border-zinc-100 bg-white px-5 py-4 dark:border-zinc-800 dark:bg-zinc-900">
                    <div class="flex items-center gap-3">
                        <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-rose-200/90 bg-rose-50 text-rose-600 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-400">
                            <mat-icon class="!h-5 !w-5 !text-[18px]">delete_outline</mat-icon>
                        </div>
                        <div>
                            <h2 id="scans-delete-title" class="text-base font-semibold text-zinc-900 dark:text-white">
                                {{ 'smartScan.deleteScanTitle' | transloco }}
                            </h2>
                            <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                {{ target.headline.primary }} \xB7 {{ target.shortId }}
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        (click)="closeDeleteDialog()"
                        [attr.aria-label]="'smartScan.deleteScanCancel' | transloco"
                        class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                    >
                        <mat-icon class="!h-4.5 !w-4.5 !text-[18px]">close</mat-icon>
                    </button>
                </div>

                <div class="p-5">
                    <p class="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                        {{ 'smartScan.deleteScanMessage' | transloco }}
                    </p>

                    @if (deleteError()) {
                        <p role="alert" class="mt-2.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                            {{ deleteError() }}
                        </p>
                    }

                    <div class="mt-5 flex items-center justify-end gap-2">
                        <button
                            type="button"
                            autofocus
                            (click)="closeDeleteDialog()"
                            [disabled]="deleting()"
                            class="rounded-xl border border-zinc-200/90 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
                        >
                            {{ 'smartScan.deleteScanCancel' | transloco }}
                        </button>
                        <button
                            type="button"
                            (click)="confirmDeleteScan()"
                            [disabled]="deleting()"
                            class="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-rose-500 disabled:opacity-50"
                        >
                            <span>{{ 'smartScan.deleteScanConfirm' | transloco }}</span>
                        </button>
                    </div>
                </div>
            </div>
        }
    </dialog>
</div>
`, styles: ['/* src/app/modules/smart-enroll/smart-scan/scan-list/scan-list.component.scss */\n:host {\n  display: block;\n}\ninput.scans-checkbox {\n  accent-color: #18181b;\n  color-scheme: light;\n}\n:host-context(.dark) input.scans-checkbox {\n  accent-color: #f4f4f5;\n  color-scheme: dark;\n}\nselect.scans-select {\n  appearance: none !important;\n  -webkit-appearance: none !important;\n  -moz-appearance: none !important;\n  background-image: none !important;\n}\nselect.scans-select::-ms-expand {\n  display: none;\n}\n@supports (appearance: base-select) {\n  select.scans-select,\n  select.scans-select::picker(select) {\n    appearance: base-select !important;\n  }\n  select.scans-select {\n    display: inline-flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.5rem;\n    padding-inline-end: 0.75rem !important;\n  }\n  select.scans-select::picker-icon {\n    color: rgb(113, 113, 122);\n    font-size: 0.7rem;\n    margin-inline-start: auto;\n    transition: transform 150ms ease;\n  }\n  select.scans-select:open::picker-icon {\n    transform: rotate(180deg);\n  }\n  select.scans-select::picker(select) {\n    margin-block-start: 0.375rem;\n    padding: 0.35rem;\n    border-radius: 0.875rem;\n    border: 1px solid rgb(228, 228, 231);\n    background-color: #ffffff;\n    color: rgb(24, 24, 27);\n    box-shadow: 0 12px 28px -8px rgba(15, 23, 42, 0.16);\n  }\n  select.scans-select option {\n    padding: 0.45rem 0.65rem;\n    border-radius: 0.5rem;\n    font-size: 0.8125rem;\n    font-weight: 500;\n    cursor: pointer;\n  }\n  select.scans-select option:hover {\n    background-color: rgb(244, 244, 245);\n  }\n  select.scans-select option:checked {\n    background-color: rgb(244, 244, 245);\n    color: rgb(24, 24, 27);\n    font-weight: 600;\n  }\n  select.scans-select option::checkmark {\n    color: #18181b;\n    font-size: 0.75rem;\n  }\n  .scans-select-chevron {\n    display: none !important;\n  }\n  :host-context(.dark) select.scans-select::picker(select) {\n    border-color: rgb(63, 63, 70);\n    background-color: rgb(24, 24, 27);\n    color: rgb(250, 250, 250);\n    box-shadow: 0 14px 32px -8px rgba(0, 0, 0, 0.55);\n  }\n  :host-context(.dark) select.scans-select option:hover {\n    background-color: rgb(39, 39, 42);\n  }\n  :host-context(.dark) select.scans-select option:checked {\n    background-color: rgb(39, 39, 42);\n    color: rgb(250, 250, 250);\n  }\n  :host-context(.dark) select.scans-select::picker-icon {\n    color: rgb(161, 161, 170);\n  }\n}\ndialog.scans-dialog {\n  padding: 0;\n  border: 0;\n  background: transparent;\n  max-width: min(92vw, 440px);\n  width: 100%;\n  margin: auto;\n  overflow: visible;\n}\ndialog.scans-dialog:modal {\n  overscroll-behavior: contain;\n}\ndialog.scans-dialog::backdrop {\n  background-color: rgba(15, 23, 42, 0.55);\n  backdrop-filter: blur(4px);\n  overflow: hidden;\n  overscroll-behavior: contain;\n}\n.scans-tablist {\n  display: flex;\n  flex-wrap: nowrap;\n  align-items: center;\n  gap: 0.25rem;\n  overflow-x: auto;\n  overscroll-behavior-x: contain;\n  scroll-padding-inline: 1rem;\n  scrollbar-width: none;\n  -webkit-overflow-scrolling: touch;\n}\n.scans-tablist::-webkit-scrollbar {\n  display: none;\n}\n.scans-tab {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex: 0 0 auto;\n  padding: 0.75rem 0.875rem;\n  font-size: 0.8125rem;\n  font-weight: 500;\n  line-height: 1.25;\n  white-space: nowrap;\n  color: rgb(113, 113, 122);\n  transition: color 150ms ease;\n  cursor: pointer;\n}\n.scans-tab::after {\n  content: "";\n  position: absolute;\n  inset-inline: 0.5rem;\n  inset-block-end: 0;\n  block-size: 2px;\n  border-radius: 9999px;\n  background-color: transparent;\n  transition: background-color 150ms ease;\n}\n.scans-tab:hover {\n  color: rgb(24, 24, 27);\n}\n.scans-tab:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: -2px;\n  border-radius: 0.375rem;\n}\n.scans-tab[aria-selected=true] {\n  color: rgb(24, 24, 27);\n  font-weight: 600;\n}\n.scans-tab[aria-selected=true]::after {\n  background-color: #18181b;\n  border-block-end: 2px solid currentColor;\n}\n:host-context(.dark) .scans-tab {\n  color: rgb(161, 161, 170);\n}\n:host-context(.dark) .scans-tab:hover {\n  color: rgb(250, 250, 250);\n}\n:host-context(.dark) .scans-tab:focus-visible {\n  outline-color: #fafafa;\n}\n:host-context(.dark) .scans-tab[aria-selected=true] {\n  color: rgb(255, 255, 255);\n}\n:host-context(.dark) .scans-tab[aria-selected=true]::after {\n  background-color: #fafafa;\n}\n.scans-table-wrap {\n  container-type: inline-size;\n  overflow-x: auto;\n  overscroll-behavior-x: contain;\n  max-height: 70vh;\n  overflow-y: auto;\n}\n.scans-table-wrap:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: -2px;\n}\n.scans-table {\n  width: 100%;\n  border-collapse: separate;\n  border-spacing: 0;\n  text-align: left;\n}\n.scans-table thead th {\n  position: sticky;\n  inset-block-start: 0;\n  z-index: 2;\n  padding: 0.65rem 0.55rem;\n  font-size: 0.6875rem;\n  font-weight: 600;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n  white-space: nowrap;\n  border-bottom: 1px solid rgba(228, 228, 231, 0.9);\n  background-color: rgba(250, 250, 250, 0.96);\n  backdrop-filter: blur(8px);\n  color: rgb(113, 113, 122);\n}\n.scans-table tbody td {\n  padding: 0.7rem 0.55rem;\n  vertical-align: middle;\n  border-bottom: 1px solid rgb(244, 244, 245);\n}\n.scans-table tbody tr:last-child td {\n  border-bottom: none;\n}\n:host-context(.dark) .scans-table thead th {\n  border-bottom-color: rgb(39, 39, 42);\n  background-color: rgba(24, 24, 27, 0.96);\n  color: rgb(161, 161, 170);\n}\n:host-context(.dark) .scans-table tbody td {\n  border-bottom-color: rgba(39, 39, 42, 0.75);\n}\n.sort-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.25rem;\n  font: inherit;\n  letter-spacing: inherit;\n  text-transform: inherit;\n  color: inherit;\n  background: transparent;\n  border: 0;\n  padding: 0.125rem 0.25rem;\n  margin-inline-start: -0.25rem;\n  border-radius: 0.375rem;\n  cursor: pointer;\n  transition: color 150ms ease, background-color 150ms ease;\n}\n.sort-btn:hover {\n  color: rgb(24, 24, 27);\n  background-color: rgba(228, 228, 231, 0.55);\n}\n.sort-btn:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: 2px;\n}\n:host-context(.dark) .sort-btn:hover {\n  color: rgb(250, 250, 250);\n  background-color: rgba(63, 63, 70, 0.6);\n}\n.scans-row {\n  transition: background-color 140ms ease;\n  cursor: pointer;\n}\n.scans-row.is-selected {\n  box-shadow: inset 2px 0 0 0 #18181b;\n}\n:host-context(.dark) .scans-row.is-selected {\n  box-shadow: inset 2px 0 0 0 #fafafa;\n}\n@container (width < 680px) {\n  .scans-table-wrap {\n    max-height: none;\n  }\n  .scans-table thead {\n    position: absolute;\n    width: 1px;\n    height: 1px;\n    padding: 0;\n    margin: -1px;\n    overflow: hidden;\n    clip: rect(0, 0, 0, 0);\n    white-space: nowrap;\n    border: 0;\n  }\n  .scans-table tbody {\n    display: flex;\n    flex-direction: column;\n    gap: 0.75rem;\n    padding: 0.75rem;\n  }\n  .scans-table tbody tr {\n    display: block;\n    border-radius: 1rem;\n    border: 1px solid rgb(228, 228, 231);\n    padding: 0.875rem 1rem;\n    background-color: #ffffff;\n  }\n  .scans-table tbody td {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.75rem;\n    padding: 0.4rem 0;\n    border-bottom: 1px dashed rgb(244, 244, 245);\n    text-align: right;\n  }\n  .scans-table tbody td.scans-select-cell {\n    display: none;\n  }\n  .scans-table tbody td.scans-doc-cell {\n    padding-top: 0;\n    padding-bottom: 0.65rem;\n    text-align: left;\n    justify-content: flex-start;\n  }\n  .scans-table tbody td.scans-doc-cell::before {\n    display: none;\n  }\n  .scans-table tbody td:last-child {\n    border-bottom: none;\n    padding-bottom: 0;\n  }\n  .scans-table tbody td::before {\n    content: attr(data-label);\n    font-size: 0.6875rem;\n    font-weight: 600;\n    letter-spacing: 0.04em;\n    text-transform: uppercase;\n    color: rgb(113, 113, 122);\n    text-align: left;\n    flex-shrink: 0;\n  }\n  :host-context(.dark) .scans-table tbody tr {\n    border-color: rgb(39, 39, 42);\n    background-color: rgba(24, 24, 27, 0.85);\n  }\n  :host-context(.dark) .scans-table tbody td {\n    border-bottom-color: rgba(39, 39, 42, 0.8);\n  }\n  :host-context(.dark) .scans-table tbody td::before {\n    color: rgb(161, 161, 170);\n  }\n}\n.radial-ring-progress {\n  transition: stroke-dashoffset 450ms cubic-bezier(0.22, 1, 0.36, 1);\n}\n.scans-skeleton {\n  background:\n    linear-gradient(\n      90deg,\n      rgb(244, 244, 245) 25%,\n      rgba(228, 228, 231, 0.75) 50%,\n      rgb(244, 244, 245) 75%);\n  background-size: 200% 100%;\n  animation: scans-shimmer 1.4s ease-in-out infinite;\n}\n:host-context(.dark) .scans-skeleton {\n  background:\n    linear-gradient(\n      90deg,\n      rgb(39, 39, 42) 25%,\n      rgba(63, 63, 70, 0.75) 50%,\n      rgb(39, 39, 42) 75%);\n  background-size: 200% 100%;\n}\n@keyframes scans-shimmer {\n  0% {\n    background-position: 200% 0;\n  }\n  100% {\n    background-position: -200% 0;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .scans-skeleton {\n    animation: none;\n  }\n  .radial-ring-progress {\n    transition: none;\n  }\n}\n/*# sourceMappingURL=scan-list.component.css.map */\n'] }]
  }], null, { _searchFieldRef: [{
    type: ViewChild,
    args: ["searchField"]
  }], _deleteDialogRef: [{
    type: ViewChild,
    args: ["deleteDialog"]
  }], onWindowKeydown: [{
    type: HostListener,
    args: ["window:keydown", ["$event"]]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ScanListComponent, { className: "ScanListComponent", filePath: "src/app/modules/smart-enroll/smart-scan/scan-list/scan-list.component.ts", lineNumber: 122 });
})();
export {
  ScanListComponent
};
//# sourceMappingURL=chunk-P4YCU3NN.js.map
