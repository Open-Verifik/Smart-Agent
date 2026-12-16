import {
  SmartBusinessService
} from "./chunk-IOVNMJMT.js";
import {
  MatChipsModule
} from "./chunk-RGGRRP5M.js";
import {
  MatTabsModule
} from "./chunk-3RVC3YR6.js";
import {
  Clipboard,
  ClipboardModule
} from "./chunk-MBSBNVYK.js";
import {
  HasStaffPermissionDirective
} from "./chunk-UZJNZTZO.js";
import "./chunk-V5O5XDRI.js";
import "./chunk-4XNUWOE4.js";
import "./chunk-WF4LQYBZ.js";
import "./chunk-LIVZONM4.js";
import "./chunk-KIDCOZ6S.js";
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
import "./chunk-Y3TYLV2M.js";
import "./chunk-3TKOBACE.js";
import {
  isSafePdfDataUrl
} from "./chunk-M3252ONK.js";
import {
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
import "./chunk-2WYJ6R7E.js";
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
  DatePipe,
  DecimalPipe,
  DomSanitizer,
  Location,
  NgClass,
  ViewChild,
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
  ɵɵdirectiveInject,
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
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction3,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeResourceUrl,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate7,
  ɵɵviewQuery
} from "./chunk-ZLFIHVQ6.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-business/projects/company-record-detail/company-record-detail.component.ts
var _c0 = ["docPreviewDialog"];
var _c1 = (a0) => ["/smart-business/projects", a0, "records"];
var _c2 = (a0, a1, a2) => ({ "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300": a0, "bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300": a1, "bg-red-100 text-red-800 dark:bg-red-950/70 dark:text-red-300": a2 });
var _c3 = () => [];
var _c4 = (a0) => ({ count: a0 });
var _forTrack0 = ($index, $item) => $item.label;
var _forTrack1 = ($index, $item) => $item._id;
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 17);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_13_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.closeMemberDrawer($event));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "mat-icon", 7);
    \u0275\u0275text(3, "chevron_right");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 9);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 18);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_5_0;
    const activeRep_r4 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ((tmp_5_0 = ctx_r2.dossier()) == null ? null : tmp_5_0.company == null ? null : tmp_5_0.company.legalName) || ctx_r2.recordId, " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", activeRep_r4.firstName, " ", activeRep_r4.lastName, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" app-registration/", activeRep_r4.kycAppRegistrationId || activeRep_r4._id, " ");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ((tmp_4_0 = ctx_r2.dossier()) == null ? null : tmp_4_0.company == null ? null : tmp_4_0.company.legalName) || ctx_r2.recordId, " ");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 21);
  }
  if (rf & 2) {
    const member_r6 = \u0275\u0275nextContext();
    \u0275\u0275property("src", member_r6.selfieUrl || member_r6.documentFaceUrl, \u0275\u0275sanitizeUrl)("alt", member_r6.firstName + " " + member_r6.lastName);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const member_r6 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (member_r6.firstName || "?").slice(0, 1), " ");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const member_r6 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" UBO ", member_r6.ownershipPercentage ? "(" + member_r6.ownershipPercentage + "%)" : "", " ");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r7("smartBusiness.common.completed"), " ");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r7("smartBusiness.common.manualReview"), " ");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r7("smartBusiness.common.failed"), " ");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r7("smartBusiness.common.inProgress"), " ");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const member_r6 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u2022 ", member_r6.email, "");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const member_r6 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u2022 ", member_r6.phone, "");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 19)(2, "button", 20);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Template_button_click_2_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.closeMemberDrawer($event));
    });
    \u0275\u0275elementStart(3, "mat-icon");
    \u0275\u0275text(4, "arrow_back");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(5, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Conditional_5_Template, 1, 2, "img", 21)(6, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Conditional_6_Template, 2, 1, "div", 22);
    \u0275\u0275elementStart(7, "div")(8, "div", 23)(9, "h1", 24);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 25);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Conditional_13_Template, 2, 1, "span", 26)(14, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Conditional_14_Template, 2, 1, "span", 27)(15, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Conditional_15_Template, 2, 1, "span", 28)(16, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Conditional_16_Template, 2, 1, "span", 29)(17, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Conditional_17_Template, 2, 1, "span", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "p", 31)(19, "span", 32);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275template(21, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Conditional_21_Template, 2, 1, "span")(22, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Conditional_22_Template, 2, 1, "span");
    \u0275\u0275elementStart(23, "span");
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(25, "div", 23)(26, "button", 33);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Template_button_click_26_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.closeMemberDrawer($event));
    });
    \u0275\u0275elementStart(27, "mat-icon", 34);
    \u0275\u0275text(28, "arrow_back");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span");
    \u0275\u0275text(30, "Back to Company Dossier");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "button", 35);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Template_button_click_31_listener() {
      const member_r6 = \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.resendInvite(member_r6));
    });
    \u0275\u0275elementStart(32, "mat-icon", 34);
    \u0275\u0275text(33, "send");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "span");
    \u0275\u0275text(35, "Resend KYC Link");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "button", 36);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Template_button_click_36_listener() {
      const member_r6 = \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.copyInviteUrl(member_r6));
    });
    \u0275\u0275elementStart(37, "mat-icon", 34);
    \u0275\u0275text(38, "content_copy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "span");
    \u0275\u0275text(40, "Copy Direct KYC Link");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_13_0;
    const member_r6 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(member_r6.selfieUrl || member_r6.documentFaceUrl ? 5 : 6);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2(" ", member_r6.firstName, " ", member_r6.lastName, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.formatMemberRole(member_r6.role), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(member_r6.isUBO ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(member_r6.kycStatus === "COMPLETED" ? 14 : member_r6.kycStatus === "NEEDS_MANUAL_VERIFICATION" ? 15 : member_r6.kycStatus === "FAILED" ? 16 : 17);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("", member_r6.documentType, " ", member_r6.documentNumber, "");
    \u0275\u0275advance();
    \u0275\u0275conditional(member_r6.email ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(member_r6.phone ? 22 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" \u2022 Company: ", (tmp_13_0 = ctx_r2.dossier()) == null ? null : tmp_13_0.company == null ? null : tmp_13_0.company.legalName, "");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_16_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r7("smartBusiness.common.verified"), " ");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_16_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r7("smartBusiness.common.manualReview"), " ");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_16_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r7("smartBusiness.common.rejected"), " ");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_16_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r7("smartBusiness.common.inProgress"), " ");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_16_div_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 39)(1, "button", 43);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_16_div_16_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.requestResubmission());
    });
    \u0275\u0275elementStart(2, "mat-icon", 44);
    \u0275\u0275text(3, "history_edu");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 45);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 46);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_16_div_16_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.rejectDossier());
    });
    \u0275\u0275elementStart(7, "mat-icon", 44);
    \u0275\u0275text(8, "block");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 45);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 47);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_16_div_16_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.approveDossier());
    });
    \u0275\u0275elementStart(12, "mat-icon", 44);
    \u0275\u0275text(13, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 45);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.requestResubmission"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.reject"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.approveDossier"));
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "div", 37)(2, "button", 38);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_16_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.returnToRecords());
    });
    \u0275\u0275elementStart(3, "mat-icon");
    \u0275\u0275text(4, "arrow_back");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div")(6, "div", 39)(7, "h1", 40);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_16_Conditional_9_Template, 2, 1, "span", 27)(10, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_16_Conditional_10_Template, 2, 1, "span", 28)(11, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_16_Conditional_11_Template, 2, 1, "span", 29)(12, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_16_Conditional_12_Template, 2, 1, "span", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 41);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(16, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_16_div_16_Template, 16, 3, "div", 42);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    let tmp_6_0;
    const t_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", (tmp_4_0 = ctx_r2.dossier()) == null ? null : tmp_4_0.company == null ? null : tmp_4_0.company.legalName, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_5_0 = ctx_r2.dossier()) == null ? null : tmp_5_0.status) === "COMPLETED" ? 9 : ((tmp_5_0 = ctx_r2.dossier()) == null ? null : tmp_5_0.status) === "NEEDS_MANUAL_REVIEW" ? 10 : ((tmp_5_0 = ctx_r2.dossier()) == null ? null : tmp_5_0.status) === "REJECTED" ? 11 : 12);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate7(" ", t_r7("smartBusiness.dossier.taxIdLabel"), ": ", (tmp_6_0 = ctx_r2.dossier()) == null ? null : tmp_6_0.company == null ? null : tmp_6_0.company.taxId, "", ((tmp_6_0 = ctx_r2.dossier()) == null ? null : tmp_6_0.company == null ? null : tmp_6_0.company.checkDigit) ? "-" + ((tmp_6_0 = ctx_r2.dossier()) == null ? null : tmp_6_0.company == null ? null : tmp_6_0.company.checkDigit) : "", " \u2022 ", t_r7("smartBusiness.dossier.typeLabel"), ": ", (tmp_6_0 = ctx_r2.dossier()) == null ? null : tmp_6_0.company == null ? null : tmp_6_0.company.entityType, " \u2022 ", t_r7("smartBusiness.dossier.registeredAt"), ": ", \u0275\u0275pipeBind2(15, 10, ((tmp_6_0 = ctx_r2.dossier()) == null ? null : tmp_6_0.updatedAt) || ((tmp_6_0 = ctx_r2.dossier()) == null ? null : tmp_6_0.createdAt), "medium"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("hasStaffPermission", "smartBusinessRecords.approve");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275element(1, "mat-spinner", 48);
    \u0275\u0275elementEnd();
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "p", 84);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 60);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "number");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const member_r10 = \u0275\u0275nextContext();
    const memberBioFailed_r11 = member_r10.kycStatus === "FAILED" || member_r10.kycStatus === "REJECTED";
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", memberBioFailed_r11 ? "text-red-600 dark:text-red-400" : "text-emerald-600 dark:text-emerald-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Liveness ", \u0275\u0275pipeBind2(3, 3, member_r10.livenessScore > 1 ? member_r10.livenessScore : member_r10.livenessScore * 100, "1.0-1"), "% ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Face Match: ", member_r10.faceCompareScore ? \u0275\u0275pipeBind2(6, 6, member_r10.faceCompareScore > 1 ? member_r10.faceCompareScore : member_r10.faceCompareScore * 100, "1.0-1") + "%" : memberBioFailed_r11 ? "Failed" : "Verified", " ");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 85);
    \u0275\u0275text(1, " Pending Liveness Selfie ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 86);
    \u0275\u0275text(3, " Awaiting 3D biometric selfie step ");
    \u0275\u0275elementEnd();
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 87)(1, "span", 70);
    \u0275\u0275text(2, "Front of ID Document");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 39)(4, "button", 88);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_53_Template_button_click_4_listener() {
      const frontSrc_r13 = \u0275\u0275restoreView(_r12);
      const member_r10 = \u0275\u0275nextContext();
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openImagePreview(frontSrc_r13, "Front of Identity Document", member_r10.firstName + " " + member_r10.lastName));
    });
    \u0275\u0275elementStart(5, "mat-icon", 89);
    \u0275\u0275text(6, "zoom_in");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8, "Zoom");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "a", 90)(10, "mat-icon", 89);
    \u0275\u0275text(11, "open_in_new");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(12, "img", 91);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_53_Template_img_click_12_listener() {
      const frontSrc_r13 = \u0275\u0275restoreView(_r12);
      const member_r10 = \u0275\u0275nextContext();
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openImagePreview(frontSrc_r13, "Front of Identity Document", member_r10.firstName + " " + member_r10.lastName));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const frontSrc_r13 = ctx;
    \u0275\u0275advance(9);
    \u0275\u0275property("href", frontSrc_r13, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275property("src", frontSrc_r13, \u0275\u0275sanitizeUrl);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 87)(1, "span", 70);
    \u0275\u0275text(2, "Front of ID Document");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "div", 92)(4, "mat-icon", 93);
    \u0275\u0275text(5, "badge");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 94);
    \u0275\u0275text(7, "Front photo not uploaded yet");
    \u0275\u0275elementEnd()();
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 87)(1, "span", 70);
    \u0275\u0275text(2, "Back of ID Document");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 39)(4, "button", 88);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_56_Template_button_click_4_listener() {
      const backSrc_r15 = \u0275\u0275restoreView(_r14);
      const member_r10 = \u0275\u0275nextContext();
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openImagePreview(backSrc_r15, "Back of Identity Document", member_r10.firstName + " " + member_r10.lastName));
    });
    \u0275\u0275elementStart(5, "mat-icon", 89);
    \u0275\u0275text(6, "zoom_in");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8, "Zoom");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "a", 95)(10, "mat-icon", 89);
    \u0275\u0275text(11, "open_in_new");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(12, "img", 96);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_56_Template_img_click_12_listener() {
      const backSrc_r15 = \u0275\u0275restoreView(_r14);
      const member_r10 = \u0275\u0275nextContext();
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openImagePreview(backSrc_r15, "Back of Identity Document", member_r10.firstName + " " + member_r10.lastName));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const backSrc_r15 = ctx;
    \u0275\u0275advance(9);
    \u0275\u0275property("href", backSrc_r15, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275property("src", backSrc_r15, \u0275\u0275sanitizeUrl);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 87)(1, "span", 70);
    \u0275\u0275text(2, "Back of ID Document");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "div", 92)(4, "mat-icon", 93);
    \u0275\u0275text(5, "credit_card");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 94);
    \u0275\u0275text(7, "Back photo not uploaded yet");
    \u0275\u0275elementEnd()();
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 71);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const member_r10 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", member_r10.kycStatus === "FAILED" || member_r10.kycStatus === "REJECTED" ? "bg-red-100 text-red-800 dark:bg-red-950/70 dark:text-red-300" : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Similarity: ", \u0275\u0275pipeBind2(2, 2, member_r10.faceCompareScore > 1 ? member_r10.faceCompareScore : member_r10.faceCompareScore * 100, "1.0-1"), "% ");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_65_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 97);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_65_Template_img_click_0_listener() {
      \u0275\u0275restoreView(_r16);
      const member_r10 = \u0275\u0275nextContext();
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openImagePreview(member_r10.documentFaceUrl, "ID Document Portrait Crop", member_r10.firstName + " " + member_r10.lastName));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "span", 98);
    \u0275\u0275text(2, "Cropped ID Portrait");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const member_r10 = \u0275\u0275nextContext();
    \u0275\u0275property("src", member_r10.documentFaceUrl, \u0275\u0275sanitizeUrl);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_66_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 73)(1, "mat-icon", 99);
    \u0275\u0275text(2, "account_box");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 100);
    \u0275\u0275text(4, "No ID Crop Available");
    \u0275\u0275elementEnd()();
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_68_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 101);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_68_Template_img_click_0_listener() {
      \u0275\u0275restoreView(_r17);
      const member_r10 = \u0275\u0275nextContext();
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openImagePreview(member_r10.selfieUrl, "Biometric Liveness Selfie", member_r10.firstName + " " + member_r10.lastName));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "span", 102);
    \u0275\u0275text(2, "Live Biometric Selfie");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const member_r10 = \u0275\u0275nextContext();
    \u0275\u0275property("src", member_r10.selfieUrl, \u0275\u0275sanitizeUrl);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 73)(1, "mat-icon", 99);
    \u0275\u0275text(2, "camera_front");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 100);
    \u0275\u0275text(4, "Selfie Pending Capture");
    \u0275\u0275elementEnd()();
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_84_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 78);
    \u0275\u0275text(1, "MATCH");
    \u0275\u0275elementEnd();
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_85_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 79);
    \u0275\u0275text(1, "EXTRACTED");
    \u0275\u0275elementEnd();
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_101_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 105)(1, "span", 106);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 107);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r18 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r18.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r18.value);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_101_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 103);
    \u0275\u0275repeaterCreate(1, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_101_Conditional_0_For_2_Template, 5, 2, "div", 105, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const entries_r19 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(entries_r19);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_101_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 104);
    \u0275\u0275text(1, " No OCR fields extracted yet for this representative. Use the actions above to resend or copy their direct KYC verification link. ");
    \u0275\u0275elementEnd();
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_101_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_101_Conditional_0_Template, 3, 0, "div", 103)(1, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_101_Conditional_1_Template, 2, 0, "div", 104);
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.length ? 0 : 1);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 49)(1, "div", 51)(2, "div", 52)(3, "div", 53)(4, "span", 54);
    \u0275\u0275text(5, "KYC Session Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "mat-icon", 55);
    \u0275\u0275text(7, "verified_user");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "p", 56);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 57);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 52)(13, "div", 53)(14, "span", 54);
    \u0275\u0275text(15, "ID Document Scan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "mat-icon", 58);
    \u0275\u0275text(17, "badge");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "p", 59);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "p", 60);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 52)(23, "div", 53)(24, "span", 54);
    \u0275\u0275text(25, "AI Document Classification");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "mat-icon", 58);
    \u0275\u0275text(27, "document_scanner");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "p", 56);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "p", 60);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 52)(33, "div", 53)(34, "span", 54);
    \u0275\u0275text(35, "Biometric Liveness & Match");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "mat-icon", 58);
    \u0275\u0275text(37, "face");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(38, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_38_Template, 7, 9)(39, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_39_Template, 4, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "div", 61)(41, "div", 62)(42, "header", 63)(43, "div", 39)(44, "mat-icon", 64);
    \u0275\u0275text(45, "photo_library");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "div")(47, "h2", 65);
    \u0275\u0275text(48, " Captured Identity Document & Biometric Photos ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "p", 41);
    \u0275\u0275text(50, " Click any image to inspect in full resolution. ");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(51, "div", 66)(52, "div", 67);
    \u0275\u0275template(53, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_53_Template, 13, 2)(54, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_54_Template, 8, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "div", 67);
    \u0275\u0275template(56, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_56_Template, 13, 2)(57, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_57_Template, 8, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(58, "div", 68)(59, "div", 69)(60, "span", 70);
    \u0275\u0275text(61, " Biometric Portrait Comparison (ID Document Crop vs Live Selfie) ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(62, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_62_Template, 3, 5, "span", 71);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "div", 66)(64, "div", 72);
    \u0275\u0275template(65, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_65_Template, 3, 1)(66, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_66_Template, 5, 0, "div", 73);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(67, "div", 72);
    \u0275\u0275template(68, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_68_Template, 3, 1)(69, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_69_Template, 5, 0, "div", 73);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(70, "div", 74)(71, "header", 63)(72, "div", 39)(73, "mat-icon", 64);
    \u0275\u0275text(74, "document_scanner");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(75, "div")(76, "h2", 65);
    \u0275\u0275text(77, " Extracted Identity Document Data (OCR) ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "p", 41);
    \u0275\u0275text(79, " Automated computer vision extraction from the scanned ID document. ");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(80, "div", 75)(81, "div", 76)(82, "span", 77);
    \u0275\u0275text(83, "Declared vs OCR Cross-Check");
    \u0275\u0275elementEnd();
    \u0275\u0275template(84, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_84_Template, 2, 0, "span", 78)(85, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_85_Template, 2, 0, "span", 79);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "div", 80)(87, "div")(88, "span", 81);
    \u0275\u0275text(89, "Declared Representative");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(90, "p", 9);
    \u0275\u0275text(91);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(92, "p", 82);
    \u0275\u0275text(93);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(94, "div")(95, "span", 81);
    \u0275\u0275text(96, "Scanned ID Document (OCR)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(97, "p", 9);
    \u0275\u0275text(98);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(99, "p", 83);
    \u0275\u0275text(100);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(101, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Conditional_101_Template, 2, 1);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_12_0;
    let tmp_14_0;
    let tmp_15_0;
    let tmp_24_0;
    const member_r10 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate2(" ", member_r10.kycStatus, " \u2022 ", ctx_r2.formatKycStep(member_r10.currentStep || member_r10.kycCurrentStep), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ID: ", member_r10.kycAppRegistrationId || member_r10._id, " ");
    \u0275\u0275advance(7);
    \u0275\u0275property("ngClass", member_r10.documentFrontUrl || member_r10.documentUrl || member_r10.documentValidation ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", member_r10.documentFrontUrl || member_r10.documentUrl || member_r10.documentValidation ? (member_r10.documentValidation == null ? null : member_r10.documentValidation.status) || "CAPTURED" : "AWAITING UPLOAD", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (member_r10.documentFrontUrl || member_r10.documentUrl) && member_r10.documentBackUrl ? "Front & Back sides captured" : member_r10.documentFrontUrl || member_r10.documentUrl ? "Front side captured" : "Pending document capture", " ");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", (member_r10.documentValidation == null ? null : member_r10.documentValidation.OCRExtraction == null ? null : member_r10.documentValidation.OCRExtraction.documentClassification == null ? null : member_r10.documentValidation.OCRExtraction.documentClassification.documentType) || (member_r10.documentValidation == null ? null : member_r10.documentValidation.documentType) || member_r10.documentType || "\u2014", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (member_r10.documentValidation == null ? null : member_r10.documentValidation.country) || ((tmp_12_0 = ctx_r2.dossier()) == null ? null : tmp_12_0.company == null ? null : tmp_12_0.company.country) || "CO", " \u2022 Official Government ID ");
    \u0275\u0275advance(7);
    \u0275\u0275conditional(member_r10.livenessScore ? 38 : 39);
    \u0275\u0275advance(15);
    \u0275\u0275conditional((tmp_14_0 = member_r10.documentFrontUrl || member_r10.documentUrl || (member_r10.documentValidation == null ? null : member_r10.documentValidation.url)) ? 53 : 54, tmp_14_0);
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_15_0 = member_r10.documentBackUrl || (member_r10.documentValidation == null ? null : member_r10.documentValidation.backUrl)) ? 56 : 57, tmp_15_0);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(member_r10.faceCompareScore ? 62 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(member_r10.documentFaceUrl ? 65 : 66);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(member_r10.selfieUrl ? 68 : 69);
    \u0275\u0275advance(16);
    \u0275\u0275conditional((member_r10.documentValidation == null ? null : member_r10.documentValidation.namesMatch) === true ? 84 : (member_r10.documentValidation == null ? null : member_r10.documentValidation.OCRExtraction) ? 85 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate2("", member_r10.firstName, " ", member_r10.lastName, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", member_r10.documentType, " ", member_r10.documentNumber, "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", (member_r10.documentValidation == null ? null : member_r10.documentValidation.OCRExtraction == null ? null : member_r10.documentValidation.OCRExtraction.fullName) || (((member_r10.documentValidation == null ? null : member_r10.documentValidation.OCRExtraction == null ? null : member_r10.documentValidation.OCRExtraction.firstName) || "") + " " + ((member_r10.documentValidation == null ? null : member_r10.documentValidation.OCRExtraction == null ? null : member_r10.documentValidation.OCRExtraction.lastName) || "")).trim() || "\u2014", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", (member_r10.documentValidation == null ? null : member_r10.documentValidation.documentType) || member_r10.documentType, " ", (((member_r10.documentValidation == null ? null : member_r10.documentValidation.OCRExtraction == null ? null : member_r10.documentValidation.OCRExtraction.documentNumber) || (member_r10.documentValidation == null ? null : member_r10.documentValidation.documentNumber) || "\u2014") + "").split("|")[0], " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_24_0 = ctx_r2.memberOcrEntries(member_r10)) ? 101 : -1, tmp_24_0);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_86_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 128)(1, "mat-icon", 143);
    \u0275\u0275text(2, "check");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const reason_r20 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(reason_r20);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_102_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 156)(1, "button", 157);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_102_Conditional_19_Template_button_click_1_listener($event) {
      \u0275\u0275restoreView(_r23);
      const doc_r22 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.openDocumentPreview(doc_r22, $event));
    });
    \u0275\u0275elementStart(2, "mat-icon", 89);
    \u0275\u0275text(3, "fullscreen");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Preview");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "a", 158);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_102_Conditional_19_Template_a_click_6_listener($event) {
      \u0275\u0275restoreView(_r23);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(7, "mat-icon", 89);
    \u0275\u0275text(8, "open_in_new");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const doc_r22 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(6);
    \u0275\u0275property("href", doc_r22.fileUrl, \u0275\u0275sanitizeUrl);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_102_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 144);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_102_Template_div_click_0_listener() {
      const doc_r22 = \u0275\u0275restoreView(_r21).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.selectDocument(doc_r22));
    })("keydown.enter", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_102_Template_div_keydown_enter_0_listener() {
      const doc_r22 = \u0275\u0275restoreView(_r21).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.selectDocument(doc_r22));
    })("keydown.space", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_102_Template_div_keydown_space_0_listener($event) {
      const doc_r22 = \u0275\u0275restoreView(_r21).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      ctx_r2.selectDocument(doc_r22);
      return \u0275\u0275resetView($event.preventDefault());
    });
    \u0275\u0275elementStart(1, "div", 145)(2, "div", 146)(3, "mat-icon", 147);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 148)(6, "div", 149)(7, "span", 150);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 151);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "p", 152);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 153);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div", 154)(17, "span", 155);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_102_Conditional_19_Template, 9, 1, "div", 156);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_15_0;
    let tmp_16_0;
    const doc_r22 = ctx.$implicit;
    const t_r7 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ((tmp_15_0 = ctx_r2.selectedDocument()) == null ? null : tmp_15_0._id) === doc_r22._id ? "border-emerald-600 bg-emerald-50/70 shadow-xs dark:bg-emerald-950/50" : "border-stone-200 hover:border-stone-300 hover:bg-stone-50/60 dark:border-gray-800 dark:hover:bg-gray-800/40");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ((tmp_16_0 = ctx_r2.selectedDocument()) == null ? null : tmp_16_0._id) === doc_r22._id ? "border-emerald-200 bg-white text-emerald-600 dark:border-emerald-800 dark:bg-gray-900" : "border-stone-200/80 bg-stone-50 text-stone-500 dark:border-gray-700 dark:bg-gray-800");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.isImageDocument(doc_r22) ? "image" : "picture_as_pdf");
    \u0275\u0275advance(2);
    \u0275\u0275property("title", doc_r22.filename);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.fileBaseName(doc_r22.filename));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.fileExtension(doc_r22.filename));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.formatDocCategory(doc_r22.category), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", t_r7("smartBusiness.dossier.uploadedLabel"), ": ", \u0275\u0275pipeBind2(15, 11, doc_r22.uploadedAt, "short"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", doc_r22.status, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(doc_r22.fileUrl ? 19 : -1);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_ForEmpty_103_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 133)(1, "mat-icon", 159);
    \u0275\u0275text(2, "folder_off");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 160);
    \u0275\u0275text(4, "No corporate documents uploaded yet.");
    \u0275\u0275elementEnd()();
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Conditional_105_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 164)(1, "button", 167);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Conditional_105_Conditional_10_Template_button_click_1_listener($event) {
      \u0275\u0275restoreView(_r24);
      const doc_r25 = \u0275\u0275nextContext();
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.openDocumentPreview(doc_r25, $event));
    });
    \u0275\u0275elementStart(2, "mat-icon", 34);
    \u0275\u0275text(3, "open_in_full");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Expand");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "a", 168)(7, "mat-icon", 34);
    \u0275\u0275text(8, "open_in_new");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10, "Open Tab");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "a", 169)(12, "mat-icon", 34);
    \u0275\u0275text(13, "download");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15, "Download");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const doc_r25 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("href", doc_r25.fileUrl, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(5);
    \u0275\u0275property("href", doc_r25.fileUrl, \u0275\u0275sanitizeUrl);
    \u0275\u0275attribute("download", doc_r25.filename);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Conditional_105_Conditional_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "iframe", 170);
  }
  if (rf & 2) {
    const doc_r25 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx, \u0275\u0275sanitizeResourceUrl)("title", doc_r25.filename);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Conditional_105_Conditional_11_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 171)(1, "img", 173);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Conditional_105_Conditional_11_Conditional_2_Template_img_click_1_listener($event) {
      \u0275\u0275restoreView(_r26);
      const doc_r25 = \u0275\u0275nextContext(2);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.openDocumentPreview(doc_r25, $event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const doc_r25 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("src", doc_r25.fileUrl, \u0275\u0275sanitizeUrl)("alt", doc_r25.filename);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Conditional_105_Conditional_11_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 172)(1, "mat-icon", 174);
    \u0275\u0275text(2, "insert_drive_file");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 175);
    \u0275\u0275text(4, " Preview is available in a new browser tab for this file format. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "a", 176)(6, "mat-icon", 34);
    \u0275\u0275text(7, "open_in_new");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9, "Open Document");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const doc_r25 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275property("href", doc_r25.fileUrl, \u0275\u0275sanitizeUrl);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Conditional_105_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 165);
    \u0275\u0275template(1, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Conditional_105_Conditional_11_Conditional_1_Template, 1, 2, "iframe", 170)(2, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Conditional_105_Conditional_11_Conditional_2_Template, 2, 2, "div", 171)(3, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Conditional_105_Conditional_11_Conditional_3_Template, 10, 1, "div", 172);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_8_0;
    const doc_r25 = \u0275\u0275nextContext();
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_8_0 = ctx_r2.isPdfDocument(doc_r25) && ctx_r2.safeResourceUrl(doc_r25.fileUrl)) ? 1 : ctx_r2.isImageDocument(doc_r25) ? 2 : 3, tmp_8_0);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Conditional_105_Conditional_12_Conditional_28_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 183)(1, "mat-icon", 184);
    \u0275\u0275text(2, "person");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const rep_r27 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(rep_r27);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Conditional_105_Conditional_12_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 181)(1, "span", 106);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul", 182);
    \u0275\u0275repeaterCreate(4, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Conditional_105_Conditional_12_Conditional_28_For_5_Template, 5, 1, "li", 183, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ocr_r28 = \u0275\u0275nextContext();
    const t_r7 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.identifiedLegalReps"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ocr_r28.legalRepresentatives);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Conditional_105_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 166)(1, "div", 177)(2, "span", 178);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 179);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 180)(8, "div")(9, "span", 106);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 107);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div")(14, "span", 106);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "p", 114);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div")(19, "span", 106);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "p", 107);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div")(24, "span", 106);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "p", 107);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(28, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Conditional_105_Conditional_12_Conditional_28_Template, 6, 1, "div", 181);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ocr_r28 = ctx;
    const t_r7 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.ocrExtractedTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", t_r7("smartBusiness.dossier.confidenceLabel"), ": ", \u0275\u0275pipeBind2(6, 12, (ocr_r28.confidenceScore || 0.96) * 100, "1.1-1"), "% ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.docLegalName"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ocr_r28.legalName || "\u2014");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.extractedTaxId"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ocr_r28.taxId || "\u2014");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.mercantileRegNumber"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ocr_r28.registrationNumber || "\u2014");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.issuanceDate"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ocr_r28.issuanceDate || "\u2014");
    \u0275\u0275advance();
    \u0275\u0275conditional((ocr_r28.legalRepresentatives == null ? null : ocr_r28.legalRepresentatives.length) ? 28 : -1);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Conditional_105_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 161)(1, "div", 148)(2, "div", 39)(3, "mat-icon", 162);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 163);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "p", 60);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Conditional_105_Conditional_10_Template, 16, 3, "div", 164);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Conditional_105_Conditional_11_Template, 4, 1, "div", 165)(12, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Conditional_105_Conditional_12_Template, 29, 15, "div", 166);
  }
  if (rf & 2) {
    let tmp_13_0;
    const doc_r25 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r2.isImageDocument(doc_r25) ? "image" : "description", " ");
    \u0275\u0275advance();
    \u0275\u0275property("title", doc_r25.filename);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", doc_r25.filename, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", ctx_r2.formatDocCategory(doc_r25.category), " \u2022 ", \u0275\u0275pipeBind2(9, 8, doc_r25.uploadedAt, "medium"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(doc_r25.fileUrl ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(doc_r25.fileUrl ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_13_0 = doc_r25.ocrData) ? 12 : -1, tmp_13_0);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Conditional_106_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 135);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r7 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r7("smartBusiness.dossier.selectDocPrompt"), " ");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 208);
  }
  if (rf & 2) {
    const member_r30 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("rep-shared-avatar", ctx_r2.activeTransitionMemberId() === member_r30._id);
    \u0275\u0275property("src", member_r30.selfieUrl || member_r30.documentFaceUrl, \u0275\u0275sanitizeUrl)("alt", member_r30.firstName + " " + member_r30.lastName);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 209);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const member_r30 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("rep-shared-avatar", ctx_r2.activeTransitionMemberId() === member_r30._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (member_r30.firstName || "?").slice(0, 1), " ");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 191);
    \u0275\u0275text(1, "UBO");
    \u0275\u0275elementEnd();
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 194);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" OCR: ", (ctx + "").split("|")[0], " ");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 195);
    \u0275\u0275element(1, "span", 210);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r7 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r7("smartBusiness.common.completed"), " ");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 196);
    \u0275\u0275element(1, "span", 211);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r7 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r7("smartBusiness.common.inProgress"), " ");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 197);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r7 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r7("smartBusiness.common.manualReview"), " ");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 198);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r7 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r7("smartBusiness.common.inviteSent"), " ");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 199);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r7 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r7("smartBusiness.common.failed"), " ");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 197);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r7 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r7("smartBusiness.common.pending"), " ");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 201)(1, "mat-icon", 89);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "ID Document Scanned");
    \u0275\u0275elementEnd()();
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 202)(1, "mat-icon", 89);
    \u0275\u0275text(2, "schedule");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "ID Document Pending");
    \u0275\u0275elementEnd()();
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 201)(1, "mat-icon", 89);
    \u0275\u0275text(2, "face");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const member_r30 = \u0275\u0275nextContext().$implicit;
    const t_r7 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", t_r7("smartBusiness.dossier.livenessLabel"), ": ", \u0275\u0275pipeBind2(5, 2, member_r30.livenessScore > 1 ? member_r30.livenessScore : member_r30.livenessScore * 100, "1.0-1"), "%");
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 202)(1, "mat-icon", 89);
    \u0275\u0275text(2, "photo_camera_front");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Liveness Selfie Pending");
    \u0275\u0275elementEnd()();
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 185);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Template_tr_click_0_listener($event) {
      const member_r30 = \u0275\u0275restoreView(_r29).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.selectMember(member_r30, $event));
    })("keydown.enter", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Template_tr_keydown_enter_0_listener($event) {
      const member_r30 = \u0275\u0275restoreView(_r29).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.selectMember(member_r30, $event));
    });
    \u0275\u0275elementStart(1, "td", 186)(2, "div", 37);
    \u0275\u0275template(3, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_3_Template, 1, 4, "img", 187)(4, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_4_Template, 2, 3, "div", 188);
    \u0275\u0275elementStart(5, "div")(6, "p", 189);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 106);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(10, "td", 190)(11, "div", 164)(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_14_Template, 2, 0, "span", 191);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "td", 192);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td", 193)(18, "span");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_20_Template, 2, 1, "p", 194);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "td", 186);
    \u0275\u0275template(22, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_22_Template, 3, 1, "span", 195)(23, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_23_Template, 3, 1, "span", 196)(24, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_24_Template, 2, 1, "span", 197)(25, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_25_Template, 2, 1, "span", 198)(26, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_26_Template, 2, 1, "span", 199)(27, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_27_Template, 2, 1, "span", 197);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "td", 186)(29, "div", 200);
    \u0275\u0275template(30, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_30_Template, 5, 0, "span", 201)(31, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_31_Template, 5, 0, "span", 202)(32, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_32_Template, 6, 5, "span", 201)(33, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Conditional_33_Template, 5, 0, "span", 202);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "td", 203);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Template_td_click_34_listener($event) {
      \u0275\u0275restoreView(_r29);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(35, "div", 204)(36, "button", 205);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Template_button_click_36_listener($event) {
      const member_r30 = \u0275\u0275restoreView(_r29).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.selectMember(member_r30, $event));
    });
    \u0275\u0275elementStart(37, "mat-icon", 89);
    \u0275\u0275text(38, "badge");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "span");
    \u0275\u0275text(40, "View KYC");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "button", 206);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Template_button_click_41_listener() {
      const member_r30 = \u0275\u0275restoreView(_r29).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.resendInvite(member_r30));
    });
    \u0275\u0275elementStart(42, "mat-icon", 34);
    \u0275\u0275text(43, "send");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "button", 207);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Template_button_click_44_listener() {
      const member_r30 = \u0275\u0275restoreView(_r29).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.copyInviteUrl(member_r30));
    });
    \u0275\u0275elementStart(45, "mat-icon", 34);
    \u0275\u0275text(46, "link");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_23_0;
    const member_r30 = ctx.$implicit;
    const t_r7 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(member_r30.selfieUrl || member_r30.documentFaceUrl ? 3 : 4);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("rep-shared-title", ctx_r2.activeTransitionMemberId() === member_r30._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", member_r30.firstName, " ", member_r30.lastName, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(member_r30.email);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.formatMemberRole(member_r30.role));
    \u0275\u0275advance();
    \u0275\u0275conditional(member_r30.isUBO ? 14 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", member_r30.ownershipPercentage ? member_r30.ownershipPercentage + "%" : "\u2014", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", member_r30.documentType, " ", member_r30.documentNumber, "");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_23_0 = member_r30.documentValidation == null ? null : member_r30.documentValidation.OCRExtraction == null ? null : member_r30.documentValidation.OCRExtraction.documentNumber) ? 20 : -1, tmp_23_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(member_r30.kycStatus === "COMPLETED" || member_r30.kycStatus === "APPROVED" ? 22 : member_r30.kycStatus === "IN_PROGRESS" || member_r30.documentFrontUrl || member_r30.documentUrl || member_r30.documentValidation ? 23 : member_r30.kycStatus === "NEEDS_MANUAL_VERIFICATION" ? 24 : member_r30.kycStatus === "INVITED" ? 25 : member_r30.kycStatus === "FAILED" || member_r30.kycStatus === "REJECTED" ? 26 : 27);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(member_r30.documentFrontUrl || member_r30.documentUrl || member_r30.documentValidation ? 30 : 31);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(member_r30.livenessScore ? 32 : 33);
    \u0275\u0275advance(9);
    \u0275\u0275property("title", t_r7("smartBusiness.dossier.resendInviteTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275property("title", t_r7("smartBusiness.dossier.copyInviteTitle"));
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 50)(1, "div", 61)(2, "div", 108)(3, "header", 109)(4, "div", 39)(5, "mat-icon", 64);
    \u0275\u0275text(6, "domain");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "h2", 65);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "span", 110);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 111)(12, "div", 112)(13, "span", 113);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 107);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 112)(18, "span", 113);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "p", 107);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 112)(23, "span", 113);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "p", 114);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 112)(28, "span", 113);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "p", 107);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 115)(33, "span", 113);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "p", 107);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "div", 112)(38, "span", 113);
    \u0275\u0275text(39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "p", 107);
    \u0275\u0275text(41);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "div", 112)(43, "span", 113);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "p", 107);
    \u0275\u0275text(46);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(47, "div", 116)(48, "div", 117)(49, "header", 69)(50, "div", 39)(51, "mat-icon", 118);
    \u0275\u0275text(52, "verified");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "h3", 119);
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(55, "span", 78);
    \u0275\u0275text(56);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(57, "div", 120)(58, "div", 121)(59, "span", 122);
    \u0275\u0275text(60);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "span", 123);
    \u0275\u0275text(62);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(63, "div", 121)(64, "span", 122);
    \u0275\u0275text(65);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "span", 123);
    \u0275\u0275text(67);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(68, "div", 121)(69, "span", 122);
    \u0275\u0275text(70);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "span", 123);
    \u0275\u0275text(72);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(73, "div", 121)(74, "span", 122);
    \u0275\u0275text(75);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(76, "span", 124);
    \u0275\u0275text(77);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(78, "div", 117)(79, "div", 76)(80, "span", 125);
    \u0275\u0275text(81);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(82, "span", 126);
    \u0275\u0275text(83);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(84, "ul", 127);
    \u0275\u0275repeaterCreate(85, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_86_Template, 5, 1, "li", 128, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(87, "div", 117)(88, "header", 129)(89, "div")(90, "div", 39)(91, "mat-icon", 64);
    \u0275\u0275text(92, "document_scanner");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(93, "h2", 65);
    \u0275\u0275text(94);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(95, "p", 41);
    \u0275\u0275text(96);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(97, "span", 130);
    \u0275\u0275text(98);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(99, "div", 61)(100, "div", 131);
    \u0275\u0275repeaterCreate(101, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_102_Template, 20, 14, "div", 132, _forTrack1, false, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_ForEmpty_103_Template, 5, 0, "div", 133);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(104, "div", 134);
    \u0275\u0275template(105, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Conditional_105_Template, 13, 11)(106, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Conditional_106_Template, 2, 1, "div", 135);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(107, "div", 117)(108, "header", 129)(109, "div")(110, "div", 39)(111, "mat-icon", 64);
    \u0275\u0275text(112, "group");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(113, "h2", 65);
    \u0275\u0275text(114);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(115, "p", 41);
    \u0275\u0275text(116);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(117, "span", 130);
    \u0275\u0275text(118);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(119, "div", 136)(120, "table", 137)(121, "thead", 138)(122, "tr")(123, "th", 139);
    \u0275\u0275text(124);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(125, "th", 139);
    \u0275\u0275text(126);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(127, "th", 139);
    \u0275\u0275text(128);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(129, "th", 139);
    \u0275\u0275text(130);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(131, "th", 139);
    \u0275\u0275text(132);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(133, "th", 139);
    \u0275\u0275text(134);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(135, "th", 140);
    \u0275\u0275text(136);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(137, "tbody", 141);
    \u0275\u0275repeaterCreate(138, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_For_139_Template, 47, 17, "tr", 142, _forTrack1);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_6_0;
    let tmp_8_0;
    let tmp_10_0;
    let tmp_12_0;
    let tmp_14_0;
    let tmp_16_0;
    let tmp_18_0;
    let tmp_20_0;
    let tmp_24_0;
    let tmp_26_0;
    let tmp_30_0;
    let tmp_32_0;
    let tmp_33_0;
    let tmp_34_0;
    let tmp_37_0;
    let tmp_38_0;
    let tmp_39_0;
    let tmp_42_0;
    let tmp_50_0;
    const t_r7 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.corporateProfileTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("ID: ", (tmp_6_0 = ctx_r2.dossier()) == null ? null : tmp_6_0._id, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.legalName"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_8_0 = ctx_r2.dossier()) == null ? null : tmp_8_0.company == null ? null : tmp_8_0.company.legalName);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.commercialName"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(((tmp_10_0 = ctx_r2.dossier()) == null ? null : tmp_10_0.company == null ? null : tmp_10_0.company.commercialName) || "\u2014");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.taxIdFull"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", (tmp_12_0 = ctx_r2.dossier()) == null ? null : tmp_12_0.company == null ? null : tmp_12_0.company.taxId, "", ((tmp_12_0 = ctx_r2.dossier()) == null ? null : tmp_12_0.company == null ? null : tmp_12_0.company.checkDigit) ? "-" + ((tmp_12_0 = ctx_r2.dossier()) == null ? null : tmp_12_0.company == null ? null : tmp_12_0.company.checkDigit) : "", "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.entityType"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", (tmp_14_0 = ctx_r2.dossier()) == null ? null : tmp_14_0.company == null ? null : tmp_14_0.company.entityType, " (", (tmp_14_0 = ctx_r2.dossier()) == null ? null : tmp_14_0.company == null ? null : tmp_14_0.company.country, ")");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.registeredAddress"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_16_0 = ctx_r2.dossier()) == null ? null : tmp_16_0.company == null ? null : tmp_16_0.company.address);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.corporateEmail"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_18_0 = ctx_r2.dossier()) == null ? null : tmp_18_0.company == null ? null : tmp_18_0.company.email);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.corporatePhone"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_20_0 = ctx_r2.dossier()) == null ? null : tmp_20_0.company == null ? null : tmp_20_0.company.phone);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.officialChecksTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.onlineBadge"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.taxRegistry"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(((tmp_24_0 = ctx_r2.dossier()) == null ? null : tmp_24_0.officialRegistryChecks == null ? null : tmp_24_0.officialRegistryChecks.dianStatus) || "ACTIVO");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.mercantileRegistry"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(((tmp_26_0 = ctx_r2.dossier()) == null ? null : tmp_26_0.officialRegistryChecks == null ? null : tmp_26_0.officialRegistryChecks.ruesStatus) || "ACTIVO / RENOVADO");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.sanctionsLists"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.cleanZeroMatches"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.pepLabel"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ((tmp_30_0 = ctx_r2.dossier()) == null ? null : tmp_30_0.officialRegistryChecks == null ? null : tmp_30_0.officialRegistryChecks.sanctionsScreening == null ? null : tmp_30_0.officialRegistryChecks.sanctionsScreening.pepMatches) ? t_r7("smartBusiness.dossier.oneAlert") : t_r7("smartBusiness.dossier.zeroMatches"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.riskAssessmentTitle"));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(48, _c2, ((tmp_32_0 = ctx_r2.dossier()) == null ? null : tmp_32_0.riskAssessment == null ? null : tmp_32_0.riskAssessment.score) === "LOW", ((tmp_32_0 = ctx_r2.dossier()) == null ? null : tmp_32_0.riskAssessment == null ? null : tmp_32_0.riskAssessment.score) === "MEDIUM", ((tmp_32_0 = ctx_r2.dossier()) == null ? null : tmp_32_0.riskAssessment == null ? null : tmp_32_0.riskAssessment.score) === "HIGH"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", t_r7("smartBusiness.dossier.riskPrefix"), " ", ((tmp_33_0 = ctx_r2.dossier()) == null ? null : tmp_33_0.riskAssessment == null ? null : tmp_33_0.riskAssessment.score) || t_r7("smartBusiness.common.low"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(((tmp_34_0 = ctx_r2.dossier()) == null ? null : tmp_34_0.riskAssessment == null ? null : tmp_34_0.riskAssessment.reasons) || \u0275\u0275pureFunction0(52, _c3));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r7("smartBusiness.dossier.docsAndOcrTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r7("smartBusiness.dossier.docsAndOcrSubtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", ((tmp_37_0 = ctx_r2.dossier()) == null ? null : tmp_37_0.documents == null ? null : tmp_37_0.documents.length) || 0, " ", ((tmp_37_0 = ctx_r2.dossier()) == null ? null : tmp_37_0.documents == null ? null : tmp_37_0.documents.length) === 1 ? "Document" : "Documents", " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater((tmp_38_0 = ctx_r2.dossier()) == null ? null : tmp_38_0.documents);
    \u0275\u0275advance(4);
    \u0275\u0275conditional((tmp_39_0 = ctx_r2.selectedDocument()) ? 105 : 106, tmp_39_0);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r7("smartBusiness.dossier.membersRosterTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r7("smartBusiness.dossier.membersRosterSubtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r7("smartBusiness.dossier.totalMembers", \u0275\u0275pureFunction1(53, _c4, ((tmp_42_0 = ctx_r2.dossier()) == null ? null : tmp_42_0.representatives == null ? null : tmp_42_0.representatives.length) || 0)), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.colRepMember"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.colRole"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.colOwnership"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.colDocument"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.colKycStatus"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.colBiometrics"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r7("smartBusiness.dossier.colActions"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater((tmp_50_0 = ctx_r2.dossier()) == null ? null : tmp_50_0.representatives);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_0_Template, 102, 23, "section", 49)(1, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Conditional_1_Template, 140, 55, "section", 50);
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional((tmp_4_0 = ctx_r2.selectedMember()) ? 0 : ctx_r2.dossier() ? 1 : -1, tmp_4_0);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_23_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r32 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r32.subtitle);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_23_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "iframe", 218);
  }
  if (rf & 2) {
    const item_r32 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx, \u0275\u0275sanitizeResourceUrl)("title", item_r32.title);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_23_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 219);
  }
  if (rf & 2) {
    const item_r32 = \u0275\u0275nextContext();
    \u0275\u0275property("src", item_r32.url, \u0275\u0275sanitizeUrl)("alt", item_r32.title);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16)(1, "header", 212)(2, "div", 213)(3, "h2", 214);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_23_Conditional_5_Template, 2, 1, "p", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 39)(7, "a", 215)(8, "mat-icon", 34);
    \u0275\u0275text(9, "open_in_new");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11, "Open in New Tab");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "button", 216);
    \u0275\u0275listener("click", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_23_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r31);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.closeDocumentPreview());
    });
    \u0275\u0275elementStart(13, "mat-icon", 34);
    \u0275\u0275text(14, "close");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(15, "div", 217);
    \u0275\u0275template(16, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_23_Conditional_16_Template, 1, 2, "iframe", 218)(17, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_23_Conditional_17_Template, 1, 2, "img", 219);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_8_0;
    const item_r32 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", item_r32.title, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r32.subtitle ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("href", item_r32.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(9);
    \u0275\u0275conditional((tmp_8_0 = item_r32.isPdf && ctx_r2.safeResourceUrl(item_r32.url)) ? 16 : 17, tmp_8_0);
  }
}
function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 2)(2, "header", 3)(3, "div", 4)(4, "nav", 5)(5, "a", 6);
    \u0275\u0275text(6, " SmartBusiness ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-icon", 7);
    \u0275\u0275text(8, "chevron_right");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "a", 8);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "mat-icon", 7);
    \u0275\u0275text(12, "chevron_right");
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_13_Template, 8, 4)(14, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_14_Template, 2, 1, "span", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_15_Template, 41, 11, "div", 10)(16, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_16_Template, 17, 13, "div", 11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "main", 12)(18, "div", 13);
    \u0275\u0275template(19, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_19_Template, 2, 0, "div", 14)(20, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_20_Template, 2, 1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "dialog", 15, 0);
    \u0275\u0275listener("close", function SmartBusinessCompanyRecordDetailComponent_ng_container_0_Template_dialog_close_21_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.previewModalItem.set(null));
    });
    \u0275\u0275template(23, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Conditional_23_Template, 18, 4, "div", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_6_0;
    let tmp_8_0;
    const t_r7 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(6, _c1, ctx_r2.projectId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r7("smartBusiness.dossier.breadcrumbRecords"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_5_0 = ctx_r2.selectedMember()) ? 13 : 14, tmp_5_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_6_0 = ctx_r2.selectedMember()) ? 15 : 16, tmp_6_0);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r2.loading() ? 19 : 20);
    \u0275\u0275advance(4);
    \u0275\u0275conditional((tmp_8_0 = ctx_r2.previewModalItem()) ? 23 : -1, tmp_8_0);
  }
}
var SmartBusinessCompanyRecordDetailComponent = class _SmartBusinessCompanyRecordDetailComponent {
  constructor(route, router, businessService, cdr, snack, clipboard) {
    this._location = null;
    this._transloco = null;
    this._sanitizer = null;
    this.kybSteps = [
      { id: "profile", label: "Corporate Profile" },
      { id: "registries", label: "Official Registries & Screening" },
      { id: "documents", label: "Corporate Documents & OCR" },
      { id: "representatives", label: "Legal Representatives & UBOs" },
      { id: "verdict", label: "KYB Verdict & Triage" }
    ];
    this.projectId = "";
    this.recordId = "";
    this.loading = signal(true);
    this.dossier = signal(null);
    this.selectedDocument = signal(null);
    this.selectedMember = signal(null);
    this.activeAppRegistrationId = signal("");
    this.activeTransitionMemberId = signal("");
    this.previewModalItem = signal(null);
    this.activeKybStep = signal("profile");
    this.devView = signal(false);
    this._safeUrlCache = /* @__PURE__ */ new Map();
    this._boundDialogs = /* @__PURE__ */ new WeakSet();
    this._route = route || inject(ActivatedRoute, { optional: true });
    this._router = router || inject(Router, { optional: true });
    this._businessService = businessService || inject(SmartBusinessService, { optional: true });
    this._cdr = cdr || inject(ChangeDetectorRef, { optional: true });
    this._snack = snack || inject(MatSnackBar, { optional: true });
    this._clipboard = clipboard || inject(Clipboard, { optional: true });
    try {
      this._location = inject(Location, { optional: true });
    } catch {
      this._location = null;
    }
    try {
      this._transloco = inject(TranslocoService, { optional: true });
    } catch {
      this._transloco = null;
    }
    try {
      this._sanitizer = inject(DomSanitizer, { optional: true });
    } catch {
      this._sanitizer = null;
    }
  }
  ngOnInit() {
    this._route.params.subscribe((params) => {
      const nextProjectId = params["projectId"] || "";
      const nextRecordId = params["recordId"] || "";
      const nextAppRegId = params["appRegistrationId"] || this._extractAppRegIdFromUrl(this._location?.path() || "");
      const recordChanged = nextRecordId && nextRecordId !== this.recordId;
      this.projectId = nextProjectId;
      this.recordId = nextRecordId;
      this.activeAppRegistrationId.set(nextAppRegId || "");
      if (recordChanged) {
        this._loadDossier(this.recordId);
      } else if (this.dossier()) {
        this._syncSelectedMemberFromRoute(this.activeAppRegistrationId());
      }
    });
    if (this._location && typeof this._location.subscribe === "function") {
      this._locationSub = this._location.subscribe((ev) => {
        const path = ev?.url || this._location?.path() || "";
        const nextAppRegId = this._extractAppRegIdFromUrl(path);
        const direction = nextAppRegId ? "forward" : "backward";
        this._runDirectionalViewTransition(() => {
          this.activeAppRegistrationId.set(nextAppRegId);
          this._syncSelectedMemberFromRoute(nextAppRegId);
        }, direction, nextAppRegId ? "rep-kyc-heading" : "company-dossier-heading");
      });
    }
  }
  ngOnDestroy() {
    this._locationSub?.unsubscribe?.();
  }
  toggleDevView() {
    this.devView.update((v) => !v);
  }
  devSections() {
    const d = this.dossier();
    if (!d)
      return [];
    return [
      {
        key: "dossierMeta",
        value: {
          _id: d._id,
          projectId: d.projectId,
          status: d.status,
          createdAt: d.createdAt,
          updatedAt: d.updatedAt
        }
      },
      { key: "company", value: d.company },
      { key: "officialRegistryChecks", value: d.officialRegistryChecks },
      { key: "riskAssessment", value: d.riskAssessment },
      { key: "documents", value: d.documents },
      { key: "representatives", value: d.representatives }
    ];
  }
  copyJson(value) {
    this._clipboard.copy(JSON.stringify(value, null, 2));
    this._snack.open("JSON copied to clipboard", "OK", { duration: 2e3 });
  }
  scrollToKybStep(step) {
    this.activeKybStep.set(step);
    if (typeof document !== "undefined") {
      const el = document.getElementById(`step-kyb-${step}`);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
  kybStepState(step) {
    const d = this.dossier();
    if (!d)
      return "pending";
    switch (step) {
      case "profile":
        return d.company?.legalName && d.company?.taxId ? "ok" : "warn";
      case "registries":
        if (d.officialRegistryChecks?.sanctionsScreening?.status === "FLAGGED")
          return "error";
        return d.officialRegistryChecks?.dianStatus === "ACTIVE" ? "ok" : "info";
      case "documents":
        return d.documents?.length ? "ok" : "pending";
      case "representatives": {
        const reps = d.representatives || [];
        if (!reps.length)
          return "pending";
        if (reps.every((r) => r.kycStatus === "COMPLETED"))
          return "ok";
        if (reps.some((r) => r.kycStatus === "FAILED"))
          return "error";
        return "info";
      }
      case "verdict":
        if (d.status === "COMPLETED")
          return "ok";
        if (d.status === "REJECTED")
          return "error";
        if (d.status === "NEEDS_MANUAL_REVIEW")
          return "warn";
        return "info";
    }
  }
  kybStepIcon(step) {
    const state = this.kybStepState(step);
    if (state === "ok")
      return "check_circle";
    if (state === "error")
      return "cancel";
    if (state === "warn")
      return "warning";
    if (state === "info")
      return "pending";
    return "radio_button_unchecked";
  }
  _extractAppRegIdFromUrl(url) {
    if (!url)
      return "";
    const match = url.match(/\/app-registration\/([^/?#]+)/i);
    return match?.[1] ? decodeURIComponent(match[1]) : "";
  }
  _syncSelectedMemberFromRoute(appRegId) {
    const currentDossier = this.dossier();
    if (!currentDossier || !appRegId) {
      this.selectedMember.set(null);
      this._cdr?.markForCheck();
      return;
    }
    const match = (currentDossier.representatives || []).find((m) => m.kycAppRegistrationId === appRegId || m._id === appRegId);
    if (match) {
      this.selectedMember.set(match);
      this.activeTransitionMemberId.set(match._id);
    } else {
      this.selectedMember.set(null);
    }
    this._cdr?.markForCheck();
  }
  _t(key, params, fallback = "") {
    return this._transloco?.translate(key, params) || fallback;
  }
  _loadDossier(id) {
    this.loading.set(true);
    this._businessService.getCompanyRecord(id).subscribe({
      next: (data) => {
        this.dossier.set(data);
        if (data.documents?.length) {
          this.selectedDocument.set(data.documents[0]);
        }
        const targetAppReg = this.activeAppRegistrationId() || this._extractAppRegIdFromUrl(this._location?.path() || "");
        if (targetAppReg) {
          this.activeAppRegistrationId.set(targetAppReg);
          this._syncSelectedMemberFromRoute(targetAppReg);
        }
        this.loading.set(false);
        this._cdr.markForCheck();
      },
      error: () => {
        this.loading.set(false);
        this._snack.open(this._t("smartBusiness.dossier.loadError", void 0, "Failed to load company dossier"), "OK", { duration: 3e3 });
        this._cdr.markForCheck();
      }
    });
  }
  selectDocument(doc) {
    this.selectedDocument.set(doc);
    this._cdr?.markForCheck();
  }
  isPdfDocument(doc) {
    if (!doc)
      return false;
    const mime = (doc.mimeType || "").toLowerCase();
    const name = (doc.filename || "").toLowerCase();
    const url = (doc.fileUrl || "").toLowerCase().split("?")[0];
    return mime.includes("pdf") || name.endsWith(".pdf") || url.endsWith(".pdf");
  }
  isImageDocument(doc) {
    if (!doc)
      return false;
    const mime = (doc.mimeType || "").toLowerCase();
    const name = (doc.filename || "").toLowerCase();
    const url = (doc.fileUrl || "").toLowerCase().split("?")[0];
    return mime.startsWith("image/") || /\.(png|jpe?g|webp|gif|bmp|svg)$/i.test(name) || /\.(png|jpe?g|webp|gif|bmp|svg)$/i.test(url);
  }
  safeResourceUrl(rawUrl) {
    const url = String(rawUrl || "").trim();
    if (!url || !isSafePdfDataUrl(url))
      return null;
    if (!this._sanitizer)
      return url;
    let cached = this._safeUrlCache.get(url);
    if (!cached) {
      cached = this._sanitizer.bypassSecurityTrustResourceUrl(url);
      this._safeUrlCache.set(url, cached);
    }
    return cached;
  }
  fileBaseName(filename) {
    const raw = String(filename || "Document").trim();
    const idx = raw.lastIndexOf(".");
    return idx > 0 ? raw.slice(0, idx) : raw;
  }
  fileExtension(filename) {
    const raw = String(filename || "").trim();
    const idx = raw.lastIndexOf(".");
    return idx > 0 ? raw.slice(idx) : "";
  }
  formatDocCategory(category) {
    const c = String(category || "").toLowerCase();
    if (c === "business_document" || c === "certificate_of_incorporation") {
      return "Business Registration / Chamber";
    }
    if (c === "tax_document" || c === "rut") {
      return "Tax ID Certificate (RUT / TIN)";
    }
    if (c === "bank_document") {
      return "Bank Certificate";
    }
    if (c === "articles_of_incorporation" || c === "bylaws") {
      return "Articles of Incorporation";
    }
    return category || "Corporate Document";
  }
  formatMemberRole(role) {
    const r = String(role || "").toLowerCase();
    if (r === "legal_representative")
      return "Legal Representative";
    if (r === "beneficial_owner")
      return "Beneficial Owner (UBO)";
    if (r === "director")
      return "Board Director";
    if (r === "executive")
      return "Executive Officer";
    if (r === "signatory")
      return "Authorized Signatory";
    return role || "Legal Representative";
  }
  formatKycStep(step) {
    const s = String(step || "").toLowerCase();
    if (s === "completed" || s === "end")
      return "Completed";
    if (s === "liveness" || s === "biometrics")
      return "Liveness Selfie";
    if (s === "document" || s === "documents")
      return "Identity Document";
    if (s === "instructions" || s === "1")
      return "Invited / Ready";
    return step || "In Progress";
  }
  memberOcrEntries(member) {
    const ocr = member?.documentValidation?.OCRExtraction;
    if (!ocr || typeof ocr !== "object")
      return [];
    const rows = [];
    const add = (label, rawVal) => {
      if (rawVal === null || rawVal === void 0 || rawVal === "")
        return;
      if (typeof rawVal === "object")
        return;
      const cleaned = String(rawVal).split("|")[0].trim();
      if (cleaned)
        rows.push({ label, value: cleaned });
    };
    add("First Name", ocr.firstName || ocr["First Name"]);
    add("Last Name", ocr.lastName || ocr["Last Name"]);
    add("Full Name", ocr.fullName || ocr["Full Name"]);
    add("Document Type", ocr.documentType || member?.documentValidation?.documentType);
    add("Document Number", ocr.documentNumber || member?.documentValidation?.documentNumber);
    add("Date of Birth", ocr.dateOfBirth || ocr["Date of Birth"]);
    add("Place of Birth", ocr.placeOfBirth || ocr["Place of Birth"]);
    add("Date of Expedition", ocr.dateOfExpedition || ocr["Date of Issue"]);
    add("Expiration Date", ocr.expirationDate || ocr["Expiration Date"]);
    add("Sex / Gender", ocr.sex || ocr.gender);
    add("Blood Type", ocr.bloodType);
    add("Height", ocr.height);
    add("Nationality", ocr.nationality);
    return rows;
  }
  openDocumentPreview(doc, event) {
    event?.stopPropagation();
    if (!doc?.fileUrl)
      return;
    this.previewModalItem.set({
      title: doc.filename,
      subtitle: this.formatDocCategory(doc.category),
      url: doc.fileUrl,
      isPdf: this.isPdfDocument(doc)
    });
    this._cdr?.markForCheck();
    setTimeout(() => {
      const dlg = this._docPreviewDialogRef?.nativeElement;
      if (dlg && typeof dlg.showModal === "function" && !dlg.open) {
        this._attachLightDismissFallback(dlg);
        dlg.showModal();
      }
    }, 0);
  }
  openImagePreview(url, title, subtitle = "") {
    if (!url)
      return;
    this.previewModalItem.set({
      title,
      subtitle,
      url,
      isPdf: false
    });
    this._cdr?.markForCheck();
    setTimeout(() => {
      const dlg = this._docPreviewDialogRef?.nativeElement;
      if (dlg && typeof dlg.showModal === "function" && !dlg.open) {
        this._attachLightDismissFallback(dlg);
        dlg.showModal();
      }
    }, 0);
  }
  closeDocumentPreview() {
    const dlg = this._docPreviewDialogRef?.nativeElement;
    if (dlg?.open) {
      dlg.close();
    }
    this.previewModalItem.set(null);
    this._cdr?.markForCheck();
  }
  /**
   * Opens the in-screen Representative KYC view
   * and updates the browser URL to:
   * /smart-business/projects/:projectId/records/:recordId/app-registration/:appRegistrationId
   */
  selectMember(member, event) {
    event?.stopPropagation();
    const targetAppRegId = member.kycAppRegistrationId || member._id;
    this.activeTransitionMemberId.set(member._id);
    this._cdr?.detectChanges?.();
    const targetUrl = `/smart-business/projects/${this.projectId}/records/${this.recordId}/app-registration/${targetAppRegId}`;
    if (this._location && typeof this._location.go === "function") {
      this._location.go(targetUrl);
    }
    this._runDirectionalViewTransition(() => {
      this.activeAppRegistrationId.set(targetAppRegId);
      this.selectedMember.set(member);
    }, "forward", "rep-kyc-heading");
  }
  /**
   * Returns from the Representative KYC view back to the Company Dossier view:
   * /smart-business/projects/:projectId/records/:recordId
   */
  closeMemberDrawer(event) {
    event?.stopPropagation();
    const targetUrl = `/smart-business/projects/${this.projectId}/records/${this.recordId}`;
    if (this._location && typeof this._location.go === "function") {
      this._location.go(targetUrl);
    }
    this._runDirectionalViewTransition(() => {
      this.selectedMember.set(null);
      this.activeAppRegistrationId.set("");
    }, "backward", "company-dossier-heading", () => {
      this.activeTransitionMemberId.set("");
      this._cdr?.markForCheck();
    });
  }
  openFullKycRecord(member, event) {
    event?.stopPropagation();
    if (!member?.kycAppRegistrationId || !this.projectId)
      return;
    void this._router.navigate(["/smart-enroll/projects", this.projectId, "records", member.kycAppRegistrationId]);
  }
  _runDirectionalViewTransition(updateFn, direction, focusHeadingId, cleanupFn) {
    const doc = typeof document !== "undefined" ? document : null;
    const applyUpdate = () => {
      updateFn();
      this._cdr?.detectChanges?.();
      this._cdr?.markForCheck?.();
    };
    const focusHeading = () => {
      if (typeof document !== "undefined") {
        document.getElementById(focusHeadingId)?.focus({ preventScroll: true });
      }
      cleanupFn?.();
    };
    if (!doc || typeof doc.startViewTransition !== "function") {
      applyUpdate();
      focusHeading();
      return;
    }
    try {
      let transition;
      try {
        transition = doc.startViewTransition({
          update: applyUpdate,
          types: [direction]
        });
      } catch {
        transition = doc.startViewTransition(applyUpdate);
      }
      if (transition?.finished && typeof transition.finished.finally === "function") {
        transition.finished.finally(() => focusHeading());
      } else {
        focusHeading();
      }
    } catch {
      applyUpdate();
      focusHeading();
    }
  }
  _attachLightDismissFallback(dialog) {
    if (this._boundDialogs.has(dialog))
      return;
    this._boundDialogs.add(dialog);
    if (typeof HTMLDialogElement !== "undefined" && !("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e, dlg) => {
        const r = dlg.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = outside(e, dialog);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && outside(e, dialog)) {
          dialog.close();
        }
      });
    }
  }
  resendInvite(member) {
    const d = this.dossier();
    if (!d)
      return;
    this._businessService.resendRepresentativeInvite(d._id, member._id).subscribe({
      next: () => {
        this._snack.open(this._t("smartBusiness.dossier.inviteResent", { name: `${member.firstName} ${member.lastName}` }, `Verification link resent to ${member.firstName} ${member.lastName}`), "OK", { duration: 3500 });
      },
      error: () => {
        this._snack.open(this._t("smartBusiness.dossier.inviteSentFallback", { email: member.email }, `Link sent to ${member.email} via WhatsApp / Email`), "OK", { duration: 3500 });
      }
    });
  }
  copyInviteUrl(member) {
    const url = member.inviteUrl || `https://access.verifik.co/verify/${this.projectId}?rep=${member._id}`;
    this._clipboard.copy(url);
    this._snack.open(this._t("smartBusiness.dossier.inviteLinkCopied", void 0, "Direct KYC verification link copied to clipboard"), "OK", { duration: 2500 });
  }
  approveDossier() {
    const d = this.dossier();
    if (!d)
      return;
    this._businessService.updateCompanyRecordStatus(d._id, "COMPLETED", "Approved by compliance officer.").subscribe({
      next: () => {
        this.dossier.update((cur) => cur ? __spreadProps(__spreadValues({}, cur), { status: "COMPLETED" }) : cur);
        this._snack.open(this._t("smartBusiness.dossier.approvedSuccess", void 0, "KYB dossier approved successfully"), "OK", { duration: 3e3 });
        this._cdr.markForCheck();
      }
    });
  }
  rejectDossier() {
    const d = this.dossier();
    if (!d)
      return;
    this._businessService.updateCompanyRecordStatus(d._id, "REJECTED", "Rejected due to document discrepancy.").subscribe({
      next: () => {
        this.dossier.update((cur) => cur ? __spreadProps(__spreadValues({}, cur), { status: "REJECTED" }) : cur);
        this._snack.open(this._t("smartBusiness.dossier.rejectedSuccess", void 0, "Dossier marked as Rejected"), "OK", { duration: 3e3 });
        this._cdr.markForCheck();
      }
    });
  }
  requestResubmission() {
    const d = this.dossier();
    if (!d)
      return;
    this._businessService.updateCompanyRecordStatus(d._id, "NEEDS_MANUAL_REVIEW", "Resubmission of corporate certificate requested.").subscribe({
      next: () => {
        this.dossier.update((cur) => cur ? __spreadProps(__spreadValues({}, cur), { status: "NEEDS_MANUAL_REVIEW" }) : cur);
        this._snack.open(this._t("smartBusiness.dossier.resubmissionSuccess", void 0, "Resubmission request sent to company"), "OK", { duration: 3e3 });
        this._cdr.markForCheck();
      }
    });
  }
  returnToRecords() {
    void this._router.navigate(["/smart-business/projects", this.projectId, "records"]);
  }
  static {
    this.\u0275fac = function SmartBusinessCompanyRecordDetailComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SmartBusinessCompanyRecordDetailComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(SmartBusinessService), \u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(MatSnackBar), \u0275\u0275directiveInject(Clipboard));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SmartBusinessCompanyRecordDetailComponent, selectors: [["company-record-detail"]], viewQuery: function SmartBusinessCompanyRecordDetailComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._docPreviewDialogRef = _t.first);
      }
    }, decls: 1, vars: 0, consts: [["docPreviewDialog", ""], [4, "transloco"], [1, "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-stone-50", "dark:bg-gray-950"], [1, "border-b", "border-stone-200/90", "bg-white", "px-5", "py-5", "dark:border-gray-800", "dark:bg-gray-900", "md:px-8"], [1, "mx-auto", "flex", "w-full", "max-w-7xl", "flex-col", "gap-4"], ["aria-label", "Breadcrumb", 1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "text-stone-500", "dark:text-stone-400"], ["routerLink", "/smart-business/projects", 1, "cursor-pointer", "text-stone-700", "hover:underline", "dark:text-stone-300"], [1, "icon-size-4", "mx-1.5", "text-stone-400"], [1, "cursor-pointer", "text-stone-700", "hover:underline", "dark:text-stone-300", 3, "routerLink"], [1, "font-semibold", "text-stone-900", "dark:text-white"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-4"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3"], [1, "flex", "flex-auto", "flex-col", "px-5", "py-6", "md:px-8"], [1, "mx-auto", "flex", "w-full", "max-w-7xl", "flex-col", "gap-6"], [1, "flex", "flex-1", "items-center", "justify-center", "py-24"], ["closedby", "any", "aria-labelledby", "doc-preview-dialog-title", 1, "kyc-modal-dialog", "w-full", "max-w-5xl", "rounded-2xl", "border", "border-stone-200", "bg-white", "p-0", "text-stone-900", "shadow-2xl", "dark:border-gray-800", "dark:bg-gray-900", "dark:text-white", 3, "close"], [1, "flex", "max-h-[90dvh]", "flex-col", "overflow-hidden"], ["type", "button", 1, "cursor-pointer", "text-stone-700", "hover:text-emerald-600", "hover:underline", "dark:text-stone-300", 3, "click"], [1, "ml-2", "rounded", "bg-stone-100", "px-1.5", "py-0.5", "font-mono", "text-[10px]", "text-stone-500", "dark:bg-gray-800", "dark:text-stone-400"], [1, "flex", "items-center", "gap-3.5"], ["mat-icon-button", "", "type", "button", "aria-label", "Back to company dossier", 1, "shrink-0", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "text-stone-700", "transition", "hover:border-emerald-500", "hover:bg-emerald-50", "hover:text-emerald-700", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200", 3, "click"], [1, "rep-shared-avatar", "h-12", "w-12", "shrink-0", "rounded-full", "border-2", "border-emerald-500", "object-cover", "shadow-xs", 3, "src", "alt"], [1, "rep-shared-avatar", "flex", "h-12", "w-12", "shrink-0", "items-center", "justify-center", "rounded-full", "bg-emerald-100", "text-base", "font-bold", "text-emerald-800", "dark:bg-emerald-950", "dark:text-emerald-300"], [1, "flex", "flex-wrap", "items-center", "gap-2"], ["id", "rep-kyc-heading", "tabindex", "-1", 1, "rep-shared-title", "text-xl", "font-bold", "tracking-tight", "text-stone-900", "focus:outline-none", "dark:text-white", "md:text-2xl"], [1, "rounded-full", "bg-stone-100", "px-2.5", "py-0.5", "text-xs", "font-semibold", "text-stone-700", "dark:bg-gray-800", "dark:text-stone-300"], [1, "rounded-full", "bg-blue-100", "px-2.5", "py-0.5", "text-xs", "font-bold", "text-blue-800", "dark:bg-blue-950", "dark:text-blue-300"], [1, "rounded-full", "bg-emerald-100", "px-2.5", "py-0.5", "text-xs", "font-semibold", "text-emerald-800", "dark:bg-emerald-950/60", "dark:text-emerald-400"], [1, "rounded-full", "bg-amber-100", "px-2.5", "py-0.5", "text-xs", "font-semibold", "text-amber-800", "dark:bg-amber-950/60", "dark:text-amber-400"], [1, "rounded-full", "bg-red-100", "px-2.5", "py-0.5", "text-xs", "font-semibold", "text-red-800", "dark:bg-red-950/60", "dark:text-red-400"], [1, "rounded-full", "bg-blue-100", "px-2.5", "py-0.5", "text-xs", "font-semibold", "text-blue-800", "dark:bg-blue-950/60", "dark:text-blue-400"], [1, "mt-0.5", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "font-mono", "font-medium", "text-stone-700", "dark:text-stone-300"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "border", "border-stone-200", "bg-white", "px-3.5", "py-2", "text-xs", "font-semibold", "text-stone-700", "shadow-2xs", "transition", "hover:border-stone-300", "hover:bg-stone-50", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200", 3, "click"], [1, "icon-size-4"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "border", "border-stone-200", "bg-white", "px-3.5", "py-2", "text-xs", "font-semibold", "text-stone-700", "shadow-2xs", "transition", "hover:border-emerald-500", "hover:text-emerald-700", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200", 3, "click"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "bg-emerald-600", "px-3.5", "py-2", "text-xs", "font-semibold", "text-white", "shadow-2xs", "transition", "hover:bg-emerald-700", 3, "click"], [1, "flex", "items-center", "gap-3"], ["mat-icon-button", "", 1, "shrink-0", "text-stone-600", "dark:text-stone-300", 3, "click"], [1, "flex", "items-center", "gap-2"], ["id", "company-dossier-heading", "tabindex", "-1", 1, "text-xl", "font-bold", "tracking-tight", "text-stone-900", "focus:outline-none", "dark:text-white", "md:text-2xl"], [1, "text-xs", "text-stone-500", "dark:text-stone-400"], ["class", "flex items-center gap-2", 4, "hasStaffPermission"], ["mat-stroked-button", "", "type", "button", 1, "rounded-xl", "border-amber-300", "text-amber-800", "hover:bg-amber-50", "dark:border-amber-700", "dark:text-amber-300", 3, "click"], [1, "icon-size-4", "mr-1"], [1, "text-xs"], ["mat-stroked-button", "", "type", "button", 1, "rounded-xl", "border-red-300", "text-red-700", "hover:bg-red-50", "dark:border-red-800", "dark:text-red-400", 3, "click"], ["mat-flat-button", "", "type", "button", 1, "rounded-xl", "bg-emerald-600", "text-white", "hover:bg-emerald-700", 3, "click"], ["diameter", "40"], [1, "kyc-subview-stage", "flex", "flex-col", "gap-6"], [1, "company-dossier-stage", "flex", "flex-col", "gap-6"], [1, "grid", "grid-cols-1", "gap-4", "sm:grid-cols-2", "lg:grid-cols-4", "text-xs"], [1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-4", "shadow-xs", "dark:border-gray-800", "dark:bg-gray-900/50"], [1, "flex", "items-center", "justify-between", "text-stone-400"], [1, "text-[11px]", "font-medium", "uppercase", "tracking-wider"], [1, "icon-size-4", "text-blue-600", "dark:text-blue-400"], [1, "mt-1.5", "text-sm", "font-bold", "text-stone-900", "dark:text-white"], [1, "mt-0.5", "font-mono", "text-[10px]", "text-stone-400"], [1, "icon-size-4", "text-emerald-600", "dark:text-emerald-400"], [1, "mt-1.5", "text-sm", "font-bold", 3, "ngClass"], [1, "mt-0.5", "text-[11px]", "text-stone-500", "dark:text-stone-400"], [1, "grid", "grid-cols-1", "gap-6", "lg:grid-cols-12"], [1, "flex", "flex-col", "gap-6", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-6", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900/40", "lg:col-span-7"], [1, "flex", "items-center", "justify-between", "border-b", "border-stone-100", "pb-3", "dark:border-gray-800"], [1, "text-emerald-600", "dark:text-emerald-400"], [1, "text-base", "font-semibold", "text-stone-900", "dark:text-white"], [1, "grid", "grid-cols-1", "gap-4", "sm:grid-cols-2"], [1, "flex", "flex-col", "justify-between", "rounded-xl", "border", "border-stone-200", "bg-stone-50/70", "p-3.5", "dark:border-gray-800", "dark:bg-gray-800/40"], [1, "rounded-xl", "border", "border-stone-200", "bg-stone-50/70", "p-4", "dark:border-gray-800", "dark:bg-gray-800/40"], [1, "mb-3", "flex", "items-center", "justify-between"], [1, "text-xs", "font-semibold", "text-stone-800", "dark:text-stone-200"], [1, "rounded-full", "px-2.5", "py-0.5", "font-mono", "text-[11px]", "font-bold", 3, "ngClass"], [1, "flex", "flex-col", "items-center", "justify-center", "rounded-xl", "border", "border-stone-200", "bg-white", "p-3", "dark:border-gray-700", "dark:bg-gray-900"], [1, "flex", "h-36", "flex-col", "items-center", "justify-center", "text-stone-300"], [1, "flex", "flex-col", "gap-5", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-6", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900/40", "lg:col-span-5"], [1, "rounded-xl", "border", "border-stone-200/80", "bg-stone-50", "p-3.5", "text-xs", "dark:border-gray-800", "dark:bg-gray-800/40"], [1, "flex", "items-center", "justify-between"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-stone-400"], [1, "rounded", "bg-emerald-100", "px-2", "py-0.5", "text-[10px]", "font-bold", "text-emerald-800", "dark:bg-emerald-950/70", "dark:text-emerald-300"], [1, "rounded", "bg-amber-100", "px-2", "py-0.5", "text-[10px]", "font-bold", "text-amber-800", "dark:bg-amber-950/70", "dark:text-amber-300"], [1, "mt-2", "grid", "grid-cols-2", "gap-3", "border-t", "border-stone-200/70", "pt-2.5", "dark:border-gray-700"], [1, "text-[10px]", "text-stone-400"], [1, "font-mono", "text-[11px]", "text-stone-500", "dark:text-stone-400"], [1, "font-mono", "text-[11px]", "text-emerald-600", "dark:text-emerald-400"], [1, "mt-1.5", "font-mono", "text-sm", "font-bold", 3, "ngClass"], [1, "mt-1.5", "text-sm", "font-semibold", "text-stone-600", "dark:text-stone-300"], [1, "mt-0.5", "text-[11px]", "text-stone-400"], [1, "mb-2.5", "flex", "items-center", "justify-between"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "border", "border-stone-200", "bg-white", "px-2", "py-0.5", "text-[11px]", "font-semibold", "text-emerald-700", "shadow-2xs", "transition", "hover:border-emerald-500", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-emerald-400", 3, "click"], [1, "icon-size-3.5"], ["target", "_blank", "rel", "noopener noreferrer", "title", "Open front image in new tab", 1, "inline-flex", "h-6", "w-6", "items-center", "justify-center", "rounded-lg", "border", "border-stone-200", "bg-white", "text-stone-500", "hover:border-emerald-500", "hover:text-emerald-700", "dark:border-gray-700", "dark:bg-gray-900", 3, "href"], ["alt", "Front of Identity Document", 1, "h-52", "w-full", "cursor-zoom-in", "rounded-lg", "border", "border-stone-200", "bg-white", "object-contain", "p-1.5", "shadow-2xs", "transition", "hover:border-emerald-400", "dark:border-gray-700", "dark:bg-gray-900", 3, "click", "src"], [1, "flex", "h-52", "flex-col", "items-center", "justify-center", "rounded-lg", "border", "border-dashed", "border-stone-200", "text-stone-400", "dark:border-gray-700"], [1, "icon-size-6"], [1, "mt-1", "text-[11px]"], ["target", "_blank", "rel", "noopener noreferrer", "title", "Open back image in new tab", 1, "inline-flex", "h-6", "w-6", "items-center", "justify-center", "rounded-lg", "border", "border-stone-200", "bg-white", "text-stone-500", "hover:border-emerald-500", "hover:text-emerald-700", "dark:border-gray-700", "dark:bg-gray-900", 3, "href"], ["alt", "Back of Identity Document", 1, "h-52", "w-full", "cursor-zoom-in", "rounded-lg", "border", "border-stone-200", "bg-white", "object-contain", "p-1.5", "shadow-2xs", "transition", "hover:border-emerald-400", "dark:border-gray-700", "dark:bg-gray-900", 3, "click", "src"], ["alt", "ID Cropped Portrait", 1, "h-36", "w-auto", "cursor-zoom-in", "rounded-lg", "object-contain", "shadow-2xs", 3, "click", "src"], [1, "mt-2", "text-[11px]", "font-semibold", "text-stone-600", "dark:text-stone-300"], [1, "icon-size-7"], [1, "mt-1", "text-[11px]", "text-stone-400"], ["alt", "Biometric Liveness Selfie", 1, "h-36", "w-auto", "cursor-zoom-in", "rounded-lg", "object-contain", "shadow-2xs", 3, "click", "src"], [1, "mt-2", "text-[11px]", "font-semibold", "text-emerald-600", "dark:text-emerald-400"], [1, "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2", "text-xs"], [1, "rounded-xl", "border", "border-dashed", "border-stone-200", "p-8", "text-center", "text-xs", "text-stone-400", "dark:border-gray-800"], [1, "rounded-xl", "border", "border-stone-200/80", "bg-stone-50/70", "p-3", "dark:border-gray-800", "dark:bg-gray-800/40"], [1, "text-[11px]", "text-stone-400"], [1, "mt-0.5", "font-semibold", "text-stone-900", "dark:text-white"], [1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-6", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900/40", "lg:col-span-7"], [1, "mb-4", "flex", "items-center", "justify-between"], [1, "font-mono", "text-xs", "text-stone-400"], [1, "grid", "grid-cols-1", "gap-4", "sm:grid-cols-2", "text-xs"], [1, "rounded-xl", "bg-stone-50", "p-3", "dark:bg-gray-800/40"], [1, "text-stone-400"], [1, "mt-0.5", "font-mono", "font-semibold", "text-stone-900", "dark:text-white"], [1, "rounded-xl", "bg-stone-50", "p-3", "dark:bg-gray-800/40", "sm:col-span-2"], [1, "flex", "flex-col", "gap-4", "lg:col-span-5"], [1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-6", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900/40"], [1, "text-blue-600", "dark:text-blue-400"], [1, "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], [1, "flex", "flex-col", "divide-y", "divide-stone-100", "text-xs", "dark:divide-gray-800"], [1, "flex", "items-center", "justify-between", "py-2"], [1, "text-stone-500", "dark:text-stone-400"], [1, "font-semibold", "text-emerald-600", "dark:text-emerald-400"], [1, "font-semibold", "text-stone-700", "dark:text-stone-300"], [1, "text-xs", "font-semibold", "text-stone-500", "dark:text-stone-400", "uppercase", "tracking-wider"], [1, "rounded-full", "px-2.5", "py-0.5", "text-xs", "font-bold", 3, "ngClass"], [1, "mt-3", "flex", "flex-col", "gap-1", "text-xs", "text-stone-600", "dark:text-stone-300"], [1, "flex", "items-center", "gap-1.5"], [1, "mb-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], [1, "rounded-full", "bg-stone-100", "px-3", "py-1", "text-xs", "font-semibold", "text-stone-700", "dark:bg-gray-800", "dark:text-stone-300"], [1, "flex", "flex-col", "gap-3", "lg:col-span-5"], ["role", "button", "tabindex", "0", 1, "group", "flex", "cursor-pointer", "items-start", "justify-between", "gap-3", "rounded-xl", "border", "p-3.5", "transition-all", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-emerald-600", 3, "ngClass"], [1, "flex", "flex-col", "items-center", "justify-center", "rounded-xl", "border", "border-dashed", "border-stone-200", "py-12", "text-center", "dark:border-gray-800"], [1, "flex", "flex-col", "gap-4", "rounded-xl", "border", "border-stone-200", "bg-stone-50/70", "p-4", "dark:border-gray-800", "dark:bg-gray-800/40", "lg:col-span-7"], [1, "flex", "items-center", "justify-center", "py-16", "text-xs", "text-stone-400"], [1, "overflow-x-auto"], [1, "w-full", "text-left", "text-xs"], [1, "border-b", "border-stone-200", "text-stone-400", "uppercase", "tracking-wider", "dark:border-gray-800"], ["scope", "col", 1, "py-3", "px-3"], ["scope", "col", 1, "py-3", "px-3", "text-right"], [1, "divide-y", "divide-stone-100", "dark:divide-gray-800"], ["tabindex", "0", 1, "group", "cursor-pointer", "transition-colors", "hover:bg-emerald-50/50", "focus-visible:bg-emerald-50/50", "focus-visible:outline-none", "dark:hover:bg-gray-800/60"], [1, "icon-size-3.5", "text-emerald-500"], ["role", "button", "tabindex", "0", 1, "group", "flex", "cursor-pointer", "items-start", "justify-between", "gap-3", "rounded-xl", "border", "p-3.5", "transition-all", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-emerald-600", 3, "click", "keydown.enter", "keydown.space", "ngClass"], [1, "flex", "min-w-0", "flex-1", "items-start", "gap-2.5"], [1, "mt-0.5", "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "transition-colors", 3, "ngClass"], [1, "icon-size-5"], [1, "min-w-0", "flex-1"], [1, "file-row", "text-xs", "font-semibold", "text-stone-900", "dark:text-white", 3, "title"], [1, "file-stem"], [1, "file-ext"], [1, "mt-0.5", "text-[11px]", "font-medium", "text-stone-600", "dark:text-stone-300"], [1, "mt-0.5", "text-[10px]", "text-stone-400"], [1, "flex", "shrink-0", "flex-col", "items-end", "gap-2"], [1, "rounded", "bg-emerald-100", "px-1.5", "py-0.5", "text-[10px]", "font-bold", "text-emerald-800", "dark:bg-emerald-950/80", "dark:text-emerald-300"], [1, "flex", "items-center", "gap-1"], ["type", "button", "title", "Expand document preview", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "border", "border-stone-200", "bg-white", "px-2", "py-1", "text-[10px]", "font-semibold", "text-stone-700", "shadow-2xs", "transition", "hover:border-emerald-500", "hover:text-emerald-700", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200", 3, "click"], ["target", "_blank", "rel", "noopener noreferrer", "title", "Open document in new tab", 1, "inline-flex", "h-6", "w-6", "items-center", "justify-center", "rounded-lg", "border", "border-stone-200", "bg-white", "text-stone-600", "transition", "hover:border-emerald-500", "hover:text-emerald-700", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-300", 3, "click", "href"], [1, "icon-size-8", "text-stone-300"], [1, "mt-2", "text-xs", "font-medium", "text-stone-500", "dark:text-stone-400"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "border-b", "border-stone-200", "pb-3", "dark:border-gray-700"], [1, "icon-size-4", "shrink-0", "text-emerald-600", "dark:text-emerald-400"], [1, "truncate", "text-xs", "font-bold", "text-stone-900", "dark:text-white", 3, "title"], [1, "flex", "flex-wrap", "items-center", "gap-1.5"], [1, "overflow-hidden", "rounded-xl", "border", "border-stone-200/90", "bg-stone-900/5", "dark:border-gray-700", "dark:bg-gray-950/60"], [1, "flex", "flex-col", "gap-3", "rounded-xl", "border", "border-stone-200/80", "bg-white", "p-3.5", "text-xs", "dark:border-gray-700", "dark:bg-gray-900/70"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-stone-200", "bg-white", "px-2.5", "py-1.5", "text-xs", "font-semibold", "text-stone-700", "shadow-2xs", "transition", "hover:border-emerald-500", "hover:text-emerald-700", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200", 3, "click"], ["target", "_blank", "rel", "noopener noreferrer", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-stone-200", "bg-white", "px-2.5", "py-1.5", "text-xs", "font-semibold", "text-stone-700", "shadow-2xs", "transition", "hover:border-emerald-500", "hover:text-emerald-700", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200", 3, "href"], ["target", "_blank", "rel", "noopener noreferrer", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "bg-emerald-600", "px-2.5", "py-1.5", "text-xs", "font-semibold", "text-white", "shadow-2xs", "transition", "hover:bg-emerald-700", 3, "href"], ["sandbox", "allow-same-origin allow-downloads", "loading", "lazy", 1, "h-[380px]", "w-full", "border-0", "bg-white", 3, "src", "title"], [1, "flex", "max-h-[380px]", "items-center", "justify-center", "overflow-auto", "p-3"], [1, "flex", "flex-col", "items-center", "justify-center", "gap-2", "py-10", "text-center"], [1, "max-h-[350px]", "w-auto", "cursor-zoom-in", "rounded-lg", "object-contain", "shadow-sm", 3, "click", "src", "alt"], [1, "icon-size-8", "text-stone-400"], [1, "text-xs", "font-medium", "text-stone-600", "dark:text-stone-300"], ["target", "_blank", "rel", "noopener noreferrer", 1, "mt-1", "inline-flex", "items-center", "gap-1.5", "rounded-lg", "bg-emerald-600", "px-3", "py-1.5", "text-xs", "font-semibold", "text-white", "hover:bg-emerald-700", 3, "href"], [1, "flex", "items-center", "justify-between", "border-b", "border-stone-100", "pb-2", "dark:border-gray-800"], [1, "font-bold", "text-stone-800", "dark:text-stone-200"], [1, "rounded-full", "bg-emerald-50", "px-2", "py-0.5", "text-[11px]", "font-semibold", "text-emerald-700", "dark:bg-emerald-950/60", "dark:text-emerald-400"], [1, "grid", "grid-cols-2", "gap-3", "sm:grid-cols-4"], [1, "border-t", "border-stone-100", "pt-2", "dark:border-gray-800"], [1, "mt-1", "flex", "flex-wrap", "gap-2"], [1, "inline-flex", "items-center", "gap-1", "rounded-lg", "bg-stone-100", "px-2", "py-1", "font-medium", "text-stone-900", "dark:bg-gray-800", "dark:text-white"], [1, "icon-size-3.5", "text-emerald-600", "dark:text-emerald-400"], ["tabindex", "0", 1, "group", "cursor-pointer", "transition-colors", "hover:bg-emerald-50/50", "focus-visible:bg-emerald-50/50", "focus-visible:outline-none", "dark:hover:bg-gray-800/60", 3, "click", "keydown.enter"], [1, "py-3.5", "px-3"], [1, "h-9", "w-9", "shrink-0", "rounded-full", "border", "border-emerald-200", "object-cover", "shadow-2xs", 3, "src", "alt", "rep-shared-avatar"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-full", "bg-stone-200", "text-xs", "font-bold", "text-stone-700", "dark:bg-gray-800", "dark:text-stone-200", 3, "rep-shared-avatar"], [1, "w-fit", "font-semibold", "text-stone-900", "group-hover:text-emerald-700", "dark:text-white", "dark:group-hover:text-emerald-400"], [1, "py-3.5", "px-3", "font-medium", "text-stone-800", "dark:text-stone-200"], [1, "rounded", "bg-blue-100", "px-1.5", "py-0.5", "text-[9px]", "font-bold", "text-blue-700", "dark:bg-blue-950/80", "dark:text-blue-300"], [1, "py-3.5", "px-3", "font-mono", "font-bold", "text-stone-900", "dark:text-white"], [1, "py-3.5", "px-3", "font-mono", "text-stone-700", "dark:text-stone-300"], [1, "text-[10px]", "font-sans", "text-emerald-600", "dark:text-emerald-400"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "bg-emerald-100", "px-2.5", "py-0.5", "text-[10px]", "font-semibold", "text-emerald-800", "dark:bg-emerald-950/70", "dark:text-emerald-300"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "bg-blue-100", "px-2.5", "py-0.5", "text-[10px]", "font-semibold", "text-blue-800", "dark:bg-blue-950/70", "dark:text-blue-300"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "bg-amber-100", "px-2.5", "py-0.5", "text-[10px]", "font-semibold", "text-amber-800", "dark:bg-amber-950/70", "dark:text-amber-300"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "bg-sky-100", "px-2.5", "py-0.5", "text-[10px]", "font-semibold", "text-sky-800", "dark:bg-sky-950/70", "dark:text-sky-300"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "bg-red-100", "px-2.5", "py-0.5", "text-[10px]", "font-semibold", "text-red-800", "dark:bg-red-950/70", "dark:text-red-300"], [1, "flex", "flex-col", "gap-1", "text-[10px]"], [1, "inline-flex", "items-center", "gap-1", "font-semibold", "text-emerald-600", "dark:text-emerald-400"], [1, "inline-flex", "items-center", "gap-1", "text-stone-400"], [1, "py-3.5", "px-3", "text-right", 3, "click"], [1, "flex", "items-center", "justify-end", "gap-1.5"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-emerald-200", "bg-emerald-50/80", "px-2.5", "py-1.5", "text-xs", "font-semibold", "text-emerald-800", "transition", "hover:bg-emerald-600", "hover:text-white", "dark:border-emerald-800", "dark:bg-emerald-950/60", "dark:text-emerald-300", "dark:hover:bg-emerald-600", "dark:hover:text-white", 3, "click"], ["mat-icon-button", "", "type", "button", 1, "text-stone-500", "hover:text-emerald-600", "dark:text-stone-400", "dark:hover:text-emerald-400", 3, "click", "title"], ["mat-icon-button", "", "type", "button", 1, "text-stone-500", "hover:text-blue-600", "dark:text-stone-400", "dark:hover:text-blue-400", 3, "click", "title"], [1, "h-9", "w-9", "shrink-0", "rounded-full", "border", "border-emerald-200", "object-cover", "shadow-2xs", 3, "src", "alt"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-full", "bg-stone-200", "text-xs", "font-bold", "text-stone-700", "dark:bg-gray-800", "dark:text-stone-200"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-emerald-600"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-blue-600"], [1, "flex", "items-center", "justify-between", "gap-4", "border-b", "border-stone-200", "bg-stone-50", "px-6", "py-3.5", "dark:border-gray-800", "dark:bg-gray-900"], [1, "min-w-0"], ["id", "doc-preview-dialog-title", 1, "truncate", "text-sm", "font-bold", "text-stone-900", "dark:text-white"], ["target", "_blank", "rel", "noopener noreferrer", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-1.5", "text-xs", "font-semibold", "text-stone-700", "hover:border-emerald-500", "hover:text-emerald-700", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200", 3, "href"], ["type", "button", "autofocus", "", "aria-label", "Close document preview", 1, "inline-flex", "h-8", "w-8", "items-center", "justify-center", "rounded-xl", "border", "border-stone-200", "bg-white", "text-stone-500", "hover:bg-stone-100", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-300", "dark:hover:bg-gray-700", "dark:hover:text-white", 3, "click"], [1, "flex", "flex-1", "items-center", "justify-center", "overflow-auto", "bg-stone-900/5", "p-4", "dark:bg-gray-950"], ["sandbox", "allow-same-origin allow-downloads", 1, "h-[75dvh]", "w-full", "rounded-xl", "border", "border-stone-200", "bg-white", 3, "src", "title"], [1, "max-h-[75dvh]", "w-auto", "rounded-xl", "object-contain", "shadow-md", 3, "src", "alt"]], template: function SmartBusinessCompanyRecordDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, SmartBusinessCompanyRecordDetailComponent_ng_container_0_Template, 24, 8, "ng-container", 1);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      DecimalPipe,
      DatePipe,
      RouterModule,
      RouterLink,
      MatButtonModule,
      MatButton,
      MatIconButton,
      MatChipsModule,
      MatDialogModule,
      MatIconModule,
      MatIcon,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSnackBarModule,
      MatTabsModule,
      ClipboardModule,
      TranslocoModule,
      TranslocoDirective,
      HasStaffPermissionDirective
    ], styles: ['\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n.record-detail-panel[_ngcontent-%COMP%] {\n  overflow: hidden;\n  border-radius: 1.5rem;\n  border-width: 1px;\n  border-color: rgb(231 229 228 / 0.9);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.record-detail-panel[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  background-color: rgb(15 23 42 / 0.5);\n}\n.record-detail-panel[_ngcontent-%COMP%] {\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n}\n.record-detail-panel__header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  border-bottom-width: 1px;\n  --tw-border-opacity: 1;\n  border-color: rgb(245 245 244 / var(--tw-border-opacity, 1));\n  padding-left: 1.25rem;\n  padding-right: 1.25rem;\n  padding-top: 1rem;\n  padding-bottom: 1rem;\n}\n@media (min-width: 960px) {\n  .record-detail-panel__header[_ngcontent-%COMP%] {\n    padding-left: 1.5rem;\n    padding-right: 1.5rem;\n    padding-top: 1.25rem;\n    padding-bottom: 1.25rem;\n  }\n}\n.record-detail-panel__header[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(30 41 59 / var(--tw-border-opacity, 1));\n}\n.record-detail-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.75rem;\n  border-radius: 1rem;\n  border-width: 1px;\n  border-color: rgb(231 229 228 / 0.9);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  padding: 1rem;\n}\n.record-detail-meta[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  background-color: rgb(15 23 42 / 0.5);\n}\n.record-detail-meta[_ngcontent-%COMP%] {\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n}\n.record-detail-code[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  border-radius: 0.5rem;\n  --tw-bg-opacity: 1;\n  background-color: rgb(245 245 244 / var(--tw-bg-opacity, 1));\n  padding-left: 0.625rem;\n  padding-right: 0.625rem;\n  padding-top: 0.25rem;\n  padding-bottom: 0.25rem;\n  font-family:\n    "IBM Plex Mono",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.625rem;\n  font-weight: 600;\n  letter-spacing: 0.025em;\n  --tw-text-opacity: 1;\n  color: rgb(68 64 60 / var(--tw-text-opacity, 1));\n}\n.record-detail-code[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-bg-opacity: 1;\n  background-color: rgb(30 41 59 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(214 211 209 / var(--tw-text-opacity, 1));\n}\n.record-stepper-btn[_ngcontent-%COMP%] {\n  display: flex;\n  width: 100%;\n  align-items: flex-start;\n  gap: 0.75rem;\n  border-radius: 1rem;\n  border-width: 1px;\n  border-color: transparent;\n  padding-left: 0.75rem;\n  padding-right: 0.75rem;\n  padding-top: 0.625rem;\n  padding-bottom: 0.625rem;\n  text-align: left;\n  transition-property:\n    color,\n    background-color,\n    border-color,\n    text-decoration-color,\n    fill,\n    stroke;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 150ms;\n}\n.record-stepper-btn[_ngcontent-%COMP%]:hover {\n  border-color: rgb(231 229 228 / 0.8);\n  background-color: rgb(250 250 249 / 0.9);\n}\n.record-stepper-btn[_ngcontent-%COMP%]:hover:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  background-color: rgb(30 41 59 / 0.5);\n}\n.record-stepper-btn--active[_ngcontent-%COMP%] {\n  --tw-border-opacity: 1;\n  border-color: rgb(214 211 209 / var(--tw-border-opacity, 1));\n  background-color: rgb(245 245 244 / 0.9);\n}\n.record-stepper-btn--active[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(71 85 105 / var(--tw-border-opacity, 1));\n  background-color: rgb(30 41 59 / 0.8);\n}\n.record-stepper-icon--ok[_ngcontent-%COMP%] {\n  --tw-text-opacity: 1;\n  color: rgb(5 150 105 / var(--tw-text-opacity, 1));\n}\n.record-stepper-icon--ok[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(52 211 153 / var(--tw-text-opacity, 1));\n}\n.record-stepper-icon--error[_ngcontent-%COMP%] {\n  --tw-text-opacity: 1;\n  color: rgb(220 38 38 / var(--tw-text-opacity, 1));\n}\n.record-stepper-icon--error[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(248 113 113 / var(--tw-text-opacity, 1));\n}\n.record-stepper-icon--warn[_ngcontent-%COMP%] {\n  --tw-text-opacity: 1;\n  color: rgb(217 119 6 / var(--tw-text-opacity, 1));\n}\n.record-stepper-icon--warn[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(251 191 36 / var(--tw-text-opacity, 1));\n}\n.record-stepper-icon--info[_ngcontent-%COMP%] {\n  --tw-text-opacity: 1;\n  color: rgb(2 132 199 / var(--tw-text-opacity, 1));\n}\n.record-stepper-icon--info[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(56 189 248 / var(--tw-text-opacity, 1));\n}\n.record-stepper-icon--pending[_ngcontent-%COMP%] {\n  --tw-text-opacity: 1;\n  color: rgb(168 162 158 / var(--tw-text-opacity, 1));\n}\n.record-stepper-icon--pending[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(120 113 108 / var(--tw-text-opacity, 1));\n}\n.verdict-card[_ngcontent-%COMP%] {\n  border-radius: 1rem;\n  border-width: 1px;\n  padding: 1.5rem;\n}\n@media (min-width: 960px) {\n  .verdict-card[_ngcontent-%COMP%] {\n    padding: 2rem;\n  }\n}\n.verdict-card--neutral[_ngcontent-%COMP%] {\n  border-color: rgb(231 229 228 / 0.9);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n}\n.verdict-card--neutral[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  background-color: rgb(15 23 42 / 0.4);\n}\n.verdict-card--error[_ngcontent-%COMP%] {\n  border-color: rgb(254 202 202 / 0.8);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n}\n.verdict-card--error[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  border-color: rgb(127 29 29 / 0.4);\n  background-color: rgb(15 23 42 / 0.4);\n}\n.verdict-icon-badge[_ngcontent-%COMP%] {\n  display: flex;\n  height: 3.5rem;\n  width: 3.5rem;\n  flex-shrink: 0;\n  align-items: center;\n  justify-content: center;\n  border-radius: 9999px;\n}\n.verdict-icon-badge[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  font-size: 28px;\n  line-height: 28px;\n}\n.verdict-icon-badge--ok[_ngcontent-%COMP%] {\n  --tw-bg-opacity: 1;\n  background-color: rgb(236 253 245 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(5 150 105 / var(--tw-text-opacity, 1));\n}\n.verdict-icon-badge--ok[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  background-color: rgb(2 44 34 / 0.4);\n  --tw-text-opacity: 1;\n  color: rgb(52 211 153 / var(--tw-text-opacity, 1));\n}\n.verdict-icon-badge--warn[_ngcontent-%COMP%] {\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 251 235 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(217 119 6 / var(--tw-text-opacity, 1));\n}\n.verdict-icon-badge--warn[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  background-color: rgb(69 26 3 / 0.4);\n  --tw-text-opacity: 1;\n  color: rgb(251 191 36 / var(--tw-text-opacity, 1));\n}\n.verdict-icon-badge--error[_ngcontent-%COMP%] {\n  --tw-bg-opacity: 1;\n  background-color: rgb(254 242 242 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(220 38 38 / var(--tw-text-opacity, 1));\n}\n.verdict-icon-badge--error[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  background-color: rgb(69 10 10 / 0.4);\n  --tw-text-opacity: 1;\n  color: rgb(248 113 113 / var(--tw-text-opacity, 1));\n}\n.verdict-icon-badge--pending[_ngcontent-%COMP%] {\n  --tw-bg-opacity: 1;\n  background-color: rgb(245 245 244 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(168 162 158 / var(--tw-text-opacity, 1));\n}\n.verdict-icon-badge--pending[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-bg-opacity: 1;\n  background-color: rgb(30 41 59 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(120 113 108 / var(--tw-text-opacity, 1));\n}\n.verdict-reasons[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 32rem;\n}\n.verdict-reasons[_ngcontent-%COMP%]    > [_ngcontent-%COMP%]:not([hidden])    ~ [_ngcontent-%COMP%]:not([hidden]) {\n  --tw-space-y-reverse: 0;\n  margin-top: calc(0.375rem * calc(1 - var(--tw-space-y-reverse)));\n  margin-bottom: calc(0.375rem * var(--tw-space-y-reverse));\n}\n.verdict-reasons[_ngcontent-%COMP%] {\n  padding-left: 0px;\n  text-align: left;\n  font-size: 0.75rem;\n  --tw-text-opacity: 1;\n  color: rgb(87 83 78 / var(--tw-text-opacity, 1));\n}\n.verdict-reasons[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(168 162 158 / var(--tw-text-opacity, 1));\n}\n.verdict-reasons[_ngcontent-%COMP%] {\n  list-style: none;\n}\n.verdict-reasons[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  position: relative;\n  padding-left: 1rem;\n}\n.verdict-reasons[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  left: 0px;\n  top: 0.55em;\n  height: 0.375rem;\n  width: 0.375rem;\n  border-radius: 9999px;\n  --tw-bg-opacity: 1;\n  background-color: rgb(168 162 158 / var(--tw-bg-opacity, 1));\n}\n.verdict-reasons[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:where(.dark, .dark *)::before {\n  --tw-bg-opacity: 1;\n  background-color: rgb(120 113 108 / var(--tw-bg-opacity, 1));\n}\n.triage-btn[_ngcontent-%COMP%] {\n  display: flex;\n  flex: 1 1 0%;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border-width: 1px;\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  padding-left: 1rem;\n  padding-right: 1rem;\n  padding-top: 0.625rem;\n  padding-bottom: 0.625rem;\n  font-size: 0.75rem;\n  font-weight: 600;\n  transition-property:\n    color,\n    background-color,\n    border-color,\n    text-decoration-color,\n    fill,\n    stroke;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 150ms;\n}\n.triage-btn[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-bg-opacity: 1;\n  background-color: rgb(15 23 42 / var(--tw-bg-opacity, 1));\n}\n.triage-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid transparent;\n  outline-offset: 2px;\n  --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);\n  --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow),\n    var(--tw-ring-shadow),\n    var(--tw-shadow, 0 0 #0000);\n  --tw-ring-offset-width: 1px;\n}\n.triage-btn[_ngcontent-%COMP%]:focus-visible:where(.dark, .dark *) {\n  --tw-ring-offset-color: #020617;\n}\n.triage-btn--ok[_ngcontent-%COMP%] {\n  --tw-border-opacity: 1;\n  border-color: rgb(231 229 228 / var(--tw-border-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(4 120 87 / var(--tw-text-opacity, 1));\n}\n.triage-btn--ok[_ngcontent-%COMP%]:hover {\n  --tw-border-opacity: 1;\n  border-color: rgb(167 243 208 / var(--tw-border-opacity, 1));\n  background-color: rgb(236 253 245 / 0.8);\n}\n.triage-btn--ok[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(52 211 153 / var(--tw-text-opacity, 1));\n}\n.triage-btn--ok[_ngcontent-%COMP%]:hover:where(.dark, .dark *) {\n  border-color: rgb(6 78 59 / 0.6);\n  background-color: rgb(2 44 34 / 0.2);\n}\n.triage-btn--warn[_ngcontent-%COMP%] {\n  --tw-border-opacity: 1;\n  border-color: rgb(231 229 228 / var(--tw-border-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(180 83 9 / var(--tw-text-opacity, 1));\n}\n.triage-btn--warn[_ngcontent-%COMP%]:hover {\n  --tw-border-opacity: 1;\n  border-color: rgb(253 230 138 / var(--tw-border-opacity, 1));\n  background-color: rgb(255 251 235 / 0.8);\n}\n.triage-btn--warn[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(251 191 36 / var(--tw-text-opacity, 1));\n}\n.triage-btn--warn[_ngcontent-%COMP%]:hover:where(.dark, .dark *) {\n  border-color: rgb(120 53 15 / 0.6);\n  background-color: rgb(69 26 3 / 0.2);\n}\n.triage-btn--error[_ngcontent-%COMP%] {\n  --tw-border-opacity: 1;\n  border-color: rgb(231 229 228 / var(--tw-border-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(185 28 28 / var(--tw-text-opacity, 1));\n}\n.triage-btn--error[_ngcontent-%COMP%]:hover {\n  --tw-border-opacity: 1;\n  border-color: rgb(254 202 202 / var(--tw-border-opacity, 1));\n  background-color: rgb(254 242 242 / 0.8);\n}\n.triage-btn--error[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(248 113 113 / var(--tw-text-opacity, 1));\n}\n.triage-btn--error[_ngcontent-%COMP%]:hover:where(.dark, .dark *) {\n  border-color: rgb(127 29 29 / 0.6);\n  background-color: rgb(69 10 10 / 0.2);\n}\n.dev-view[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n}\n.dev-view__header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.75rem;\n  border-radius: 1rem;\n  border-width: 1px;\n  border-color: rgb(231 229 228 / 0.9);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  padding: 1rem;\n}\n.dev-view__header[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  background-color: rgb(15 23 42 / 0.5);\n}\n.dev-view__header[_ngcontent-%COMP%] {\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n}\n.dev-view__title-block[_ngcontent-%COMP%] {\n  min-width: 0px;\n  flex: 1 1 0%;\n}\n.dev-view__card[_ngcontent-%COMP%] {\n  overflow: hidden;\n  border-radius: 1rem;\n  border-width: 1px;\n  border-color: rgb(231 229 228 / 0.9);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.dev-view__card[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  background-color: rgb(15 23 42 / 0.5);\n}\n.dev-view__card-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  border-bottom-width: 1px;\n  --tw-border-opacity: 1;\n  border-color: rgb(245 245 244 / var(--tw-border-opacity, 1));\n  padding-left: 1.25rem;\n  padding-right: 1.25rem;\n  padding-top: 0.75rem;\n  padding-bottom: 0.75rem;\n}\n.dev-view__card-header[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(30 41 59 / var(--tw-border-opacity, 1));\n}\n.dev-view__card-title[_ngcontent-%COMP%] {\n  min-width: 0px;\n  flex: 1 1 0%;\n  font-family:\n    "IBM Plex Mono",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.75rem;\n  font-weight: 600;\n  letter-spacing: -0.025em;\n  --tw-text-opacity: 1;\n  color: rgb(41 37 36 / var(--tw-text-opacity, 1));\n}\n.dev-view__card-title[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(245 245 244 / var(--tw-text-opacity, 1));\n}\n.dev-view__card-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-shrink: 0;\n  align-items: center;\n  gap: 0.125rem;\n}\n.dev-view__copy[_ngcontent-%COMP%] {\n  height: 2rem;\n  width: 2rem;\n  --tw-text-opacity: 1;\n  color: rgb(120 113 108 / var(--tw-text-opacity, 1));\n}\n.dev-view__copy[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(214 211 209 / var(--tw-text-opacity, 1));\n}\n.dev-json[_ngcontent-%COMP%] {\n  margin: 0px;\n  max-height: 420px;\n  overflow: auto;\n  --tw-bg-opacity: 1;\n  background-color: rgb(12 10 9 / var(--tw-bg-opacity, 1));\n  padding: 1rem;\n  font-family:\n    "IBM Plex Mono",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.625rem;\n  line-height: 1.625;\n  --tw-text-opacity: 1;\n  color: rgb(245 245 244 / var(--tw-text-opacity, 1));\n}\n.dev-json[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  background-color: rgb(0 0 0 / 0.6);\n}\n.dev-json[_ngcontent-%COMP%] {\n  white-space: pre;\n  word-break: normal;\n}\n.file-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  min-width: 0;\n}\n.file-stem[_ngcontent-%COMP%] {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.file-ext[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  white-space: nowrap;\n}\n.rep-shared-avatar[_ngcontent-%COMP%] {\n  view-transition-name: rep-avatar;\n}\n.rep-shared-title[_ngcontent-%COMP%] {\n  view-transition-name: rep-title;\n  width: fit-content;\n}\n.kyc-subview-stage[_ngcontent-%COMP%], \n.company-dossier-stage[_ngcontent-%COMP%] {\n  opacity: 1;\n  translate: 0 0;\n  transition: opacity 0.28s cubic-bezier(0.22, 1, 0.36, 1), translate 0.28s cubic-bezier(0.22, 1, 0.36, 1);\n}\n@media (prefers-reduced-motion: reduce) {\n  .kyc-subview-stage[_ngcontent-%COMP%], \n   .company-dossier-stage[_ngcontent-%COMP%] {\n    translate: none;\n    transition-duration: 0.1s;\n  }\n}\n@starting-style {\n  .kyc-subview-stage[_ngcontent-%COMP%] {\n    opacity: 0;\n    translate: 18px 0;\n  }\n  @media (prefers-reduced-motion: reduce) {\n    .kyc-subview-stage[_ngcontent-%COMP%] {\n      translate: none;\n    }\n  }\n  .company-dossier-stage[_ngcontent-%COMP%] {\n    opacity: 0;\n    translate: -14px 0;\n  }\n  @media (prefers-reduced-motion: reduce) {\n    .company-dossier-stage[_ngcontent-%COMP%] {\n      translate: none;\n    }\n  }\n}\ndialog.kyc-modal-dialog[_ngcontent-%COMP%] {\n  margin: auto;\n  padding: 0;\n}\ndialog.kyc-modal-dialog[_ngcontent-%COMP%]:modal {\n  overscroll-behavior: contain;\n}\ndialog.kyc-modal-dialog[_ngcontent-%COMP%]::backdrop {\n  background: rgba(15, 23, 42, 0.55);\n  backdrop-filter: blur(3px);\n  overflow: hidden;\n  overscroll-behavior: contain;\n}\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   dialog.kyc-modal-dialog[_ngcontent-%COMP%]::backdrop, .dark   [_nghost-%COMP%]   dialog.kyc-modal-dialog[_ngcontent-%COMP%]::backdrop {\n  background: rgba(2, 6, 23, 0.75);\n}\n/*# sourceMappingURL=company-record-detail.component.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmartBusinessCompanyRecordDetailComponent, [{
    type: Component,
    args: [{ selector: "company-record-detail", standalone: true, imports: [
      CommonModule,
      RouterModule,
      MatButtonModule,
      MatChipsModule,
      MatDialogModule,
      MatIconModule,
      MatProgressSpinnerModule,
      MatSnackBarModule,
      MatTabsModule,
      ClipboardModule,
      TranslocoModule,
      HasStaffPermissionDirective
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <div class="flex min-h-screen min-w-0 flex-auto flex-col bg-stone-50 dark:bg-gray-950">
        <!-- Top Header -->
        <header class="border-b border-stone-200/90 bg-white px-5 py-5 dark:border-gray-800 dark:bg-gray-900 md:px-8">
            <div class="mx-auto flex w-full max-w-7xl flex-col gap-4">
                <!-- Breadcrumbs -->
                <nav aria-label="Breadcrumb" class="flex flex-wrap items-center text-xs font-medium text-stone-500 dark:text-stone-400">
                    <a routerLink="/smart-business/projects" class="cursor-pointer text-stone-700 hover:underline dark:text-stone-300">
                        SmartBusiness
                    </a>
                    <mat-icon class="icon-size-4 mx-1.5 text-stone-400">chevron_right</mat-icon>
                    <a [routerLink]="['/smart-business/projects', projectId, 'records']" class="cursor-pointer text-stone-700 hover:underline dark:text-stone-300">
                        {{ t('smartBusiness.dossier.breadcrumbRecords') }}
                    </a>
                    <mat-icon class="icon-size-4 mx-1.5 text-stone-400">chevron_right</mat-icon>

                    @if (selectedMember(); as activeRep) {
                        <button
                            type="button"
                            (click)="closeMemberDrawer($event)"
                            class="cursor-pointer text-stone-700 hover:text-emerald-600 hover:underline dark:text-stone-300"
                        >
                            {{ dossier()?.company?.legalName || recordId }}
                        </button>
                        <mat-icon class="icon-size-4 mx-1.5 text-stone-400">chevron_right</mat-icon>
                        <span class="font-semibold text-stone-900 dark:text-white">
                            {{ activeRep.firstName }} {{ activeRep.lastName }}
                        </span>
                        <span class="ml-2 rounded bg-stone-100 px-1.5 py-0.5 font-mono text-[10px] text-stone-500 dark:bg-gray-800 dark:text-stone-400">
                            app-registration/{{ activeRep.kycAppRegistrationId || activeRep._id }}
                        </span>
                    } @else {
                        <span class="font-semibold text-stone-900 dark:text-white">
                            {{ dossier()?.company?.legalName || recordId }}
                        </span>
                    }
                </nav>

                <!-- Context-Aware Title & Action Bar -->
                @if (selectedMember(); as member) {
                    <!-- Representative KYC Sub-View Header -->
                    <div class="flex flex-wrap items-center justify-between gap-4">
                        <div class="flex items-center gap-3.5">
                            <button
                                mat-icon-button
                                type="button"
                                (click)="closeMemberDrawer($event)"
                                aria-label="Back to company dossier"
                                class="shrink-0 rounded-xl border border-stone-200 bg-stone-50 text-stone-700 transition hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-700 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200"
                            >
                                <mat-icon>arrow_back</mat-icon>
                            </button>

                            @if (member.selfieUrl || member.documentFaceUrl) {
                                <img
                                    [src]="member.selfieUrl || member.documentFaceUrl"
                                    [alt]="member.firstName + ' ' + member.lastName"
                                    class="rep-shared-avatar h-12 w-12 shrink-0 rounded-full border-2 border-emerald-500 object-cover shadow-xs"
                                />
                            } @else {
                                <div class="rep-shared-avatar flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-base font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                                    {{ (member.firstName || '?').slice(0, 1) }}
                                </div>
                            }

                            <div>
                                <div class="flex flex-wrap items-center gap-2">
                                    <h1
                                        id="rep-kyc-heading"
                                        tabindex="-1"
                                        class="rep-shared-title text-xl font-bold tracking-tight text-stone-900 focus:outline-none dark:text-white md:text-2xl"
                                    >
                                        {{ member.firstName }} {{ member.lastName }}
                                    </h1>
                                    <span class="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-semibold text-stone-700 dark:bg-gray-800 dark:text-stone-300">
                                        {{ formatMemberRole(member.role) }}
                                    </span>
                                    @if (member.isUBO) {
                                        <span class="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                                            UBO {{ member.ownershipPercentage ? '(' + member.ownershipPercentage + '%)' : '' }}
                                        </span>
                                    }
                                    @if (member.kycStatus === 'COMPLETED') {
                                        <span class="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-400">
                                            {{ t('smartBusiness.common.completed') }}
                                        </span>
                                    } @else if (member.kycStatus === 'NEEDS_MANUAL_VERIFICATION') {
                                        <span class="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-400">
                                            {{ t('smartBusiness.common.manualReview') }}
                                        </span>
                                    } @else if (member.kycStatus === 'FAILED') {
                                        <span class="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-800 dark:bg-red-950/60 dark:text-red-400">
                                            {{ t('smartBusiness.common.failed') }}
                                        </span>
                                    } @else {
                                        <span class="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-800 dark:bg-blue-950/60 dark:text-blue-400">
                                            {{ t('smartBusiness.common.inProgress') }}
                                        </span>
                                    }
                                </div>
                                <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                                    <span class="font-mono font-medium text-stone-700 dark:text-stone-300">{{ member.documentType }} {{ member.documentNumber }}</span>
                                    @if (member.email) {
                                        <span> \u2022 {{ member.email }}</span>
                                    }
                                    @if (member.phone) {
                                        <span> \u2022 {{ member.phone }}</span>
                                    }
                                    <span> \u2022 Company: {{ dossier()?.company?.legalName }}</span>
                                </p>
                            </div>
                        </div>

                        <!-- Representative Actions Bar -->
                        <div class="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                (click)="closeMemberDrawer($event)"
                                class="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 shadow-2xs transition hover:border-stone-300 hover:bg-stone-50 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200"
                            >
                                <mat-icon class="icon-size-4">arrow_back</mat-icon>
                                <span>Back to Company Dossier</span>
                            </button>

                            <button
                                type="button"
                                (click)="resendInvite(member)"
                                class="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 shadow-2xs transition hover:border-emerald-500 hover:text-emerald-700 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200"
                            >
                                <mat-icon class="icon-size-4">send</mat-icon>
                                <span>Resend KYC Link</span>
                            </button>

                            <button
                                type="button"
                                (click)="copyInviteUrl(member)"
                                class="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-2xs transition hover:bg-emerald-700"
                            >
                                <mat-icon class="icon-size-4">content_copy</mat-icon>
                                <span>Copy Direct KYC Link</span>
                            </button>
                        </div>
                    </div>
                } @else {
                    <!-- Company Dossier Main Header -->
                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <div class="flex items-center gap-3">
                            <button mat-icon-button (click)="returnToRecords()" class="shrink-0 text-stone-600 dark:text-stone-300">
                                <mat-icon>arrow_back</mat-icon>
                            </button>
                            <div>
                                <div class="flex items-center gap-2">
                                    <h1
                                        id="company-dossier-heading"
                                        tabindex="-1"
                                        class="text-xl font-bold tracking-tight text-stone-900 focus:outline-none dark:text-white md:text-2xl"
                                    >
                                        {{ dossier()?.company?.legalName }}
                                    </h1>
                                    @if (dossier()?.status === 'COMPLETED') {
                                        <span class="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-400">
                                            {{ t('smartBusiness.common.verified') }}
                                        </span>
                                    } @else if (dossier()?.status === 'NEEDS_MANUAL_REVIEW') {
                                        <span class="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-400">
                                            {{ t('smartBusiness.common.manualReview') }}
                                        </span>
                                    } @else if (dossier()?.status === 'REJECTED') {
                                        <span class="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-800 dark:bg-red-950/60 dark:text-red-400">
                                            {{ t('smartBusiness.common.rejected') }}
                                        </span>
                                    } @else {
                                        <span class="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-800 dark:bg-blue-950/60 dark:text-blue-400">
                                            {{ t('smartBusiness.common.inProgress') }}
                                        </span>
                                    }
                                </div>
                                <p class="text-xs text-stone-500 dark:text-stone-400">
                                    {{ t('smartBusiness.dossier.taxIdLabel') }}: {{ dossier()?.company?.taxId }}{{ dossier()?.company?.checkDigit ? '-' + dossier()?.company?.checkDigit : '' }} \u2022 {{ t('smartBusiness.dossier.typeLabel') }}: {{ dossier()?.company?.entityType }} \u2022 {{ t('smartBusiness.dossier.registeredAt') }}: {{ (dossier()?.updatedAt || dossier()?.createdAt) | date:'medium' }}
                                </p>
                            </div>
                        </div>

                        <!-- Compliance Actions Bar -->
                        <div *hasStaffPermission="'smartBusinessRecords.approve'" class="flex items-center gap-2">
                            <button
                                mat-stroked-button
                                type="button"
                                (click)="requestResubmission()"
                                class="rounded-xl border-amber-300 text-amber-800 hover:bg-amber-50 dark:border-amber-700 dark:text-amber-300"
                            >
                                <mat-icon class="icon-size-4 mr-1">history_edu</mat-icon>
                                <span class="text-xs">{{ t('smartBusiness.dossier.requestResubmission') }}</span>
                            </button>

                            <button
                                mat-stroked-button
                                type="button"
                                (click)="rejectDossier()"
                                class="rounded-xl border-red-300 text-red-700 hover:bg-red-50 dark:border-red-800 dark:text-red-400"
                            >
                                <mat-icon class="icon-size-4 mr-1">block</mat-icon>
                                <span class="text-xs">{{ t('smartBusiness.dossier.reject') }}</span>
                            </button>

                            <button
                                mat-flat-button
                                type="button"
                                (click)="approveDossier()"
                                class="rounded-xl bg-emerald-600 text-white hover:bg-emerald-700"
                            >
                                <mat-icon class="icon-size-4 mr-1">check_circle</mat-icon>
                                <span class="text-xs">{{ t('smartBusiness.dossier.approveDossier') }}</span>
                            </button>
                        </div>
                    </div>
                }
            </div>
        </header>

        <!-- Main Content -->
        <main class="flex flex-auto flex-col px-5 py-6 md:px-8">
            <div class="mx-auto flex w-full max-w-7xl flex-col gap-6">
                @if (loading()) {
                    <div class="flex flex-1 items-center justify-center py-24">
                        <mat-spinner diameter="40"></mat-spinner>
                    </div>
                } @else {
                    @if (selectedMember(); as member) {
                        <!-- ===================================================================== -->
                        <!-- IN-SCREEN SUB-VIEW: REPRESENTATIVE KYC & BIOMETRIC DOSSIER            -->
                        <!-- URL: .../records/:recordId/app-registration/:appRegistrationId        -->
                        <!-- ===================================================================== -->
                    <section class="kyc-subview-stage flex flex-col gap-6">
                        <!-- 4-Column Verification Telemetry Strip -->
                        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 text-xs">
                            <div class="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-xs dark:border-gray-800 dark:bg-gray-900/50">
                                <div class="flex items-center justify-between text-stone-400">
                                    <span class="text-[11px] font-medium uppercase tracking-wider">KYC Session Status</span>
                                    <mat-icon class="icon-size-4 text-blue-600 dark:text-blue-400">verified_user</mat-icon>
                                </div>
                                <p class="mt-1.5 text-sm font-bold text-stone-900 dark:text-white">
                                    {{ member.kycStatus }} \u2022 {{ formatKycStep(member.currentStep || member.kycCurrentStep) }}
                                </p>
                                <p class="mt-0.5 font-mono text-[10px] text-stone-400">
                                    ID: {{ member.kycAppRegistrationId || member._id }}
                                </p>
                            </div>

                            <div class="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-xs dark:border-gray-800 dark:bg-gray-900/50">
                                <div class="flex items-center justify-between text-stone-400">
                                    <span class="text-[11px] font-medium uppercase tracking-wider">ID Document Scan</span>
                                    <mat-icon class="icon-size-4 text-emerald-600 dark:text-emerald-400">badge</mat-icon>
                                </div>
                                <p
                                    class="mt-1.5 text-sm font-bold"
                                    [ngClass]="(member.documentFrontUrl || member.documentUrl || member.documentValidation) ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'"
                                >
                                    {{ (member.documentFrontUrl || member.documentUrl || member.documentValidation) ? (member.documentValidation?.status || 'CAPTURED') : 'AWAITING UPLOAD' }}
                                </p>
                                <p class="mt-0.5 text-[11px] text-stone-500 dark:text-stone-400">
                                    {{ (member.documentFrontUrl || member.documentUrl) && member.documentBackUrl ? 'Front & Back sides captured' : (member.documentFrontUrl || member.documentUrl) ? 'Front side captured' : 'Pending document capture' }}
                                </p>
                            </div>

                            <div class="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-xs dark:border-gray-800 dark:bg-gray-900/50">
                                <div class="flex items-center justify-between text-stone-400">
                                    <span class="text-[11px] font-medium uppercase tracking-wider">AI Document Classification</span>
                                    <mat-icon class="icon-size-4 text-emerald-600 dark:text-emerald-400">document_scanner</mat-icon>
                                </div>
                                <p class="mt-1.5 text-sm font-bold text-stone-900 dark:text-white">
                                    {{ member.documentValidation?.OCRExtraction?.documentClassification?.documentType || member.documentValidation?.documentType || member.documentType || '\u2014' }}
                                </p>
                                <p class="mt-0.5 text-[11px] text-stone-500 dark:text-stone-400">
                                    {{ member.documentValidation?.country || dossier()?.company?.country || 'CO' }} \u2022 Official Government ID
                                </p>
                            </div>

                            <div class="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-xs dark:border-gray-800 dark:bg-gray-900/50">
                                <div class="flex items-center justify-between text-stone-400">
                                    <span class="text-[11px] font-medium uppercase tracking-wider">Biometric Liveness & Match</span>
                                    <mat-icon class="icon-size-4 text-emerald-600 dark:text-emerald-400">face</mat-icon>
                                </div>
                                @if (member.livenessScore) {
                                    @let memberBioFailed = member.kycStatus === 'FAILED' || member.kycStatus === 'REJECTED';
                                    <p
                                        class="mt-1.5 font-mono text-sm font-bold"
                                        [ngClass]="memberBioFailed ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'"
                                    >
                                        Liveness {{ (member.livenessScore > 1 ? member.livenessScore : member.livenessScore * 100) | number:'1.0-1' }}%
                                    </p>
                                    <p class="mt-0.5 text-[11px] text-stone-500 dark:text-stone-400">
                                        Face Match: {{ member.faceCompareScore ? ((member.faceCompareScore > 1 ? member.faceCompareScore : member.faceCompareScore * 100) | number:'1.0-1') + '%' : (memberBioFailed ? 'Failed' : 'Verified') }}
                                    </p>
                                } @else {
                                    <p class="mt-1.5 text-sm font-semibold text-stone-600 dark:text-stone-300">
                                        Pending Liveness Selfie
                                    </p>
                                    <p class="mt-0.5 text-[11px] text-stone-400">
                                        Awaiting 3D biometric selfie step
                                    </p>
                                }
                            </div>
                        </div>

                        <!-- Main 12-Col Inspection Workspace -->
                        <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
                            <!-- Left Column (7 cols): Captured Identity Document & Biometric Photos -->
                            <div class="flex flex-col gap-6 rounded-2xl border border-stone-200/90 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900/40 lg:col-span-7">
                                <header class="flex items-center justify-between border-b border-stone-100 pb-3 dark:border-gray-800">
                                    <div class="flex items-center gap-2">
                                        <mat-icon class="text-emerald-600 dark:text-emerald-400">photo_library</mat-icon>
                                        <div>
                                            <h2 class="text-base font-semibold text-stone-900 dark:text-white">
                                                Captured Identity Document & Biometric Photos
                                            </h2>
                                            <p class="text-xs text-stone-500 dark:text-stone-400">
                                                Click any image to inspect in full resolution.
                                            </p>
                                        </div>
                                    </div>
                                </header>

                                <!-- Front & Back ID Document Cards -->
                                <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <!-- Front of ID -->
                                    <div class="flex flex-col justify-between rounded-xl border border-stone-200 bg-stone-50/70 p-3.5 dark:border-gray-800 dark:bg-gray-800/40">
                                        @if (member.documentFrontUrl || member.documentUrl || member.documentValidation?.url; as frontSrc) {
                                            <div class="mb-2.5 flex items-center justify-between">
                                                <span class="text-xs font-semibold text-stone-800 dark:text-stone-200">Front of ID Document</span>
                                                <div class="flex items-center gap-2">
                                                    <button
                                                        type="button"
                                                        (click)="openImagePreview(frontSrc, 'Front of Identity Document', member.firstName + ' ' + member.lastName)"
                                                        class="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-emerald-700 shadow-2xs transition hover:border-emerald-500 dark:border-gray-700 dark:bg-gray-900 dark:text-emerald-400"
                                                    >
                                                        <mat-icon class="icon-size-3.5">zoom_in</mat-icon>
                                                        <span>Zoom</span>
                                                    </button>
                                                    <a
                                                        [href]="frontSrc"
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        class="inline-flex h-6 w-6 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-500 hover:border-emerald-500 hover:text-emerald-700 dark:border-gray-700 dark:bg-gray-900"
                                                        title="Open front image in new tab"
                                                    >
                                                        <mat-icon class="icon-size-3.5">open_in_new</mat-icon>
                                                    </a>
                                                </div>
                                            </div>
                                            <img
                                                [src]="frontSrc"
                                                alt="Front of Identity Document"
                                                (click)="openImagePreview(frontSrc, 'Front of Identity Document', member.firstName + ' ' + member.lastName)"
                                                class="h-52 w-full cursor-zoom-in rounded-lg border border-stone-200 bg-white object-contain p-1.5 shadow-2xs transition hover:border-emerald-400 dark:border-gray-700 dark:bg-gray-900"
                                            />
                                        } @else {
                                            <div class="mb-2.5 flex items-center justify-between">
                                                <span class="text-xs font-semibold text-stone-800 dark:text-stone-200">Front of ID Document</span>
                                            </div>
                                            <div class="flex h-52 flex-col items-center justify-center rounded-lg border border-dashed border-stone-200 text-stone-400 dark:border-gray-700">
                                                <mat-icon class="icon-size-6">badge</mat-icon>
                                                <span class="mt-1 text-[11px]">Front photo not uploaded yet</span>
                                            </div>
                                        }
                                    </div>

                                    <!-- Back of ID -->
                                    <div class="flex flex-col justify-between rounded-xl border border-stone-200 bg-stone-50/70 p-3.5 dark:border-gray-800 dark:bg-gray-800/40">
                                        @if (member.documentBackUrl || member.documentValidation?.backUrl; as backSrc) {
                                            <div class="mb-2.5 flex items-center justify-between">
                                                <span class="text-xs font-semibold text-stone-800 dark:text-stone-200">Back of ID Document</span>
                                                <div class="flex items-center gap-2">
                                                    <button
                                                        type="button"
                                                        (click)="openImagePreview(backSrc, 'Back of Identity Document', member.firstName + ' ' + member.lastName)"
                                                        class="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-emerald-700 shadow-2xs transition hover:border-emerald-500 dark:border-gray-700 dark:bg-gray-900 dark:text-emerald-400"
                                                    >
                                                        <mat-icon class="icon-size-3.5">zoom_in</mat-icon>
                                                        <span>Zoom</span>
                                                    </button>
                                                    <a
                                                        [href]="backSrc"
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        class="inline-flex h-6 w-6 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-500 hover:border-emerald-500 hover:text-emerald-700 dark:border-gray-700 dark:bg-gray-900"
                                                        title="Open back image in new tab"
                                                    >
                                                        <mat-icon class="icon-size-3.5">open_in_new</mat-icon>
                                                    </a>
                                                </div>
                                            </div>
                                            <img
                                                [src]="backSrc"
                                                alt="Back of Identity Document"
                                                (click)="openImagePreview(backSrc, 'Back of Identity Document', member.firstName + ' ' + member.lastName)"
                                                class="h-52 w-full cursor-zoom-in rounded-lg border border-stone-200 bg-white object-contain p-1.5 shadow-2xs transition hover:border-emerald-400 dark:border-gray-700 dark:bg-gray-900"
                                            />
                                        } @else {
                                            <div class="mb-2.5 flex items-center justify-between">
                                                <span class="text-xs font-semibold text-stone-800 dark:text-stone-200">Back of ID Document</span>
                                            </div>
                                            <div class="flex h-52 flex-col items-center justify-center rounded-lg border border-dashed border-stone-200 text-stone-400 dark:border-gray-700">
                                                <mat-icon class="icon-size-6">credit_card</mat-icon>
                                                <span class="mt-1 text-[11px]">Back photo not uploaded yet</span>
                                            </div>
                                        }
                                    </div>
                                </div>

                                <!-- Cropped Portrait vs Liveness Selfie Comparison -->
                                <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-gray-800 dark:bg-gray-800/40">
                                    <div class="mb-3 flex items-center justify-between">
                                        <span class="text-xs font-semibold text-stone-800 dark:text-stone-200">
                                            Biometric Portrait Comparison (ID Document Crop vs Live Selfie)
                                        </span>
                                        @if (member.faceCompareScore) {
                                            <span
                                                class="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold"
                                                [ngClass]="
                                                    member.kycStatus === 'FAILED' || member.kycStatus === 'REJECTED'
                                                        ? 'bg-red-100 text-red-800 dark:bg-red-950/70 dark:text-red-300'
                                                        : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                                                "
                                            >
                                                Similarity: {{ (member.faceCompareScore > 1 ? member.faceCompareScore : member.faceCompareScore * 100) | number:'1.0-1' }}%
                                            </span>
                                        }
                                    </div>

                                    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div class="flex flex-col items-center justify-center rounded-xl border border-stone-200 bg-white p-3 dark:border-gray-700 dark:bg-gray-900">
                                            @if (member.documentFaceUrl) {
                                                <img
                                                    [src]="member.documentFaceUrl"
                                                    alt="ID Cropped Portrait"
                                                    (click)="openImagePreview(member.documentFaceUrl, 'ID Document Portrait Crop', member.firstName + ' ' + member.lastName)"
                                                    class="h-36 w-auto cursor-zoom-in rounded-lg object-contain shadow-2xs"
                                                />
                                                <span class="mt-2 text-[11px] font-semibold text-stone-600 dark:text-stone-300">Cropped ID Portrait</span>
                                            } @else {
                                                <div class="flex h-36 flex-col items-center justify-center text-stone-300">
                                                    <mat-icon class="icon-size-7">account_box</mat-icon>
                                                    <span class="mt-1 text-[11px] text-stone-400">No ID Crop Available</span>
                                                </div>
                                            }
                                        </div>

                                        <div class="flex flex-col items-center justify-center rounded-xl border border-stone-200 bg-white p-3 dark:border-gray-700 dark:bg-gray-900">
                                            @if (member.selfieUrl) {
                                                <img
                                                    [src]="member.selfieUrl"
                                                    alt="Biometric Liveness Selfie"
                                                    (click)="openImagePreview(member.selfieUrl, 'Biometric Liveness Selfie', member.firstName + ' ' + member.lastName)"
                                                    class="h-36 w-auto cursor-zoom-in rounded-lg object-contain shadow-2xs"
                                                />
                                                <span class="mt-2 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">Live Biometric Selfie</span>
                                            } @else {
                                                <div class="flex h-36 flex-col items-center justify-center text-stone-300">
                                                    <mat-icon class="icon-size-7">camera_front</mat-icon>
                                                    <span class="mt-1 text-[11px] text-stone-400">Selfie Pending Capture</span>
                                                </div>
                                            }
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Right Column (5 cols): Extracted Identity Document Data (OCR) -->
                            <div class="flex flex-col gap-5 rounded-2xl border border-stone-200/90 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900/40 lg:col-span-5">
                                <header class="flex items-center justify-between border-b border-stone-100 pb-3 dark:border-gray-800">
                                    <div class="flex items-center gap-2">
                                        <mat-icon class="text-emerald-600 dark:text-emerald-400">document_scanner</mat-icon>
                                        <div>
                                            <h2 class="text-base font-semibold text-stone-900 dark:text-white">
                                                Extracted Identity Document Data (OCR)
                                            </h2>
                                            <p class="text-xs text-stone-500 dark:text-stone-400">
                                                Automated computer vision extraction from the scanned ID document.
                                            </p>
                                        </div>
                                    </div>
                                </header>

                                <!-- Declared vs Extracted Cross-Check Box -->
                                <div class="rounded-xl border border-stone-200/80 bg-stone-50 p-3.5 text-xs dark:border-gray-800 dark:bg-gray-800/40">
                                    <div class="flex items-center justify-between">
                                        <span class="text-[11px] font-semibold uppercase tracking-wider text-stone-400">Declared vs OCR Cross-Check</span>
                                        @if (member.documentValidation?.namesMatch === true) {
                                            <span class="rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">MATCH</span>
                                        } @else if (member.documentValidation?.OCRExtraction) {
                                            <span class="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">EXTRACTED</span>
                                        }
                                    </div>
                                    <div class="mt-2 grid grid-cols-2 gap-3 border-t border-stone-200/70 pt-2.5 dark:border-gray-700">
                                        <div>
                                            <span class="text-[10px] text-stone-400">Declared Representative</span>
                                            <p class="font-semibold text-stone-900 dark:text-white">{{ member.firstName }} {{ member.lastName }}</p>
                                            <p class="font-mono text-[11px] text-stone-500 dark:text-stone-400">{{ member.documentType }} {{ member.documentNumber }}</p>
                                        </div>
                                        <div>
                                            <span class="text-[10px] text-stone-400">Scanned ID Document (OCR)</span>
                                            <p class="font-semibold text-stone-900 dark:text-white">
                                                {{ member.documentValidation?.OCRExtraction?.fullName || ((member.documentValidation?.OCRExtraction?.firstName || '') + ' ' + (member.documentValidation?.OCRExtraction?.lastName || '')).trim() || '\u2014' }}
                                            </p>
                                            <p class="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                                                {{ member.documentValidation?.documentType || member.documentType }} {{ ((member.documentValidation?.OCRExtraction?.documentNumber || member.documentValidation?.documentNumber || '\u2014') + '').split('|')[0] }}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                @if (memberOcrEntries(member); as entries) {
                                    @if (entries.length) {
                                        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                                            @for (item of entries; track item.label) {
                                                <div class="rounded-xl border border-stone-200/80 bg-stone-50/70 p-3 dark:border-gray-800 dark:bg-gray-800/40">
                                                    <span class="text-[11px] text-stone-400">{{ item.label }}</span>
                                                    <p class="mt-0.5 font-semibold text-stone-900 dark:text-white">{{ item.value }}</p>
                                                </div>
                                            }
                                        </div>
                                    } @else {
                                        <div class="rounded-xl border border-dashed border-stone-200 p-8 text-center text-xs text-stone-400 dark:border-gray-800">
                                            No OCR fields extracted yet for this representative. Use the actions above to resend or copy their direct KYC verification link.
                                        </div>
                                    }
                                }
                            </div>
                        </div>
                    </section>
                } @else if (dossier()) {
                    <!-- ===================================================================== -->
                    <!-- MAIN VIEW: COMPANY DOSSIER                                            -->
                    <!-- URL: .../records/:recordId                                            -->
                    <!-- ===================================================================== -->
                    <section class="company-dossier-stage flex flex-col gap-6">
                        <!-- Grid: Company Info + Official Registry Validation Status -->
                        <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
                            <!-- Left: Company Profile & Fiscal Intake (7 cols) -->
                            <div class="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900/40 lg:col-span-7">
                                <header class="mb-4 flex items-center justify-between">
                                    <div class="flex items-center gap-2">
                                        <mat-icon class="text-emerald-600 dark:text-emerald-400">domain</mat-icon>
                                        <h2 class="text-base font-semibold text-stone-900 dark:text-white">{{ t('smartBusiness.dossier.corporateProfileTitle') }}</h2>
                                    </div>
                                    <span class="font-mono text-xs text-stone-400">ID: {{ dossier()?._id }}</span>
                                </header>

                                <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs">
                                    <div class="rounded-xl bg-stone-50 p-3 dark:bg-gray-800/40">
                                        <span class="text-stone-400">{{ t('smartBusiness.dossier.legalName') }}</span>
                                        <p class="mt-0.5 font-semibold text-stone-900 dark:text-white">{{ dossier()?.company?.legalName }}</p>
                                    </div>

                                    <div class="rounded-xl bg-stone-50 p-3 dark:bg-gray-800/40">
                                        <span class="text-stone-400">{{ t('smartBusiness.dossier.commercialName') }}</span>
                                        <p class="mt-0.5 font-semibold text-stone-900 dark:text-white">{{ dossier()?.company?.commercialName || '\u2014' }}</p>
                                    </div>

                                    <div class="rounded-xl bg-stone-50 p-3 dark:bg-gray-800/40">
                                        <span class="text-stone-400">{{ t('smartBusiness.dossier.taxIdFull') }}</span>
                                        <p class="mt-0.5 font-mono font-semibold text-stone-900 dark:text-white">{{ dossier()?.company?.taxId }}{{ dossier()?.company?.checkDigit ? '-' + dossier()?.company?.checkDigit : '' }}</p>
                                    </div>

                                    <div class="rounded-xl bg-stone-50 p-3 dark:bg-gray-800/40">
                                        <span class="text-stone-400">{{ t('smartBusiness.dossier.entityType') }}</span>
                                        <p class="mt-0.5 font-semibold text-stone-900 dark:text-white">{{ dossier()?.company?.entityType }} ({{ dossier()?.company?.country }})</p>
                                    </div>

                                    <div class="rounded-xl bg-stone-50 p-3 dark:bg-gray-800/40 sm:col-span-2">
                                        <span class="text-stone-400">{{ t('smartBusiness.dossier.registeredAddress') }}</span>
                                        <p class="mt-0.5 font-semibold text-stone-900 dark:text-white">{{ dossier()?.company?.address }}</p>
                                    </div>

                                    <div class="rounded-xl bg-stone-50 p-3 dark:bg-gray-800/40">
                                        <span class="text-stone-400">{{ t('smartBusiness.dossier.corporateEmail') }}</span>
                                        <p class="mt-0.5 font-semibold text-stone-900 dark:text-white">{{ dossier()?.company?.email }}</p>
                                    </div>

                                    <div class="rounded-xl bg-stone-50 p-3 dark:bg-gray-800/40">
                                        <span class="text-stone-400">{{ t('smartBusiness.dossier.corporatePhone') }}</span>
                                        <p class="mt-0.5 font-semibold text-stone-900 dark:text-white">{{ dossier()?.company?.phone }}</p>
                                    </div>
                                </div>
                            </div>

                            <!-- Right: Official Registry Validations & Risk Assessment (5 cols) -->
                            <div class="flex flex-col gap-4 lg:col-span-5">
                                <!-- Official Registry Checks -->
                                <div class="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900/40">
                                    <header class="mb-3 flex items-center justify-between">
                                        <div class="flex items-center gap-2">
                                            <mat-icon class="text-blue-600 dark:text-blue-400">verified</mat-icon>
                                            <h3 class="text-sm font-semibold text-stone-900 dark:text-white">{{ t('smartBusiness.dossier.officialChecksTitle') }}</h3>
                                        </div>
                                        <span class="rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">{{ t('smartBusiness.dossier.onlineBadge') }}</span>
                                    </header>

                                    <div class="flex flex-col divide-y divide-stone-100 text-xs dark:divide-gray-800">
                                        <div class="flex items-center justify-between py-2">
                                            <span class="text-stone-500 dark:text-stone-400">{{ t('smartBusiness.dossier.taxRegistry') }}</span>
                                            <span class="font-semibold text-emerald-600 dark:text-emerald-400">{{ dossier()?.officialRegistryChecks?.dianStatus || 'ACTIVO' }}</span>
                                        </div>
                                        <div class="flex items-center justify-between py-2">
                                            <span class="text-stone-500 dark:text-stone-400">{{ t('smartBusiness.dossier.mercantileRegistry') }}</span>
                                            <span class="font-semibold text-emerald-600 dark:text-emerald-400">{{ dossier()?.officialRegistryChecks?.ruesStatus || 'ACTIVO / RENOVADO' }}</span>
                                        </div>
                                        <div class="flex items-center justify-between py-2">
                                            <span class="text-stone-500 dark:text-stone-400">{{ t('smartBusiness.dossier.sanctionsLists') }}</span>
                                            <span class="font-semibold text-emerald-600 dark:text-emerald-400">{{ t('smartBusiness.dossier.cleanZeroMatches') }}</span>
                                        </div>
                                        <div class="flex items-center justify-between py-2">
                                            <span class="text-stone-500 dark:text-stone-400">{{ t('smartBusiness.dossier.pepLabel') }}</span>
                                            <span class="font-semibold text-stone-700 dark:text-stone-300">
                                                {{ dossier()?.officialRegistryChecks?.sanctionsScreening?.pepMatches ? t('smartBusiness.dossier.oneAlert') : t('smartBusiness.dossier.zeroMatches') }}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <!-- Risk Card -->
                                <div class="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900/40">
                                    <div class="flex items-center justify-between">
                                        <span class="text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wider">{{ t('smartBusiness.dossier.riskAssessmentTitle') }}</span>
                                        <span
                                            class="rounded-full px-2.5 py-0.5 text-xs font-bold"
                                            [ngClass]="{
                                                'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300':
                                                    dossier()?.riskAssessment?.score === 'LOW',
                                                'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300':
                                                    dossier()?.riskAssessment?.score === 'MEDIUM',
                                                'bg-red-100 text-red-800 dark:bg-red-950/70 dark:text-red-300':
                                                    dossier()?.riskAssessment?.score === 'HIGH'
                                            }"
                                        >
                                            {{ t('smartBusiness.dossier.riskPrefix') }} {{ dossier()?.riskAssessment?.score || t('smartBusiness.common.low') }}
                                        </span>
                                    </div>

                                    <ul class="mt-3 flex flex-col gap-1 text-xs text-stone-600 dark:text-stone-300">
                                        @for (reason of dossier()?.riskAssessment?.reasons || []; track reason) {
                                            <li class="flex items-center gap-1.5">
                                                <mat-icon class="icon-size-3.5 text-emerald-500">check</mat-icon>
                                                <span>{{ reason }}</span>
                                            </li>
                                        }
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <!-- Section: Corporate Documents & Inline Viewer + OCR Analysis -->
                        <div class="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900/40">
                            <header class="mb-4 flex flex-wrap items-center justify-between gap-2">
                                <div>
                                    <div class="flex items-center gap-2">
                                        <mat-icon class="text-emerald-600 dark:text-emerald-400">document_scanner</mat-icon>
                                        <h2 class="text-base font-semibold text-stone-900 dark:text-white">
                                            {{ t('smartBusiness.dossier.docsAndOcrTitle') }}
                                        </h2>
                                    </div>
                                    <p class="text-xs text-stone-500 dark:text-stone-400">
                                        {{ t('smartBusiness.dossier.docsAndOcrSubtitle') }}
                                    </p>
                                </div>
                                <span class="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700 dark:bg-gray-800 dark:text-stone-300">
                                    {{ dossier()?.documents?.length || 0 }} {{ (dossier()?.documents?.length === 1) ? 'Document' : 'Documents' }}
                                </span>
                            </header>

                            <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
                                <!-- Documents List (5 cols) -->
                                <div class="flex flex-col gap-3 lg:col-span-5">
                                    @for (doc of dossier()?.documents; track doc._id) {
                                        <div
                                            role="button"
                                            tabindex="0"
                                            (click)="selectDocument(doc)"
                                            (keydown.enter)="selectDocument(doc)"
                                            (keydown.space)="selectDocument(doc); $event.preventDefault()"
                                            class="group flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-3.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                                            [ngClass]="selectedDocument()?._id === doc._id ? 'border-emerald-600 bg-emerald-50/70 shadow-xs dark:bg-emerald-950/50' : 'border-stone-200 hover:border-stone-300 hover:bg-stone-50/60 dark:border-gray-800 dark:hover:bg-gray-800/40'"
                                        >
                                            <div class="flex min-w-0 flex-1 items-start gap-2.5">
                                                <div
                                                    class="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors"
                                                    [ngClass]="selectedDocument()?._id === doc._id ? 'border-emerald-200 bg-white text-emerald-600 dark:border-emerald-800 dark:bg-gray-900' : 'border-stone-200/80 bg-stone-50 text-stone-500 dark:border-gray-700 dark:bg-gray-800'"
                                                >
                                                    <mat-icon class="icon-size-5">{{ isImageDocument(doc) ? 'image' : 'picture_as_pdf' }}</mat-icon>
                                                </div>
                                                <div class="min-w-0 flex-1">
                                                    <!-- Single-line middle-safe overflow preserving file extension -->
                                                    <div class="file-row text-xs font-semibold text-stone-900 dark:text-white" [title]="doc.filename">
                                                        <span class="file-stem">{{ fileBaseName(doc.filename) }}</span>
                                                        <span class="file-ext">{{ fileExtension(doc.filename) }}</span>
                                                    </div>
                                                    <p class="mt-0.5 text-[11px] font-medium text-stone-600 dark:text-stone-300">
                                                        {{ formatDocCategory(doc.category) }}
                                                    </p>
                                                    <p class="mt-0.5 text-[10px] text-stone-400">
                                                        {{ t('smartBusiness.dossier.uploadedLabel') }}: {{ doc.uploadedAt | date:'short' }}
                                                    </p>
                                                </div>
                                            </div>

                                            <div class="flex shrink-0 flex-col items-end gap-2">
                                                <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300">
                                                    {{ doc.status }}
                                                </span>
                                                @if (doc.fileUrl) {
                                                    <div class="flex items-center gap-1">
                                                        <button
                                                            type="button"
                                                            (click)="openDocumentPreview(doc, $event)"
                                                            class="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2 py-1 text-[10px] font-semibold text-stone-700 shadow-2xs transition hover:border-emerald-500 hover:text-emerald-700 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200"
                                                            title="Expand document preview"
                                                        >
                                                            <mat-icon class="icon-size-3.5">fullscreen</mat-icon>
                                                            <span>Preview</span>
                                                        </button>
                                                        <a
                                                            [href]="doc.fileUrl"
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            (click)="$event.stopPropagation()"
                                                            class="inline-flex h-6 w-6 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 transition hover:border-emerald-500 hover:text-emerald-700 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-300"
                                                            title="Open document in new tab"
                                                        >
                                                            <mat-icon class="icon-size-3.5">open_in_new</mat-icon>
                                                        </a>
                                                    </div>
                                                }
                                            </div>
                                        </div>
                                    } @empty {
                                        <div class="flex flex-col items-center justify-center rounded-xl border border-dashed border-stone-200 py-12 text-center dark:border-gray-800">
                                            <mat-icon class="icon-size-8 text-stone-300">folder_off</mat-icon>
                                            <p class="mt-2 text-xs font-medium text-stone-500 dark:text-stone-400">No corporate documents uploaded yet.</p>
                                        </div>
                                    }
                                </div>

                                <!-- Inline Document Preview + OCR Data Viewer (7 cols) -->
                                <div class="flex flex-col gap-4 rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-gray-800 dark:bg-gray-800/40 lg:col-span-7">
                                    @if (selectedDocument(); as doc) {
                                        <!-- Document Toolbar -->
                                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3 dark:border-gray-700">
                                            <div class="min-w-0 flex-1">
                                                <div class="flex items-center gap-2">
                                                    <mat-icon class="icon-size-4 shrink-0 text-emerald-600 dark:text-emerald-400">
                                                        {{ isImageDocument(doc) ? 'image' : 'description' }}
                                                    </mat-icon>
                                                    <span class="truncate text-xs font-bold text-stone-900 dark:text-white" [title]="doc.filename">
                                                        {{ doc.filename }}
                                                    </span>
                                                </div>
                                                <p class="mt-0.5 text-[11px] text-stone-500 dark:text-stone-400">
                                                    {{ formatDocCategory(doc.category) }} \u2022 {{ doc.uploadedAt | date:'medium' }}
                                                </p>
                                            </div>

                                            @if (doc.fileUrl) {
                                                <div class="flex flex-wrap items-center gap-1.5">
                                                    <button
                                                        type="button"
                                                        (click)="openDocumentPreview(doc, $event)"
                                                        class="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-700 shadow-2xs transition hover:border-emerald-500 hover:text-emerald-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200"
                                                    >
                                                        <mat-icon class="icon-size-4">open_in_full</mat-icon>
                                                        <span>Expand</span>
                                                    </button>
                                                    <a
                                                        [href]="doc.fileUrl"
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        class="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-700 shadow-2xs transition hover:border-emerald-500 hover:text-emerald-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200"
                                                    >
                                                        <mat-icon class="icon-size-4">open_in_new</mat-icon>
                                                        <span>Open Tab</span>
                                                    </a>
                                                    <a
                                                        [href]="doc.fileUrl"
                                                        [attr.download]="doc.filename"
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        class="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white shadow-2xs transition hover:bg-emerald-700"
                                                    >
                                                        <mat-icon class="icon-size-4">download</mat-icon>
                                                        <span>Download</span>
                                                    </a>
                                                </div>
                                            }
                                        </div>

                                        <!-- Live Inline File Preview -->
                                        @if (doc.fileUrl) {
                                            <div class="overflow-hidden rounded-xl border border-stone-200/90 bg-stone-900/5 dark:border-gray-700 dark:bg-gray-950/60">
                                                @if (isPdfDocument(doc) && safeResourceUrl(doc.fileUrl); as safePdfUrl) {
                                                    <iframe
                                                        [src]="safePdfUrl"
                                                        [title]="doc.filename"
                                                        sandbox="allow-same-origin allow-downloads"
                                                        class="h-[380px] w-full border-0 bg-white"
                                                        loading="lazy"
                                                    ></iframe>
                                                } @else if (isImageDocument(doc)) {
                                                    <div class="flex max-h-[380px] items-center justify-center overflow-auto p-3">
                                                        <img
                                                            [src]="doc.fileUrl"
                                                            [alt]="doc.filename"
                                                            (click)="openDocumentPreview(doc, $event)"
                                                            class="max-h-[350px] w-auto cursor-zoom-in rounded-lg object-contain shadow-sm"
                                                        />
                                                    </div>
                                                } @else {
                                                    <div class="flex flex-col items-center justify-center gap-2 py-10 text-center">
                                                        <mat-icon class="icon-size-8 text-stone-400">insert_drive_file</mat-icon>
                                                        <p class="text-xs font-medium text-stone-600 dark:text-stone-300">
                                                            Preview is available in a new browser tab for this file format.
                                                        </p>
                                                        <a
                                                            [href]="doc.fileUrl"
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            class="mt-1 inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                                                        >
                                                            <mat-icon class="icon-size-4">open_in_new</mat-icon>
                                                            <span>Open Document</span>
                                                        </a>
                                                    </div>
                                                }
                                            </div>
                                        }

                                        <!-- OCR Extracted Data Sub-panel -->
                                        @if (doc.ocrData; as ocr) {
                                            <div class="flex flex-col gap-3 rounded-xl border border-stone-200/80 bg-white p-3.5 text-xs dark:border-gray-700 dark:bg-gray-900/70">
                                                <div class="flex items-center justify-between border-b border-stone-100 pb-2 dark:border-gray-800">
                                                    <span class="font-bold text-stone-800 dark:text-stone-200">{{ t('smartBusiness.dossier.ocrExtractedTitle') }}</span>
                                                    <span class="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                                                        {{ t('smartBusiness.dossier.confidenceLabel') }}: {{ (ocr.confidenceScore || 0.96) * 100 | number:'1.1-1' }}%
                                                    </span>
                                                </div>

                                                <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
                                                    <div>
                                                        <span class="text-[11px] text-stone-400">{{ t('smartBusiness.dossier.docLegalName') }}</span>
                                                        <p class="mt-0.5 font-semibold text-stone-900 dark:text-white">{{ ocr.legalName || '\u2014' }}</p>
                                                    </div>
                                                    <div>
                                                        <span class="text-[11px] text-stone-400">{{ t('smartBusiness.dossier.extractedTaxId') }}</span>
                                                        <p class="mt-0.5 font-mono font-semibold text-stone-900 dark:text-white">{{ ocr.taxId || '\u2014' }}</p>
                                                    </div>
                                                    <div>
                                                        <span class="text-[11px] text-stone-400">{{ t('smartBusiness.dossier.mercantileRegNumber') }}</span>
                                                        <p class="mt-0.5 font-semibold text-stone-900 dark:text-white">{{ ocr.registrationNumber || '\u2014' }}</p>
                                                    </div>
                                                    <div>
                                                        <span class="text-[11px] text-stone-400">{{ t('smartBusiness.dossier.issuanceDate') }}</span>
                                                        <p class="mt-0.5 font-semibold text-stone-900 dark:text-white">{{ ocr.issuanceDate || '\u2014' }}</p>
                                                    </div>
                                                </div>

                                                @if (ocr.legalRepresentatives?.length) {
                                                    <div class="border-t border-stone-100 pt-2 dark:border-gray-800">
                                                        <span class="text-[11px] text-stone-400">{{ t('smartBusiness.dossier.identifiedLegalReps') }}</span>
                                                        <ul class="mt-1 flex flex-wrap gap-2">
                                                            @for (rep of ocr.legalRepresentatives; track rep) {
                                                                <li class="inline-flex items-center gap-1 rounded-lg bg-stone-100 px-2 py-1 font-medium text-stone-900 dark:bg-gray-800 dark:text-white">
                                                                    <mat-icon class="icon-size-3.5 text-emerald-600 dark:text-emerald-400">person</mat-icon>
                                                                    <span>{{ rep }}</span>
                                                                </li>
                                                            }
                                                        </ul>
                                                    </div>
                                                }
                                            </div>
                                        }
                                    } @else {
                                        <div class="flex items-center justify-center py-16 text-xs text-stone-400">
                                            {{ t('smartBusiness.dossier.selectDocPrompt') }}
                                        </div>
                                    }
                                </div>
                            </div>
                        </div>

                        <!-- Section: Company Members & Legal Representatives Table -->
                        <div class="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900/40">
                            <header class="mb-4 flex flex-wrap items-center justify-between gap-2">
                                <div>
                                    <div class="flex items-center gap-2">
                                        <mat-icon class="text-emerald-600 dark:text-emerald-400">group</mat-icon>
                                        <h2 class="text-base font-semibold text-stone-900 dark:text-white">
                                            {{ t('smartBusiness.dossier.membersRosterTitle') }}
                                        </h2>
                                    </div>
                                    <p class="text-xs text-stone-500 dark:text-stone-400">
                                        {{ t('smartBusiness.dossier.membersRosterSubtitle') }}
                                    </p>
                                </div>
                                <span class="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700 dark:bg-gray-800 dark:text-stone-300">
                                    {{ t('smartBusiness.dossier.totalMembers', { count: dossier()?.representatives?.length || 0 }) }}
                                </span>
                            </header>

                            <!-- Table -->
                            <div class="overflow-x-auto">
                                <table class="w-full text-left text-xs">
                                    <thead class="border-b border-stone-200 text-stone-400 uppercase tracking-wider dark:border-gray-800">
                                        <tr>
                                            <th scope="col" class="py-3 px-3">{{ t('smartBusiness.dossier.colRepMember') }}</th>
                                            <th scope="col" class="py-3 px-3">{{ t('smartBusiness.dossier.colRole') }}</th>
                                            <th scope="col" class="py-3 px-3">{{ t('smartBusiness.dossier.colOwnership') }}</th>
                                            <th scope="col" class="py-3 px-3">{{ t('smartBusiness.dossier.colDocument') }}</th>
                                            <th scope="col" class="py-3 px-3">{{ t('smartBusiness.dossier.colKycStatus') }}</th>
                                            <th scope="col" class="py-3 px-3">{{ t('smartBusiness.dossier.colBiometrics') }}</th>
                                            <th scope="col" class="py-3 px-3 text-right">{{ t('smartBusiness.dossier.colActions') }}</th>
                                        </tr>
                                    </thead>
                                    <tbody class="divide-y divide-stone-100 dark:divide-gray-800">
                                        @for (member of dossier()?.representatives; track member._id) {
                                            <tr
                                                tabindex="0"
                                                (click)="selectMember(member, $event)"
                                                (keydown.enter)="selectMember(member, $event)"
                                                class="group cursor-pointer transition-colors hover:bg-emerald-50/50 focus-visible:bg-emerald-50/50 focus-visible:outline-none dark:hover:bg-gray-800/60"
                                            >
                                                <!-- Name & Contact -->
                                                <td class="py-3.5 px-3">
                                                    <div class="flex items-center gap-3">
                                                        @if (member.selfieUrl || member.documentFaceUrl) {
                                                            <img
                                                                [src]="member.selfieUrl || member.documentFaceUrl"
                                                                [alt]="member.firstName + ' ' + member.lastName"
                                                                [class.rep-shared-avatar]="activeTransitionMemberId() === member._id"
                                                                class="h-9 w-9 shrink-0 rounded-full border border-emerald-200 object-cover shadow-2xs"
                                                            />
                                                        } @else {
                                                            <div
                                                                [class.rep-shared-avatar]="activeTransitionMemberId() === member._id"
                                                                class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-stone-200 text-xs font-bold text-stone-700 dark:bg-gray-800 dark:text-stone-200"
                                                            >
                                                                {{ (member.firstName || '?').slice(0, 1) }}
                                                            </div>
                                                        }
                                                        <div>
                                                            <p
                                                                [class.rep-shared-title]="activeTransitionMemberId() === member._id"
                                                                class="w-fit font-semibold text-stone-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400"
                                                            >
                                                                {{ member.firstName }} {{ member.lastName }}
                                                            </p>
                                                            <span class="text-[11px] text-stone-400">{{ member.email }}</span>
                                                        </div>
                                                    </div>
                                                </td>

                                                <!-- Role -->
                                                <td class="py-3.5 px-3 font-medium text-stone-800 dark:text-stone-200">
                                                    <div class="flex flex-wrap items-center gap-1.5">
                                                        <span>{{ formatMemberRole(member.role) }}</span>
                                                        @if (member.isUBO) {
                                                            <span class="rounded bg-blue-100 px-1.5 py-0.5 text-[9px] font-bold text-blue-700 dark:bg-blue-950/80 dark:text-blue-300">UBO</span>
                                                        }
                                                    </div>
                                                </td>

                                                <!-- Ownership % -->
                                                <td class="py-3.5 px-3 font-mono font-bold text-stone-900 dark:text-white">
                                                    {{ member.ownershipPercentage ? member.ownershipPercentage + '%' : '\u2014' }}
                                                </td>

                                                <!-- Document ID -->
                                                <td class="py-3.5 px-3 font-mono text-stone-700 dark:text-stone-300">
                                                    <span>{{ member.documentType }} {{ member.documentNumber }}</span>
                                                    @if (member.documentValidation?.OCRExtraction?.documentNumber; as ocrDocNum) {
                                                        <p class="text-[10px] font-sans text-emerald-600 dark:text-emerald-400">
                                                            OCR: {{ (ocrDocNum + '').split('|')[0] }}
                                                        </p>
                                                    }
                                                </td>

                                                <!-- Status -->
                                                <td class="py-3.5 px-3">
                                                    @if (member.kycStatus === 'COMPLETED' || member.kycStatus === 'APPROVED') {
                                                        <span class="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                                                            <span class="h-1.5 w-1.5 rounded-full bg-emerald-600"></span>
                                                            {{ t('smartBusiness.common.completed') }}
                                                        </span>
                                                    } @else if (member.kycStatus === 'IN_PROGRESS' || member.documentFrontUrl || member.documentUrl || member.documentValidation) {
                                                        <span class="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-semibold text-blue-800 dark:bg-blue-950/70 dark:text-blue-300">
                                                            <span class="h-1.5 w-1.5 rounded-full bg-blue-600"></span>
                                                            {{ t('smartBusiness.common.inProgress') }}
                                                        </span>
                                                    } @else if (member.kycStatus === 'NEEDS_MANUAL_VERIFICATION') {
                                                        <span class="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                                                            {{ t('smartBusiness.common.manualReview') }}
                                                        </span>
                                                    } @else if (member.kycStatus === 'INVITED') {
                                                        <span class="inline-flex items-center gap-1 rounded-full bg-sky-100 px-2.5 py-0.5 text-[10px] font-semibold text-sky-800 dark:bg-sky-950/70 dark:text-sky-300">
                                                            {{ t('smartBusiness.common.inviteSent') }}
                                                        </span>
                                                    } @else if (member.kycStatus === 'FAILED' || member.kycStatus === 'REJECTED') {
                                                        <span class="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-[10px] font-semibold text-red-800 dark:bg-red-950/70 dark:text-red-300">
                                                            {{ t('smartBusiness.common.failed') }}
                                                        </span>
                                                    } @else {
                                                        <span class="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                                                            {{ t('smartBusiness.common.pending') }}
                                                        </span>
                                                    }
                                                </td>

                                                <!-- Biometrics & ID Verification Progress -->
                                                <td class="py-3.5 px-3">
                                                    <div class="flex flex-col gap-1 text-[10px]">
                                                        @if (member.documentFrontUrl || member.documentUrl || member.documentValidation) {
                                                            <span class="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                                                                <mat-icon class="icon-size-3.5">check_circle</mat-icon>
                                                                <span>ID Document Scanned</span>
                                                            </span>
                                                        } @else {
                                                            <span class="inline-flex items-center gap-1 text-stone-400">
                                                                <mat-icon class="icon-size-3.5">schedule</mat-icon>
                                                                <span>ID Document Pending</span>
                                                            </span>
                                                        }

                                                        @if (member.livenessScore) {
                                                            <span class="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                                                                <mat-icon class="icon-size-3.5">face</mat-icon>
                                                                <span>{{ t('smartBusiness.dossier.livenessLabel') }}: {{ (member.livenessScore > 1 ? member.livenessScore : member.livenessScore * 100) | number:'1.0-1' }}%</span>
                                                            </span>
                                                        } @else {
                                                            <span class="inline-flex items-center gap-1 text-stone-400">
                                                                <mat-icon class="icon-size-3.5">photo_camera_front</mat-icon>
                                                                <span>Liveness Selfie Pending</span>
                                                            </span>
                                                        }
                                                    </div>
                                                </td>

                                                <!-- Actions -->
                                                <td class="py-3.5 px-3 text-right" (click)="$event.stopPropagation()">
                                                    <div class="flex items-center justify-end gap-1.5">
                                                        <button
                                                            type="button"
                                                            (click)="selectMember(member, $event)"
                                                            class="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50/80 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-600 hover:text-white dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:bg-emerald-600 dark:hover:text-white"
                                                        >
                                                            <mat-icon class="icon-size-3.5">badge</mat-icon>
                                                            <span>View KYC</span>
                                                        </button>
                                                        <button
                                                            mat-icon-button
                                                            type="button"
                                                            (click)="resendInvite(member)"
                                                            [title]="t('smartBusiness.dossier.resendInviteTitle')"
                                                            class="text-stone-500 hover:text-emerald-600 dark:text-stone-400 dark:hover:text-emerald-400"
                                                        >
                                                            <mat-icon class="icon-size-4">send</mat-icon>
                                                        </button>
                                                        <button
                                                            mat-icon-button
                                                            type="button"
                                                            (click)="copyInviteUrl(member)"
                                                            [title]="t('smartBusiness.dossier.copyInviteTitle')"
                                                            class="text-stone-500 hover:text-blue-600 dark:text-stone-400 dark:hover:text-blue-400"
                                                        >
                                                            <mat-icon class="icon-size-4">link</mat-icon>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        }
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </section>
                    }
                }
            </div>
        </main>

        <!-- Native Modal Dialog: Fullscreen Document / Image Lightbox -->
        <dialog
            #docPreviewDialog
            closedby="any"
            aria-labelledby="doc-preview-dialog-title"
            (close)="previewModalItem.set(null)"
            class="kyc-modal-dialog w-full max-w-5xl rounded-2xl border border-stone-200 bg-white p-0 text-stone-900 shadow-2xl dark:border-gray-800 dark:bg-gray-900 dark:text-white"
        >
            @if (previewModalItem(); as item) {
                <div class="flex max-h-[90dvh] flex-col overflow-hidden">
                    <header class="flex items-center justify-between gap-4 border-b border-stone-200 bg-stone-50 px-6 py-3.5 dark:border-gray-800 dark:bg-gray-900">
                        <div class="min-w-0">
                            <h2 id="doc-preview-dialog-title" class="truncate text-sm font-bold text-stone-900 dark:text-white">
                                {{ item.title }}
                            </h2>
                            @if (item.subtitle) {
                                <p class="text-xs text-stone-500 dark:text-stone-400">{{ item.subtitle }}</p>
                            }
                        </div>
                        <div class="flex items-center gap-2">
                            <a
                                [href]="item.url"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:border-emerald-500 hover:text-emerald-700 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200"
                            >
                                <mat-icon class="icon-size-4">open_in_new</mat-icon>
                                <span>Open in New Tab</span>
                            </a>
                            <button
                                type="button"
                                autofocus
                                (click)="closeDocumentPreview()"
                                aria-label="Close document preview"
                                class="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-500 hover:bg-stone-100 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-300 dark:hover:bg-gray-700 dark:hover:text-white"
                            >
                                <mat-icon class="icon-size-4">close</mat-icon>
                            </button>
                        </div>
                    </header>

                    <div class="flex flex-1 items-center justify-center overflow-auto bg-stone-900/5 p-4 dark:bg-gray-950">
                        @if (item.isPdf && safeResourceUrl(item.url); as safePdf) {
                            <iframe
                                [src]="safePdf"
                                [title]="item.title"
                                sandbox="allow-same-origin allow-downloads"
                                class="h-[75dvh] w-full rounded-xl border border-stone-200 bg-white"
                            ></iframe>
                        } @else {
                            <img
                                [src]="item.url"
                                [alt]="item.title"
                                class="max-h-[75dvh] w-auto rounded-xl object-contain shadow-md"
                            />
                        }
                    </div>
                </div>
            }
        </dialog>
    </div>
</ng-container>
`, styles: ['/* src/app/modules/smart-business/projects/company-record-detail/company-record-detail.component.scss */\n:host {\n  display: block;\n  width: 100%;\n}\n.record-detail-panel {\n  overflow: hidden;\n  border-radius: 1.5rem;\n  border-width: 1px;\n  border-color: rgb(231 229 228 / 0.9);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.record-detail-panel:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  background-color: rgb(15 23 42 / 0.5);\n}\n.record-detail-panel {\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n}\n.record-detail-panel__header {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  border-bottom-width: 1px;\n  --tw-border-opacity: 1;\n  border-color: rgb(245 245 244 / var(--tw-border-opacity, 1));\n  padding-left: 1.25rem;\n  padding-right: 1.25rem;\n  padding-top: 1rem;\n  padding-bottom: 1rem;\n}\n@media (min-width: 960px) {\n  .record-detail-panel__header {\n    padding-left: 1.5rem;\n    padding-right: 1.5rem;\n    padding-top: 1.25rem;\n    padding-bottom: 1.25rem;\n  }\n}\n.record-detail-panel__header:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(30 41 59 / var(--tw-border-opacity, 1));\n}\n.record-detail-meta {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.75rem;\n  border-radius: 1rem;\n  border-width: 1px;\n  border-color: rgb(231 229 228 / 0.9);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  padding: 1rem;\n}\n.record-detail-meta:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  background-color: rgb(15 23 42 / 0.5);\n}\n.record-detail-meta {\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n}\n.record-detail-code {\n  display: inline-flex;\n  align-items: center;\n  border-radius: 0.5rem;\n  --tw-bg-opacity: 1;\n  background-color: rgb(245 245 244 / var(--tw-bg-opacity, 1));\n  padding-left: 0.625rem;\n  padding-right: 0.625rem;\n  padding-top: 0.25rem;\n  padding-bottom: 0.25rem;\n  font-family:\n    "IBM Plex Mono",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.625rem;\n  font-weight: 600;\n  letter-spacing: 0.025em;\n  --tw-text-opacity: 1;\n  color: rgb(68 64 60 / var(--tw-text-opacity, 1));\n}\n.record-detail-code:where(.dark, .dark *) {\n  --tw-bg-opacity: 1;\n  background-color: rgb(30 41 59 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(214 211 209 / var(--tw-text-opacity, 1));\n}\n.record-stepper-btn {\n  display: flex;\n  width: 100%;\n  align-items: flex-start;\n  gap: 0.75rem;\n  border-radius: 1rem;\n  border-width: 1px;\n  border-color: transparent;\n  padding-left: 0.75rem;\n  padding-right: 0.75rem;\n  padding-top: 0.625rem;\n  padding-bottom: 0.625rem;\n  text-align: left;\n  transition-property:\n    color,\n    background-color,\n    border-color,\n    text-decoration-color,\n    fill,\n    stroke;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 150ms;\n}\n.record-stepper-btn:hover {\n  border-color: rgb(231 229 228 / 0.8);\n  background-color: rgb(250 250 249 / 0.9);\n}\n.record-stepper-btn:hover:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  background-color: rgb(30 41 59 / 0.5);\n}\n.record-stepper-btn--active {\n  --tw-border-opacity: 1;\n  border-color: rgb(214 211 209 / var(--tw-border-opacity, 1));\n  background-color: rgb(245 245 244 / 0.9);\n}\n.record-stepper-btn--active:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(71 85 105 / var(--tw-border-opacity, 1));\n  background-color: rgb(30 41 59 / 0.8);\n}\n.record-stepper-icon--ok {\n  --tw-text-opacity: 1;\n  color: rgb(5 150 105 / var(--tw-text-opacity, 1));\n}\n.record-stepper-icon--ok:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(52 211 153 / var(--tw-text-opacity, 1));\n}\n.record-stepper-icon--error {\n  --tw-text-opacity: 1;\n  color: rgb(220 38 38 / var(--tw-text-opacity, 1));\n}\n.record-stepper-icon--error:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(248 113 113 / var(--tw-text-opacity, 1));\n}\n.record-stepper-icon--warn {\n  --tw-text-opacity: 1;\n  color: rgb(217 119 6 / var(--tw-text-opacity, 1));\n}\n.record-stepper-icon--warn:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(251 191 36 / var(--tw-text-opacity, 1));\n}\n.record-stepper-icon--info {\n  --tw-text-opacity: 1;\n  color: rgb(2 132 199 / var(--tw-text-opacity, 1));\n}\n.record-stepper-icon--info:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(56 189 248 / var(--tw-text-opacity, 1));\n}\n.record-stepper-icon--pending {\n  --tw-text-opacity: 1;\n  color: rgb(168 162 158 / var(--tw-text-opacity, 1));\n}\n.record-stepper-icon--pending:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(120 113 108 / var(--tw-text-opacity, 1));\n}\n.verdict-card {\n  border-radius: 1rem;\n  border-width: 1px;\n  padding: 1.5rem;\n}\n@media (min-width: 960px) {\n  .verdict-card {\n    padding: 2rem;\n  }\n}\n.verdict-card--neutral {\n  border-color: rgb(231 229 228 / 0.9);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n}\n.verdict-card--neutral:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  background-color: rgb(15 23 42 / 0.4);\n}\n.verdict-card--error {\n  border-color: rgb(254 202 202 / 0.8);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n}\n.verdict-card--error:where(.dark, .dark *) {\n  border-color: rgb(127 29 29 / 0.4);\n  background-color: rgb(15 23 42 / 0.4);\n}\n.verdict-icon-badge {\n  display: flex;\n  height: 3.5rem;\n  width: 3.5rem;\n  flex-shrink: 0;\n  align-items: center;\n  justify-content: center;\n  border-radius: 9999px;\n}\n.verdict-icon-badge mat-icon {\n  width: 28px;\n  height: 28px;\n  font-size: 28px;\n  line-height: 28px;\n}\n.verdict-icon-badge--ok {\n  --tw-bg-opacity: 1;\n  background-color: rgb(236 253 245 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(5 150 105 / var(--tw-text-opacity, 1));\n}\n.verdict-icon-badge--ok:where(.dark, .dark *) {\n  background-color: rgb(2 44 34 / 0.4);\n  --tw-text-opacity: 1;\n  color: rgb(52 211 153 / var(--tw-text-opacity, 1));\n}\n.verdict-icon-badge--warn {\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 251 235 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(217 119 6 / var(--tw-text-opacity, 1));\n}\n.verdict-icon-badge--warn:where(.dark, .dark *) {\n  background-color: rgb(69 26 3 / 0.4);\n  --tw-text-opacity: 1;\n  color: rgb(251 191 36 / var(--tw-text-opacity, 1));\n}\n.verdict-icon-badge--error {\n  --tw-bg-opacity: 1;\n  background-color: rgb(254 242 242 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(220 38 38 / var(--tw-text-opacity, 1));\n}\n.verdict-icon-badge--error:where(.dark, .dark *) {\n  background-color: rgb(69 10 10 / 0.4);\n  --tw-text-opacity: 1;\n  color: rgb(248 113 113 / var(--tw-text-opacity, 1));\n}\n.verdict-icon-badge--pending {\n  --tw-bg-opacity: 1;\n  background-color: rgb(245 245 244 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(168 162 158 / var(--tw-text-opacity, 1));\n}\n.verdict-icon-badge--pending:where(.dark, .dark *) {\n  --tw-bg-opacity: 1;\n  background-color: rgb(30 41 59 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(120 113 108 / var(--tw-text-opacity, 1));\n}\n.verdict-reasons {\n  width: 100%;\n  max-width: 32rem;\n}\n.verdict-reasons > :not([hidden]) ~ :not([hidden]) {\n  --tw-space-y-reverse: 0;\n  margin-top: calc(0.375rem * calc(1 - var(--tw-space-y-reverse)));\n  margin-bottom: calc(0.375rem * var(--tw-space-y-reverse));\n}\n.verdict-reasons {\n  padding-left: 0px;\n  text-align: left;\n  font-size: 0.75rem;\n  --tw-text-opacity: 1;\n  color: rgb(87 83 78 / var(--tw-text-opacity, 1));\n}\n.verdict-reasons:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(168 162 158 / var(--tw-text-opacity, 1));\n}\n.verdict-reasons {\n  list-style: none;\n}\n.verdict-reasons li {\n  position: relative;\n  padding-left: 1rem;\n}\n.verdict-reasons li::before {\n  content: "";\n  position: absolute;\n  left: 0px;\n  top: 0.55em;\n  height: 0.375rem;\n  width: 0.375rem;\n  border-radius: 9999px;\n  --tw-bg-opacity: 1;\n  background-color: rgb(168 162 158 / var(--tw-bg-opacity, 1));\n}\n.verdict-reasons li:where(.dark, .dark *)::before {\n  --tw-bg-opacity: 1;\n  background-color: rgb(120 113 108 / var(--tw-bg-opacity, 1));\n}\n.triage-btn {\n  display: flex;\n  flex: 1 1 0%;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border-width: 1px;\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  padding-left: 1rem;\n  padding-right: 1rem;\n  padding-top: 0.625rem;\n  padding-bottom: 0.625rem;\n  font-size: 0.75rem;\n  font-weight: 600;\n  transition-property:\n    color,\n    background-color,\n    border-color,\n    text-decoration-color,\n    fill,\n    stroke;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 150ms;\n}\n.triage-btn:where(.dark, .dark *) {\n  --tw-bg-opacity: 1;\n  background-color: rgb(15 23 42 / var(--tw-bg-opacity, 1));\n}\n.triage-btn:focus-visible {\n  outline: 2px solid transparent;\n  outline-offset: 2px;\n  --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);\n  --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow),\n    var(--tw-ring-shadow),\n    var(--tw-shadow, 0 0 #0000);\n  --tw-ring-offset-width: 1px;\n}\n.triage-btn:focus-visible:where(.dark, .dark *) {\n  --tw-ring-offset-color: #020617;\n}\n.triage-btn--ok {\n  --tw-border-opacity: 1;\n  border-color: rgb(231 229 228 / var(--tw-border-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(4 120 87 / var(--tw-text-opacity, 1));\n}\n.triage-btn--ok:hover {\n  --tw-border-opacity: 1;\n  border-color: rgb(167 243 208 / var(--tw-border-opacity, 1));\n  background-color: rgb(236 253 245 / 0.8);\n}\n.triage-btn--ok:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(52 211 153 / var(--tw-text-opacity, 1));\n}\n.triage-btn--ok:hover:where(.dark, .dark *) {\n  border-color: rgb(6 78 59 / 0.6);\n  background-color: rgb(2 44 34 / 0.2);\n}\n.triage-btn--warn {\n  --tw-border-opacity: 1;\n  border-color: rgb(231 229 228 / var(--tw-border-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(180 83 9 / var(--tw-text-opacity, 1));\n}\n.triage-btn--warn:hover {\n  --tw-border-opacity: 1;\n  border-color: rgb(253 230 138 / var(--tw-border-opacity, 1));\n  background-color: rgb(255 251 235 / 0.8);\n}\n.triage-btn--warn:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(251 191 36 / var(--tw-text-opacity, 1));\n}\n.triage-btn--warn:hover:where(.dark, .dark *) {\n  border-color: rgb(120 53 15 / 0.6);\n  background-color: rgb(69 26 3 / 0.2);\n}\n.triage-btn--error {\n  --tw-border-opacity: 1;\n  border-color: rgb(231 229 228 / var(--tw-border-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(185 28 28 / var(--tw-text-opacity, 1));\n}\n.triage-btn--error:hover {\n  --tw-border-opacity: 1;\n  border-color: rgb(254 202 202 / var(--tw-border-opacity, 1));\n  background-color: rgb(254 242 242 / 0.8);\n}\n.triage-btn--error:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(248 113 113 / var(--tw-text-opacity, 1));\n}\n.triage-btn--error:hover:where(.dark, .dark *) {\n  border-color: rgb(127 29 29 / 0.6);\n  background-color: rgb(69 10 10 / 0.2);\n}\n.dev-view {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n}\n.dev-view__header {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.75rem;\n  border-radius: 1rem;\n  border-width: 1px;\n  border-color: rgb(231 229 228 / 0.9);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  padding: 1rem;\n}\n.dev-view__header:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  background-color: rgb(15 23 42 / 0.5);\n}\n.dev-view__header {\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n}\n.dev-view__title-block {\n  min-width: 0px;\n  flex: 1 1 0%;\n}\n.dev-view__card {\n  overflow: hidden;\n  border-radius: 1rem;\n  border-width: 1px;\n  border-color: rgb(231 229 228 / 0.9);\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.dev-view__card:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));\n  background-color: rgb(15 23 42 / 0.5);\n}\n.dev-view__card-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  border-bottom-width: 1px;\n  --tw-border-opacity: 1;\n  border-color: rgb(245 245 244 / var(--tw-border-opacity, 1));\n  padding-left: 1.25rem;\n  padding-right: 1.25rem;\n  padding-top: 0.75rem;\n  padding-bottom: 0.75rem;\n}\n.dev-view__card-header:where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(30 41 59 / var(--tw-border-opacity, 1));\n}\n.dev-view__card-title {\n  min-width: 0px;\n  flex: 1 1 0%;\n  font-family:\n    "IBM Plex Mono",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.75rem;\n  font-weight: 600;\n  letter-spacing: -0.025em;\n  --tw-text-opacity: 1;\n  color: rgb(41 37 36 / var(--tw-text-opacity, 1));\n}\n.dev-view__card-title:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(245 245 244 / var(--tw-text-opacity, 1));\n}\n.dev-view__card-actions {\n  display: flex;\n  flex-shrink: 0;\n  align-items: center;\n  gap: 0.125rem;\n}\n.dev-view__copy {\n  height: 2rem;\n  width: 2rem;\n  --tw-text-opacity: 1;\n  color: rgb(120 113 108 / var(--tw-text-opacity, 1));\n}\n.dev-view__copy:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(214 211 209 / var(--tw-text-opacity, 1));\n}\n.dev-json {\n  margin: 0px;\n  max-height: 420px;\n  overflow: auto;\n  --tw-bg-opacity: 1;\n  background-color: rgb(12 10 9 / var(--tw-bg-opacity, 1));\n  padding: 1rem;\n  font-family:\n    "IBM Plex Mono",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.625rem;\n  line-height: 1.625;\n  --tw-text-opacity: 1;\n  color: rgb(245 245 244 / var(--tw-text-opacity, 1));\n}\n.dev-json:where(.dark, .dark *) {\n  background-color: rgb(0 0 0 / 0.6);\n}\n.dev-json {\n  white-space: pre;\n  word-break: normal;\n}\n.file-row {\n  display: flex;\n  align-items: baseline;\n  min-width: 0;\n}\n.file-stem {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.file-ext {\n  flex-shrink: 0;\n  white-space: nowrap;\n}\n.rep-shared-avatar {\n  view-transition-name: rep-avatar;\n}\n.rep-shared-title {\n  view-transition-name: rep-title;\n  width: fit-content;\n}\n.kyc-subview-stage,\n.company-dossier-stage {\n  opacity: 1;\n  translate: 0 0;\n  transition: opacity 0.28s cubic-bezier(0.22, 1, 0.36, 1), translate 0.28s cubic-bezier(0.22, 1, 0.36, 1);\n}\n@media (prefers-reduced-motion: reduce) {\n  .kyc-subview-stage,\n  .company-dossier-stage {\n    translate: none;\n    transition-duration: 0.1s;\n  }\n}\n@starting-style {\n  .kyc-subview-stage {\n    opacity: 0;\n    translate: 18px 0;\n  }\n  @media (prefers-reduced-motion: reduce) {\n    .kyc-subview-stage {\n      translate: none;\n    }\n  }\n  .company-dossier-stage {\n    opacity: 0;\n    translate: -14px 0;\n  }\n  @media (prefers-reduced-motion: reduce) {\n    .company-dossier-stage {\n      translate: none;\n    }\n  }\n}\ndialog.kyc-modal-dialog {\n  margin: auto;\n  padding: 0;\n}\ndialog.kyc-modal-dialog:modal {\n  overscroll-behavior: contain;\n}\ndialog.kyc-modal-dialog::backdrop {\n  background: rgba(15, 23, 42, 0.55);\n  backdrop-filter: blur(3px);\n  overflow: hidden;\n  overscroll-behavior: contain;\n}\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) dialog.kyc-modal-dialog::backdrop {\n  background: rgba(2, 6, 23, 0.75);\n}\n/*# sourceMappingURL=company-record-detail.component.css.map */\n'] }]
  }], () => [{ type: ActivatedRoute }, { type: Router }, { type: SmartBusinessService }, { type: ChangeDetectorRef }, { type: MatSnackBar }, { type: Clipboard }], { _docPreviewDialogRef: [{
    type: ViewChild,
    args: ["docPreviewDialog"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SmartBusinessCompanyRecordDetailComponent, { className: "SmartBusinessCompanyRecordDetailComponent", filePath: "src/app/modules/smart-business/projects/company-record-detail/company-record-detail.component.ts", lineNumber: 64 });
})();
export {
  SmartBusinessCompanyRecordDetailComponent
};
//# sourceMappingURL=chunk-FKKKTY5T.js.map
