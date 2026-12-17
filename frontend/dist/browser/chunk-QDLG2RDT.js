import {
  SMART_LINK_STYLE_DEFAULTS
} from "./chunk-OBBI2TV7.js";
import {
  VERIFY_FONT_HREF,
  VERIFY_STYLES,
  VERIFY_STYLE_COLOR_DEFAULTS,
  parseVerifyStyle
} from "./chunk-UQNS6UTV.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-UNY3GGBI.js";
import {
  TranslocoDirective,
  TranslocoModule,
  takeUntilDestroyed
} from "./chunk-6OLU52GS.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  MatButtonModule
} from "./chunk-DECLK5W6.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  DestroyRef,
  Input,
  NgClass,
  NgStyle,
  NgTemplateOutlet,
  ViewChild,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-H6CGBOPK.js";
import {
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-links/preview/smart-link-live-preview.component.ts
var _c0 = ["fullscreenDialog"];
function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_Conditional_35_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_Conditional_35_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 31);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275property("src", ctx_r2.effectiveBranding.image, \u0275\u0275sanitizeUrl);
  }
}
function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_Conditional_35_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "div", 34)(2, "mat-icon", 35);
    \u0275\u0275text(3, "qr_code_2");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 36);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 37);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("color", ctx_r2.bannerBodyColor);
    \u0275\u0275advance();
    \u0275\u0275styleProp("border-color", ctx_r2.isBannerDarkSurface ? "#1e3a5f" : "#cbd5e1")("background-color", ctx_r2.isBannerDarkSurface ? "#0f172a" : "rgba(255,255,255,0.85)");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r2.bannerTitleColor);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r2.bannerTitleColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.projectName, " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r2.bannerBodyColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.preview.bannerHint"), " ");
  }
}
function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "div", 29);
    \u0275\u0275template(2, SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_Conditional_35_ng_container_2_Template, 1, 0, "ng-container", 5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 30);
    \u0275\u0275template(4, SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_Conditional_35_Conditional_4_Template, 1, 1, "img", 31)(5, SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_Conditional_35_Conditional_5_Template, 8, 14, "div", 32);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const cardTpl_r5 = \u0275\u0275reference(38);
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", cardTpl_r5);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", ctx_r2.bannerPanelBg);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.hasBannerImage ? 4 : 5);
  }
}
function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_Conditional_36_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275template(1, SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_Conditional_36_ng_container_1_Template, 1, 0, "ng-container", 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const cardTpl_r5 = \u0275\u0275reference(38);
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classMap("flex min-h-[24rem] flex-1 flex-col items-center justify-center px-4 py-8 " + ctx_r2.contentDeviceClasses());
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", cardTpl_r5);
  }
}
function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275element(1, "img", 44);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("rounded-xl", ctx_r2.isDarkSurface)("bg-white", ctx_r2.isDarkSurface)("p-2", ctx_r2.isDarkSurface);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r2.effectiveBranding.logo, \u0275\u0275sanitizeUrl)("alt", ctx_r2.projectName);
  }
}
function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45)(1, "mat-icon", 46);
    \u0275\u0275text(2, "link");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275styleProp("background-color", ctx_r2.isDarkSurface ? "#0b1b33" : "#f5f5f4")("border", ctx_r2.isDarkSurface ? "1px solid #1e3a5f" : "1px solid #e7e5e4")("color", ctx_r2.accessibleTitleColor);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r2.accessibleTitleColor);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.projectName);
  }
}
function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_4_Conditional_5_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 57);
    \u0275\u0275listener("click", function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_4_Conditional_5_For_2_Template_button_click_0_listener() {
      const idType_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r2.setPreviewIdentifier(idType_r8));
    });
    \u0275\u0275elementStart(1, "mat-icon", 58);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const idType_r8 = ctx.$implicit;
    const t_r4 = \u0275\u0275nextContext(5).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("background-color", ctx_r2.activeIdentifier === idType_r8 ? ctx_r2.cardBg : "transparent")("color", ctx_r2.activeIdentifier === idType_r8 ? ctx_r2.accessibleTitleColor : ctx_r2.accessibleBodyColor)("box-shadow", ctx_r2.activeIdentifier === idType_r8 ? "0 1px 3px rgba(0,0,0,0.08)" : "none");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", idType_r8 === "phone" ? "smartphone" : "mail_outline", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartLinks.identifiers." + idType_r8 + ".label"));
  }
}
function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_4_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 55);
    \u0275\u0275repeaterCreate(1, SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_4_Conditional_5_For_2_Template, 5, 8, "button", 56, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275styleProp("background-color", ctx_r2.isDarkSurface ? "#0b1b33" : "#f1f5f9");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.allowedIdentifiers);
  }
}
function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "h3", 47);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 48);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(5, SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_4_Conditional_5_Template, 3, 2, "div", 49);
    \u0275\u0275elementStart(6, "div", 50)(7, "div")(8, "div", 51);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 52)(11, "mat-icon", 46);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "p", 53);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 54);
    \u0275\u0275listener("click", function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_4_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.setPreviewScreen("verify"));
    });
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("text-align", ctx_r2.activeStyleDef ? ctx_r2.styleVars["--style-headline-align"] || "left" : "left");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r2.accessibleTitleColor)("font-family", ctx_r2.activeStyleDef ? ctx_r2.styleVars["--style-display"] : null)("font-weight", ctx_r2.activeStyleDef ? ctx_r2.styleVars["--style-display-weight"] : null)("letter-spacing", ctx_r2.activeStyleDef ? ctx_r2.styleVars["--style-display-tracking"] : null)("text-transform", ctx_r2.activeStyleDef ? ctx_r2.styleVars["--style-display-transform"] : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.preview.identifyTitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r2.accessibleBodyColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.preview.identifySubtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.allowedIdentifiers.length > 1 ? 5 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("color", ctx_r2.accessibleBodyColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.activeIdentifier === "phone" ? t_r4("smartLinks.identifiers.phone.label") : t_r4("smartLinks.identifiers.email.label"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", ctx_r2.inputBgColor)("border", ctx_r2.inputBorderStyle)("border-radius", ctx_r2.activeStyleDef ? ctx_r2.styleVars["--style-radius-input"] : "10px")("color", ctx_r2.accessibleTitleColor);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r2.accessibleBodyColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.activeIdentifier === "phone" ? "smartphone" : "mail_outline", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.activeIdentifier === "phone" ? "+1 555 234 5678" : "john.doe@company.com");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r2.accessibleBodyColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.preview.prefillSkipNote"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", ctx_r2.accessiblePrimaryBg)("color", ctx_r2.accessiblePrimaryText)("border", ctx_r2.activeStyleDef ? ctx_r2.styleVars["--style-cta-border"] : "0")("border-radius", ctx_r2.activeStyleDef ? ctx_r2.styleVars["--style-radius-button"] : "9999px")("font-weight", ctx_r2.activeStyleDef ? ctx_r2.styleVars["--style-cta-weight"] : "600");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.preview.continueBtn"), " ");
  }
}
function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_5_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 67)(1, "div", 68)(2, "mat-icon", 46);
    \u0275\u0275text(3, "credit_card");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 68)(7, "mat-icon", 46);
    \u0275\u0275text(8, "face_retouching_natural");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", ctx_r2.inputBgColor)("border", ctx_r2.inputBorderStyle)("color", ctx_r2.accessibleTitleColor);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r2.accessibleAccentTextColor);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartLinks.preview.stepScanDoc"));
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", ctx_r2.inputBgColor)("border", ctx_r2.inputBorderStyle)("color", ctx_r2.accessibleTitleColor);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r2.accessibleAccentTextColor);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartLinks.preview.stepFaceLiveness"));
  }
}
function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 41)(1, "div", 59)(2, "span", 60);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 15)(5, "button", 61);
    \u0275\u0275listener("click", function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_5_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.setPreviewRequireDocument(false));
    });
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 61);
    \u0275\u0275listener("click", function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_5_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.setPreviewRequireDocument(true));
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 62)(10, "div", 63)(11, "mat-icon", 64);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "h3", 65);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 66);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(17, SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_5_Conditional_17_Template, 11, 18, "div", 67);
    \u0275\u0275elementStart(18, "button", 54);
    \u0275\u0275listener("click", function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_5_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.setPreviewScreen("verified"));
    });
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("border-color", ctx_r2.isDarkSurface ? "#1e3a5f" : "#e2e8f0")("background-color", ctx_r2.isDarkSurface ? "#0b1b33" : "#f8fafc");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r2.accessibleBodyColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.preview.perLinkToggleLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background-color", !ctx_r2.previewRequireDocument ? ctx_r2.accessiblePrimaryBg : "transparent")("color", !ctx_r2.previewRequireDocument ? ctx_r2.accessiblePrimaryText : ctx_r2.accessibleBodyColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.preview.faceOnlyChip"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", ctx_r2.previewRequireDocument ? ctx_r2.accessiblePrimaryBg : "transparent")("color", ctx_r2.previewRequireDocument ? ctx_r2.accessiblePrimaryText : ctx_r2.accessibleBodyColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.preview.docAndFaceChip"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("border-color", ctx_r2.accessibleAccentTextColor)("background-color", ctx_r2.isDarkSurface ? "#0b1b33" : "#f8fafc");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r2.accessibleTitleColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.previewRequireDocument ? "badge" : "face_retouching_natural", " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r2.accessibleTitleColor)("font-family", ctx_r2.activeStyleDef ? ctx_r2.styleVars["--style-display"] : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.previewRequireDocument ? t_r4("smartLinks.preview.verifyDocTitle") : t_r4("smartLinks.preview.verifyFaceTitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r2.accessibleBodyColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.previewRequireDocument ? t_r4("smartLinks.preview.verifyDocSubtitle") : t_r4("smartLinks.preview.verifyFaceSubtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.previewRequireDocument ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", ctx_r2.accessiblePrimaryBg)("color", ctx_r2.accessiblePrimaryText)("border", ctx_r2.activeStyleDef ? ctx_r2.styleVars["--style-cta-border"] : "0")("border-radius", ctx_r2.activeStyleDef ? ctx_r2.styleVars["--style-radius-button"] : "9999px")("font-weight", ctx_r2.activeStyleDef ? ctx_r2.styleVars["--style-cta-weight"] : "600");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.preview.verifyBtn"), " ");
  }
}
function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_6_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "+ PDF");
    \u0275\u0275elementEnd();
  }
}
function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 42)(1, "div", 69)(2, "mat-icon");
    \u0275\u0275text(3, "verified");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "h3", 70);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 71);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 72)(9, "span", 73)(10, "mat-icon", 58);
    \u0275\u0275text(11, "key");
    \u0275\u0275elementEnd();
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 74);
    \u0275\u0275text(14);
    \u0275\u0275template(15, SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_6_Conditional_15_Template, 2, 0, "span");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "button", 75);
    \u0275\u0275listener("click", function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_6_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.setPreviewScreen("identify"));
    });
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", ctx_r2.accessiblePrimaryBg)("color", ctx_r2.accessiblePrimaryText);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r2.accessiblePrimaryText);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r2.accessibleTitleColor)("font-family", ctx_r2.activeStyleDef ? ctx_r2.styleVars["--style-display"] : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.preview.verifiedTitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r2.accessibleBodyColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.receiptMessage || t_r4("smartLinks.preview.receiptSubtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("border-color", ctx_r2.accessibleAccentTextColor)("color", ctx_r2.accessibleAccentTextColor);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.preview.jwtIssuedBadge"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("border-color", ctx_r2.isDarkSurface ? "#1e3a5f" : "#e2e8f0")("color", ctx_r2.accessibleBodyColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.completionModes." + ctx_r2.completionMode), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.completionMode === "receipt" && ctx_r2.allowPdfDownload ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", ctx_r2.accessiblePrimaryBg)("color", ctx_r2.accessiblePrimaryText)("border-radius", ctx_r2.activeStyleDef ? ctx_r2.styleVars["--style-radius-button"] : "9999px");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.preview.resetBtn"), " ");
  }
}
function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38)(1, "div", 9);
    \u0275\u0275template(2, SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_2_Template, 2, 8, "div", 39)(3, SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_3_Template, 5, 9, "div", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_4_Template, 19, 46)(5, SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_5_Template, 20, 44, "div", 41)(6, SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Conditional_6_Template, 18, 32, "div", 42);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("background", ctx_r2.cardBg)("border", ctx_r2.activeStyleDef ? ctx_r2.styleVars["--style-card-border"] : ctx_r2.isDarkSurface ? "1px solid #1e3a5f" : "1px solid #e7e5e4")("box-shadow", ctx_r2.activeStyleDef ? ctx_r2.styleVars["--style-card-shadow"] : "0 8px 24px rgba(15, 23, 42, 0.06)")("border-radius", ctx_r2.activeStyleDef ? ctx_r2.styleVars["--style-radius-card"] : "20px");
    \u0275\u0275advance();
    \u0275\u0275classProp("justify-center", !ctx_r2.activeStyleDef || ctx_r2.styleVars["--style-headline-align"] !== "left")("justify-start", ctx_r2.activeStyleDef && ctx_r2.styleVars["--style-headline-align"] === "left");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.effectiveBranding.logo ? 2 : 3);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.previewScreen === "identify" ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.previewScreen === "verify" ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.previewScreen === "verified" ? 6 : -1);
  }
}
function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 9)(2, "div", 10)(3, "mat-icon", 11);
    \u0275\u0275text(4, "visibility");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 12)(6, "p", 13);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 14);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 15)(11, "button", 16);
    \u0275\u0275listener("click", function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setDeviceType("desktop"));
    });
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 16);
    \u0275\u0275listener("click", function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setDeviceType("tablet"));
    });
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 16);
    \u0275\u0275listener("click", function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setDeviceType("mobile"));
    });
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 17);
    \u0275\u0275listener("click", function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleFullscreen());
    });
    \u0275\u0275elementStart(18, "mat-icon", 18);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(20, "div", 19)(21, "div", 20);
    \u0275\u0275element(22, "span", 21);
    \u0275\u0275elementStart(23, "code", 22);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span", 23);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 24)(28, "button", 25);
    \u0275\u0275listener("click", function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_Template_button_click_28_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setPreviewScreen("identify"));
    });
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "button", 25);
    \u0275\u0275listener("click", function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setPreviewScreen("verify"));
    });
    \u0275\u0275text(31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "button", 25);
    \u0275\u0275listener("click", function SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setPreviewScreen("verified"));
    });
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(34, "div", 26);
    \u0275\u0275template(35, SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_Conditional_35_Template, 6, 4, "div", 27)(36, SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_Conditional_36_Template, 2, 3, "div", 28)(37, SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_ng_template_37_Template, 7, 16, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.preview.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.preview.subtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.deviceType === "desktop" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.preview.desktop"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.deviceType === "tablet" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.preview.tablet"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.deviceType === "mobile" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.preview.mobile"), " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r4("smartLinks.preview.fullscreen"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.isFullscreen ? "close" : "open_in_full", " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.publicUrlPreview);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.verifyStyleLabel, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.previewScreen === "identify" ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-700 dark:text-white" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.preview.screenIdentify"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.previewScreen === "verify" ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-700 dark:text-white" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.preview.screenVerify"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.previewScreen === "verified" ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-700 dark:text-white" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.preview.screenVerified"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color-scheme", ctx_r2.isDarkSurface ? "dark" : "light")("background-color", ctx_r2.canvasBg)("color", ctx_r2.accessibleBodyColor)("font-family", ctx_r2.activeStyleDef ? ctx_r2.styleVars["--style-body-font"] : null);
    \u0275\u0275property("ngStyle", ctx_r2.styleVars);
    \u0275\u0275attribute("data-style", ctx_r2.verifyStyleId || null);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.deviceType === "desktop" ? 35 : 36);
  }
}
function SmartLinkLivePreviewComponent_ng_container_0_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function SmartLinkLivePreviewComponent_ng_container_0_Conditional_7_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function SmartLinkLivePreviewComponent_ng_container_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275template(1, SmartLinkLivePreviewComponent_ng_container_0_Conditional_7_ng_container_1_Template, 1, 0, "ng-container", 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const previewShell_r11 = \u0275\u0275reference(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", previewShell_r11);
  }
}
function SmartLinkLivePreviewComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, SmartLinkLivePreviewComponent_ng_container_0_ng_template_1_Template, 39, 29, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(3, "div", 4);
    \u0275\u0275template(4, SmartLinkLivePreviewComponent_ng_container_0_ng_container_4_Template, 1, 0, "ng-container", 5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "dialog", 6, 1);
    \u0275\u0275listener("close", function SmartLinkLivePreviewComponent_ng_container_0_Template_dialog_close_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onDialogClosed());
    })("click", function SmartLinkLivePreviewComponent_ng_container_0_Template_dialog_click_5_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onDialogBackdropClick($event));
    });
    \u0275\u0275template(7, SmartLinkLivePreviewComponent_ng_container_0_Conditional_7_Template, 2, 1, "div", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const previewShell_r11 = \u0275\u0275reference(2);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("ngTemplateOutlet", previewShell_r11);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.isFullscreen ? 7 : -1);
  }
}
var SmartLinkLivePreviewComponent = class _SmartLinkLivePreviewComponent {
  constructor() {
    this.project = null;
    this.branding = null;
    this.defaultDevice = "tablet";
    this._cdr = inject(ChangeDetectorRef);
    this._destroyRef = inject(DestroyRef);
    this.deviceType = "tablet";
    this.previewScreen = "identify";
    this.previewIdentifier = "email";
    this.previewRequireDocument = false;
    this.isFullscreen = false;
  }
  ngOnInit() {
    this.deviceType = this.defaultDevice || "tablet";
    this._loadStyleFonts();
    this._bindForm();
  }
  ngOnChanges(changes) {
    if (changes["defaultDevice"] && changes["defaultDevice"].firstChange) {
      this.deviceType = this.defaultDevice || "tablet";
    }
    if (changes["form"]) {
      this._bindForm();
    }
    this._cdr.markForCheck();
  }
  _bindForm() {
    this._formSub?.unsubscribe();
    this._formSub = void 0;
    if (!this.form)
      return;
    this._formSub = this.form.valueChanges.pipe(takeUntilDestroyed(this._destroyRef)).subscribe(() => this._cdr.markForCheck());
  }
  get flowValue() {
    if (this.form) {
      return this.form.get("projectFlow")?.value || {};
    }
    const rawFlows = this.project?.projectFlows;
    const flow = Array.isArray(rawFlows) ? rawFlows.find((f) => f && typeof f === "object" && f.type === "smartlink") : rawFlows && typeof rawFlows === "object" && rawFlows.type === "smartlink" ? rawFlows : void 0;
    return flow || {};
  }
  get projectName() {
    const fromForm = `${this.form?.get("name")?.value ?? ""}`.trim();
    if (fromForm)
      return fromForm;
    return `${this.project?.name ?? ""}`.trim() || "SmartLink";
  }
  get slug() {
    return `${this.flowValue?.["slug"] ?? ""}`.trim();
  }
  get publicUrlPreview() {
    const base = (environment.kycBaseUrl || "https://access.verifik.co").replace(/\/+$/, "");
    const handle = this.slug || `${this.project?._id ?? ""}`.trim() || "your-slug";
    return `${base}/l/${handle}`;
  }
  get allowedIdentifiers() {
    const list = this.flowValue?.["routing"]?.["allowedIdentifiers"];
    if (Array.isArray(list) && list.length > 0) {
      return list;
    }
    return ["email", "phone"];
  }
  get activeIdentifier() {
    const list = this.allowedIdentifiers;
    return list.includes(this.previewIdentifier) ? this.previewIdentifier : list[0];
  }
  get completionMode() {
    const mode = this.flowValue?.["completion"]?.["mode"];
    if (mode === "redirect" || mode === "postMessage" || mode === "receipt")
      return mode;
    return "receipt";
  }
  get receiptMessage() {
    return `${this.flowValue?.["completion"]?.["receiptMessage"] ?? ""}`.trim();
  }
  get allowPdfDownload() {
    return Boolean(this.flowValue?.["completion"]?.["allowPdfDownload"] ?? true);
  }
  get verifyStyleId() {
    const raw = this.flowValue?.["onboardingSettings"]?.["verifyStyle"];
    return parseVerifyStyle(raw);
  }
  get verifyStyleLabel() {
    const id = this.verifyStyleId;
    return id ? `Style ${id.toUpperCase()}` : "Custom";
  }
  get activeStyleDef() {
    const id = this.verifyStyleId;
    return id ? VERIFY_STYLES[id] : null;
  }
  get styleVars() {
    return this.activeStyleDef ? __spreadValues({}, this.activeStyleDef.variables) : {};
  }
  get effectiveBranding() {
    const formBranding = this.form?.get("branding")?.value || {};
    const projBranding = this.project?.branding || {};
    const styleId = this.verifyStyleId;
    const styleDefaults = styleId ? VERIFY_STYLE_COLOR_DEFAULTS[styleId] : {};
    return __spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({
      logo: "",
      image: ""
    }, SMART_LINK_STYLE_DEFAULTS.a), styleDefaults), projBranding), this.branding || {}), formBranding);
  }
  get canvasBg() {
    return this.effectiveBranding.backgroundColor || (this.activeStyleDef ? this.styleVars["--style-page"] : "#f8fafc") || "#f8fafc";
  }
  get cardBg() {
    if (this.activeStyleDef) {
      return this.styleVars["--style-card"] || this.canvasBg;
    }
    return "#ffffff";
  }
  get isDarkSurface() {
    return this.verifyStyleId === "d" || this._relativeLuminance(this.cardBg) < 0.18;
  }
  get accessibleTitleColor() {
    const raw = this.effectiveBranding.titleColor || (this.isDarkSurface ? "#f8fafc" : "#0f172a");
    if (this._contrastRatio(raw, this.cardBg) < 4.5) {
      return this.isDarkSurface ? "#f8fafc" : "#0f172a";
    }
    return raw;
  }
  get accessibleBodyColor() {
    const raw = this.effectiveBranding.textColor || (this.isDarkSurface ? "#cbd5e1" : "#475569");
    if (this._contrastRatio(raw, this.cardBg) < 4.5) {
      return this.isDarkSurface ? "#cbd5e1" : "#475569";
    }
    return raw;
  }
  get accessibleAccentTextColor() {
    if (this.verifyStyleId === "d")
      return "#60a5fa";
    if (this.verifyStyleId === "a")
      return "#163300";
    if (this.verifyStyleId === "e")
      return "#151581";
    if (this.verifyStyleId === "f" || this.verifyStyleId === "b")
      return "#000000";
    const btnColor = this.effectiveBranding.buttonColor || "#4f46e5";
    if (this._contrastRatio(btnColor, this.cardBg) >= 4.5)
      return btnColor;
    const btnText = this.effectiveBranding.buttonTextColor || "#ffffff";
    if (this._contrastRatio(btnText, this.cardBg) >= 4.5)
      return btnText;
    return this.isDarkSurface ? "#60a5fa" : "#4338ca";
  }
  get accessiblePrimaryBg() {
    return this.effectiveBranding.buttonColor || (this.activeStyleDef ? this.styleVars["--style-cta"] : "#4f46e5") || "#4f46e5";
  }
  get accessiblePrimaryText() {
    const bg = this.accessiblePrimaryBg;
    const raw = this.effectiveBranding.buttonTextColor || (this.activeStyleDef ? this.styleVars["--style-cta-text"] : "#ffffff") || "#ffffff";
    if (this._contrastRatio(raw, bg) >= 4.5)
      return raw;
    return this._relativeLuminance(bg) > 0.35 ? "#0f172a" : "#ffffff";
  }
  get inputBgColor() {
    if (this.verifyStyleId === "d")
      return "#0b1b33";
    if (this.activeStyleDef)
      return this.styleVars["--style-input-bg"] || "#ffffff";
    return this.isDarkSurface ? "#0f172a" : "#ffffff";
  }
  get inputBorderStyle() {
    if (this.verifyStyleId === "d")
      return "1.5px solid #2d5284";
    if (this.verifyStyleId === "f")
      return "1.5px solid #000000";
    if (this.verifyStyleId === "e")
      return "1.5px solid #a1a1cd";
    if (this.activeStyleDef) {
      return "1.5px solid " + (this.styleVars["--style-line"] || "#d6d3d1");
    }
    return this.isDarkSurface ? "1.5px solid #334155" : "1.5px solid #cbd5e1";
  }
  get hasBannerImage() {
    return Boolean(`${this.effectiveBranding.image ?? ""}`.trim());
  }
  get bannerPanelBg() {
    if (!this.hasBannerImage && this.verifyStyleId === "d" && (!this.effectiveBranding.imageBackgroundColor || this.effectiveBranding.imageBackgroundColor === "#e8ebe6" || this.effectiveBranding.imageBackgroundColor === "#ffffff")) {
      return "#071426";
    }
    return this.effectiveBranding.imageBackgroundColor || (this.isDarkSurface ? "#0b1b33" : "#e2e8f0");
  }
  get isBannerDarkSurface() {
    return this._relativeLuminance(this.bannerPanelBg) < 0.22;
  }
  get bannerTitleColor() {
    return this.isBannerDarkSurface ? "#f8fafc" : "#0f172a";
  }
  get bannerBodyColor() {
    return this.isBannerDarkSurface ? "#cbd5e1" : "#475569";
  }
  setDeviceType(device) {
    this.deviceType = device;
    this._cdr.markForCheck();
  }
  setPreviewScreen(screen) {
    this.previewScreen = screen;
    this._cdr.markForCheck();
  }
  setPreviewIdentifier(id) {
    this.previewIdentifier = id;
    this._cdr.markForCheck();
  }
  setPreviewRequireDocument(required) {
    this.previewRequireDocument = required;
    this._cdr.markForCheck();
  }
  toggleFullscreen() {
    if (this.isFullscreen) {
      this.closeFullscreen();
    } else {
      this.openFullscreen();
    }
  }
  openFullscreen() {
    const dialogEl = this.fullscreenDialog?.nativeElement;
    this.isFullscreen = true;
    this._cdr.detectChanges();
    if (dialogEl && !dialogEl.open) {
      dialogEl.showModal();
    }
  }
  closeFullscreen() {
    const dialogEl = this.fullscreenDialog?.nativeElement;
    if (dialogEl?.open) {
      dialogEl.close();
    }
    this.isFullscreen = false;
    this._cdr.markForCheck();
  }
  onDialogClosed() {
    this.isFullscreen = false;
    this._cdr.markForCheck();
  }
  onDialogBackdropClick(event) {
    if (event.target === this.fullscreenDialog?.nativeElement) {
      this.closeFullscreen();
    }
  }
  contentDeviceClasses() {
    switch (this.deviceType) {
      case "mobile":
        return "max-w-80 w-full mx-auto";
      case "tablet":
        return "max-w-128 w-full mx-auto";
      case "desktop":
      default:
        return "w-full max-w-2xl mx-auto";
    }
  }
  _parseHexRgb(hex) {
    const clean = String(hex || "").trim().replace(/^#/, "");
    if (/^[0-9a-fA-F]{3}$/.test(clean)) {
      return [
        parseInt(clean[0] + clean[0], 16),
        parseInt(clean[1] + clean[1], 16),
        parseInt(clean[2] + clean[2], 16)
      ];
    }
    if (/^[0-9a-fA-F]{6}$/.test(clean)) {
      return [
        parseInt(clean.slice(0, 2), 16),
        parseInt(clean.slice(2, 4), 16),
        parseInt(clean.slice(4, 6), 16)
      ];
    }
    return null;
  }
  _relativeLuminance(hex) {
    const rgb = this._parseHexRgb(hex);
    if (!rgb)
      return 1;
    const [r, g, b] = rgb.map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  _contrastRatio(hex1, hex2) {
    const l1 = this._relativeLuminance(hex1);
    const l2 = this._relativeLuminance(hex2);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }
  _loadStyleFonts() {
    if (typeof document === "undefined" || document.getElementById("verify-style-fonts"))
      return;
    const preconnect = document.createElement("link");
    preconnect.rel = "preconnect";
    preconnect.href = "https://fonts.googleapis.com";
    document.head.appendChild(preconnect);
    const files = document.createElement("link");
    files.rel = "preconnect";
    files.href = "https://fonts.gstatic.com";
    files.crossOrigin = "anonymous";
    document.head.appendChild(files);
    const sheet = document.createElement("link");
    sheet.id = "verify-style-fonts";
    sheet.rel = "stylesheet";
    sheet.href = VERIFY_FONT_HREF;
    document.head.appendChild(sheet);
  }
  static {
    this.\u0275fac = function SmartLinkLivePreviewComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SmartLinkLivePreviewComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SmartLinkLivePreviewComponent, selectors: [["smart-link-live-preview"]], viewQuery: function SmartLinkLivePreviewComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.fullscreenDialog = _t.first);
      }
    }, inputs: { form: "form", project: "project", branding: "branding", defaultDevice: "defaultDevice" }, features: [\u0275\u0275NgOnChangesFeature], decls: 1, vars: 0, consts: [["previewShell", ""], ["fullscreenDialog", ""], ["cardTpl", ""], [4, "transloco"], [1, "flex", "h-full", "w-full", "flex-col", "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [4, "ngTemplateOutlet"], ["aria-labelledby", "smart-link-preview-title", 1, "sl-preview-dialog", 3, "close", "click"], [1, "flex", "h-full", "w-full", "flex-col", "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-2xl", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "flex", "flex-shrink-0", "flex-wrap", "items-center", "justify-between", "gap-3", "p-4", "md:p-5"], [1, "flex", "items-center", "gap-3"], [1, "flex", "h-10", "w-10", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/80", "bg-zinc-50", "text-zinc-800", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], [1, "!h-5", "!w-5"], [1, "flex", "flex-col"], ["id", "smart-link-preview-title", 1, "m-0", "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "m-0", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "items-center", "gap-1"], ["type", "button", 1, "rounded-xl", "px-3", "py-1.5", "text-xs", "font-semibold", "transition-colors", "whitespace-nowrap", 3, "click", "ngClass"], ["type", "button", 1, "ml-1", "flex", "h-8", "w-8", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/80", "bg-zinc-50", "transition-colors", "hover:bg-zinc-100", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:hover:bg-zinc-700", 3, "click"], [1, "!h-4", "!w-4", "text-zinc-700", "dark:text-zinc-200"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "border-t", "border-zinc-200/80", "bg-zinc-50/80", "px-4", "py-2", "dark:border-zinc-800", "dark:bg-zinc-950/70", "md:px-5"], [1, "flex", "min-w-0", "items-center", "gap-2"], ["aria-hidden", "true", 1, "h-2", "w-2", "shrink-0", "rounded-full", "bg-emerald-500"], [1, "truncate", "text-[11px]", "font-medium", "text-zinc-600", "dark:text-zinc-300"], [1, "shrink-0", "rounded-full", "border", "border-zinc-200/90", "bg-white", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-zinc-600", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-300"], [1, "flex", "items-center", "gap-1", "rounded-xl", "bg-zinc-200/70", "p-0.5", "dark:bg-zinc-800"], ["type", "button", 1, "rounded-lg", "px-2.5", "py-1", "text-[11px]", "font-semibold", "transition-colors", "whitespace-nowrap", 3, "click", "ngClass"], [1, "relative", "flex", "min-h-0", "flex-1", "flex-col", "items-stretch", "overflow-auto", "border-t", "border-zinc-200/80", "transition-colors", "duration-200", "dark:border-zinc-800", 3, "ngStyle"], [1, "flex", "min-h-[26rem]", "flex-1", "flex-col", "overflow-auto", "md:flex-row"], [3, "class"], [1, "flex", "flex-1", "flex-col", "items-center", "justify-center", "px-6", "py-8"], [1, "flex", "min-h-[14rem]", "flex-1", "items-center", "justify-center", "overflow-hidden"], ["alt", "", 1, "h-full", "w-full", "object-cover", 3, "src"], [1, "flex", "flex-col", "items-center", "gap-3", "px-6", "text-center", 3, "color"], [1, "flex", "flex-col", "items-center", "gap-3", "px-6", "text-center"], [1, "flex", "h-14", "w-14", "items-center", "justify-center", "rounded-2xl", "border"], [1, "!h-7", "!w-7"], [1, "text-sm", "font-semibold"], [1, "max-w-[14rem]", "text-xs"], [1, "mx-auto", "w-full", "max-w-md", "space-y-5", "p-6", "transition-all", "duration-200"], [1, "inline-flex", "items-center", "justify-center", "transition-all", "duration-200", 3, "rounded-xl", "bg-white", "p-2"], [1, "inline-flex", "items-center", "gap-2", "rounded-xl", "px-3", "py-1.5", "text-xs", "font-semibold", 3, "background-color", "border", "color"], [1, "space-y-3.5"], [1, "flex", "flex-col", "items-center", "space-y-3", "py-2", "text-center"], [1, "inline-flex", "items-center", "justify-center", "transition-all", "duration-200"], [1, "h-10", "w-auto", "max-w-[140px]", "object-contain", 3, "src", "alt"], [1, "inline-flex", "items-center", "gap-2", "rounded-xl", "px-3", "py-1.5", "text-xs", "font-semibold"], [1, "!h-4", "!w-4", "!text-[16px]"], [1, "m-0", "text-xl", "font-bold", "leading-tight", "sm:text-2xl"], [1, "mt-1.5", "text-xs", "leading-relaxed"], [1, "grid", "grid-cols-2", "gap-1", "rounded-xl", "p-1", 3, "background-color"], [1, "space-y-3"], [1, "mb-1", "text-xs", "font-medium"], [1, "flex", "h-11", "w-full", "items-center", "gap-2", "px-3.5", "text-xs"], [1, "m-0", "text-[11px]", "leading-snug"], ["type", "button", 1, "h-11", "w-full", "text-sm", "font-semibold", "shadow-sm", "transition-all", "duration-150", 3, "click"], [1, "grid", "grid-cols-2", "gap-1", "rounded-xl", "p-1"], ["type", "button", 1, "flex", "items-center", "justify-center", "gap-1.5", "rounded-lg", "py-2", "text-xs", "font-semibold", "transition-all", 3, "background-color", "color", "box-shadow"], ["type", "button", 1, "flex", "items-center", "justify-center", "gap-1.5", "rounded-lg", "py-2", "text-xs", "font-semibold", "transition-all", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "flex", "items-center", "justify-between", "gap-2", "rounded-xl", "border", "px-3", "py-2", "text-[11px]"], [1, "font-semibold"], ["type", "button", 1, "rounded-full", "px-2.5", "py-0.5", "text-[10px]", "font-semibold", "transition-colors", 3, "click"], [1, "text-center"], [1, "mx-auto", "mb-3", "flex", "h-16", "w-16", "items-center", "justify-center", "rounded-full", "border-2", "border-dashed"], [1, "!h-8", "!w-8", "!text-[32px]"], [1, "m-0", "text-lg", "font-bold", "leading-tight"], [1, "mt-1", "text-xs", "leading-relaxed"], [1, "space-y-2", "text-left"], [1, "flex", "items-center", "gap-2.5", "rounded-xl", "px-3", "py-2", "text-xs", "font-medium"], [1, "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-full"], [1, "m-0", "text-xl", "font-bold", "leading-tight"], [1, "m-0", "text-xs", "leading-relaxed"], [1, "flex", "flex-wrap", "justify-center", "gap-1.5"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "px-2.5", "py-0.5", "text-[11px]", "font-semibold"], [1, "rounded-full", "border", "px-2.5", "py-0.5", "text-[11px]", "font-medium"], ["type", "button", 1, "mt-2", "h-11", "w-full", "text-sm", "font-semibold", "transition-all", "duration-150", 3, "click"]], template: function SmartLinkLivePreviewComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, SmartLinkLivePreviewComponent_ng_container_0_Template, 8, 2, "ng-container", 3);
      }
    }, dependencies: [CommonModule, NgClass, NgTemplateOutlet, NgStyle, MatButtonModule, MatIconModule, MatIcon, TranslocoModule, TranslocoDirective], styles: ["\n\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .overflow-auto[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]), .dark   [_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .overflow-auto[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]) {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   [_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback), .dark   [_nghost-%COMP%]   [_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #fb7185;\n  background-color: rgba(136, 19, 55, 0.25);\n}\n.dark[_nghost-%COMP%]   .mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]), .dark   [_nghost-%COMP%]   .mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]) {\n  border-color: #fb7185;\n}\n[_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #e11d48;\n  background-color: rgba(255, 241, 242, 0.75);\n}\n.mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]) {\n  border-color: #e11d48;\n}\n:is(button[mat-flat-button][_ngcontent-%COMP%], button[mat-stroked-button][_ngcontent-%COMP%], button[mat-button][_ngcontent-%COMP%], a[mat-flat-button][_ngcontent-%COMP%], a[mat-stroked-button][_ngcontent-%COMP%], a[mat-button][_ngcontent-%COMP%], .action-btn[_ngcontent-%COMP%], .gateway-tile[_ngcontent-%COMP%], .btn-live[_ngcontent-%COMP%], .btn-primary[_ngcontent-%COMP%], .btn-secondary[_ngcontent-%COMP%], .card-create-cta[_ngcontent-%COMP%], .sl-btn-primary[_ngcontent-%COMP%], .sl-btn-secondary[_ngcontent-%COMP%], .sl-btn-danger[_ngcontent-%COMP%]) {\n  white-space: nowrap;\n}\n@media (pointer: coarse), (max-width: 767px) {\n  :is(button[mat-flat-button][_ngcontent-%COMP%], button[mat-stroked-button][_ngcontent-%COMP%], button[mat-button][_ngcontent-%COMP%], a[mat-flat-button][_ngcontent-%COMP%], a[mat-stroked-button][_ngcontent-%COMP%], a[mat-button][_ngcontent-%COMP%], .action-btn[_ngcontent-%COMP%], .gateway-tile[_ngcontent-%COMP%], .btn-live[_ngcontent-%COMP%], .btn-primary[_ngcontent-%COMP%], .btn-secondary[_ngcontent-%COMP%], .record-stepper-btn[_ngcontent-%COMP%], .sl-btn-primary[_ngcontent-%COMP%], .sl-btn-secondary[_ngcontent-%COMP%], .sl-btn-danger[_ngcontent-%COMP%]) {\n    min-height: 44px;\n  }\n  button[mat-icon-button][_ngcontent-%COMP%] {\n    min-width: 44px;\n    min-height: 44px;\n  }\n}\n[_nghost-%COMP%] {\n  display: block;\n  height: 100%;\n}\n.sl-preview-mode-row[_ngcontent-%COMP%] {\n  display: flex;\n  width: 100%;\n  align-items: center;\n  gap: 0.75rem;\n  padding: 0.75rem 0.85rem;\n  cursor: pointer;\n  transition: transform 140ms ease, box-shadow 140ms ease;\n}\n.sl-preview-mode-row[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08);\n}\n.sl-preview-mode-row[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid currentColor;\n  outline-offset: 2px;\n}\n.sl-preview-dialog[_ngcontent-%COMP%] {\n  width: min(92vw, 76rem);\n  max-width: 92vw;\n  height: min(90dvh, 52rem);\n  max-height: 90dvh;\n  margin: auto;\n  padding: 0;\n  border: 0;\n  border-radius: 1rem;\n  background: transparent;\n  overflow: hidden;\n}\n.sl-preview-dialog[_ngcontent-%COMP%]:modal {\n  overscroll-behavior: contain;\n}\n.sl-preview-dialog[_ngcontent-%COMP%]::backdrop {\n  background: rgba(9, 9, 11, 0.6);\n  backdrop-filter: blur(2px);\n  overflow: hidden;\n  overscroll-behavior: contain;\n}\n/*# sourceMappingURL=smart-link-live-preview.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmartLinkLivePreviewComponent, [{
    type: Component,
    args: [{ selector: "smart-link-live-preview", standalone: true, imports: [CommonModule, MatButtonModule, MatIconModule, TranslocoModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <ng-template #previewShell>
        <!-- Header toolbar -->
        <div class="flex flex-shrink-0 flex-wrap items-center justify-between gap-3 p-4 md:p-5">
            <div class="flex items-center gap-3">
                <div
                    class="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                >
                    <mat-icon class="!h-5 !w-5">visibility</mat-icon>
                </div>
                <div class="flex flex-col">
                    <p id="smart-link-preview-title" class="m-0 text-sm font-semibold text-zinc-900 dark:text-white">
                        {{ t('smartLinks.preview.title') }}
                    </p>
                    <p class="m-0 text-xs text-zinc-500 dark:text-zinc-400">
                        {{ t('smartLinks.preview.subtitle') }}
                    </p>
                </div>
            </div>

            <div class="flex items-center gap-1">
                <button
                    type="button"
                    class="rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap"
                    [ngClass]="deviceType === 'desktop'
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                        : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white'"
                    (click)="setDeviceType('desktop')"
                >
                    {{ t('smartLinks.preview.desktop') }}
                </button>
                <button
                    type="button"
                    class="rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap"
                    [ngClass]="deviceType === 'tablet'
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                        : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white'"
                    (click)="setDeviceType('tablet')"
                >
                    {{ t('smartLinks.preview.tablet') }}
                </button>
                <button
                    type="button"
                    class="rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap"
                    [ngClass]="deviceType === 'mobile'
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                        : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white'"
                    (click)="setDeviceType('mobile')"
                >
                    {{ t('smartLinks.preview.mobile') }}
                </button>
                <button
                    type="button"
                    class="ml-1 flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700"
                    (click)="toggleFullscreen()"
                    [attr.aria-label]="t('smartLinks.preview.fullscreen')"
                >
                    <mat-icon class="!h-4 !w-4 text-zinc-700 dark:text-zinc-200">
                        {{ isFullscreen ? 'close' : 'open_in_full' }}
                    </mat-icon>
                </button>
            </div>
        </div>

        <!-- Secondary bar: live handle URL + 3-step journey tabs (Identify / Verify / Verified) -->
        <div
            class="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200/80 bg-zinc-50/80 px-4 py-2 dark:border-zinc-800 dark:bg-zinc-950/70 md:px-5"
        >
            <div class="flex min-w-0 items-center gap-2">
                <span class="h-2 w-2 shrink-0 rounded-full bg-emerald-500" aria-hidden="true"></span>
                <code class="truncate text-[11px] font-medium text-zinc-600 dark:text-zinc-300">{{ publicUrlPreview }}</code>
                <span
                    class="shrink-0 rounded-full border border-zinc-200/90 bg-white px-2 py-0.5 text-[10px] font-semibold text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                >
                    {{ verifyStyleLabel }}
                </span>
            </div>

            <div class="flex items-center gap-1 rounded-xl bg-zinc-200/70 p-0.5 dark:bg-zinc-800">
                <button
                    type="button"
                    class="rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap"
                    [ngClass]="previewScreen === 'identify'
                        ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-700 dark:text-white'
                        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white'"
                    (click)="setPreviewScreen('identify')"
                >
                    {{ t('smartLinks.preview.screenIdentify') }}
                </button>
                <button
                    type="button"
                    class="rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap"
                    [ngClass]="previewScreen === 'verify'
                        ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-700 dark:text-white'
                        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white'"
                    (click)="setPreviewScreen('verify')"
                >
                    {{ t('smartLinks.preview.screenVerify') }}
                </button>
                <button
                    type="button"
                    class="rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap"
                    [ngClass]="previewScreen === 'verified'
                        ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-700 dark:text-white'
                        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white'"
                    (click)="setPreviewScreen('verified')"
                >
                    {{ t('smartLinks.preview.screenVerified') }}
                </button>
            </div>
        </div>

        <!-- Live themed preview canvas -->
        <div
            class="relative flex min-h-0 flex-1 flex-col items-stretch overflow-auto border-t border-zinc-200/80 transition-colors duration-200 dark:border-zinc-800"
            [ngStyle]="styleVars"
            [attr.data-style]="verifyStyleId || null"
            [style.color-scheme]="isDarkSurface ? 'dark' : 'light'"
            [style.background-color]="canvasBg"
            [style.color]="accessibleBodyColor"
            [style.font-family]="activeStyleDef ? styleVars['--style-body-font'] : null"
        >
            @if (deviceType === 'desktop') {
                <!-- Desktop: two-column layout (SmartLink card left, Banner right) -->
                <div class="flex min-h-[26rem] flex-1 flex-col overflow-auto md:flex-row">
                    <div class="flex flex-1 flex-col items-center justify-center px-6 py-8">
                        <ng-container *ngTemplateOutlet="cardTpl"></ng-container>
                    </div>
                    <div
                        class="flex min-h-[14rem] flex-1 items-center justify-center overflow-hidden"
                        [style.background-color]="bannerPanelBg"
                    >
                        @if (hasBannerImage) {
                            <img [src]="effectiveBranding.image" class="h-full w-full object-cover" alt="" />
                        } @else {
                            <div class="flex flex-col items-center gap-3 px-6 text-center" [style.color]="bannerBodyColor">
                                <div
                                    class="flex h-14 w-14 items-center justify-center rounded-2xl border"
                                    [style.border-color]="isBannerDarkSurface ? '#1e3a5f' : '#cbd5e1'"
                                    [style.background-color]="isBannerDarkSurface ? '#0f172a' : 'rgba(255,255,255,0.85)'"
                                >
                                    <mat-icon class="!h-7 !w-7" [style.color]="bannerTitleColor">qr_code_2</mat-icon>
                                </div>
                                <span class="text-sm font-semibold" [style.color]="bannerTitleColor">
                                    {{ projectName }}
                                </span>
                                <span class="max-w-[14rem] text-xs" [style.color]="bannerBodyColor">
                                    {{ t('smartLinks.preview.bannerHint') }}
                                </span>
                            </div>
                        }
                    </div>
                </div>
            } @else {
                <!-- Tablet / Mobile: centered single column -->
                <div [class]="'flex min-h-[24rem] flex-1 flex-col items-center justify-center px-4 py-8 ' + contentDeviceClasses()">
                    <ng-container *ngTemplateOutlet="cardTpl"></ng-container>
                </div>
            }

            <ng-template #cardTpl>
                <div
                    class="mx-auto w-full max-w-md space-y-5 p-6 transition-all duration-200"
                    [style.background]="cardBg"
                    [style.border]="activeStyleDef ? styleVars['--style-card-border'] : (isDarkSurface ? '1px solid #1e3a5f' : '1px solid #e7e5e4')"
                    [style.box-shadow]="activeStyleDef ? styleVars['--style-card-shadow'] : '0 8px 24px rgba(15, 23, 42, 0.06)'"
                    [style.border-radius]="activeStyleDef ? styleVars['--style-radius-card'] : '20px'"
                >
                    <!-- Brand header -->
                    <div
                        class="flex items-center gap-3"
                        [class.justify-center]="!activeStyleDef || styleVars['--style-headline-align'] !== 'left'"
                        [class.justify-start]="activeStyleDef && styleVars['--style-headline-align'] === 'left'"
                    >
                        @if (effectiveBranding.logo) {
                            <div
                                class="inline-flex items-center justify-center transition-all duration-200"
                                [class.rounded-xl]="isDarkSurface"
                                [class.bg-white]="isDarkSurface"
                                [class.p-2]="isDarkSurface"
                            >
                                <img class="h-10 w-auto max-w-[140px] object-contain" [src]="effectiveBranding.logo" [alt]="projectName" />
                            </div>
                        } @else {
                            <div
                                class="inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-semibold"
                                [style.background-color]="isDarkSurface ? '#0b1b33' : '#f5f5f4'"
                                [style.border]="isDarkSurface ? '1px solid #1e3a5f' : '1px solid #e7e5e4'"
                                [style.color]="accessibleTitleColor"
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px]" [style.color]="accessibleTitleColor">link</mat-icon>
                                <span>{{ projectName }}</span>
                            </div>
                        }
                    </div>

                    <!-- SCREEN 1: Identify (Email or Phone) -->
                    @if (previewScreen === 'identify') {
                        <div [style.text-align]="activeStyleDef ? styleVars['--style-headline-align'] || 'left' : 'left'">
                            <h3
                                class="m-0 text-xl font-bold leading-tight sm:text-2xl"
                                [style.color]="accessibleTitleColor"
                                [style.font-family]="activeStyleDef ? styleVars['--style-display'] : null"
                                [style.font-weight]="activeStyleDef ? styleVars['--style-display-weight'] : null"
                                [style.letter-spacing]="activeStyleDef ? styleVars['--style-display-tracking'] : null"
                                [style.text-transform]="activeStyleDef ? styleVars['--style-display-transform'] : null"
                            >
                                {{ t('smartLinks.preview.identifyTitle') }}
                            </h3>
                            <p class="mt-1.5 text-xs leading-relaxed" [style.color]="accessibleBodyColor">
                                {{ t('smartLinks.preview.identifySubtitle') }}
                            </p>
                        </div>

                        @if (allowedIdentifiers.length > 1) {
                            <div
                                class="grid grid-cols-2 gap-1 rounded-xl p-1"
                                [style.background-color]="isDarkSurface ? '#0b1b33' : '#f1f5f9'"
                            >
                                @for (idType of allowedIdentifiers; track idType) {
                                    <button
                                        type="button"
                                        class="flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all"
                                        [style.background-color]="activeIdentifier === idType ? cardBg : 'transparent'"
                                        [style.color]="activeIdentifier === idType ? accessibleTitleColor : accessibleBodyColor"
                                        [style.box-shadow]="activeIdentifier === idType ? '0 1px 3px rgba(0,0,0,0.08)' : 'none'"
                                        (click)="setPreviewIdentifier(idType)"
                                    >
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">
                                            {{ idType === 'phone' ? 'smartphone' : 'mail_outline' }}
                                        </mat-icon>
                                        <span>{{ t('smartLinks.identifiers.' + idType + '.label') }}</span>
                                    </button>
                                }
                            </div>
                        }

                        <div class="space-y-3">
                            <div>
                                <div class="mb-1 text-xs font-medium" [style.color]="accessibleBodyColor">
                                    {{
                                        activeIdentifier === 'phone'
                                            ? t('smartLinks.identifiers.phone.label')
                                            : t('smartLinks.identifiers.email.label')
                                    }}
                                </div>
                                <div
                                    class="flex h-11 w-full items-center gap-2 px-3.5 text-xs"
                                    [style.background-color]="inputBgColor"
                                    [style.border]="inputBorderStyle"
                                    [style.border-radius]="activeStyleDef ? styleVars['--style-radius-input'] : '10px'"
                                    [style.color]="accessibleTitleColor"
                                >
                                    <mat-icon class="!h-4 !w-4 !text-[16px]" [style.color]="accessibleBodyColor">
                                        {{ activeIdentifier === 'phone' ? 'smartphone' : 'mail_outline' }}
                                    </mat-icon>
                                    <span>{{ activeIdentifier === 'phone' ? '+1 555 234 5678' : 'john.doe@company.com' }}</span>
                                </div>
                            </div>

                            <p class="m-0 text-[11px] leading-snug" [style.color]="accessibleBodyColor">
                                {{ t('smartLinks.preview.prefillSkipNote') }}
                            </p>

                            <button
                                type="button"
                                class="h-11 w-full text-sm font-semibold shadow-sm transition-all duration-150"
                                [style.background-color]="accessiblePrimaryBg"
                                [style.color]="accessiblePrimaryText"
                                [style.border]="activeStyleDef ? styleVars['--style-cta-border'] : '0'"
                                [style.border-radius]="activeStyleDef ? styleVars['--style-radius-button'] : '9999px'"
                                [style.font-weight]="activeStyleDef ? styleVars['--style-cta-weight'] : '600'"
                                (click)="setPreviewScreen('verify')"
                            >
                                {{ t('smartLinks.preview.continueBtn') }}
                            </button>
                        </div>
                    }

                    <!-- SCREEN 2: Verify (Face Liveness fast-lane OR Per-Link Document + Face) -->
                    @if (previewScreen === 'verify') {
                        <div class="space-y-3.5">
                            <!-- Interactive Per-Link Document toggle pill -->
                            <div class="flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-[11px]"
                                [style.border-color]="isDarkSurface ? '#1e3a5f' : '#e2e8f0'"
                                [style.background-color]="isDarkSurface ? '#0b1b33' : '#f8fafc'"
                            >
                                <span class="font-semibold" [style.color]="accessibleBodyColor">
                                    {{ t('smartLinks.preview.perLinkToggleLabel') }}
                                </span>
                                <div class="flex items-center gap-1">
                                    <button
                                        type="button"
                                        class="rounded-full px-2.5 py-0.5 text-[10px] font-semibold transition-colors"
                                        [style.background-color]="!previewRequireDocument ? accessiblePrimaryBg : 'transparent'"
                                        [style.color]="!previewRequireDocument ? accessiblePrimaryText : accessibleBodyColor"
                                        (click)="setPreviewRequireDocument(false)"
                                    >
                                        {{ t('smartLinks.preview.faceOnlyChip') }}
                                    </button>
                                    <button
                                        type="button"
                                        class="rounded-full px-2.5 py-0.5 text-[10px] font-semibold transition-colors"
                                        [style.background-color]="previewRequireDocument ? accessiblePrimaryBg : 'transparent'"
                                        [style.color]="previewRequireDocument ? accessiblePrimaryText : accessibleBodyColor"
                                        (click)="setPreviewRequireDocument(true)"
                                    >
                                        {{ t('smartLinks.preview.docAndFaceChip') }}
                                    </button>
                                </div>
                            </div>

                            <div class="text-center">
                                <div
                                    class="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed"
                                    [style.border-color]="accessibleAccentTextColor"
                                    [style.background-color]="isDarkSurface ? '#0b1b33' : '#f8fafc'"
                                >
                                    <mat-icon class="!h-8 !w-8 !text-[32px]" [style.color]="accessibleTitleColor">
                                        {{ previewRequireDocument ? 'badge' : 'face_retouching_natural' }}
                                    </mat-icon>
                                </div>
                                <h3
                                    class="m-0 text-lg font-bold leading-tight"
                                    [style.color]="accessibleTitleColor"
                                    [style.font-family]="activeStyleDef ? styleVars['--style-display'] : null"
                                >
                                    {{
                                        previewRequireDocument
                                            ? t('smartLinks.preview.verifyDocTitle')
                                            : t('smartLinks.preview.verifyFaceTitle')
                                    }}
                                </h3>
                                <p class="mt-1 text-xs leading-relaxed" [style.color]="accessibleBodyColor">
                                    {{
                                        previewRequireDocument
                                            ? t('smartLinks.preview.verifyDocSubtitle')
                                            : t('smartLinks.preview.verifyFaceSubtitle')
                                    }}
                                </p>
                            </div>

                            @if (previewRequireDocument) {
                                <div class="space-y-2 text-left">
                                    <div
                                        class="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium"
                                        [style.background-color]="inputBgColor"
                                        [style.border]="inputBorderStyle"
                                        [style.color]="accessibleTitleColor"
                                    >
                                        <mat-icon class="!h-4 !w-4 !text-[16px]" [style.color]="accessibleAccentTextColor">credit_card</mat-icon>
                                        <span>{{ t('smartLinks.preview.stepScanDoc') }}</span>
                                    </div>
                                    <div
                                        class="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium"
                                        [style.background-color]="inputBgColor"
                                        [style.border]="inputBorderStyle"
                                        [style.color]="accessibleTitleColor"
                                    >
                                        <mat-icon class="!h-4 !w-4 !text-[16px]" [style.color]="accessibleAccentTextColor">face_retouching_natural</mat-icon>
                                        <span>{{ t('smartLinks.preview.stepFaceLiveness') }}</span>
                                    </div>
                                </div>
                            }

                            <button
                                type="button"
                                class="h-11 w-full text-sm font-semibold shadow-sm transition-all duration-150"
                                [style.background-color]="accessiblePrimaryBg"
                                [style.color]="accessiblePrimaryText"
                                [style.border]="activeStyleDef ? styleVars['--style-cta-border'] : '0'"
                                [style.border-radius]="activeStyleDef ? styleVars['--style-radius-button'] : '9999px'"
                                [style.font-weight]="activeStyleDef ? styleVars['--style-cta-weight'] : '600'"
                                (click)="setPreviewScreen('verified')"
                            >
                                {{ t('smartLinks.preview.verifyBtn') }}
                            </button>
                        </div>
                    }

                    <!-- SCREEN 3: Verified Identity Proof -->
                    @if (previewScreen === 'verified') {
                        <div class="flex flex-col items-center space-y-3 py-2 text-center">
                            <div
                                class="flex h-12 w-12 items-center justify-center rounded-full"
                                [style.background-color]="accessiblePrimaryBg"
                                [style.color]="accessiblePrimaryText"
                            >
                                <mat-icon [style.color]="accessiblePrimaryText">verified</mat-icon>
                            </div>
                            <h3
                                class="m-0 text-xl font-bold leading-tight"
                                [style.color]="accessibleTitleColor"
                                [style.font-family]="activeStyleDef ? styleVars['--style-display'] : null"
                            >
                                {{ t('smartLinks.preview.verifiedTitle') }}
                            </h3>
                            <p class="m-0 text-xs leading-relaxed" [style.color]="accessibleBodyColor">
                                {{ receiptMessage || t('smartLinks.preview.receiptSubtitle') }}
                            </p>
                            <div class="flex flex-wrap justify-center gap-1.5">
                                <span
                                    class="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                                    [style.border-color]="accessibleAccentTextColor"
                                    [style.color]="accessibleAccentTextColor"
                                >
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">key</mat-icon>
                                    {{ t('smartLinks.preview.jwtIssuedBadge') }}
                                </span>
                                <span
                                    class="rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
                                    [style.border-color]="isDarkSurface ? '#1e3a5f' : '#e2e8f0'"
                                    [style.color]="accessibleBodyColor"
                                >
                                    {{ t('smartLinks.completionModes.' + completionMode) }}
                                    @if (completionMode === 'receipt' && allowPdfDownload) {
                                        <span>+ PDF</span>
                                    }
                                </span>
                            </div>
                            <button
                                type="button"
                                class="mt-2 h-11 w-full text-sm font-semibold transition-all duration-150"
                                [style.background-color]="accessiblePrimaryBg"
                                [style.color]="accessiblePrimaryText"
                                [style.border-radius]="activeStyleDef ? styleVars['--style-radius-button'] : '9999px'"
                                (click)="setPreviewScreen('identify')"
                            >
                                {{ t('smartLinks.preview.resetBtn') }}
                            </button>
                        </div>
                    }
                </div>
            </ng-template>
        </div>
    </ng-template>

    <div class="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
        <ng-container *ngTemplateOutlet="previewShell"></ng-container>
    </div>

    <!-- Native modal dialog for fullscreen inspection -->
    <dialog
        #fullscreenDialog
        class="sl-preview-dialog"
        aria-labelledby="smart-link-preview-title"
        (close)="onDialogClosed()"
        (click)="onDialogBackdropClick($event)"
    >
        @if (isFullscreen) {
            <div class="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900">
                <ng-container *ngTemplateOutlet="previewShell"></ng-container>
            </div>
        }
    </dialog>
</ng-container>
`, styles: ["/* src/app/modules/smart-links/preview/smart-link-live-preview.component.scss */\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) :is(pre, .overflow-x-auto, .overflow-auto, mat-dialog-content, select, input, textarea) {\n  color-scheme: dark;\n}\n:host-context(.dark) :is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #fb7185;\n  background-color: rgba(136, 19, 55, 0.25);\n}\n:host-context(.dark) .mat-mdc-form-field:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback)) :is(.mdc-notched-outline__leading, .mdc-notched-outline__notch, .mdc-notched-outline__trailing) {\n  border-color: #fb7185;\n}\n:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #e11d48;\n  background-color: rgba(255, 241, 242, 0.75);\n}\n.mat-mdc-form-field:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback)) :is(.mdc-notched-outline__leading, .mdc-notched-outline__notch, .mdc-notched-outline__trailing) {\n  border-color: #e11d48;\n}\n:is(button[mat-flat-button], button[mat-stroked-button], button[mat-button], a[mat-flat-button], a[mat-stroked-button], a[mat-button], .action-btn, .gateway-tile, .btn-live, .btn-primary, .btn-secondary, .card-create-cta, .sl-btn-primary, .sl-btn-secondary, .sl-btn-danger) {\n  white-space: nowrap;\n}\n@media (pointer: coarse), (max-width: 767px) {\n  :is(button[mat-flat-button], button[mat-stroked-button], button[mat-button], a[mat-flat-button], a[mat-stroked-button], a[mat-button], .action-btn, .gateway-tile, .btn-live, .btn-primary, .btn-secondary, .record-stepper-btn, .sl-btn-primary, .sl-btn-secondary, .sl-btn-danger) {\n    min-height: 44px;\n  }\n  button[mat-icon-button] {\n    min-width: 44px;\n    min-height: 44px;\n  }\n}\n:host {\n  display: block;\n  height: 100%;\n}\n.sl-preview-mode-row {\n  display: flex;\n  width: 100%;\n  align-items: center;\n  gap: 0.75rem;\n  padding: 0.75rem 0.85rem;\n  cursor: pointer;\n  transition: transform 140ms ease, box-shadow 140ms ease;\n}\n.sl-preview-mode-row:hover {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08);\n}\n.sl-preview-mode-row:focus-visible {\n  outline: 2px solid currentColor;\n  outline-offset: 2px;\n}\n.sl-preview-dialog {\n  width: min(92vw, 76rem);\n  max-width: 92vw;\n  height: min(90dvh, 52rem);\n  max-height: 90dvh;\n  margin: auto;\n  padding: 0;\n  border: 0;\n  border-radius: 1rem;\n  background: transparent;\n  overflow: hidden;\n}\n.sl-preview-dialog:modal {\n  overscroll-behavior: contain;\n}\n.sl-preview-dialog::backdrop {\n  background: rgba(9, 9, 11, 0.6);\n  backdrop-filter: blur(2px);\n  overflow: hidden;\n  overscroll-behavior: contain;\n}\n/*# sourceMappingURL=smart-link-live-preview.component.css.map */\n"] }]
  }], null, { form: [{
    type: Input
  }], project: [{
    type: Input
  }], branding: [{
    type: Input
  }], defaultDevice: [{
    type: Input
  }], fullscreenDialog: [{
    type: ViewChild,
    args: ["fullscreenDialog"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SmartLinkLivePreviewComponent, { className: "SmartLinkLivePreviewComponent", filePath: "src/app/modules/smart-links/preview/smart-link-live-preview.component.ts", lineNumber: 58 });
})();

export {
  SmartLinkLivePreviewComponent
};
//# sourceMappingURL=chunk-QDLG2RDT.js.map
