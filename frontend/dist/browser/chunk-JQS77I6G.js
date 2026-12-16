import {
  fleetReportFileName,
  getFleetCountryFlag,
  getFleetCountryPlaceholders,
  mergeFleetCountries,
  pdfBlobFromResponse
} from "./chunk-UQ7UNL2V.js";
import {
  FleetDialogBackdropTracker,
  syncModalDialog
} from "./chunk-Y7B2H23W.js";
import {
  FleetNavComponent
} from "./chunk-YQBE6BX7.js";
import "./chunk-H2MJK6SS.js";
import "./chunk-SXOKGPQ7.js";
import "./chunk-ALK2HMBQ.js";
import "./chunk-4BOI5ECA.js";
import {
  SmartFleetService,
  savedReportsOf
} from "./chunk-4NOKPMFU.js";
import {
  SmartReportService
} from "./chunk-PYCM5CCH.js";
import "./chunk-I54WP5TG.js";
import "./chunk-G5UUZJ6Q.js";
import "./chunk-QNPQGPNL.js";
import {
  MatTooltip,
  MatTooltipModule
} from "./chunk-RSNAJTRJ.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-LW5VPDEG.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-KPJIDDLL.js";
import "./chunk-TKHSV5E7.js";
import "./chunk-ZGJZPJFV.js";
import {
  MatSnackBar,
  MatSnackBarModule
} from "./chunk-IEDGIT2X.js";
import "./chunk-DWI6MM5S.js";
import "./chunk-4RMNSJRL.js";
import "./chunk-Y3TYLV2M.js";
import "./chunk-3TKOBACE.js";
import "./chunk-M3252ONK.js";
import "./chunk-Q6MQA5OI.js";
import "./chunk-RIXASSWT.js";
import {
  MatAnchor,
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-MRSOK62J.js";
import "./chunk-MKGZMPVI.js";
import "./chunk-M4TWH46J.js";
import "./chunk-VQSFOSSA.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MinLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  RequiredValidator,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-2WYJ6R7E.js";
import {
  TranslocoModule,
  TranslocoPipe,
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
  CommonModule,
  Component,
  NgClass,
  NgForOf,
  NgIf,
  ViewChild,
  ViewEncapsulation,
  computed,
  effect,
  firstValueFrom,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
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
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuery
} from "./chunk-ZLFIHVQ6.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-fleet/assets/fleet-asset-detail.component.ts
var _c0 = ["editAssetDialog"];
var _c1 = () => ({ type: "driver" });
var _c2 = () => [];
var _c3 = (a0) => ({ days: a0 });
function FleetAssetDetailComponent_span_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.driverDocLabel(), " ");
  }
}
function FleetAssetDetailComponent_span_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 49);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r3 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 2, "smartFleet.drivers.licenseCategory"), ": ", cat_r3, " ");
  }
}
function FleetAssetDetailComponent_span_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 50)(1, "mat-icon", 51);
    \u0275\u0275text(2, "directions_car");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const plate_r4 = ctx.ngIf;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", plate_r4, " ");
  }
}
function FleetAssetDetailComponent_span_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 52)(1, "span", 53);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_2_0;
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getCountryFlag(((tmp_2_0 = ctx_r1.asset()) == null ? null : tmp_2_0.country) || "co"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.countryLabel((tmp_3_0 = ctx_r1.asset()) == null ? null : tmp_3_0.country), " ");
  }
}
function FleetAssetDetailComponent_span_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 54)(1, "mat-icon", 55);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.dispatchBadgeClasses(ctx_r1.dispatchStatus()));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.dispatchBadgeIcon(ctx_r1.dispatchStatus()));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 3, ctx_r1.dispatchBadgeKey(ctx_r1.dispatchStatus())), " ");
  }
}
function FleetAssetDetailComponent_span_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate((tmp_2_0 = ctx_r1.asset()) == null ? null : tmp_2_0.nickname);
  }
}
function FleetAssetDetailComponent_span_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 56);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_2_0 = ctx_r1.asset()) == null ? null : tmp_2_0.group, " ");
  }
}
function FleetAssetDetailComponent_div_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 57)(1, "span", 58)(2, "mat-icon", 59);
    \u0275\u0275text(3, "history");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementStart(6, "strong", 60);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 61)(9, "mat-icon", 62);
    \u0275\u0275text(10, "schedule");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementStart(13, "strong", 63);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_6_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 5, "smartFleet.assets.lastChecked"), ": ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.formatDate((tmp_3_0 = ctx_r1.asset()) == null ? null : tmp_3_0.lastCheckedAt));
    \u0275\u0275advance();
    \u0275\u0275property("matTooltip", ctx_r1.scheduleHint());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 7, "smartFleet.assets.nextCheck"), ": ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.formatDate((tmp_6_0 = ctx_r1.asset()) == null ? null : tmp_6_0.nextCheckAt));
  }
}
function FleetAssetDetailComponent_mat_spinner_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 64);
  }
}
function FleetAssetDetailComponent_mat_icon_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 31);
    \u0275\u0275text(1, "refresh");
    \u0275\u0275elementEnd();
  }
}
function FleetAssetDetailComponent_button_51_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 65);
    \u0275\u0275listener("click", function FleetAssetDetailComponent_button_51_Template_button_click_0_listener() {
      const tab_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setActiveTab(tab_r6));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tab_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("id", "fleet-detail-tab-" + tab_r6);
    \u0275\u0275attribute("aria-selected", ctx_r1.activeTab() === tab_r6)("tabindex", ctx_r1.activeTab() === tab_r6 ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 4, "smartFleet.detail.tab." + tab_r6), " ");
  }
}
function FleetAssetDetailComponent_div_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 66)(1, "div", 67);
    \u0275\u0275element(2, "div", 68);
    \u0275\u0275elementStart(3, "div", 69);
    \u0275\u0275element(4, "div", 70)(5, "div", 70)(6, "div", 71);
    \u0275\u0275elementEnd()()();
  }
}
function FleetAssetDetailComponent_form_57_div_17_option_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 107);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", option_r9.code)("disabled", !option_r9.available);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.countryOptionLabel(option_r9), " ");
  }
}
function FleetAssetDetailComponent_form_57_div_17_option_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 108);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const type_r10 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", type_r10);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.driverDocTypeLabel(type_r10), " ");
  }
}
function FleetAssetDetailComponent_form_57_div_17_option_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 108);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const category_r11 = ctx.$implicit;
    \u0275\u0275property("value", category_r11);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", category_r11, " ");
  }
}
function FleetAssetDetailComponent_form_57_div_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 84)(1, "div", 85)(2, "label", 86);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "select", 87);
    \u0275\u0275listener("ngModelChange", function FleetAssetDetailComponent_form_57_div_17_Template_select_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setEditCountry($event));
    });
    \u0275\u0275template(6, FleetAssetDetailComponent_form_57_div_17_option_6_Template, 2, 3, "option", 88);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 85)(8, "label", 89);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementStart(11, "span", 53);
    \u0275\u0275text(12, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "input", 90);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275listener("ngModelChange", function FleetAssetDetailComponent_form_57_div_17_Template_input_ngModelChange_13_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateEditDraft("nickname", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 91)(16, "mat-icon", 55);
    \u0275\u0275text(17, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 85)(21, "label", 92);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "input", 93);
    \u0275\u0275listener("ngModelChange", function FleetAssetDetailComponent_form_57_div_17_Template_input_ngModelChange_24_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateEditDraft("group", $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 85)(26, "label", 94);
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "transloco");
    \u0275\u0275elementStart(29, "span", 53);
    \u0275\u0275text(30, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "select", 95);
    \u0275\u0275listener("ngModelChange", function FleetAssetDetailComponent_form_57_div_17_Template_select_ngModelChange_31_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateEditDraft("ownerDocumentType", $event));
    });
    \u0275\u0275template(32, FleetAssetDetailComponent_form_57_div_17_option_32_Template, 2, 2, "option", 96);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 85)(34, "label", 97);
    \u0275\u0275text(35);
    \u0275\u0275pipe(36, "transloco");
    \u0275\u0275elementStart(37, "span", 53);
    \u0275\u0275text(38, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "input", 98);
    \u0275\u0275pipe(40, "transloco");
    \u0275\u0275listener("ngModelChange", function FleetAssetDetailComponent_form_57_div_17_Template_input_ngModelChange_39_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateEditDraft("ownerDocumentNumber", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "span", 91)(42, "mat-icon", 55);
    \u0275\u0275text(43, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275text(44);
    \u0275\u0275pipe(45, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 85)(47, "label", 99);
    \u0275\u0275text(48);
    \u0275\u0275pipe(49, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "select", 100);
    \u0275\u0275listener("ngModelChange", function FleetAssetDetailComponent_form_57_div_17_Template_select_ngModelChange_50_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateEditMetadata("licenseCategory", $event));
    });
    \u0275\u0275elementStart(51, "option", 101);
    \u0275\u0275text(52, "-");
    \u0275\u0275elementEnd();
    \u0275\u0275template(53, FleetAssetDetailComponent_form_57_div_17_option_53_Template, 2, 2, "option", 96);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(54, "div", 85)(55, "label", 102);
    \u0275\u0275text(56);
    \u0275\u0275pipe(57, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "input", 103);
    \u0275\u0275listener("ngModelChange", function FleetAssetDetailComponent_form_57_div_17_Template_input_ngModelChange_58_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateEditMetadata("assignedPlate", $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(59, "div", 104)(60, "label", 105);
    \u0275\u0275text(61);
    \u0275\u0275pipe(62, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "input", 106);
    \u0275\u0275listener("ngModelChange", function FleetAssetDetailComponent_form_57_div_17_Template_input_ngModelChange_63_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateEditDraft("notes", $event));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 24, "smartFleet.assets.country"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.editDraft().country);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.countryOptions());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 26, "smartFleet.drivers.fullName"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", ctx_r1.editDraft().nickname)("placeholder", \u0275\u0275pipeBind1(14, 28, "smartFleet.drivers.fullNamePlaceholder"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 30, "smartFleet.drivers.fullName"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(23, 32, "smartFleet.assets.group"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.editDraft().group);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(28, 34, "smartFleet.drivers.documentType"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", ctx_r1.editDraft().ownerDocumentType);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.driverDocumentTypes);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(36, 36, "smartFleet.drivers.documentNumber"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", ctx_r1.editDraft().ownerDocumentNumber)("placeholder", \u0275\u0275pipeBind1(40, 38, "smartFleet.drivers.documentNumberPlaceholder"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(45, 40, "smartFleet.drivers.documentRequired"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(49, 42, "smartFleet.drivers.licenseCategory"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.editMetadataString("licenseCategory"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.driverLicenseCategories);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(57, 44, "smartFleet.assets.plate"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.editMetadataString("assignedPlate"))("placeholder", ctx_r1.editPlaceholders().plate);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(62, 46, "smartFleet.assets.notes"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.editDraft().notes);
  }
}
function FleetAssetDetailComponent_form_57_ng_template_18_option_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 107);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r13 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", option_r13.code)("disabled", !option_r13.available);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.countryOptionLabel(option_r13), " ");
  }
}
function FleetAssetDetailComponent_form_57_ng_template_18_select_26_option_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 108);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const type_r15 = ctx.$implicit;
    \u0275\u0275property("value", type_r15);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "smartFleet.assets.docType." + type_r15), " ");
  }
}
function FleetAssetDetailComponent_form_57_ng_template_18_select_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "select", 125);
    \u0275\u0275listener("ngModelChange", function FleetAssetDetailComponent_form_57_ng_template_18_select_26_Template_select_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.updateEditDraft("ownerDocumentType", $event));
    });
    \u0275\u0275elementStart(1, "option", 101);
    \u0275\u0275text(2, "-");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, FleetAssetDetailComponent_form_57_ng_template_18_select_26_option_3_Template, 3, 4, "option", 96);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngModel", ctx_r1.editDraft().ownerDocumentType || "");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.coDocumentTypes);
  }
}
function FleetAssetDetailComponent_form_57_ng_template_18_ng_template_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 126);
    \u0275\u0275listener("ngModelChange", function FleetAssetDetailComponent_form_57_ng_template_18_ng_template_27_Template_input_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.updateEditDraft("ownerDocumentType", $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngModel", ctx_r1.editDraft().ownerDocumentType)("placeholder", ctx_r1.editPlaceholders().documentType);
  }
}
function FleetAssetDetailComponent_form_57_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 84)(1, "div", 85)(2, "label", 109);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "select", 110);
    \u0275\u0275listener("ngModelChange", function FleetAssetDetailComponent_form_57_ng_template_18_Template_select_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setEditCountry($event));
    });
    \u0275\u0275template(6, FleetAssetDetailComponent_form_57_ng_template_18_option_6_Template, 2, 3, "option", 88);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 85)(8, "label", 111);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "input", 112);
    \u0275\u0275listener("ngModelChange", function FleetAssetDetailComponent_form_57_ng_template_18_Template_input_ngModelChange_11_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateEditDraft("plate", $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 85)(13, "label", 113);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "input", 114);
    \u0275\u0275listener("ngModelChange", function FleetAssetDetailComponent_form_57_ng_template_18_Template_input_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateEditDraft("nickname", $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 85)(18, "label", 115);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "input", 116);
    \u0275\u0275listener("ngModelChange", function FleetAssetDetailComponent_form_57_ng_template_18_Template_input_ngModelChange_21_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateEditDraft("group", $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 85)(23, "label", 117);
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(26, FleetAssetDetailComponent_form_57_ng_template_18_select_26_Template, 4, 2, "select", 118)(27, FleetAssetDetailComponent_form_57_ng_template_18_ng_template_27_Template, 1, 2, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div", 85)(30, "label", 119);
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "input", 120);
    \u0275\u0275listener("ngModelChange", function FleetAssetDetailComponent_form_57_ng_template_18_Template_input_ngModelChange_33_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateEditDraft("ownerDocumentNumber", $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div", 85)(35, "label", 121);
    \u0275\u0275text(36);
    \u0275\u0275pipe(37, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "input", 122);
    \u0275\u0275listener("ngModelChange", function FleetAssetDetailComponent_form_57_ng_template_18_Template_input_ngModelChange_38_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateEditDraft("vin", $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div", 104)(40, "label", 123);
    \u0275\u0275text(41);
    \u0275\u0275pipe(42, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "input", 124);
    \u0275\u0275listener("ngModelChange", function FleetAssetDetailComponent_form_57_ng_template_18_Template_input_ngModelChange_43_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateEditDraft("notes", $event));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const editDocTypeTextInput_r17 = \u0275\u0275reference(28);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 19, "smartFleet.assets.country"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.editDraft().country);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.countryOptions());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 21, "smartFleet.assets.plate"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.editDraft().plate)("placeholder", ctx_r1.editPlaceholders().plate);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 23, "smartFleet.assets.nickname"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.editDraft().nickname);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(20, 25, "smartFleet.assets.group"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.editDraft().group);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(25, 27, "smartFleet.assets.documentType"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", (ctx_r1.editDraft().country || "co") === "co")("ngIfElse", editDocTypeTextInput_r17);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(32, 29, "smartFleet.assets.documentNumber"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.editDraft().ownerDocumentNumber);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(37, 31, "smartFleet.assets.vin"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.editDraft().vin);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(42, 33, "smartFleet.assets.notes"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.editDraft().notes);
  }
}
function FleetAssetDetailComponent_form_57_mat_spinner_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 64);
  }
}
function FleetAssetDetailComponent_form_57_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 72);
    \u0275\u0275listener("submit", function FleetAssetDetailComponent_form_57_Template_form_submit_0_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveEdit($event));
    });
    \u0275\u0275elementStart(1, "div", 73)(2, "div", 74)(3, "span", 75)(4, "mat-icon", 17);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 14)(7, "h2", 76);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 77);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "button", 78);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275listener("click", function FleetAssetDetailComponent_form_57_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelEdit());
    });
    \u0275\u0275elementStart(14, "mat-icon", 17);
    \u0275\u0275text(15, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div", 79);
    \u0275\u0275template(17, FleetAssetDetailComponent_form_57_div_17_Template, 64, 48, "div", 80)(18, FleetAssetDetailComponent_form_57_ng_template_18_Template, 44, 35, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 81)(21, "button", 82);
    \u0275\u0275listener("click", function FleetAssetDetailComponent_form_57_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelEdit());
    });
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "button", 83);
    \u0275\u0275template(25, FleetAssetDetailComponent_form_57_mat_spinner_25_Template, 1, 0, "mat-spinner", 33);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const editVehicleFields_r18 = \u0275\u0275reference(19);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.editDraft().type === "driver" ? "badge" : "directions_car");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 10, ctx_r1.editDraft().type === "driver" ? "smartFleet.drivers.editDriver" : "smartFleet.assets.editAsset"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.headerTitle(), " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(13, 12, "smartFleet.cancel"));
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r1.editDraft().type === "driver")("ngIfElse", editVehicleFields_r18);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(23, 14, "smartFleet.cancel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.isSaving());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isSaving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(27, 16, "smartFleet.assets.save"), " ");
  }
}
function FleetAssetDetailComponent_div_58_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 130);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.detail.noSnapshots"), " ");
  }
}
function FleetAssetDetailComponent_div_58_div_2_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 138);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 2, "smartFleet.detail.checkFailed"), ": ", section_r19.error, " ");
  }
}
function FleetAssetDetailComponent_div_58_div_2_table_8_tr_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 142);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td", 143);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r20 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, row_r20.labelKey), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.rowClasses(row_r20.variant));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r20.value, " ");
  }
}
function FleetAssetDetailComponent_div_58_div_2_table_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 139)(1, "tbody", 140);
    \u0275\u0275template(2, FleetAssetDetailComponent_div_58_div_2_table_8_tr_2_Template, 6, 5, "tr", 141);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const section_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", section_r19.rows);
  }
}
function FleetAssetDetailComponent_div_58_div_2_div_9_th_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 152);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r21 = ctx.$implicit;
    const first_r22 = ctx.first;
    \u0275\u0275classProp("fleet-sticky-cell", first_r22);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", column_r21, " ");
  }
}
function FleetAssetDetailComponent_div_58_div_2_div_9_tr_11_ng_container_1_th_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 156);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r23 = \u0275\u0275nextContext().$implicit;
    const row_r24 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.cell(row_r24, column_r23), " ");
  }
}
function FleetAssetDetailComponent_div_58_div_2_div_9_tr_11_ng_container_1_td_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 157);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r23 = \u0275\u0275nextContext().$implicit;
    const row_r24 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.cell(row_r24, column_r23), " ");
  }
}
function FleetAssetDetailComponent_div_58_div_2_div_9_tr_11_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, FleetAssetDetailComponent_div_58_div_2_div_9_tr_11_ng_container_1_th_1_Template, 2, 1, "th", 154)(2, FleetAssetDetailComponent_div_58_div_2_div_9_tr_11_ng_container_1_td_2_Template, 2, 1, "td", 155);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const first_r25 = ctx.first;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", first_r25);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !first_r25);
  }
}
function FleetAssetDetailComponent_div_58_div_2_div_9_tr_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 153);
    \u0275\u0275template(1, FleetAssetDetailComponent_div_58_div_2_div_9_tr_11_ng_container_1_Template, 3, 2, "ng-container", 141);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r19 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.listColumns(section_r19.list));
  }
}
function FleetAssetDetailComponent_div_58_div_2_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 144)(1, "div", 145);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementStart(3, "table", 146)(4, "caption", 147);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "thead", 148)(8, "tr", 149);
    \u0275\u0275template(9, FleetAssetDetailComponent_div_58_div_2_div_9_th_9_Template, 2, 3, "th", 150);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "tbody");
    \u0275\u0275template(11, FleetAssetDetailComponent_div_58_div_2_div_9_tr_11_Template, 2, 1, "tr", 151);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const section_r19 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 4, "smartFleet.checkType." + section_r19.checkType));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 6, "smartFleet.checkType." + section_r19.checkType), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r1.listColumns(section_r19.list));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", section_r19.list);
  }
}
function FleetAssetDetailComponent_div_58_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 131)(1, "div", 132)(2, "h2", 133);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 134);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, FleetAssetDetailComponent_div_58_div_2_div_7_Template, 3, 4, "div", 135)(8, FleetAssetDetailComponent_div_58_div_2_table_8_Template, 3, 1, "table", 136)(9, FleetAssetDetailComponent_div_58_div_2_div_9_Template, 12, 8, "div", 137);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r19 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 5, "smartFleet.checkType." + section_r19.checkType), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.formatDate(section_r19.observedAt));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !section_r19.isSuccessful);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", section_r19.rows.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", section_r19.list == null ? null : section_r19.list.length);
  }
}
function FleetAssetDetailComponent_div_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 127);
    \u0275\u0275template(1, FleetAssetDetailComponent_div_58_p_1_Template, 3, 3, "p", 128)(2, FleetAssetDetailComponent_div_58_div_2_Template, 10, 7, "div", 129);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.report().length);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.report());
  }
}
function FleetAssetDetailComponent_div_59_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 161);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.detail.noSnapshots"), " ");
  }
}
function FleetAssetDetailComponent_div_59_div_2_tr_21_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 172);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const summary_r26 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", summary_r26, " ");
  }
}
function FleetAssetDetailComponent_div_59_div_2_tr_21_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 173);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const snapshot_r27 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.snapshotErrorText(snapshot_r27));
  }
}
function FleetAssetDetailComponent_div_59_div_2_tr_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 153)(1, "th", 164);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 165)(4, "span", 166);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, FleetAssetDetailComponent_div_59_div_2_tr_21_span_7_Template, 2, 1, "span", 167);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 168)(9, "span", 169);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, FleetAssetDetailComponent_div_59_div_2_tr_21_span_12_Template, 2, 1, "span", 170);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 171);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_11_0;
    const snapshot_r27 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatDate(snapshot_r27.observedAt), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 7, "smartFleet.checkType." + snapshot_r27.checkType));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.snapshotSummary(snapshot_r27));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", snapshot_r27.isSuccessful !== false ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300" : "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 9, snapshot_r27.isSuccessful !== false ? "smartFleet.detail.ok" : "smartFleet.detail.failed"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", snapshot_r27.isSuccessful === false);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (tmp_11_0 = snapshot_r27.creditsSpent) !== null && tmp_11_0 !== void 0 ? tmp_11_0 : 0, " ");
  }
}
function FleetAssetDetailComponent_div_59_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 145);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275elementStart(2, "table", 146)(3, "caption", 147);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "thead", 148)(7, "tr", 149)(8, "th", 162);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th", 163);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 163);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th", 163);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "tbody");
    \u0275\u0275template(21, FleetAssetDetailComponent_div_59_div_2_tr_21_Template, 15, 11, "tr", 151);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 7, "smartFleet.detail.tab.timeline"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 9, "smartFleet.detail.tab.timeline"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 11, "smartFleet.detail.observedAt"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 13, "smartFleet.detail.check"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 15, "smartFleet.detail.result"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 17, "smartFleet.detail.credits"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.snapshots());
  }
}
function FleetAssetDetailComponent_div_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 158);
    \u0275\u0275template(1, FleetAssetDetailComponent_div_59_p_1_Template, 3, 3, "p", 159)(2, FleetAssetDetailComponent_div_59_div_2_Template, 22, 19, "div", 160);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.snapshots().length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.snapshots().length);
  }
}
function FleetAssetDetailComponent_div_60_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 161);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.alerts.empty"), " ");
  }
}
function FleetAssetDetailComponent_div_60_div_3_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 186);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const delivery_r28 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", ctx_r1.deliveryClasses(delivery_r28))("matTooltip", delivery_r28.error || delivery_r28.target || "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 4, "smartFleet.channel." + delivery_r28.channel), ": ", \u0275\u0275pipeBind1(3, 6, "smartFleet.alerts.delivery." + delivery_r28.status), " ");
  }
}
function FleetAssetDetailComponent_div_60_div_3_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 187);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const alert_r29 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.deliverySummary(alert_r29));
  }
}
function FleetAssetDetailComponent_div_60_div_3_button_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 188);
    \u0275\u0275listener("click", function FleetAssetDetailComponent_div_60_div_3_button_14_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r30);
      const alert_r29 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.acknowledge(alert_r29));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.alerts.acknowledge"), " ");
  }
}
function FleetAssetDetailComponent_div_60_div_3_span_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 189);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartFleet.alerts.acknowledged"));
  }
}
function FleetAssetDetailComponent_div_60_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 176)(1, "span", 177);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 178)(5, "p", 179);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 77);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 180);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 181);
    \u0275\u0275template(12, FleetAssetDetailComponent_div_60_div_3_span_12_Template, 4, 8, "span", 182)(13, FleetAssetDetailComponent_div_60_div_3_span_13_Template, 2, 1, "span", 183);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(14, FleetAssetDetailComponent_div_60_div_3_button_14_Template, 3, 3, "button", 184)(15, FleetAssetDetailComponent_div_60_div_3_span_15_Template, 3, 3, "span", 185);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const alert_r29 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.severityClasses(alert_r29.severity));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 9, "smartFleet.severity." + alert_r29.severity));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.alertTitle(alert_r29), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", alert_r29.message, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatDate(alert_r29.detectedAt), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", alert_r29.deliveries || \u0275\u0275pureFunction0(11, _c2));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !(alert_r29.deliveries == null ? null : alert_r29.deliveries.length));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !alert_r29.acknowledgedAt);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", alert_r29.acknowledgedAt);
  }
}
function FleetAssetDetailComponent_div_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 174);
    \u0275\u0275template(1, FleetAssetDetailComponent_div_60_p_1_Template, 3, 3, "p", 159);
    \u0275\u0275elementStart(2, "div", 140);
    \u0275\u0275template(3, FleetAssetDetailComponent_div_60_div_3_Template, 16, 12, "div", 175);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.alerts().length);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.alerts());
  }
}
function FleetAssetDetailComponent_div_61_p_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 161);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementStart(3, "a", 194);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 4, "smartFleet.rules.emptyForAsset"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", ctx_r1.createRuleLink())("queryParams", ctx_r1.createRuleQuery());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 6, "smartFleet.rules.createOne"));
  }
}
function FleetAssetDetailComponent_div_61_div_14_div_1_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 134);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rule_r31 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, "smartFleet.rules.thresholdSummary", \u0275\u0275pureFunction1(4, _c3, rule_r31.thresholdDays)));
  }
}
function FleetAssetDetailComponent_div_61_div_14_div_1_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 202);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const channel_r32 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartFleet.channel." + channel_r32));
  }
}
function FleetAssetDetailComponent_div_61_div_14_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 196)(1, "span", 60);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 197);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 198);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, FleetAssetDetailComponent_div_61_div_14_div_1_span_9_Template, 3, 6, "span", 199)(10, FleetAssetDetailComponent_div_61_div_14_div_1_span_10_Template, 3, 3, "span", 200);
    \u0275\u0275elementStart(11, "a", 201);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const rule_r31 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("opacity-50", rule_r31.isActive === false);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(rule_r31.name || \u0275\u0275pipeBind1(3, 10, "smartFleet.checkType." + rule_r31.checkType));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.ruleScopeLabel(rule_r31));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 12, "smartFleet.frequency." + rule_r31.frequency));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", rule_r31.thresholdDays);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", rule_r31.channels || \u0275\u0275pureFunction0(16, _c2));
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", ctx_r1.createRuleLink())("queryParams", ctx_r1.editRuleQuery(rule_r31));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 14, "smartFleet.rules.edit"));
  }
}
function FleetAssetDetailComponent_div_61_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 140);
    \u0275\u0275template(1, FleetAssetDetailComponent_div_61_div_14_div_1_Template, 14, 17, "div", 195);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.rules());
  }
}
function FleetAssetDetailComponent_div_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 190)(1, "div", 132)(2, "div")(3, "h2", 179);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 77);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "a", 191)(9, "mat-icon", 192);
    \u0275\u0275text(10, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(13, FleetAssetDetailComponent_div_61_p_13_Template, 6, 8, "p", 159)(14, FleetAssetDetailComponent_div_61_div_14_Template, 2, 1, "div", 193);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 7, "smartFleet.detail.rulesTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.scheduleHint(), " ");
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", ctx_r1.createRuleLink())("queryParams", ctx_r1.createRuleQuery());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 9, "smartFleet.rules.addRule"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r1.rules().length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.rules().length);
  }
}
function FleetAssetDetailComponent_div_62_p_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 206);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartFleet.detail.pdfsEmpty"), " ");
  }
}
function FleetAssetDetailComponent_div_62_div_9_div_1_mat_spinner_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 214);
  }
}
function FleetAssetDetailComponent_div_62_div_9_div_1_mat_icon_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 17);
    \u0275\u0275text(1, "download");
    \u0275\u0275elementEnd();
  }
}
function FleetAssetDetailComponent_div_62_div_9_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 208)(1, "mat-icon", 209);
    \u0275\u0275text(2, "picture_as_pdf");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 178)(4, "p", 210);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 134);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 211);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275listener("click", function FleetAssetDetailComponent_div_62_div_9_div_1_Template_button_click_9_listener() {
      const report_r34 = \u0275\u0275restoreView(_r33).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.downloadSavedReport(report_r34));
    });
    \u0275\u0275template(11, FleetAssetDetailComponent_div_62_div_9_div_1_mat_spinner_11_Template, 1, 0, "mat-spinner", 212)(12, FleetAssetDetailComponent_div_62_div_9_div_1_mat_icon_12_Template, 2, 0, "mat-icon", 213);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const report_r34 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", report_r34.templateName || \u0275\u0275pipeBind1(6, 6, "smartFleet.detail.pdfsNoTemplate"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatDate(report_r34.createdAt), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.downloadingReport() !== null)("matTooltip", \u0275\u0275pipeBind1(10, 8, "smartFleet.assets.reportDownload"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.downloadingReport() === ctx_r1.reportKey(report_r34));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.downloadingReport() !== ctx_r1.reportKey(report_r34));
  }
}
function FleetAssetDetailComponent_div_62_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 140);
    \u0275\u0275template(1, FleetAssetDetailComponent_div_62_div_9_div_1_Template, 13, 10, "div", 207);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.savedReports());
  }
}
function FleetAssetDetailComponent_div_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 203)(1, "div", 204)(2, "h2", 179);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 77);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, FleetAssetDetailComponent_div_62_p_8_Template, 3, 3, "p", 205)(9, FleetAssetDetailComponent_div_62_div_9_Template, 2, 1, "div", 193);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 4, "smartFleet.detail.pdfsTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 6, "smartFleet.detail.pdfsSubtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r1.savedReports().length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.savedReports().length);
  }
}
function FleetAssetDetailComponent_div_63_Template(rf, ctx) {
  if (rf & 1) {
    const _r35 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 215)(1, "div", 132)(2, "div")(3, "h2", 179);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 77);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 82);
    \u0275\u0275listener("click", function FleetAssetDetailComponent_div_63_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r35);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.copyInspect());
    });
    \u0275\u0275elementStart(10, "mat-icon", 192);
    \u0275\u0275text(11, "content_copy");
    \u0275\u0275elementEnd();
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "pre", 216);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 4, "smartFleet.detail.inspectTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 6, "smartFleet.detail.inspectSubtitle"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 8, "smartFleet.detail.copyInspect"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.inspectJson());
  }
}
var MS_PER_DAY = 24 * 60 * 60 * 1e3;
var DRIVER_DOCUMENT_TYPES = ["CC", "CE", "PA", "PPT"];
var CO_DOCUMENT_TYPES = ["CC", "NIT", "CE", "TI", "PA", "RC"];
var DRIVER_LICENSE_CATEGORIES = ["A2", "B1", "B2", "C1", "C2", "C3"];
var ALERT_TYPE_KEY_OVERRIDES = {
  fine_amount_changed: "smartFleet.alerts.type_comparendo_amount_changed"
};
var OK_THRESHOLD_STATUSES = {
  soat: ["VIGENTE"],
  rtm: ["APROBADA", "VIGENTE"],
  driver_license: ["ACTIVA", "VIGENTE"]
};
var CRITICAL_STATUS_VALUES = /* @__PURE__ */ new Set([
  "VENCIDO",
  "VENCIDA",
  "NO VIGENTE",
  "SUSPENDIDA",
  "SUSPENDIDO",
  "CANCELADA",
  "INACTIVA",
  "RECHAZADA"
]);
var OK_STATUS_VALUES = /* @__PURE__ */ new Set(["VIGENTE", "APROBADA", "ACTIVA", "ACTIVO"]);
var FIELD_MAP = {
  soat: [
    { keys: ["policyNumber", "id"], labelKey: "smartFleet.field.policyNumber" },
    { keys: ["insurer", "issuer"], labelKey: "smartFleet.field.insurer" },
    { keys: ["issuedAt"], labelKey: "smartFleet.field.issuedAt" },
    { keys: ["expiresAt"], labelKey: "smartFleet.field.expiresAt" },
    { keys: ["status"], labelKey: "smartFleet.field.status" }
  ],
  rtm: [
    { keys: ["certificateNumber", "id"], labelKey: "smartFleet.field.certificateNumber" },
    { keys: ["facility", "issuer"], labelKey: "smartFleet.field.facility" },
    { keys: ["issuedAt"], labelKey: "smartFleet.field.issuedAt" },
    { keys: ["expiresAt"], labelKey: "smartFleet.field.expiresAt" },
    { keys: ["status"], labelKey: "smartFleet.field.status" }
  ],
  comparendos: [
    { keys: ["total", "count"], labelKey: "smartFleet.field.ticketCount" },
    { keys: ["totalAmount"], labelKey: "smartFleet.field.totalAmount" }
  ],
  ownership: [
    { keys: ["ownerCount"], labelKey: "smartFleet.field.ownerCount" },
    { keys: ["primaryOwner"], labelKey: "smartFleet.field.primaryOwner" }
  ],
  claims: [{ keys: ["total", "count"], labelKey: "smartFleet.field.claimCount" }],
  driver_license: [
    { keys: ["fullName"], labelKey: "smartFleet.field.fullName" },
    { keys: ["driverStatus"], labelKey: "smartFleet.field.driverStatus" },
    { keys: ["documentNumber", "id"], labelKey: "smartFleet.drivers.documentNumber" },
    { keys: ["category"], labelKey: "smartFleet.field.category" },
    { keys: ["issuedAt"], labelKey: "smartFleet.field.issuedAt" },
    { keys: ["expiresAt"], labelKey: "smartFleet.field.expiresAt" },
    { keys: ["status"], labelKey: "smartFleet.field.status" },
    { keys: ["restrictions"], labelKey: "smartFleet.field.restrictions" }
  ],
  driver_fines: [
    { keys: ["total", "count"], labelKey: "smartFleet.field.ticketCount" },
    { keys: ["totalAmount"], labelKey: "smartFleet.field.totalAmount" }
  ]
};
var FleetAssetDetailComponent = class _FleetAssetDetailComponent {
  constructor() {
    this._fleetService = inject(SmartFleetService);
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._transloco = inject(TranslocoService);
    this._snackBar = inject(MatSnackBar);
    this._reports = inject(SmartReportService);
    this._lastSandboxRevision = 0;
    this._viewReady = signal(false);
    this._editBackdrop = new FleetDialogBackdropTracker();
    this.assetId = signal("");
    this.asset = signal(null);
    this.snapshots = signal([]);
    this.alerts = signal([]);
    this.rules = signal([]);
    this.isLoading = signal(false);
    this.isChecking = signal(false);
    this.isSaving = signal(false);
    this.showEditForm = signal(false);
    this.editDraft = signal({ country: "co", type: "vehicle", ownerDocumentType: "CC" });
    this.countryOptions = signal(mergeFleetCountries([{ code: "co", available: true }]));
    this.coDocumentTypes = CO_DOCUMENT_TYPES;
    this.driverDocumentTypes = DRIVER_DOCUMENT_TYPES;
    this.driverLicenseCategories = DRIVER_LICENSE_CATEGORIES;
    this.allTabs = ["report", "pdfs", "timeline", "alerts", "rules", "inspect"];
    this.activeTab = signal("report");
    this.isDriver = computed(() => this.asset()?.type === "driver");
    this.visibleTabs = computed(() => this.isDriver() ? ["report", "timeline", "alerts", "rules", "inspect"] : this.allTabs);
    this.driverDocLabel = computed(() => {
      const current = this.asset();
      if (!current?.ownerDocumentNumber)
        return "-";
      return `${current.ownerDocumentType || "ID"} ${current.ownerDocumentNumber}`.trim();
    });
    this.licenseCategory = computed(() => {
      const current = this.asset();
      const metaCat = current?.metadata?.["licenseCategory"];
      if (typeof metaCat === "string" && metaCat.trim())
        return metaCat.trim().toUpperCase();
      const stateCat = current?.lastKnownState?.["driver_license"]?.["category"];
      return typeof stateCat === "string" && stateCat.trim() ? stateCat.trim().toUpperCase() : null;
    });
    this.assignedPlate = computed(() => {
      const raw = this.asset()?.metadata?.["assignedPlate"];
      return typeof raw === "string" && raw.trim() ? raw.trim().toUpperCase() : null;
    });
    this.headerTitle = computed(() => {
      const current = this.asset();
      if (!current)
        return "-";
      if (current.type === "driver") {
        return current.nickname?.trim() || this.driverDocLabel();
      }
      return current.plate || current.vin || "-";
    });
    this.dispatchStatus = computed(() => {
      const current = this.asset();
      if (!current)
        return "unchecked";
      const type = current.type === "driver" ? "driver" : "vehicle";
      const state = current.lastKnownState ?? {};
      const thresholdChecks = type === "driver" ? ["driver_license"] : ["soat", "rtm"];
      const deltaChecks = type === "driver" ? ["driver_fines"] : ["comparendos", "ownership", "claims"];
      let hasThresholdSignal = false;
      let isGrounded = (current.alertCounts?.critical ?? 0) > 0;
      let isExpiring = (current.alertCounts?.warning ?? 0) > 0;
      for (const checkType of thresholdChecks) {
        const entry = state[checkType];
        if (!entry || typeof entry !== "object")
          continue;
        const status = typeof entry.status === "string" ? entry.status.trim().toUpperCase() : null;
        const okList = OK_THRESHOLD_STATUSES[checkType];
        const hasExpiry = Boolean(entry.expiresAt);
        if (hasExpiry || status)
          hasThresholdSignal = true;
        if (status && okList && !okList.includes(status)) {
          isGrounded = true;
          continue;
        }
        if (!hasExpiry)
          continue;
        const timestamp = new Date(String(entry.expiresAt)).getTime();
        if (Number.isNaN(timestamp))
          continue;
        const days = Math.floor((timestamp - Date.now()) / MS_PER_DAY);
        if (days < 0) {
          isGrounded = true;
        } else if (days <= 30) {
          isExpiring = true;
        }
      }
      if (type === "driver" && (state["driver_fines"]?.count ?? 0) > 0)
        isExpiring = true;
      if (type === "vehicle" && (state["comparendos"]?.count ?? 0) > 0)
        isExpiring = true;
      const hasDeltaSignal = deltaChecks.some((checkType) => Boolean(state[checkType]?.checkedAt));
      if (!hasThresholdSignal && !hasDeltaSignal && !isGrounded && !isExpiring) {
        return "unchecked";
      }
      if (isGrounded)
        return "grounded";
      if (isExpiring)
        return "expiring";
      return "compliant";
    });
    this.savedReports = computed(() => savedReportsOf(this.asset()));
    this.downloadingReport = signal(null);
    this.editPlaceholders = computed(() => getFleetCountryPlaceholders(this.editDraft().country));
    this.canSaveEdit = computed(() => {
      const draft = this.editDraft();
      if (draft.type === "driver") {
        return Boolean(draft.ownerDocumentType?.trim() && draft.ownerDocumentNumber?.trim() && draft.nickname?.trim());
      }
      return Boolean(draft.plate?.trim() || draft.vin?.trim());
    });
    this.report = computed(() => {
      const newest = /* @__PURE__ */ new Map();
      for (const snapshot of this.snapshots()) {
        if (!newest.has(snapshot.checkType))
          newest.set(snapshot.checkType, snapshot);
      }
      return [...newest.values()].map((snapshot) => this._buildSection(snapshot));
    });
    this.openAlerts = computed(() => this.alerts().filter((alert) => !alert.acknowledgedAt));
    this.activeRules = computed(() => this.rules().filter((rule) => rule.isActive !== false));
    this.scheduleHint = computed(() => {
      const active = this.activeRules();
      if (!active.length) {
        return this._transloco.translate("smartFleet.detail.scheduleNoRules");
      }
      const labels = [
        ...new Set(active.map((rule) => {
          if (rule.frequency === "custom" && rule.intervalDays) {
            return this._transloco.translate("smartFleet.rules.customFrequencySummary", {
              days: rule.intervalDays
            });
          }
          return this._transloco.translate(`smartFleet.frequency.${rule.frequency || "weekly"}`);
        }))
      ];
      return this._transloco.translate("smartFleet.detail.scheduleHint", {
        frequencies: labels.join(", "),
        count: active.length
      });
    });
    this.inspectPayload = computed(() => {
      const newestByType = {};
      for (const snapshot of this.snapshots()) {
        if (!newestByType[snapshot.checkType])
          newestByType[snapshot.checkType] = snapshot;
      }
      return {
        asset: {
          id: this.asset()?._id,
          type: this.asset()?.type || "vehicle",
          plate: this.asset()?.plate,
          ownerDocumentType: this.asset()?.ownerDocumentType,
          ownerDocumentNumber: this.asset()?.ownerDocumentNumber,
          country: this.asset()?.country,
          nextCheckAt: this.asset()?.nextCheckAt,
          lastCheckedAt: this.asset()?.lastCheckedAt,
          lastKnownState: this.asset()?.lastKnownState ?? {}
        },
        rules: this.rules().map((rule) => ({
          id: rule._id,
          checkType: rule.checkType,
          featureCode: rule.featureCode,
          frequency: rule.frequency,
          channels: rule.channels,
          isActive: rule.isActive,
          thresholdDays: rule.thresholdDays,
          webhookUrl: rule.webhookUrl
        })),
        newestSnapshots: Object.fromEntries(Object.entries(newestByType).map(([checkType, snapshot]) => [
          checkType,
          {
            featureCode: snapshot.featureCode,
            fingerprint: snapshot.fingerprint,
            creditsSpent: snapshot.creditsSpent,
            observedAt: snapshot.observedAt,
            isSuccessful: snapshot.isSuccessful,
            error: snapshot.error,
            normalized: snapshot.normalized
          }
        ]))
      };
    });
    effect(() => {
      const revision = this._fleetService.sandboxRevision();
      if (revision > 0 && revision !== this._lastSandboxRevision) {
        this._lastSandboxRevision = revision;
        if (this.assetId()) {
          this._load();
        }
      }
    });
    effect(() => {
      const ready = this._viewReady();
      const open = Boolean(this.showEditForm() && this.asset());
      if (!ready)
        return;
      syncModalDialog(this._editAssetDialog?.nativeElement, open);
    });
  }
  ngAfterViewInit() {
    this._viewReady.set(true);
  }
  ngOnInit() {
    const id = this._route.snapshot.paramMap.get("id") ?? "";
    this.assetId.set(id);
    this._loadCountries();
    this._load();
    if (this._route.snapshot.queryParamMap.get("edit") === "1") {
      this.showEditForm.set(true);
    }
  }
  setActiveTab(tab) {
    this.activeTab.set(tab);
  }
  onTabKeydown(event) {
    const tabs = this.visibleTabs();
    const currentIndex = tabs.indexOf(this.activeTab());
    if (currentIndex === -1)
      return;
    let nextIndex = -1;
    if (event.key === "ArrowRight")
      nextIndex = (currentIndex + 1) % tabs.length;
    else if (event.key === "ArrowLeft")
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home")
      nextIndex = 0;
    else if (event.key === "End")
      nextIndex = tabs.length - 1;
    if (nextIndex === -1)
      return;
    event.preventDefault();
    const nextTab = tabs[nextIndex];
    this.setActiveTab(nextTab);
    if (typeof document !== "undefined") {
      const el = document.getElementById(`fleet-detail-tab-${nextTab}`);
      el?.focus();
      el?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }
  dispatchBadgeClasses(status) {
    switch (status) {
      case "compliant":
        return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300";
      case "expiring":
        return "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300";
      case "grounded":
        return "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300";
      default:
        return "bg-stone-100 text-stone-600 dark:bg-gray-800 dark:text-stone-300";
    }
  }
  dispatchBadgeIcon(status) {
    switch (status) {
      case "compliant":
        return "verified";
      case "expiring":
        return "schedule";
      case "grounded":
        return "block";
      default:
        return "hourglass_empty";
    }
  }
  dispatchBadgeKey(status) {
    switch (status) {
      case "compliant":
        return "smartFleet.assets.statusCompliant";
      case "expiring":
        return "smartFleet.dashboard.readinessExpiringSoon";
      case "grounded":
        return "smartFleet.assets.statusGrounded";
      default:
        return "smartFleet.dashboard.readinessNoData";
    }
  }
  driverDocTypeLabel(type) {
    if (type === "PPT")
      return "PPT";
    return this._transloco.translate(`smartFleet.assets.docType.${type}`);
  }
  alertTitle(alert) {
    const key = ALERT_TYPE_KEY_OVERRIDES[alert.type] ?? `smartFleet.alerts.type_${alert.type}`;
    const translated = this._transloco.translate(key);
    return translated && translated !== key ? translated : alert.title;
  }
  getCountryFlag(country) {
    return getFleetCountryFlag(country);
  }
  countryLabel(code) {
    return this._transloco.translate(`smartFleet.countries.${code || "co"}`);
  }
  countryOptionLabel(option) {
    const base = `${this.getCountryFlag(option.code)} ${this.countryLabel(option.code)}`;
    if (option.available)
      return base;
    return `${base} - ${this._transloco.translate("smartFleet.assets.comingSoon")}`;
  }
  openEdit() {
    const current = this.asset();
    if (!current)
      return;
    this.editDraft.set({
      country: current.country || "co",
      type: current.type || "vehicle",
      plate: current.plate || "",
      vin: current.vin || "",
      nickname: current.nickname || "",
      group: current.group || "",
      ownerDocumentType: current.ownerDocumentType || (current.type === "driver" ? "CC" : ""),
      ownerDocumentNumber: current.ownerDocumentNumber || "",
      notes: current.notes || "",
      metadata: __spreadValues({}, current.metadata ?? {})
    });
    this.showEditForm.set(true);
  }
  cancelEdit() {
    this.showEditForm.set(false);
  }
  onEditDialogNativeClose() {
    if (this.showEditForm()) {
      this.showEditForm.set(false);
    }
  }
  onEditDialogPointerDown(event) {
    this._editBackdrop.onPointerDown(event, this._editAssetDialog?.nativeElement);
  }
  onEditDialogPointerUp(event) {
    if (this._editBackdrop.shouldDismissOnPointerUp(event, this._editAssetDialog?.nativeElement)) {
      this.cancelEdit();
    }
  }
  updateEditDraft(field, value) {
    this.editDraft.update((draft) => __spreadProps(__spreadValues({}, draft), { [field]: value }));
  }
  editMetadataString(key) {
    const val = this.editDraft().metadata?.[key];
    return typeof val === "string" ? val : "";
  }
  updateEditMetadata(key, value) {
    this.editDraft.update((draft) => {
      const nextMeta = __spreadValues({}, draft.metadata ?? {});
      const trimmed = value.trim();
      if (trimmed)
        nextMeta[key] = key === "assignedPlate" ? trimmed.toUpperCase() : trimmed;
      else
        delete nextMeta[key];
      return __spreadProps(__spreadValues({}, draft), { metadata: nextMeta });
    });
  }
  setEditCountry(code) {
    const option = this.countryOptions().find((entry) => entry.code === code);
    if (!option?.available)
      return;
    this.updateEditDraft("country", code);
  }
  saveEdit(event) {
    if (event?.currentTarget instanceof HTMLFormElement && !event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity();
      return;
    }
    if (!this.canSaveEdit() || this.isSaving())
      return;
    const draft = this.editDraft();
    const isDriver = draft.type === "driver";
    this.isSaving.set(true);
    const payload = isDriver ? {
      country: draft.country,
      nickname: draft.nickname,
      group: draft.group || null,
      ownerDocumentType: draft.ownerDocumentType,
      ownerDocumentNumber: draft.ownerDocumentNumber,
      notes: draft.notes,
      metadata: draft.metadata
    } : {
      country: draft.country,
      plate: draft.plate,
      vin: draft.vin,
      nickname: draft.nickname,
      group: draft.group || null,
      ownerDocumentType: draft.ownerDocumentType,
      ownerDocumentNumber: draft.ownerDocumentNumber,
      notes: draft.notes
    };
    this._fleetService.updateAsset(this.assetId(), payload).subscribe({
      next: (response) => {
        this.isSaving.set(false);
        this.showEditForm.set(false);
        this.asset.set(response.data);
        this._snackBar.open(this._transloco.translate(isDriver ? "smartFleet.drivers.updated" : "smartFleet.assets.updated"), void 0, { duration: 3e3 });
      },
      error: (err) => {
        this.isSaving.set(false);
        console.error("[SmartFleet] updateAsset error", err);
        this._snackBar.open(this._transloco.translate("smartFleet.assets.updateFailed"), void 0, { duration: 5e3 });
      }
    });
  }
  _loadCountries() {
    this._fleetService.getCountries().subscribe({
      next: (response) => {
        this.countryOptions.set(mergeFleetCountries(response.data?.countries ?? []));
      },
      error: () => {
        this.countryOptions.set(mergeFleetCountries([{ code: "co", available: true }]));
      }
    });
  }
  checkNow() {
    this.isChecking.set(true);
    this._fleetService.checkAssetNow(this.assetId()).subscribe({
      next: (response) => {
        this.isChecking.set(false);
        const types = response.data?.checkTypes?.length ?? 0;
        const message = response.data?.settled ? this._transloco.translate("smartFleet.assets.checkCompleted", { count: types }) : this._transloco.translate("smartFleet.assets.checkQueued");
        this._snackBar.open(message, void 0, { duration: 5e3 });
        this._load();
        this.activeTab.set("report");
      },
      error: (err) => {
        this.isChecking.set(false);
        console.error("[SmartFleet] checkNow error", err);
        const detail = err?.error;
        const code = detail?.message || detail?.code || "";
        if (String(code).includes("fleet_plan_required") || String(code).includes("insufficient_credits")) {
          this._snackBar.open(this._transloco.translate("smartFleet.assets.checkSkipped.insufficient_credits"), this._transloco.translate("smartFleet.dashboard.addCredits"), { duration: 8e3 }).onAction().subscribe(() => void this._router.navigate(["/add-credits"]));
          return;
        }
        const known = [
          "no_active_rules",
          "no_due_rules",
          "insufficient_credits",
          "client_inactive",
          "missing_identifiers"
        ];
        const key = known.find((entry) => String(code).includes(entry));
        this._snackBar.open(key ? this._transloco.translate(`smartFleet.assets.checkSkipped.${key}`) : this._transloco.translate("smartFleet.assets.checkFailed"), this._transloco.translate("smartFleet.dismiss"), { duration: 7e3 });
      }
    });
  }
  reportKey(report) {
    return `${report.reportId}:${report.rowIndex}`;
  }
  downloadSavedReport(report) {
    return __async(this, null, function* () {
      const asset = this.asset();
      if (!asset || this.downloadingReport())
        return;
      this.downloadingReport.set(this.reportKey(report));
      try {
        const pdf = yield pdfBlobFromResponse(yield firstValueFrom(this._reports.downloadReport(report.reportId, report.rowIndex)));
        if (!pdf)
          throw new Error("pdf");
        const url = URL.createObjectURL(pdf);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = fleetReportFileName(asset, report.templateName);
        anchor.click();
        setTimeout(() => URL.revokeObjectURL(url), 2e3);
      } catch (err) {
        console.error("[SmartFleet] download saved report error", err);
        this._snackBar.open(this._transloco.translate("smartFleet.assets.reportFailed"), void 0, {
          duration: 4e3
        });
      } finally {
        this.downloadingReport.set(null);
      }
    });
  }
  acknowledge(alert) {
    this._fleetService.acknowledgeAlert(alert._id).subscribe({
      next: () => this._loadAlerts(),
      error: (err) => console.error("[SmartFleet] acknowledge error", err)
    });
  }
  severityClasses(severity) {
    switch (severity) {
      case "critical":
        return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300";
      case "warning":
        return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300";
      default:
        return "bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-300";
    }
  }
  rowClasses(variant) {
    switch (variant) {
      case "critical":
        return "text-red-600 dark:text-red-400";
      case "warning":
        return "text-amber-600 dark:text-amber-400";
      case "ok":
        return "text-emerald-600 dark:text-emerald-400";
      default:
        return "text-stone-900 dark:text-white";
    }
  }
  formatDate(value) {
    if (!value)
      return "-";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString();
  }
  deliverySummary(alert) {
    if (!alert.deliveries?.length) {
      return this._transloco.translate("smartFleet.detail.noDeliveries");
    }
    return alert.deliveries.map((delivery) => `${delivery.channel}: ${delivery.status}`).join(", ");
  }
  deliveryClasses(delivery) {
    switch (delivery.status) {
      case "sent":
        return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300";
      case "failed":
        return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300";
      case "skipped":
        return "bg-stone-100 text-stone-600 dark:bg-gray-800 dark:text-stone-300";
      default:
        return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300";
    }
  }
  createRuleLink() {
    return ["/smart-fleet/watch-rules"];
  }
  createRuleQuery() {
    return { asset: this.assetId(), create: "1" };
  }
  editRuleQuery(rule) {
    return { edit: rule._id };
  }
  inspectJson() {
    return JSON.stringify(this.inspectPayload(), null, 2);
  }
  copyInspect() {
    void navigator.clipboard?.writeText(this.inspectJson()).then(() => {
      this._snackBar.open(this._transloco.translate("smartFleet.detail.inspectCopied"), void 0, {
        duration: 2e3
      });
    });
  }
  listColumns(rows) {
    if (!rows?.length)
      return [];
    return Object.keys(rows[0]).slice(0, 5);
  }
  cell(row, column) {
    const value = row[column];
    if (value === null || value === void 0)
      return "-";
    if (typeof value === "object")
      return JSON.stringify(value);
    return String(value);
  }
  snapshotSummary(snapshot) {
    if (snapshot.isSuccessful === false)
      return "";
    const normalized = snapshot.normalized ?? {};
    const current = normalized["current"] && typeof normalized["current"] === "object" ? normalized["current"] : null;
    if (snapshot.checkType === "driver_license" || snapshot.checkType === "soat" || snapshot.checkType === "rtm") {
      const parts = [];
      const category = normalized["category"] ?? current?.["category"];
      const status = normalized["status"] ?? current?.["status"];
      const expiresAt = normalized["expiresAt"] ?? current?.["expiresAt"];
      if (category)
        parts.push(String(category));
      if (status)
        parts.push(String(status));
      if (expiresAt) {
        const date = new Date(String(expiresAt));
        parts.push(Number.isNaN(date.getTime()) ? String(expiresAt) : date.toLocaleDateString());
      }
      return parts.join(" \xB7 ");
    }
    if (snapshot.checkType === "comparendos" || snapshot.checkType === "driver_fines") {
      const count = Number(normalized["total"] ?? normalized["count"] ?? 0);
      const totalAmount = Number(normalized["totalAmount"] ?? 0);
      if (count === 0)
        return this._transloco.translate("smartFleet.assets.finesClearChip");
      const finesLabel = this._transloco.translate("smartFleet.assets.finesChip", { count });
      return totalAmount > 0 ? `${finesLabel} \xB7 ${totalAmount.toLocaleString()}` : finesLabel;
    }
    return "";
  }
  _load() {
    this.isLoading.set(true);
    this._fleetService.getAsset(this.assetId()).subscribe({
      next: (response) => {
        this.asset.set(response.data);
        this.isLoading.set(false);
        if (response.data?.type === "driver" && this.activeTab() === "pdfs") {
          this.activeTab.set("report");
        }
        if (this.showEditForm() && response.data) {
          this.openEdit();
        }
      },
      error: (err) => {
        this.isLoading.set(false);
        console.error("[SmartFleet] getAsset error", err);
      }
    });
    this._fleetService.getAssetTimeline(this.assetId(), { limit: 60 }).subscribe({
      next: (response) => {
        const payload = response.data;
        const snapshots = Array.isArray(payload) ? payload : payload?.snapshots ?? [];
        this.snapshots.set(snapshots);
      },
      error: (err) => console.error("[SmartFleet] getAssetTimeline error", err)
    });
    this._loadAlerts();
    this._loadRules();
  }
  _loadRules() {
    this._fleetService.getApplicableRules(this.assetId()).subscribe({
      next: (response) => this.rules.set(response.data?.rules ?? []),
      error: (err) => console.error("[SmartFleet] getApplicableRules error", err)
    });
  }
  ruleScopeLabel(rule) {
    const assetId = typeof rule.asset === "string" ? rule.asset : rule.asset?._id || null;
    if (assetId)
      return this._transloco.translate("smartFleet.rules.scopeAsset");
    if (rule.group)
      return rule.group;
    return this._transloco.translate("smartFleet.rules.scopeFleet");
  }
  snapshotErrorText(snapshot) {
    const error = snapshot.error;
    if (!error)
      return null;
    return typeof error === "string" ? error : error.message || null;
  }
  _loadAlerts() {
    this._fleetService.getAlerts({ asset: this.assetId(), status: "all", perPage: 50 }).subscribe({
      next: (response) => this.alerts.set(response.data ?? []),
      error: (err) => console.error("[SmartFleet] getAlerts error", err)
    });
  }
  /**
   * Style variants are data-driven: an expired document renders red and a valid one
   * green, rather than every field looking the same.
   */
  _variantForExpiry(value) {
    const timestamp = new Date(String(value)).getTime();
    if (Number.isNaN(timestamp))
      return "neutral";
    const days = Math.floor((timestamp - Date.now()) / MS_PER_DAY);
    if (days < 0)
      return "critical";
    if (days <= 30)
      return "warning";
    return "ok";
  }
  _variantForField(key, value, checkType) {
    if (key === "expiresAt")
      return this._variantForExpiry(value);
    if (key === "status" || key === "driverStatus") {
      const upper = String(value).trim().toUpperCase();
      if (CRITICAL_STATUS_VALUES.has(upper))
        return "critical";
      if (OK_STATUS_VALUES.has(upper))
        return "ok";
    }
    if ((checkType === "comparendos" || checkType === "driver_fines") && (key === "total" || key === "count" || key === "totalAmount")) {
      return Number(value) > 0 ? "warning" : "ok";
    }
    return "neutral";
  }
  _formatFieldValue(key, value) {
    if (typeof value === "object")
      return JSON.stringify(value);
    if (key === "issuedAt" || key === "expiresAt") {
      const date = new Date(String(value));
      if (!Number.isNaN(date.getTime()))
        return date.toLocaleDateString();
    }
    if (key === "totalAmount" && typeof value === "number") {
      return value.toLocaleString();
    }
    return String(value);
  }
  _buildSection(snapshot) {
    const normalized = snapshot.normalized ?? {};
    const current = normalized["current"] && typeof normalized["current"] === "object" ? normalized["current"] : null;
    const fields = FIELD_MAP[snapshot.checkType] ?? [];
    const rows = [];
    for (const field of fields) {
      let matchedKey = field.keys[0];
      let value;
      for (const candidateKey of field.keys) {
        const candidate = normalized[candidateKey] ?? current?.[candidateKey];
        if (candidate !== null && candidate !== void 0 && candidate !== "") {
          matchedKey = candidateKey;
          value = candidate;
          break;
        }
      }
      if (value === void 0 && snapshot.checkType === "ownership") {
        const owners = Array.isArray(normalized["owners"]) ? normalized["owners"] : [];
        if (matchedKey === "ownerCount" && owners.length)
          value = owners.length;
        if (matchedKey === "primaryOwner" && owners[0]?.["fullName"])
          value = owners[0]["fullName"];
      }
      if (value === null || value === void 0 || value === "")
        continue;
      rows.push({
        labelKey: field.labelKey,
        value: this._formatFieldValue(matchedKey, value),
        variant: this._variantForField(matchedKey, value, snapshot.checkType)
      });
    }
    const listKey = ["comparendos", "owners", "claims", "items"].find((key) => Array.isArray(normalized[key]) && normalized[key].length > 0);
    return {
      checkType: snapshot.checkType,
      observedAt: snapshot.observedAt,
      isSuccessful: snapshot.isSuccessful !== false,
      error: this.snapshotErrorText(snapshot),
      rows,
      listTitle: listKey,
      list: listKey ? normalized[listKey] : void 0
    };
  }
  static {
    this.\u0275fac = function FleetAssetDetailComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _FleetAssetDetailComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FleetAssetDetailComponent, selectors: [["fleet-asset-detail"]], viewQuery: function FleetAssetDetailComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._editAssetDialog = _t.first);
      }
    }, decls: 64, vars: 46, consts: [["editAssetDialog", ""], ["editVehicleFields", ""], ["editDocTypeTextInput", ""], [1, "fleet-shell", "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-stone-50", "dark:bg-gray-950"], [1, "fleet-shell__header", "border-b", "border-stone-200/90", "bg-white/90", "px-4", "py-4", "backdrop-blur-sm", "dark:border-gray-800", "dark:bg-gray-950/90", "sm:px-5", "sm:py-6", "md:px-8", "md:py-8"], [1, "mx-auto", "flex", "w-full", "max-w-7xl", "flex-col", "gap-5"], [1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-stone-500", "dark:text-stone-400"], ["routerLink", "/smart-fleet", 1, "cursor-pointer", "text-stone-700", "underline-offset-4", "hover:underline", "dark:text-stone-300"], ["svgIcon", "heroicons_solid:chevron-right", 1, "icon-size-4", "mx-2", "text-stone-400"], ["routerLink", "/smart-fleet/assets", 1, "cursor-pointer", "text-stone-700", "underline-offset-4", "hover:underline", "dark:text-stone-300", 3, "queryParams"], [1, "cursor-default", "text-stone-600", "dark:text-stone-300"], [1, "fleet-page-head", "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "flex", "min-w-0", "items-start", "gap-3"], ["mat-icon-button", "", "type", "button", "routerLink", "/smart-fleet/assets", 1, "shrink-0", "!text-stone-600", "dark:!text-stone-300", 3, "queryParams", "matTooltip"], [1, "min-w-0"], [1, "flex", "flex-wrap", "items-center", "gap-2"], ["aria-hidden", "true", 1, "inline-flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-xl", "bg-amber-50", "text-amber-700", "dark:bg-amber-950/40", "dark:text-amber-300"], [1, "icon-size-5"], [1, "text-2xl", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white", "md:text-3xl"], ["class", "rounded-lg bg-stone-100 px-2.5 py-1 font-mono text-xs font-semibold text-stone-800 dark:bg-gray-800 dark:text-stone-200", 4, "ngIf"], ["class", "rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-300", 4, "ngIf"], ["class", "inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1 font-mono text-xs font-semibold text-stone-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200", 4, "ngIf"], ["class", "inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-950 dark:text-stone-300", 4, "ngIf"], ["class", "inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold uppercase tracking-wide", 3, "ngClass", 4, "ngIf"], [1, "mt-1.5", "flex", "flex-wrap", "items-center", "gap-2", "text-sm", "text-stone-500", "dark:text-stone-400"], [4, "ngIf"], ["class", "inline-flex items-center rounded-lg bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-700 dark:bg-gray-800 dark:text-stone-300", 4, "ngIf"], ["class", "mt-3 flex flex-wrap gap-3 text-xs text-stone-600 dark:text-stone-300", 4, "ngIf"], [1, "mt-2", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "fleet-actions", "flex", "w-full", "flex-wrap", "items-center", "gap-2", "sm:w-auto", "sm:shrink-0"], ["mat-stroked-button", "", "type", "button", 1, "fleet-tactile-btn", "w-full", "rounded-xl", "!px-5", "!py-2", "sm:w-auto", 3, "click"], [1, "mr-2", "icon-size-5"], ["mat-flat-button", "", "type", "button", 1, "fleet-tactile-btn", "w-full", "rounded-xl", "!bg-amber-600", "!px-6", "!py-2", "!text-white", "hover:!bg-amber-700", "dark:!bg-amber-500", "dark:!text-gray-950", "dark:hover:!bg-amber-400", "sm:w-auto", 3, "click", "disabled"], ["diameter", "18", "class", "mr-2", 4, "ngIf"], ["class", "mr-2 icon-size-5", 4, "ngIf"], ["role", "tablist", 1, "fleet-tablist", "border-b", "border-stone-200", "dark:border-gray-800", 3, "keydown"], ["type", "button", "role", "tab", "class", "px-4 py-2.5 text-sm font-medium text-stone-600 transition-colors hover:text-stone-900 dark:text-stone-400 dark:hover:text-white", 3, "id", "click", 4, "ngFor", "ngForOf"], [1, "fleet-shell__main", "flex", "flex-auto", "flex-col", "px-4", "py-6", "sm:px-5", "sm:py-8", "md:px-8", "md:py-10"], [1, "mx-auto", "flex", "w-full", "max-w-7xl", "flex-col", "gap-6"], ["class", "grid gap-4", 4, "ngIf"], ["aria-labelledby", "fleet-detail-edit-title", 1, "fleet-modal-dialog", 3, "close", "pointerdown", "pointerup"], ["class", "flex max-h-[90dvh] min-h-0 flex-col overflow-hidden", 3, "submit", 4, "ngIf"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-report", "class", "flex flex-col gap-6", 4, "ngIf"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-timeline", "class", "overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900", 4, "ngIf"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-alerts", "class", "overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900", 4, "ngIf"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-rules", "class", "rounded-2xl border border-stone-200/90 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900", 4, "ngIf"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-pdfs", "class", "rounded-2xl border border-stone-200/90 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900", 4, "ngIf"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-inspect", "class", "rounded-2xl border border-stone-200/90 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900", 4, "ngIf"], [1, "rounded-lg", "bg-stone-100", "px-2.5", "py-1", "font-mono", "text-xs", "font-semibold", "text-stone-800", "dark:bg-gray-800", "dark:text-stone-200"], [1, "rounded-lg", "border", "border-amber-200", "bg-amber-50", "px-2.5", "py-1", "text-xs", "font-semibold", "text-amber-800", "dark:border-amber-800/60", "dark:bg-amber-950/40", "dark:text-amber-300"], [1, "inline-flex", "items-center", "gap-1", "rounded-lg", "border", "border-stone-200", "bg-stone-50", "px-2.5", "py-1", "font-mono", "text-xs", "font-semibold", "text-stone-700", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200"], [1, "icon-size-3.5", "text-stone-400"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-stone-200", "bg-stone-50", "px-2.5", "py-1", "text-xs", "font-medium", "text-stone-700", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-stone-300"], ["aria-hidden", "true"], [1, "inline-flex", "items-center", "gap-1", "rounded-lg", "px-2.5", "py-1", "text-xs", "font-semibold", "uppercase", "tracking-wide", 3, "ngClass"], ["aria-hidden", "true", 1, "icon-size-4"], [1, "inline-flex", "items-center", "rounded-lg", "bg-stone-100", "px-2", "py-0.5", "text-xs", "font-medium", "text-stone-700", "dark:bg-gray-800", "dark:text-stone-300"], [1, "mt-3", "flex", "flex-wrap", "gap-3", "text-xs", "text-stone-600", "dark:text-stone-300"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "px-3", "py-1.5", "dark:border-gray-700", "dark:bg-gray-950"], [1, "icon-size-4", "text-stone-400"], [1, "font-semibold", "text-stone-900", "dark:text-white"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "border", "border-amber-200", "bg-amber-50", "px-3", "py-1.5", "text-amber-900", "dark:border-amber-900/50", "dark:bg-amber-950/40", "dark:text-amber-200", 3, "matTooltip"], [1, "icon-size-4"], [1, "font-semibold"], ["diameter", "18", 1, "mr-2"], ["type", "button", "role", "tab", 1, "px-4", "py-2.5", "text-sm", "font-medium", "text-stone-600", "transition-colors", "hover:text-stone-900", "dark:text-stone-400", "dark:hover:text-white", 3, "click", "id"], [1, "grid", "gap-4"], [1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-5", "dark:border-gray-800", "dark:bg-gray-900"], [1, "fleet-skeleton", "h-5", "w-44"], [1, "mt-4", "space-y-3"], [1, "fleet-skeleton", "h-10", "w-full"], [1, "fleet-skeleton", "h-10", "w-3/4"], [1, "flex", "max-h-[90dvh]", "min-h-0", "flex-col", "overflow-hidden", 3, "submit"], [1, "fleet-modal-dialog__header"], [1, "flex", "min-w-0", "flex-1", "items-start", "gap-3"], [1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-xl", "bg-amber-100", "text-amber-700", "dark:bg-amber-500/20", "dark:text-amber-300"], ["id", "fleet-detail-edit-title", 1, "text-base", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "text-stone-500", "dark:text-stone-400"], ["type", "button", 1, "inline-flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-stone-200/80", "bg-stone-100/70", "text-stone-500", "transition-colors", "hover:bg-stone-200/80", "hover:text-stone-900", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-gray-400", "dark:hover:bg-gray-700", "dark:hover:text-gray-100", 3, "click"], [1, "fleet-modal-dialog__body"], ["class", "mt-4 grid gap-4 md:grid-cols-3", 4, "ngIf", "ngIfElse"], [1, "fleet-modal-dialog__footer", "fleet-form-actions"], ["mat-stroked-button", "", "type", "button", 1, "rounded-xl", 3, "click"], ["mat-flat-button", "", "type", "submit", 1, "fleet-tactile-btn", "rounded-xl", "!bg-amber-600", "!px-6", "!py-2", "!text-white", "hover:!bg-amber-700", "dark:!bg-amber-500", "dark:!text-gray-950", "dark:hover:!bg-amber-400", 3, "disabled"], [1, "mt-4", "grid", "gap-4", "md:grid-cols-3"], [1, "fleet-field", "flex", "flex-col", "gap-1"], ["for", "detail-edit-driver-country", 1, "text-xs", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], ["id", "detail-edit-driver-country", "name", "editCountry", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", "dark:focus:border-amber-400", 3, "ngModelChange", "ngModel"], [3, "value", "disabled", 4, "ngFor", "ngForOf"], ["for", "detail-edit-driver-name", 1, "text-xs", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], ["id", "detail-edit-driver-name", "type", "text", "required", "", "name", "editNickname", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", "dark:focus:border-amber-400", 3, "ngModelChange", "ngModel", "placeholder"], [1, "fleet-field-error"], ["for", "detail-edit-driver-group", 1, "text-xs", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], ["id", "detail-edit-driver-group", "type", "text", "name", "editGroup", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", "dark:focus:border-amber-400", 3, "ngModelChange", "ngModel"], ["for", "detail-edit-driver-doc-type", 1, "text-xs", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], ["id", "detail-edit-driver-doc-type", "required", "", "name", "editDocType", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", "dark:focus:border-amber-400", 3, "ngModelChange", "ngModel"], [3, "value", 4, "ngFor", "ngForOf"], ["for", "detail-edit-driver-doc-number", 1, "text-xs", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], ["id", "detail-edit-driver-doc-number", "type", "text", "required", "", "minlength", "4", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", "name", "editDocNumber", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", "dark:focus:border-amber-400", 3, "ngModelChange", "ngModel", "placeholder"], ["for", "detail-edit-driver-category", 1, "text-xs", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], ["id", "detail-edit-driver-category", "name", "editLicenseCategory", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", "dark:focus:border-amber-400", 3, "ngModelChange", "ngModel"], ["value", ""], ["for", "detail-edit-driver-plate", 1, "text-xs", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], ["id", "detail-edit-driver-plate", "type", "text", "autocorrect", "off", "autocapitalize", "characters", "spellcheck", "false", "name", "editAssignedPlate", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "uppercase", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", "dark:focus:border-amber-400", 3, "ngModelChange", "ngModel", "placeholder"], [1, "fleet-field", "flex", "flex-col", "gap-1", "md:col-span-2"], ["for", "detail-edit-driver-notes", 1, "text-xs", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], ["id", "detail-edit-driver-notes", "type", "text", "name", "editNotes", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", "dark:focus:border-amber-400", 3, "ngModelChange", "ngModel"], [3, "value", "disabled"], [3, "value"], ["for", "detail-edit-country", 1, "text-xs", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], ["id", "detail-edit-country", "name", "editCountry", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", "dark:focus:border-amber-400", 3, "ngModelChange", "ngModel"], ["for", "detail-edit-plate", 1, "text-xs", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], ["id", "detail-edit-plate", "type", "text", "autocorrect", "off", "autocapitalize", "characters", "spellcheck", "false", "name", "editPlate", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "uppercase", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", "dark:focus:border-amber-400", 3, "ngModelChange", "ngModel", "placeholder"], ["for", "detail-edit-nickname", 1, "text-xs", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], ["id", "detail-edit-nickname", "type", "text", "name", "editNickname", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", "dark:focus:border-amber-400", 3, "ngModelChange", "ngModel"], ["for", "detail-edit-group", 1, "text-xs", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], ["id", "detail-edit-group", "type", "text", "name", "editGroup", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", "dark:focus:border-amber-400", 3, "ngModelChange", "ngModel"], ["for", "detail-edit-doc-type", 1, "text-xs", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], ["id", "detail-edit-doc-type", "name", "editDocType", "class", "rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:focus:border-amber-400", 3, "ngModel", "ngModelChange", 4, "ngIf", "ngIfElse"], ["for", "detail-edit-doc-number", 1, "text-xs", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], ["id", "detail-edit-doc-number", "type", "text", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", "name", "editDocNumber", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", "dark:focus:border-amber-400", 3, "ngModelChange", "ngModel"], ["for", "detail-edit-vin", 1, "text-xs", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], ["id", "detail-edit-vin", "type", "text", "autocorrect", "off", "autocapitalize", "characters", "spellcheck", "false", "name", "editVin", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "uppercase", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", "dark:focus:border-amber-400", 3, "ngModelChange", "ngModel"], ["for", "detail-edit-notes", 1, "text-xs", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], ["id", "detail-edit-notes", "type", "text", "name", "editNotes", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", "dark:focus:border-amber-400", 3, "ngModelChange", "ngModel"], ["id", "detail-edit-doc-type", "name", "editDocType", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", "dark:focus:border-amber-400", 3, "ngModelChange", "ngModel"], ["id", "detail-edit-doc-type", "type", "text", "autocorrect", "off", "autocapitalize", "characters", "spellcheck", "false", "name", "editDocType", 1, "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-sm", "uppercase", "text-stone-900", "focus:border-amber-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", "dark:focus:border-amber-400", 3, "ngModelChange", "ngModel", "placeholder"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-report", 1, "flex", "flex-col", "gap-6"], ["class", "rounded-2xl border border-stone-200/90 bg-white px-5 py-12 text-center text-sm text-stone-500 shadow-sm dark:border-gray-800 dark:bg-gray-900 dark:text-stone-400", 4, "ngIf"], ["class", "overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900", 4, "ngFor", "ngForOf"], [1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "px-5", "py-12", "text-center", "text-sm", "text-stone-500", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900", "dark:text-stone-400"], [1, "overflow-hidden", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "border-b", "border-stone-200/90", "px-5", "py-4", "dark:border-gray-800"], [1, "text-base", "font-semibold", "text-stone-900", "dark:text-white"], [1, "text-xs", "text-stone-500", "dark:text-stone-400"], ["class", "px-5 py-4 text-sm text-red-600 dark:text-red-400", 4, "ngIf"], ["class", "fleet-kv-table w-full", 4, "ngIf"], ["class", "border-t border-stone-200/90 dark:border-gray-800", 4, "ngIf"], [1, "px-5", "py-4", "text-sm", "text-red-600", "dark:text-red-400"], [1, "fleet-kv-table", "w-full"], [1, "divide-y", "divide-stone-200/90", "dark:divide-gray-800"], [4, "ngFor", "ngForOf"], [1, "w-2/5", "px-5", "py-2.5", "text-xs", "uppercase", "text-stone-500", "dark:text-stone-400"], [1, "px-5", "py-2.5", "text-sm", "font-semibold", 3, "ngClass"], [1, "border-t", "border-stone-200/90", "dark:border-gray-800"], ["tabindex", "0", "role", "region", 1, "fleet-table-region"], [1, "w-full", "text-left"], [1, "sr-only"], [1, "bg-stone-50", "dark:bg-gray-950/50"], [1, "text-left", "text-xs", "font-medium", "uppercase", "text-stone-500", "dark:text-stone-400"], ["scope", "col", "class", "border-b border-stone-200/90 px-5 py-2.5 dark:border-gray-800", 3, "fleet-sticky-cell", 4, "ngFor", "ngForOf"], ["class", "text-sm", 4, "ngFor", "ngForOf"], ["scope", "col", 1, "border-b", "border-stone-200/90", "px-5", "py-2.5", "dark:border-gray-800"], [1, "text-sm"], ["scope", "row", "class", "fleet-sticky-cell border-b border-stone-200/90 px-5 py-2 font-medium text-stone-900 dark:border-gray-800 dark:text-white", 4, "ngIf"], ["class", "border-b border-stone-200/90 px-5 py-2 text-stone-700 dark:border-gray-800 dark:text-stone-300", 4, "ngIf"], ["scope", "row", 1, "fleet-sticky-cell", "border-b", "border-stone-200/90", "px-5", "py-2", "font-medium", "text-stone-900", "dark:border-gray-800", "dark:text-white"], [1, "border-b", "border-stone-200/90", "px-5", "py-2", "text-stone-700", "dark:border-gray-800", "dark:text-stone-300"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-timeline", 1, "overflow-hidden", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900"], ["class", "px-5 py-12 text-center text-sm text-stone-500 dark:text-stone-400", 4, "ngIf"], ["tabindex", "0", "role", "region", "class", "fleet-table-region", 4, "ngIf"], [1, "px-5", "py-12", "text-center", "text-sm", "text-stone-500", "dark:text-stone-400"], ["scope", "col", 1, "fleet-sticky-cell", "border-b", "border-stone-200/90", "px-5", "py-3", "dark:border-gray-800"], ["scope", "col", 1, "border-b", "border-stone-200/90", "px-5", "py-3", "dark:border-gray-800"], ["scope", "row", 1, "fleet-sticky-cell", "border-b", "border-stone-200/90", "px-5", "py-2.5", "text-xs", "font-normal", "text-stone-500", "dark:border-gray-800", "dark:text-stone-400"], [1, "border-b", "border-stone-200/90", "px-5", "py-2.5", "text-stone-700", "dark:border-gray-800", "dark:text-stone-300"], [1, "font-medium", "text-stone-900", "dark:text-white"], ["class", "mt-0.5 block text-xs text-stone-500 dark:text-stone-400", 4, "ngIf"], [1, "border-b", "border-stone-200/90", "px-5", "py-2.5", "dark:border-gray-800"], [1, "rounded-lg", "px-2", "py-0.5", "text-xs", "font-medium", 3, "ngClass"], ["class", "ml-2 text-xs text-red-500 dark:text-red-400", 4, "ngIf"], [1, "border-b", "border-stone-200/90", "px-5", "py-2.5", "text-stone-600", "dark:border-gray-800", "dark:text-stone-300"], [1, "mt-0.5", "block", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "ml-2", "text-xs", "text-red-500", "dark:text-red-400"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-alerts", 1, "overflow-hidden", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900"], ["class", "flex flex-wrap items-start gap-3 px-5 py-4", 4, "ngFor", "ngForOf"], [1, "flex", "flex-wrap", "items-start", "gap-3", "px-5", "py-4"], [1, "rounded-lg", "px-2", "py-0.5", "text-xs", "font-semibold", "uppercase", 3, "ngClass"], [1, "min-w-0", "flex-1"], [1, "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-1", "text-xs", "text-stone-400"], [1, "mt-2", "flex", "flex-wrap", "gap-1.5"], ["class", "inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-medium", 3, "ngClass", "matTooltip", 4, "ngFor", "ngForOf"], ["class", "text-[11px] text-stone-400", 4, "ngIf"], ["mat-stroked-button", "", "type", "button", "class", "shrink-0 rounded-xl", 3, "click", 4, "ngIf"], ["class", "shrink-0 text-xs text-emerald-600 dark:text-emerald-400", 4, "ngIf"], [1, "inline-flex", "items-center", "gap-1", "rounded-lg", "px-2", "py-0.5", "text-[11px]", "font-medium", 3, "ngClass", "matTooltip"], [1, "text-[11px]", "text-stone-400"], ["mat-stroked-button", "", "type", "button", 1, "shrink-0", "rounded-xl", 3, "click"], [1, "shrink-0", "text-xs", "text-emerald-600", "dark:text-emerald-400"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-rules", 1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900"], ["mat-flat-button", "", 1, "fleet-tactile-btn", "rounded-xl", "!bg-amber-600", "!px-4", "!py-2", "!text-white", "hover:!bg-amber-700", "dark:!bg-amber-500", "dark:!text-gray-950", "dark:hover:!bg-amber-400", 3, "routerLink", "queryParams"], [1, "mr-1", "icon-size-5"], ["class", "divide-y divide-stone-200/90 dark:divide-gray-800", 4, "ngIf"], [1, "font-semibold", "text-amber-700", "underline", "underline-offset-4", "dark:text-amber-400", 3, "routerLink", "queryParams"], ["class", "flex flex-wrap items-center gap-3 px-5 py-3 text-sm", 3, "opacity-50", 4, "ngFor", "ngForOf"], [1, "flex", "flex-wrap", "items-center", "gap-3", "px-5", "py-3", "text-sm"], [1, "rounded-lg", "bg-amber-50", "px-2", "py-0.5", "text-xs", "font-medium", "text-amber-800", "dark:bg-amber-950/40", "dark:text-amber-300"], [1, "rounded-lg", "bg-stone-100", "px-2", "py-0.5", "text-xs", "font-medium", "uppercase", "text-stone-600", "dark:bg-gray-800", "dark:text-stone-300"], ["class", "text-xs text-stone-500 dark:text-stone-400", 4, "ngIf"], ["class", "rounded-lg bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-600 dark:bg-gray-800 dark:text-stone-300", 4, "ngFor", "ngForOf"], [1, "ml-auto", "text-xs", "font-semibold", "text-amber-700", "underline", "underline-offset-4", "dark:text-amber-400", 3, "routerLink", "queryParams"], [1, "rounded-lg", "bg-stone-100", "px-2", "py-0.5", "text-xs", "font-medium", "text-stone-600", "dark:bg-gray-800", "dark:text-stone-300"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-pdfs", 1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900"], [1, "border-b", "border-stone-200/90", "px-5", "py-4", "dark:border-gray-800"], ["class", "px-5 py-10 text-center text-sm text-stone-500 dark:text-stone-400", 4, "ngIf"], [1, "px-5", "py-10", "text-center", "text-sm", "text-stone-500", "dark:text-stone-400"], ["class", "flex flex-wrap items-center gap-3 px-5 py-3", 4, "ngFor", "ngForOf"], [1, "flex", "flex-wrap", "items-center", "gap-3", "px-5", "py-3"], [1, "icon-size-6", "text-amber-600", "dark:text-amber-400"], [1, "truncate", "text-sm", "font-medium", "text-stone-900", "dark:text-white"], ["mat-icon-button", "", "type", "button", 1, "!text-amber-600", "dark:!text-amber-400", 3, "click", "disabled", "matTooltip"], ["diameter", "18", 4, "ngIf"], ["class", "icon-size-5", 4, "ngIf"], ["diameter", "18"], ["role", "tabpanel", "aria-labelledby", "fleet-detail-tab-inspect", 1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900"], [1, "max-h-[32rem]", "overflow-auto", "px-5", "py-4", "font-mono", "text-xs", "leading-relaxed", "text-stone-700", "dark:text-stone-300"]], template: function FleetAssetDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 3)(1, "header", 4)(2, "div", 5);
        \u0275\u0275element(3, "fleet-nav");
        \u0275\u0275elementStart(4, "div", 6)(5, "a", 7);
        \u0275\u0275text(6);
        \u0275\u0275pipe(7, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275element(8, "mat-icon", 8);
        \u0275\u0275elementStart(9, "a", 9);
        \u0275\u0275text(10);
        \u0275\u0275pipe(11, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275element(12, "mat-icon", 8);
        \u0275\u0275elementStart(13, "span", 10);
        \u0275\u0275text(14);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(15, "div", 11)(16, "div", 12)(17, "button", 13);
        \u0275\u0275pipe(18, "transloco");
        \u0275\u0275elementStart(19, "mat-icon");
        \u0275\u0275text(20, "arrow_back");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(21, "div", 14)(22, "div", 15)(23, "span", 16)(24, "mat-icon", 17);
        \u0275\u0275text(25);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(26, "h1", 18);
        \u0275\u0275text(27);
        \u0275\u0275elementEnd();
        \u0275\u0275template(28, FleetAssetDetailComponent_span_28_Template, 2, 1, "span", 19)(29, FleetAssetDetailComponent_span_29_Template, 3, 4, "span", 20)(30, FleetAssetDetailComponent_span_30_Template, 4, 1, "span", 21)(31, FleetAssetDetailComponent_span_31_Template, 4, 2, "span", 22)(32, FleetAssetDetailComponent_span_32_Template, 5, 5, "span", 23);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "div", 24);
        \u0275\u0275template(34, FleetAssetDetailComponent_span_34_Template, 2, 1, "span", 25)(35, FleetAssetDetailComponent_span_35_Template, 2, 1, "span", 26);
        \u0275\u0275elementEnd();
        \u0275\u0275template(36, FleetAssetDetailComponent_div_36_Template, 15, 9, "div", 27);
        \u0275\u0275elementStart(37, "p", 28);
        \u0275\u0275text(38);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(39, "div", 29)(40, "button", 30);
        \u0275\u0275listener("click", function FleetAssetDetailComponent_Template_button_click_40_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.openEdit());
        });
        \u0275\u0275elementStart(41, "mat-icon", 31);
        \u0275\u0275text(42, "edit");
        \u0275\u0275elementEnd();
        \u0275\u0275text(43);
        \u0275\u0275pipe(44, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(45, "button", 32);
        \u0275\u0275listener("click", function FleetAssetDetailComponent_Template_button_click_45_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.checkNow());
        });
        \u0275\u0275template(46, FleetAssetDetailComponent_mat_spinner_46_Template, 1, 0, "mat-spinner", 33)(47, FleetAssetDetailComponent_mat_icon_47_Template, 2, 0, "mat-icon", 34);
        \u0275\u0275text(48);
        \u0275\u0275pipe(49, "transloco");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(50, "div", 35);
        \u0275\u0275listener("keydown", function FleetAssetDetailComponent_Template_div_keydown_50_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onTabKeydown($event));
        });
        \u0275\u0275template(51, FleetAssetDetailComponent_button_51_Template, 3, 6, "button", 36);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(52, "main", 37)(53, "div", 38);
        \u0275\u0275template(54, FleetAssetDetailComponent_div_54_Template, 7, 0, "div", 39);
        \u0275\u0275elementStart(55, "dialog", 40, 0);
        \u0275\u0275listener("close", function FleetAssetDetailComponent_Template_dialog_close_55_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onEditDialogNativeClose());
        })("pointerdown", function FleetAssetDetailComponent_Template_dialog_pointerdown_55_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onEditDialogPointerDown($event));
        })("pointerup", function FleetAssetDetailComponent_Template_dialog_pointerup_55_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onEditDialogPointerUp($event));
        });
        \u0275\u0275template(57, FleetAssetDetailComponent_form_57_Template, 28, 18, "form", 41);
        \u0275\u0275elementEnd();
        \u0275\u0275template(58, FleetAssetDetailComponent_div_58_Template, 3, 2, "div", 42)(59, FleetAssetDetailComponent_div_59_Template, 3, 2, "div", 43)(60, FleetAssetDetailComponent_div_60_Template, 4, 2, "div", 44)(61, FleetAssetDetailComponent_div_61_Template, 15, 11, "div", 45)(62, FleetAssetDetailComponent_div_62_Template, 10, 8, "div", 46)(63, FleetAssetDetailComponent_div_63_Template, 16, 10, "div", 47);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        let tmp_10_0;
        let tmp_15_0;
        let tmp_16_0;
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 34, "smartFleet.title"));
        \u0275\u0275advance(3);
        \u0275\u0275property("queryParams", ctx.isDriver() ? \u0275\u0275pureFunction0(44, _c1) : null);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 36, ctx.isDriver() ? "smartFleet.drivers.title" : "smartFleet.nav.assets"));
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.headerTitle());
        \u0275\u0275advance(3);
        \u0275\u0275property("queryParams", ctx.isDriver() ? \u0275\u0275pureFunction0(45, _c1) : null)("matTooltip", \u0275\u0275pipeBind1(18, 38, "smartFleet.back"));
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.isDriver() ? "badge" : "directions_car");
        \u0275\u0275advance();
        \u0275\u0275classProp("font-mono", !ctx.isDriver());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.headerTitle(), " ");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.isDriver() && ((tmp_10_0 = ctx.asset()) == null ? null : tmp_10_0.ownerDocumentNumber));
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.isDriver() && ctx.licenseCategory());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.isDriver() && ctx.assignedPlate());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.asset());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.asset());
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", !ctx.isDriver() && ((tmp_15_0 = ctx.asset()) == null ? null : tmp_15_0.nickname));
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", (tmp_16_0 = ctx.asset()) == null ? null : tmp_16_0.group);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.asset());
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.scheduleHint(), " ");
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(44, 40, "smartFleet.assets.edit"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.isChecking());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.isChecking());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.isChecking());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(49, 42, "smartFleet.assets.checkNow"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275attribute("aria-label", ctx.headerTitle());
        \u0275\u0275advance();
        \u0275\u0275property("ngForOf", ctx.visibleTabs());
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.isLoading() && !ctx.asset());
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.showEditForm() && ctx.asset());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.activeTab() === "report");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.activeTab() === "timeline");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.activeTab() === "alerts");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.activeTab() === "rules");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.activeTab() === "pdfs" && !ctx.isDriver());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.activeTab() === "inspect");
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      NgForOf,
      NgIf,
      FormsModule,
      \u0275NgNoValidate,
      NgSelectOption,
      \u0275NgSelectMultipleOption,
      DefaultValueAccessor,
      SelectControlValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      MinLengthValidator,
      NgModel,
      NgForm,
      TranslocoModule,
      TranslocoPipe,
      RouterModule,
      RouterLink,
      MatButtonModule,
      MatAnchor,
      MatButton,
      MatIconButton,
      MatIconModule,
      MatIcon,
      MatTooltipModule,
      MatTooltip,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSnackBarModule,
      FleetNavComponent
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FleetAssetDetailComponent, [{
    type: Component,
    args: [{ selector: "fleet-asset-detail", standalone: true, imports: [
      CommonModule,
      FormsModule,
      TranslocoModule,
      RouterModule,
      MatButtonModule,
      MatIconModule,
      MatTooltipModule,
      MatProgressSpinnerModule,
      MatSnackBarModule,
      FleetNavComponent
    ], encapsulation: ViewEncapsulation.None, template: `<div class="fleet-shell flex min-h-screen min-w-0 flex-auto flex-col bg-stone-50 dark:bg-gray-950">
    <header
        class="fleet-shell__header border-b border-stone-200/90 bg-white/90 px-4 py-4 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-950/90 sm:px-5 sm:py-6 md:px-8 md:py-8"
    >
        <div class="mx-auto flex w-full max-w-7xl flex-col gap-5">
            <fleet-nav />

            <div
                class="flex flex-wrap items-center text-xs font-medium leading-none text-stone-500 dark:text-stone-400"
            >
                <a
                    routerLink="/smart-fleet"
                    class="cursor-pointer text-stone-700 underline-offset-4 hover:underline dark:text-stone-300"
                    >{{ 'smartFleet.title' | transloco }}</a
                >
                <mat-icon
                    class="icon-size-4 mx-2 text-stone-400"
                    svgIcon="heroicons_solid:chevron-right"
                ></mat-icon>
                <a
                    routerLink="/smart-fleet/assets"
                    [queryParams]="isDriver() ? { type: 'driver' } : null"
                    class="cursor-pointer text-stone-700 underline-offset-4 hover:underline dark:text-stone-300"
                    >{{ (isDriver() ? 'smartFleet.drivers.title' : 'smartFleet.nav.assets') | transloco }}</a
                >
                <mat-icon
                    class="icon-size-4 mx-2 text-stone-400"
                    svgIcon="heroicons_solid:chevron-right"
                ></mat-icon>
                <span class="cursor-default text-stone-600 dark:text-stone-300">{{
                    headerTitle()
                }}</span>
            </div>

            <div class="fleet-page-head flex flex-wrap items-start justify-between gap-3">
                <div class="flex min-w-0 items-start gap-3">
                    <button
                        mat-icon-button
                        type="button"
                        routerLink="/smart-fleet/assets"
                        [queryParams]="isDriver() ? { type: 'driver' } : null"
                        [matTooltip]="'smartFleet.back' | transloco"
                        class="shrink-0 !text-stone-600 dark:!text-stone-300"
                    >
                        <mat-icon>arrow_back</mat-icon>
                    </button>
                    <div class="min-w-0">
                        <div class="flex flex-wrap items-center gap-2">
                            <span
                                class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                                aria-hidden="true"
                            >
                                <mat-icon class="icon-size-5">{{ isDriver() ? 'badge' : 'directions_car' }}</mat-icon>
                            </span>
                            <h1
                                class="text-2xl font-semibold tracking-tight text-stone-900 dark:text-white md:text-3xl"
                                [class.font-mono]="!isDriver()"
                            >
                                {{ headerTitle() }}
                            </h1>
                            <span
                                *ngIf="isDriver() && asset()?.ownerDocumentNumber"
                                class="rounded-lg bg-stone-100 px-2.5 py-1 font-mono text-xs font-semibold text-stone-800 dark:bg-gray-800 dark:text-stone-200"
                            >
                                {{ driverDocLabel() }}
                            </span>
                            <span
                                *ngIf="isDriver() && licenseCategory() as cat"
                                class="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-300"
                            >
                                {{ 'smartFleet.drivers.licenseCategory' | transloco }}: {{ cat }}
                            </span>
                            <span
                                *ngIf="isDriver() && assignedPlate() as plate"
                                class="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1 font-mono text-xs font-semibold text-stone-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200"
                            >
                                <mat-icon class="icon-size-3.5 text-stone-400">directions_car</mat-icon>
                                {{ plate }}
                            </span>
                            <span
                                *ngIf="asset()"
                                class="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-950 dark:text-stone-300"
                            >
                                <span aria-hidden="true">{{
                                    getCountryFlag(asset()?.country || 'co')
                                }}</span>
                                {{ countryLabel(asset()?.country) }}
                            </span>
                            <span
                                *ngIf="asset()"
                                class="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold uppercase tracking-wide"
                                [ngClass]="dispatchBadgeClasses(dispatchStatus())"
                            >
                                <mat-icon class="icon-size-4" aria-hidden="true">{{
                                    dispatchBadgeIcon(dispatchStatus())
                                }}</mat-icon>
                                {{ dispatchBadgeKey(dispatchStatus()) | transloco }}
                            </span>
                        </div>
                        <div class="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-stone-500 dark:text-stone-400">
                            <span *ngIf="!isDriver() && asset()?.nickname">{{ asset()?.nickname }}</span>
                            <span
                                *ngIf="asset()?.group"
                                class="inline-flex items-center rounded-lg bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-700 dark:bg-gray-800 dark:text-stone-300"
                            >
                                {{ asset()?.group }}
                            </span>
                        </div>
                        <div
                            class="mt-3 flex flex-wrap gap-3 text-xs text-stone-600 dark:text-stone-300"
                            *ngIf="asset()"
                        >
                            <span
                                class="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 dark:border-gray-700 dark:bg-gray-950"
                            >
                                <mat-icon class="icon-size-4 text-stone-400">history</mat-icon>
                                {{ 'smartFleet.assets.lastChecked' | transloco }}:
                                <strong class="font-semibold text-stone-900 dark:text-white">{{
                                    formatDate(asset()?.lastCheckedAt)
                                }}</strong>
                            </span>
                            <span
                                class="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-200"
                                [matTooltip]="scheduleHint()"
                            >
                                <mat-icon class="icon-size-4">schedule</mat-icon>
                                {{ 'smartFleet.assets.nextCheck' | transloco }}:
                                <strong class="font-semibold">{{
                                    formatDate(asset()?.nextCheckAt)
                                }}</strong>
                            </span>
                        </div>
                        <p class="mt-2 text-xs text-stone-500 dark:text-stone-400">
                            {{ scheduleHint() }}
                        </p>
                    </div>
                </div>
                <div class="fleet-actions flex w-full flex-wrap items-center gap-2 sm:w-auto sm:shrink-0">
                    <button
                        mat-stroked-button
                        type="button"
                        (click)="openEdit()"
                        class="fleet-tactile-btn w-full rounded-xl !px-5 !py-2 sm:w-auto"
                    >
                        <mat-icon class="mr-2 icon-size-5">edit</mat-icon>
                        {{ 'smartFleet.assets.edit' | transloco }}
                    </button>
                    <button
                        mat-flat-button
                        type="button"
                        [disabled]="isChecking()"
                        (click)="checkNow()"
                        class="fleet-tactile-btn w-full rounded-xl !bg-amber-600 !px-6 !py-2 !text-white hover:!bg-amber-700 dark:!bg-amber-500 dark:!text-gray-950 dark:hover:!bg-amber-400 sm:w-auto"
                    >
                        <mat-spinner *ngIf="isChecking()" diameter="18" class="mr-2"></mat-spinner>
                        <mat-icon *ngIf="!isChecking()" class="mr-2 icon-size-5">refresh</mat-icon>
                        {{ 'smartFleet.assets.checkNow' | transloco }}
                    </button>
                </div>
            </div>

            <div
                role="tablist"
                class="fleet-tablist border-b border-stone-200 dark:border-gray-800"
                [attr.aria-label]="headerTitle()"
                (keydown)="onTabKeydown($event)"
            >
                <button
                    *ngFor="let tab of visibleTabs()"
                    type="button"
                    role="tab"
                    [id]="'fleet-detail-tab-' + tab"
                    [attr.aria-selected]="activeTab() === tab"
                    [attr.tabindex]="activeTab() === tab ? 0 : -1"
                    (click)="setActiveTab(tab)"
                    class="px-4 py-2.5 text-sm font-medium text-stone-600 transition-colors hover:text-stone-900 dark:text-stone-400 dark:hover:text-white"
                >
                    {{ 'smartFleet.detail.tab.' + tab | transloco }}
                </button>
            </div>
        </div>
    </header>

    <main class="fleet-shell__main flex flex-auto flex-col px-4 py-6 sm:px-5 sm:py-8 md:px-8 md:py-10">
        <div class="mx-auto flex w-full max-w-7xl flex-col gap-6">
            <div class="grid gap-4" *ngIf="isLoading() && !asset()">
                <div class="rounded-2xl border border-stone-200/90 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
                    <div class="fleet-skeleton h-5 w-44"></div>
                    <div class="mt-4 space-y-3">
                        <div class="fleet-skeleton h-10 w-full"></div>
                        <div class="fleet-skeleton h-10 w-full"></div>
                        <div class="fleet-skeleton h-10 w-3/4"></div>
                    </div>
                </div>
            </div>

            <!-- Edit asset / driver modal dialog -->
            <dialog
                #editAssetDialog
                class="fleet-modal-dialog"
                aria-labelledby="fleet-detail-edit-title"
                (close)="onEditDialogNativeClose()"
                (pointerdown)="onEditDialogPointerDown($event)"
                (pointerup)="onEditDialogPointerUp($event)"
            >
                <form
                    *ngIf="showEditForm() && asset()"
                    (submit)="saveEdit($event)"
                    class="flex max-h-[90dvh] min-h-0 flex-col overflow-hidden"
                >
                    <div class="fleet-modal-dialog__header">
                        <div class="flex min-w-0 flex-1 items-start gap-3">
                            <span
                                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300"
                            >
                                <mat-icon class="icon-size-5">{{
                                    editDraft().type === 'driver' ? 'badge' : 'directions_car'
                                }}</mat-icon>
                            </span>
                            <div class="min-w-0">
                                <h2 id="fleet-detail-edit-title" class="text-base font-semibold text-stone-900 dark:text-white">
                                    {{
                                        (editDraft().type === 'driver'
                                            ? 'smartFleet.drivers.editDriver'
                                            : 'smartFleet.assets.editAsset') | transloco
                                    }}
                                </h2>
                                <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                                    {{ headerTitle() }}
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            (click)="cancelEdit()"
                            [attr.aria-label]="'smartFleet.cancel' | transloco"
                            class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-stone-200/80 bg-stone-100/70 text-stone-500 transition-colors hover:bg-stone-200/80 hover:text-stone-900 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-100"
                        >
                            <mat-icon class="icon-size-5">close</mat-icon>
                        </button>
                    </div>

                    <div class="fleet-modal-dialog__body">

                <div class="mt-4 grid gap-4 md:grid-cols-3" *ngIf="editDraft().type === 'driver'; else editVehicleFields">
                    <div class="fleet-field flex flex-col gap-1">
                        <label for="detail-edit-driver-country" class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                            'smartFleet.assets.country' | transloco
                        }}</label>
                        <select
                            id="detail-edit-driver-country"
                            [ngModel]="editDraft().country"
                            (ngModelChange)="setEditCountry($event)"
                            name="editCountry"
                            class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:focus:border-amber-400"
                        >
                            <option
                                *ngFor="let option of countryOptions()"
                                [value]="option.code"
                                [disabled]="!option.available"
                            >
                                {{ countryOptionLabel(option) }}
                            </option>
                        </select>
                    </div>
                    <div class="fleet-field flex flex-col gap-1">
                        <label for="detail-edit-driver-name" class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">
                            {{ 'smartFleet.drivers.fullName' | transloco }} <span aria-hidden="true">*</span>
                        </label>
                        <input
                            id="detail-edit-driver-name"
                            type="text"
                            required
                            [ngModel]="editDraft().nickname"
                            (ngModelChange)="updateEditDraft('nickname', $event)"
                            name="editNickname"
                            [placeholder]="'smartFleet.drivers.fullNamePlaceholder' | transloco"
                            class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:focus:border-amber-400"
                        />
                        <span class="fleet-field-error">
                            <mat-icon class="icon-size-4" aria-hidden="true">error_outline</mat-icon>
                            {{ 'smartFleet.drivers.fullName' | transloco }}
                        </span>
                    </div>
                    <div class="fleet-field flex flex-col gap-1">
                        <label for="detail-edit-driver-group" class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                            'smartFleet.assets.group' | transloco
                        }}</label>
                        <input
                            id="detail-edit-driver-group"
                            type="text"
                            [ngModel]="editDraft().group"
                            (ngModelChange)="updateEditDraft('group', $event)"
                            name="editGroup"
                            class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:focus:border-amber-400"
                        />
                    </div>
                    <div class="fleet-field flex flex-col gap-1">
                        <label for="detail-edit-driver-doc-type" class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">
                            {{ 'smartFleet.drivers.documentType' | transloco }} <span aria-hidden="true">*</span>
                        </label>
                        <select
                            id="detail-edit-driver-doc-type"
                            required
                            [ngModel]="editDraft().ownerDocumentType"
                            (ngModelChange)="updateEditDraft('ownerDocumentType', $event)"
                            name="editDocType"
                            class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:focus:border-amber-400"
                        >
                            <option *ngFor="let type of driverDocumentTypes" [value]="type">
                                {{ driverDocTypeLabel(type) }}
                            </option>
                        </select>
                    </div>
                    <div class="fleet-field flex flex-col gap-1">
                        <label for="detail-edit-driver-doc-number" class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">
                            {{ 'smartFleet.drivers.documentNumber' | transloco }} <span aria-hidden="true">*</span>
                        </label>
                        <input
                            id="detail-edit-driver-doc-number"
                            type="text"
                            required
                            minlength="4"
                            autocorrect="off"
                            autocapitalize="none"
                            spellcheck="false"
                            [ngModel]="editDraft().ownerDocumentNumber"
                            (ngModelChange)="updateEditDraft('ownerDocumentNumber', $event)"
                            name="editDocNumber"
                            [placeholder]="'smartFleet.drivers.documentNumberPlaceholder' | transloco"
                            class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:focus:border-amber-400"
                        />
                        <span class="fleet-field-error">
                            <mat-icon class="icon-size-4" aria-hidden="true">error_outline</mat-icon>
                            {{ 'smartFleet.drivers.documentRequired' | transloco }}
                        </span>
                    </div>
                    <div class="fleet-field flex flex-col gap-1">
                        <label for="detail-edit-driver-category" class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                            'smartFleet.drivers.licenseCategory' | transloco
                        }}</label>
                        <select
                            id="detail-edit-driver-category"
                            [ngModel]="editMetadataString('licenseCategory')"
                            (ngModelChange)="updateEditMetadata('licenseCategory', $event)"
                            name="editLicenseCategory"
                            class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:focus:border-amber-400"
                        >
                            <option value="">-</option>
                            <option *ngFor="let category of driverLicenseCategories" [value]="category">
                                {{ category }}
                            </option>
                        </select>
                    </div>
                    <div class="fleet-field flex flex-col gap-1">
                        <label for="detail-edit-driver-plate" class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                            'smartFleet.assets.plate' | transloco
                        }}</label>
                        <input
                            id="detail-edit-driver-plate"
                            type="text"
                            autocorrect="off"
                            autocapitalize="characters"
                            spellcheck="false"
                            [ngModel]="editMetadataString('assignedPlate')"
                            (ngModelChange)="updateEditMetadata('assignedPlate', $event)"
                            name="editAssignedPlate"
                            [placeholder]="editPlaceholders().plate"
                            class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm uppercase text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:focus:border-amber-400"
                        />
                    </div>
                    <div class="fleet-field flex flex-col gap-1 md:col-span-2">
                        <label for="detail-edit-driver-notes" class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                            'smartFleet.assets.notes' | transloco
                        }}</label>
                        <input
                            id="detail-edit-driver-notes"
                            type="text"
                            [ngModel]="editDraft().notes"
                            (ngModelChange)="updateEditDraft('notes', $event)"
                            name="editNotes"
                            class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:focus:border-amber-400"
                        />
                    </div>
                </div>

                <ng-template #editVehicleFields>
                    <div class="mt-4 grid gap-4 md:grid-cols-3">
                        <div class="fleet-field flex flex-col gap-1">
                            <label for="detail-edit-country" class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                                'smartFleet.assets.country' | transloco
                            }}</label>
                            <select
                                id="detail-edit-country"
                                [ngModel]="editDraft().country"
                                (ngModelChange)="setEditCountry($event)"
                                name="editCountry"
                                class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:focus:border-amber-400"
                            >
                                <option
                                    *ngFor="let option of countryOptions()"
                                    [value]="option.code"
                                    [disabled]="!option.available"
                                >
                                    {{ countryOptionLabel(option) }}
                                </option>
                            </select>
                        </div>
                        <div class="fleet-field flex flex-col gap-1">
                            <label for="detail-edit-plate" class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                                'smartFleet.assets.plate' | transloco
                            }}</label>
                            <input
                                id="detail-edit-plate"
                                type="text"
                                autocorrect="off"
                                autocapitalize="characters"
                                spellcheck="false"
                                [ngModel]="editDraft().plate"
                                (ngModelChange)="updateEditDraft('plate', $event)"
                                name="editPlate"
                                class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm uppercase text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:focus:border-amber-400"
                                [placeholder]="editPlaceholders().plate"
                            />
                        </div>
                        <div class="fleet-field flex flex-col gap-1">
                            <label for="detail-edit-nickname" class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                                'smartFleet.assets.nickname' | transloco
                            }}</label>
                            <input
                                id="detail-edit-nickname"
                                type="text"
                                [ngModel]="editDraft().nickname"
                                (ngModelChange)="updateEditDraft('nickname', $event)"
                                name="editNickname"
                                class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:focus:border-amber-400"
                            />
                        </div>
                        <div class="fleet-field flex flex-col gap-1">
                            <label for="detail-edit-group" class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                                'smartFleet.assets.group' | transloco
                            }}</label>
                            <input
                                id="detail-edit-group"
                                type="text"
                                [ngModel]="editDraft().group"
                                (ngModelChange)="updateEditDraft('group', $event)"
                                name="editGroup"
                                class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:focus:border-amber-400"
                            />
                        </div>
                        <div class="fleet-field flex flex-col gap-1">
                            <label for="detail-edit-doc-type" class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                                'smartFleet.assets.documentType' | transloco
                            }}</label>
                            <select
                                *ngIf="(editDraft().country || 'co') === 'co'; else editDocTypeTextInput"
                                id="detail-edit-doc-type"
                                [ngModel]="editDraft().ownerDocumentType || ''"
                                (ngModelChange)="updateEditDraft('ownerDocumentType', $event)"
                                name="editDocType"
                                class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:focus:border-amber-400"
                            >
                                <option value="">-</option>
                                <option *ngFor="let type of coDocumentTypes" [value]="type">
                                    {{ 'smartFleet.assets.docType.' + type | transloco }}
                                </option>
                            </select>
                            <ng-template #editDocTypeTextInput>
                                <input
                                    id="detail-edit-doc-type"
                                    type="text"
                                    autocorrect="off"
                                    autocapitalize="characters"
                                    spellcheck="false"
                                    [ngModel]="editDraft().ownerDocumentType"
                                    (ngModelChange)="updateEditDraft('ownerDocumentType', $event)"
                                    name="editDocType"
                                    class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm uppercase text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:focus:border-amber-400"
                                    [placeholder]="editPlaceholders().documentType"
                                />
                            </ng-template>
                        </div>
                        <div class="fleet-field flex flex-col gap-1">
                            <label for="detail-edit-doc-number" class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                                'smartFleet.assets.documentNumber' | transloco
                            }}</label>
                            <input
                                id="detail-edit-doc-number"
                                type="text"
                                autocorrect="off"
                                autocapitalize="none"
                                spellcheck="false"
                                [ngModel]="editDraft().ownerDocumentNumber"
                                (ngModelChange)="updateEditDraft('ownerDocumentNumber', $event)"
                                name="editDocNumber"
                                class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:focus:border-amber-400"
                            />
                        </div>
                        <div class="fleet-field flex flex-col gap-1">
                            <label for="detail-edit-vin" class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                                'smartFleet.assets.vin' | transloco
                            }}</label>
                            <input
                                id="detail-edit-vin"
                                type="text"
                                autocorrect="off"
                                autocapitalize="characters"
                                spellcheck="false"
                                [ngModel]="editDraft().vin"
                                (ngModelChange)="updateEditDraft('vin', $event)"
                                name="editVin"
                                class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm uppercase text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:focus:border-amber-400"
                            />
                        </div>
                        <div class="fleet-field flex flex-col gap-1 md:col-span-2">
                            <label for="detail-edit-notes" class="text-xs font-medium uppercase text-stone-500 dark:text-stone-400">{{
                                'smartFleet.assets.notes' | transloco
                            }}</label>
                            <input
                                id="detail-edit-notes"
                                type="text"
                                [ngModel]="editDraft().notes"
                                (ngModelChange)="updateEditDraft('notes', $event)"
                                name="editNotes"
                                class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:focus:border-amber-400"
                            />
                        </div>
                    </div>
                </ng-template>
                    </div>

                    <div class="fleet-modal-dialog__footer fleet-form-actions">
                        <button
                            mat-stroked-button
                            type="button"
                            (click)="cancelEdit()"
                            class="rounded-xl"
                        >
                            {{ 'smartFleet.cancel' | transloco }}
                        </button>
                        <button
                            mat-flat-button
                            type="submit"
                            [disabled]="isSaving()"
                            class="fleet-tactile-btn rounded-xl !bg-amber-600 !px-6 !py-2 !text-white hover:!bg-amber-700 dark:!bg-amber-500 dark:!text-gray-950 dark:hover:!bg-amber-400"
                        >
                            <mat-spinner *ngIf="isSaving()" diameter="18" class="mr-2"></mat-spinner>
                            {{ 'smartFleet.assets.save' | transloco }}
                        </button>
                    </div>
                </form>
            </dialog>

            <!-- Asset report: newest snapshot per check, rendered from the shared model -->
            <div
                *ngIf="activeTab() === 'report'"
                role="tabpanel"
                aria-labelledby="fleet-detail-tab-report"
                class="flex flex-col gap-6"
            >
                <p
                    class="rounded-2xl border border-stone-200/90 bg-white px-5 py-12 text-center text-sm text-stone-500 shadow-sm dark:border-gray-800 dark:bg-gray-900 dark:text-stone-400"
                    *ngIf="!report().length"
                >
                    {{ 'smartFleet.detail.noSnapshots' | transloco }}
                </p>

                <div
                    *ngFor="let section of report()"
                    class="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900"
                >
                    <div
                        class="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200/90 px-5 py-4 dark:border-gray-800"
                    >
                        <h2 class="text-base font-semibold text-stone-900 dark:text-white">
                            {{ 'smartFleet.checkType.' + section.checkType | transloco }}
                        </h2>
                        <span class="text-xs text-stone-500 dark:text-stone-400">{{
                            formatDate(section.observedAt)
                        }}</span>
                    </div>

                    <div
                        class="px-5 py-4 text-sm text-red-600 dark:text-red-400"
                        *ngIf="!section.isSuccessful"
                    >
                        {{ 'smartFleet.detail.checkFailed' | transloco }}: {{ section.error }}
                    </div>

                    <table class="fleet-kv-table w-full" *ngIf="section.rows.length">
                        <tbody class="divide-y divide-stone-200/90 dark:divide-gray-800">
                            <tr *ngFor="let row of section.rows">
                                <td
                                    class="w-2/5 px-5 py-2.5 text-xs uppercase text-stone-500 dark:text-stone-400"
                                >
                                    {{ row.labelKey | transloco }}
                                </td>
                                <td
                                    class="px-5 py-2.5 text-sm font-semibold"
                                    [ngClass]="rowClasses(row.variant)"
                                >
                                    {{ row.value }}
                                </td>
                            </tr>
                        </tbody>
                    </table>

                    <div
                        class="border-t border-stone-200/90 dark:border-gray-800"
                        *ngIf="section.list?.length"
                    >
                        <div
                            tabindex="0"
                            role="region"
                            [attr.aria-label]="'smartFleet.checkType.' + section.checkType | transloco"
                            class="fleet-table-region"
                        >
                            <table class="w-full text-left">
                                <caption class="sr-only">
                                    {{ 'smartFleet.checkType.' + section.checkType | transloco }}
                                </caption>
                                <thead class="bg-stone-50 dark:bg-gray-950/50">
                                    <tr class="text-left text-xs font-medium uppercase text-stone-500 dark:text-stone-400">
                                        <th
                                            scope="col"
                                            class="border-b border-stone-200/90 px-5 py-2.5 dark:border-gray-800"
                                            [class.fleet-sticky-cell]="first"
                                            *ngFor="let column of listColumns(section.list); let first = first"
                                        >
                                            {{ column }}
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr *ngFor="let row of section.list" class="text-sm">
                                        <ng-container *ngFor="let column of listColumns(section.list); let first = first">
                                            <th
                                                *ngIf="first"
                                                scope="row"
                                                class="fleet-sticky-cell border-b border-stone-200/90 px-5 py-2 font-medium text-stone-900 dark:border-gray-800 dark:text-white"
                                            >
                                                {{ cell(row, column) }}
                                            </th>
                                            <td
                                                *ngIf="!first"
                                                class="border-b border-stone-200/90 px-5 py-2 text-stone-700 dark:border-gray-800 dark:text-stone-300"
                                            >
                                                {{ cell(row, column) }}
                                            </td>
                                        </ng-container>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Snapshot timeline -->
            <div
                *ngIf="activeTab() === 'timeline'"
                role="tabpanel"
                aria-labelledby="fleet-detail-tab-timeline"
                class="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900"
            >
                <p
                    class="px-5 py-12 text-center text-sm text-stone-500 dark:text-stone-400"
                    *ngIf="!snapshots().length"
                >
                    {{ 'smartFleet.detail.noSnapshots' | transloco }}
                </p>
                <div
                    tabindex="0"
                    role="region"
                    [attr.aria-label]="'smartFleet.detail.tab.timeline' | transloco"
                    class="fleet-table-region"
                    *ngIf="snapshots().length"
                >
                    <table class="w-full text-left">
                        <caption class="sr-only">{{ 'smartFleet.detail.tab.timeline' | transloco }}</caption>
                        <thead class="bg-stone-50 dark:bg-gray-950/50">
                            <tr class="text-left text-xs font-medium uppercase text-stone-500 dark:text-stone-400">
                                <th scope="col" class="fleet-sticky-cell border-b border-stone-200/90 px-5 py-3 dark:border-gray-800">{{ 'smartFleet.detail.observedAt' | transloco }}</th>
                                <th scope="col" class="border-b border-stone-200/90 px-5 py-3 dark:border-gray-800">{{ 'smartFleet.detail.check' | transloco }}</th>
                                <th scope="col" class="border-b border-stone-200/90 px-5 py-3 dark:border-gray-800">{{ 'smartFleet.detail.result' | transloco }}</th>
                                <th scope="col" class="border-b border-stone-200/90 px-5 py-3 dark:border-gray-800">{{ 'smartFleet.detail.credits' | transloco }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr *ngFor="let snapshot of snapshots()" class="text-sm">
                                <th scope="row" class="fleet-sticky-cell border-b border-stone-200/90 px-5 py-2.5 text-xs font-normal text-stone-500 dark:border-gray-800 dark:text-stone-400">
                                    {{ formatDate(snapshot.observedAt) }}
                                </th>
                                <td class="border-b border-stone-200/90 px-5 py-2.5 text-stone-700 dark:border-gray-800 dark:text-stone-300">
                                    <span class="font-medium text-stone-900 dark:text-white">{{ 'smartFleet.checkType.' + snapshot.checkType | transloco }}</span>
                                    <span *ngIf="snapshotSummary(snapshot) as summary" class="mt-0.5 block text-xs text-stone-500 dark:text-stone-400">
                                        {{ summary }}
                                    </span>
                                </td>
                                <td class="border-b border-stone-200/90 px-5 py-2.5 dark:border-gray-800">
                                    <span
                                        class="rounded-lg px-2 py-0.5 text-xs font-medium"
                                        [ngClass]="
                                            snapshot.isSuccessful !== false
                                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                                                : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
                                        "
                                    >
                                        {{
                                            (snapshot.isSuccessful !== false
                                                ? 'smartFleet.detail.ok'
                                                : 'smartFleet.detail.failed'
                                            ) | transloco
                                        }}
                                    </span>
                                    <span
                                        class="ml-2 text-xs text-red-500 dark:text-red-400"
                                        *ngIf="snapshot.isSuccessful === false"
                                        >{{ snapshotErrorText(snapshot) }}</span
                                    >
                                </td>
                                <td class="border-b border-stone-200/90 px-5 py-2.5 text-stone-600 dark:border-gray-800 dark:text-stone-300">
                                    {{ snapshot.creditsSpent ?? 0 }}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Alerts -->
            <div
                *ngIf="activeTab() === 'alerts'"
                role="tabpanel"
                aria-labelledby="fleet-detail-tab-alerts"
                class="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900"
            >
                <p
                    class="px-5 py-12 text-center text-sm text-stone-500 dark:text-stone-400"
                    *ngIf="!alerts().length"
                >
                    {{ 'smartFleet.alerts.empty' | transloco }}
                </p>
                <div class="divide-y divide-stone-200/90 dark:divide-gray-800">
                    <div
                        *ngFor="let alert of alerts()"
                        class="flex flex-wrap items-start gap-3 px-5 py-4"
                    >
                        <span
                            class="rounded-lg px-2 py-0.5 text-xs font-semibold uppercase"
                            [ngClass]="severityClasses(alert.severity)"
                            >{{ 'smartFleet.severity.' + alert.severity | transloco }}</span
                        >
                        <div class="min-w-0 flex-1">
                            <p class="text-sm font-semibold text-stone-900 dark:text-white">
                                {{ alertTitle(alert) }}
                            </p>
                            <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                                {{ alert.message }}
                            </p>
                            <p class="mt-1 text-xs text-stone-400">
                                {{ formatDate(alert.detectedAt) }}
                            </p>
                            <div class="mt-2 flex flex-wrap gap-1.5">
                                <span
                                    *ngFor="let delivery of alert.deliveries || []"
                                    class="inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-medium"
                                    [ngClass]="deliveryClasses(delivery)"
                                    [matTooltip]="delivery.error || delivery.target || ''"
                                >
                                    {{ 'smartFleet.channel.' + delivery.channel | transloco }}:
                                    {{ 'smartFleet.alerts.delivery.' + delivery.status | transloco }}
                                </span>
                                <span
                                    *ngIf="!alert.deliveries?.length"
                                    class="text-[11px] text-stone-400"
                                    >{{ deliverySummary(alert) }}</span
                                >
                            </div>
                        </div>
                        <button
                            mat-stroked-button
                            type="button"
                            *ngIf="!alert.acknowledgedAt"
                            (click)="acknowledge(alert)"
                            class="shrink-0 rounded-xl"
                        >
                            {{ 'smartFleet.alerts.acknowledge' | transloco }}
                        </button>
                        <span
                            class="shrink-0 text-xs text-emerald-600 dark:text-emerald-400"
                            *ngIf="alert.acknowledgedAt"
                            >{{ 'smartFleet.alerts.acknowledged' | transloco }}</span
                        >
                    </div>
                </div>
            </div>

            <!-- Rules scoped to this asset -->
            <div
                *ngIf="activeTab() === 'rules'"
                role="tabpanel"
                aria-labelledby="fleet-detail-tab-rules"
                class="rounded-2xl border border-stone-200/90 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900"
            >
                <div
                    class="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200/90 px-5 py-4 dark:border-gray-800"
                >
                    <div>
                        <h2 class="text-sm font-semibold text-stone-900 dark:text-white">
                            {{ 'smartFleet.detail.rulesTitle' | transloco }}
                        </h2>
                        <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                            {{ scheduleHint() }}
                        </p>
                    </div>
                    <a
                        mat-flat-button
                        [routerLink]="createRuleLink()"
                        [queryParams]="createRuleQuery()"
                        class="fleet-tactile-btn rounded-xl !bg-amber-600 !px-4 !py-2 !text-white hover:!bg-amber-700 dark:!bg-amber-500 dark:!text-gray-950 dark:hover:!bg-amber-400"
                    >
                        <mat-icon class="mr-1 icon-size-5">add</mat-icon>
                        {{ 'smartFleet.rules.addRule' | transloco }}
                    </a>
                </div>
                <p
                    class="px-5 py-12 text-center text-sm text-stone-500 dark:text-stone-400"
                    *ngIf="!rules().length"
                >
                    {{ 'smartFleet.rules.emptyForAsset' | transloco }}
                    <a
                        [routerLink]="createRuleLink()"
                        [queryParams]="createRuleQuery()"
                        class="font-semibold text-amber-700 underline underline-offset-4 dark:text-amber-400"
                        >{{ 'smartFleet.rules.createOne' | transloco }}</a
                    >
                </p>
                <div class="divide-y divide-stone-200/90 dark:divide-gray-800" *ngIf="rules().length">
                    <div
                        *ngFor="let rule of rules()"
                        class="flex flex-wrap items-center gap-3 px-5 py-3 text-sm"
                        [class.opacity-50]="rule.isActive === false"
                    >
                        <span class="font-semibold text-stone-900 dark:text-white">{{
                            rule.name || ('smartFleet.checkType.' + rule.checkType | transloco)
                        }}</span>
                        <span
                            class="rounded-lg bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                            >{{ ruleScopeLabel(rule) }}</span
                        >
                        <span
                            class="rounded-lg bg-stone-100 px-2 py-0.5 text-xs font-medium uppercase text-stone-600 dark:bg-gray-800 dark:text-stone-300"
                            >{{ 'smartFleet.frequency.' + rule.frequency | transloco }}</span
                        >
                        <span
                            class="text-xs text-stone-500 dark:text-stone-400"
                            *ngIf="rule.thresholdDays"
                            >{{
                                'smartFleet.rules.thresholdSummary'
                                    | transloco: { days: rule.thresholdDays }
                            }}</span
                        >
                        <span
                            *ngFor="let channel of rule.channels || []"
                            class="rounded-lg bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-600 dark:bg-gray-800 dark:text-stone-300"
                            >{{ 'smartFleet.channel.' + channel | transloco }}</span
                        >
                        <a
                            class="ml-auto text-xs font-semibold text-amber-700 underline underline-offset-4 dark:text-amber-400"
                            [routerLink]="createRuleLink()"
                            [queryParams]="editRuleQuery(rule)"
                            >{{ 'smartFleet.rules.edit' | transloco }}</a
                        >
                    </div>
                </div>
            </div>

            <!-- Generated PDFs (vehicles only) -->
            <div
                *ngIf="activeTab() === 'pdfs' && !isDriver()"
                role="tabpanel"
                aria-labelledby="fleet-detail-tab-pdfs"
                class="rounded-2xl border border-stone-200/90 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900"
            >
                <div class="border-b border-stone-200/90 px-5 py-4 dark:border-gray-800">
                    <h2 class="text-sm font-semibold text-stone-900 dark:text-white">
                        {{ 'smartFleet.detail.pdfsTitle' | transloco }}
                    </h2>
                    <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                        {{ 'smartFleet.detail.pdfsSubtitle' | transloco }}
                    </p>
                </div>
                <p
                    *ngIf="!savedReports().length"
                    class="px-5 py-10 text-center text-sm text-stone-500 dark:text-stone-400"
                >
                    {{ 'smartFleet.detail.pdfsEmpty' | transloco }}
                </p>
                <div class="divide-y divide-stone-200/90 dark:divide-gray-800" *ngIf="savedReports().length">
                    <div
                        *ngFor="let report of savedReports()"
                        class="flex flex-wrap items-center gap-3 px-5 py-3"
                    >
                        <mat-icon class="icon-size-6 text-amber-600 dark:text-amber-400">picture_as_pdf</mat-icon>
                        <div class="min-w-0 flex-1">
                            <p class="truncate text-sm font-medium text-stone-900 dark:text-white">
                                {{ report.templateName || ('smartFleet.detail.pdfsNoTemplate' | transloco) }}
                            </p>
                            <p class="text-xs text-stone-500 dark:text-stone-400">
                                {{ formatDate(report.createdAt) }}
                            </p>
                        </div>
                        <button
                            mat-icon-button
                            type="button"
                            class="!text-amber-600 dark:!text-amber-400"
                            [disabled]="downloadingReport() !== null"
                            [matTooltip]="'smartFleet.assets.reportDownload' | transloco"
                            (click)="downloadSavedReport(report)"
                        >
                            <mat-spinner *ngIf="downloadingReport() === reportKey(report)" diameter="18"></mat-spinner>
                            <mat-icon *ngIf="downloadingReport() !== reportKey(report)" class="icon-size-5"
                                >download</mat-icon
                            >
                        </button>
                    </div>
                </div>
            </div>

            <!-- Developer inspect -->
            <div
                *ngIf="activeTab() === 'inspect'"
                role="tabpanel"
                aria-labelledby="fleet-detail-tab-inspect"
                class="rounded-2xl border border-stone-200/90 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900"
            >
                <div
                    class="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200/90 px-5 py-4 dark:border-gray-800"
                >
                    <div>
                        <h2 class="text-sm font-semibold text-stone-900 dark:text-white">
                            {{ 'smartFleet.detail.inspectTitle' | transloco }}
                        </h2>
                        <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                            {{ 'smartFleet.detail.inspectSubtitle' | transloco }}
                        </p>
                    </div>
                    <button
                        mat-stroked-button
                        type="button"
                        (click)="copyInspect()"
                        class="rounded-xl"
                    >
                        <mat-icon class="mr-1 icon-size-5">content_copy</mat-icon>
                        {{ 'smartFleet.detail.copyInspect' | transloco }}
                    </button>
                </div>
                <pre
                    class="max-h-[32rem] overflow-auto px-5 py-4 font-mono text-xs leading-relaxed text-stone-700 dark:text-stone-300"
                    >{{ inspectJson() }}</pre
                >
            </div>
        </div>
    </main>
</div>
` }]
  }], () => [], { _editAssetDialog: [{
    type: ViewChild,
    args: ["editAssetDialog"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FleetAssetDetailComponent, { className: "FleetAssetDetailComponent", filePath: "src/app/modules/smart-fleet/assets/fleet-asset-detail.component.ts", lineNumber: 151 });
})();
export {
  FleetAssetDetailComponent
};
//# sourceMappingURL=chunk-JQS77I6G.js.map
