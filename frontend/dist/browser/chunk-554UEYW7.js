import {
  getRetentionBadge,
  isEphemeral,
  isNoStorage,
  isPurged
} from "./chunk-H4QFBS25.js";
import {
  normalizeLivenessPercent,
  resolveDocumentLivenessObject
} from "./chunk-SUJVP6DZ.js";
import {
  SmartScanService
} from "./chunk-CDUL6AVZ.js";
import {
  MatButtonToggle,
  MatButtonToggleGroup,
  MatButtonToggleModule
} from "./chunk-AV3ESE3E.js";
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
  MatTableDataSource,
  MatTableModule
} from "./chunk-5D3WGRWX.js";
import {
  MatPaginator,
  MatPaginatorModule
} from "./chunk-AOISIY43.js";
import {
  AuthRequiredGateService
} from "./chunk-PX2ZLYL3.js";
import {
  DateTime
} from "./chunk-KEGR3TMU.js";
import "./chunk-FQKE4M5F.js";
import {
  MatTooltip,
  MatTooltipModule
} from "./chunk-OF3FUPUM.js";
import "./chunk-CKLT5GVB.js";
import "./chunk-O7K2LS6W.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-J2FMUI47.js";
import "./chunk-XQDXYOXK.js";
import "./chunk-K65S2TGO.js";
import {
  MatSelectModule
} from "./chunk-7F66QTAM.js";
import "./chunk-BTYSPUED.js";
import {
  MatFormField,
  MatFormFieldModule,
  MatPrefix,
  MatSuffix
} from "./chunk-IA6ACO6P.js";
import "./chunk-5VYFXFIO.js";
import "./chunk-LQZIFUC2.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-UEDUUJ4L.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-QDSYXO72.js";
import "./chunk-XEDYYBMH.js";
import "./chunk-SDA2GAT2.js";
import "./chunk-ZR4PLY7J.js";
import "./chunk-D2LQ7SSP.js";
import "./chunk-VSMCVSAC.js";
import "./chunk-M3252ONK.js";
import "./chunk-VI4P22AJ.js";
import "./chunk-QVB4GSRH.js";
import {
  MatAnchor,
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
  NgModel,
  NgSelectOption,
  ɵNgSelectMultipleOption
} from "./chunk-XSG62WKF.js";
import {
  TranslocoModule,
  TranslocoPipe,
  takeUntilDestroyed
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
  DestroyRef,
  NgClass,
  ViewChild,
  ViewEncapsulation,
  effect,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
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
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-QFOMXKRG.js";
import {
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/smart-scan/scan-list/scan-list.component.ts
var _c0 = () => ["/smart-business/document-templates"];
var _c1 = () => ["/smart-enroll/document-templates"];
var _forTrack0 = ($index, $item) => $item._id;
function ScanListComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 29);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "mat-icon", 5);
    \u0275\u0275elementStart(4, "span", 6);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 3, "nav.smart_business"));
    \u0275\u0275advance(2);
    \u0275\u0275property("svgIcon", "heroicons_solid:chevron-right");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 5, "nav.smart_business_scan"));
  }
}
function ScanListComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 6);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "nav.smart_scan"));
  }
}
function ScanListComponent_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function ScanListComponent_Conditional_46_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.quickSearch = "");
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd()();
  }
}
function ScanListComponent_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275element(1, "mat-spinner", 31);
    \u0275\u0275elementEnd();
  }
}
function ScanListComponent_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275element(1, "mat-icon", 32);
    \u0275\u0275elementStart(2, "h3", 33);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 34);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 35);
    \u0275\u0275listener("click", function ScanListComponent_Conditional_49_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goToNewScan());
    });
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("svgIcon", "heroicons_outline:document-magnifying-glass");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 4, "smartScan.noScans"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 6, "smartScan.noScansDesc"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 8, "smartScan.newScan"), " ");
  }
}
function ScanListComponent_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275element(1, "mat-icon", 32);
    \u0275\u0275elementStart(2, "h3", 33);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("svgIcon", "heroicons_outline:magnifying-glass");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 2, "smartScan.noResults"));
  }
}
function ScanListComponent_Conditional_51_Conditional_0_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 60);
    \u0275\u0275listener("error", function ScanListComponent_Conditional_51_Conditional_0_For_2_Conditional_2_Template_img_error_0_listener() {
      \u0275\u0275restoreView(_r7);
      const scan_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onImageError(scan_r6._id));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const scan_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", scan_r6.url, \u0275\u0275sanitizeUrl)("alt", scan_r6.documentType);
  }
}
function ScanListComponent_Conditional_51_Conditional_0_For_2_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 61);
    \u0275\u0275element(1, "mat-icon", 62);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 63);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 64);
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
function ScanListComponent_Conditional_51_Conditional_0_For_2_Conditional_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 65);
    \u0275\u0275element(1, "mat-icon", 62);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 66);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 64);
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
function ScanListComponent_Conditional_51_Conditional_0_For_2_Conditional_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 67)(1, "mat-icon", 68);
    \u0275\u0275text(2, "broken_image");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "span", 69);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 70);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 2, "smartScan.imageLoadErrorTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 4, "smartScan.imageUnavailableDesc"));
  }
}
function ScanListComponent_Conditional_51_Conditional_0_For_2_Conditional_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-icon", 71);
    \u0275\u0275elementStart(1, "span", 72);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("svgIcon", "heroicons_outline:document");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "smartScan.imageUnavailableDesc"));
  }
}
function ScanListComponent_Conditional_51_Conditional_0_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47);
    \u0275\u0275template(1, ScanListComponent_Conditional_51_Conditional_0_For_2_Conditional_3_Conditional_1_Template, 8, 7)(2, ScanListComponent_Conditional_51_Conditional_0_For_2_Conditional_3_Conditional_2_Template, 8, 7)(3, ScanListComponent_Conditional_51_Conditional_0_For_2_Conditional_3_Conditional_3_Template, 9, 6)(4, ScanListComponent_Conditional_51_Conditional_0_For_2_Conditional_3_Conditional_4_Template, 4, 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const scan_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isPurged(scan_r6) ? 1 : ctx_r1.isNoStorage(scan_r6) ? 2 : ctx_r1.hasImageFailed(scan_r6._id) ? 3 : 4);
  }
}
function ScanListComponent_Conditional_51_Conditional_0_For_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 51);
    \u0275\u0275element(1, "span", 50);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const liv_r8 = ctx;
    \u0275\u0275property("ngClass", liv_r8.isLive ? "border-zinc-200/90 bg-white/95 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-100" : "border-rose-200/90 bg-rose-50/95 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/90 dark:text-rose-200");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", liv_r8.isLive ? "bg-emerald-500" : "bg-rose-500");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", liv_r8.isLive ? \u0275\u0275pipeBind1(3, 3, "smartScan.liveness.shortLive") + " " + liv_r8.score + "%" : \u0275\u0275pipeBind1(4, 5, "smartScan.liveness.shortSpoof"), " ");
  }
}
function ScanListComponent_Conditional_51_Conditional_0_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 52);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275element(2, "mat-icon", 73);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ret_r9 = ctx;
    \u0275\u0275property("ngClass", ret_r9.class)("matTooltip", \u0275\u0275pipeBind1(1, 4, ret_r9.tooltip));
    \u0275\u0275advance(2);
    \u0275\u0275property("svgIcon", ret_r9.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 6, ret_r9.label), " ");
  }
}
function ScanListComponent_Conditional_51_Conditional_0_For_2_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 57);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
function ScanListComponent_Conditional_51_Conditional_0_For_2_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 58);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const scan_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("title", scan_r6.documentNumber);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", scan_r6.documentNumber, " ");
  }
}
function ScanListComponent_Conditional_51_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 44);
    \u0275\u0275listener("click", function ScanListComponent_Conditional_51_Conditional_0_For_2_Template_div_click_0_listener() {
      const scan_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.goToDetail(scan_r6._id));
    });
    \u0275\u0275elementStart(1, "div", 45);
    \u0275\u0275template(2, ScanListComponent_Conditional_51_Conditional_0_For_2_Conditional_2_Template, 1, 2, "img", 46)(3, ScanListComponent_Conditional_51_Conditional_0_For_2_Conditional_3_Template, 5, 1, "div", 47);
    \u0275\u0275elementStart(4, "div", 48)(5, "span", 49);
    \u0275\u0275element(6, "span", 50);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, ScanListComponent_Conditional_51_Conditional_0_For_2_Conditional_9_Template, 5, 7, "span", 51)(10, ScanListComponent_Conditional_51_Conditional_0_For_2_Conditional_10_Template, 5, 8, "span", 52);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 53)(12, "div", 54)(13, "span", 55);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 56);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(18, ScanListComponent_Conditional_51_Conditional_0_For_2_Conditional_18_Template, 2, 1, "p", 57)(19, ScanListComponent_Conditional_51_Conditional_0_For_2_Conditional_19_Template, 2, 2, "p", 58);
    \u0275\u0275elementStart(20, "p", 59);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_16_0;
    let tmp_17_0;
    let tmp_20_0;
    const scan_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(scan_r6.url && !ctx_r1.hasImageFailed(scan_r6._id) ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r1.getStatusColor(scan_r6.status));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.getStatusDotClass(scan_r6.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 11, ctx_r1.getStatusLabel(scan_r6.status)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_16_0 = ctx_r1.getScanLiveness(scan_r6)) ? 9 : -1, tmp_16_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_17_0 = ctx_r1.getRetentionBadge(scan_r6)) ? 10 : -1, tmp_17_0);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(scan_r6.documentType);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 13, ctx_r1.getMethodLabel(scan_r6.validationMethod)));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_20_0 = ctx_r1.getScanName(scan_r6)) ? 18 : -1, tmp_20_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(scan_r6.documentNumber ? 19 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatDate(scan_r6.createdAt));
  }
}
function ScanListComponent_Conditional_51_Conditional_0_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 42);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const size_r10 = ctx.$implicit;
    \u0275\u0275property("value", size_r10);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(size_r10);
  }
}
function ScanListComponent_Conditional_51_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 37);
    \u0275\u0275repeaterCreate(1, ScanListComponent_Conditional_51_Conditional_0_For_2_Template, 22, 15, "div", 38, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 39)(4, "label", 40)(5, "select", 41);
    \u0275\u0275listener("change", function ScanListComponent_Conditional_51_Conditional_0_Template_select_change_5_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onPageSizeChange(+$event.target.value));
    });
    \u0275\u0275repeaterCreate(6, ScanListComponent_Conditional_51_Conditional_0_For_7_Template, 2, 2, "option", 42, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "mat-paginator", 43);
    \u0275\u0275listener("page", function ScanListComponent_Conditional_51_Conditional_0_Template_mat_paginator_page_8_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onPaginatorEvent($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.filteredScans);
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r1.pageSize());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.pageSizeOptions);
    \u0275\u0275advance(2);
    \u0275\u0275property("length", ctx_r1.total())("pageSize", ctx_r1.pageSize())("pageIndex", ctx_r1.pageIndex())("hidePageSize", true)("showFirstLastButtons", true);
  }
}
function ScanListComponent_Conditional_51_Conditional_1_th_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "th", 96);
  }
}
function ScanListComponent_Conditional_51_Conditional_1_td_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 103);
    \u0275\u0275listener("error", function ScanListComponent_Conditional_51_Conditional_1_td_5_Conditional_1_Template_img_error_0_listener() {
      \u0275\u0275restoreView(_r12);
      const scan_r13 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onImageError(scan_r13._id));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const scan_r13 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", scan_r13.url, \u0275\u0275sanitizeUrl)("alt", scan_r13.documentType);
  }
}
function ScanListComponent_Conditional_51_Conditional_1_td_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 99);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275element(2, "mat-icon", 104);
    \u0275\u0275elementStart(3, "span", 105);
    \u0275\u0275text(4, "PURGED");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(1, 2, "smartScan.retentionPurgedTooltip"));
    \u0275\u0275advance(2);
    \u0275\u0275property("svgIcon", "heroicons_outline:shield-check");
  }
}
function ScanListComponent_Conditional_51_Conditional_1_td_5_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 100);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275element(2, "mat-icon", 104);
    \u0275\u0275elementStart(3, "span", 105);
    \u0275\u0275text(4, "NO-STORE");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(1, 2, "smartScan.retentionNoStorageTooltip"));
    \u0275\u0275advance(2);
    \u0275\u0275property("svgIcon", "heroicons_outline:shield-exclamation");
  }
}
function ScanListComponent_Conditional_51_Conditional_1_td_5_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 101);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275elementStart(2, "mat-icon", 106);
    \u0275\u0275text(3, "broken_image");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(1, 1, "smartScan.imageUnavailableDesc"));
  }
}
function ScanListComponent_Conditional_51_Conditional_1_td_5_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 102);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275element(2, "mat-icon", 107);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(1, 2, "smartScan.imageUnavailableDesc"));
    \u0275\u0275advance(2);
    \u0275\u0275property("svgIcon", "heroicons_outline:document");
  }
}
function ScanListComponent_Conditional_51_Conditional_1_td_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 97);
    \u0275\u0275template(1, ScanListComponent_Conditional_51_Conditional_1_td_5_Conditional_1_Template, 1, 2, "img", 98)(2, ScanListComponent_Conditional_51_Conditional_1_td_5_Conditional_2_Template, 5, 4, "div", 99)(3, ScanListComponent_Conditional_51_Conditional_1_td_5_Conditional_3_Template, 5, 4, "div", 100)(4, ScanListComponent_Conditional_51_Conditional_1_td_5_Conditional_4_Template, 4, 3, "div", 101)(5, ScanListComponent_Conditional_51_Conditional_1_td_5_Conditional_5_Template, 3, 4, "div", 102);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const scan_r13 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional(scan_r13.url && !ctx_r1.hasImageFailed(scan_r13._id) ? 1 : ctx_r1.isPurged(scan_r13) ? 2 : ctx_r1.isNoStorage(scan_r13) ? 3 : ctx_r1.hasImageFailed(scan_r13._id) ? 4 : 5);
  }
}
function ScanListComponent_Conditional_51_Conditional_1_th_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 108);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartScan.documentType"));
  }
}
function ScanListComponent_Conditional_51_Conditional_1_td_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 109);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const scan_r14 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(scan_r14.documentType);
  }
}
function ScanListComponent_Conditional_51_Conditional_1_th_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 108);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartScan.documentNumber"));
  }
}
function ScanListComponent_Conditional_51_Conditional_1_td_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 110);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const scan_r15 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(scan_r15.documentNumber || "-");
  }
}
function ScanListComponent_Conditional_51_Conditional_1_th_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 108);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartScan.name"));
  }
}
function ScanListComponent_Conditional_51_Conditional_1_td_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 110);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const scan_r16 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getScanName(scan_r16) || "-");
  }
}
function ScanListComponent_Conditional_51_Conditional_1_th_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 108);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartScan.status"));
  }
}
function ScanListComponent_Conditional_51_Conditional_1_td_17_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 114);
    \u0275\u0275element(1, "span", 50);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const liv_r17 = ctx;
    \u0275\u0275property("ngClass", liv_r17.isLive ? "border-zinc-200/90 bg-zinc-50 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200" : "border-rose-200/90 bg-rose-50/70 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", liv_r17.isLive ? "bg-emerald-500" : "bg-rose-500");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", liv_r17.isLive ? \u0275\u0275pipeBind1(3, 3, "smartScan.liveness.shortLive") + " " + liv_r17.score + "%" : \u0275\u0275pipeBind1(4, 5, "smartScan.liveness.shortSpoof"), " ");
  }
}
function ScanListComponent_Conditional_51_Conditional_1_td_17_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 115);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ret_r18 = ctx;
    \u0275\u0275property("ngClass", ret_r18.class)("matTooltip", \u0275\u0275pipeBind1(1, 3, ret_r18.tooltip));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 5, ret_r18.label), " ");
  }
}
function ScanListComponent_Conditional_51_Conditional_1_td_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 111)(1, "div", 112)(2, "span", 113);
    \u0275\u0275element(3, "span", 50);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, ScanListComponent_Conditional_51_Conditional_1_td_17_Conditional_6_Template, 5, 7, "span", 114)(7, ScanListComponent_Conditional_51_Conditional_1_td_17_Conditional_7_Template, 4, 7, "span", 115);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_7_0;
    let tmp_8_0;
    const scan_r19 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.getStatusColor(scan_r19.status));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.getStatusDotClass(scan_r19.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 5, ctx_r1.getStatusLabel(scan_r19.status)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_7_0 = ctx_r1.getScanLiveness(scan_r19)) ? 6 : -1, tmp_7_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_8_0 = ctx_r1.getRetentionBadge(scan_r19)) ? 7 : -1, tmp_8_0);
  }
}
function ScanListComponent_Conditional_51_Conditional_1_th_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 108);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartScan.method"));
  }
}
function ScanListComponent_Conditional_51_Conditional_1_td_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 116);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const scan_r20 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, ctx_r1.getMethodLabel(scan_r20.validationMethod)), " ");
  }
}
function ScanListComponent_Conditional_51_Conditional_1_th_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 108);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartScan.country"));
  }
}
function ScanListComponent_Conditional_51_Conditional_1_td_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 110);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const scan_r21 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(scan_r21.country || "-");
  }
}
function ScanListComponent_Conditional_51_Conditional_1_th_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 108);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartScan.date"));
  }
}
function ScanListComponent_Conditional_51_Conditional_1_td_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 117);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const scan_r22 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatDate(scan_r22.createdAt), " ");
  }
}
function ScanListComponent_Conditional_51_Conditional_1_tr_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 118);
  }
}
function ScanListComponent_Conditional_51_Conditional_1_tr_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 119);
    \u0275\u0275listener("click", function ScanListComponent_Conditional_51_Conditional_1_tr_28_Template_tr_click_0_listener() {
      const row_r24 = \u0275\u0275restoreView(_r23).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.goToDetail(row_r24._id));
    });
    \u0275\u0275elementEnd();
  }
}
function ScanListComponent_Conditional_51_Conditional_1_For_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 42);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const size_r25 = ctx.$implicit;
    \u0275\u0275property("value", size_r25);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(size_r25);
  }
}
function ScanListComponent_Conditional_51_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36)(1, "div", 74)(2, "table", 75);
    \u0275\u0275elementContainerStart(3, 76);
    \u0275\u0275template(4, ScanListComponent_Conditional_51_Conditional_1_th_4_Template, 1, 0, "th", 77)(5, ScanListComponent_Conditional_51_Conditional_1_td_5_Template, 6, 1, "td", 78);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(6, 79);
    \u0275\u0275template(7, ScanListComponent_Conditional_51_Conditional_1_th_7_Template, 3, 3, "th", 80)(8, ScanListComponent_Conditional_51_Conditional_1_td_8_Template, 2, 1, "td", 81);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(9, 82);
    \u0275\u0275template(10, ScanListComponent_Conditional_51_Conditional_1_th_10_Template, 3, 3, "th", 80)(11, ScanListComponent_Conditional_51_Conditional_1_td_11_Template, 2, 1, "td", 83);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(12, 84);
    \u0275\u0275template(13, ScanListComponent_Conditional_51_Conditional_1_th_13_Template, 3, 3, "th", 80)(14, ScanListComponent_Conditional_51_Conditional_1_td_14_Template, 2, 1, "td", 83);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(15, 85);
    \u0275\u0275template(16, ScanListComponent_Conditional_51_Conditional_1_th_16_Template, 3, 3, "th", 80)(17, ScanListComponent_Conditional_51_Conditional_1_td_17_Template, 8, 7, "td", 86);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(18, 87);
    \u0275\u0275template(19, ScanListComponent_Conditional_51_Conditional_1_th_19_Template, 3, 3, "th", 80)(20, ScanListComponent_Conditional_51_Conditional_1_td_20_Template, 3, 3, "td", 88);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(21, 89);
    \u0275\u0275template(22, ScanListComponent_Conditional_51_Conditional_1_th_22_Template, 3, 3, "th", 80)(23, ScanListComponent_Conditional_51_Conditional_1_td_23_Template, 2, 1, "td", 83);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(24, 90);
    \u0275\u0275template(25, ScanListComponent_Conditional_51_Conditional_1_th_25_Template, 3, 3, "th", 80)(26, ScanListComponent_Conditional_51_Conditional_1_td_26_Template, 2, 1, "td", 91);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(27, ScanListComponent_Conditional_51_Conditional_1_tr_27_Template, 1, 0, "tr", 92)(28, ScanListComponent_Conditional_51_Conditional_1_tr_28_Template, 1, 0, "tr", 93);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 94)(30, "label", 40)(31, "select", 41);
    \u0275\u0275listener("change", function ScanListComponent_Conditional_51_Conditional_1_Template_select_change_31_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onPageSizeChange(+$event.target.value));
    });
    \u0275\u0275repeaterCreate(32, ScanListComponent_Conditional_51_Conditional_1_For_33_Template, 2, 2, "option", 42, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "mat-paginator", 95);
    \u0275\u0275listener("page", function ScanListComponent_Conditional_51_Conditional_1_Template_mat_paginator_page_34_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onPaginatorEvent($event));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("dataSource", ctx_r1.dataSource);
    \u0275\u0275advance(25);
    \u0275\u0275property("matHeaderRowDef", ctx_r1.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r1.displayedColumns);
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx_r1.pageSize());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.pageSizeOptions);
    \u0275\u0275advance(2);
    \u0275\u0275property("length", ctx_r1.total())("pageSize", ctx_r1.pageSize())("pageIndex", ctx_r1.pageIndex())("hidePageSize", true)("showFirstLastButtons", true);
  }
}
function ScanListComponent_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ScanListComponent_Conditional_51_Conditional_0_Template, 9, 6)(1, ScanListComponent_Conditional_51_Conditional_1_Template, 35, 9, "div", 36);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.viewMode() === "cards" ? 0 : 1);
  }
}
var EMPTY_FILTERS = {
  documentType: "",
  documentNumber: "",
  country: "",
  status: "",
  documentCategory: "",
  nationality: ""
};
var ScanListComponent = class _ScanListComponent {
  constructor() {
    this.displayedColumns = ["image", "documentType", "documentNumber", "name", "status", "method", "country", "date"];
    this.dataSource = new MatTableDataSource([]);
    this._scanService = inject(SmartScanService);
    this._router = inject(Router);
    this._route = inject(ActivatedRoute);
    this._authGate = inject(AuthRequiredGateService);
    this._destroyRef = inject(DestroyRef);
    this.viewMode = signal("cards");
    this.scans = this._scanService.scans;
    this.total = this._scanService.total;
    this.loading = this._scanService.loading;
    this.pageSize = this._scanService.pageSize;
    this.pageIndex = this._scanService.pageIndex;
    this.pageSizeOptions = [6, 12, 24, 48];
    this.failedImageIds = signal(/* @__PURE__ */ new Set());
    this.quickSearch = "";
    this.showFilters = false;
    this.activeFilters = __spreadValues({}, EMPTY_FILTERS);
    this.STATUS_OPTIONS = [
      "ASSESSING",
      "ACTIVE",
      "FAILED",
      "NEEDS_MANUAL_VERIFICATION",
      "NOT_FOUND",
      "EXPIRED",
      "ACTIVE_BUT_UNVERIFIED"
    ];
    this.isPurged = isPurged;
    this.isNoStorage = isNoStorage;
    this.isEphemeral = isEphemeral;
    this.getRetentionBadge = getRetentionBadge;
    effect(() => {
      this.dataSource.data = this.filteredScans;
    });
  }
  ngOnInit() {
    this._authGate.runWithAuthOrDialog({
      onAuthenticated: () => this._initScanListFromRoute(),
      panelClass: "auth-required-dialog"
    });
  }
  _initScanListFromRoute() {
    let hasLoaded = false;
    this._route.queryParams.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((params) => {
      const view = params["view"];
      const targetView = view === "table" ? "table" : "cards";
      if (this.viewMode() !== targetView) {
        this.viewMode.set(targetView);
      }
      if (!hasLoaded) {
        hasLoaded = true;
        this.loadData();
      }
    });
  }
  get filteredScans() {
    const q = this.quickSearch.toLowerCase().trim();
    if (!q)
      return this.scans();
    return this.scans().filter((s) => {
      const ocr = s.OCRExtraction;
      return s.documentType?.toLowerCase().includes(q) || s.documentNumber?.toLowerCase().includes(q) || String(ocr?.["firstName"] ?? "").toLowerCase().includes(q) || String(ocr?.["lastName"] ?? "").toLowerCase().includes(q) || String(ocr?.["fullName"] ?? "").toLowerCase().includes(q);
    });
  }
  get activeFilterCount() {
    return Object.values(this.activeFilters).filter((v) => v.length > 0).length;
  }
  setViewMode(mode) {
    this._router.navigate([], {
      relativeTo: this._route,
      queryParams: { view: mode },
      queryParamsHandling: "merge"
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
  loadData() {
    this.failedImageIds.set(/* @__PURE__ */ new Set());
    this._scanService.pageIndex.set(this.pageIndex());
    this._scanService.pageSize.set(this.pageSize());
    const filters = {};
    for (const [key, val] of Object.entries(this.activeFilters)) {
      if (val)
        filters[key] = val;
    }
    this._scanService.getScans(this.pageIndex() + 1, this.pageSize(), filters, this.scanTarget).subscribe();
  }
  applyFilters() {
    this.pageIndex.set(0);
    this.loadData();
  }
  resetFilters() {
    this.activeFilters = __spreadValues({}, EMPTY_FILTERS);
    this.pageIndex.set(0);
    this.loadData();
  }
  onPaginatorEvent(event) {
    if (event.pageIndex === this.pageIndex() && event.pageSize === this.pageSize()) {
      return;
    }
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
    this.loadData();
  }
  onPageSizeChange(pageSize) {
    if (!pageSize || pageSize === this.pageSize())
      return;
    this.pageIndex.set(0);
    this.pageSize.set(pageSize);
    this.loadData();
  }
  goToNewScan() {
    this._router.navigate([`${this.basePath}/new`]);
  }
  goToDetail(id) {
    this._router.navigate([this.basePath, id]);
  }
  onImageError(scanId) {
    if (!scanId || this.failedImageIds().has(scanId))
      return;
    const next = new Set(this.failedImageIds());
    next.add(scanId);
    this.failedImageIds.set(next);
  }
  hasImageFailed(scanId) {
    return Boolean(scanId && this.failedImageIds().has(scanId));
  }
  getScanName(scan) {
    const ocr = scan.OCRExtraction;
    if (!ocr)
      return "";
    const legal = String(ocr["legalName"] ?? ocr["companyName"] ?? ocr["razonSocial"] ?? "");
    if (legal)
      return legal.trim();
    const first = String(ocr["firstName"] ?? "");
    const last = String(ocr["lastName"] ?? "");
    if (first || last)
      return `${first} ${last}`.trim();
    return String(ocr["fullName"] ?? "");
  }
  formatDate(date) {
    if (!date)
      return "-";
    return DateTime.fromISO(date).toFormat("MMM dd, yyyy HH:mm");
  }
  getScanLiveness(scan) {
    const liv = resolveDocumentLivenessObject(scan.documentLiveness);
    if (!liv)
      return null;
    return {
      isLive: Boolean(liv.isLive),
      score: normalizeLivenessPercent(liv.aggregatedScore)
    };
  }
  getStatusDotClass(status) {
    if (status === "ACTIVE" || status === "ACTIVE_BUT_UNVERIFIED")
      return "bg-emerald-500";
    if (status === "ASSESSING")
      return "bg-zinc-400";
    return "bg-rose-500";
  }
  getStatusColor(status) {
    if (status === "ACTIVE" || status === "ACTIVE_BUT_UNVERIFIED" || status === "ASSESSING") {
      return "border border-zinc-200/90 bg-white/95 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-100";
    }
    return "border border-rose-200/90 bg-rose-50/95 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/90 dark:text-rose-200";
  }
  getStatusLabel(status) {
    if (status === "ACTIVE" || status === "ACTIVE_BUT_UNVERIFIED")
      return "smartScan.statusActive";
    if (status === "ASSESSING")
      return "smartScan.statusAssessing";
    return "smartScan.statusFailed";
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
  static {
    this.\u0275fac = function ScanListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ScanListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ScanListComponent, selectors: [["scan-list"]], viewQuery: function ScanListComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(MatPaginator, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.paginator = _t.first);
      }
    }, decls: 52, vars: 38, consts: [[1, "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "border-b", "border-zinc-200/85", "bg-white", "px-6", "py-7", "dark:border-zinc-800", "dark:bg-zinc-900", "sm:px-10"], [1, "flex-1", "min-w-0"], [1, "flex", "flex-wrap", "items-center", "font-medium", "text-xs", "leading-none", "text-stone-500"], ["routerLink", "/chat", 1, "cursor-pointer", "text-stone-700", "underline-offset-4", "hover:underline", "dark:text-stone-300"], [1, "icon-size-4", "mx-2", "text-stone-400", 3, "svgIcon"], [1, "cursor-default"], [1, "mt-4", "flex", "flex-col", "sm:flex-row", "sm:items-center", "sm:justify-between", "gap-4"], [1, "text-[0.65rem]", "font-bold", "uppercase", "tracking-[0.16em]", "text-stone-400"], [1, "mt-1", "text-3xl", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mt-1", "text-sm", "text-stone-500"], [1, "flex", "items-center", "gap-3"], [1, "rounded-lg", "border", "border-slate-200", "dark:border-slate-700", 3, "valueChange", "value"], ["value", "cards"], [1, "icon-size-4", "mr-1", 3, "svgIcon"], ["value", "table"], ["mat-stroked-button", "", 1, "!rounded-xl", "!border-stone-200", "dark:!border-gray-700", "!text-stone-700", "dark:!text-stone-200", "!font-semibold", 3, "routerLink"], [1, "icon-size-4", "mr-1.5", 3, "svgIcon"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "bg-zinc-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-zinc-200", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900", 3, "svgIcon"], [1, "flex", "flex-col", "flex-auto", "p-6", "sm:p-10"], [1, "mb-6"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "w-full", "max-w-md"], ["matPrefix", "", 1, "mr-2"], ["matInput", "", 3, "ngModelChange", "ngModel", "placeholder"], ["matSuffix", "", "mat-icon-button", ""], [1, "relative", "flex", "flex-col", "flex-auto", "min-h-[320px]"], [1, "absolute", "inset-0", "z-10", "flex", "items-center", "justify-center", "rounded-2xl", "bg-white/70", "dark:bg-gray-950/70", "backdrop-blur-[1px]"], [1, "flex", "flex-col", "items-center", "justify-center", "py-20", "text-center"], ["routerLink", "/smart-business/projects", 1, "cursor-pointer", "text-stone-700", "underline-offset-4", "hover:underline", "dark:text-stone-300"], ["matSuffix", "", "mat-icon-button", "", 3, "click"], ["diameter", "40"], [1, "icon-size-16", "mb-4", "text-hint", 3, "svgIcon"], [1, "text-xl", "font-semibold", "text-secondary"], [1, "mt-2", "text-secondary", "max-w-md"], ["mat-flat-button", "", "color", "primary", 1, "mt-6", "rounded-xl", 3, "click"], [1, "flex", "flex-col", "bg-card", "shadow", "overflow-hidden", "rounded-2xl", "w-full"], [1, "grid", "grid-cols-1", "sm:grid-cols-2", "lg:grid-cols-3", "gap-6"], [1, "overflow-hidden", "rounded-xl", "border", "border-zinc-200/85", "bg-white", "shadow-sm", "transition-all", "hover:border-zinc-300", "hover:shadow-md", "dark:border-zinc-800", "dark:bg-zinc-900", "dark:hover:border-zinc-700", "cursor-pointer"], [1, "mt-6", "flex", "flex-wrap", "items-center", "justify-end", "gap-3"], [1, "flex", "items-center", "gap-2", "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "rounded-lg", "border", "border-stone-200", "bg-white", "px-2", "py-1", "text-sm", "text-stone-800", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200", 3, "change", "value"], [3, "value"], ["aria-label", "Select page of scans", 1, "border", "rounded-2xl", 3, "page", "length", "pageSize", "pageIndex", "hidePageSize", "showFirstLastButtons"], [1, "overflow-hidden", "rounded-xl", "border", "border-zinc-200/85", "bg-white", "shadow-sm", "transition-all", "hover:border-zinc-300", "hover:shadow-md", "dark:border-zinc-800", "dark:bg-zinc-900", "dark:hover:border-zinc-700", "cursor-pointer", 3, "click"], [1, "aspect-[4/3]", "bg-slate-100", "dark:bg-slate-900", "relative", "overflow-hidden"], ["loading", "lazy", 1, "w-full", "h-full", "object-cover", 3, "src", "alt"], [1, "flex", "flex-col", "items-center", "justify-center", "h-full", "p-4", "text-center"], [1, "absolute", "top-2.5", "right-2.5", "flex", "flex-col", "items-end", "gap-1"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "px-2.5", "py-0.5", "text-[11px]", "font-medium", "shadow-sm", "backdrop-blur-sm", 3, "ngClass"], [1, "h-1.5", "w-1.5", "rounded-full", 3, "ngClass"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "px-2.5", "py-0.5", "text-[11px]", "font-medium", "tabular-nums", "shadow-sm", "backdrop-blur-sm", 3, "ngClass"], [1, "inline-flex", "items-center", "gap-1", "px-2", "py-0.5", "rounded-full", "text-[10px]", "font-semibold", "tracking-wide", "uppercase", "shadow-sm", 3, "ngClass", "matTooltip"], [1, "p-4"], [1, "flex", "items-center", "justify-between", "mb-1"], [1, "font-mono", "text-sm", "font-medium", "text-primary-500"], [1, "text-xs", "text-secondary"], [1, "text-sm", "font-medium", "text-gray-900", "dark:text-white", "truncate"], [1, "text-sm", "text-secondary", "truncate", 3, "title"], [1, "text-xs", "text-secondary", "mt-2"], ["loading", "lazy", 1, "w-full", "h-full", "object-cover", 3, "error", "src", "alt"], [1, "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-full", "bg-stone-200/80", "text-stone-600", "dark:bg-stone-800", "dark:text-stone-300", "mb-2"], [1, "icon-size-6", 3, "svgIcon"], [1, "text-xs", "font-semibold", "text-stone-600", "dark:text-stone-300"], [1, "text-[11px]", "text-stone-400", "mt-0.5"], [1, "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-full", "bg-sky-100", "text-sky-700", "dark:bg-sky-900/40", "dark:text-sky-300", "mb-2"], [1, "text-xs", "font-semibold", "text-sky-800", "dark:text-sky-300"], [1, "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-full", "bg-slate-200/80", "text-slate-600", "dark:bg-slate-800", "dark:text-slate-300", "mb-2"], [1, "icon-size-6"], [1, "text-xs", "font-semibold", "text-slate-700", "dark:text-slate-200"], [1, "text-[11px]", "text-stone-500", "dark:text-stone-400", "mt-0.5"], [1, "icon-size-16", "text-hint", 3, "svgIcon"], [1, "text-[11px]", "text-stone-500", "dark:text-stone-400", "mt-2"], [1, "icon-size-3", 3, "svgIcon"], [1, "overflow-x-auto"], ["mat-table", "", 1, "w-full", "bg-transparent", 3, "dataSource"], ["matColumnDef", "image"], ["mat-header-cell", "", "class", "pl-6 w-20", 4, "matHeaderCellDef"], ["mat-cell", "", "class", "pl-6 py-3", 4, "matCellDef"], ["matColumnDef", "documentType"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", "class", "font-mono text-sm", 4, "matCellDef"], ["matColumnDef", "documentNumber"], ["mat-cell", "", "class", "text-secondary", 4, "matCellDef"], ["matColumnDef", "name"], ["matColumnDef", "status"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "method"], ["mat-cell", "", "class", "text-secondary text-sm", 4, "matCellDef"], ["matColumnDef", "country"], ["matColumnDef", "date"], ["mat-cell", "", "class", "text-secondary whitespace-nowrap", 4, "matCellDef"], ["mat-header-row", "", "class", "h-12 text-xs font-semibold uppercase text-secondary bg-gray-50 dark:bg-black dark:bg-opacity-5", 4, "matHeaderRowDef"], ["mat-row", "", "class", "hover:bg-gray-50 dark:hover:bg-black dark:hover:bg-opacity-5 transition-colors cursor-pointer", 3, "click", 4, "matRowDef", "matRowDefColumns"], [1, "flex", "flex-wrap", "items-center", "justify-end", "gap-3", "border-t", "px-3", "py-2"], ["aria-label", "Select page of scans", 1, "!bg-transparent", 3, "page", "length", "pageSize", "pageIndex", "hidePageSize", "showFirstLastButtons"], ["mat-header-cell", "", 1, "pl-6", "w-20"], ["mat-cell", "", 1, "pl-6", "py-3"], ["loading", "lazy", 1, "w-14", "h-10", "object-cover", "rounded", 3, "src", "alt"], [1, "w-14", "h-10", "bg-stone-200/90", "dark:bg-stone-800", "rounded", "flex", "flex-col", "items-center", "justify-center", "text-stone-600", "dark:text-stone-300", 3, "matTooltip"], [1, "w-14", "h-10", "bg-sky-100", "dark:bg-sky-950/40", "rounded", "flex", "flex-col", "items-center", "justify-center", "text-sky-700", "dark:text-sky-300", 3, "matTooltip"], [1, "w-14", "h-10", "bg-slate-100", "dark:bg-slate-800", "rounded", "flex", "items-center", "justify-center", "text-slate-500", "dark:text-slate-400", 3, "matTooltip"], [1, "w-14", "h-10", "bg-slate-100", "dark:bg-slate-800", "rounded", "flex", "items-center", "justify-center", 3, "matTooltip"], ["loading", "lazy", 1, "w-14", "h-10", "object-cover", "rounded", 3, "error", "src", "alt"], [1, "icon-size-4", 3, "svgIcon"], [1, "text-[9px]", "font-semibold", "leading-none", "mt-0.5"], [1, "icon-size-5"], [1, "icon-size-5", "text-hint", 3, "svgIcon"], ["mat-header-cell", ""], ["mat-cell", "", 1, "font-mono", "text-sm"], ["mat-cell", "", 1, "text-secondary"], ["mat-cell", ""], [1, "flex", "flex-wrap", "items-center", "gap-1.5"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "px-2.5", "py-0.5", "text-xs", "font-medium", 3, "ngClass"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "px-2", "py-0.5", "text-[11px]", "font-medium", "tabular-nums", 3, "ngClass"], [1, "inline-flex", "items-center", "gap-1", "px-1.5", "py-0.5", "text-[10px]", "font-semibold", "rounded", "uppercase", 3, "ngClass", "matTooltip"], ["mat-cell", "", 1, "text-secondary", "text-sm"], ["mat-cell", "", 1, "text-secondary", "whitespace-nowrap"], ["mat-header-row", "", 1, "h-12", "text-xs", "font-semibold", "uppercase", "text-secondary", "bg-gray-50", "dark:bg-black", "dark:bg-opacity-5"], ["mat-row", "", 1, "hover:bg-gray-50", "dark:hover:bg-black", "dark:hover:bg-opacity-5", "transition-colors", "cursor-pointer", 3, "click"]], template: function ScanListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "a", 4);
        \u0275\u0275text(5, "Verifik");
        \u0275\u0275elementEnd();
        \u0275\u0275element(6, "mat-icon", 5);
        \u0275\u0275template(7, ScanListComponent_Conditional_7_Template, 7, 7)(8, ScanListComponent_Conditional_8_Template, 3, 3, "span", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "div", 7)(10, "div")(11, "p", 8);
        \u0275\u0275text(12);
        \u0275\u0275pipe(13, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "h2", 9);
        \u0275\u0275text(15);
        \u0275\u0275pipe(16, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "p", 10);
        \u0275\u0275text(18);
        \u0275\u0275pipe(19, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(20, "div", 11)(21, "mat-button-toggle-group", 12);
        \u0275\u0275listener("valueChange", function ScanListComponent_Template_mat_button_toggle_group_valueChange_21_listener($event) {
          return ctx.setViewMode($event);
        });
        \u0275\u0275elementStart(22, "mat-button-toggle", 13);
        \u0275\u0275element(23, "mat-icon", 14);
        \u0275\u0275text(24);
        \u0275\u0275pipe(25, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "mat-button-toggle", 15);
        \u0275\u0275element(27, "mat-icon", 14);
        \u0275\u0275text(28);
        \u0275\u0275pipe(29, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(30, "a", 16);
        \u0275\u0275element(31, "mat-icon", 17);
        \u0275\u0275text(32);
        \u0275\u0275pipe(33, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(34, "button", 18);
        \u0275\u0275listener("click", function ScanListComponent_Template_button_click_34_listener() {
          return ctx.goToNewScan();
        });
        \u0275\u0275element(35, "mat-icon", 19);
        \u0275\u0275elementStart(36, "span");
        \u0275\u0275text(37);
        \u0275\u0275pipe(38, "transloco");
        \u0275\u0275elementEnd()()()()()();
        \u0275\u0275elementStart(39, "div", 20)(40, "div", 21)(41, "mat-form-field", 22)(42, "mat-icon", 23);
        \u0275\u0275text(43, "search");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(44, "input", 24);
        \u0275\u0275pipe(45, "transloco");
        \u0275\u0275twoWayListener("ngModelChange", function ScanListComponent_Template_input_ngModelChange_44_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.quickSearch, $event) || (ctx.quickSearch = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(46, ScanListComponent_Conditional_46_Template, 3, 0, "button", 25);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(47, "div", 26);
        \u0275\u0275template(48, ScanListComponent_Conditional_48_Template, 2, 0, "div", 27)(49, ScanListComponent_Conditional_49_Template, 11, 10, "div", 28)(50, ScanListComponent_Conditional_50_Template, 5, 4, "div", 28)(51, ScanListComponent_Conditional_51_Template, 2, 1);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275property("svgIcon", "heroicons_solid:chevron-right");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isBusinessMode ? 7 : 8);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 20, ctx.isBusinessMode ? "smartScan.kybJourneyEyebrow" : "smartScan.journeyEyebrow"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 22, ctx.isBusinessMode ? "smartScan.kybTitle" : "smartScan.title"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 24, ctx.isBusinessMode ? "smartScan.kybSubtitle" : "smartScan.subtitle"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("value", ctx.viewMode());
        \u0275\u0275advance(2);
        \u0275\u0275property("svgIcon", "heroicons_outline:squares-2x2");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(25, 26, "smartScan.viewCards"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("svgIcon", "heroicons_outline:table-cells");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(29, 28, "smartScan.viewTable"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("routerLink", ctx.isBusinessMode ? \u0275\u0275pureFunction0(36, _c0) : \u0275\u0275pureFunction0(37, _c1));
        \u0275\u0275advance();
        \u0275\u0275property("svgIcon", "heroicons_outline:squares-2x2");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(33, 30, "nav.document_templates"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("svgIcon", "heroicons_outline:plus");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(38, 32, "smartScan.newScan"));
        \u0275\u0275advance(7);
        \u0275\u0275twoWayProperty("ngModel", ctx.quickSearch);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(45, 34, "smartScan.searchHistoryPlaceholder"));
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.quickSearch ? 46 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.loading() ? 48 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.loading() && ctx.filteredScans.length === 0 && ctx.scans().length === 0 ? 49 : !ctx.loading() && ctx.filteredScans.length === 0 && ctx.quickSearch ? 50 : 51);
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
      RouterModule,
      RouterLink,
      MatButtonModule,
      MatAnchor,
      MatButton,
      MatIconButton,
      MatIconModule,
      MatIcon,
      MatPaginatorModule,
      MatPaginator,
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
      MatButtonToggleModule,
      MatButtonToggleGroup,
      MatButtonToggle,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatFormFieldModule,
      MatFormField,
      MatPrefix,
      MatSuffix,
      MatInputModule,
      MatInput,
      MatSelectModule,
      MatTooltipModule,
      MatTooltip,
      TranslocoModule,
      TranslocoPipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ScanListComponent, [{
    type: Component,
    args: [{ selector: "scan-list", standalone: true, imports: [
      CommonModule,
      FormsModule,
      RouterModule,
      MatButtonModule,
      MatIconModule,
      MatPaginatorModule,
      MatTableModule,
      MatButtonToggleModule,
      MatProgressSpinnerModule,
      MatFormFieldModule,
      MatInputModule,
      MatSelectModule,
      MatTooltipModule,
      TranslocoModule
    ], encapsulation: ViewEncapsulation.None, template: `<div class="flex min-h-screen min-w-0 flex-auto flex-col bg-[#FAFAFA] dark:bg-zinc-950">
    <div
        class="border-b border-zinc-200/85 bg-white px-6 py-7 dark:border-zinc-800 dark:bg-zinc-900 sm:px-10"
    >
        <div class="flex-1 min-w-0">
            <div class="flex flex-wrap items-center font-medium text-xs leading-none text-stone-500">
                <a routerLink="/chat" class="cursor-pointer text-stone-700 underline-offset-4 hover:underline dark:text-stone-300">Verifik</a>
                <mat-icon class="icon-size-4 mx-2 text-stone-400" [svgIcon]="'heroicons_solid:chevron-right'"></mat-icon>
                @if (isBusinessMode) {
                    <a routerLink="/smart-business/projects" class="cursor-pointer text-stone-700 underline-offset-4 hover:underline dark:text-stone-300">{{ 'nav.smart_business' | transloco }}</a>
                    <mat-icon class="icon-size-4 mx-2 text-stone-400" [svgIcon]="'heroicons_solid:chevron-right'"></mat-icon>
                    <span class="cursor-default">{{ 'nav.smart_business_scan' | transloco }}</span>
                } @else {
                    <span class="cursor-default">{{ 'nav.smart_scan' | transloco }}</span>
                }
            </div>
            <div class="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <p class="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-stone-400">
                        {{ (isBusinessMode ? 'smartScan.kybJourneyEyebrow' : 'smartScan.journeyEyebrow') | transloco }}
                    </p>
                    <h2 class="mt-1 text-3xl font-semibold tracking-tight text-stone-900 dark:text-white">
                        {{ (isBusinessMode ? 'smartScan.kybTitle' : 'smartScan.title') | transloco }}
                    </h2>
                    <p class="mt-1 text-sm text-stone-500">
                        {{ (isBusinessMode ? 'smartScan.kybSubtitle' : 'smartScan.subtitle') | transloco }}
                    </p>
                </div>
                <div class="flex items-center gap-3">
                    <mat-button-toggle-group
                        [value]="viewMode()"
                        (valueChange)="setViewMode($event)"
                        class="rounded-lg border border-slate-200 dark:border-slate-700"
                    >
                        <mat-button-toggle value="cards">
                            <mat-icon class="icon-size-4 mr-1" [svgIcon]="'heroicons_outline:squares-2x2'"></mat-icon>
                            {{ 'smartScan.viewCards' | transloco }}
                        </mat-button-toggle>
                        <mat-button-toggle value="table">
                            <mat-icon class="icon-size-4 mr-1" [svgIcon]="'heroicons_outline:table-cells'"></mat-icon>
                            {{ 'smartScan.viewTable' | transloco }}
                        </mat-button-toggle>
                    </mat-button-toggle-group>
                    <a
                        mat-stroked-button
                        [routerLink]="isBusinessMode ? ['/smart-business/document-templates'] : ['/smart-enroll/document-templates']"
                        class="!rounded-xl !border-stone-200 dark:!border-gray-700 !text-stone-700 dark:!text-stone-200 !font-semibold"
                    >
                        <mat-icon class="icon-size-4 mr-1.5" [svgIcon]="'heroicons_outline:squares-2x2'"></mat-icon>
                        {{ 'nav.document_templates' | transloco }}
                    </a>
                    <button
                        type="button"
                        (click)="goToNewScan()"
                        class="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900" [svgIcon]="'heroicons_outline:plus'"></mat-icon>
                        <span>{{ 'smartScan.newScan' | transloco }}</span>
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Main Content -->
    <div class="flex flex-col flex-auto p-6 sm:p-10">
        <!-- Search toolbar (advanced filters disabled for now) -->
        <div class="mb-6">
            <mat-form-field appearance="outline" class="w-full max-w-md" subscriptSizing="dynamic">
                <mat-icon matPrefix class="mr-2">search</mat-icon>
                <input
                    matInput
                    [(ngModel)]="quickSearch"
                    [placeholder]="'smartScan.searchHistoryPlaceholder' | transloco"
                />
                @if (quickSearch) {
                    <button matSuffix mat-icon-button (click)="quickSearch = ''">
                        <mat-icon>close</mat-icon>
                    </button>
                }
            </mat-form-field>
        </div>

        <div class="relative flex flex-col flex-auto min-h-[320px]">
            @if (loading()) {
                <div
                    class="absolute inset-0 z-10 flex items-center justify-center rounded-2xl bg-white/70 dark:bg-gray-950/70 backdrop-blur-[1px]"
                >
                    <mat-spinner diameter="40"></mat-spinner>
                </div>
            }

            @if (!loading() && filteredScans.length === 0 && scans().length === 0) {
            <div class="flex flex-col items-center justify-center py-20 text-center">
                <mat-icon
                    class="icon-size-16 mb-4 text-hint"
                    [svgIcon]="'heroicons_outline:document-magnifying-glass'"
                ></mat-icon>
                <h3 class="text-xl font-semibold text-secondary">{{ 'smartScan.noScans' | transloco }}</h3>
                <p class="mt-2 text-secondary max-w-md">{{ 'smartScan.noScansDesc' | transloco }}</p>
                <button mat-flat-button color="primary" (click)="goToNewScan()" class="mt-6 rounded-xl">
                    {{ 'smartScan.newScan' | transloco }}
                </button>
            </div>
        } @else if (!loading() && filteredScans.length === 0 && quickSearch) {
            <div class="flex flex-col items-center justify-center py-20 text-center">
                <mat-icon class="icon-size-16 mb-4 text-hint" [svgIcon]="'heroicons_outline:magnifying-glass'"></mat-icon>
                <h3 class="text-xl font-semibold text-secondary">{{ 'smartScan.noResults' | transloco }}</h3>
            </div>
        } @else {
            @if (viewMode() === 'cards') {
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    @for (scan of filteredScans; track scan._id) {
                        <div
                            class="overflow-hidden rounded-xl border border-zinc-200/85 bg-white shadow-sm transition-all hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700 cursor-pointer"
                            (click)="goToDetail(scan._id)"
                        >
                            <div class="aspect-[4/3] bg-slate-100 dark:bg-slate-900 relative overflow-hidden">
                                @if (scan.url && !hasImageFailed(scan._id)) {
                                    <img
                                        [src]="scan.url"
                                        [alt]="scan.documentType"
                                        class="w-full h-full object-cover"
                                        loading="lazy"
                                        (error)="onImageError(scan._id)"
                                    />
                                } @else {
                                    <div class="flex flex-col items-center justify-center h-full p-4 text-center">
                                        @if (isPurged(scan)) {
                                            <div class="flex h-12 w-12 items-center justify-center rounded-full bg-stone-200/80 text-stone-600 dark:bg-stone-800 dark:text-stone-300 mb-2">
                                                <mat-icon class="icon-size-6" [svgIcon]="'heroicons_outline:shield-check'"></mat-icon>
                                            </div>
                                            <span class="text-xs font-semibold text-stone-600 dark:text-stone-300">{{ 'smartScan.retentionPurged' | transloco }}</span>
                                            <span class="text-[11px] text-stone-400 mt-0.5">{{ 'smartScan.retentionPurgedNotice' | transloco }}</span>
                                        } @else if (isNoStorage(scan)) {
                                            <div class="flex h-12 w-12 items-center justify-center rounded-full bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300 mb-2">
                                                <mat-icon class="icon-size-6" [svgIcon]="'heroicons_outline:shield-exclamation'"></mat-icon>
                                            </div>
                                            <span class="text-xs font-semibold text-sky-800 dark:text-sky-300">{{ 'smartScan.retentionNoStorage' | transloco }}</span>
                                            <span class="text-[11px] text-stone-400 mt-0.5">{{ 'smartScan.retentionNoStorageNotice' | transloco }}</span>
                                        } @else if (hasImageFailed(scan._id)) {
                                            <div class="flex h-12 w-12 items-center justify-center rounded-full bg-slate-200/80 text-slate-600 dark:bg-slate-800 dark:text-slate-300 mb-2">
                                                <mat-icon class="icon-size-6">broken_image</mat-icon>
                                            </div>
                                            <span class="text-xs font-semibold text-slate-700 dark:text-slate-200">{{ 'smartScan.imageLoadErrorTitle' | transloco }}</span>
                                            <span class="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">{{ 'smartScan.imageUnavailableDesc' | transloco }}</span>
                                        } @else {
                                            <mat-icon
                                                class="icon-size-16 text-hint"
                                                [svgIcon]="'heroicons_outline:document'"
                                            ></mat-icon>
                                            <span class="text-[11px] text-stone-500 dark:text-stone-400 mt-2">{{ 'smartScan.imageUnavailableDesc' | transloco }}</span>
                                        }
                                    </div>
                                }
                                <div class="absolute top-2.5 right-2.5 flex flex-col items-end gap-1">
                                    <span
                                        class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium shadow-sm backdrop-blur-sm"
                                        [ngClass]="getStatusColor(scan.status)"
                                    >
                                        <span class="h-1.5 w-1.5 rounded-full" [ngClass]="getStatusDotClass(scan.status)"></span>
                                        {{ getStatusLabel(scan.status) | transloco }}
                                    </span>
                                    @if (getScanLiveness(scan); as liv) {
                                        <span
                                            class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tabular-nums shadow-sm backdrop-blur-sm"
                                            [ngClass]="
                                                liv.isLive
                                                    ? 'border-zinc-200/90 bg-white/95 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-100'
                                                    : 'border-rose-200/90 bg-rose-50/95 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/90 dark:text-rose-200'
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
                                    @if (getRetentionBadge(scan); as ret) {
                                        <span
                                            class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide uppercase shadow-sm"
                                            [ngClass]="ret.class"
                                            [matTooltip]="ret.tooltip | transloco"
                                        >
                                            <mat-icon class="icon-size-3" [svgIcon]="ret.icon"></mat-icon>
                                            {{ ret.label | transloco }}
                                        </span>
                                    }
                                </div>
                            </div>
                            <div class="p-4">
                                <div class="flex items-center justify-between mb-1">
                                    <span class="font-mono text-sm font-medium text-primary-500">{{ scan.documentType }}</span>
                                    <span class="text-xs text-secondary">{{ getMethodLabel(scan.validationMethod) | transloco }}</span>
                                </div>
                                @if (getScanName(scan); as name) {
                                    <p class="text-sm font-medium text-gray-900 dark:text-white truncate">{{ name }}</p>
                                }
                                @if (scan.documentNumber) {
                                    <p class="text-sm text-secondary truncate" [title]="scan.documentNumber">
                                        {{ scan.documentNumber }}
                                    </p>
                                }
                                <p class="text-xs text-secondary mt-2">{{ formatDate(scan.createdAt) }}</p>
                            </div>
                        </div>
                    }
                </div>
                <div class="mt-6 flex flex-wrap items-center justify-end gap-3">
                    <label class="flex items-center gap-2 text-sm text-stone-500 dark:text-stone-400">
                        <select
                            class="rounded-lg border border-stone-200 bg-white px-2 py-1 text-sm text-stone-800 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200"
                            [value]="pageSize()"
                            (change)="onPageSizeChange(+$any($event.target).value)"
                        >
                            @for (size of pageSizeOptions; track size) {
                                <option [value]="size">{{ size }}</option>
                            }
                        </select>
                    </label>
                    <mat-paginator
                        class="border rounded-2xl"
                        [length]="total()"
                        [pageSize]="pageSize()"
                        [pageIndex]="pageIndex()"
                        [hidePageSize]="true"
                        [showFirstLastButtons]="true"
                        (page)="onPaginatorEvent($event)"
                        aria-label="Select page of scans"
                    ></mat-paginator>
                </div>
            } @else {
                <div class="flex flex-col bg-card shadow overflow-hidden rounded-2xl w-full">
                    <div class="overflow-x-auto">
                        <table mat-table [dataSource]="dataSource" class="w-full bg-transparent">
                            <ng-container matColumnDef="image">
                                <th mat-header-cell *matHeaderCellDef class="pl-6 w-20"></th>
                                <td mat-cell *matCellDef="let scan" class="pl-6 py-3">
                                    @if (scan.url && !hasImageFailed(scan._id)) {
                                        <img
                                            [src]="scan.url"
                                            [alt]="scan.documentType"
                                            class="w-14 h-10 object-cover rounded"
                                            loading="lazy"
                                            (error)="onImageError(scan._id)"
                                        />
                                    } @else if (isPurged(scan)) {
                                        <div
                                            class="w-14 h-10 bg-stone-200/90 dark:bg-stone-800 rounded flex flex-col items-center justify-center text-stone-600 dark:text-stone-300"
                                            [matTooltip]="'smartScan.retentionPurgedTooltip' | transloco"
                                        >
                                            <mat-icon class="icon-size-4" [svgIcon]="'heroicons_outline:shield-check'"></mat-icon>
                                            <span class="text-[9px] font-semibold leading-none mt-0.5">PURGED</span>
                                        </div>
                                    } @else if (isNoStorage(scan)) {
                                        <div
                                            class="w-14 h-10 bg-sky-100 dark:bg-sky-950/40 rounded flex flex-col items-center justify-center text-sky-700 dark:text-sky-300"
                                            [matTooltip]="'smartScan.retentionNoStorageTooltip' | transloco"
                                        >
                                            <mat-icon class="icon-size-4" [svgIcon]="'heroicons_outline:shield-exclamation'"></mat-icon>
                                            <span class="text-[9px] font-semibold leading-none mt-0.5">NO-STORE</span>
                                        </div>
                                    } @else if (hasImageFailed(scan._id)) {
                                        <div
                                            class="w-14 h-10 bg-slate-100 dark:bg-slate-800 rounded flex items-center justify-center text-slate-500 dark:text-slate-400"
                                            [matTooltip]="'smartScan.imageUnavailableDesc' | transloco"
                                        >
                                            <mat-icon class="icon-size-5">broken_image</mat-icon>
                                        </div>
                                    } @else {
                                        <div
                                            class="w-14 h-10 bg-slate-100 dark:bg-slate-800 rounded flex items-center justify-center"
                                            [matTooltip]="'smartScan.imageUnavailableDesc' | transloco"
                                        >
                                            <mat-icon class="icon-size-5 text-hint" [svgIcon]="'heroicons_outline:document'"></mat-icon>
                                        </div>
                                    }
                                </td>
                            </ng-container>
                            <ng-container matColumnDef="documentType">
                                <th mat-header-cell *matHeaderCellDef>{{ 'smartScan.documentType' | transloco }}</th>
                                <td mat-cell *matCellDef="let scan" class="font-mono text-sm">{{ scan.documentType }}</td>
                            </ng-container>
                            <ng-container matColumnDef="documentNumber">
                                <th mat-header-cell *matHeaderCellDef>{{ 'smartScan.documentNumber' | transloco }}</th>
                                <td mat-cell *matCellDef="let scan" class="text-secondary">{{ scan.documentNumber || '-' }}</td>
                            </ng-container>
                            <ng-container matColumnDef="name">
                                <th mat-header-cell *matHeaderCellDef>{{ 'smartScan.name' | transloco }}</th>
                                <td mat-cell *matCellDef="let scan" class="text-secondary">{{ getScanName(scan) || '-' }}</td>
                            </ng-container>
                            <ng-container matColumnDef="status">
                                <th mat-header-cell *matHeaderCellDef>{{ 'smartScan.status' | transloco }}</th>
                                <td mat-cell *matCellDef="let scan">
                                    <div class="flex flex-wrap items-center gap-1.5">
                                        <span
                                            class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium"
                                            [ngClass]="getStatusColor(scan.status)"
                                        >
                                            <span class="h-1.5 w-1.5 rounded-full" [ngClass]="getStatusDotClass(scan.status)"></span>
                                            {{ getStatusLabel(scan.status) | transloco }}
                                        </span>
                                        @if (getScanLiveness(scan); as liv) {
                                            <span
                                                class="inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium tabular-nums"
                                                [ngClass]="
                                                    liv.isLive
                                                        ? 'border-zinc-200/90 bg-zinc-50 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200'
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
                                        @if (getRetentionBadge(scan); as ret) {
                                            <span
                                                class="inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-semibold rounded uppercase"
                                                [ngClass]="ret.class"
                                                [matTooltip]="ret.tooltip | transloco"
                                            >
                                                {{ ret.label | transloco }}
                                            </span>
                                        }
                                    </div>
                                </td>
                            </ng-container>
                            <ng-container matColumnDef="method">
                                <th mat-header-cell *matHeaderCellDef>{{ 'smartScan.method' | transloco }}</th>
                                <td mat-cell *matCellDef="let scan" class="text-secondary text-sm">
                                    {{ getMethodLabel(scan.validationMethod) | transloco }}
                                </td>
                            </ng-container>
                            <ng-container matColumnDef="country">
                                <th mat-header-cell *matHeaderCellDef>{{ 'smartScan.country' | transloco }}</th>
                                <td mat-cell *matCellDef="let scan" class="text-secondary">{{ scan.country || '-' }}</td>
                            </ng-container>
                            <ng-container matColumnDef="date">
                                <th mat-header-cell *matHeaderCellDef>{{ 'smartScan.date' | transloco }}</th>
                                <td mat-cell *matCellDef="let scan" class="text-secondary whitespace-nowrap">
                                    {{ formatDate(scan.createdAt) }}
                                </td>
                            </ng-container>
                            <tr
                                mat-header-row
                                *matHeaderRowDef="displayedColumns"
                                class="h-12 text-xs font-semibold uppercase text-secondary bg-gray-50 dark:bg-black dark:bg-opacity-5"
                            ></tr>
                            <tr
                                mat-row
                                *matRowDef="let row; columns: displayedColumns"
                                class="hover:bg-gray-50 dark:hover:bg-black dark:hover:bg-opacity-5 transition-colors cursor-pointer"
                                (click)="goToDetail(row._id)"
                            ></tr>
                        </table>
                    </div>
                    <div class="flex flex-wrap items-center justify-end gap-3 border-t px-3 py-2">
                        <label class="flex items-center gap-2 text-sm text-stone-500 dark:text-stone-400">
                            <select
                                class="rounded-lg border border-stone-200 bg-white px-2 py-1 text-sm text-stone-800 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200"
                                [value]="pageSize()"
                                (change)="onPageSizeChange(+$any($event.target).value)"
                            >
                                @for (size of pageSizeOptions; track size) {
                                    <option [value]="size">{{ size }}</option>
                                }
                            </select>
                        </label>
                        <mat-paginator
                            class="!bg-transparent"
                            [length]="total()"
                            [pageSize]="pageSize()"
                            [pageIndex]="pageIndex()"
                            [hidePageSize]="true"
                            [showFirstLastButtons]="true"
                            (page)="onPaginatorEvent($event)"
                            aria-label="Select page of scans"
                        ></mat-paginator>
                    </div>
                </div>
            }
        }
        </div>
    </div>
</div>
` }]
  }], () => [], { paginator: [{
    type: ViewChild,
    args: [MatPaginator]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ScanListComponent, { className: "ScanListComponent", filePath: "src/app/modules/smart-enroll/smart-scan/scan-list/scan-list.component.ts", lineNumber: 83 });
})();
export {
  ScanListComponent
};
//# sourceMappingURL=chunk-554UEYW7.js.map
