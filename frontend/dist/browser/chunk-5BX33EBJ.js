import {
  ScanDeleteConfirmDialogComponent
} from "./chunk-NWZ2JQUC.js";
import {
  DocumentLivenessForensicsPanelComponent,
  ScanToolSmartCheckResultComponent
} from "./chunk-XPPFW253.js";
import {
  BarcodeValidationPanelComponent
} from "./chunk-USGW3M6F.js";
import {
  isEphemeral,
  isNoStorage,
  isPurged
} from "./chunk-H4QFBS25.js";
import {
  buildDefaultLivenessConfig,
  buildLivenessRequestPayload,
  normalizeLivenessPercent,
  resolveDocumentLivenessObject,
  sanitizeLivenessForRawJson
} from "./chunk-SUJVP6DZ.js";
import {
  SmartScanService
} from "./chunk-CDUL6AVZ.js";
import "./chunk-E4MEGONP.js";
import {
  FuseHighlightService
} from "./chunk-PG37OF44.js";
import {
  DataRetentionService,
  manualEraseErrorKey,
  projectIdFromRef
} from "./chunk-SDMRBYSZ.js";
import "./chunk-5GYMX3MR.js";
import "./chunk-RFTILOXP.js";
import "./chunk-LWMA7QLG.js";
import {
  DateTime
} from "./chunk-KEGR3TMU.js";
import {
  MatMenuModule
} from "./chunk-JJVQJFFO.js";
import "./chunk-FQKE4M5F.js";
import {
  MatTooltip,
  MatTooltipModule
} from "./chunk-OF3FUPUM.js";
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
import "./chunk-D2LQ7SSP.js";
import "./chunk-VSMCVSAC.js";
import "./chunk-M3252ONK.js";
import {
  MatDialog,
  MatDialogModule
} from "./chunk-VI4P22AJ.js";
import "./chunk-QVB4GSRH.js";
import {
  MatButtonModule
} from "./chunk-ZL5LUXBN.js";
import "./chunk-ZYJCHLOK.js";
import "./chunk-5ZLMNQ7X.js";
import "./chunk-HLKARXJJ.js";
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
import "./chunk-E7WJJ6NH.js";
import {
  ChangeDetectorRef,
  CommonModule,
  Component,
  DomSanitizer,
  NgClass,
  SecurityContext,
  ViewChild,
  finalize,
  inject,
  setClassMetadata,
  signal,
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
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵviewQuery
} from "./chunk-QFOMXKRG.js";
import {
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/smart-scan/smart-scan.types.ts
var resolveEnrollmentRecordLink = (scan) => {
  if (!scan)
    return null;
  const ar = scan.appRegistration;
  const recordId = typeof ar === "string" ? ar : ar?._id;
  if (!recordId)
    return null;
  const fromScan = typeof scan.project === "string" ? scan.project : scan.project?._id;
  const fromAr = ar && typeof ar !== "string" ? typeof ar.project === "string" ? ar.project : ar.project?._id : void 0;
  const projectId = fromScan || fromAr;
  if (!projectId)
    return null;
  return { projectId, recordId };
};

// src/app/modules/smart-enroll/smart-scan/scan-detail/scan-detail.component.ts
var _c0 = ["evidenceLightbox"];
var _c1 = (a0) => ({ code: a0 });
var _c2 = (a0, a1) => ({ date: a0, reason: a1 });
var _c3 = (a0) => ({ date: a0 });
var _c4 = (a0) => ({ "rotate-90": a0 });
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.key;
function ScanDetailComponent_Conditional_25_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275element(1, "span", 33);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const liv_r2 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", liv_r2.isLive ? "border-zinc-200/90 bg-white text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100" : "border-rose-200/90 bg-rose-50/70 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", liv_r2.isLive ? "bg-emerald-500" : "bg-rose-500");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", liv_r2.isLive ? \u0275\u0275pipeBind1(3, 3, "smartScan.liveness.shortLive") + " " + ctx_r2.livenessScorePercent + "%" : \u0275\u0275pipeBind1(4, 5, "smartScan.liveness.shortSpoof"), " ");
  }
}
function ScanDetailComponent_Conditional_25_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 35);
    \u0275\u0275element(1, "span", 36);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "smartScan.liveness.status.notRun"), " ");
  }
}
function ScanDetailComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275element(1, "span", 33);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, ScanDetailComponent_Conditional_25_Conditional_3_Template, 5, 7, "span", 34)(4, ScanDetailComponent_Conditional_25_Conditional_4_Template, 4, 3, "span", 35);
  }
  if (rf & 2) {
    let tmp_5_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r2.getStatusPillClass(ctx_r2.scan.status));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.getStatusDotClass(ctx_r2.scan.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.getStatusLabel(ctx_r2.scan.status), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_5_0 = ctx_r2.resolvedLiveness) ? 3 : 4, tmp_5_0);
  }
}
function ScanDetailComponent_Conditional_26_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 39);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.scan.documentNumber);
  }
}
function ScanDetailComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16)(1, "button", 37);
    \u0275\u0275listener("click", function ScanDetailComponent_Conditional_26_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.copyScanId());
    });
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-icon", 38);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, ScanDetailComponent_Conditional_26_Conditional_6_Template, 4, 1);
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("title", ctx_r2.scan._id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.shortScanId);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.idCopyFeedback ? "check" : "content_copy");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.scan.documentNumber ? 6 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.getMethodLabel(ctx_r2.scan.validationMethod));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.formatDate(ctx_r2.scan.createdAt));
  }
}
function ScanDetailComponent_Conditional_27_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 40)(1, "mat-icon", 45);
    \u0275\u0275text(2, "person");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("routerLink", ctx);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 2, "smartScan.viewEnrollmentRecord"));
  }
}
function ScanDetailComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275template(1, ScanDetailComponent_Conditional_27_Conditional_1_Template, 6, 4, "a", 40);
    \u0275\u0275elementStart(2, "button", 41);
    \u0275\u0275listener("click", function ScanDetailComponent_Conditional_27_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.showRawJson = !ctx_r2.showRawJson);
    });
    \u0275\u0275elementStart(3, "mat-icon", 42);
    \u0275\u0275text(4, "data_object");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 43);
    \u0275\u0275listener("click", function ScanDetailComponent_Conditional_27_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.scanAnother());
    });
    \u0275\u0275elementStart(9, "mat-icon", 44);
    \u0275\u0275text(10, "document_scanner");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_2_0 = ctx_r2.enrollmentRecordLink()) ? 1 : -1, tmp_2_0);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.showRawJson ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900" : "border-zinc-200/90 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.showRawJson ? "!text-white dark:!text-zinc-900" : "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 5, "smartScan.rawJson"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(13, 7, "smartScan.scanAnotherSame", \u0275\u0275pureFunction1(10, _c1, ctx_r2.scan.documentType)));
  }
}
function ScanDetailComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, ctx_r2.eraseErrorKey), " ");
  }
}
function ScanDetailComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.deleteError, " ");
  }
}
function ScanDetailComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 46);
    \u0275\u0275element(2, "mat-icon", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 13)(4, "h4", 48);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 49);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("svgIcon", "heroicons_outline:shield-check");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 3, "smartScan.retentionPurgedBannerTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(9, 5, "smartScan.retentionPurgedBannerDesc", \u0275\u0275pureFunction2(8, _c2, ctx_r2.purgeDate, (ctx_r2.scan == null ? null : ctx_r2.scan.retention == null ? null : ctx_r2.scan.retention.purgeReason) || "retention_policy")), " ");
  }
}
function ScanDetailComponent_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 46);
    \u0275\u0275element(2, "mat-icon", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 13)(4, "h4", 48);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 49);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("svgIcon", "heroicons_outline:shield-exclamation");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 3, "smartScan.retentionNoStorageBannerTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 5, "smartScan.retentionNoStorageBannerDesc"), " ");
  }
}
function ScanDetailComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 46);
    \u0275\u0275element(2, "mat-icon", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 13)(4, "h4", 48);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 49);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("svgIcon", "heroicons_outline:clock");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 3, "smartScan.retentionEphemeralBannerTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(9, 5, "smartScan.retentionEphemeralBannerDesc", \u0275\u0275pureFunction1(8, _c3, ctx_r2.scheduledPurgeDate)), " ");
  }
}
function ScanDetailComponent_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275element(1, "mat-spinner", 50);
    \u0275\u0275elementEnd();
  }
}
function ScanDetailComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.errorMessage, " ");
  }
}
function ScanDetailComponent_Conditional_37_Conditional_19_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 114)(1, "div", 116)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 117)(6, "mat-icon", 118);
    \u0275\u0275text(7, "zoom_in");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "button", 119);
    \u0275\u0275listener("click", function ScanDetailComponent_Conditional_37_Conditional_19_Conditional_1_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openImagePreview(ctx_r2.scan.url, ctx_r2.primaryDisplayTitle + " \u2014 Front"));
    });
    \u0275\u0275elementStart(11, "img", 120);
    \u0275\u0275listener("error", function ScanDetailComponent_Conditional_37_Conditional_19_Conditional_1_Template_img_error_11_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onFrontImageError());
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 3, "smartScan.frontPhotoTitle"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 5, "smartScan.liveness.clickToInspect"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("src", ctx_r2.scan.url, \u0275\u0275sanitizeUrl);
  }
}
function ScanDetailComponent_Conditional_37_Conditional_19_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 115)(1, "mat-icon", 121);
    \u0275\u0275text(2, "broken_image");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h4", 122);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 123);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 2, "smartScan.imageLoadErrorTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 4, "smartScan.imageUnavailableDesc"));
  }
}
function ScanDetailComponent_Conditional_37_Conditional_19_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 114)(1, "div", 116)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 117)(6, "mat-icon", 118);
    \u0275\u0275text(7, "zoom_in");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "button", 119);
    \u0275\u0275listener("click", function ScanDetailComponent_Conditional_37_Conditional_19_Conditional_3_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openImagePreview(ctx_r2.scan.backUrl, ctx_r2.primaryDisplayTitle + " \u2014 Back"));
    });
    \u0275\u0275elementStart(11, "img", 124);
    \u0275\u0275listener("error", function ScanDetailComponent_Conditional_37_Conditional_19_Conditional_3_Template_img_error_11_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onBackImageError());
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 3, "smartScan.backPhotoTitle"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 5, "smartScan.liveness.clickToInspect"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("src", ctx_r2.scan.backUrl, \u0275\u0275sanitizeUrl);
  }
}
function ScanDetailComponent_Conditional_37_Conditional_19_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 115)(1, "mat-icon", 121);
    \u0275\u0275text(2, "broken_image");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h4", 122);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 123);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 2, "smartScan.imageLoadErrorTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 4, "smartScan.imageUnavailableDesc"));
  }
}
function ScanDetailComponent_Conditional_37_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59);
    \u0275\u0275template(1, ScanDetailComponent_Conditional_37_Conditional_19_Conditional_1_Template, 12, 7, "div", 114)(2, ScanDetailComponent_Conditional_37_Conditional_19_Conditional_2_Template, 9, 6, "div", 115)(3, ScanDetailComponent_Conditional_37_Conditional_19_Conditional_3_Template, 12, 7, "div", 114)(4, ScanDetailComponent_Conditional_37_Conditional_19_Conditional_4_Template, 9, 6, "div", 115);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r2.scan.url && ctx_r2.scan.backUrl ? "md:grid-cols-2" : "");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.scan.url && !ctx_r2.frontImageFailed ? 1 : ctx_r2.scan.url && ctx_r2.frontImageFailed ? 2 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.scan.backUrl && !ctx_r2.backImageFailed ? 3 : ctx_r2.scan.backUrl && ctx_r2.backImageFailed ? 4 : -1);
  }
}
function ScanDetailComponent_Conditional_37_Conditional_20_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, "smartScan.imagePurgedPlaceholderDesc", \u0275\u0275pureFunction1(4, _c3, ctx_r2.purgeDate)), " ");
  }
}
function ScanDetailComponent_Conditional_37_Conditional_20_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartScan.retentionNoStorageBannerDesc"), " ");
  }
}
function ScanDetailComponent_Conditional_37_Conditional_20_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartScan.imageUnavailableDesc"), " ");
  }
}
function ScanDetailComponent_Conditional_37_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 60)(1, "div", 125);
    \u0275\u0275element(2, "mat-icon", 126);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h4", 122);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 127);
    \u0275\u0275template(7, ScanDetailComponent_Conditional_37_Conditional_20_Conditional_7_Template, 2, 6)(8, ScanDetailComponent_Conditional_37_Conditional_20_Conditional_8_Template, 2, 3)(9, ScanDetailComponent_Conditional_37_Conditional_20_Conditional_9_Template, 2, 3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("svgIcon", "heroicons_outline:shield-check");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 3, "smartScan.imagePurgedPlaceholderTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.isPurged ? 7 : ctx_r2.isNoStorage ? 8 : 9);
  }
}
function ScanDetailComponent_Conditional_37_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 67);
    \u0275\u0275element(1, "span", 33);
    \u0275\u0275elementStart(2, "span", 128);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const cls_r9 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", cls_r9.isMatch ? "bg-emerald-500" : "bg-rose-500");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", cls_r9.isMatch ? "text-zinc-900 dark:text-zinc-100" : "text-rose-700 dark:text-rose-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", cls_r9.detectedDocumentType, " \xB7 ", ctx_r2.confidencePercent, "% ");
  }
}
function ScanDetailComponent_Conditional_37_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function ScanDetailComponent_Conditional_37_Conditional_49_Conditional_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 132);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const classification_r11 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", classification_r11.reason, " ");
  }
}
function ScanDetailComponent_Conditional_37_Conditional_49_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 129)(1, "button", 130);
    \u0275\u0275listener("click", function ScanDetailComponent_Conditional_37_Conditional_49_Conditional_0_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.showClassificationReason = !ctx_r2.showClassificationReason);
    });
    \u0275\u0275elementStart(2, "mat-icon", 131);
    \u0275\u0275text(3, "chevron_right");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, ScanDetailComponent_Conditional_37_Conditional_49_Conditional_0_Conditional_8_Template, 2, 1, "p", 132);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const classification_r11 = \u0275\u0275nextContext();
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(9, _c4, ctx_r2.showClassificationReason));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate3(" ", classification_r11.isMatch ? \u0275\u0275pipeBind1(6, 5, "smartScan.classificationMatch") : \u0275\u0275pipeBind1(7, 7, "smartScan.classificationMismatch"), " (", classification_r11.requestedDocumentType, " \u2192 ", classification_r11.detectedDocumentType, ") ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.showClassificationReason ? 8 : -1);
  }
}
function ScanDetailComponent_Conditional_37_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ScanDetailComponent_Conditional_37_Conditional_49_Conditional_0_Template, 9, 11, "div", 129);
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.reason ? 0 : -1);
  }
}
function ScanDetailComponent_Conditional_37_Conditional_62_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 133);
    \u0275\u0275listener("click", function ScanDetailComponent_Conditional_37_Conditional_62_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.copyJson());
    });
    \u0275\u0275elementStart(1, "mat-icon", 118);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.copyFeedback ? "check" : "content_copy");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.copyFeedback ? \u0275\u0275pipeBind1(5, 2, "smartScan.copied") : \u0275\u0275pipeBind1(6, 4, "smartScan.copyJson"));
  }
}
function ScanDetailComponent_Conditional_37_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 58)(1, "pre", 134);
    \u0275\u0275element(2, "code", 135);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("innerHTML", ctx_r2.highlightedJson, \u0275\u0275sanitizeHtml);
  }
}
function ScanDetailComponent_Conditional_37_Conditional_64_For_3_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h3", 97);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r13 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, section_r13.labelKey), " ");
  }
}
function ScanDetailComponent_Conditional_37_Conditional_64_For_3_Conditional_0_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 140)(1, "span", 141);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 142);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r14 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", f_r14.key, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", f_r14.value, " ");
  }
}
function ScanDetailComponent_Conditional_37_Conditional_64_For_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 138);
    \u0275\u0275template(1, ScanDetailComponent_Conditional_37_Conditional_64_For_3_Conditional_0_Conditional_1_Template, 3, 3, "h3", 97);
    \u0275\u0275elementStart(2, "div", 139);
    \u0275\u0275repeaterCreate(3, ScanDetailComponent_Conditional_37_Conditional_64_For_3_Conditional_0_For_4_Template, 5, 2, "div", 140, _forTrack1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const section_r13 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r13.labelKey ? 1 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(section_r13.fields);
  }
}
function ScanDetailComponent_Conditional_37_Conditional_64_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ScanDetailComponent_Conditional_37_Conditional_64_For_3_Conditional_0_Template, 5, 1, "div", 138);
  }
  if (rf & 2) {
    const section_r13 = ctx.$implicit;
    \u0275\u0275conditional(section_r13.fields.length ? 0 : -1);
  }
}
function ScanDetailComponent_Conditional_37_Conditional_64_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 137);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartScan.liveness.noExtractedFields"), " ");
  }
}
function ScanDetailComponent_Conditional_37_Conditional_64_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 73);
    \u0275\u0275element(1, "barcode-validation-panel", 136);
    \u0275\u0275repeaterCreate(2, ScanDetailComponent_Conditional_37_Conditional_64_For_3_Template, 1, 1, null, null, _forTrack0);
    \u0275\u0275template(4, ScanDetailComponent_Conditional_37_Conditional_64_Conditional_4_Template, 3, 3, "p", 137);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("validation", ctx_r2.barcodeValidation());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.extractionSections());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.getExtractionFields().length === 0 ? 4 : -1);
  }
}
function ScanDetailComponent_Conditional_37_Conditional_71_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "circle", 80);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r2.summaryRingIsAlert ? "stroke-rose-600 dark:stroke-rose-500" : "stroke-zinc-900 dark:stroke-zinc-100");
    \u0275\u0275attribute("r", ctx_r2.ringRadius)("stroke-dasharray", ctx_r2.ringCircumference)("stroke-dashoffset", ctx_r2.summaryRingDashOffset);
  }
}
function ScanDetailComponent_Conditional_37_Conditional_84_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275pipe(2, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", ctx.isLive ? \u0275\u0275pipeBind1(1, 1, "smartScan.liveness.verdict.live") : \u0275\u0275pipeBind1(2, 3, "smartScan.liveness.verdict.spoof"), " ");
  }
}
function ScanDetailComponent_Conditional_37_Conditional_85_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.getStatusLabel(ctx_r2.scan.status), " ");
  }
}
function ScanDetailComponent_Conditional_37_Conditional_102_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 90);
    \u0275\u0275element(1, "span", 33);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cls_r15 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", cls_r15.isMatch ? "text-zinc-900 dark:text-zinc-100" : "text-rose-700 dark:text-rose-400");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", cls_r15.isMatch ? "bg-emerald-500" : "bg-rose-500");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", cls_r15.detectedDocumentType, " (", ctx_r2.confidencePercent, "%) ");
  }
}
function ScanDetailComponent_Conditional_37_Conditional_103_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 91);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function ScanDetailComponent_Conditional_37_Conditional_116_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 90);
    \u0275\u0275element(1, "span", 33);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const liv_r16 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", liv_r16.isLive ? "text-zinc-900 dark:text-zinc-100" : "text-rose-700 dark:text-rose-400");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", liv_r16.isLive ? "bg-emerald-500" : "bg-rose-500");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", liv_r16.isLive ? ctx_r2.livenessScorePercent + "%" : \u0275\u0275pipeBind1(3, 3, "smartScan.liveness.shortSpoof"), " ");
  }
}
function ScanDetailComponent_Conditional_37_Conditional_117_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 93);
    \u0275\u0275element(1, "span", 36);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "smartScan.liveness.status.notRun"), " ");
  }
}
function ScanDetailComponent_Conditional_37_Conditional_122_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 94);
    \u0275\u0275element(1, "span", 33);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sc_r17 = ctx;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", sc_r17.status === "completed" ? "bg-emerald-500" : sc_r17.status === "failed" ? "bg-rose-500" : "bg-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", sc_r17.status, " ");
  }
}
function ScanDetailComponent_Conditional_37_Conditional_123_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 91);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function ScanDetailComponent_Conditional_37_Conditional_124_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 145);
    \u0275\u0275listener("click", function ScanDetailComponent_Conditional_37_Conditional_124_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.runDocumentLiveness());
    });
    \u0275\u0275elementStart(1, "mat-icon", 44);
    \u0275\u0275text(2, "shield");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r2.livenessLoading());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 2, "smartScan.liveness.runCta"));
  }
}
function ScanDetailComponent_Conditional_37_Conditional_124_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 146);
    \u0275\u0275listener("click", function ScanDetailComponent_Conditional_37_Conditional_124_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.scrollToForensics());
    });
    \u0275\u0275elementStart(1, "mat-icon", 45);
    \u0275\u0275text(2, "verified_user");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "smartScan.liveness.inspectForensics"));
  }
}
function ScanDetailComponent_Conditional_37_Conditional_124_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 95);
    \u0275\u0275template(1, ScanDetailComponent_Conditional_37_Conditional_124_Conditional_1_Template, 6, 4, "button", 143)(2, ScanDetailComponent_Conditional_37_Conditional_124_Conditional_2_Template, 6, 3, "button", 144);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.resolvedLiveness ? 1 : 2);
  }
}
function ScanDetailComponent_Conditional_37_Conditional_125_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 96)(1, "div", 147);
    \u0275\u0275element(2, "scan-tool-smart-check-result", 148);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("scanResult", ctx_r2.scanAsResult)("documentType", ctx_r2.documentType);
  }
}
function ScanDetailComponent_Conditional_37_Conditional_142_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 99)(1, "dt", 88);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "dd", 149);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "smartScan.documentNumber"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.scan.documentNumber);
  }
}
function ScanDetailComponent_Conditional_37_Conditional_155_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 99)(1, "dt", 88);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "dd", 150);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "smartScan.liveness.creditsCharged"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx.total, " ");
  }
}
function ScanDetailComponent_Conditional_37_Conditional_169_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 112);
  }
}
function ScanDetailComponent_Conditional_37_Conditional_170_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 45);
    \u0275\u0275text(1, "delete_forever");
    \u0275\u0275elementEnd();
  }
}
function ScanDetailComponent_Conditional_37_Conditional_175_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 112);
  }
}
function ScanDetailComponent_Conditional_37_Conditional_176_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 45);
    \u0275\u0275text(1, "delete");
    \u0275\u0275elementEnd();
  }
}
function ScanDetailComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 24)(1, "div", 51)(2, "section", 52)(3, "div", 53)(4, "div")(5, "h2", 54);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 55);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 56)(12, "span", 57);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 57);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 58);
    \u0275\u0275template(19, ScanDetailComponent_Conditional_37_Conditional_19_Template, 5, 3, "div", 59)(20, ScanDetailComponent_Conditional_37_Conditional_20_Template, 10, 5, "div", 60);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 61)(22, "div", 62)(23, "div")(24, "div", 63);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 64);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div")(30, "div", 63);
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "div", 65);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div")(36, "div", 63);
    \u0275\u0275text(37);
    \u0275\u0275pipe(38, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "div", 66);
    \u0275\u0275text(40);
    \u0275\u0275pipe(41, "transloco");
    \u0275\u0275pipe(42, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div")(44, "div", 63);
    \u0275\u0275text(45);
    \u0275\u0275pipe(46, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(47, ScanDetailComponent_Conditional_37_Conditional_47_Template, 4, 4, "div", 67)(48, ScanDetailComponent_Conditional_37_Conditional_48_Template, 2, 0, "div", 49);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(49, ScanDetailComponent_Conditional_37_Conditional_49_Template, 1, 1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "div", 68)(51, "document-liveness-forensics-panel", 69);
    \u0275\u0275listener("configChange", function ScanDetailComponent_Conditional_37_Template_document_liveness_forensics_panel_configChange_51_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onLivenessConfigChange($event));
    })("runRequested", function ScanDetailComponent_Conditional_37_Template_document_liveness_forensics_panel_runRequested_51_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.runDocumentLiveness($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "section", 70)(53, "div", 71)(54, "div")(55, "h2", 54);
    \u0275\u0275text(56);
    \u0275\u0275pipe(57, "transloco");
    \u0275\u0275pipe(58, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "p", 55);
    \u0275\u0275text(60);
    \u0275\u0275pipe(61, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(62, ScanDetailComponent_Conditional_37_Conditional_62_Template, 7, 6, "button", 72);
    \u0275\u0275elementEnd();
    \u0275\u0275template(63, ScanDetailComponent_Conditional_37_Conditional_63_Template, 3, 1, "div", 58)(64, ScanDetailComponent_Conditional_37_Conditional_64_Template, 5, 2, "div", 73);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(65, "aside", 74)(66, "section", 75)(67, "div", 76)(68, "div", 77);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(69, "svg", 78);
    \u0275\u0275element(70, "circle", 79);
    \u0275\u0275template(71, ScanDetailComponent_Conditional_37_Conditional_71_Template, 1, 4, ":svg:circle", 80);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(72, "div", 81)(73, "span", 82);
    \u0275\u0275text(74);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(75, "span", 83);
    \u0275\u0275text(76);
    \u0275\u0275pipe(77, "transloco");
    \u0275\u0275pipe(78, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(79, "div", 13)(80, "div", 84);
    \u0275\u0275text(81);
    \u0275\u0275pipe(82, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(83, "div", 85);
    \u0275\u0275template(84, ScanDetailComponent_Conditional_37_Conditional_84_Template, 3, 5)(85, ScanDetailComponent_Conditional_37_Conditional_85_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "p", 49);
    \u0275\u0275text(87);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(88, "div", 86)(89, "div", 87)(90, "span", 88);
    \u0275\u0275text(91);
    \u0275\u0275pipe(92, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(93, "span", 89);
    \u0275\u0275element(94, "span", 33);
    \u0275\u0275text(95);
    \u0275\u0275pipe(96, "transloco");
    \u0275\u0275pipe(97, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(98, "div", 87)(99, "span", 88);
    \u0275\u0275text(100);
    \u0275\u0275pipe(101, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(102, ScanDetailComponent_Conditional_37_Conditional_102_Template, 3, 4, "span", 90)(103, ScanDetailComponent_Conditional_37_Conditional_103_Template, 2, 0, "span", 91);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(104, "div", 87)(105, "span", 88);
    \u0275\u0275text(106);
    \u0275\u0275pipe(107, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(108, "span", 92);
    \u0275\u0275element(109, "span", 33);
    \u0275\u0275text(110);
    \u0275\u0275pipe(111, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(112, "div", 87)(113, "span", 88);
    \u0275\u0275text(114);
    \u0275\u0275pipe(115, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(116, ScanDetailComponent_Conditional_37_Conditional_116_Template, 4, 5, "span", 90)(117, ScanDetailComponent_Conditional_37_Conditional_117_Template, 4, 3, "span", 93);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(118, "div", 87)(119, "span", 88);
    \u0275\u0275text(120);
    \u0275\u0275pipe(121, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(122, ScanDetailComponent_Conditional_37_Conditional_122_Template, 3, 2, "span", 94)(123, ScanDetailComponent_Conditional_37_Conditional_123_Template, 2, 0, "span", 91);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(124, ScanDetailComponent_Conditional_37_Conditional_124_Template, 3, 1, "div", 95);
    \u0275\u0275elementEnd();
    \u0275\u0275template(125, ScanDetailComponent_Conditional_37_Conditional_125_Template, 3, 2, "section", 96);
    \u0275\u0275elementStart(126, "section", 75)(127, "h3", 97);
    \u0275\u0275text(128);
    \u0275\u0275pipe(129, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(130, "dl", 98)(131, "div", 99)(132, "dt", 88);
    \u0275\u0275text(133, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(134, "dd", 100);
    \u0275\u0275text(135);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(136, "div", 99)(137, "dt", 88);
    \u0275\u0275text(138);
    \u0275\u0275pipe(139, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(140, "dd", 101);
    \u0275\u0275text(141);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(142, ScanDetailComponent_Conditional_37_Conditional_142_Template, 6, 4, "div", 99);
    \u0275\u0275elementStart(143, "div", 99)(144, "dt", 88);
    \u0275\u0275text(145);
    \u0275\u0275pipe(146, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(147, "dd", 102);
    \u0275\u0275text(148);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(149, "div", 99)(150, "dt", 88);
    \u0275\u0275text(151);
    \u0275\u0275pipe(152, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(153, "dd", 103);
    \u0275\u0275text(154);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(155, ScanDetailComponent_Conditional_37_Conditional_155_Template, 6, 4, "div", 99);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(156, "details", 104)(157, "summary", 105)(158, "span", 106)(159, "mat-icon", 107);
    \u0275\u0275text(160, "warning_amber");
    \u0275\u0275elementEnd();
    \u0275\u0275text(161);
    \u0275\u0275pipe(162, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(163, "mat-icon", 108);
    \u0275\u0275text(164, "expand_more");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(165, "div", 109)(166, "span", 110);
    \u0275\u0275pipe(167, "transloco");
    \u0275\u0275elementStart(168, "button", 111);
    \u0275\u0275listener("click", function ScanDetailComponent_Conditional_37_Template_button_click_168_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.confirmEraseData());
    });
    \u0275\u0275template(169, ScanDetailComponent_Conditional_37_Conditional_169_Template, 1, 0, "mat-spinner", 112)(170, ScanDetailComponent_Conditional_37_Conditional_170_Template, 2, 0, "mat-icon", 45);
    \u0275\u0275elementStart(171, "span");
    \u0275\u0275text(172);
    \u0275\u0275pipe(173, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(174, "button", 113);
    \u0275\u0275listener("click", function ScanDetailComponent_Conditional_37_Template_button_click_174_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.confirmDelete());
    });
    \u0275\u0275template(175, ScanDetailComponent_Conditional_37_Conditional_175_Template, 1, 0, "mat-spinner", 112)(176, ScanDetailComponent_Conditional_37_Conditional_176_Template, 2, 0, "mat-icon", 45);
    \u0275\u0275elementStart(177, "span");
    \u0275\u0275text(178);
    \u0275\u0275pipe(179, "transloco");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_14_0;
    let tmp_15_0;
    let tmp_32_0;
    let tmp_38_0;
    let tmp_43_0;
    let tmp_45_0;
    let tmp_57_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 67, "smartScan.liveness.evidenceTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 69, ctx_r2.singlePhoto ? "smartScan.onePhotoHelp" : "smartScan.resultsSidesHelp"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 71, (ctx_r2.scan.scanTemplate == null ? null : ctx_r2.scan.scanTemplate.owned) ? "smartScan.yourFields" : "smartScan.verifikFields"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 73, ctx_r2.singlePhoto ? "smartScan.onePhoto" : "smartScan.backRequired"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.scan.url || ctx_r2.scan.backUrl ? 19 : 20);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(26, 75, "smartScan.liveness.provenance.whatScanned"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", (ctx_r2.scan.scanTemplate == null ? null : ctx_r2.scan.scanTemplate.name) || ctx_r2.scan.documentType, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(32, 77, "smartScan.liveness.provenance.howChecked"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.getMethodLabel(ctx_r2.scan.validationMethod), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(38, 79, "smartScan.liveness.provenance.sidesCaptured"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.scan.backUrl ? \u0275\u0275pipeBind1(41, 81, "smartScan.liveness.provenance.frontAndBack") : \u0275\u0275pipeBind1(42, 83, "smartScan.liveness.provenance.frontOnly"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(46, 85, "smartScan.liveness.provenance.classification"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_14_0 = ctx_r2.getClassification()) ? 47 : 48, tmp_14_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_15_0 = ctx_r2.getClassification()) ? 49 : -1, tmp_15_0);
    \u0275\u0275advance(2);
    \u0275\u0275property("liveness", ctx_r2.resolvedLiveness)("loading", ctx_r2.livenessLoading())("error", ctx_r2.livenessError())("canRun", true)("hasImage", ctx_r2.hasPrimaryImage)("config", ctx_r2.livenessConfig());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r2.showRawJson ? \u0275\u0275pipeBind1(57, 87, "smartScan.rawJson") : \u0275\u0275pipeBind1(58, 89, "smartScan.extractedFields"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", ctx_r2.getExtractionFields().length, " ", \u0275\u0275pipeBind1(61, 91, "smartScan.liveness.fieldsExtracted"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.showRawJson ? 62 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.showRawJson ? 63 : 64);
    \u0275\u0275advance(7);
    \u0275\u0275attribute("r", ctx_r2.ringRadius);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.summaryRingPercent !== null ? 71 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.summaryRingIsAlert ? "text-rose-700 dark:text-rose-400" : "text-zinc-900 dark:text-zinc-100");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.summaryRingPercent !== null ? ctx_r2.summaryRingPercent + "%" : "\u2014", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.resolvedLiveness ? \u0275\u0275pipeBind1(77, 93, "smartScan.liveness.shortLive") : \u0275\u0275pipeBind1(78, 95, "smartScan.liveness.ocrLabel"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(82, 97, "smartScan.liveness.verdictSummary"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_32_0 = ctx_r2.resolvedLiveness) ? 84 : 85, tmp_32_0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.getMethodLabel(ctx_r2.scan.validationMethod), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(92, 99, "smartScan.liveness.stage.capture"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r2.hasPrimaryImage ? "bg-emerald-500" : "bg-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.hasPrimaryImage ? \u0275\u0275pipeBind1(96, 101, "smartScan.liveness.stage.stored") : \u0275\u0275pipeBind1(97, 103, "smartScan.liveness.stage.purged"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(101, 105, "smartScan.liveness.provenance.classification"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_38_0 = ctx_r2.getClassification()) ? 102 : 103, tmp_38_0);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(107, 107, "smartScan.liveness.stage.ocr"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r2.getExtractionFields().length ? "bg-emerald-500" : "bg-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r2.getExtractionFields().length, " ", \u0275\u0275pipeBind1(111, 109, "smartScan.liveness.fieldsLabel"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(115, 111, "smartScan.liveness.title"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_43_0 = ctx_r2.resolvedLiveness) ? 116 : 117, tmp_43_0);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(121, 113, "smartScan.governmentCheckTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_45_0 = ctx_r2.resolvedSmartCheck) ? 122 : 123, tmp_45_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.hasPrimaryImage ? 124 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.resolvedSmartCheck && ctx_r2.scanAsResult ? 125 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(129, 115, "smartScan.scanInfo"), " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r2.scan._id);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(139, 117, "smartScan.documentType"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.scan.documentType);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.scan.documentNumber ? 142 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(146, 119, "smartScan.method"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.getMethodLabel(ctx_r2.scan.validationMethod));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(152, 121, "smartScan.date"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.formatDate(ctx_r2.scan.createdAt));
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_57_0 = ctx_r2.resolvedCost) ? 155 : -1, tmp_57_0);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(162, 123, "smartScan.moreActions"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("matTooltip", ctx_r2.allowManualDelete === false ? \u0275\u0275pipeBind1(167, 125, "settings.dataRetention.eraseDisabled") : "")("matTooltipDisabled", ctx_r2.allowManualDelete !== false);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.eraseAccessLoading || ctx_r2.allowManualDelete === false || ctx_r2.eraseLoading || ctx_r2.deleteLoading);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.eraseLoading ? 169 : 170);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(173, 127, "settings.dataRetention.eraseData"));
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.deleteLoading);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.deleteLoading ? 175 : 176);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(179, 129, "smartScan.deleteScan"));
  }
}
function ScanDetailComponent_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275element(1, "img", 151);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r2.lightboxSrc, \u0275\u0275sanitizeUrl)("alt", ctx_r2.lightboxTitle);
  }
}
var SUMMARY_RING_RADIUS = 34;
var SUMMARY_RING_CIRCUMFERENCE = 2 * Math.PI * SUMMARY_RING_RADIUS;
var ScanDetailComponent = class _ScanDetailComponent {
  constructor() {
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._scanService = inject(SmartScanService);
    this._cdr = inject(ChangeDetectorRef);
    this._dialog = inject(MatDialog);
    this._snackBar = inject(MatSnackBar);
    this._retention = inject(DataRetentionService);
    this._transloco = inject(TranslocoService);
    this._highlightService = inject(FuseHighlightService);
    this._domSanitizer = inject(DomSanitizer);
    this.ringRadius = SUMMARY_RING_RADIUS;
    this.ringCircumference = SUMMARY_RING_CIRCUMFERENCE;
    this.scan = null;
    this.documentType = null;
    this.templateFields = [];
    this.loading = true;
    this.errorMessage = null;
    this.deleteLoading = false;
    this.deleteError = null;
    this.allowManualDelete = null;
    this.eraseAccessLoading = false;
    this.eraseLoading = false;
    this.eraseErrorKey = null;
    this.showRawJson = false;
    this.showClassificationReason = false;
    this.frontImageFailed = false;
    this.backImageFailed = false;
    this.copyFeedback = false;
    this.idCopyFeedback = false;
    this._copyFeedbackTimeout = null;
    this._idCopyTimeout = null;
    this.livenessConfig = signal(buildDefaultLivenessConfig(true));
    this.livenessLoading = signal(false);
    this.livenessError = signal(null);
    this.lightboxSrc = null;
    this.lightboxTitle = "";
  }
  ngOnInit() {
    const id = this._route.snapshot.paramMap.get("id");
    if (!id) {
      this.goBack();
      return;
    }
    this._scanService.getScan(id).subscribe({
      next: (res) => {
        this.scan = res.data;
        this.frontImageFailed = false;
        this.backImageFailed = false;
        const cls = this.getClassification();
        this.showClassificationReason = cls ? !cls.isMatch : false;
        this.loading = false;
        this.loadTemplateFields();
        this.loadDocumentTypeMeta();
        this.loadEraseAccess();
        this.hydrateLivenessIfNeeded();
        this._cdr.markForCheck();
      },
      error: () => {
        this.errorMessage = "Failed to load scan details";
        this.loading = false;
        this._cdr.markForCheck();
      }
    });
  }
  hydrateLivenessIfNeeded() {
    const raw = this.scan?.documentLiveness;
    if (typeof raw === "string" && raw.trim()) {
      this._scanService.getDocumentLiveness(raw).subscribe({
        next: (res) => {
          if (this.scan && res?.data) {
            this.scan = __spreadProps(__spreadValues({}, this.scan), { documentLiveness: res.data });
            this._cdr.markForCheck();
          }
        },
        error: () => {
        }
      });
    }
  }
  get resolvedLiveness() {
    return resolveDocumentLivenessObject(this.scan?.documentLiveness);
  }
  get livenessScorePercent() {
    const liv = this.resolvedLiveness;
    return liv ? normalizeLivenessPercent(liv.aggregatedScore) : 0;
  }
  get hasPrimaryImage() {
    return Boolean(this.scan?.url && !this.frontImageFailed);
  }
  get shortScanId() {
    const id = this.scan?._id || "";
    return id.length > 6 ? `#${id.slice(-6).toUpperCase()}` : id ? `#${id.toUpperCase()}` : "";
  }
  get primaryDisplayTitle() {
    if (!this.scan)
      return "";
    const name = this.scan.scanTemplate?.name || this.documentType?.name;
    if (name && name.toLowerCase() !== (this.scan.documentType || "").toLowerCase()) {
      return `${this.scan.documentType} \u2014 ${name}`;
    }
    return this.scan.documentType || this._transloco.translate("smartScan.detail");
  }
  get summaryRingPercent() {
    if (this.resolvedLiveness)
      return this.livenessScorePercent;
    const cls = this.getClassification();
    if (cls)
      return this.confidencePercent;
    return null;
  }
  get summaryRingIsAlert() {
    if (this.resolvedLiveness)
      return !this.resolvedLiveness.isLive;
    const cls = this.getClassification();
    if (cls)
      return !cls.isMatch;
    return false;
  }
  get summaryRingDashOffset() {
    const pct = this.summaryRingPercent ?? 0;
    return SUMMARY_RING_CIRCUMFERENCE * (1 - pct / 100);
  }
  onLivenessConfigChange(next) {
    this.livenessConfig.set(next);
  }
  runDocumentLiveness(cfg = this.livenessConfig()) {
    if (!this.scan?._id || !this.scan.url || this.livenessLoading())
      return;
    this.livenessConfig.set(__spreadProps(__spreadValues({}, cfg), { enabled: true }));
    this.livenessLoading.set(true);
    this.livenessError.set(null);
    const payload = buildLivenessRequestPayload(this.scan.url, cfg, this.scan._id);
    this._scanService.runDocumentLiveness(payload).subscribe({
      next: (res) => {
        const livenessData = res?.data ?? null;
        if (this.scan && livenessData) {
          this.scan = __spreadProps(__spreadValues({}, this.scan), { documentLiveness: livenessData });
        }
        this.livenessLoading.set(false);
        this._snackBar.open(this._transloco.translate("smartScan.liveness.completedToast"), void 0, { duration: 3500 });
        this._cdr.markForCheck();
      },
      error: (err) => {
        const rawMsg = err?.error?.message || err?.message || this._transloco.translate("smartScan.liveness.failedToast");
        this.livenessError.set(String(rawMsg).replace(/^\d{3}:\s*/, ""));
        this.livenessLoading.set(false);
        this._cdr.markForCheck();
      }
    });
  }
  scrollToForensics() {
    const el = document.getElementById("scan-liveness-forensics");
    if (el)
      el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  copyScanId() {
    if (!this.scan?._id)
      return;
    navigator.clipboard.writeText(this.scan._id).then(() => {
      if (this._idCopyTimeout)
        clearTimeout(this._idCopyTimeout);
      this.idCopyFeedback = true;
      this._cdr.markForCheck();
      this._idCopyTimeout = setTimeout(() => {
        this.idCopyFeedback = false;
        this._idCopyTimeout = null;
        this._cdr.markForCheck();
      }, 1500);
    });
  }
  openImagePreview(imageSrc, title) {
    if (!imageSrc)
      return;
    this.lightboxSrc = imageSrc;
    this.lightboxTitle = title || this.scan?.documentType || "Document";
    this._cdr.detectChanges();
    const dialog = this.evidenceLightboxRef?.nativeElement;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }
  closeLightbox() {
    const dialog = this.evidenceLightboxRef?.nativeElement;
    if (dialog?.open) {
      dialog.close();
    }
  }
  onLightboxClick(event) {
    const dialog = this.evidenceLightboxRef?.nativeElement;
    if (dialog && event.target === dialog) {
      dialog.close();
    }
  }
  get resolvedSmartCheck() {
    if (!this.scan)
      return null;
    if (this.scan.smartCheck?.status) {
      const _a = this.scan.smartCheck, { creditsCharged: _c } = _a, clean = __objRest(_a, ["creditsCharged"]);
      return clean;
    }
    const score = this.scan.scoreValidation;
    if (!score || typeof score !== "object")
      return null;
    if (typeof score["status"] === "string") {
      const _b = score, { creditsCharged: _c, ocrCreditsCharged: _o } = _b, clean = __objRest(_b, ["creditsCharged", "ocrCreditsCharged"]);
      return clean;
    }
    if (score["fullName"] || score["firstName"] || score["lastName"] || Array.isArray(score["arrayName"])) {
      return {
        status: "completed",
        data: score
      };
    }
    return null;
  }
  get resolvedCost() {
    if (!this.scan)
      return null;
    if (this.scan.cost && (this.scan.cost.ocr != null || this.scan.cost.smartCheck != null)) {
      const ocr2 = this.scan.cost.ocr || 0;
      const smartCheck2 = this.scan.cost.smartCheck || 0;
      return {
        ocr: ocr2,
        smartCheck: smartCheck2,
        total: this.scan.cost.total ?? Number((ocr2 + smartCheck2).toFixed(6))
      };
    }
    const score = this.scan.scoreValidation;
    const ocr = this.scan.creditsCharged ?? score?.ocrCreditsCharged;
    const smartCheck = this.scan.smartCheck?.creditsCharged ?? score?.creditsCharged;
    if (ocr == null && smartCheck == null)
      return null;
    return {
      ocr: ocr || 0,
      smartCheck: smartCheck || 0,
      total: Number(((ocr || 0) + (smartCheck || 0)).toFixed(6))
    };
  }
  get scanAsResult() {
    if (!this.scan)
      return null;
    const cost = this.resolvedCost;
    return {
      _id: this.scan._id,
      documentType: this.scan.documentType,
      documentNumber: this.scan.documentNumber,
      OCRExtraction: this.scan.OCRExtraction,
      status: this.scan.status,
      url: this.scan.url,
      backUrl: this.scan.backUrl,
      cost,
      creditsCharged: cost?.ocr,
      smartCheck: this.resolvedSmartCheck,
      fieldMapping: this.scan.fieldMapping,
      documentLiveness: this.resolvedLiveness
    };
  }
  get isBusinessMode() {
    return this._router.url.startsWith("/smart-business");
  }
  get basePath() {
    return this.isBusinessMode ? "/smart-business/smart-scan" : "/smart-enroll/smart-scan";
  }
  goBack() {
    this._router.navigate([`${this.basePath}/list`]);
  }
  scanAnother() {
    const code = this.scan?.documentType;
    if (!code)
      return;
    this._router.navigate([`${this.basePath}/new`], { queryParams: { documentType: code } });
  }
  onFrontImageError() {
    this.frontImageFailed = true;
    this._cdr.markForCheck();
  }
  onBackImageError() {
    this.backImageFailed = true;
    this._cdr.markForCheck();
  }
  get singlePhoto() {
    const template = this.scan?.scanTemplate;
    if (template)
      return !template.requiresBackSide;
    const back = this.scan?.fieldMapping?.back;
    return !this.scan?.backUrl && !back;
  }
  get isPurged() {
    return isPurged(this.scan?.retention);
  }
  get isNoStorage() {
    return isNoStorage(this.scan?.retention);
  }
  get isEphemeral() {
    return isEphemeral(this.scan?.retention);
  }
  get purgeDate() {
    return this.scan?.retention?.purgedAt ? this.formatDate(this.scan.retention.purgedAt) : null;
  }
  get scheduledPurgeDate() {
    return this.scan?.retention?.purgeAfter ? this.formatDate(this.scan.retention.purgeAfter) : null;
  }
  loadEraseAccess() {
    this.eraseAccessLoading = true;
    this._retention.resolveAllowManualDelete({ projectId: projectIdFromRef(this.scan?.project) }).pipe(finalize(() => {
      this.eraseAccessLoading = false;
      this._cdr.markForCheck();
    })).subscribe((allowed) => {
      this.allowManualDelete = allowed;
    });
  }
  confirmEraseData() {
    if (!this.scan?._id || this.eraseLoading || this.eraseAccessLoading || this.allowManualDelete === false)
      return;
    this.eraseErrorKey = null;
    this._dialog.open(ScanDeleteConfirmDialogComponent, {
      width: "440px",
      data: {
        titleKey: "settings.dataRetention.eraseConfirmTitle",
        messageKey: "settings.dataRetention.eraseConfirmScan",
        cancelKey: "settings.dataRetention.eraseConfirmCancel",
        confirmKey: "settings.dataRetention.eraseConfirmAction"
      }
    }).afterClosed().subscribe((confirmed) => {
      if (!confirmed || !this.scan?._id)
        return;
      const id = this.scan._id;
      this.eraseLoading = true;
      this._cdr.markForCheck();
      this._retention.eraseDocumentValidationFiles(id).pipe(finalize(() => {
        this.eraseLoading = false;
        this._cdr.markForCheck();
      })).subscribe({
        next: () => {
          this._snackBar.open(this._transloco.translate("settings.dataRetention.eraseSuccess"), void 0, {
            duration: 4e3
          });
          this.reloadScan(id);
        },
        error: (err) => this.showEraseError(err)
      });
    });
  }
  confirmDelete() {
    if (!this.scan?._id || this.deleteLoading)
      return;
    this.deleteError = null;
    this._dialog.open(ScanDeleteConfirmDialogComponent, {
      width: "400px",
      data: {
        titleKey: "smartScan.deleteScanTitle",
        messageKey: "smartScan.deleteScanMessage",
        cancelKey: "smartScan.deleteScanCancel",
        confirmKey: "smartScan.deleteScanConfirm"
      }
    }).afterClosed().subscribe((confirmed) => {
      if (!confirmed)
        return;
      this.deleteLoading = true;
      this._cdr.markForCheck();
      this._scanService.deleteScan(this.scan._id).pipe(finalize(() => {
        this.deleteLoading = false;
        this._cdr.markForCheck();
      })).subscribe({
        next: () => {
          this._scanService.getScans(1, this._scanService.pageSize()).subscribe({ error: () => {
          } });
          this.goBack();
        },
        error: (err) => {
          const msg = err?.error?.message || err?.message || this._transloco.translate("smartScan.deleteScanError");
          this.deleteError = msg;
        }
      });
    });
  }
  reloadScan(id) {
    this._scanService.getScan(id).subscribe({
      next: (res) => {
        this.scan = res.data;
        this.frontImageFailed = false;
        this.backImageFailed = false;
        this.hydrateLivenessIfNeeded();
        this._cdr.markForCheck();
      },
      error: () => {
        this.eraseErrorKey = "settings.dataRetention.eraseRefreshFailed";
        this._snackBar.open(this._transloco.translate(this.eraseErrorKey), void 0, { duration: 5e3 });
        this._cdr.markForCheck();
      }
    });
  }
  showEraseError(err) {
    const key = manualEraseErrorKey(err);
    if (key === "settings.dataRetention.eraseDisabled")
      this.allowManualDelete = false;
    this.eraseErrorKey = key;
    this._snackBar.open(this._transloco.translate(key), void 0, { duration: 5e3 });
    this._cdr.markForCheck();
  }
  enrollmentRecordLink() {
    const link = resolveEnrollmentRecordLink(this.scan);
    if (!link)
      return null;
    return ["/smart-enroll/projects", link.projectId, "records", link.recordId];
  }
  getClassification() {
    const ocr = this.scan?.OCRExtraction;
    return ocr?.documentClassification ?? null;
  }
  get confidencePercent() {
    const cls = this.getClassification();
    return Math.round((cls?.confidence ?? 0) * 100);
  }
  barcodeValidation() {
    const extraction = this.scan?.OCRExtraction;
    return extraction?.barcodeValidation || null;
  }
  getExtractionFields() {
    const extraction = this.scan?.OCRExtraction;
    if (!extraction || typeof extraction !== "object")
      return [];
    return Object.entries(extraction).filter(([k]) => k !== "documentClassification" && k !== "barcodeValidation" && !k.startsWith("_")).map(([key, value]) => ({ key, value }));
  }
  extractionSections() {
    const rows = this.getExtractionFields();
    const { front, back } = this.sideKeys();
    if (!front.size && !back.size)
      return [{ id: "all", labelKey: "", fields: rows }];
    return [
      { id: "front", labelKey: "smartScan.frontPhotoTitle", fields: rows.filter((row) => front.has(row.key)) },
      {
        id: "back",
        labelKey: "smartScan.backPhotoTitle",
        fields: this.singlePhoto ? [] : rows.filter((row) => back.has(row.key))
      },
      {
        id: "other",
        labelKey: "smartScan.otherFields",
        fields: rows.filter((row) => !front.has(row.key) && !back.has(row.key))
      }
    ];
  }
  loadDocumentTypeMeta() {
    const code = this.scan?.documentType;
    if (!code)
      return;
    this._scanService.getDocumentTypesByCode(code).subscribe({
      next: (types) => {
        const owned = types.find((type) => type.client);
        this.documentType = owned || types[0] || null;
        this._cdr.markForCheck();
      },
      error: () => {
        this.documentType = null;
      }
    });
  }
  loadTemplateFields() {
    const mapping = this.scan?.fieldMapping;
    if (mapping?.front && Object.keys(mapping.front).length || mapping?.back && Object.keys(mapping.back).length)
      return;
    const code = this.scan?.documentType;
    if (!code)
      return;
    this._scanService.getPromptTemplatesByCode(code).subscribe({
      next: (response) => {
        const rows = Array.isArray(response.data) ? response.data : [];
        this.templateFields = rows.find((row) => row.fields?.length)?.fields || [];
        this._cdr.markForCheck();
      },
      error: () => {
        this.templateFields = [];
      }
    });
  }
  sideKeys() {
    const mapping = this.scan?.fieldMapping;
    if (mapping?.front || mapping?.back) {
      return {
        front: new Set(Object.keys(mapping.front || {})),
        back: new Set(Object.keys(mapping.back || {}))
      };
    }
    return {
      front: new Set(this.templateFields.filter((field) => field.page !== 1).map((field) => field.mapKey).filter(Boolean)),
      back: new Set(this.templateFields.filter((field) => field.page === 1).map((field) => field.mapKey).filter(Boolean))
    };
  }
  formatDate(date) {
    if (!date)
      return "\u2014";
    return DateTime.fromISO(date).toFormat("MMM dd, yyyy HH:mm");
  }
  getStatusDotClass(status) {
    if (status === "ACTIVE" || status === "ACTIVE_BUT_UNVERIFIED")
      return "bg-emerald-500";
    if (status === "ASSESSING")
      return "bg-zinc-400";
    return "bg-rose-500";
  }
  getStatusPillClass(status) {
    if (status === "ACTIVE" || status === "ACTIVE_BUT_UNVERIFIED" || status === "ASSESSING") {
      return "border-zinc-200/90 bg-white text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100";
    }
    return "border-rose-200/90 bg-rose-50/70 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200";
  }
  getStatusLabel(status) {
    if (status === "ACTIVE" || status === "ACTIVE_BUT_UNVERIFIED")
      return "Active";
    if (status === "ASSESSING")
      return "Assessing";
    return status;
  }
  getMethodLabel(method) {
    const map = {
      SCAN_AGENT: "Scan Agent \u2605",
      SCAN_STUDIO: "Scan Studio v3",
      SCAN_PROMPT: "Scan Prompt"
    };
    return map[method] ?? method;
  }
  get formattedJson() {
    if (!this.scan)
      return "";
    const cost = this.resolvedCost;
    const smartCheck = this.resolvedSmartCheck;
    const liveness = sanitizeLivenessForRawJson(this.resolvedLiveness);
    if (!smartCheck && !cost && !liveness) {
      return this.scan.OCRExtraction != null ? JSON.stringify(this.scan.OCRExtraction, null, 2) : "";
    }
    const payload = {
      OCRExtraction: this.scan.OCRExtraction
    };
    if (liveness)
      payload["documentLiveness"] = liveness;
    if (smartCheck)
      payload["smartCheck"] = smartCheck;
    if (cost)
      payload["cost"] = cost;
    return JSON.stringify(payload, null, 2);
  }
  get highlightedJson() {
    const json = this.formattedJson;
    if (!json)
      return "";
    const html = this._highlightService.highlight(json, "json");
    const sanitized = this._domSanitizer.sanitize(SecurityContext.HTML, html);
    return sanitized ?? "";
  }
  copyJson() {
    const json = this.formattedJson;
    if (!json)
      return;
    navigator.clipboard.writeText(json).then(() => {
      if (this._copyFeedbackTimeout)
        clearTimeout(this._copyFeedbackTimeout);
      this.copyFeedback = true;
      this._cdr.markForCheck();
      this._copyFeedbackTimeout = setTimeout(() => {
        this.copyFeedback = false;
        this._copyFeedbackTimeout = null;
        this._cdr.markForCheck();
      }, 1500);
    });
  }
  static {
    this.\u0275fac = function ScanDetailComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ScanDetailComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ScanDetailComponent, selectors: [["scan-detail"]], viewQuery: function ScanDetailComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.evidenceLightboxRef = _t.first);
      }
    }, decls: 48, vars: 24, consts: [["evidenceLightbox", ""], [1, "scan-detail-root", "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "border-b", "border-zinc-200/85", "bg-white", "px-5", "py-5", "dark:border-zinc-800", "dark:bg-zinc-900", "md:px-8"], [1, "mx-auto", "max-w-[1280px]"], [1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/chat", 1, "cursor-pointer", "text-zinc-700", "underline-offset-4", "hover:underline", "dark:text-zinc-300"], [1, "!h-4", "!w-4", "!text-[16px]", "mx-1.5", "text-zinc-400", 3, "svgIcon"], [1, "cursor-pointer", "text-zinc-700", "underline-offset-4", "hover:underline", "dark:text-zinc-300", 3, "routerLink"], [1, "cursor-default", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-4", "flex", "flex-wrap", "items-start", "justify-between", "gap-4"], [1, "flex", "min-w-0", "flex-1", "items-start", "gap-3"], ["type", "button", 1, "mt-0.5", "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "text-zinc-600", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-300", "dark:hover:bg-zinc-800", 3, "click"], [1, "!h-4", "!w-4", "!text-[18px]"], [1, "min-w-0", "flex-1"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "truncate", "text-xl", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-zinc-100", "md:text-2xl"], [1, "mt-1.5", "flex", "flex-wrap", "items-center", "gap-2", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "shrink-0", "flex-wrap", "items-center", "gap-2"], [1, "flex", "flex-auto", "flex-col", "px-5", "py-6", "md:px-8", "md:py-8"], [1, "mx-auto", "w-full", "max-w-[1280px]", "space-y-5"], [1, "rounded-xl", "border", "border-rose-200/90", "bg-rose-50/70", "px-4", "py-3", "text-xs", "text-rose-900", "dark:border-rose-900/60", "dark:bg-rose-950/30", "dark:text-rose-200"], [1, "flex", "items-start", "gap-3", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-4", "py-3.5", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "flex", "flex-1", "items-center", "justify-center", "py-24"], [1, "rounded-xl", "border", "border-rose-200/90", "bg-rose-50/70", "p-4", "text-sm", "text-rose-900", "dark:border-rose-900/60", "dark:bg-rose-950/30", "dark:text-rose-200"], [1, "grid", "grid-cols-1", "items-start", "gap-6", "lg:grid-cols-[minmax(0,1fr)_328px]"], ["closedby", "any", 1, "evidence-lightbox-dialog", 3, "click"], [1, "evidence-lightbox-panel", 3, "click"], [1, "flex", "items-center", "justify-between", "border-b", "border-zinc-800", "px-4", "py-3", "text-white"], [1, "truncate", "text-xs", "font-semibold", "tracking-wide"], ["type", "button", "aria-label", "Close image preview", 1, "flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "text-zinc-300", "transition-colors", "hover:bg-zinc-800", "hover:text-white", 3, "click"], [1, "!h-4", "!w-4", "!text-[18px]", "!text-white"], [1, "flex", "max-h-[82vh]", "items-center", "justify-center", "overflow-auto", "bg-zinc-950", "p-4"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "px-2.5", "py-0.5", "text-xs", "font-medium", 3, "ngClass"], [1, "h-1.5", "w-1.5", "rounded-full", 3, "ngClass"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "px-2.5", "py-0.5", "text-xs", "font-medium", "tabular-nums", 3, "ngClass"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-zinc-200/80", "bg-zinc-50", "px-2.5", "py-0.5", "text-xs", "font-medium", "text-zinc-500", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-400"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-zinc-400"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded", "border", "border-zinc-200/85", "bg-zinc-50", "px-1.5", "py-0.5", "font-mono", "text-[11px]", "font-medium", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-300", 3, "click", "title"], [1, "!h-3", "!w-3", "!text-[12px]"], [1, "font-mono", "font-medium", "text-zinc-700", "dark:text-zinc-300"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-2", "text-xs", "font-medium", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "routerLink"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "px-3", "py-2", "text-xs", "font-medium", "transition-colors", 3, "click", "ngClass"], [1, "!h-4", "!w-4", "!text-[16px]", 3, "ngClass"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "bg-zinc-900", "px-3.5", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-zinc-200", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"], [1, "!h-4", "!w-4", "!text-[16px]"], [1, "flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/90", "bg-zinc-50", "text-zinc-600", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-300"], [1, "!h-4", "!w-4", "!text-[18px]", 3, "svgIcon"], [1, "text-xs", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-0.5", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["diameter", "36"], [1, "min-w-0", "space-y-6"], ["data-testid", "scan-evidence-card", 1, "overflow-hidden", "rounded-xl", "border", "border-zinc-200/85", "bg-white", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "border-b", "border-zinc-200/80", "px-5", "py-3.5", "dark:border-zinc-800"], [1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "items-center", "gap-1.5"], [1, "rounded-full", "border", "border-zinc-200/90", "bg-zinc-50", "px-2.5", "py-0.5", "text-[11px]", "font-medium", "text-zinc-600", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-300"], [1, "p-5"], [1, "grid", "grid-cols-1", "gap-4", 3, "ngClass"], [1, "flex", "flex-col", "items-center", "justify-center", "rounded-xl", "border", "border-dashed", "border-zinc-300", "bg-zinc-50/50", "p-8", "text-center", "dark:border-zinc-700", "dark:bg-zinc-950/30"], [1, "border-t", "border-zinc-200/80", "bg-zinc-50/50", "px-5", "py-3.5", "dark:border-zinc-800", "dark:bg-zinc-950/40"], [1, "grid", "grid-cols-2", "gap-4", "sm:grid-cols-4"], [1, "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-400", "dark:text-zinc-500"], [1, "mt-0.5", "truncate", "text-xs", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-0.5", "text-xs", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-0.5", "text-xs", "font-medium", "text-zinc-800", "dark:text-zinc-200"], [1, "mt-0.5", "flex", "items-center", "gap-1.5", "text-xs", "font-semibold", "tabular-nums"], ["id", "scan-liveness-forensics"], [3, "configChange", "runRequested", "liveness", "loading", "error", "canRun", "hasImage", "config"], [1, "overflow-hidden", "rounded-xl", "border", "border-zinc-200/85", "bg-white", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "border-b", "border-zinc-200/80", "px-5", "py-3.5", "dark:border-zinc-800"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-zinc-50", "px-2.5", "py-1", "text-xs", "font-medium", "text-zinc-700", "hover:bg-zinc-100", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-300"], [1, "space-y-5", "p-5"], [1, "space-y-5", "lg:sticky", "lg:top-6"], [1, "rounded-xl", "border", "border-zinc-200/85", "bg-white", "p-5", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "flex", "items-center", "gap-4"], [1, "relative", "h-20", "w-20", "shrink-0"], ["viewBox", "0 0 80 80", "aria-hidden", "true", 1, "h-20", "w-20", "-rotate-90"], ["cx", "40", "cy", "40", "fill", "none", "stroke-width", "5.5", 1, "stroke-zinc-200", "dark:stroke-zinc-800"], ["cx", "40", "cy", "40", "fill", "none", "stroke-width", "5.5", "stroke-linecap", "round", 3, "ngClass"], [1, "absolute", "inset-0", "flex", "flex-col", "items-center", "justify-center"], [1, "text-lg", "font-semibold", "tabular-nums", "leading-none", 3, "ngClass"], [1, "mt-0.5", "text-[9px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-400", "dark:text-zinc-500"], [1, "mt-0.5", "text-sm", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-5", "divide-y", "divide-zinc-200/75", "border-t", "border-zinc-200/80", "pt-1", "text-xs", "dark:divide-zinc-800", "dark:border-zinc-800"], [1, "flex", "items-center", "justify-between", "py-2.5"], [1, "text-zinc-500", "dark:text-zinc-400"], [1, "inline-flex", "items-center", "gap-1.5", "font-medium", "text-zinc-900", "dark:text-zinc-100"], [1, "inline-flex", "items-center", "gap-1.5", "font-medium", "tabular-nums", 3, "ngClass"], [1, "text-zinc-400"], [1, "inline-flex", "items-center", "gap-1.5", "font-medium", "tabular-nums", "text-zinc-900", "dark:text-zinc-100"], [1, "inline-flex", "items-center", "gap-1.5", "font-medium", "text-zinc-500", "dark:text-zinc-400"], [1, "inline-flex", "items-center", "gap-1.5", "font-medium", "capitalize", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-4", "border-t", "border-zinc-200/80", "pt-4", "dark:border-zinc-800"], [1, "overflow-hidden", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-900", "text-zinc-100", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-950"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-3", "divide-y", "divide-zinc-200/75", "text-xs", "dark:divide-zinc-800"], [1, "flex", "items-center", "justify-between", "gap-2", "py-2"], [1, "truncate", "font-mono", "text-[11px]", "text-zinc-800", "dark:text-zinc-200"], [1, "font-mono", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "font-medium", "text-zinc-900", "dark:text-zinc-100"], [1, "tabular-nums", "text-zinc-800", "dark:text-zinc-200"], [1, "danger-zone-details", "rounded-xl", "border", "border-zinc-200/85", "bg-white", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "flex", "cursor-pointer", "items-center", "justify-between", "px-4", "py-3", "text-xs", "font-semibold", "text-zinc-600", "hover:text-zinc-900", "dark:text-zinc-400", "dark:hover:text-zinc-200"], [1, "inline-flex", "items-center", "gap-2"], [1, "!h-4", "!w-4", "!text-[16px]", "text-rose-500"], [1, "danger-chevron", "!h-4", "!w-4", "!text-[16px]", "text-zinc-400", "transition-transform"], [1, "space-y-2.5", "border-t", "border-zinc-200/80", "p-4", "dark:border-zinc-800"], [1, "block", 3, "matTooltip", "matTooltipDisabled"], ["type", "button", 1, "flex", "w-full", "items-center", "justify-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-2", "text-xs", "font-medium", "text-zinc-700", "transition-colors", "hover:border-rose-300", "hover:bg-rose-50/50", "hover:text-rose-800", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-300", "dark:hover:border-rose-900", "dark:hover:text-rose-300", 3, "click", "disabled"], ["diameter", "14", 1, "inline-block"], ["type", "button", 1, "flex", "w-full", "items-center", "justify-center", "gap-1.5", "rounded-lg", "border", "border-rose-200/90", "bg-rose-50/50", "px-3", "py-2", "text-xs", "font-semibold", "text-rose-800", "transition-colors", "hover:bg-rose-100/60", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:border-rose-900/70", "dark:bg-rose-950/30", "dark:text-rose-200", 3, "click", "disabled"], [1, "group", "relative", "overflow-hidden", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/70", "dark:border-zinc-800", "dark:bg-zinc-950/60"], [1, "flex", "flex-col", "items-center", "justify-center", "rounded-xl", "border", "border-dashed", "border-zinc-300", "bg-zinc-50/60", "p-8", "text-center", "dark:border-zinc-700", "dark:bg-zinc-950/30"], [1, "flex", "items-center", "justify-between", "border-b", "border-zinc-200/75", "px-3", "py-1.5", "text-[11px]", "font-medium", "text-zinc-500", "dark:border-zinc-800", "dark:text-zinc-400"], [1, "inline-flex", "items-center", "gap-1", "text-[10px]", "text-zinc-400"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], ["type", "button", 1, "block", "w-full", "cursor-zoom-in", "border-0", "bg-transparent", "p-3", 3, "click"], ["alt", "Document front", 1, "max-h-72", "w-full", "rounded-lg", "object-contain", "transition-transform", "duration-200", "group-hover:scale-[1.01]", 3, "error", "src"], [1, "!h-8", "!w-8", "!text-[32px]", "mb-2", "text-zinc-400"], [1, "text-xs", "font-semibold", "text-zinc-800", "dark:text-zinc-200"], [1, "mt-1", "max-w-sm", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["alt", "Document back", 1, "max-h-72", "w-full", "rounded-lg", "object-contain", "transition-transform", "duration-200", "group-hover:scale-[1.01]", 3, "error", "src"], [1, "mb-2.5", "flex", "h-10", "w-10", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200", "bg-white", "text-zinc-500", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "!h-5", "!w-5", "!text-[20px]", 3, "svgIcon"], [1, "mt-1", "max-w-md", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [3, "ngClass"], [1, "mt-3", "border-t", "border-zinc-200/75", "pt-2.5", "dark:border-zinc-800"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "text-[11px]", "font-medium", "text-zinc-600", "hover:text-zinc-900", "dark:text-zinc-400", "dark:hover:text-zinc-200", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "transition-transform", 3, "ngClass"], [1, "mt-1.5", "pl-4", "text-xs", "leading-relaxed", "text-zinc-600", "dark:text-zinc-400"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/90", "bg-zinc-50", "px-2.5", "py-1", "text-xs", "font-medium", "text-zinc-700", "hover:bg-zinc-100", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-300", 3, "click"], [1, "m-0", "max-h-[28rem]", "select-text", "overflow-auto", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50", "p-4", "font-mono", "text-xs", "dark:border-zinc-800", "dark:bg-zinc-950"], [1, "language-json", "hljs", "block", 3, "innerHTML"], [3, "validation"], [1, "py-6", "text-center", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "space-y-2"], [1, "grid", "grid-cols-1", "gap-px", "overflow-hidden", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-200/75", "sm:grid-cols-2", "dark:border-zinc-800", "dark:bg-zinc-800"], [1, "flex", "flex-col", "gap-0.5", "bg-white", "px-4", "py-3", "dark:bg-zinc-900"], [1, "text-[11px]", "font-medium", "text-zinc-500", "dark:text-zinc-400"], [1, "break-words", "text-sm", "font-medium", "text-zinc-900", "dark:text-zinc-100"], ["type", "button", "data-testid", "rail-run-liveness-btn", 1, "flex", "w-full", "items-center", "justify-center", "gap-2", "rounded-lg", "bg-zinc-900", "px-4", "py-2.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-zinc-200", 3, "disabled"], ["type", "button", 1, "flex", "w-full", "items-center", "justify-center", "gap-2", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-4", "py-2", "text-xs", "font-medium", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-200", "dark:hover:bg-zinc-800"], ["type", "button", "data-testid", "rail-run-liveness-btn", 1, "flex", "w-full", "items-center", "justify-center", "gap-2", "rounded-lg", "bg-zinc-900", "px-4", "py-2.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-zinc-200", 3, "click", "disabled"], ["type", "button", 1, "flex", "w-full", "items-center", "justify-center", "gap-2", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-4", "py-2", "text-xs", "font-medium", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], [1, "p-4"], [3, "scanResult", "documentType"], [1, "font-mono", "font-medium", "text-zinc-900", "dark:text-zinc-100"], [1, "font-mono", "font-semibold", "tabular-nums", "text-zinc-900", "dark:text-zinc-100"], [1, "max-h-[76vh]", "max-w-full", "rounded-lg", "object-contain", 3, "src", "alt"]], template: function ScanDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 1)(1, "header", 2)(2, "div", 3)(3, "div", 4)(4, "a", 5);
        \u0275\u0275text(5, "Verifik");
        \u0275\u0275elementEnd();
        \u0275\u0275element(6, "mat-icon", 6);
        \u0275\u0275elementStart(7, "a", 7);
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275element(10, "mat-icon", 6);
        \u0275\u0275elementStart(11, "span", 8);
        \u0275\u0275text(12);
        \u0275\u0275pipe(13, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(14, "div", 9)(15, "div", 10)(16, "button", 11);
        \u0275\u0275pipe(17, "transloco");
        \u0275\u0275listener("click", function ScanDetailComponent_Template_button_click_16_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.goBack());
        });
        \u0275\u0275elementStart(18, "mat-icon", 12);
        \u0275\u0275text(19, "arrow_back");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(20, "div", 13)(21, "div", 14)(22, "h1", 15);
        \u0275\u0275text(23);
        \u0275\u0275pipe(24, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275template(25, ScanDetailComponent_Conditional_25_Template, 5, 4);
        \u0275\u0275elementEnd();
        \u0275\u0275template(26, ScanDetailComponent_Conditional_26_Template, 15, 6, "div", 16);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(27, ScanDetailComponent_Conditional_27_Template, 14, 12, "div", 17);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(28, "main", 18)(29, "div", 19);
        \u0275\u0275template(30, ScanDetailComponent_Conditional_30_Template, 3, 3, "div", 20)(31, ScanDetailComponent_Conditional_31_Template, 2, 1, "div", 20)(32, ScanDetailComponent_Conditional_32_Template, 10, 11, "div", 21)(33, ScanDetailComponent_Conditional_33_Template, 10, 7, "div", 21)(34, ScanDetailComponent_Conditional_34_Template, 10, 10, "div", 21)(35, ScanDetailComponent_Conditional_35_Template, 2, 0, "div", 22)(36, ScanDetailComponent_Conditional_36_Template, 2, 1, "div", 23)(37, ScanDetailComponent_Conditional_37_Template, 180, 131, "div", 24);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(38, "dialog", 25, 0);
        \u0275\u0275listener("click", function ScanDetailComponent_Template_dialog_click_38_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onLightboxClick($event));
        });
        \u0275\u0275elementStart(40, "div", 26);
        \u0275\u0275listener("click", function ScanDetailComponent_Template_div_click_40_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView($event.stopPropagation());
        });
        \u0275\u0275elementStart(41, "div", 27)(42, "span", 28);
        \u0275\u0275text(43);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(44, "button", 29);
        \u0275\u0275listener("click", function ScanDetailComponent_Template_button_click_44_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.closeLightbox());
        });
        \u0275\u0275elementStart(45, "mat-icon", 30);
        \u0275\u0275text(46, "close");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(47, ScanDetailComponent_Conditional_47_Template, 2, 2, "div", 31);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275property("svgIcon", "heroicons_solid:chevron-right");
        \u0275\u0275advance();
        \u0275\u0275property("routerLink", ctx.basePath + "/list");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 16, ctx.isBusinessMode ? "nav.smart_business_scan" : "nav.smart_scan"));
        \u0275\u0275advance(2);
        \u0275\u0275property("svgIcon", "heroicons_solid:chevron-right");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 18, "smartScan.detail"));
        \u0275\u0275advance(4);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(17, 20, "smartScan.backToList"));
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate1(" ", ctx.scan ? ctx.primaryDisplayTitle : \u0275\u0275pipeBind1(24, 22, "smartScan.detail"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.scan && !ctx.loading ? 25 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.scan && !ctx.loading ? 26 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.scan && !ctx.loading ? 27 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.eraseErrorKey ? 30 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.deleteError ? 31 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isPurged ? 32 : ctx.isNoStorage ? 33 : ctx.isEphemeral && ctx.scheduledPurgeDate ? 34 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.loading ? 35 : ctx.errorMessage ? 36 : ctx.scan ? 37 : -1);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.lightboxTitle);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.lightboxSrc ? 47 : -1);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      RouterModule,
      RouterLink,
      MatButtonModule,
      MatDialogModule,
      MatIconModule,
      MatIcon,
      MatMenuModule,
      BarcodeValidationPanelComponent,
      DocumentLivenessForensicsPanelComponent,
      ScanToolSmartCheckResultComponent,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSnackBarModule,
      MatTooltipModule,
      MatTooltip,
      TranslocoModule,
      TranslocoPipe
    ], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.danger-zone-details[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%] {\n  list-style: none;\n}\n.danger-zone-details[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%]::-webkit-details-marker {\n  display: none;\n}\n.danger-zone-details[open][_ngcontent-%COMP%]   .danger-chevron[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n}\n.evidence-lightbox-dialog[_ngcontent-%COMP%] {\n  padding: 0;\n  border: 0;\n  background: transparent;\n  max-width: min(92vw, 980px);\n  max-height: 92vh;\n  width: 100%;\n  overflow: visible;\n  margin: auto;\n}\n.evidence-lightbox-dialog[_ngcontent-%COMP%]:modal {\n  overscroll-behavior: contain;\n}\n.evidence-lightbox-dialog[_ngcontent-%COMP%]::backdrop {\n  background: rgba(9, 9, 11, 0.78);\n  backdrop-filter: blur(4px);\n  overscroll-behavior: contain;\n}\n.evidence-lightbox-panel[_ngcontent-%COMP%] {\n  overflow: hidden;\n  border-radius: 0.875rem;\n  border: 1px solid rgb(39, 39, 42);\n  background: rgb(9, 9, 11);\n  box-shadow: 0 24px 64px -16px rgba(0, 0, 0, 0.6);\n}\n/*# sourceMappingURL=scan-detail.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ScanDetailComponent, [{
    type: Component,
    args: [{ selector: "scan-detail", standalone: true, imports: [
      CommonModule,
      RouterModule,
      MatButtonModule,
      MatDialogModule,
      MatIconModule,
      MatMenuModule,
      BarcodeValidationPanelComponent,
      DocumentLivenessForensicsPanelComponent,
      ScanToolSmartCheckResultComponent,
      MatProgressSpinnerModule,
      MatSnackBarModule,
      MatTooltipModule,
      TranslocoModule
    ], template: `<div class="scan-detail-root flex min-h-screen min-w-0 flex-auto flex-col bg-[#FAFAFA] dark:bg-zinc-950">
    <!-- Monochrome Command Header -->
    <header class="border-b border-zinc-200/85 bg-white px-5 py-5 dark:border-zinc-800 dark:bg-zinc-900 md:px-8">
        <div class="mx-auto max-w-[1280px]">
            <!-- Breadcrumb -->
            <div class="flex flex-wrap items-center text-xs font-medium leading-none text-zinc-500 dark:text-zinc-400">
                <a routerLink="/chat" class="cursor-pointer text-zinc-700 underline-offset-4 hover:underline dark:text-zinc-300">Verifik</a>
                <mat-icon class="!h-4 !w-4 !text-[16px] mx-1.5 text-zinc-400" [svgIcon]="'heroicons_solid:chevron-right'"></mat-icon>
                <a
                    [routerLink]="basePath + '/list'"
                    class="cursor-pointer text-zinc-700 underline-offset-4 hover:underline dark:text-zinc-300"
                    >{{ (isBusinessMode ? 'nav.smart_business_scan' : 'nav.smart_scan') | transloco }}</a
                >
                <mat-icon class="!h-4 !w-4 !text-[16px] mx-1.5 text-zinc-400" [svgIcon]="'heroicons_solid:chevron-right'"></mat-icon>
                <span class="cursor-default text-zinc-500 dark:text-zinc-400">{{ 'smartScan.detail' | transloco }}</span>
            </div>

            <!-- Title + Status Pills + Actions -->
            <div class="mt-4 flex flex-wrap items-start justify-between gap-4">
                <div class="flex min-w-0 flex-1 items-start gap-3">
                    <button
                        type="button"
                        (click)="goBack()"
                        class="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200/90 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
                        [attr.aria-label]="'smartScan.backToList' | transloco"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[18px]">arrow_back</mat-icon>
                    </button>

                    <div class="min-w-0 flex-1">
                        <div class="flex flex-wrap items-center gap-2">
                            <h1 class="truncate text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 md:text-2xl">
                                {{ scan ? primaryDisplayTitle : ('smartScan.detail' | transloco) }}
                            </h1>

                            @if (scan && !loading) {
                                <span
                                    class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium"
                                    [ngClass]="getStatusPillClass(scan.status)"
                                >
                                    <span class="h-1.5 w-1.5 rounded-full" [ngClass]="getStatusDotClass(scan.status)"></span>
                                    {{ getStatusLabel(scan.status) }}
                                </span>

                                @if (resolvedLiveness; as liv) {
                                    <span
                                        class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tabular-nums"
                                        [ngClass]="
                                            liv.isLive
                                                ? 'border-zinc-200/90 bg-white text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100'
                                                : 'border-rose-200/90 bg-rose-50/70 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200'
                                        "
                                    >
                                        <span class="h-1.5 w-1.5 rounded-full" [ngClass]="liv.isLive ? 'bg-emerald-500' : 'bg-rose-500'"></span>
                                        {{
                                            liv.isLive
                                                ? ('smartScan.liveness.shortLive' | transloco) + ' ' + livenessScorePercent + '%'
                                                : ('smartScan.liveness.shortSpoof' | transloco)
                                        }}
                                    </span>
                                } @else {
                                    <span class="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-zinc-50 px-2.5 py-0.5 text-xs font-medium text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
                                        <span class="h-1.5 w-1.5 rounded-full bg-zinc-400"></span>
                                        {{ 'smartScan.liveness.status.notRun' | transloco }}
                                    </span>
                                }
                            }
                        </div>

                        @if (scan && !loading) {
                            <div class="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                                <button
                                    type="button"
                                    (click)="copyScanId()"
                                    class="inline-flex items-center gap-1 rounded border border-zinc-200/85 bg-zinc-50 px-1.5 py-0.5 font-mono text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                                    [title]="scan._id"
                                >
                                    <span>{{ shortScanId }}</span>
                                    <mat-icon class="!h-3 !w-3 !text-[12px]">{{ idCopyFeedback ? 'check' : 'content_copy' }}</mat-icon>
                                </button>
                                @if (scan.documentNumber) {
                                    <span>\xB7</span>
                                    <span class="font-mono font-medium text-zinc-700 dark:text-zinc-300">{{ scan.documentNumber }}</span>
                                }
                                <span>\xB7</span>
                                <span>{{ getMethodLabel(scan.validationMethod) }}</span>
                                <span>\xB7</span>
                                <span>{{ formatDate(scan.createdAt) }}</span>
                            </div>
                        }
                    </div>
                </div>

                @if (scan && !loading) {
                    <div class="flex shrink-0 flex-wrap items-center gap-2">
                        @if (enrollmentRecordLink(); as recordLink) {
                            <a
                                [routerLink]="recordLink"
                                class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px]">person</mat-icon>
                                <span>{{ 'smartScan.viewEnrollmentRecord' | transloco }}</span>
                            </a>
                        }
                        <button
                            type="button"
                            (click)="showRawJson = !showRawJson"
                            class="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors"
                            [ngClass]="
                                showRawJson
                                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                                    : 'border-zinc-200/90 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800'
                            "
                        >
                            <mat-icon
                                class="!h-4 !w-4 !text-[16px]"
                                [ngClass]="showRawJson ? '!text-white dark:!text-zinc-900' : ''"
                            >data_object</mat-icon>
                            <span>{{ 'smartScan.rawJson' | transloco }}</span>
                        </button>
                        <button
                            type="button"
                            (click)="scanAnother()"
                            class="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                        >
                            <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">document_scanner</mat-icon>
                            <span>{{ 'smartScan.scanAnotherSame' | transloco: { code: scan.documentType } }}</span>
                        </button>
                    </div>
                }
            </div>
        </div>
    </header>

    <main class="flex flex-auto flex-col px-5 py-6 md:px-8 md:py-8">
        <div class="mx-auto w-full max-w-[1280px] space-y-5">
            <!-- Monochrome Retention & Error Banners -->
            @if (eraseErrorKey) {
                <div class="rounded-xl border border-rose-200/90 bg-rose-50/70 px-4 py-3 text-xs text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200">
                    {{ eraseErrorKey | transloco }}
                </div>
            }
            @if (deleteError) {
                <div class="rounded-xl border border-rose-200/90 bg-rose-50/70 px-4 py-3 text-xs text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200">
                    {{ deleteError }}
                </div>
            }
            @if (isPurged) {
                <div class="flex items-start gap-3 rounded-xl border border-zinc-200/90 bg-white px-4 py-3.5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                    <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200/90 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                        <mat-icon class="!h-4 !w-4 !text-[18px]" [svgIcon]="'heroicons_outline:shield-check'"></mat-icon>
                    </div>
                    <div class="min-w-0 flex-1">
                        <h4 class="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{{ 'smartScan.retentionPurgedBannerTitle' | transloco }}</h4>
                        <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                            {{ 'smartScan.retentionPurgedBannerDesc' | transloco: { date: purgeDate, reason: scan?.retention?.purgeReason || 'retention_policy' } }}
                        </p>
                    </div>
                </div>
            } @else if (isNoStorage) {
                <div class="flex items-start gap-3 rounded-xl border border-zinc-200/90 bg-white px-4 py-3.5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                    <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200/90 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                        <mat-icon class="!h-4 !w-4 !text-[18px]" [svgIcon]="'heroicons_outline:shield-exclamation'"></mat-icon>
                    </div>
                    <div class="min-w-0 flex-1">
                        <h4 class="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{{ 'smartScan.retentionNoStorageBannerTitle' | transloco }}</h4>
                        <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                            {{ 'smartScan.retentionNoStorageBannerDesc' | transloco }}
                        </p>
                    </div>
                </div>
            } @else if (isEphemeral && scheduledPurgeDate) {
                <div class="flex items-start gap-3 rounded-xl border border-zinc-200/90 bg-white px-4 py-3.5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                    <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200/90 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                        <mat-icon class="!h-4 !w-4 !text-[18px]" [svgIcon]="'heroicons_outline:clock'"></mat-icon>
                    </div>
                    <div class="min-w-0 flex-1">
                        <h4 class="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{{ 'smartScan.retentionEphemeralBannerTitle' | transloco }}</h4>
                        <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                            {{ 'smartScan.retentionEphemeralBannerDesc' | transloco: { date: scheduledPurgeDate } }}
                        </p>
                    </div>
                </div>
            }

            @if (loading) {
                <div class="flex flex-1 items-center justify-center py-24">
                    <mat-spinner diameter="36"></mat-spinner>
                </div>
            } @else if (errorMessage) {
                <div class="rounded-xl border border-rose-200/90 bg-rose-50/70 p-4 text-sm text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200">
                    {{ errorMessage }}
                </div>
            } @else if (scan) {
                <!-- 2-Column Command Workspace -->
                <div class="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_328px]">
                    <!-- LEFT PRIMARY COLUMN -->
                    <div class="min-w-0 space-y-6">
                        <!-- 1. Scanned Document Evidence & Provenance Card -->
                        <section
                            class="overflow-hidden rounded-xl border border-zinc-200/85 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
                            data-testid="scan-evidence-card"
                        >
                            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 px-5 py-3.5 dark:border-zinc-800">
                                <div>
                                    <h2 class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                        {{ 'smartScan.liveness.evidenceTitle' | transloco }}
                                    </h2>
                                    <p class="text-xs text-zinc-500 dark:text-zinc-400">
                                        {{ (singlePhoto ? 'smartScan.onePhotoHelp' : 'smartScan.resultsSidesHelp') | transloco }}
                                    </p>
                                </div>
                                <div class="flex items-center gap-1.5">
                                    <span class="rounded-full border border-zinc-200/90 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                                        {{ (scan.scanTemplate?.owned ? 'smartScan.yourFields' : 'smartScan.verifikFields') | transloco }}
                                    </span>
                                    <span class="rounded-full border border-zinc-200/90 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                                        {{ (singlePhoto ? 'smartScan.onePhoto' : 'smartScan.backRequired') | transloco }}
                                    </span>
                                </div>
                            </div>

                            <!-- Document Images -->
                            <div class="p-5">
                                @if (scan.url || scan.backUrl) {
                                    <div
                                        class="grid grid-cols-1 gap-4"
                                        [ngClass]="scan.url && scan.backUrl ? 'md:grid-cols-2' : ''"
                                    >
                                        @if (scan.url && !frontImageFailed) {
                                            <div class="group relative overflow-hidden rounded-xl border border-zinc-200/85 bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950/60">
                                                <div class="flex items-center justify-between border-b border-zinc-200/75 px-3 py-1.5 text-[11px] font-medium text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                                                    <span>{{ 'smartScan.frontPhotoTitle' | transloco }}</span>
                                                    <span class="inline-flex items-center gap-1 text-[10px] text-zinc-400">
                                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">zoom_in</mat-icon>
                                                        {{ 'smartScan.liveness.clickToInspect' | transloco }}
                                                    </span>
                                                </div>
                                                <button
                                                    type="button"
                                                    class="block w-full cursor-zoom-in border-0 bg-transparent p-3"
                                                    (click)="openImagePreview(scan.url, primaryDisplayTitle + ' \u2014 Front')"
                                                >
                                                    <img
                                                        [src]="scan.url"
                                                        alt="Document front"
                                                        class="max-h-72 w-full rounded-lg object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                                                        (error)="onFrontImageError()"
                                                    />
                                                </button>
                                            </div>
                                        } @else if (scan.url && frontImageFailed) {
                                            <div class="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-50/60 p-8 text-center dark:border-zinc-700 dark:bg-zinc-950/30">
                                                <mat-icon class="!h-8 !w-8 !text-[32px] mb-2 text-zinc-400">broken_image</mat-icon>
                                                <h4 class="text-xs font-semibold text-zinc-800 dark:text-zinc-200">{{ 'smartScan.imageLoadErrorTitle' | transloco }}</h4>
                                                <p class="mt-1 max-w-sm text-xs text-zinc-500 dark:text-zinc-400">{{ 'smartScan.imageUnavailableDesc' | transloco }}</p>
                                            </div>
                                        }

                                        @if (scan.backUrl && !backImageFailed) {
                                            <div class="group relative overflow-hidden rounded-xl border border-zinc-200/85 bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950/60">
                                                <div class="flex items-center justify-between border-b border-zinc-200/75 px-3 py-1.5 text-[11px] font-medium text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                                                    <span>{{ 'smartScan.backPhotoTitle' | transloco }}</span>
                                                    <span class="inline-flex items-center gap-1 text-[10px] text-zinc-400">
                                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">zoom_in</mat-icon>
                                                        {{ 'smartScan.liveness.clickToInspect' | transloco }}
                                                    </span>
                                                </div>
                                                <button
                                                    type="button"
                                                    class="block w-full cursor-zoom-in border-0 bg-transparent p-3"
                                                    (click)="openImagePreview(scan.backUrl, primaryDisplayTitle + ' \u2014 Back')"
                                                >
                                                    <img
                                                        [src]="scan.backUrl"
                                                        alt="Document back"
                                                        class="max-h-72 w-full rounded-lg object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                                                        (error)="onBackImageError()"
                                                    />
                                                </button>
                                            </div>
                                        } @else if (scan.backUrl && backImageFailed) {
                                            <div class="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-50/60 p-8 text-center dark:border-zinc-700 dark:bg-zinc-950/30">
                                                <mat-icon class="!h-8 !w-8 !text-[32px] mb-2 text-zinc-400">broken_image</mat-icon>
                                                <h4 class="text-xs font-semibold text-zinc-800 dark:text-zinc-200">{{ 'smartScan.imageLoadErrorTitle' | transloco }}</h4>
                                                <p class="mt-1 max-w-sm text-xs text-zinc-500 dark:text-zinc-400">{{ 'smartScan.imageUnavailableDesc' | transloco }}</p>
                                            </div>
                                        }
                                    </div>
                                } @else {
                                    <div class="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-50/50 p-8 text-center dark:border-zinc-700 dark:bg-zinc-950/30">
                                        <div class="mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900">
                                            <mat-icon class="!h-5 !w-5 !text-[20px]" [svgIcon]="'heroicons_outline:shield-check'"></mat-icon>
                                        </div>
                                        <h4 class="text-xs font-semibold text-zinc-800 dark:text-zinc-200">{{ 'smartScan.imagePurgedPlaceholderTitle' | transloco }}</h4>
                                        <p class="mt-1 max-w-md text-xs text-zinc-500 dark:text-zinc-400">
                                            @if (isPurged) {
                                                {{ 'smartScan.imagePurgedPlaceholderDesc' | transloco: { date: purgeDate } }}
                                            } @else if (isNoStorage) {
                                                {{ 'smartScan.retentionNoStorageBannerDesc' | transloco }}
                                            } @else {
                                                {{ 'smartScan.imageUnavailableDesc' | transloco }}
                                            }
                                        </p>
                                    </div>
                                }
                            </div>

                            <!-- How It Was Scanned & Classification Strip -->
                            <div class="border-t border-zinc-200/80 bg-zinc-50/50 px-5 py-3.5 dark:border-zinc-800 dark:bg-zinc-950/40">
                                <div class="grid grid-cols-2 gap-4 sm:grid-cols-4">
                                    <div>
                                        <div class="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                                            {{ 'smartScan.liveness.provenance.whatScanned' | transloco }}
                                        </div>
                                        <div class="mt-0.5 truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                                            {{ scan.scanTemplate?.name || scan.documentType }}
                                        </div>
                                    </div>
                                    <div>
                                        <div class="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                                            {{ 'smartScan.liveness.provenance.howChecked' | transloco }}
                                        </div>
                                        <div class="mt-0.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                                            {{ getMethodLabel(scan.validationMethod) }}
                                        </div>
                                    </div>
                                    <div>
                                        <div class="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                                            {{ 'smartScan.liveness.provenance.sidesCaptured' | transloco }}
                                        </div>
                                        <div class="mt-0.5 text-xs font-medium text-zinc-800 dark:text-zinc-200">
                                            {{ scan.backUrl ? ('smartScan.liveness.provenance.frontAndBack' | transloco) : ('smartScan.liveness.provenance.frontOnly' | transloco) }}
                                        </div>
                                    </div>
                                    <div>
                                        <div class="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                                            {{ 'smartScan.liveness.provenance.classification' | transloco }}
                                        </div>
                                        @if (getClassification(); as cls) {
                                            <div class="mt-0.5 flex items-center gap-1.5 text-xs font-semibold tabular-nums">
                                                <span class="h-1.5 w-1.5 rounded-full" [ngClass]="cls.isMatch ? 'bg-emerald-500' : 'bg-rose-500'"></span>
                                                <span [ngClass]="cls.isMatch ? 'text-zinc-900 dark:text-zinc-100' : 'text-rose-700 dark:text-rose-400'">
                                                    {{ cls.detectedDocumentType }} \xB7 {{ confidencePercent }}%
                                                </span>
                                            </div>
                                        } @else {
                                            <div class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">\u2014</div>
                                        }
                                    </div>
                                </div>

                                @if (getClassification(); as classification) {
                                    @if (classification.reason) {
                                        <div class="mt-3 border-t border-zinc-200/75 pt-2.5 dark:border-zinc-800">
                                            <button
                                                type="button"
                                                (click)="showClassificationReason = !showClassificationReason"
                                                class="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                                            >
                                                <mat-icon
                                                    class="!h-3.5 !w-3.5 !text-[14px] transition-transform"
                                                    [ngClass]="{ 'rotate-90': showClassificationReason }"
                                                >chevron_right</mat-icon>
                                                <span>
                                                    {{
                                                        classification.isMatch
                                                            ? ('smartScan.classificationMatch' | transloco)
                                                            : ('smartScan.classificationMismatch' | transloco)
                                                    }}
                                                    ({{ classification.requestedDocumentType }} \u2192 {{ classification.detectedDocumentType }})
                                                </span>
                                            </button>
                                            @if (showClassificationReason) {
                                                <p class="mt-1.5 pl-4 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                                                    {{ classification.reason }}
                                                </p>
                                            }
                                        </div>
                                    }
                                }
                            </div>
                        </section>

                        <!-- 2. Document Liveness & Forensics Card -->
                        <div id="scan-liveness-forensics">
                            <document-liveness-forensics-panel
                                [liveness]="resolvedLiveness"
                                [loading]="livenessLoading()"
                                [error]="livenessError()"
                                [canRun]="true"
                                [hasImage]="hasPrimaryImage"
                                [config]="livenessConfig()"
                                (configChange)="onLivenessConfigChange($event)"
                                (runRequested)="runDocumentLiveness($event)"
                            />
                        </div>

                        <!-- 3. Extracted OCR Fields / Raw JSON -->
                        <section class="overflow-hidden rounded-xl border border-zinc-200/85 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200/80 px-5 py-3.5 dark:border-zinc-800">
                                <div>
                                    <h2 class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                        {{ showRawJson ? ('smartScan.rawJson' | transloco) : ('smartScan.extractedFields' | transloco) }}
                                    </h2>
                                    <p class="text-xs text-zinc-500 dark:text-zinc-400">
                                        {{ getExtractionFields().length }} {{ 'smartScan.liveness.fieldsExtracted' | transloco }}
                                    </p>
                                </div>
                                @if (showRawJson) {
                                    <button
                                        type="button"
                                        (click)="copyJson()"
                                        class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300"
                                    >
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">{{ copyFeedback ? 'check' : 'content_copy' }}</mat-icon>
                                        <span>{{ copyFeedback ? ('smartScan.copied' | transloco) : ('smartScan.copyJson' | transloco) }}</span>
                                    </button>
                                }
                            </div>

                            @if (showRawJson) {
                                <div class="p-5">
                                    <pre class="m-0 max-h-[28rem] select-text overflow-auto rounded-xl border border-zinc-200/85 bg-zinc-50 p-4 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950"><code class="language-json hljs block" [innerHTML]="highlightedJson"></code></pre>
                                </div>
                            } @else {
                                <div class="space-y-5 p-5">
                                    <barcode-validation-panel [validation]="barcodeValidation()" />

                                    @for (section of extractionSections(); track section.id) {
                                        @if (section.fields.length) {
                                            <div class="space-y-2">
                                                @if (section.labelKey) {
                                                    <h3 class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                                        {{ section.labelKey | transloco }}
                                                    </h3>
                                                }
                                                <div class="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-zinc-200/85 bg-zinc-200/75 sm:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-800">
                                                    @for (f of section.fields; track f.key) {
                                                        <div class="flex flex-col gap-0.5 bg-white px-4 py-3 dark:bg-zinc-900">
                                                            <span class="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                                                                {{ f.key }}
                                                            </span>
                                                            <span class="break-words text-sm font-medium text-zinc-900 dark:text-zinc-100">
                                                                {{ f.value }}
                                                            </span>
                                                        </div>
                                                    }
                                                </div>
                                            </div>
                                        }
                                    }

                                    @if (getExtractionFields().length === 0) {
                                        <p class="py-6 text-center text-xs text-zinc-500 dark:text-zinc-400">
                                            {{ 'smartScan.liveness.noExtractedFields' | transloco }}
                                        </p>
                                    }
                                </div>
                            }
                        </section>
                    </div>

                    <!-- RIGHT STICKY RAIL (328px) -->
                    <aside class="space-y-5 lg:sticky lg:top-6">
                        <!-- 1. Authenticity & Scan Verdict Summary -->
                        <section class="rounded-xl border border-zinc-200/85 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                            <div class="flex items-center gap-4">
                                <div class="relative h-20 w-20 shrink-0">
                                    <svg viewBox="0 0 80 80" class="h-20 w-20 -rotate-90" aria-hidden="true">
                                        <circle
                                            cx="40"
                                            cy="40"
                                            [attr.r]="ringRadius"
                                            fill="none"
                                            stroke-width="5.5"
                                            class="stroke-zinc-200 dark:stroke-zinc-800"
                                        />
                                        @if (summaryRingPercent !== null) {
                                            <circle
                                                cx="40"
                                                cy="40"
                                                [attr.r]="ringRadius"
                                                fill="none"
                                                stroke-width="5.5"
                                                stroke-linecap="round"
                                                [attr.stroke-dasharray]="ringCircumference"
                                                [attr.stroke-dashoffset]="summaryRingDashOffset"
                                                [ngClass]="
                                                    summaryRingIsAlert
                                                        ? 'stroke-rose-600 dark:stroke-rose-500'
                                                        : 'stroke-zinc-900 dark:stroke-zinc-100'
                                                "
                                            />
                                        }
                                    </svg>
                                    <div class="absolute inset-0 flex flex-col items-center justify-center">
                                        <span
                                            class="text-lg font-semibold tabular-nums leading-none"
                                            [ngClass]="
                                                summaryRingIsAlert
                                                    ? 'text-rose-700 dark:text-rose-400'
                                                    : 'text-zinc-900 dark:text-zinc-100'
                                            "
                                        >
                                            {{ summaryRingPercent !== null ? summaryRingPercent + '%' : '\u2014' }}
                                        </span>
                                        <span class="mt-0.5 text-[9px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                            {{
                                                resolvedLiveness
                                                    ? ('smartScan.liveness.shortLive' | transloco)
                                                    : ('smartScan.liveness.ocrLabel' | transloco)
                                            }}
                                        </span>
                                    </div>
                                </div>

                                <div class="min-w-0 flex-1">
                                    <div class="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                                        {{ 'smartScan.liveness.verdictSummary' | transloco }}
                                    </div>
                                    <div class="mt-0.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                        @if (resolvedLiveness; as liv) {
                                            {{ liv.isLive ? ('smartScan.liveness.verdict.live' | transloco) : ('smartScan.liveness.verdict.spoof' | transloco) }}
                                        } @else {
                                            {{ getStatusLabel(scan.status) }}
                                        }
                                    </div>
                                    <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                        {{ getMethodLabel(scan.validationMethod) }}
                                    </p>
                                </div>
                            </div>

                            <!-- 5-Stage Scan Checklist -->
                            <div class="mt-5 divide-y divide-zinc-200/75 border-t border-zinc-200/80 pt-1 text-xs dark:divide-zinc-800 dark:border-zinc-800">
                                <div class="flex items-center justify-between py-2.5">
                                    <span class="text-zinc-500 dark:text-zinc-400">{{ 'smartScan.liveness.stage.capture' | transloco }}</span>
                                    <span class="inline-flex items-center gap-1.5 font-medium text-zinc-900 dark:text-zinc-100">
                                        <span class="h-1.5 w-1.5 rounded-full" [ngClass]="hasPrimaryImage ? 'bg-emerald-500' : 'bg-zinc-400'"></span>
                                        {{ hasPrimaryImage ? ('smartScan.liveness.stage.stored' | transloco) : ('smartScan.liveness.stage.purged' | transloco) }}
                                    </span>
                                </div>

                                <div class="flex items-center justify-between py-2.5">
                                    <span class="text-zinc-500 dark:text-zinc-400">{{ 'smartScan.liveness.provenance.classification' | transloco }}</span>
                                    @if (getClassification(); as cls) {
                                        <span class="inline-flex items-center gap-1.5 font-medium tabular-nums" [ngClass]="cls.isMatch ? 'text-zinc-900 dark:text-zinc-100' : 'text-rose-700 dark:text-rose-400'">
                                            <span class="h-1.5 w-1.5 rounded-full" [ngClass]="cls.isMatch ? 'bg-emerald-500' : 'bg-rose-500'"></span>
                                            {{ cls.detectedDocumentType }} ({{ confidencePercent }}%)
                                        </span>
                                    } @else {
                                        <span class="text-zinc-400">\u2014</span>
                                    }
                                </div>

                                <div class="flex items-center justify-between py-2.5">
                                    <span class="text-zinc-500 dark:text-zinc-400">{{ 'smartScan.liveness.stage.ocr' | transloco }}</span>
                                    <span class="inline-flex items-center gap-1.5 font-medium tabular-nums text-zinc-900 dark:text-zinc-100">
                                        <span class="h-1.5 w-1.5 rounded-full" [ngClass]="getExtractionFields().length ? 'bg-emerald-500' : 'bg-zinc-400'"></span>
                                        {{ getExtractionFields().length }} {{ 'smartScan.liveness.fieldsLabel' | transloco }}
                                    </span>
                                </div>

                                <div class="flex items-center justify-between py-2.5">
                                    <span class="text-zinc-500 dark:text-zinc-400">{{ 'smartScan.liveness.title' | transloco }}</span>
                                    @if (resolvedLiveness; as liv) {
                                        <span class="inline-flex items-center gap-1.5 font-medium tabular-nums" [ngClass]="liv.isLive ? 'text-zinc-900 dark:text-zinc-100' : 'text-rose-700 dark:text-rose-400'">
                                            <span class="h-1.5 w-1.5 rounded-full" [ngClass]="liv.isLive ? 'bg-emerald-500' : 'bg-rose-500'"></span>
                                            {{ liv.isLive ? livenessScorePercent + '%' : ('smartScan.liveness.shortSpoof' | transloco) }}
                                        </span>
                                    } @else {
                                        <span class="inline-flex items-center gap-1.5 font-medium text-zinc-500 dark:text-zinc-400">
                                            <span class="h-1.5 w-1.5 rounded-full bg-zinc-400"></span>
                                            {{ 'smartScan.liveness.status.notRun' | transloco }}
                                        </span>
                                    }
                                </div>

                                <div class="flex items-center justify-between py-2.5">
                                    <span class="text-zinc-500 dark:text-zinc-400">{{ 'smartScan.governmentCheckTitle' | transloco }}</span>
                                    @if (resolvedSmartCheck; as sc) {
                                        <span class="inline-flex items-center gap-1.5 font-medium capitalize text-zinc-900 dark:text-zinc-100">
                                            <span class="h-1.5 w-1.5 rounded-full" [ngClass]="sc.status === 'completed' ? 'bg-emerald-500' : sc.status === 'failed' ? 'bg-rose-500' : 'bg-zinc-400'"></span>
                                            {{ sc.status }}
                                        </span>
                                    } @else {
                                        <span class="text-zinc-400">\u2014</span>
                                    }
                                </div>
                            </div>

                            <!-- Quick Action -->
                            @if (hasPrimaryImage) {
                                <div class="mt-4 border-t border-zinc-200/80 pt-4 dark:border-zinc-800">
                                    @if (!resolvedLiveness) {
                                        <button
                                            type="button"
                                            (click)="runDocumentLiveness()"
                                            [disabled]="livenessLoading()"
                                            class="flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                                            data-testid="rail-run-liveness-btn"
                                        >
                                            <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">shield</mat-icon>
                                            <span>{{ 'smartScan.liveness.runCta' | transloco }}</span>
                                        </button>
                                    } @else {
                                        <button
                                            type="button"
                                            (click)="scrollToForensics()"
                                            class="flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-200/90 bg-white px-4 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                        >
                                            <mat-icon class="!h-4 !w-4 !text-[16px]">verified_user</mat-icon>
                                            <span>{{ 'smartScan.liveness.inspectForensics' | transloco }}</span>
                                        </button>
                                    }
                                </div>
                            }
                        </section>

                        <!-- 2. SmartCheck Card (when linked) -->
                        @if (resolvedSmartCheck && scanAsResult) {
                            <section class="overflow-hidden rounded-xl border border-zinc-200/85 bg-zinc-900 text-zinc-100 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                                <div class="p-4">
                                    <scan-tool-smart-check-result
                                        [scanResult]="scanAsResult"
                                        [documentType]="documentType"
                                    />
                                </div>
                            </section>
                        }

                        <!-- 3. Scan Metadata -->
                        <section class="rounded-xl border border-zinc-200/85 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                            <h3 class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                {{ 'smartScan.scanInfo' | transloco }}
                            </h3>
                            <dl class="mt-3 divide-y divide-zinc-200/75 text-xs dark:divide-zinc-800">
                                <div class="flex items-center justify-between gap-2 py-2">
                                    <dt class="text-zinc-500 dark:text-zinc-400">ID</dt>
                                    <dd class="truncate font-mono text-[11px] text-zinc-800 dark:text-zinc-200">{{ scan._id }}</dd>
                                </div>
                                <div class="flex items-center justify-between gap-2 py-2">
                                    <dt class="text-zinc-500 dark:text-zinc-400">{{ 'smartScan.documentType' | transloco }}</dt>
                                    <dd class="font-mono font-semibold text-zinc-900 dark:text-zinc-100">{{ scan.documentType }}</dd>
                                </div>
                                @if (scan.documentNumber) {
                                    <div class="flex items-center justify-between gap-2 py-2">
                                        <dt class="text-zinc-500 dark:text-zinc-400">{{ 'smartScan.documentNumber' | transloco }}</dt>
                                        <dd class="font-mono font-medium text-zinc-900 dark:text-zinc-100">{{ scan.documentNumber }}</dd>
                                    </div>
                                }
                                <div class="flex items-center justify-between gap-2 py-2">
                                    <dt class="text-zinc-500 dark:text-zinc-400">{{ 'smartScan.method' | transloco }}</dt>
                                    <dd class="font-medium text-zinc-900 dark:text-zinc-100">{{ getMethodLabel(scan.validationMethod) }}</dd>
                                </div>
                                <div class="flex items-center justify-between gap-2 py-2">
                                    <dt class="text-zinc-500 dark:text-zinc-400">{{ 'smartScan.date' | transloco }}</dt>
                                    <dd class="tabular-nums text-zinc-800 dark:text-zinc-200">{{ formatDate(scan.createdAt) }}</dd>
                                </div>
                                @if (resolvedCost; as cost) {
                                    <div class="flex items-center justify-between gap-2 py-2">
                                        <dt class="text-zinc-500 dark:text-zinc-400">{{ 'smartScan.liveness.creditsCharged' | transloco }}</dt>
                                        <dd class="font-mono font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                                            {{ cost.total }}
                                        </dd>
                                    </div>
                                }
                            </dl>
                        </section>

                        <!-- 4. Collapsible Danger Zone -->
                        <details class="danger-zone-details rounded-xl border border-zinc-200/85 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                            <summary class="flex cursor-pointer items-center justify-between px-4 py-3 text-xs font-semibold text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200">
                                <span class="inline-flex items-center gap-2">
                                    <mat-icon class="!h-4 !w-4 !text-[16px] text-rose-500">warning_amber</mat-icon>
                                    {{ 'smartScan.moreActions' | transloco }}
                                </span>
                                <mat-icon class="danger-chevron !h-4 !w-4 !text-[16px] text-zinc-400 transition-transform">expand_more</mat-icon>
                            </summary>
                            <div class="space-y-2.5 border-t border-zinc-200/80 p-4 dark:border-zinc-800">
                                <span
                                    class="block"
                                    [matTooltip]="allowManualDelete === false ? ('settings.dataRetention.eraseDisabled' | transloco) : ''"
                                    [matTooltipDisabled]="allowManualDelete !== false"
                                >
                                    <button
                                        type="button"
                                        class="flex w-full items-center justify-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-rose-300 hover:bg-rose-50/50 hover:text-rose-800 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-rose-900 dark:hover:text-rose-300"
                                        [disabled]="eraseAccessLoading || allowManualDelete === false || eraseLoading || deleteLoading"
                                        (click)="confirmEraseData()"
                                    >
                                        @if (eraseLoading) {
                                            <mat-spinner diameter="14" class="inline-block"></mat-spinner>
                                        } @else {
                                            <mat-icon class="!h-4 !w-4 !text-[16px]">delete_forever</mat-icon>
                                        }
                                        <span>{{ 'settings.dataRetention.eraseData' | transloco }}</span>
                                    </button>
                                </span>

                                <button
                                    type="button"
                                    class="flex w-full items-center justify-center gap-1.5 rounded-lg border border-rose-200/90 bg-rose-50/50 px-3 py-2 text-xs font-semibold text-rose-800 transition-colors hover:bg-rose-100/60 disabled:cursor-not-allowed disabled:opacity-50 dark:border-rose-900/70 dark:bg-rose-950/30 dark:text-rose-200"
                                    [disabled]="deleteLoading"
                                    (click)="confirmDelete()"
                                >
                                    @if (deleteLoading) {
                                        <mat-spinner diameter="14" class="inline-block"></mat-spinner>
                                    } @else {
                                        <mat-icon class="!h-4 !w-4 !text-[16px]">delete</mat-icon>
                                    }
                                    <span>{{ 'smartScan.deleteScan' | transloco }}</span>
                                </button>
                            </div>
                        </details>
                    </aside>
                </div>
            }
        </div>
    </main>

    <!-- Native Top-Layer Evidence Lightbox (<dialog>) -->
    <dialog
        #evidenceLightbox
        closedby="any"
        class="evidence-lightbox-dialog"
        (click)="onLightboxClick($event)"
    >
        <div class="evidence-lightbox-panel" (click)="$event.stopPropagation()">
            <div class="flex items-center justify-between border-b border-zinc-800 px-4 py-3 text-white">
                <span class="truncate text-xs font-semibold tracking-wide">{{ lightboxTitle }}</span>
                <button
                    type="button"
                    (click)="closeLightbox()"
                    class="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white"
                    aria-label="Close image preview"
                >
                    <mat-icon class="!h-4 !w-4 !text-[18px] !text-white">close</mat-icon>
                </button>
            </div>
            @if (lightboxSrc) {
                <div class="flex max-h-[82vh] items-center justify-center overflow-auto bg-zinc-950 p-4">
                    <img
                        [src]="lightboxSrc"
                        [alt]="lightboxTitle"
                        class="max-h-[76vh] max-w-full rounded-lg object-contain"
                    />
                </div>
            }
        </div>
    </dialog>
</div>
`, styles: ["/* src/app/modules/smart-enroll/smart-scan/scan-detail/scan-detail.component.scss */\n:host {\n  display: block;\n}\n.danger-zone-details summary {\n  list-style: none;\n}\n.danger-zone-details summary::-webkit-details-marker {\n  display: none;\n}\n.danger-zone-details[open] .danger-chevron {\n  transform: rotate(180deg);\n}\n.evidence-lightbox-dialog {\n  padding: 0;\n  border: 0;\n  background: transparent;\n  max-width: min(92vw, 980px);\n  max-height: 92vh;\n  width: 100%;\n  overflow: visible;\n  margin: auto;\n}\n.evidence-lightbox-dialog:modal {\n  overscroll-behavior: contain;\n}\n.evidence-lightbox-dialog::backdrop {\n  background: rgba(9, 9, 11, 0.78);\n  backdrop-filter: blur(4px);\n  overscroll-behavior: contain;\n}\n.evidence-lightbox-panel {\n  overflow: hidden;\n  border-radius: 0.875rem;\n  border: 1px solid rgb(39, 39, 42);\n  background: rgb(9, 9, 11);\n  box-shadow: 0 24px 64px -16px rgba(0, 0, 0, 0.6);\n}\n/*# sourceMappingURL=scan-detail.component.css.map */\n"] }]
  }], null, { evidenceLightboxRef: [{
    type: ViewChild,
    args: ["evidenceLightbox"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ScanDetailComponent, { className: "ScanDetailComponent", filePath: "src/app/modules/smart-enroll/smart-scan/scan-detail/scan-detail.component.ts", lineNumber: 79 });
})();
export {
  ScanDetailComponent
};
//# sourceMappingURL=chunk-5BX33EBJ.js.map
