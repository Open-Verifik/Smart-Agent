import {
  DocumentTypePreviewDialogComponent
} from "./chunk-4PSSQUMB.js";
import {
  BUSINESS_SCAN_CATEGORIES,
  PERSONAL_SCAN_CATEGORIES,
  SmartScanService
} from "./chunk-IO5LOIWW.js";
import {
  AuthRequiredGateService
} from "./chunk-SJGNYDR4.js";
import "./chunk-PMNUIYE2.js";
import {
  MatTooltip,
  MatTooltipModule
} from "./chunk-PZPRJNYO.js";
import "./chunk-KYSZ2X3I.js";
import "./chunk-CZGV5BIJ.js";
import "./chunk-BMRKNOZU.js";
import "./chunk-EWT2CZE3.js";
import "./chunk-H7FI7BE5.js";
import "./chunk-X3UUREAC.js";
import "./chunk-NOINB7C5.js";
import "./chunk-CF4IDGAL.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-HJZ4SAGZ.js";
import "./chunk-3ID7RUMT.js";
import "./chunk-LQZIFUC2.js";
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
  TranslocoModule,
  TranslocoService,
  takeUntilDestroyed
} from "./chunk-6OLU52GS.js";
import "./chunk-PGNMFAPX.js";
import "./chunk-26JZGUXI.js";
import "./chunk-P3KVGDMC.js";
import "./chunk-PIXJR42P.js";
import "./chunk-67MX4CI5.js";
import "./chunk-M3252ONK.js";
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule
} from "./chunk-7WWERYGF.js";
import "./chunk-E7WJJ6NH.js";
import {
  MatDialog,
  MatDialogModule
} from "./chunk-72TCHCHO.js";
import "./chunk-WFFCZIAA.js";
import {
  MatAnchor,
  MatButton,
  MatButtonModule
} from "./chunk-DECLK5W6.js";
import "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  DestroyRef,
  NgClass,
  ViewEncapsulation,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-H6CGBOPK.js";
import "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/smart-scan/document-templates/document-templates-list.component.ts
var _c0 = (a0) => [a0, "new"];
var _c1 = (a0) => ({ count: a0 });
var _c2 = () => [];
var _forTrack0 = ($index, $item) => $item.key;
var _forTrack1 = ($index, $item) => $item._id;
var _forTrack2 = ($index, $item) => $item.mapKey;
function DocumentTemplatesListComponent_div_0_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 42);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_Conditional_47_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onSearchChange(""));
    });
    \u0275\u0275elementStart(1, "mat-icon", 14);
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("aria-label", t_r4("smartScan.resetFilters"));
  }
}
function DocumentTemplatesListComponent_div_0_Conditional_65_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 43);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_Conditional_65_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.resetAllFilters());
    });
    \u0275\u0275elementStart(1, "mat-icon", 44);
    \u0275\u0275text(2, "restart_alt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartScan.resetFilters"));
  }
}
function DocumentTemplatesListComponent_div_0_For_79_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_For_79_Template_button_click_0_listener() {
      const cat_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectCategory(cat_r7.key));
    });
    \u0275\u0275elementStart(1, "mat-icon", 14);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 34);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const cat_r7 = ctx.$implicit;
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("catalog-filter-pill--active", ctx_r1.selectedCategory() === cat_r7.key);
    \u0275\u0275attribute("aria-pressed", ctx_r1.selectedCategory() === cat_r7.key);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getCategoryIcon(cat_r7.key));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartScan.categories." + cat_r7.key));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(cat_r7.count);
  }
}
function DocumentTemplatesListComponent_div_0_For_95_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_For_95_Template_button_click_0_listener() {
      const c_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectCountry(c_r9.key));
    });
    \u0275\u0275elementStart(1, "span", 37);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 34);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("catalog-filter-pill--active", ctx_r1.selectedCountry() === c_r9.key);
    \u0275\u0275attribute("aria-pressed", ctx_r1.selectedCountry() === c_r9.key);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r9.flag);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r9.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r9.count);
  }
}
function DocumentTemplatesListComponent_div_0_Conditional_96_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275element(1, "mat-progress-spinner", 45);
    \u0275\u0275elementEnd();
  }
}
function DocumentTemplatesListComponent_div_0_Conditional_97_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 52);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_Conditional_97_Conditional_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.resetAllFilters());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartScan.resetFilters"), " ");
  }
}
function DocumentTemplatesListComponent_div_0_Conditional_97_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 39)(1, "div", 46)(2, "mat-icon", 47);
    \u0275\u0275text(3, "description");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "h2", 48);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 49);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 50);
    \u0275\u0275template(9, DocumentTemplatesListComponent_div_0_Conditional_97_Conditional_9_Template, 2, 1, "button", 51);
    \u0275\u0275elementStart(10, "button", 17);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_Conditional_97_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createNewTemplate());
    });
    \u0275\u0275elementStart(11, "mat-icon", 16);
    \u0275\u0275text(12, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r4("smartScan.noDocTypes"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartScan.templatesCatalog.emptyDesc"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.hasActiveFilters ? 9 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartScan.templatesCatalog.newTemplateBtn"), " ");
  }
}
function DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 56);
  }
  if (rf & 2) {
    const dt_r13 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", dt_r13.backImage, \u0275\u0275sanitizeUrl)("alt", dt_r13.name + " (back)");
  }
}
function DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 56);
  }
  if (rf & 2) {
    const dt_r13 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", dt_r13.frontImage, \u0275\u0275sanitizeUrl)("alt", dt_r13.name);
  }
}
function DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Conditional_4_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 78)(1, "span", 80);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "code", 81);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r14 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r14.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r14.mapKey);
  }
}
function DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 57)(1, "div", 74)(2, "span", 75);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 76);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 77);
    \u0275\u0275repeaterCreate(7, DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Conditional_4_For_8_Template, 5, 2, "div", 78, _forTrack2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 79)(10, "span");
    \u0275\u0275text(11, "AI OCR EXTRACTION SCHEMA");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const dt_r13 = \u0275\u0275nextContext().$implicit;
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", ctx_r1.getCountryLabel(dt_r13.country), " \xB7 ", t_r4("smartScan.categories." + dt_r13.category), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", dt_r13.code, " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater((dt_r13.fields || \u0275\u0275pureFunction0(4, _c2)).slice(0, 3));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.docs.ocrFieldsCount", \u0275\u0275pureFunction1(5, _c1, (dt_r13.fields == null ? null : dt_r13.fields.length) || 0)));
  }
}
function DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 82);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Conditional_7_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r15);
      const dt_r13 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.flipCard(dt_r13._id, $event));
    });
    \u0275\u0275elementStart(1, "mat-icon", 14);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const dt_r13 = \u0275\u0275nextContext().$implicit;
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("matTooltip", t_r4("smartScan.viewBack"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.flippedCardId() === dt_r13._id ? "flip_to_front" : "flip", " ");
  }
}
function DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Conditional_26_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 84);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r16 = ctx.$implicit;
    \u0275\u0275property("matTooltip", field_r16.name + " (" + field_r16.type + ")");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", field_r16.mapKey || field_r16.name, " ");
  }
}
function DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Conditional_26_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 85);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const dt_r13 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" +", ctx_r1.remainingFieldCount(dt_r13), " ");
  }
}
function DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 67)(1, "div", 83);
    \u0275\u0275repeaterCreate(2, DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Conditional_26_For_3_Template, 2, 2, "span", 84, _forTrack2);
    \u0275\u0275template(4, DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Conditional_26_Conditional_4_Template, 2, 1, "span", 85);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const dt_r13 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.previewFields(dt_r13));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.remainingFieldCount(dt_r13) > 0 ? 4 : -1);
  }
}
function DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 70);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Conditional_34_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r17);
      const dt_r13 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.editTemplate(dt_r13, $event));
    });
    \u0275\u0275elementStart(1, "mat-icon", 44);
    \u0275\u0275text(2, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartScan.templatesCatalog.editBtn"));
  }
}
function DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 86);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Conditional_35_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r18);
      const dt_r13 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.forkTemplate(dt_r13, $event));
    });
    \u0275\u0275elementStart(1, "mat-icon", 44);
    \u0275\u0275text(2, "tune");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275property("matTooltip", t_r4("smartScan.useMyFields"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartScan.useMyFields"));
  }
}
function DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 54);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Template_article_click_0_listener($event) {
      const dt_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.inspectTemplate(dt_r13, $event));
    });
    \u0275\u0275elementStart(1, "div", 55);
    \u0275\u0275template(2, DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Conditional_2_Template, 1, 2, "img", 56)(3, DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Conditional_3_Template, 1, 2, "img", 56)(4, DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Conditional_4_Template, 14, 7, "div", 57);
    \u0275\u0275elementStart(5, "span", 58);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Conditional_7_Template, 3, 2, "button", 59);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 60)(9, "div")(10, "div", 61)(11, "code", 62);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 63);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "h3", 64);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 65)(18, "span", 37);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 66);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span");
    \u0275\u0275text(23, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span");
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(26, DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Conditional_26_Template, 5, 1, "div", 67);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "footer", 68)(28, "div", 69)(29, "button", 70);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Template_button_click_29_listener($event) {
      const dt_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.inspectTemplate(dt_r13, $event));
    });
    \u0275\u0275elementStart(30, "mat-icon", 44);
    \u0275\u0275text(31, "visibility");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span");
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(34, DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Conditional_34_Template, 5, 1, "button", 71)(35, DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Conditional_35_Template, 5, 2, "button", 72);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "button", 73);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Template_button_click_36_listener($event) {
      const dt_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.testScanWithTemplate(dt_r13, $event));
    });
    \u0275\u0275elementStart(37, "mat-icon", 44);
    \u0275\u0275text(38, "document_scanner");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "span");
    \u0275\u0275text(40);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const dt_r13 = ctx.$implicit;
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.flippedCardId() === dt_r13._id && dt_r13.backImage ? 2 : dt_r13.frontImage ? 3 : 4);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", dt_r13.client ? "bg-amber-500/90 text-white" : "bg-stone-900/80 text-white dark:bg-gray-900/85 dark:text-stone-100 dark:border dark:border-gray-700/80");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", dt_r13.client ? t_r4("smartScan.yourFields") : t_r4("smartScan.verifikFields"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(dt_r13.backImage ? 7 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", dt_r13.code, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.docs.ocrFieldsCount", \u0275\u0275pureFunction1(14, _c1, (dt_r13.fields == null ? null : dt_r13.fields.length) || 0)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", dt_r13.name, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.getFlag(dt_r13.country));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.getCountryLabel(dt_r13.country), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartScan.categories." + dt_r13.category));
    \u0275\u0275advance();
    \u0275\u0275conditional((dt_r13.fields == null ? null : dt_r13.fields.length) ? 26 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r4("smartScan.templatesCatalog.inspectSchema"));
    \u0275\u0275advance();
    \u0275\u0275conditional(dt_r13.client ? 34 : 35);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r4("smartScan.templatesCatalog.testScanBtn"));
  }
}
function DocumentTemplatesListComponent_div_0_Conditional_98_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275repeaterCreate(1, DocumentTemplatesListComponent_div_0_Conditional_98_For_2_Template, 41, 16, "article", 53, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.filteredTemplates());
  }
}
function DocumentTemplatesListComponent_div_0_Conditional_99_For_18_For_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "code", 106);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r21 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", field_r21.mapKey || field_r21.name, " ");
  }
}
function DocumentTemplatesListComponent_div_0_Conditional_99_For_18_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const dt_r20 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", ctx_r1.remainingFieldCount(dt_r20), "");
  }
}
function DocumentTemplatesListComponent_div_0_Conditional_99_For_18_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 110);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_Conditional_99_For_18_Conditional_33_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r22);
      const dt_r20 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.editTemplate(dt_r20, $event));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartScan.templatesCatalog.editBtn"), " ");
  }
}
function DocumentTemplatesListComponent_div_0_Conditional_99_For_18_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 114);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_Conditional_99_For_18_Conditional_34_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r23);
      const dt_r20 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.forkTemplate(dt_r20, $event));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartScan.useMyFields"), " ");
  }
}
function DocumentTemplatesListComponent_div_0_Conditional_99_For_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 93);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_Conditional_99_For_18_Template_tr_click_0_listener($event) {
      const dt_r20 = \u0275\u0275restoreView(_r19).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.inspectTemplate(dt_r20, $event));
    });
    \u0275\u0275elementStart(1, "th", 94)(2, "div", 95)(3, "span", 96);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "code", 97);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "td", 98)(8, "div", 99)(9, "span", 100);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 101);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "td", 98)(14, "span", 102)(15, "mat-icon", 44);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "td", 103)(20, "div", 104)(21, "span", 105);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(23, DocumentTemplatesListComponent_div_0_Conditional_99_For_18_For_24_Template, 2, 1, "code", 106, _forTrack2);
    \u0275\u0275template(25, DocumentTemplatesListComponent_div_0_Conditional_99_For_18_Conditional_25_Template, 2, 1, "span", 36);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "td", 98)(27, "span", 107);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "td", 108)(30, "div", 109)(31, "button", 110);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_Conditional_99_For_18_Template_button_click_31_listener($event) {
      const dt_r20 = \u0275\u0275restoreView(_r19).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.inspectTemplate(dt_r20, $event));
    });
    \u0275\u0275text(32);
    \u0275\u0275elementEnd();
    \u0275\u0275template(33, DocumentTemplatesListComponent_div_0_Conditional_99_For_18_Conditional_33_Template, 2, 1, "button", 111)(34, DocumentTemplatesListComponent_div_0_Conditional_99_For_18_Conditional_34_Template, 2, 1, "button", 112);
    \u0275\u0275elementStart(35, "button", 113);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_Conditional_99_For_18_Template_button_click_35_listener($event) {
      const dt_r20 = \u0275\u0275restoreView(_r19).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.testScanWithTemplate(dt_r20, $event));
    });
    \u0275\u0275text(36);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const dt_r20 = ctx.$implicit;
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(dt_r20.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(dt_r20.code);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.getFlag(dt_r20.country));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.getCountryLabel(dt_r20.country), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.getCategoryIcon(dt_r20.category));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartScan.categories." + dt_r20.category));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.docs.ocrFieldsCount", \u0275\u0275pureFunction1(13, _c1, (dt_r20.fields == null ? null : dt_r20.fields.length) || 0)), " ");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.previewFields(dt_r20));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.remainingFieldCount(dt_r20) > 0 ? 25 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", dt_r20.client ? "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300" : "bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", dt_r20.client ? t_r4("smartScan.yourFields") : t_r4("smartScan.verifikFields"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartScan.templatesCatalog.inspectSchema"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(dt_r20.client ? 33 : 34);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartScan.templatesCatalog.testScanBtn"), " ");
  }
}
function DocumentTemplatesListComponent_div_0_Conditional_99_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41)(1, "table", 87)(2, "thead")(3, "tr", 88)(4, "th", 89);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 89);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 89);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 89);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 89);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 90);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody", 91);
    \u0275\u0275repeaterCreate(17, DocumentTemplatesListComponent_div_0_Conditional_99_For_18_Template, 37, 15, "tr", 92, _forTrack1);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", ctx_r1.isBusinessMode ? t_r4("smartScan.templatesCatalog.kybTitle") : t_r4("smartScan.templatesCatalog.kycTitle"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r4("smartScan.documentType"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartScan.country"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartScan.category"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartScan.extractableFields"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartScan.templatesCatalog.sourceLabel"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartScan.templatesCatalog.actionsCol"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.filteredTemplates());
  }
}
function DocumentTemplatesListComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "nav", 3)(3, "span");
    \u0275\u0275text(4, "Verifik");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-icon", 4);
    \u0275\u0275text(6, "chevron_right");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "mat-icon", 4);
    \u0275\u0275text(10, "chevron_right");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 5);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "header", 6)(14, "div", 7)(15, "p", 8);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "h1", 9);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "p", 10);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 11)(22, "div", 12)(23, "button", 13);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_Template_button_click_23_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setViewMode("cards"));
    });
    \u0275\u0275elementStart(24, "mat-icon", 14);
    \u0275\u0275text(25, "grid_view");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "span");
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "button", 13);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_Template_button_click_28_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setViewMode("table"));
    });
    \u0275\u0275elementStart(29, "mat-icon", 14);
    \u0275\u0275text(30, "table_rows");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "span");
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(33, "a", 15)(34, "mat-icon", 16);
    \u0275\u0275text(35, "document_scanner");
    \u0275\u0275elementEnd();
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "button", 17);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_Template_button_click_37_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.createNewTemplate());
    });
    \u0275\u0275elementStart(38, "mat-icon", 16);
    \u0275\u0275text(39, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(40);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(41, "section", 18)(42, "div", 19)(43, "div", 20)(44, "mat-icon", 21);
    \u0275\u0275text(45, " search ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "input", 22);
    \u0275\u0275listener("ngModelChange", function DocumentTemplatesListComponent_div_0_Template_input_ngModelChange_46_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSearchChange($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(47, DocumentTemplatesListComponent_div_0_Conditional_47_Template, 3, 1, "button", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "div", 24)(49, "div", 25)(50, "button", 26);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_Template_button_click_50_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectSource("all"));
    });
    \u0275\u0275elementStart(51, "span");
    \u0275\u0275text(52);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "span", 27);
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(55, "button", 26);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_Template_button_click_55_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectSource("system"));
    });
    \u0275\u0275elementStart(56, "span");
    \u0275\u0275text(57);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "span", 27);
    \u0275\u0275text(59);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(60, "button", 26);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_Template_button_click_60_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectSource("custom"));
    });
    \u0275\u0275elementStart(61, "span");
    \u0275\u0275text(62);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "span", 27);
    \u0275\u0275text(64);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(65, DocumentTemplatesListComponent_div_0_Conditional_65_Template, 5, 1, "button", 28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(66, "div", 29)(67, "div", 30)(68, "span", 31);
    \u0275\u0275text(69);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(70, "div", 32)(71, "button", 33);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_Template_button_click_71_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectCategory(""));
    });
    \u0275\u0275elementStart(72, "mat-icon", 14);
    \u0275\u0275text(73, "apps");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "span");
    \u0275\u0275text(75);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(76, "span", 34);
    \u0275\u0275text(77);
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(78, DocumentTemplatesListComponent_div_0_For_79_Template, 7, 6, "button", 35, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(80, "div", 29)(81, "div", 30)(82, "span", 31);
    \u0275\u0275text(83);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(84, "span", 36);
    \u0275\u0275text(85);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(86, "div", 32)(87, "button", 33);
    \u0275\u0275listener("click", function DocumentTemplatesListComponent_div_0_Template_button_click_87_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectCountry(""));
    });
    \u0275\u0275elementStart(88, "span", 37);
    \u0275\u0275text(89, "\u{1F30D}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(90, "span");
    \u0275\u0275text(91);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(92, "span", 34);
    \u0275\u0275text(93);
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(94, DocumentTemplatesListComponent_div_0_For_95_Template, 7, 6, "button", 35, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(96, DocumentTemplatesListComponent_div_0_Conditional_96_Template, 2, 0, "div", 38)(97, DocumentTemplatesListComponent_div_0_Conditional_97_Template, 14, 4, "div", 39)(98, DocumentTemplatesListComponent_div_0_Conditional_98_Template, 3, 0, "div", 40)(99, DocumentTemplatesListComponent_div_0_Conditional_99_Template, 19, 7, "div", 41);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.isBusinessMode ? t_r4("nav.smart_business") : t_r4("nav.smart_enroll"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("nav.document_templates"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.isBusinessMode ? t_r4("smartScan.templatesCatalog.kybEyebrow") : t_r4("smartScan.templatesCatalog.kycEyebrow"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.isBusinessMode ? t_r4("smartScan.templatesCatalog.kybTitle") : t_r4("smartScan.templatesCatalog.kycTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.isBusinessMode ? t_r4("smartScan.templatesCatalog.kybSubtitle") : t_r4("smartScan.templatesCatalog.kycSubtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", t_r4("smartScan.viewCards"));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.viewMode() === "cards" ? "bg-stone-900 text-white dark:bg-gray-800 dark:text-white dark:ring-1 dark:ring-gray-700" : "text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white");
    \u0275\u0275attribute("aria-pressed", ctx_r1.viewMode() === "cards");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartScan.viewCards"));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.viewMode() === "table" ? "bg-stone-900 text-white dark:bg-gray-800 dark:text-white dark:ring-1 dark:ring-gray-700" : "text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white");
    \u0275\u0275attribute("aria-pressed", ctx_r1.viewMode() === "table");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartScan.viewTable"));
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(50, _c0, ctx_r1.scanBasePath));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartScan.newScan"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartScan.templatesCatalog.newTemplateBtn"), " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r4("smartScan.filters"));
    \u0275\u0275advance(5);
    \u0275\u0275property("ngModel", ctx_r1.searchQuery())("placeholder", t_r4("smartScan.templatesCatalog.searchPlaceholder"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.searchQuery() ? 47 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", t_r4("smartScan.templatesCatalog.sourceLabel"));
    \u0275\u0275advance();
    \u0275\u0275classProp("source-filter-tab--active", ctx_r1.selectedSource() === "all");
    \u0275\u0275attribute("aria-pressed", ctx_r1.selectedSource() === "all");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartScan.mineFilterAll"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", ctx_r1.sourceStats().all, ")");
    \u0275\u0275advance();
    \u0275\u0275classProp("source-filter-tab--active", ctx_r1.selectedSource() === "system");
    \u0275\u0275attribute("aria-pressed", ctx_r1.selectedSource() === "system");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartScan.templatesCatalog.sourceSystem"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", ctx_r1.sourceStats().system, ")");
    \u0275\u0275advance();
    \u0275\u0275classProp("source-filter-tab--active", ctx_r1.selectedSource() === "custom");
    \u0275\u0275attribute("aria-pressed", ctx_r1.selectedSource() === "custom");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartScan.mineFilterMine"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", ctx_r1.sourceStats().custom, ")");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.hasActiveFilters ? 65 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartScan.category"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("catalog-filter-pill--active", !ctx_r1.selectedCategory());
    \u0275\u0275attribute("aria-pressed", !ctx_r1.selectedCategory());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartScan.allCategories"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.sourceStats().all);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.categoryStats());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r4("smartScan.country"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartScan.templatesCatalog.showingCount", \u0275\u0275pureFunction1(52, _c1, ctx_r1.filteredTemplates().length)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("catalog-filter-pill--active", !ctx_r1.selectedCountry());
    \u0275\u0275attribute("aria-pressed", !ctx_r1.selectedCountry());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartScan.allCountries"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.countryStats().length);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.countryStats());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.loading() ? 96 : ctx_r1.filteredTemplates().length === 0 ? 97 : ctx_r1.viewMode() === "cards" ? 98 : 99);
  }
}
var COUNTRY_FLAGS = {
  argentina: "\u{1F1E6}\u{1F1F7}",
  bolivia: "\u{1F1E7}\u{1F1F4}",
  brazil: "\u{1F1E7}\u{1F1F7}",
  canada: "\u{1F1E8}\u{1F1E6}",
  chile: "\u{1F1E8}\u{1F1F1}",
  colombia: "\u{1F1E8}\u{1F1F4}",
  costa_rica: "\u{1F1E8}\u{1F1F7}",
  "costa rica": "\u{1F1E8}\u{1F1F7}",
  cuba: "\u{1F1E8}\u{1F1FA}",
  dominican_republic: "\u{1F1E9}\u{1F1F4}",
  "dominican republic": "\u{1F1E9}\u{1F1F4}",
  ecuador: "\u{1F1EA}\u{1F1E8}",
  el_salvador: "\u{1F1F8}\u{1F1FB}",
  "el salvador": "\u{1F1F8}\u{1F1FB}",
  guatemala: "\u{1F1EC}\u{1F1F9}",
  honduras: "\u{1F1ED}\u{1F1F3}",
  mexico: "\u{1F1F2}\u{1F1FD}",
  nicaragua: "\u{1F1F3}\u{1F1EE}",
  panama: "\u{1F1F5}\u{1F1E6}",
  paraguay: "\u{1F1F5}\u{1F1FE}",
  peru: "\u{1F1F5}\u{1F1EA}",
  puerto_rico: "\u{1F1F5}\u{1F1F7}",
  "puerto rico": "\u{1F1F5}\u{1F1F7}",
  spain: "\u{1F1EA}\u{1F1F8}",
  united_states: "\u{1F1FA}\u{1F1F8}",
  "united states": "\u{1F1FA}\u{1F1F8}",
  uruguay: "\u{1F1FA}\u{1F1FE}",
  venezuela: "\u{1F1FB}\u{1F1EA}",
  portugal: "\u{1F1F5}\u{1F1F9}",
  france: "\u{1F1EB}\u{1F1F7}",
  germany: "\u{1F1E9}\u{1F1EA}",
  italy: "\u{1F1EE}\u{1F1F9}",
  united_kingdom: "\u{1F1EC}\u{1F1E7}",
  "united kingdom": "\u{1F1EC}\u{1F1E7}",
  japan: "\u{1F1EF}\u{1F1F5}",
  south_korea: "\u{1F1F0}\u{1F1F7}",
  "south korea": "\u{1F1F0}\u{1F1F7}",
  china: "\u{1F1E8}\u{1F1F3}",
  india: "\u{1F1EE}\u{1F1F3}",
  australia: "\u{1F1E6}\u{1F1FA}",
  new_zealand: "\u{1F1F3}\u{1F1FF}",
  "new zealand": "\u{1F1F3}\u{1F1FF}",
  world: "\u{1F310}"
};
var DocumentTemplatesListComponent = class _DocumentTemplatesListComponent {
  constructor() {
    this._scanService = inject(SmartScanService);
    this._router = inject(Router);
    this._route = inject(ActivatedRoute);
    this._dialog = inject(MatDialog);
    this._transloco = inject(TranslocoService);
    this._authGate = inject(AuthRequiredGateService);
    this._cdr = inject(ChangeDetectorRef);
    this._destroyRef = inject(DestroyRef);
    this.templates = signal([]);
    this.loading = signal(true);
    this.error = signal(null);
    this.viewMode = signal("cards");
    this.selectedCountry = signal("");
    this.selectedCategory = signal("");
    this.selectedSource = signal("all");
    this.searchQuery = signal("");
    this.flippedCardId = signal(null);
    this.countryStats = computed(() => {
      const counts = /* @__PURE__ */ new Map();
      const catFilter = this.selectedCategory();
      const srcFilter = this.selectedSource();
      for (const dt of this.templates()) {
        if (catFilter && dt.category !== catFilter)
          continue;
        if (srcFilter === "system" && dt.client)
          continue;
        if (srcFilter === "custom" && !dt.client)
          continue;
        const c = this.normalizeCountryKey(dt.country);
        if (!c)
          continue;
        counts.set(c, (counts.get(c) || 0) + 1);
      }
      return Array.from(counts.entries()).map(([key, count]) => ({
        key,
        count,
        flag: this.getFlag(key),
        label: this.getCountryLabel(key)
      })).sort((a, b) => {
        if (a.key === "world")
          return -1;
        if (b.key === "world")
          return 1;
        return a.label.localeCompare(b.label);
      });
    });
    this.categoryStats = computed(() => {
      const countryFilter = this.selectedCountry();
      const srcFilter = this.selectedSource();
      const counts = /* @__PURE__ */ new Map();
      for (const cat of this.targetCategories) {
        counts.set(cat, 0);
      }
      for (const dt of this.templates()) {
        const c = this.normalizeCountryKey(dt.country);
        if (countryFilter && c !== countryFilter)
          continue;
        if (srcFilter === "system" && dt.client)
          continue;
        if (srcFilter === "custom" && !dt.client)
          continue;
        if (dt.category && counts.has(dt.category)) {
          counts.set(dt.category, (counts.get(dt.category) || 0) + 1);
        }
      }
      return this.targetCategories.map((key) => ({
        key,
        count: counts.get(key) || 0
      }));
    });
    this.sourceStats = computed(() => {
      const countryFilter = this.selectedCountry();
      const catFilter = this.selectedCategory();
      let all = 0;
      let system = 0;
      let custom = 0;
      for (const dt of this.templates()) {
        const c = this.normalizeCountryKey(dt.country);
        if (countryFilter && c !== countryFilter)
          continue;
        if (catFilter && dt.category !== catFilter)
          continue;
        all++;
        if (dt.client)
          custom++;
        else
          system++;
      }
      return { all, system, custom };
    });
    this.filteredTemplates = computed(() => {
      const country = this.selectedCountry();
      const category = this.selectedCategory();
      const source = this.selectedSource();
      const q = this.searchQuery().trim().toLowerCase();
      return this.templates().filter((dt) => {
        const dtCountry = this.normalizeCountryKey(dt.country);
        if (country && dtCountry !== country)
          return false;
        if (category && dt.category !== category)
          return false;
        if (source === "system" && dt.client)
          return false;
        if (source === "custom" && !dt.client)
          return false;
        if (!q)
          return true;
        const matchBasic = dt.name?.toLowerCase().includes(q) || dt.code?.toLowerCase().includes(q) || dtCountry.includes(q) || this.getCountryLabel(dtCountry).toLowerCase().includes(q) || dt.category?.toLowerCase().includes(q);
        if (matchBasic)
          return true;
        return (dt.fields || []).some((f) => f.name?.toLowerCase().includes(q) || f.mapKey?.toLowerCase().includes(q));
      });
    });
  }
  get isBusinessMode() {
    return this._router.url.startsWith("/smart-business");
  }
  get scanTarget() {
    return this.isBusinessMode ? "business" : "personal";
  }
  get basePath() {
    return this.isBusinessMode ? "/smart-business/document-templates" : "/smart-enroll/document-templates";
  }
  get scanBasePath() {
    return this.isBusinessMode ? "/smart-business/smart-scan" : "/smart-enroll/smart-scan";
  }
  get targetCategories() {
    return this.isBusinessMode ? BUSINESS_SCAN_CATEGORIES : PERSONAL_SCAN_CATEGORIES;
  }
  ngOnInit() {
    this._authGate.runWithAuthOrDialog({
      onAuthenticated: () => this._initFromRoute(),
      panelClass: "auth-required-dialog"
    });
  }
  _initFromRoute() {
    let initialFetchDone = false;
    this._route.queryParams.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((params) => {
      const view = params["view"] === "table" ? "table" : "cards";
      if (this.viewMode() !== view) {
        this.viewMode.set(view);
      }
      if (params["country"] !== void 0) {
        this.selectedCountry.set(this.normalizeCountryKey(params["country"]));
      }
      if (params["category"] !== void 0) {
        this.selectedCategory.set(params["category"] || "");
      }
      if (params["source"] === "system" || params["source"] === "custom" || params["source"] === "all") {
        this.selectedSource.set(params["source"]);
      }
      if (!initialFetchDone) {
        initialFetchDone = true;
        this.loadCatalog();
      }
      this._cdr.markForCheck();
    });
  }
  loadCatalog() {
    this.loading.set(true);
    this.error.set(null);
    this._scanService.getDocumentTemplatesCatalog({ target: this.scanTarget }).pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: (rows) => {
        this.templates.set(rows);
        this.loading.set(false);
        this._cdr.markForCheck();
      },
      error: () => {
        this.error.set("Failed to load document templates");
        this.loading.set(false);
        this._cdr.markForCheck();
      }
    });
  }
  setViewMode(mode) {
    this.viewMode.set(mode);
    this._syncQueryParams({ view: mode });
  }
  selectCountry(countryKey) {
    const next = this.selectedCountry() === countryKey ? "" : countryKey;
    this.selectedCountry.set(next);
    this._syncQueryParams({ country: next || null });
  }
  selectCategory(categoryKey) {
    const next = this.selectedCategory() === categoryKey ? "" : categoryKey;
    this.selectedCategory.set(next);
    this._syncQueryParams({ category: next || null });
  }
  selectSource(source) {
    this.selectedSource.set(source);
    this._syncQueryParams({ source: source === "all" ? null : source });
  }
  onSearchChange(value) {
    this.searchQuery.set(value);
  }
  resetAllFilters() {
    this.selectedCountry.set("");
    this.selectedCategory.set("");
    this.selectedSource.set("all");
    this.searchQuery.set("");
    this._syncQueryParams({ country: null, category: null, source: null });
  }
  get hasActiveFilters() {
    return Boolean(this.selectedCountry() || this.selectedCategory() || this.selectedSource() !== "all" || this.searchQuery().trim());
  }
  flipCard(id, event) {
    event.stopPropagation();
    this.flippedCardId.set(this.flippedCardId() === id ? null : id);
  }
  inspectTemplate(dt, event) {
    event?.stopPropagation();
    const data = {
      name: dt.name,
      code: dt.code,
      country: this.getCountryLabel(dt.country),
      category: dt.category,
      fields: (dt.fields || []).map((f) => ({
        name: f.name,
        mapKey: f.mapKey,
        type: f.type,
        page: f.page
      })),
      frontImage: dt.frontImage || void 0,
      backImage: dt.backImage || void 0
    };
    this._dialog.open(DocumentTypePreviewDialogComponent, {
      data,
      maxWidth: "720px",
      width: "92vw",
      autoFocus: false,
      panelClass: "document-type-preview-dialog-panel"
    });
  }
  testScanWithTemplate(dt, event) {
    event?.stopPropagation();
    this._router.navigate([`${this.scanBasePath}/new`], {
      queryParams: {
        country: this.normalizeCountryKey(dt.country),
        code: dt.code,
        step: "upload"
      }
    });
  }
  createNewTemplate() {
    const defaultCountry = this.selectedCountry() || (this.isBusinessMode ? "colombia" : "colombia");
    this._router.navigate([`${this.basePath}/new`], {
      queryParams: { country: defaultCountry }
    });
  }
  editTemplate(dt, event) {
    event?.stopPropagation();
    this._router.navigate([`${this.basePath}/${dt._id}`]);
  }
  forkTemplate(dt, event) {
    event?.stopPropagation();
    this._router.navigate([`${this.basePath}/new`], {
      queryParams: { fork: dt._id }
    });
  }
  previewFields(dt) {
    return (dt.fields || []).slice(0, 4);
  }
  remainingFieldCount(dt) {
    return Math.max(0, (dt.fields?.length || 0) - 4);
  }
  normalizeCountryKey(country) {
    return (country || "").trim().toLowerCase().replace(/\s+/g, "_");
  }
  getFlag(country) {
    const key = this.normalizeCountryKey(country);
    return COUNTRY_FLAGS[key] || COUNTRY_FLAGS[key.replace(/_/g, " ")] || "\u{1F3F3}\uFE0F";
  }
  getCountryLabel(country) {
    const key = this.normalizeCountryKey(country);
    if (!key)
      return "\u2014";
    if (key === "world") {
      return this._transloco.translate("smartEnrollProjects.setup.documents.category.world");
    }
    const i18nKey = `countries.${key}`;
    const translated = this._transloco.translate(i18nKey);
    if (translated && translated !== i18nKey)
      return translated;
    return key.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
  }
  getCategoryIcon(category) {
    switch (category) {
      case "business_document":
        return "domain";
      case "tax_document":
        return "receipt_long";
      case "bank_document":
        return "account_balance";
      case "proof_of_address":
        return "location_on";
      case "passport":
        return "public";
      case "license":
        return "directions_car";
      case "criminal":
        return "gavel";
      default:
        return "badge";
    }
  }
  _syncQueryParams(patch) {
    this._router.navigate([], {
      relativeTo: this._route,
      queryParams: patch,
      queryParamsHandling: "merge",
      replaceUrl: true
    });
  }
  static {
    this.\u0275fac = function DocumentTemplatesListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DocumentTemplatesListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DocumentTemplatesListComponent, selectors: [["document-templates-list"]], decls: 1, vars: 0, consts: [["class", "doc-templates-root flex flex-col flex-auto min-w-0 min-h-screen bg-stone-50/70 dark:bg-gray-950 p-6 md:p-8", 4, "transloco"], [1, "doc-templates-root", "flex", "flex-col", "flex-auto", "min-w-0", "min-h-screen", "bg-stone-50/70", "dark:bg-gray-950", "p-6", "md:p-8"], [1, "max-w-7xl", "mx-auto", "w-full", "space-y-6"], ["aria-label", "Breadcrumb", 1, "flex", "items-center", "gap-1.5", "text-sm", "text-stone-400"], [1, "icon-size-3.5", "text-stone-300"], [1, "text-stone-700", "dark:text-stone-200", "font-medium"], [1, "flex", "flex-col", "lg:flex-row", "lg:items-end", "justify-between", "gap-5"], [1, "space-y-1.5", "max-w-3xl"], [1, "text-[0.68rem]", "font-bold", "uppercase", "tracking-[0.16em]", "text-stone-500", "dark:text-stone-400"], [1, "text-2xl", "md:text-3xl", "font-bold", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "text-sm", "text-stone-500", "dark:text-stone-400", "leading-relaxed"], [1, "flex", "flex-wrap", "items-center", "gap-3", "shrink-0"], ["role", "group", 1, "inline-flex", "items-center", "rounded-xl", "border", "border-stone-200", "dark:border-gray-700", "bg-white", "dark:bg-gray-900", "p-1"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "px-3", "py-1.5", "text-xs", "font-semibold", "transition-colors", 3, "click", "ngClass"], [1, "icon-size-4"], ["mat-stroked-button", "", 1, "!rounded-xl", "!border-stone-200", "dark:!border-gray-700", "!text-stone-700", "dark:!text-stone-200", "!font-semibold", 3, "routerLink"], [1, "icon-size-4", "mr-1.5"], ["type", "button", "mat-flat-button", "", "color", "primary", 1, "!rounded-xl", "!font-semibold", 3, "click"], [1, "rounded-2xl", "border", "border-stone-200/90", "dark:border-gray-800", "bg-white", "dark:bg-gray-900", "p-5", "shadow-xs", "space-y-5"], [1, "flex", "flex-col", "md:flex-row", "md:items-center", "justify-between", "gap-4"], [1, "relative", "flex-1", "max-w-md"], [1, "icon-size-4", "text-stone-400", "absolute", "left-3.5", "top-1/2", "-translate-y-1/2", "pointer-events-none"], ["type", "search", 1, "w-full", "pl-10", "pr-9", "py-2", "text-sm", "rounded-xl", "border", "border-stone-200", "dark:border-gray-700", "bg-stone-50/60", "dark:bg-gray-800/60", "text-stone-900", "dark:text-stone-100", "placeholder:text-stone-400", "focus:outline-none", "focus:border-stone-900", "dark:focus:border-stone-300", "focus:bg-white", "dark:focus:bg-gray-900", "transition-colors", 3, "ngModelChange", "ngModel", "placeholder"], ["type", "button", 1, "absolute", "right-2.5", "top-1/2", "-translate-y-1/2", "text-stone-400", "hover:text-stone-700", "dark:hover:text-stone-200"], [1, "flex", "flex-wrap", "items-center", "gap-2"], ["role", "group", 1, "inline-flex", "items-center", "rounded-xl", "border", "border-stone-200", "dark:border-gray-700", "bg-stone-50", "dark:bg-gray-800/60", "p-1"], ["type", "button", 1, "source-filter-tab", "px-3", "py-1.5", "text-xs", "font-semibold", "rounded-lg", "transition-colors", 3, "click"], [1, "ml-1.5", "text-[11px]", "opacity-70"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-xl", "border", "border-stone-200", "dark:border-gray-700", "px-3", "py-1.5", "text-xs", "font-semibold", "text-stone-600", "dark:text-stone-300", "hover:bg-stone-100", "dark:hover:bg-gray-800", "transition-colors"], [1, "pt-3", "border-t", "border-stone-100", "dark:border-gray-800"], [1, "flex", "items-center", "justify-between", "mb-2.5"], [1, "text-[11px]", "font-bold", "uppercase", "tracking-wider", "text-stone-400"], [1, "filter-pill-row"], ["type", "button", 1, "catalog-filter-pill", 3, "click"], [1, "catalog-filter-pill__count"], ["type", "button", 1, "catalog-filter-pill", 3, "catalog-filter-pill--active"], [1, "text-xs", "text-stone-400"], [1, "text-sm", "leading-none"], [1, "flex", "flex-col", "items-center", "justify-center", "py-24"], [1, "flex", "flex-col", "items-center", "justify-center", "py-20", "px-6", "bg-white", "dark:bg-gray-900", "rounded-2xl", "border", "border-stone-200/80", "dark:border-gray-800", "text-center"], [1, "templates-card-grid"], ["tabindex", "0", "role", "region", 1, "templates-table-wrapper", "rounded-2xl", "border", "border-stone-200/90", "dark:border-gray-800", "bg-white", "dark:bg-gray-900", "shadow-xs"], ["type", "button", 1, "absolute", "right-2.5", "top-1/2", "-translate-y-1/2", "text-stone-400", "hover:text-stone-700", "dark:hover:text-stone-200", 3, "click"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-xl", "border", "border-stone-200", "dark:border-gray-700", "px-3", "py-1.5", "text-xs", "font-semibold", "text-stone-600", "dark:text-stone-300", "hover:bg-stone-100", "dark:hover:bg-gray-800", "transition-colors", 3, "click"], [1, "icon-size-3.5"], ["diameter", "36", "mode", "indeterminate"], [1, "w-14", "h-14", "rounded-2xl", "bg-stone-100", "dark:bg-gray-800", "flex", "items-center", "justify-center", "mb-4"], [1, "icon-size-7", "text-stone-400"], [1, "text-base", "font-semibold", "text-stone-800", "dark:text-stone-200", "mb-1"], [1, "text-sm", "text-stone-500", "dark:text-stone-400", "max-w-md", "mb-6"], [1, "flex", "flex-wrap", "items-center", "justify-center", "gap-3"], ["type", "button", "mat-stroked-button", "", 1, "!rounded-xl"], ["type", "button", "mat-stroked-button", "", 1, "!rounded-xl", 3, "click"], [1, "template-card", "group", "rounded-2xl", "border", "border-stone-200/90", "dark:border-gray-800", "bg-white", "dark:bg-gray-900", "hover:border-stone-400", "dark:hover:border-gray-600", "transition-all", "shadow-xs", "hover:shadow-md", "cursor-pointer"], [1, "template-card", "group", "rounded-2xl", "border", "border-stone-200/90", "dark:border-gray-800", "bg-white", "dark:bg-gray-900", "hover:border-stone-400", "dark:hover:border-gray-600", "transition-all", "shadow-xs", "hover:shadow-md", "cursor-pointer", 3, "click"], [1, "template-card__media", "relative", "bg-stone-100/80", "dark:bg-gray-950", "border-b", "border-stone-100", "dark:border-gray-800"], ["loading", "lazy", 1, "block", "w-full", "h-full", "object-contain", "p-3", 3, "src", "alt"], [1, "w-full", "h-full", "p-4", "flex", "flex-col", "justify-between", "bg-gradient-to-br", "from-stone-900", "via-stone-900", "to-stone-800", "text-white"], [1, "absolute", "top-2.5", "left-2.5", "inline-flex", "items-center", "gap-1", "rounded-md", "px-2", "py-0.5", "text-[10px]", "font-bold", "uppercase", "tracking-wider", "backdrop-blur-xs", 3, "ngClass"], ["type", "button", 1, "absolute", "top-2.5", "right-2.5", "h-7", "w-7", "rounded-lg", "bg-stone-900/75", "text-white", "hover:bg-stone-900", "flex", "items-center", "justify-center", "transition-colors", 3, "matTooltip"], [1, "p-4", "flex", "flex-col", "justify-between", "gap-3"], [1, "flex", "items-center", "justify-between", "gap-2", "mb-1.5"], [1, "text-[11px]", "font-mono", "font-bold", "px-2", "py-0.5", "rounded", "bg-stone-100", "dark:bg-gray-800", "text-stone-800", "dark:text-stone-200", "truncate"], [1, "inline-flex", "items-center", "gap-1", "text-[11px]", "font-semibold", "px-2", "py-0.5", "rounded-full", "bg-emerald-50", "text-emerald-700", "dark:bg-emerald-950/60", "dark:text-emerald-300", "shrink-0"], [1, "text-sm", "font-bold", "text-stone-900", "dark:text-white", "leading-snug", "line-clamp-2"], [1, "mt-2", "flex", "flex-wrap", "items-center", "gap-1.5", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "font-medium", "text-stone-700", "dark:text-stone-300"], [1, "pt-2", "border-t", "border-stone-100", "dark:border-gray-800/80"], [1, "px-4", "py-3", "border-t", "border-stone-100", "dark:border-gray-800", "bg-stone-50/60", "dark:bg-gray-900/50", "rounded-b-2xl", "flex", "items-center", "justify-between", "gap-2"], [1, "flex", "items-center", "gap-1"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "px-2.5", "py-1.5", "text-xs", "font-semibold", "text-stone-700", "dark:text-stone-200", "hover:bg-stone-200/70", "dark:hover:bg-gray-800", "transition-colors", 3, "click"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "px-2.5", "py-1.5", "text-xs", "font-semibold", "text-stone-700", "dark:text-stone-200", "hover:bg-stone-200/70", "dark:hover:bg-gray-800", "transition-colors"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "px-2.5", "py-1.5", "text-xs", "font-semibold", "text-stone-600", "dark:text-stone-300", "hover:bg-stone-200/70", "dark:hover:bg-gray-800", "transition-colors", 3, "matTooltip"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "bg-stone-900", "dark:bg-primary-600", "px-2.5", "py-1.5", "text-xs", "font-semibold", "text-white", "dark:text-white", "hover:bg-stone-700", "dark:hover:bg-primary-500", "transition-colors", 3, "click"], [1, "flex", "items-center", "justify-between", "gap-2"], [1, "text-[10px]", "font-bold", "uppercase", "tracking-widest", "text-emerald-400", "truncate"], [1, "font-mono", "text-[10px]", "px-2", "py-0.5", "rounded", "bg-white/10", "text-stone-200", "shrink-0"], [1, "my-auto", "py-2", "space-y-1.5"], [1, "flex", "items-center", "justify-between", "text-[11px]", "border-b", "border-white/10", "pb-1"], [1, "flex", "items-center", "justify-between", "text-[10px]", "text-stone-400"], [1, "text-stone-300", "truncate", "pr-2"], [1, "text-[10px]", "text-emerald-300", "font-mono", "shrink-0"], ["type", "button", 1, "absolute", "top-2.5", "right-2.5", "h-7", "w-7", "rounded-lg", "bg-stone-900/75", "text-white", "hover:bg-stone-900", "flex", "items-center", "justify-center", "transition-colors", 3, "click", "matTooltip"], [1, "flex", "flex-wrap", "gap-1"], [1, "inline-flex", "items-center", "rounded-md", "bg-stone-100/90", "dark:bg-gray-800", "px-1.5", "py-0.5", "font-mono", "text-[10px]", "text-stone-600", "dark:text-stone-300", 3, "matTooltip"], [1, "inline-flex", "items-center", "rounded-md", "bg-stone-200/70", "dark:bg-gray-700", "px-1.5", "py-0.5", "text-[10px]", "font-semibold", "text-stone-700", "dark:text-stone-200"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "px-2.5", "py-1.5", "text-xs", "font-semibold", "text-stone-600", "dark:text-stone-300", "hover:bg-stone-200/70", "dark:hover:bg-gray-800", "transition-colors", 3, "click", "matTooltip"], [1, "templates-table", "w-full", "text-left", "text-sm"], [1, "border-b", "border-stone-200", "dark:border-gray-800", "bg-stone-50", "dark:bg-gray-900", "text-[11px]", "font-bold", "uppercase", "tracking-wider", "text-stone-500", "dark:text-stone-400"], ["scope", "col", 1, "py-3.5", "px-4"], ["scope", "col", 1, "py-3.5", "px-4", "text-right"], [1, "divide-y", "divide-stone-100", "dark:divide-gray-800"], [1, "hover:bg-stone-50/80", "dark:hover:bg-gray-800/50", "transition-colors", "cursor-pointer"], [1, "hover:bg-stone-50/80", "dark:hover:bg-gray-800/50", "transition-colors", "cursor-pointer", 3, "click"], ["scope", "row", 1, "py-3.5", "px-4", "font-medium", "text-stone-900", "dark:text-white"], [1, "flex", "flex-col"], [1, "font-semibold"], [1, "text-xs", "font-mono", "text-stone-500", "mt-0.5"], [1, "py-3.5", "px-4", "whitespace-nowrap"], [1, "inline-flex", "items-center", "gap-2"], [1, "text-base", "leading-none"], [1, "font-medium", "text-stone-700", "dark:text-stone-200"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "bg-stone-100", "dark:bg-gray-800", "px-2.5", "py-1", "text-xs", "font-medium", "text-stone-700", "dark:text-stone-300"], [1, "py-3.5", "px-4"], [1, "flex", "flex-wrap", "items-center", "gap-1"], [1, "inline-flex", "items-center", "rounded-full", "bg-emerald-50", "text-emerald-700", "dark:bg-emerald-950/60", "dark:text-emerald-300", "px-2", "py-0.5", "text-xs", "font-semibold", "mr-1"], [1, "rounded", "bg-stone-100", "dark:bg-gray-800", "px-1.5", "py-0.5", "text-[10px]", "font-mono", "text-stone-600", "dark:text-stone-300"], [1, "inline-flex", "items-center", "rounded-md", "px-2", "py-0.5", "text-[10px]", "font-bold", "uppercase", "tracking-wider", 3, "ngClass"], [1, "py-3.5", "px-4", "whitespace-nowrap", "text-right"], [1, "inline-flex", "items-center", "justify-end", "gap-1.5"], ["type", "button", 1, "rounded-lg", "border", "border-stone-200", "dark:border-gray-700", "px-2.5", "py-1", "text-xs", "font-semibold", "text-stone-700", "dark:text-stone-200", "hover:bg-stone-100", "dark:hover:bg-gray-800", 3, "click"], ["type", "button", 1, "rounded-lg", "border", "border-stone-200", "dark:border-gray-700", "px-2.5", "py-1", "text-xs", "font-semibold", "text-stone-700", "dark:text-stone-200", "hover:bg-stone-100", "dark:hover:bg-gray-800"], ["type", "button", 1, "rounded-lg", "border", "border-stone-200", "dark:border-gray-700", "px-2.5", "py-1", "text-xs", "font-semibold", "text-stone-600", "dark:text-stone-300", "hover:bg-stone-100", "dark:hover:bg-gray-800"], ["type", "button", 1, "rounded-lg", "bg-stone-900", "dark:bg-primary-600", "px-2.5", "py-1", "text-xs", "font-semibold", "text-white", "dark:text-white", "hover:bg-stone-700", "dark:hover:bg-primary-500", 3, "click"], ["type", "button", 1, "rounded-lg", "border", "border-stone-200", "dark:border-gray-700", "px-2.5", "py-1", "text-xs", "font-semibold", "text-stone-600", "dark:text-stone-300", "hover:bg-stone-100", "dark:hover:bg-gray-800", 3, "click"]], template: function DocumentTemplatesListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, DocumentTemplatesListComponent_div_0_Template, 100, 54, "div", 0);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      NgModel,
      RouterModule,
      RouterLink,
      MatButtonModule,
      MatAnchor,
      MatButton,
      MatDialogModule,
      MatIconModule,
      MatIcon,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatTooltipModule,
      MatTooltip,
      TranslocoModule,
      TranslocoDirective
    ], styles: ['/* src/app/modules/smart-enroll/smart-scan/document-templates/document-templates-list.component.scss */\n.doc-templates-root {\n}\n.doc-templates-root .filter-pill-row {\n  display: flex;\n  flex-wrap: wrap;\n  flex-wrap: balance;\n  gap: 0.5rem;\n}\n.doc-templates-root .catalog-filter-pill {\n  display: inline-flex;\n  align-items: safe center;\n  gap: 0.45rem;\n  padding: 0.4rem 0.75rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(231, 229, 228);\n  background: rgb(250, 250, 249);\n  color: rgb(87, 83, 78);\n  font-size: 0.75rem;\n  font-weight: 600;\n  line-height: 1.2;\n  cursor: pointer;\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    color 150ms ease;\n}\n.doc-templates-root .catalog-filter-pill:hover:not(:disabled) {\n  border-color: rgb(168, 162, 158);\n  color: rgb(28, 25, 23);\n}\n.doc-templates-root .catalog-filter-pill:focus-visible {\n  outline: 2px solid rgba(59, 130, 246, 0.65);\n  outline-offset: 2px;\n}\n.doc-templates-root .catalog-filter-pill:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.doc-templates-root .catalog-filter-pill--active {\n  border-color: rgb(28, 25, 23);\n  background: rgb(28, 25, 23);\n  color: rgb(255, 255, 255);\n}\n.doc-templates-root .catalog-filter-pill--active:hover:not(:disabled) {\n  border-color: rgb(28, 25, 23);\n  color: rgb(255, 255, 255);\n}\n.doc-templates-root .catalog-filter-pill--active .catalog-filter-pill__count {\n  background: rgba(255, 255, 255, 0.18);\n  color: rgb(255, 255, 255);\n}\n.doc-templates-root .catalog-filter-pill__count {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-inline-size: 1.25rem;\n  padding: 0.05rem 0.35rem;\n  border-radius: 9999px;\n  background: rgba(231, 229, 228, 0.8);\n  color: rgb(87, 83, 78);\n  font-size: 0.68rem;\n  font-weight: 700;\n}\n.doc-templates-root .source-filter-tab {\n  position: relative;\n  color: rgb(120, 113, 108);\n}\n.doc-templates-root .source-filter-tab:hover:not(:disabled) {\n  color: rgb(28, 25, 23);\n}\n.doc-templates-root .source-filter-tab:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.doc-templates-root .source-filter-tab--active {\n  background: rgb(255, 255, 255);\n  color: rgb(28, 25, 23);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);\n}\n.doc-templates-root .source-filter-tab--active::after {\n  content: "";\n  position: absolute;\n  inset: auto 0.5rem 0;\n  border-block-end: 2px solid rgb(28, 25, 23);\n}\n.doc-templates-root .templates-card-grid {\n  display: grid;\n  inline-size: 100%;\n  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));\n  gap: 1.25rem;\n}\n.doc-templates-root .template-card {\n  grid-row: span 3;\n  display: grid;\n  grid-template-rows: auto 1fr auto;\n  grid-template-rows: subgrid;\n  min-inline-size: 0;\n  overflow: clip;\n}\n.doc-templates-root .template-card__media {\n  aspect-ratio: 16/9;\n  inline-size: 100%;\n  overflow: clip;\n}\n.doc-templates-root .templates-table-wrapper {\n  overflow: auto;\n  max-inline-size: 100%;\n  max-block-size: min(720px, 80dvh);\n  scrollbar-gutter: stable;\n  overscroll-behavior: contain;\n  container-type: inline-size;\n}\n.doc-templates-root .templates-table {\n  border-collapse: separate;\n  border-spacing: 0;\n}\n.doc-templates-root .templates-table thead {\n  position: sticky;\n  inset-block-start: 0;\n  z-index: 2;\n}\n.doc-templates-root .templates-table tbody th[scope=row] {\n  position: sticky;\n  inset-inline-start: 0;\n  z-index: 1;\n  background: inherit;\n}\n@media (forced-colors: active) {\n  .doc-templates-root .catalog-filter-pill--active {\n    border-color: Highlight;\n    outline: 1px solid Highlight;\n  }\n  .doc-templates-root .source-filter-tab--active::after {\n    border-block-end-color: Highlight;\n  }\n}\n.dark .doc-templates-root .catalog-filter-pill {\n  border-color: rgb(55, 65, 81);\n  background: rgba(17, 24, 39, 0.85);\n  color: rgb(209, 213, 219);\n}\n.dark .doc-templates-root .catalog-filter-pill:hover:not(:disabled) {\n  border-color: rgb(100, 116, 139);\n  background: rgb(30, 41, 59);\n  color: rgb(248, 250, 252);\n}\n.dark .doc-templates-root .catalog-filter-pill--active {\n  border-color: rgba(96, 165, 250, 0.7);\n  background: rgba(37, 99, 235, 0.22);\n  color: rgb(239, 246, 255);\n}\n.dark .doc-templates-root .catalog-filter-pill--active:hover:not(:disabled) {\n  border-color: rgba(147, 197, 253, 0.8);\n  background: rgba(37, 99, 235, 0.3);\n  color: rgb(255, 255, 255);\n}\n.dark .doc-templates-root .catalog-filter-pill--active .catalog-filter-pill__count {\n  background: rgba(59, 130, 246, 0.32);\n  color: rgb(219, 234, 254);\n}\n.dark .doc-templates-root .catalog-filter-pill__count {\n  background: rgb(31, 41, 55);\n  color: rgb(156, 163, 175);\n}\n.dark .doc-templates-root .source-filter-tab {\n  color: rgb(156, 163, 175);\n}\n.dark .doc-templates-root .source-filter-tab:hover:not(:disabled) {\n  color: rgb(243, 244, 246);\n}\n.dark .doc-templates-root .source-filter-tab--active {\n  background: rgb(31, 41, 55);\n  color: rgb(249, 250, 251);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.dark .doc-templates-root .source-filter-tab--active::after {\n  border-block-end-color: rgb(96, 165, 250);\n}\n/*# sourceMappingURL=document-templates-list.component.css.map */\n'], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DocumentTemplatesListComponent, [{
    type: Component,
    args: [{ selector: "document-templates-list", standalone: true, imports: [
      CommonModule,
      FormsModule,
      RouterModule,
      MatButtonModule,
      MatDialogModule,
      MatIconModule,
      MatProgressSpinnerModule,
      MatTooltipModule,
      TranslocoModule
    ], encapsulation: ViewEncapsulation.None, changeDetection: ChangeDetectionStrategy.OnPush, template: `<div
    class="doc-templates-root flex flex-col flex-auto min-w-0 min-h-screen bg-stone-50/70 dark:bg-gray-950 p-6 md:p-8"
    *transloco="let t"
>
    <div class="max-w-7xl mx-auto w-full space-y-6">
        <!-- Breadcrumb -->
        <nav class="flex items-center gap-1.5 text-sm text-stone-400" aria-label="Breadcrumb">
            <span>Verifik</span>
            <mat-icon class="icon-size-3.5 text-stone-300">chevron_right</mat-icon>
            <span>{{ isBusinessMode ? t('nav.smart_business') : t('nav.smart_enroll') }}</span>
            <mat-icon class="icon-size-3.5 text-stone-300">chevron_right</mat-icon>
            <span class="text-stone-700 dark:text-stone-200 font-medium">
                {{ t('nav.document_templates') }}
            </span>
        </nav>

        <!-- Page Header -->
        <header class="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div class="space-y-1.5 max-w-3xl">
                <p class="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
                    {{
                        isBusinessMode
                            ? t('smartScan.templatesCatalog.kybEyebrow')
                            : t('smartScan.templatesCatalog.kycEyebrow')
                    }}
                </p>
                <h1 class="text-2xl md:text-3xl font-bold tracking-tight text-stone-900 dark:text-white">
                    {{
                        isBusinessMode
                            ? t('smartScan.templatesCatalog.kybTitle')
                            : t('smartScan.templatesCatalog.kycTitle')
                    }}
                </h1>
                <p class="text-sm text-stone-500 dark:text-stone-400 leading-relaxed">
                    {{
                        isBusinessMode
                            ? t('smartScan.templatesCatalog.kybSubtitle')
                            : t('smartScan.templatesCatalog.kycSubtitle')
                    }}
                </p>
            </div>

            <div class="flex flex-wrap items-center gap-3 shrink-0">
                <!-- View Mode Toggle -->
                <div
                    class="inline-flex items-center rounded-xl border border-stone-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-1"
                    role="group"
                    [attr.aria-label]="t('smartScan.viewCards')"
                >
                    <button
                        type="button"
                        (click)="setViewMode('cards')"
                        [attr.aria-pressed]="viewMode() === 'cards'"
                        class="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors"
                        [ngClass]="
                            viewMode() === 'cards'
                                ? 'bg-stone-900 text-white dark:bg-gray-800 dark:text-white dark:ring-1 dark:ring-gray-700'
                                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'
                        "
                    >
                        <mat-icon class="icon-size-4">grid_view</mat-icon>
                        <span>{{ t('smartScan.viewCards') }}</span>
                    </button>
                    <button
                        type="button"
                        (click)="setViewMode('table')"
                        [attr.aria-pressed]="viewMode() === 'table'"
                        class="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors"
                        [ngClass]="
                            viewMode() === 'table'
                                ? 'bg-stone-900 text-white dark:bg-gray-800 dark:text-white dark:ring-1 dark:ring-gray-700'
                                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'
                        "
                    >
                        <mat-icon class="icon-size-4">table_rows</mat-icon>
                        <span>{{ t('smartScan.viewTable') }}</span>
                    </button>
                </div>

                <!-- Go to Live Scanner -->
                <a
                    mat-stroked-button
                    [routerLink]="[scanBasePath, 'new']"
                    class="!rounded-xl !border-stone-200 dark:!border-gray-700 !text-stone-700 dark:!text-stone-200 !font-semibold"
                >
                    <mat-icon class="icon-size-4 mr-1.5">document_scanner</mat-icon>
                    {{ t('smartScan.newScan') }}
                </a>

                <!-- Create New Document Template -->
                <button
                    type="button"
                    mat-flat-button
                    color="primary"
                    class="!rounded-xl !font-semibold"
                    (click)="createNewTemplate()"
                >
                    <mat-icon class="icon-size-4 mr-1.5">add</mat-icon>
                    {{ t('smartScan.templatesCatalog.newTemplateBtn') }}
                </button>
            </div>
        </header>

        <!-- Multi-Faceted Filter Console -->
        <section
            class="rounded-2xl border border-stone-200/90 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-xs space-y-5"
            [attr.aria-label]="t('smartScan.filters')"
        >
            <!-- Top Row: Search + Source Tabs + Reset -->
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <!-- Search Input -->
                <div class="relative flex-1 max-w-md">
                    <mat-icon
                        class="icon-size-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    >
                        search
                    </mat-icon>
                    <input
                        type="search"
                        [ngModel]="searchQuery()"
                        (ngModelChange)="onSearchChange($event)"
                        [placeholder]="t('smartScan.templatesCatalog.searchPlaceholder')"
                        class="w-full pl-10 pr-9 py-2 text-sm rounded-xl border border-stone-200 dark:border-gray-700 bg-stone-50/60 dark:bg-gray-800/60 text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:border-stone-900 dark:focus:border-stone-300 focus:bg-white dark:focus:bg-gray-900 transition-colors"
                    />
                    @if (searchQuery()) {
                        <button
                            type="button"
                            (click)="onSearchChange('')"
                            class="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
                            [attr.aria-label]="t('smartScan.resetFilters')"
                        >
                            <mat-icon class="icon-size-4">close</mat-icon>
                        </button>
                    }
                </div>

                <!-- Source Filter Segment (All / Verifik System / My Custom) -->
                <div class="flex flex-wrap items-center gap-2">
                    <div
                        class="inline-flex items-center rounded-xl border border-stone-200 dark:border-gray-700 bg-stone-50 dark:bg-gray-800/60 p-1"
                        role="group"
                        [attr.aria-label]="t('smartScan.templatesCatalog.sourceLabel')"
                    >
                        <button
                            type="button"
                            (click)="selectSource('all')"
                            [attr.aria-pressed]="selectedSource() === 'all'"
                            class="source-filter-tab px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors"
                            [class.source-filter-tab--active]="selectedSource() === 'all'"
                        >
                            <span>{{ t('smartScan.mineFilterAll') }}</span>
                            <span class="ml-1.5 text-[11px] opacity-70">({{ sourceStats().all }})</span>
                        </button>
                        <button
                            type="button"
                            (click)="selectSource('system')"
                            [attr.aria-pressed]="selectedSource() === 'system'"
                            class="source-filter-tab px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors"
                            [class.source-filter-tab--active]="selectedSource() === 'system'"
                        >
                            <span>{{ t('smartScan.templatesCatalog.sourceSystem') }}</span>
                            <span class="ml-1.5 text-[11px] opacity-70">({{ sourceStats().system }})</span>
                        </button>
                        <button
                            type="button"
                            (click)="selectSource('custom')"
                            [attr.aria-pressed]="selectedSource() === 'custom'"
                            class="source-filter-tab px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors"
                            [class.source-filter-tab--active]="selectedSource() === 'custom'"
                        >
                            <span>{{ t('smartScan.mineFilterMine') }}</span>
                            <span class="ml-1.5 text-[11px] opacity-70">({{ sourceStats().custom }})</span>
                        </button>
                    </div>

                    @if (hasActiveFilters) {
                        <button
                            type="button"
                            (click)="resetAllFilters()"
                            class="inline-flex items-center gap-1 rounded-xl border border-stone-200 dark:border-gray-700 px-3 py-1.5 text-xs font-semibold text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-gray-800 transition-colors"
                        >
                            <mat-icon class="icon-size-3.5">restart_alt</mat-icon>
                            <span>{{ t('smartScan.resetFilters') }}</span>
                        </button>
                    }
                </div>
            </div>

            <!-- Category Filter Row -->
            <div class="pt-3 border-t border-stone-100 dark:border-gray-800">
                <div class="flex items-center justify-between mb-2.5">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                        {{ t('smartScan.category') }}
                    </span>
                </div>
                <div class="filter-pill-row">
                    <button
                        type="button"
                        (click)="selectCategory('')"
                        [attr.aria-pressed]="!selectedCategory()"
                        class="catalog-filter-pill"
                        [class.catalog-filter-pill--active]="!selectedCategory()"
                    >
                        <mat-icon class="icon-size-4">apps</mat-icon>
                        <span>{{ t('smartScan.allCategories') }}</span>
                        <span class="catalog-filter-pill__count">{{ sourceStats().all }}</span>
                    </button>

                    @for (cat of categoryStats(); track cat.key) {
                        <button
                            type="button"
                            (click)="selectCategory(cat.key)"
                            [attr.aria-pressed]="selectedCategory() === cat.key"
                            class="catalog-filter-pill"
                            [class.catalog-filter-pill--active]="selectedCategory() === cat.key"
                        >
                            <mat-icon class="icon-size-4">{{ getCategoryIcon(cat.key) }}</mat-icon>
                            <span>{{ t('smartScan.categories.' + cat.key) }}</span>
                            <span class="catalog-filter-pill__count">{{ cat.count }}</span>
                        </button>
                    }
                </div>
            </div>

            <!-- Country / Jurisdiction Filter Row -->
            <div class="pt-3 border-t border-stone-100 dark:border-gray-800">
                <div class="flex items-center justify-between mb-2.5">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                        {{ t('smartScan.country') }}
                    </span>
                    <span class="text-xs text-stone-400">
                        {{ t('smartScan.templatesCatalog.showingCount', { count: filteredTemplates().length }) }}
                    </span>
                </div>
                <div class="filter-pill-row">
                    <button
                        type="button"
                        (click)="selectCountry('')"
                        [attr.aria-pressed]="!selectedCountry()"
                        class="catalog-filter-pill"
                        [class.catalog-filter-pill--active]="!selectedCountry()"
                    >
                        <span class="text-sm leading-none">\u{1F30D}</span>
                        <span>{{ t('smartScan.allCountries') }}</span>
                        <span class="catalog-filter-pill__count">{{ countryStats().length }}</span>
                    </button>

                    @for (c of countryStats(); track c.key) {
                        <button
                            type="button"
                            (click)="selectCountry(c.key)"
                            [attr.aria-pressed]="selectedCountry() === c.key"
                            class="catalog-filter-pill"
                            [class.catalog-filter-pill--active]="selectedCountry() === c.key"
                        >
                            <span class="text-sm leading-none">{{ c.flag }}</span>
                            <span>{{ c.label }}</span>
                            <span class="catalog-filter-pill__count">{{ c.count }}</span>
                        </button>
                    }
                </div>
            </div>
        </section>

        <!-- Loading State -->
        @if (loading()) {
            <div class="flex flex-col items-center justify-center py-24">
                <mat-progress-spinner diameter="36" mode="indeterminate"></mat-progress-spinner>
            </div>
        } @else if (filteredTemplates().length === 0) {
            <!-- Empty State -->
            <div
                class="flex flex-col items-center justify-center py-20 px-6 bg-white dark:bg-gray-900 rounded-2xl border border-stone-200/80 dark:border-gray-800 text-center"
            >
                <div
                    class="w-14 h-14 rounded-2xl bg-stone-100 dark:bg-gray-800 flex items-center justify-center mb-4"
                >
                    <mat-icon class="icon-size-7 text-stone-400">description</mat-icon>
                </div>
                <h2 class="text-base font-semibold text-stone-800 dark:text-stone-200 mb-1">
                    {{ t('smartScan.noDocTypes') }}
                </h2>
                <p class="text-sm text-stone-500 dark:text-stone-400 max-w-md mb-6">
                    {{ t('smartScan.templatesCatalog.emptyDesc') }}
                </p>
                <div class="flex flex-wrap items-center justify-center gap-3">
                    @if (hasActiveFilters) {
                        <button
                            type="button"
                            mat-stroked-button
                            class="!rounded-xl"
                            (click)="resetAllFilters()"
                        >
                            {{ t('smartScan.resetFilters') }}
                        </button>
                    }
                    <button
                        type="button"
                        mat-flat-button
                        color="primary"
                        class="!rounded-xl !font-semibold"
                        (click)="createNewTemplate()"
                    >
                        <mat-icon class="icon-size-4 mr-1.5">add</mat-icon>
                        {{ t('smartScan.templatesCatalog.newTemplateBtn') }}
                    </button>
                </div>
            </div>
        } @else if (viewMode() === 'cards') {
            <!-- ========================================== -->
            <!-- SUBGRID-ALIGNED CARDS VIEW                 -->
            <!-- ========================================== -->
            <div class="templates-card-grid">
                @for (dt of filteredTemplates(); track dt._id) {
                    <article
                        class="template-card group rounded-2xl border border-stone-200/90 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-stone-400 dark:hover:border-gray-600 transition-all shadow-xs hover:shadow-md cursor-pointer"
                        (click)="inspectTemplate(dt, $event)"
                    >
                        <!-- 1. Card Media / Schema Blueprint Header -->
                        <div class="template-card__media relative bg-stone-100/80 dark:bg-gray-950 border-b border-stone-100 dark:border-gray-800">
                            @if (flippedCardId() === dt._id && dt.backImage) {
                                <img
                                    [src]="dt.backImage"
                                    [alt]="dt.name + ' (back)'"
                                    class="block w-full h-full object-contain p-3"
                                    loading="lazy"
                                />
                            } @else if (dt.frontImage) {
                                <img
                                    [src]="dt.frontImage"
                                    [alt]="dt.name"
                                    class="block w-full h-full object-contain p-3"
                                    loading="lazy"
                                />
                            } @else {
                                <!-- Architectural OCR Schema Blueprint when no photo is set -->
                                <div class="w-full h-full p-4 flex flex-col justify-between bg-gradient-to-br from-stone-900 via-stone-900 to-stone-800 text-white">
                                    <div class="flex items-center justify-between gap-2">
                                        <span class="text-[10px] font-bold uppercase tracking-widest text-emerald-400 truncate">
                                            {{ getCountryLabel(dt.country) }} \xB7 {{ t('smartScan.categories.' + dt.category) }}
                                        </span>
                                        <span class="font-mono text-[10px] px-2 py-0.5 rounded bg-white/10 text-stone-200 shrink-0">
                                            {{ dt.code }}
                                        </span>
                                    </div>
                                    <div class="my-auto py-2 space-y-1.5">
                                        @for (f of (dt.fields || []).slice(0, 3); track f.mapKey) {
                                            <div class="flex items-center justify-between text-[11px] border-b border-white/10 pb-1">
                                                <span class="text-stone-300 truncate pr-2">{{ f.name }}</span>
                                                <code class="text-[10px] text-emerald-300 font-mono shrink-0">{{ f.mapKey }}</code>
                                            </div>
                                        }
                                    </div>
                                    <div class="flex items-center justify-between text-[10px] text-stone-400">
                                        <span>AI OCR EXTRACTION SCHEMA</span>
                                        <span>{{ t('smartBusiness.setup.docs.ocrFieldsCount', { count: dt.fields?.length || 0 }) }}</span>
                                    </div>
                                </div>
                            }

                            <!-- Top-left Source Badge -->
                            <span
                                class="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-xs"
                                [ngClass]="
                                    dt.client
                                        ? 'bg-amber-500/90 text-white'
                                        : 'bg-stone-900/80 text-white dark:bg-gray-900/85 dark:text-stone-100 dark:border dark:border-gray-700/80'
                                "
                            >
                                {{ dt.client ? t('smartScan.yourFields') : t('smartScan.verifikFields') }}
                            </span>

                            <!-- Top-right Flip Button if backImage exists -->
                            @if (dt.backImage) {
                                <button
                                    type="button"
                                    (click)="flipCard(dt._id, $event)"
                                    class="absolute top-2.5 right-2.5 h-7 w-7 rounded-lg bg-stone-900/75 text-white hover:bg-stone-900 flex items-center justify-center transition-colors"
                                    [matTooltip]="t('smartScan.viewBack')"
                                >
                                    <mat-icon class="icon-size-4">
                                        {{ flippedCardId() === dt._id ? 'flip_to_front' : 'flip' }}
                                    </mat-icon>
                                </button>
                            }
                        </div>

                        <!-- 2. Card Body: Metadata + OCR Field Tokens -->
                        <div class="p-4 flex flex-col justify-between gap-3">
                            <div>
                                <div class="flex items-center justify-between gap-2 mb-1.5">
                                    <code
                                        class="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-stone-100 dark:bg-gray-800 text-stone-800 dark:text-stone-200 truncate"
                                    >
                                        {{ dt.code }}
                                    </code>
                                    <span
                                        class="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 shrink-0"
                                    >
                                        {{ t('smartBusiness.setup.docs.ocrFieldsCount', { count: dt.fields?.length || 0 }) }}
                                    </span>
                                </div>

                                <h3 class="text-sm font-bold text-stone-900 dark:text-white leading-snug line-clamp-2">
                                    {{ dt.name }}
                                </h3>

                                <div class="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
                                    <span class="text-sm leading-none">{{ getFlag(dt.country) }}</span>
                                    <span class="font-medium text-stone-700 dark:text-stone-300">
                                        {{ getCountryLabel(dt.country) }}
                                    </span>
                                    <span>\xB7</span>
                                    <span>{{ t('smartScan.categories.' + dt.category) }}</span>
                                </div>
                            </div>

                            <!-- OCR Field mapKey Chips -->
                            @if (dt.fields?.length) {
                                <div class="pt-2 border-t border-stone-100 dark:border-gray-800/80">
                                    <div class="flex flex-wrap gap-1">
                                        @for (field of previewFields(dt); track field.mapKey) {
                                            <span
                                                class="inline-flex items-center rounded-md bg-stone-100/90 dark:bg-gray-800 px-1.5 py-0.5 font-mono text-[10px] text-stone-600 dark:text-stone-300"
                                                [matTooltip]="field.name + ' (' + field.type + ')'"
                                            >
                                                {{ field.mapKey || field.name }}
                                            </span>
                                        }
                                        @if (remainingFieldCount(dt) > 0) {
                                            <span
                                                class="inline-flex items-center rounded-md bg-stone-200/70 dark:bg-gray-700 px-1.5 py-0.5 text-[10px] font-semibold text-stone-700 dark:text-stone-200"
                                            >
                                                +{{ remainingFieldCount(dt) }}
                                            </span>
                                        }
                                    </div>
                                </div>
                            }
                        </div>

                        <!-- 3. Card Footer Actions -->
                        <footer
                            class="px-4 py-3 border-t border-stone-100 dark:border-gray-800 bg-stone-50/60 dark:bg-gray-900/50 rounded-b-2xl flex items-center justify-between gap-2"
                        >
                            <div class="flex items-center gap-1">
                                <button
                                    type="button"
                                    (click)="inspectTemplate(dt, $event)"
                                    class="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-200/70 dark:hover:bg-gray-800 transition-colors"
                                >
                                    <mat-icon class="icon-size-3.5">visibility</mat-icon>
                                    <span>{{ t('smartScan.templatesCatalog.inspectSchema') }}</span>
                                </button>

                                @if (dt.client) {
                                    <button
                                        type="button"
                                        (click)="editTemplate(dt, $event)"
                                        class="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-200/70 dark:hover:bg-gray-800 transition-colors"
                                    >
                                        <mat-icon class="icon-size-3.5">edit</mat-icon>
                                        <span>{{ t('smartScan.templatesCatalog.editBtn') }}</span>
                                    </button>
                                } @else {
                                    <button
                                        type="button"
                                        (click)="forkTemplate(dt, $event)"
                                        class="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-gray-800 transition-colors"
                                        [matTooltip]="t('smartScan.useMyFields')"
                                    >
                                        <mat-icon class="icon-size-3.5">tune</mat-icon>
                                        <span>{{ t('smartScan.useMyFields') }}</span>
                                    </button>
                                }
                            </div>

                            <button
                                type="button"
                                (click)="testScanWithTemplate(dt, $event)"
                                class="inline-flex items-center gap-1 rounded-lg bg-stone-900 dark:bg-primary-600 px-2.5 py-1.5 text-xs font-semibold text-white dark:text-white hover:bg-stone-700 dark:hover:bg-primary-500 transition-colors"
                            >
                                <mat-icon class="icon-size-3.5">document_scanner</mat-icon>
                                <span>{{ t('smartScan.templatesCatalog.testScanBtn') }}</span>
                            </button>
                        </footer>
                    </article>
                }
            </div>
        } @else {
            <!-- ========================================== -->
            <!-- STICKY-HEADER RESPONSIVE TABLE VIEW        -->
            <!-- ========================================== -->
            <div
                tabindex="0"
                role="region"
                [attr.aria-label]="
                    isBusinessMode
                        ? t('smartScan.templatesCatalog.kybTitle')
                        : t('smartScan.templatesCatalog.kycTitle')
                "
                class="templates-table-wrapper rounded-2xl border border-stone-200/90 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xs"
            >
                <table class="templates-table w-full text-left text-sm">
                    <thead>
                        <tr class="border-b border-stone-200 dark:border-gray-800 bg-stone-50 dark:bg-gray-900 text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                            <th scope="col" class="py-3.5 px-4">{{ t('smartScan.documentType') }}</th>
                            <th scope="col" class="py-3.5 px-4">{{ t('smartScan.country') }}</th>
                            <th scope="col" class="py-3.5 px-4">{{ t('smartScan.category') }}</th>
                            <th scope="col" class="py-3.5 px-4">{{ t('smartScan.extractableFields') }}</th>
                            <th scope="col" class="py-3.5 px-4">{{ t('smartScan.templatesCatalog.sourceLabel') }}</th>
                            <th scope="col" class="py-3.5 px-4 text-right">{{ t('smartScan.templatesCatalog.actionsCol') }}</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-stone-100 dark:divide-gray-800">
                        @for (dt of filteredTemplates(); track dt._id) {
                            <tr
                                class="hover:bg-stone-50/80 dark:hover:bg-gray-800/50 transition-colors cursor-pointer"
                                (click)="inspectTemplate(dt, $event)"
                            >
                                <th scope="row" class="py-3.5 px-4 font-medium text-stone-900 dark:text-white">
                                    <div class="flex flex-col">
                                        <span class="font-semibold">{{ dt.name }}</span>
                                        <code class="text-xs font-mono text-stone-500 mt-0.5">{{ dt.code }}</code>
                                    </div>
                                </th>
                                <td class="py-3.5 px-4 whitespace-nowrap">
                                    <div class="inline-flex items-center gap-2">
                                        <span class="text-base leading-none">{{ getFlag(dt.country) }}</span>
                                        <span class="font-medium text-stone-700 dark:text-stone-200">
                                            {{ getCountryLabel(dt.country) }}
                                        </span>
                                    </div>
                                </td>
                                <td class="py-3.5 px-4 whitespace-nowrap">
                                    <span class="inline-flex items-center gap-1.5 rounded-lg bg-stone-100 dark:bg-gray-800 px-2.5 py-1 text-xs font-medium text-stone-700 dark:text-stone-300">
                                        <mat-icon class="icon-size-3.5">{{ getCategoryIcon(dt.category) }}</mat-icon>
                                        <span>{{ t('smartScan.categories.' + dt.category) }}</span>
                                    </span>
                                </td>
                                <td class="py-3.5 px-4">
                                    <div class="flex flex-wrap items-center gap-1">
                                        <span class="inline-flex items-center rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 px-2 py-0.5 text-xs font-semibold mr-1">
                                            {{ t('smartBusiness.setup.docs.ocrFieldsCount', { count: dt.fields?.length || 0 }) }}
                                        </span>
                                        @for (field of previewFields(dt); track field.mapKey) {
                                            <code class="rounded bg-stone-100 dark:bg-gray-800 px-1.5 py-0.5 text-[10px] font-mono text-stone-600 dark:text-stone-300">
                                                {{ field.mapKey || field.name }}
                                            </code>
                                        }
                                        @if (remainingFieldCount(dt) > 0) {
                                            <span class="text-xs text-stone-400">+{{ remainingFieldCount(dt) }}</span>
                                        }
                                    </div>
                                </td>
                                <td class="py-3.5 px-4 whitespace-nowrap">
                                    <span
                                        class="inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                                        [ngClass]="
                                            dt.client
                                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                                                : 'bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-300'
                                        "
                                    >
                                        {{ dt.client ? t('smartScan.yourFields') : t('smartScan.verifikFields') }}
                                    </span>
                                </td>
                                <td class="py-3.5 px-4 whitespace-nowrap text-right">
                                    <div class="inline-flex items-center justify-end gap-1.5">
                                        <button
                                            type="button"
                                            (click)="inspectTemplate(dt, $event)"
                                            class="rounded-lg border border-stone-200 dark:border-gray-700 px-2.5 py-1 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-gray-800"
                                        >
                                            {{ t('smartScan.templatesCatalog.inspectSchema') }}
                                        </button>
                                        @if (dt.client) {
                                            <button
                                                type="button"
                                                (click)="editTemplate(dt, $event)"
                                                class="rounded-lg border border-stone-200 dark:border-gray-700 px-2.5 py-1 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-gray-800"
                                            >
                                                {{ t('smartScan.templatesCatalog.editBtn') }}
                                            </button>
                                        } @else {
                                            <button
                                                type="button"
                                                (click)="forkTemplate(dt, $event)"
                                                class="rounded-lg border border-stone-200 dark:border-gray-700 px-2.5 py-1 text-xs font-semibold text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-gray-800"
                                            >
                                                {{ t('smartScan.useMyFields') }}
                                            </button>
                                        }
                                        <button
                                            type="button"
                                            (click)="testScanWithTemplate(dt, $event)"
                                            class="rounded-lg bg-stone-900 dark:bg-primary-600 px-2.5 py-1 text-xs font-semibold text-white dark:text-white hover:bg-stone-700 dark:hover:bg-primary-500"
                                        >
                                            {{ t('smartScan.templatesCatalog.testScanBtn') }}
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        }
                    </tbody>
                </table>
            </div>
        }
    </div>
</div>

`, styles: ['/* src/app/modules/smart-enroll/smart-scan/document-templates/document-templates-list.component.scss */\n.doc-templates-root {\n}\n.doc-templates-root .filter-pill-row {\n  display: flex;\n  flex-wrap: wrap;\n  flex-wrap: balance;\n  gap: 0.5rem;\n}\n.doc-templates-root .catalog-filter-pill {\n  display: inline-flex;\n  align-items: safe center;\n  gap: 0.45rem;\n  padding: 0.4rem 0.75rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(231, 229, 228);\n  background: rgb(250, 250, 249);\n  color: rgb(87, 83, 78);\n  font-size: 0.75rem;\n  font-weight: 600;\n  line-height: 1.2;\n  cursor: pointer;\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    color 150ms ease;\n}\n.doc-templates-root .catalog-filter-pill:hover:not(:disabled) {\n  border-color: rgb(168, 162, 158);\n  color: rgb(28, 25, 23);\n}\n.doc-templates-root .catalog-filter-pill:focus-visible {\n  outline: 2px solid rgba(59, 130, 246, 0.65);\n  outline-offset: 2px;\n}\n.doc-templates-root .catalog-filter-pill:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.doc-templates-root .catalog-filter-pill--active {\n  border-color: rgb(28, 25, 23);\n  background: rgb(28, 25, 23);\n  color: rgb(255, 255, 255);\n}\n.doc-templates-root .catalog-filter-pill--active:hover:not(:disabled) {\n  border-color: rgb(28, 25, 23);\n  color: rgb(255, 255, 255);\n}\n.doc-templates-root .catalog-filter-pill--active .catalog-filter-pill__count {\n  background: rgba(255, 255, 255, 0.18);\n  color: rgb(255, 255, 255);\n}\n.doc-templates-root .catalog-filter-pill__count {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-inline-size: 1.25rem;\n  padding: 0.05rem 0.35rem;\n  border-radius: 9999px;\n  background: rgba(231, 229, 228, 0.8);\n  color: rgb(87, 83, 78);\n  font-size: 0.68rem;\n  font-weight: 700;\n}\n.doc-templates-root .source-filter-tab {\n  position: relative;\n  color: rgb(120, 113, 108);\n}\n.doc-templates-root .source-filter-tab:hover:not(:disabled) {\n  color: rgb(28, 25, 23);\n}\n.doc-templates-root .source-filter-tab:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.doc-templates-root .source-filter-tab--active {\n  background: rgb(255, 255, 255);\n  color: rgb(28, 25, 23);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);\n}\n.doc-templates-root .source-filter-tab--active::after {\n  content: "";\n  position: absolute;\n  inset: auto 0.5rem 0;\n  border-block-end: 2px solid rgb(28, 25, 23);\n}\n.doc-templates-root .templates-card-grid {\n  display: grid;\n  inline-size: 100%;\n  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));\n  gap: 1.25rem;\n}\n.doc-templates-root .template-card {\n  grid-row: span 3;\n  display: grid;\n  grid-template-rows: auto 1fr auto;\n  grid-template-rows: subgrid;\n  min-inline-size: 0;\n  overflow: clip;\n}\n.doc-templates-root .template-card__media {\n  aspect-ratio: 16/9;\n  inline-size: 100%;\n  overflow: clip;\n}\n.doc-templates-root .templates-table-wrapper {\n  overflow: auto;\n  max-inline-size: 100%;\n  max-block-size: min(720px, 80dvh);\n  scrollbar-gutter: stable;\n  overscroll-behavior: contain;\n  container-type: inline-size;\n}\n.doc-templates-root .templates-table {\n  border-collapse: separate;\n  border-spacing: 0;\n}\n.doc-templates-root .templates-table thead {\n  position: sticky;\n  inset-block-start: 0;\n  z-index: 2;\n}\n.doc-templates-root .templates-table tbody th[scope=row] {\n  position: sticky;\n  inset-inline-start: 0;\n  z-index: 1;\n  background: inherit;\n}\n@media (forced-colors: active) {\n  .doc-templates-root .catalog-filter-pill--active {\n    border-color: Highlight;\n    outline: 1px solid Highlight;\n  }\n  .doc-templates-root .source-filter-tab--active::after {\n    border-block-end-color: Highlight;\n  }\n}\n.dark .doc-templates-root .catalog-filter-pill {\n  border-color: rgb(55, 65, 81);\n  background: rgba(17, 24, 39, 0.85);\n  color: rgb(209, 213, 219);\n}\n.dark .doc-templates-root .catalog-filter-pill:hover:not(:disabled) {\n  border-color: rgb(100, 116, 139);\n  background: rgb(30, 41, 59);\n  color: rgb(248, 250, 252);\n}\n.dark .doc-templates-root .catalog-filter-pill--active {\n  border-color: rgba(96, 165, 250, 0.7);\n  background: rgba(37, 99, 235, 0.22);\n  color: rgb(239, 246, 255);\n}\n.dark .doc-templates-root .catalog-filter-pill--active:hover:not(:disabled) {\n  border-color: rgba(147, 197, 253, 0.8);\n  background: rgba(37, 99, 235, 0.3);\n  color: rgb(255, 255, 255);\n}\n.dark .doc-templates-root .catalog-filter-pill--active .catalog-filter-pill__count {\n  background: rgba(59, 130, 246, 0.32);\n  color: rgb(219, 234, 254);\n}\n.dark .doc-templates-root .catalog-filter-pill__count {\n  background: rgb(31, 41, 55);\n  color: rgb(156, 163, 175);\n}\n.dark .doc-templates-root .source-filter-tab {\n  color: rgb(156, 163, 175);\n}\n.dark .doc-templates-root .source-filter-tab:hover:not(:disabled) {\n  color: rgb(243, 244, 246);\n}\n.dark .doc-templates-root .source-filter-tab--active {\n  background: rgb(31, 41, 55);\n  color: rgb(249, 250, 251);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.dark .doc-templates-root .source-filter-tab--active::after {\n  border-block-end-color: rgb(96, 165, 250);\n}\n/*# sourceMappingURL=document-templates-list.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DocumentTemplatesListComponent, { className: "DocumentTemplatesListComponent", filePath: "src/app/modules/smart-enroll/smart-scan/document-templates/document-templates-list.component.ts", lineNumber: 102 });
})();
export {
  DocumentTemplatesListComponent
};
//# sourceMappingURL=chunk-23LQ2GRM.js.map
