import {
  FileDropZoneComponent,
  SwatchPickerComponent,
  VerifyStylePickerComponent
} from "./chunk-OIG763FZ.js";
import {
  VERIFY_STYLE_COLOR_DEFAULTS,
  parseVerifyStyle
} from "./chunk-UQNS6UTV.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-QDSYXO72.js";
import {
  MatSnackBar,
  MatSnackBarModule
} from "./chunk-HO2MG2BD.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-ZL5LUXBN.js";
import {
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  RequiredValidator
} from "./chunk-XSG62WKF.js";
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoService
} from "./chunk-QWSFT3VT.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  Input,
  NgClass,
  NgIf,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-QFOMXKRG.js";

// src/app/shared/validators/validation-patterns.ts
var STRICT_URL_PATTERN = /^https?:\/\/(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?|localhost|(?:\d{1,3}\.){3}\d{1,3})(?::\d+)?(?:\/[^\s]*)?$/i;
var PERSON_NAME_PATTERN = /^[a-zA-ZÀ-ÖØ-öø-ÿ\s]{2,100}$/;
var CITY_NAME_PATTERN = /^[a-zA-ZÀ-ÖØ-öø-ÿ\s]{2,80}$/;
var ADDRESS_PATTERN = /^[a-zA-Z0-9À-ÖØ-öø-ÿ\s.,#-]{5,120}$/;

// src/app/modules/smart-enroll/projects/setup/steps/user-interface/user-interface.component.ts
var _c0 = () => ["contact_first", "consent_first"];
function SetupUserInterfaceComponent_ng_container_0_div_1_Conditional_2_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "button", 23);
    \u0275\u0275listener("click", function SetupUserInterfaceComponent_ng_container_0_div_1_Conditional_2_For_8_Template_button_click_1_listener() {
      const order_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r3.selectFlowOrder(order_r3));
    });
    \u0275\u0275elementStart(2, "span", 24);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 25);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const order_r3 = ctx.$implicit;
    const t_r5 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    const active_r6 = order_r3 === "consent_first" === ((ctx_r3.flowOrderControl == null ? null : ctx_r3.flowOrderControl.value) === "consent_first");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", active_r6 ? "border-stone-900 bg-stone-50 dark:border-white dark:bg-gray-800" : "border-stone-200 dark:border-gray-700");
    \u0275\u0275attribute("aria-checked", active_r6);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.setup.ui.flowOrder." + order_r3), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.setup.ui.flowOrder." + order_r3 + "_desc"), " ");
  }
}
function SetupUserInterfaceComponent_ng_container_0_div_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 4)(1, "header")(2, "h2", 6);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 8);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 21);
    \u0275\u0275repeaterCreate(7, SetupUserInterfaceComponent_ng_container_0_div_1_Conditional_2_For_8_Template, 6, 4, "button", 22, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.setup.ui.flowOrder.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.setup.ui.flowOrder.subtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r5("smartEnrollProjects.setup.ui.flowOrder.title"));
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pureFunction0(3, _c0));
  }
}
function SetupUserInterfaceComponent_ng_container_0_div_1_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.setup.ui.images.logoRequiredHint"), " ");
  }
}
function SetupUserInterfaceComponent_ng_container_0_div_1_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 26);
    \u0275\u0275element(2, "img", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 28)(4, "p", 29);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 30);
    \u0275\u0275listener("click", function SetupUserInterfaceComponent_ng_container_0_div_1_Conditional_14_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.clearImage("logo"));
    });
    \u0275\u0275elementStart(7, "mat-icon", 31);
    \u0275\u0275text(8, "delete");
    \u0275\u0275elementEnd();
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.setup.ui.images.currentLogo"), " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r5("smartEnrollProjects.setup.ui.images.removeLogo"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.setup.ui.images.removeLogo"), " ");
  }
}
function SetupUserInterfaceComponent_ng_container_0_div_1_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "file-drop-zone", 32);
    \u0275\u0275listener("attachmentUploaded", function SetupUserInterfaceComponent_ng_container_0_div_1_Conditional_15_Template_file_drop_zone_attachmentUploaded_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onAttachmentUploaded("logo", $event));
    })("uploadError", function SetupUserInterfaceComponent_ng_container_0_div_1_Conditional_15_Template_file_drop_zone_uploadError_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onUploadError("logo", $event));
    })("fileError", function SetupUserInterfaceComponent_ng_container_0_div_1_Conditional_15_Template_file_drop_zone_fileError_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onFileError("logo", $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275property("accept", ctx_r3.imageAccept)("maxFileSize", ctx_r3.logoMaxSize)("expirationDays", 0);
  }
}
function SetupUserInterfaceComponent_ng_container_0_div_1_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275element(1, "img", 33);
    \u0275\u0275elementStart(2, "div", 28)(3, "p", 29);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 30);
    \u0275\u0275listener("click", function SetupUserInterfaceComponent_ng_container_0_div_1_Conditional_22_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.clearImage("image"));
    });
    \u0275\u0275elementStart(6, "mat-icon", 31);
    \u0275\u0275text(7, "delete");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.setup.ui.images.currentImage"), " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r5("smartEnrollProjects.setup.ui.images.removeImage"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.setup.ui.images.removeImage"), " ");
  }
}
function SetupUserInterfaceComponent_ng_container_0_div_1_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "file-drop-zone", 32);
    \u0275\u0275listener("attachmentUploaded", function SetupUserInterfaceComponent_ng_container_0_div_1_Conditional_23_Template_file_drop_zone_attachmentUploaded_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onAttachmentUploaded("image", $event));
    })("uploadError", function SetupUserInterfaceComponent_ng_container_0_div_1_Conditional_23_Template_file_drop_zone_uploadError_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onUploadError("image", $event));
    })("fileError", function SetupUserInterfaceComponent_ng_container_0_div_1_Conditional_23_Template_file_drop_zone_fileError_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onFileError("image", $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275property("accept", ctx_r3.imageAccept)("maxFileSize", ctx_r3.imageMaxSize)("expirationDays", 0);
  }
}
function SetupUserInterfaceComponent_ng_container_0_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275element(1, "verify-style-picker", 3);
    \u0275\u0275template(2, SetupUserInterfaceComponent_ng_container_0_div_1_Conditional_2_Template, 9, 4, "section", 4);
    \u0275\u0275declareLet(3)(4);
    \u0275\u0275elementStart(5, "section", 5)(6, "header")(7, "h2", 6);
    \u0275\u0275text(8);
    \u0275\u0275elementStart(9, "span", 7);
    \u0275\u0275text(10, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "p", 8);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, SetupUserInterfaceComponent_ng_container_0_div_1_Conditional_13_Template, 2, 1, "p", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, SetupUserInterfaceComponent_ng_container_0_div_1_Conditional_14_Template, 10, 4, "div", 10)(15, SetupUserInterfaceComponent_ng_container_0_div_1_Conditional_15_Template, 1, 3, "file-drop-zone", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "section", 5)(17, "header")(18, "h2", 6);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "p", 8);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(22, SetupUserInterfaceComponent_ng_container_0_div_1_Conditional_22_Template, 9, 4, "div", 10)(23, SetupUserInterfaceComponent_ng_container_0_div_1_Conditional_23_Template, 1, 3, "file-drop-zone", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "section", 12)(25, "header", 13)(26, "h2", 6);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "p", 8);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 14)(31, "swatch-picker", 15);
    \u0275\u0275listener("colorChange", function SetupUserInterfaceComponent_ng_container_0_div_1_Template_swatch_picker_colorChange_31_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.markCustomOverride("titleColor"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "swatch-picker", 16);
    \u0275\u0275listener("colorChange", function SetupUserInterfaceComponent_ng_container_0_div_1_Template_swatch_picker_colorChange_32_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.markCustomOverride("textColor"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "swatch-picker", 17);
    \u0275\u0275listener("colorChange", function SetupUserInterfaceComponent_ng_container_0_div_1_Template_swatch_picker_colorChange_33_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.markCustomOverride("buttonColor"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "swatch-picker", 18);
    \u0275\u0275listener("colorChange", function SetupUserInterfaceComponent_ng_container_0_div_1_Template_swatch_picker_colorChange_34_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.markCustomOverride("buttonTextColor"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "swatch-picker", 19);
    \u0275\u0275listener("colorChange", function SetupUserInterfaceComponent_ng_container_0_div_1_Template_swatch_picker_colorChange_35_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.markCustomOverride("backgroundColor"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "swatch-picker", 20);
    \u0275\u0275listener("colorChange", function SetupUserInterfaceComponent_ng_container_0_div_1_Template_swatch_picker_colorChange_36_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.markCustomOverride("imageBackgroundColor"));
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_11_0;
    let tmp_15_0;
    const t_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("control", ctx_r3.verifyStyleControl);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.isFlowOrderVisible ? 2 : -1);
    const logoCtrl_r11 = ctx_r3.brandingFormGroup == null ? null : ctx_r3.brandingFormGroup.get("logo");
    const imageCtrl_r12 = ctx_r3.brandingFormGroup == null ? null : ctx_r3.brandingFormGroup.get("image");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", (logoCtrl_r11 == null ? null : logoCtrl_r11.errors) ? "border-red-500" : "border-stone-200 dark:border-gray-700");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.setup.ui.images.logo"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.setup.ui.images.logoSubtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((logoCtrl_r11 == null ? null : logoCtrl_r11.hasError("required")) ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_11_0 = ctx_r3.imageValue("logo")) ? 14 : 15, tmp_11_0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", (imageCtrl_r12 == null ? null : imageCtrl_r12.errors) ? "border-red-500" : "border-stone-200 dark:border-gray-700");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.setup.ui.images.banner"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.setup.ui.images.bannerSubtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_15_0 = ctx_r3.imageValue("image")) ? 22 : 23, tmp_15_0);
    \u0275\u0275advance(2);
    \u0275\u0275property("formGroup", ctx_r3.brandingFormGroup);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.setup.ui.colors.heading"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartEnrollProjects.setup.ui.colors.subtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("colors", ctx_r3.titleColors)("label", t_r5("smartEnrollProjects.setup.ui.colors.title"))("required", true);
    \u0275\u0275advance();
    \u0275\u0275property("colors", ctx_r3.textColors)("label", t_r5("smartEnrollProjects.setup.ui.colors.text"))("required", true);
    \u0275\u0275advance();
    \u0275\u0275property("colors", ctx_r3.buttonColors)("label", t_r5("smartEnrollProjects.setup.ui.colors.button"))("required", true);
    \u0275\u0275advance();
    \u0275\u0275property("colors", ctx_r3.buttonTextColors)("label", t_r5("smartEnrollProjects.setup.ui.colors.buttonText"))("required", true);
    \u0275\u0275advance();
    \u0275\u0275property("colors", ctx_r3.backgroundColors)("label", t_r5("smartEnrollProjects.setup.ui.colors.background"))("required", true);
    \u0275\u0275advance();
    \u0275\u0275property("colors", ctx_r3.imageBackgroundColors)("label", t_r5("smartEnrollProjects.setup.ui.colors.imageBackground"))("required", true);
  }
}
function SetupUserInterfaceComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, SetupUserInterfaceComponent_ng_container_0_div_1_Template, 37, 32, "div", 1);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.isFormReady);
  }
}
var HALF_MEGABYTE = 0.5 * 1024 * 1024;
var TWO_MEGABYTES = 2 * 1024 * 1024;
var SetupUserInterfaceComponent = class _SetupUserInterfaceComponent {
  constructor() {
    this.loading = false;
    this.saving = false;
    this.customOverrides = /* @__PURE__ */ new Set();
    this._cdr = inject(ChangeDetectorRef);
    this._snack = inject(MatSnackBar);
    this._transloco = inject(TranslocoService);
    this._isApplyingDefaults = false;
    this._subscriptions = [];
    this.logoMaxSize = HALF_MEGABYTE;
    this.imageMaxSize = TWO_MEGABYTES;
    this.imageAccept = ".jpg,.jpeg,.png";
    this.titleColors = [
      "#2563eb",
      "#4f46e5",
      "#7c3aed",
      "#9333ea",
      "#c026d3",
      "#db2777",
      "#e11d48",
      "#dc2626",
      "#ea580c",
      "#d97706",
      "#16a34a",
      "#0891b2"
    ];
    this.textColors = [
      "#0f172a",
      "#111827",
      "#1c1917",
      "#1e3a8a",
      "#3730a3",
      "#4c1d95",
      "#581c87",
      "#86198f",
      "#9d174d",
      "#7f1d1d",
      "#7c2d12",
      "#3f3f46"
    ];
    this.buttonColors = [
      "#2563eb",
      "#1d4ed8",
      "#4f46e5",
      "#6d28d9",
      "#9333ea",
      "#db2777",
      "#e11d48",
      "#dc2626",
      "#ea580c",
      "#16a34a",
      "#0d9488",
      "#0f172a"
    ];
    this.buttonTextColors = [
      "#ffffff",
      "#f8fafc",
      "#f1f5f9",
      "#e0e7ff",
      "#dbeafe",
      "#cffafe",
      "#dcfce7",
      "#fef3c7",
      "#ffedd5",
      "#ffe4e6",
      "#fae8ff",
      "#f5f5f4"
    ];
    this.backgroundColors = [
      "#ffffff",
      "#fafafa",
      "#f8fafc",
      "#f0f9ff",
      "#eff6ff",
      "#eef2ff",
      "#faf5ff",
      "#fdf4ff",
      "#fdf2f8",
      "#fff1f2",
      "#fff7ed",
      "#f0fdf4"
    ];
    this.imageBackgroundColors = [
      "#ffffff",
      "#f9fafb",
      "#f5f5f4",
      "#e7e5e4",
      "#f0f9ff",
      "#dbeafe",
      "#e0e7ff",
      "#ede9fe",
      "#fce7f3",
      "#dcfce7",
      "#fef3c7",
      "#ffedd5"
    ];
  }
  ngOnInit() {
    this._initSubscriptions();
  }
  ngOnChanges(changes) {
    if (changes["form"] && !changes["form"].firstChange) {
      this._initSubscriptions();
    }
  }
  ngOnDestroy() {
    this._destroySubscriptions();
  }
  markCustomOverride(field) {
    this.customOverrides.add(field);
  }
  applyStyleDefaults(styleId) {
    const validId = parseVerifyStyle(styleId);
    if (!validId || !VERIFY_STYLE_COLOR_DEFAULTS[validId])
      return;
    const defaults = VERIFY_STYLE_COLOR_DEFAULTS[validId];
    this._isApplyingDefaults = true;
    try {
      const fields = [
        "buttonColor",
        "buttonTextColor",
        "titleColor",
        "textColor",
        "backgroundColor"
      ];
      for (const field of fields) {
        if (!this.customOverrides.has(field)) {
          const ctrl = this.brandingFormGroup?.get(field);
          if (ctrl) {
            ctrl.setValue(defaults[field]);
            ctrl.markAsDirty();
          }
        }
      }
    } finally {
      this._isApplyingDefaults = false;
      this._cdr.markForCheck();
    }
  }
  _destroySubscriptions() {
    this._subscriptions.forEach((sub) => sub.unsubscribe());
    this._subscriptions = [];
  }
  _initSubscriptions() {
    this._destroySubscriptions();
    if (!this.form)
      return;
    const colorFields = [
      "buttonColor",
      "buttonTextColor",
      "titleColor",
      "textColor",
      "backgroundColor"
    ];
    colorFields.forEach((field) => {
      const ctrl = this.brandingFormGroup?.get(field);
      if (ctrl) {
        const sub = ctrl.valueChanges.subscribe(() => {
          if (!this._isApplyingDefaults) {
            this.customOverrides.add(field);
          }
        });
        this._subscriptions.push(sub);
      }
    });
    if (this.verifyStyleControl) {
      const sub = this.verifyStyleControl.valueChanges.subscribe((styleId) => {
        if (parseVerifyStyle(styleId)) {
          const clientCtrl = this.form?.get("projectFlow.onboardingSettings.enrollmentClient");
          if (clientCtrl && clientCtrl.value !== "v2") {
            clientCtrl.setValue("v2");
            clientCtrl.markAsDirty();
          }
        }
        this.customOverrides.clear();
        this.applyStyleDefaults(styleId);
      });
      this._subscriptions.push(sub);
    }
  }
  get isFormReady() {
    return !this.loading && !!this.form && !!this.brandingFormGroup;
  }
  get brandingFormGroup() {
    return this.form?.get("branding") || null;
  }
  get verifyStyleControl() {
    return this.form?.get("projectFlow.onboardingSettings.verifyStyle") || null;
  }
  get flowOrderControl() {
    return this.form?.get("projectFlow.onboardingSettings.flowOrder") || null;
  }
  /** Only SmartEnroll onboarding flows consume flowOrder (contact_first vs consent_first). */
  get isFlowOrderVisible() {
    if (this.showFlowOrder !== void 0)
      return this.showFlowOrder;
    const flowType = `${this.form?.get("projectFlow.type")?.value ?? ""}`.trim();
    return flowType !== "smartlink" && flowType !== "login" && flowType !== "humanAuthn";
  }
  /** A is the default (contact first), stored as an empty value so existing projects stay untouched. */
  selectFlowOrder(order) {
    this.flowOrderControl?.setValue(order === "consent_first" ? "consent_first" : "");
    this.flowOrderControl?.markAsDirty();
  }
  imageValue(forControl) {
    const v = this.brandingFormGroup?.get(forControl)?.value;
    return v || null;
  }
  onAttachmentUploaded(forControl, payload) {
    if (!this.brandingFormGroup)
      return;
    const ctrl = this.brandingFormGroup.get(forControl);
    ctrl?.setValue(payload?.attachment?.url || "");
    ctrl?.markAsTouched();
    ctrl?.markAsDirty();
    ctrl?.setErrors(null);
    ctrl?.updateValueAndValidity();
    const truncatedName = payload?.attachment?.name && payload.attachment.name.length > 50 ? `${payload.attachment.name.slice(0, 47)}...` : payload?.attachment?.name || "";
    this._snack.open(this._transloco.translate("smartEnrollProjects.setup.ui.images.uploadedSuccessfully", { name: truncatedName }), this._transloco.translate("close"), { duration: 3e3 });
    this._cdr.markForCheck();
  }
  onUploadError(forControl, payload) {
    if (!this.brandingFormGroup)
      return;
    const ctrl = this.brandingFormGroup.get(forControl);
    const message = payload?.error || this._transloco.translate("smartEnrollProjects.setup.ui.images.uploadFailed");
    ctrl?.setErrors({ uploadFailed: message });
    this._snack.open(message, this._transloco.translate("close"), { duration: 3e3 });
    this._cdr.markForCheck();
  }
  onFileError(forControl, payload) {
    this._snack.open(payload?.error || "", this._transloco.translate("close"), { duration: 3e3 });
  }
  clearImage(forControl) {
    if (!this.brandingFormGroup)
      return;
    const ctrl = this.brandingFormGroup.get(forControl);
    ctrl?.setValue("");
    ctrl?.markAsDirty();
    ctrl?.markAsTouched();
    ctrl?.setErrors(null);
    ctrl?.updateValueAndValidity();
    this._cdr.markForCheck();
  }
  static {
    this.\u0275fac = function SetupUserInterfaceComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SetupUserInterfaceComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SetupUserInterfaceComponent, selectors: [["setup-user-interface"]], inputs: { form: "form", loading: "loading", saving: "saving", showFlowOrder: "showFlowOrder" }, features: [\u0275\u0275NgOnChangesFeature], decls: 1, vars: 0, consts: [[4, "transloco"], ["class", "flex w-full flex-col gap-6", 4, "ngIf"], [1, "flex", "w-full", "flex-col", "gap-6"], [3, "control"], [1, "flex", "flex-col", "gap-4", "rounded-2xl", "border", "border-stone-200", "bg-white", "px-6", "py-6", "dark:border-gray-700", "dark:bg-gray-900/40"], [1, "flex", "flex-col", "gap-4", "rounded-2xl", "border", "bg-white", "px-6", "py-6", "dark:bg-gray-900/40", 3, "ngClass"], [1, "text-base", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white"], ["aria-hidden", "true", 1, "text-red-500"], [1, "mt-1", "text-xs", "text-stone-500", "dark:text-stone-400"], ["role", "alert", 1, "mt-1.5", "text-xs", "font-medium", "text-red-600", "dark:text-red-400"], [1, "flex", "flex-wrap", "items-center", "gap-4", "rounded-2xl", "border", "border-dashed", "border-stone-300", "bg-stone-50", "p-4", "dark:border-gray-700", "dark:bg-gray-900/40"], ["source", "project", 3, "accept", "maxFileSize", "expirationDays"], [1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "px-6", "py-6", "dark:border-gray-700", "dark:bg-gray-900/40", 3, "formGroup"], [1, "mb-4"], [1, "grid", "grid-cols-1", "gap-3"], ["formControlName", "titleColor", 3, "colorChange", "colors", "label", "required"], ["formControlName", "textColor", 3, "colorChange", "colors", "label", "required"], ["formControlName", "buttonColor", 3, "colorChange", "colors", "label", "required"], ["formControlName", "buttonTextColor", 3, "colorChange", "colors", "label", "required"], ["formControlName", "backgroundColor", 3, "colorChange", "colors", "label", "required"], ["formControlName", "imageBackgroundColor", 3, "colorChange", "colors", "label", "required"], ["role", "radiogroup", 1, "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2"], ["type", "button", "role", "radio", 1, "flex", "flex-col", "gap-1", "rounded-xl", "border", "px-4", "py-3", "text-left", "transition-colors", "focus-visible:outline", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-stone-900", "dark:focus-visible:outline-white", 3, "ngClass"], ["type", "button", "role", "radio", 1, "flex", "flex-col", "gap-1", "rounded-xl", "border", "px-4", "py-3", "text-left", "transition-colors", "focus-visible:outline", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-stone-900", "dark:focus-visible:outline-white", 3, "click", "ngClass"], [1, "text-sm", "font-medium", "text-stone-900", "dark:text-white"], [1, "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "flex", "h-16", "min-w-[4rem]", "max-w-[12rem]", "items-center", "justify-center", "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "dark:border-gray-700", "dark:bg-gray-800"], ["alt", "", 1, "max-h-12", "max-w-[10.5rem]", "h-auto", "w-auto", "object-contain", 3, "src"], [1, "flex-1", "min-w-[10rem]"], [1, "m-0", "text-sm", "font-semibold", "text-stone-800", "dark:text-stone-100"], ["mat-stroked-button", "", "type", "button", "color", "warn", 1, "rounded-full", 3, "click"], [1, "!h-4", "!w-4"], ["source", "project", 3, "attachmentUploaded", "uploadError", "fileError", "accept", "maxFileSize", "expirationDays"], ["alt", "", 1, "h-16", "w-16", "rounded-lg", "border", "border-stone-200", "object-contain", "dark:border-gray-700", 3, "src"]], template: function SetupUserInterfaceComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, SetupUserInterfaceComponent_ng_container_0_Template, 2, 1, "ng-container", 0);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      NgIf,
      ReactiveFormsModule,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      FormGroupDirective,
      FormControlName,
      MatButtonModule,
      MatButton,
      MatIconModule,
      MatIcon,
      MatSnackBarModule,
      TranslocoModule,
      TranslocoDirective,
      FileDropZoneComponent,
      SwatchPickerComponent,
      VerifyStylePickerComponent
    ], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SetupUserInterfaceComponent, [{
    type: Component,
    args: [{ selector: "setup-user-interface", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatButtonModule,
      MatIconModule,
      MatSnackBarModule,
      TranslocoModule,
      FileDropZoneComponent,
      SwatchPickerComponent,
      VerifyStylePickerComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <div *ngIf="isFormReady" class="flex w-full flex-col gap-6">
        <verify-style-picker [control]="verifyStyleControl"></verify-style-picker>

        @if (isFlowOrderVisible) {
            <section class="flex flex-col gap-4 rounded-2xl border border-stone-200 bg-white px-6 py-6 dark:border-gray-700 dark:bg-gray-900/40">
                <header>
                    <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                        {{ t('smartEnrollProjects.setup.ui.flowOrder.title') }}
                    </h2>
                    <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                        {{ t('smartEnrollProjects.setup.ui.flowOrder.subtitle') }}
                    </p>
                </header>
                <div class="grid grid-cols-1 gap-3 sm:grid-cols-2" role="radiogroup" [attr.aria-label]="t('smartEnrollProjects.setup.ui.flowOrder.title')">
                    @for (order of ['contact_first', 'consent_first']; track order) {
                        @let active = (order === 'consent_first') === (flowOrderControl?.value === 'consent_first');
                        <button
                            type="button"
                            role="radio"
                            [attr.aria-checked]="active"
                            (click)="selectFlowOrder($any(order))"
                            class="flex flex-col gap-1 rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 dark:focus-visible:outline-white"
                            [ngClass]="
                                active
                                    ? 'border-stone-900 bg-stone-50 dark:border-white dark:bg-gray-800'
                                    : 'border-stone-200 dark:border-gray-700'
                            "
                        >
                            <span class="text-sm font-medium text-stone-900 dark:text-white">
                                {{ t('smartEnrollProjects.setup.ui.flowOrder.' + order) }}
                            </span>
                            <span class="text-xs text-stone-500 dark:text-stone-400">
                                {{ t('smartEnrollProjects.setup.ui.flowOrder.' + order + '_desc') }}
                            </span>
                        </button>
                    }
                </div>
            </section>
        }
        @let logoCtrl = brandingFormGroup?.get('logo');
        @let imageCtrl = brandingFormGroup?.get('image');

        <!-- 1. Logo -->
        <section
            class="flex flex-col gap-4 rounded-2xl border bg-white px-6 py-6 dark:bg-gray-900/40"
            [ngClass]="logoCtrl?.errors ? 'border-red-500' : 'border-stone-200 dark:border-gray-700'"
        >
            <header>
                <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                    {{ t('smartEnrollProjects.setup.ui.images.logo') }}
                    <span class="text-red-500" aria-hidden="true">*</span>
                </h2>
                <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                    {{ t('smartEnrollProjects.setup.ui.images.logoSubtitle') }}
                </p>
                @if (logoCtrl?.hasError('required')) {
                    <p class="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400" role="alert">
                        {{ t('smartEnrollProjects.setup.ui.images.logoRequiredHint') }}
                    </p>
                }
            </header>

            @if (imageValue('logo'); as src) {
                <div class="flex flex-wrap items-center gap-4 rounded-2xl border border-dashed border-stone-300 bg-stone-50 p-4 dark:border-gray-700 dark:bg-gray-900/40">
                    <div class="flex h-16 min-w-[4rem] max-w-[12rem] items-center justify-center rounded-xl border border-stone-200 bg-white px-3 py-2 dark:border-gray-700 dark:bg-gray-800">
                        <img [src]="src" alt="" class="max-h-12 max-w-[10.5rem] h-auto w-auto object-contain" />
                    </div>
                    <div class="flex-1 min-w-[10rem]">
                        <p class="m-0 text-sm font-semibold text-stone-800 dark:text-stone-100">
                            {{ t('smartEnrollProjects.setup.ui.images.currentLogo') }}
                        </p>
                    </div>
                    <button
                        mat-stroked-button
                        type="button"
                        color="warn"
                        class="rounded-full"
                        (click)="clearImage('logo')"
                        [attr.aria-label]="t('smartEnrollProjects.setup.ui.images.removeLogo')"
                    >
                        <mat-icon class="!h-4 !w-4">delete</mat-icon>
                        {{ t('smartEnrollProjects.setup.ui.images.removeLogo') }}
                    </button>
                </div>
            } @else {
                <file-drop-zone
                    [accept]="imageAccept"
                    [maxFileSize]="logoMaxSize"
                    [expirationDays]="0"
                    source="project"
                    (attachmentUploaded)="onAttachmentUploaded('logo', $event)"
                    (uploadError)="onUploadError('logo', $event)"
                    (fileError)="onFileError('logo', $event)"
                ></file-drop-zone>
            }
        </section>

        <!-- 2. Image / banner -->
        <section
            class="flex flex-col gap-4 rounded-2xl border bg-white px-6 py-6 dark:bg-gray-900/40"
            [ngClass]="imageCtrl?.errors ? 'border-red-500' : 'border-stone-200 dark:border-gray-700'"
        >
            <header>
                <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                    {{ t('smartEnrollProjects.setup.ui.images.banner') }}
                </h2>
                <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                    {{ t('smartEnrollProjects.setup.ui.images.bannerSubtitle') }}
                </p>
            </header>

            @if (imageValue('image'); as src) {
                <div class="flex flex-wrap items-center gap-4 rounded-2xl border border-dashed border-stone-300 bg-stone-50 p-4 dark:border-gray-700 dark:bg-gray-900/40">
                    <img [src]="src" alt="" class="h-16 w-16 rounded-lg border border-stone-200 object-contain dark:border-gray-700" />
                    <div class="flex-1 min-w-[10rem]">
                        <p class="m-0 text-sm font-semibold text-stone-800 dark:text-stone-100">
                            {{ t('smartEnrollProjects.setup.ui.images.currentImage') }}
                        </p>
                    </div>
                    <button
                        mat-stroked-button
                        type="button"
                        color="warn"
                        class="rounded-full"
                        (click)="clearImage('image')"
                        [attr.aria-label]="t('smartEnrollProjects.setup.ui.images.removeImage')"
                    >
                        <mat-icon class="!h-4 !w-4">delete</mat-icon>
                        {{ t('smartEnrollProjects.setup.ui.images.removeImage') }}
                    </button>
                </div>
            } @else {
                <file-drop-zone
                    [accept]="imageAccept"
                    [maxFileSize]="imageMaxSize"
                    [expirationDays]="0"
                    source="project"
                    (attachmentUploaded)="onAttachmentUploaded('image', $event)"
                    (uploadError)="onUploadError('image', $event)"
                    (fileError)="onFileError('image', $event)"
                ></file-drop-zone>
            }
        </section>

        <!-- 3. Colors -->
        <section
            class="rounded-2xl border border-stone-200/90 bg-white px-6 py-6 dark:border-gray-700 dark:bg-gray-900/40"
            [formGroup]="brandingFormGroup!"
        >
            <header class="mb-4">
                <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                    {{ t('smartEnrollProjects.setup.ui.colors.heading') }}
                </h2>
                <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                    {{ t('smartEnrollProjects.setup.ui.colors.subtitle') }}
                </p>
            </header>

            <div class="grid grid-cols-1 gap-3">
                <swatch-picker
                    formControlName="titleColor"
                    [colors]="titleColors"
                    [label]="t('smartEnrollProjects.setup.ui.colors.title')"
                    [required]="true"
                    (colorChange)="markCustomOverride('titleColor')"
                ></swatch-picker>
                <swatch-picker
                    formControlName="textColor"
                    [colors]="textColors"
                    [label]="t('smartEnrollProjects.setup.ui.colors.text')"
                    [required]="true"
                    (colorChange)="markCustomOverride('textColor')"
                ></swatch-picker>
                <swatch-picker
                    formControlName="buttonColor"
                    [colors]="buttonColors"
                    [label]="t('smartEnrollProjects.setup.ui.colors.button')"
                    [required]="true"
                    (colorChange)="markCustomOverride('buttonColor')"
                ></swatch-picker>
                <swatch-picker
                    formControlName="buttonTextColor"
                    [colors]="buttonTextColors"
                    [label]="t('smartEnrollProjects.setup.ui.colors.buttonText')"
                    [required]="true"
                    (colorChange)="markCustomOverride('buttonTextColor')"
                ></swatch-picker>
                <swatch-picker
                    formControlName="backgroundColor"
                    [colors]="backgroundColors"
                    [label]="t('smartEnrollProjects.setup.ui.colors.background')"
                    [required]="true"
                    (colorChange)="markCustomOverride('backgroundColor')"
                ></swatch-picker>
                <swatch-picker
                    formControlName="imageBackgroundColor"
                    [colors]="imageBackgroundColors"
                    [label]="t('smartEnrollProjects.setup.ui.colors.imageBackground')"
                    [required]="true"
                    (colorChange)="markCustomOverride('imageBackgroundColor')"
                ></swatch-picker>
            </div>
        </section>
    </div>
</ng-container>
` }]
  }], null, { form: [{
    type: Input
  }], loading: [{
    type: Input
  }], saving: [{
    type: Input
  }], showFlowOrder: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SetupUserInterfaceComponent, { className: "SetupUserInterfaceComponent", filePath: "src/app/modules/smart-enroll/projects/setup/steps/user-interface/user-interface.component.ts", lineNumber: 58 });
})();

// src/app/modules/smart-enroll/projects/setup/setup-dev-sample-core.util.ts
var FALLBACK_ALLOWED_COUNTRIES = [
  "Canada",
  "Mexico",
  "Germany",
  "France",
  "Japan",
  "Brazil",
  "Andorra",
  "Ireland",
  "Spain",
  "Portugal"
];
var PROJECT_NAME_PREFIXES = ["Sandbox", "Smoke", "Local", "Preview", "Lab", "Scratch"];
var FIRST_NAMES = [
  "Alex",
  "Jordan",
  "Riley",
  "Morgan",
  "Casey",
  "Taylor",
  "Quinn",
  "Avery",
  "Jamie",
  "Parker"
];
var LAST_NAMES = [
  "Miller",
  "Nguyen",
  "Silva",
  "Martinez",
  "Okafor",
  "Chen",
  "Patel",
  "Klein",
  "Santos",
  "Murphy"
];
var STREETS = ["Oak Lane", "Maple Ave", "Cedar Blvd", "River Road", "Hillcrest Dr", "Bay Street"];
var CITY_NAMES = ["Denver", "Austin", "Portland", "Madrid", "Oslo", "Lyon", "Calgary", "Tampa"];
var DIAL_CODES = ["+1", "+34", "+44", "+49", "+33", "+52", "+507"];
function randomDigits(len) {
  return Array.from({ length: len }, () => Math.floor(Math.random() * 10).toString()).join("");
}
function randomTokenHex(byteLength) {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}
function randomChoice(xs) {
  return xs[Math.floor(Math.random() * xs.length)];
}
function pickUniqueRandom(pool, count) {
  if (count <= 0 || pool.length === 0)
    return [];
  if (pool.length <= count)
    return [...pool];
  const copy = [...pool];
  const out = [];
  while (out.length < count && copy.length > 0) {
    const i = Math.floor(Math.random() * copy.length);
    out.push(copy.splice(i, 1)[0]);
  }
  return out;
}
function luminanceOkForWhiteText(hex) {
  const x = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!x)
    return false;
  const n = Number.parseInt(x[1], 16);
  const r = n >> 16 & 255;
  const g = n >> 8 & 255;
  const b = n & 255;
  const y = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return y < 0.55;
}
function randomHexColor() {
  return `#${randomTokenHex(3)}`;
}
function randomAddressLine() {
  return `${100 + Number(randomDigits(2))} ${randomChoice(STREETS)}`;
}
function randomPostalCode() {
  return `${randomChoice(["A", "B", "C", "K", "V"])}${randomDigits(1)}${randomChoice(["A", "B", "C"])} ${randomDigits(3)}`;
}
function randomPersonName() {
  return `${randomChoice(FIRST_NAMES)} ${randomChoice(LAST_NAMES)}`;
}
function slugFromToken(token) {
  return token.slice(0, 12);
}
function resolveAllowedCountries(pool) {
  const usable = (pool ?? [...FALLBACK_ALLOWED_COUNTRIES]).filter((c) => !!c?.trim?.() && c !== "All" && c !== "World");
  const uniq = [...new Set(usable)];
  const pickCount = uniq.length <= 2 ? uniq.length : 2 + Math.floor(Math.random() * 2);
  const picks = pickUniqueRandom(uniq, pickCount);
  return picks.length > 0 ? picks : [...FALLBACK_ALLOWED_COUNTRIES].slice(0, 2);
}
function resolveDevSampleRedirectOrigin(redirectOrigin) {
  return typeof redirectOrigin === "string" && redirectOrigin.trim() ? redirectOrigin.trim().replace(/\/+$/, "") : "https://localhost:4201";
}
function randomChoiceCity() {
  return randomChoice(CITY_NAMES);
}

export {
  STRICT_URL_PATTERN,
  PERSON_NAME_PATTERN,
  CITY_NAME_PATTERN,
  ADDRESS_PATTERN,
  SetupUserInterfaceComponent,
  PROJECT_NAME_PREFIXES,
  DIAL_CODES,
  randomDigits,
  randomTokenHex,
  randomChoice,
  luminanceOkForWhiteText,
  randomHexColor,
  randomAddressLine,
  randomPostalCode,
  randomPersonName,
  slugFromToken,
  resolveAllowedCountries,
  resolveDevSampleRedirectOrigin,
  randomChoiceCity
};
//# sourceMappingURL=chunk-4RW2M72T.js.map
