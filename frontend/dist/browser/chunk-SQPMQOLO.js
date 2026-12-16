import {
  RETENTION_DURATION_PRESETS,
  RETENTION_TYPE_META,
  WEBHOOK_HOLD_MAX,
  WEBHOOK_HOLD_MIN,
  computeIsCustomized,
  defaultRetentionPolicy,
  faceImagesHeldUntilHold,
  setAllowManualDelete,
  setTypeRule,
  setWebhookHold,
  syncGlobalToGranular
} from "./chunk-5GYMX3MR.js";
import {
  MatSlideToggle,
  MatSlideToggleModule
} from "./chunk-FPQIH32V.js";
import {
  MatInputModule
} from "./chunk-J2FMUI47.js";
import {
  MatOption,
  MatSelect,
  MatSelectModule
} from "./chunk-7F66QTAM.js";
import {
  MatFormFieldModule
} from "./chunk-IA6ACO6P.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-QDSYXO72.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgModel,
  NumberValueAccessor
} from "./chunk-XSG62WKF.js";
import {
  TranslocoModule,
  TranslocoPipe
} from "./chunk-QWSFT3VT.js";
import {
  CommonModule,
  Component,
  EventEmitter,
  Input,
  NgClass,
  Output,
  setClassMetadata,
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
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction2,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-QFOMXKRG.js";

// src/app/core/data-retention/retention-policy-form.component.ts
var _c0 = (a0, a1) => ({ "border-primary-500 bg-primary-50/20 ring-2 ring-primary-500/20 dark:bg-primary-950/20": a0, "border-gray-200 hover:border-gray-300 hover:bg-stone-50/60 dark:border-gray-700 dark:hover:border-gray-600": a1 });
var _forTrack0 = ($index, $item) => $item.type;
var _forTrack1 = ($index, $item) => $item.value;
function RetentionPolicyFormComponent_For_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 27);
    \u0275\u0275listener("click", function RetentionPolicyFormComponent_For_13_Template_button_click_0_listener() {
      const mode_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setGlobalMode(mode_r2));
    });
    \u0275\u0275elementStart(1, "span", 28);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 29);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const mode_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(7, _c0, ctx_r2.current.mode === mode_r2, ctx_r2.current.mode !== mode_r2));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, ctx_r2.modeKey(mode_r2)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 5, ctx_r2.modeKey(mode_r2, true)), " ");
  }
}
function RetentionPolicyFormComponent_For_28_Conditional_12_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 37);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r7 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", ctx_r2.presetOptionValue(opt_r7.value));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, opt_r7.labelKey), " ");
  }
}
function RetentionPolicyFormComponent_For_28_Conditional_12_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 39)(1, "label", 35);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 22)(5, "input", 40);
    \u0275\u0275listener("ngModelChange", function RetentionPolicyFormComponent_For_28_Conditional_12_Conditional_8_Template_input_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r8);
      const row_r6 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setRetentionHours(row_r6.type, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 24);
    \u0275\u0275text(7, "h");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r6 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "settings.dataRetention.customHours"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ctx_r2.current.types[row_r6.type].retentionHours);
  }
}
function RetentionPolicyFormComponent_For_28_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 38)(1, "label", 35);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-select", 36);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275listener("selectionChange", function RetentionPolicyFormComponent_For_28_Conditional_12_Template_mat_select_selectionChange_4_listener($event) {
      \u0275\u0275restoreView(_r5);
      const row_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onDurationSelect(row_r6.type, $event.value));
    });
    \u0275\u0275repeaterCreate(6, RetentionPolicyFormComponent_For_28_Conditional_12_For_7_Template, 3, 4, "mat-option", 37, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, RetentionPolicyFormComponent_For_28_Conditional_12_Conditional_8_Template, 8, 4, "div", 39);
  }
  if (rf & 2) {
    const row_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, "settings.dataRetention.retentionDuration"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r2.getDurationValue(row_r6.type));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(5, 6, "settings.dataRetention.retentionDuration"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.durationPresets);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.isCustomDuration(row_r6.type) ? 8 : -1);
  }
}
function RetentionPolicyFormComponent_For_28_For_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 37);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const mode_r9 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", mode_r9);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, ctx_r2.modeKey(mode_r9)), " ");
  }
}
function RetentionPolicyFormComponent_For_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 30)(2, "div", 31);
    \u0275\u0275element(3, "mat-icon", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 18)(5, "p", 19);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 20);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 33);
    \u0275\u0275template(12, RetentionPolicyFormComponent_For_28_Conditional_12_Template, 9, 8);
    \u0275\u0275elementStart(13, "div", 34)(14, "label", 35);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "mat-select", 36);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275listener("selectionChange", function RetentionPolicyFormComponent_For_28_Template_mat_select_selectionChange_17_listener($event) {
      const row_r6 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setTypeMode(row_r6.type, $event.value));
    });
    \u0275\u0275repeaterCreate(19, RetentionPolicyFormComponent_For_28_For_20_Template, 3, 4, "mat-option", 37, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("svgIcon", row_r6.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 7, row_r6.titleKey));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 9, row_r6.descriptionKey));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.current.types[row_r6.type].mode === "store" ? 12 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 11, "settings.dataRetention.storageMode"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r2.current.types[row_r6.type].mode);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(18, 13, "settings.dataRetention.storageMode"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.modes);
  }
}
function RetentionPolicyFormComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 16);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "settings.dataRetention.faceNoneWarning"), " ");
  }
}
function RetentionPolicyFormComponent_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 16);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "settings.dataRetention.documentLivenessNoneNote"), " ");
  }
}
function RetentionPolicyFormComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 16);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "settings.dataRetention.ocrExtractionNoneNote"), " ");
  }
}
var RetentionPolicyFormComponent = class _RetentionPolicyFormComponent {
  constructor() {
    this.policy = null;
    this.policyChange = new EventEmitter();
    this.typeMeta = RETENTION_TYPE_META;
    this.holdMin = WEBHOOK_HOLD_MIN;
    this.holdMax = WEBHOOK_HOLD_MAX;
    this.modes = ["store", "ephemeral", "none"];
    this.durationPresets = RETENTION_DURATION_PRESETS;
    this.customDurationTypes = {};
  }
  /**
   * Returns the selected duration option for a type.
   * Matches a preset number or null (Indefinite).
   * If custom was selected or hours is not in the preset list, returns 'custom'.
   */
  getDurationValue(type) {
    if (this.customDurationTypes[type]) {
      return "custom";
    }
    const hours = this.current.types[type]?.retentionHours;
    if (hours === null || hours === void 0) {
      return "forever";
    }
    const match = this.durationPresets.find((p) => p.value === hours);
    return match ? match.value : "custom";
  }
  /**
   * True if custom hours input should be visible for this type.
   */
  isCustomDuration(type) {
    return this.getDurationValue(type) === "custom";
  }
  /**
   * Handles dropdown change for duration.
   */
  onDurationSelect(type, value) {
    if (value === "custom") {
      this.customDurationTypes[type] = true;
      const currentHours = this.current.types[type]?.retentionHours;
      if (!currentHours) {
        this.setRetentionHours(type, 72);
      }
    } else {
      this.customDurationTypes[type] = false;
      this.setRetentionHours(type, value === "forever" ? null : value);
    }
  }
  /** UI value for a preset option (`null` hours is exposed as the 'forever' sentinel). */
  presetOptionValue(value) {
    return value === null ? "forever" : value;
  }
  /** Policy shown in the template. */
  get current() {
    return this.policy ?? defaultRetentionPolicy();
  }
  /** True when a type mode differs from the baseline. */
  get customized() {
    return computeIsCustomized(this.current);
  }
  /** True when face images are `none`. The selfie stays until the hold ends, so comparison can run. */
  get faceHeldUntilHold() {
    return faceImagesHeldUntilHold(this.current);
  }
  /** True when document-presence photos are not uploaded. */
  get documentLivenessNotUploaded() {
    return this.current.types.documentLiveness?.mode === "none";
  }
  /** True when OCR extraction is set to none (immediate masking active). */
  get ocrExtractionNone() {
    return this.current.types.ocrExtraction?.mode === "none";
  }
  /**
   * Translation key for a mode name or its description.
   * @param mode - Store, ephemeral, or none.
   * @param description - When true, returns the longer explanation key.
   */
  modeKey(mode, description = false) {
    const name = mode === "store" ? "Store" : mode === "ephemeral" ? "Ephemeral" : "None";
    return `settings.dataRetention.mode${name}${description ? "Desc" : ""}`;
  }
  /**
   * Applies one mode to every enforced type.
   * @param mode - Store, ephemeral, or none.
   */
  setGlobalMode(mode) {
    this.policyChange.emit(syncGlobalToGranular(this.current, mode));
  }
  /**
   * Changes one type's mode. Store hours already entered on that type are kept.
   * @param type - Enforced type.
   * @param mode - New mode.
   */
  setTypeMode(type, mode) {
    const current = this.current.types[type];
    this.policyChange.emit(setTypeRule(this.current, type, { mode, retentionHours: current?.retentionHours }));
  }
  /**
   * Sets how many hours a `store` type is kept. Empty or invalid input means no limit.
   * @param type - Enforced type. Ignored unless that type is `store`.
   * @param raw - Input value.
   */
  setRetentionHours(type, raw) {
    const current = this.current.types[type];
    const parsed = raw === "" || raw === null ? null : Number(raw);
    this.policyChange.emit(setTypeRule(this.current, type, {
      mode: current?.mode ?? "store",
      retentionHours: parsed
    }));
  }
  /**
   * Sets the webhook hold. Values outside 24–72 are clamped.
   * @param raw - Input value.
   */
  setHold(raw) {
    this.policyChange.emit(setWebhookHold(this.current, raw));
  }
  /**
   * Sets whether administrators may call the manual erase endpoints.
   * @param allowed - Toggle value.
   */
  setManualDelete(allowed) {
    this.policyChange.emit(setAllowManualDelete(this.current, allowed));
  }
  static {
    this.\u0275fac = function RetentionPolicyFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _RetentionPolicyFormComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RetentionPolicyFormComponent, selectors: [["app-retention-policy-form"]], inputs: { policy: "policy" }, outputs: { policyChange: "policyChange" }, decls: 57, vars: 38, consts: [[1, "space-y-6"], [1, "rounded-2xl", "border", "border-gray-200", "bg-white", "p-6", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-800/60"], [1, "mb-5"], [1, "flex", "flex-wrap", "items-center", "gap-2.5"], ["svgIcon", "heroicons_outline:shield-check", 1, "text-primary-500"], [1, "text-base", "font-semibold", "text-gray-900", "dark:text-white"], [1, "mt-1", "text-xs", "text-gray-500", "dark:text-gray-400"], [1, "grid", "grid-cols-1", "gap-4", "md:grid-cols-3"], ["type", "button", 1, "flex", "flex-col", "justify-between", "rounded-2xl", "border", "p-5", "text-left", "transition-all", 3, "ngClass"], [1, "mb-5", "flex", "flex-wrap", "items-center", "gap-2.5"], ["svgIcon", "heroicons_outline:adjustments-horizontal", 1, "text-primary-500"], [1, "inline-flex", "items-center", "rounded-full", "border", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", 3, "ngClass"], [1, "mb-2", "text-xs", "text-gray-500", "dark:text-gray-400"], [1, "divide-y", "divide-gray-100", "dark:divide-gray-700"], [1, "flex", "flex-col", "gap-3", "py-4", "md:flex-row", "md:items-center", "md:justify-between"], [1, "text-xs", "text-gray-500", "dark:text-gray-400"], [1, "mt-3", "rounded-xl", "border", "border-sky-200", "bg-sky-50", "px-3", "py-2", "text-xs", "text-sky-950", "dark:border-sky-900/50", "dark:bg-sky-950/40", "dark:text-sky-100"], [1, "flex", "items-center", "justify-between", "gap-4", "rounded-2xl", "border", "border-gray-200", "bg-white", "p-6", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-800/60"], [1, "min-w-0"], [1, "text-sm", "font-medium", "text-gray-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "text-gray-500", "dark:text-gray-400"], [1, "flex", "flex-col", "gap-1", "w-28", "shrink-0"], [1, "relative", "flex", "items-center"], ["type", "number", 1, "retention-field__input", "pr-6", 3, "ngModelChange", "min", "max", "ngModel"], [1, "absolute", "right-2.5", "text-xs", "font-semibold", "text-gray-400", "pointer-events-none"], [1, "flex", "items-start", "justify-between", "gap-4", "rounded-2xl", "border", "border-gray-200", "bg-white", "p-6", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-800/60"], ["color", "primary", 3, "change", "checked"], ["type", "button", 1, "flex", "flex-col", "justify-between", "rounded-2xl", "border", "p-5", "text-left", "transition-all", 3, "click", "ngClass"], [1, "mb-2", "text-base", "font-semibold", "text-gray-900", "dark:text-white"], [1, "text-xs", "leading-relaxed", "text-gray-500", "dark:text-gray-400"], [1, "flex", "min-w-0", "items-start", "gap-3"], [1, "mt-0.5", "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", "bg-gray-100", "text-gray-600", "dark:bg-gray-700/60", "dark:text-gray-300"], [1, "icon-size-5", 3, "svgIcon"], [1, "flex", "shrink-0", "flex-wrap", "items-end", "gap-3"], [1, "flex", "flex-col", "gap-1", "w-40"], [1, "retention-field__label"], [1, "retention-field__select", 3, "selectionChange", "value"], [3, "value"], [1, "flex", "flex-col", "gap-1", "w-56"], [1, "flex", "flex-col", "gap-1", "w-24"], ["type", "number", "min", "1", 1, "retention-field__input", "pr-6", 3, "ngModelChange", "ngModel"]], template: function RetentionPolicyFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
        \u0275\u0275element(4, "mat-icon", 4);
        \u0275\u0275elementStart(5, "h3", 5);
        \u0275\u0275text(6);
        \u0275\u0275pipe(7, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "p", 6);
        \u0275\u0275text(9);
        \u0275\u0275pipe(10, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "div", 7);
        \u0275\u0275repeaterCreate(12, RetentionPolicyFormComponent_For_13_Template, 7, 10, "button", 8, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(14, "div", 1)(15, "div", 9);
        \u0275\u0275element(16, "mat-icon", 10);
        \u0275\u0275elementStart(17, "h3", 5);
        \u0275\u0275text(18);
        \u0275\u0275pipe(19, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "span", 11);
        \u0275\u0275text(21);
        \u0275\u0275pipe(22, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(23, "p", 12);
        \u0275\u0275text(24);
        \u0275\u0275pipe(25, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "div", 13);
        \u0275\u0275repeaterCreate(27, RetentionPolicyFormComponent_For_28_Template, 21, 15, "div", 14, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "p", 15);
        \u0275\u0275text(30);
        \u0275\u0275pipe(31, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275template(32, RetentionPolicyFormComponent_Conditional_32_Template, 3, 3, "p", 16)(33, RetentionPolicyFormComponent_Conditional_33_Template, 3, 3, "p", 16)(34, RetentionPolicyFormComponent_Conditional_34_Template, 3, 3, "p", 16);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(35, "div", 17)(36, "div", 18)(37, "p", 19);
        \u0275\u0275text(38);
        \u0275\u0275pipe(39, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(40, "p", 20);
        \u0275\u0275text(41);
        \u0275\u0275pipe(42, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(43, "div", 21)(44, "div", 22)(45, "input", 23);
        \u0275\u0275listener("ngModelChange", function RetentionPolicyFormComponent_Template_input_ngModelChange_45_listener($event) {
          return ctx.setHold($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(46, "span", 24);
        \u0275\u0275text(47, "h");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(48, "div", 25)(49, "div", 18)(50, "p", 19);
        \u0275\u0275text(51);
        \u0275\u0275pipe(52, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(53, "p", 20);
        \u0275\u0275text(54);
        \u0275\u0275pipe(55, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(56, "mat-slide-toggle", 26);
        \u0275\u0275listener("change", function RetentionPolicyFormComponent_Template_mat_slide_toggle_change_56_listener($event) {
          return ctx.setManualDelete($event.checked);
        });
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 18, "settings.dataRetention.globalModeTitle"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 20, "settings.dataRetention.globalModeDesc"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.modes);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 22, "settings.dataRetention.granularRulesTitle"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.customized ? "border-amber-200/60 bg-amber-50 text-amber-700 dark:border-amber-800/60 dark:bg-amber-950/60 dark:text-amber-300" : "border-emerald-200/60 bg-emerald-50 text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/60 dark:text-emerald-300");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(22, 24, ctx.customized ? "settings.dataRetention.granularCustomized" : "settings.dataRetention.granularSynced"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(25, 26, "settings.dataRetention.granularRulesDesc"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.typeMeta);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(31, 28, "settings.dataRetention.retentionHoursHint"));
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.faceHeldUntilHold ? 32 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.documentLivenessNotUploaded ? 33 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.ocrExtractionNone ? 34 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(39, 30, "settings.dataRetention.webhookHoldTitle"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(42, 32, "settings.dataRetention.webhookHoldDesc"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275property("min", ctx.holdMin)("max", ctx.holdMax)("ngModel", ctx.current.webhookHoldHours);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(52, 34, "settings.dataRetention.allowManualDeleteTitle"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(55, 36, "settings.dataRetention.allowManualDeleteDesc"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("checked", ctx.current.allowManualDelete);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      FormsModule,
      DefaultValueAccessor,
      NumberValueAccessor,
      NgControlStatus,
      MinValidator,
      MaxValidator,
      NgModel,
      MatFormFieldModule,
      MatIconModule,
      MatIcon,
      MatInputModule,
      MatSelectModule,
      MatSelect,
      MatOption,
      MatSlideToggleModule,
      MatSlideToggle,
      TranslocoModule,
      TranslocoPipe
    ], styles: ["\n\n.retention-field__label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.75rem;\n  font-weight: 500;\n  color: rgb(68, 64, 60);\n  line-height: 1rem;\n}\n.retention-field__select[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  width: 100%;\n  min-height: 2.5rem;\n  height: 2.5rem;\n  padding: 0 0.75rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(231, 229, 228);\n  background: #fff;\n  font-size: 0.875rem;\n  color: rgb(68, 64, 60);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);\n  cursor: pointer;\n  outline: none;\n  transition:\n    background-color 0.12s ease,\n    border-color 0.12s ease,\n    color 0.12s ease,\n    box-shadow 0.12s ease;\n}\n.retention-field__select[_ngcontent-%COMP%]:hover:not(.mat-select-disabled) {\n  border-color: rgb(214, 211, 209);\n  background: rgb(250, 250, 249);\n}\n.retention-field__select.mat-select-focused[_ngcontent-%COMP%], \n.retention-field__select[_ngcontent-%COMP%]:focus-visible {\n  border-color: rgb(12, 10, 9);\n  box-shadow: 0 0 0 2px #fff, 0 0 0 4px rgba(12, 10, 9, 0.15);\n}\n.retention-field__select[_ngcontent-%COMP%]     .mat-mdc-select-trigger {\n  display: inline-flex;\n  align-items: center;\n  justify-content: space-between;\n  width: 100%;\n  height: 100%;\n}\n.retention-field__select[_ngcontent-%COMP%]     .mat-mdc-select-value {\n  font-size: 0.875rem;\n  color: inherit;\n}\n.retention-field__select[_ngcontent-%COMP%]     .mat-mdc-select-arrow-wrapper {\n  transform: translateY(-1px);\n}\n.retention-field__select[_ngcontent-%COMP%]     .mat-mdc-select-arrow {\n  color: rgb(120, 113, 108);\n}\n.retention-field__input[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  min-height: 2.5rem;\n  height: 2.5rem;\n  padding: 0.35rem 0.75rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(231, 229, 228);\n  background: #fff;\n  font-size: 0.875rem;\n  color: rgb(68, 64, 60);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);\n  outline: none;\n  transition:\n    background-color 0.12s ease,\n    border-color 0.12s ease,\n    color 0.12s ease,\n    box-shadow 0.12s ease;\n}\n.retention-field__input[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: rgb(214, 211, 209);\n  background: rgb(250, 250, 249);\n}\n.retention-field__input[_ngcontent-%COMP%]:focus {\n  border-color: rgb(12, 10, 9);\n  box-shadow: 0 0 0 2px #fff, 0 0 0 4px rgba(12, 10, 9, 0.15);\n}\n.dark[_nghost-%COMP%]   .retention-field__label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .retention-field__label[_ngcontent-%COMP%] {\n  color: rgb(214, 211, 209);\n}\n.dark[_nghost-%COMP%]   .retention-field__select[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .retention-field__select[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .retention-field__input[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .retention-field__input[_ngcontent-%COMP%] {\n  border-color: rgb(55, 65, 81);\n  background: rgba(17, 24, 39, 0.6);\n  color: rgb(214, 211, 209);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);\n}\n.dark[_nghost-%COMP%]   .retention-field__select[_ngcontent-%COMP%]:hover:not(:disabled):not(.mat-select-disabled), .dark   [_nghost-%COMP%]   .retention-field__select[_ngcontent-%COMP%]:hover:not(:disabled):not(.mat-select-disabled), \n.dark[_nghost-%COMP%]   .retention-field__input[_ngcontent-%COMP%]:hover:not(:disabled):not(.mat-select-disabled), .dark   [_nghost-%COMP%]   .retention-field__input[_ngcontent-%COMP%]:hover:not(:disabled):not(.mat-select-disabled) {\n  border-color: rgb(75, 85, 99);\n  background: rgba(31, 41, 55, 0.6);\n}\n.dark[_nghost-%COMP%]   .retention-field__select.mat-select-focused[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .retention-field__select.mat-select-focused[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .retention-field__select[_ngcontent-%COMP%]:focus, .dark   [_nghost-%COMP%]   .retention-field__select[_ngcontent-%COMP%]:focus, \n.dark[_nghost-%COMP%]   .retention-field__input.mat-select-focused[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .retention-field__input.mat-select-focused[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .retention-field__input[_ngcontent-%COMP%]:focus, .dark   [_nghost-%COMP%]   .retention-field__input[_ngcontent-%COMP%]:focus {\n  border-color: #fff;\n  box-shadow: 0 0 0 2px rgb(17, 24, 39), 0 0 0 4px rgba(255, 255, 255, 0.2);\n}\n.dark[_nghost-%COMP%]   .retention-field__select[_ngcontent-%COMP%]     .mat-mdc-select-arrow, .dark   [_nghost-%COMP%]   .retention-field__select[_ngcontent-%COMP%]     .mat-mdc-select-arrow {\n  color: rgb(156, 163, 175);\n}\n/*# sourceMappingURL=retention-policy-form.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RetentionPolicyFormComponent, [{
    type: Component,
    args: [{ selector: "app-retention-policy-form", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatSelectModule,
      MatSlideToggleModule,
      TranslocoModule
    ], template: `<div class="space-y-6">
    <div class="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800/60">
        <div class="mb-5">
            <div class="flex flex-wrap items-center gap-2.5">
                <mat-icon class="text-primary-500" svgIcon="heroicons_outline:shield-check"></mat-icon>
                <h3 class="text-base font-semibold text-gray-900 dark:text-white">
                    {{ 'settings.dataRetention.globalModeTitle' | transloco }}
                </h3>
            </div>
            <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {{ 'settings.dataRetention.globalModeDesc' | transloco }}
            </p>
        </div>

        <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
            @for (mode of modes; track mode) {
                <button
                    type="button"
                    class="flex flex-col justify-between rounded-2xl border p-5 text-left transition-all"
                    [ngClass]="{
                        'border-primary-500 bg-primary-50/20 ring-2 ring-primary-500/20 dark:bg-primary-950/20': current.mode === mode,
                        'border-gray-200 hover:border-gray-300 hover:bg-stone-50/60 dark:border-gray-700 dark:hover:border-gray-600': current.mode !== mode
                    }"
                    (click)="setGlobalMode(mode)"
                >
                    <span class="mb-2 text-base font-semibold text-gray-900 dark:text-white">
                        {{ modeKey(mode) | transloco }}
                    </span>
                    <span class="text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                        {{ modeKey(mode, true) | transloco }}
                    </span>
                </button>
            }
        </div>
    </div>

    <div class="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800/60">
        <div class="mb-5 flex flex-wrap items-center gap-2.5">
            <mat-icon class="text-primary-500" svgIcon="heroicons_outline:adjustments-horizontal"></mat-icon>
            <h3 class="text-base font-semibold text-gray-900 dark:text-white">
                {{ 'settings.dataRetention.granularRulesTitle' | transloco }}
            </h3>
            <span
                class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                [ngClass]="customized
                    ? 'border-amber-200/60 bg-amber-50 text-amber-700 dark:border-amber-800/60 dark:bg-amber-950/60 dark:text-amber-300'
                    : 'border-emerald-200/60 bg-emerald-50 text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/60 dark:text-emerald-300'"
            >
                {{ (customized ? 'settings.dataRetention.granularCustomized' : 'settings.dataRetention.granularSynced') | transloco }}
            </span>
        </div>
        <p class="mb-2 text-xs text-gray-500 dark:text-gray-400">
            {{ 'settings.dataRetention.granularRulesDesc' | transloco }}
        </p>

        <div class="divide-y divide-gray-100 dark:divide-gray-700">
            @for (row of typeMeta; track row.type) {
                <div class="flex flex-col gap-3 py-4 md:flex-row md:items-center md:justify-between">
                    <div class="flex min-w-0 items-start gap-3">
                        <div class="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600 dark:bg-gray-700/60 dark:text-gray-300">
                            <mat-icon class="icon-size-5" [svgIcon]="row.icon"></mat-icon>
                        </div>
                        <div class="min-w-0">
                            <p class="text-sm font-medium text-gray-900 dark:text-white">{{ row.titleKey | transloco }}</p>
                            <p class="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{{ row.descriptionKey | transloco }}</p>
                        </div>
                    </div>
                    <div class="flex shrink-0 flex-wrap items-end gap-3">
                        @if (current.types[row.type].mode === 'store') {
                            <div class="flex flex-col gap-1 w-56">
                                <label class="retention-field__label">
                                    {{ 'settings.dataRetention.retentionDuration' | transloco }}
                                </label>
                                <mat-select
                                    class="retention-field__select"
                                    [value]="getDurationValue(row.type)"
                                    (selectionChange)="onDurationSelect(row.type, $event.value)"
                                    [attr.aria-label]="'settings.dataRetention.retentionDuration' | transloco"
                                >
                                    @for (opt of durationPresets; track opt.value) {
                                        <mat-option [value]="presetOptionValue(opt.value)">
                                            {{ opt.labelKey | transloco }}
                                        </mat-option>
                                    }
                                </mat-select>
                            </div>

                            @if (isCustomDuration(row.type)) {
                                <div class="flex flex-col gap-1 w-24">
                                    <label class="retention-field__label">
                                        {{ 'settings.dataRetention.customHours' | transloco }}
                                    </label>
                                    <div class="relative flex items-center">
                                        <input
                                            type="number"
                                            min="1"
                                            class="retention-field__input pr-6"
                                            [ngModel]="current.types[row.type].retentionHours"
                                            (ngModelChange)="setRetentionHours(row.type, $event)"
                                        />
                                        <span class="absolute right-2.5 text-xs font-semibold text-gray-400 pointer-events-none">h</span>
                                    </div>
                                </div>
                            }
                        }

                        <div class="flex flex-col gap-1 w-40">
                            <label class="retention-field__label">
                                {{ 'settings.dataRetention.storageMode' | transloco }}
                            </label>
                            <mat-select
                                class="retention-field__select"
                                [value]="current.types[row.type].mode"
                                (selectionChange)="setTypeMode(row.type, $event.value)"
                                [attr.aria-label]="'settings.dataRetention.storageMode' | transloco"
                            >
                                @for (mode of modes; track mode) {
                                    <mat-option [value]="mode">
                                        {{ modeKey(mode) | transloco }}
                                    </mat-option>
                                }
                            </mat-select>
                        </div>
                    </div>
                </div>
            }
        </div>
        <p class="text-xs text-gray-500 dark:text-gray-400">{{ 'settings.dataRetention.retentionHoursHint' | transloco }}</p>
        @if (faceHeldUntilHold) {
            <p class="mt-3 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-xs text-sky-950 dark:border-sky-900/50 dark:bg-sky-950/40 dark:text-sky-100">
                {{ 'settings.dataRetention.faceNoneWarning' | transloco }}
            </p>
        }
        @if (documentLivenessNotUploaded) {
            <p class="mt-3 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-xs text-sky-950 dark:border-sky-900/50 dark:bg-sky-950/40 dark:text-sky-100">
                {{ 'settings.dataRetention.documentLivenessNoneNote' | transloco }}
            </p>
        }
        @if (ocrExtractionNone) {
            <p class="mt-3 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-xs text-sky-950 dark:border-sky-900/50 dark:bg-sky-950/40 dark:text-sky-100">
                {{ 'settings.dataRetention.ocrExtractionNoneNote' | transloco }}
            </p>
        }
    </div>

    <div class="flex items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800/60">
        <div class="min-w-0">
            <p class="text-sm font-medium text-gray-900 dark:text-white">
                {{ 'settings.dataRetention.webhookHoldTitle' | transloco }}
            </p>
            <p class="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                {{ 'settings.dataRetention.webhookHoldDesc' | transloco }}
            </p>
        </div>
        <div class="flex flex-col gap-1 w-28 shrink-0">
            <div class="relative flex items-center">
                <input
                    type="number"
                    [min]="holdMin"
                    [max]="holdMax"
                    class="retention-field__input pr-6"
                    [ngModel]="current.webhookHoldHours"
                    (ngModelChange)="setHold($event)"
                />
                <span class="absolute right-2.5 text-xs font-semibold text-gray-400 pointer-events-none">h</span>
            </div>
        </div>
    </div>

    <div class="flex items-start justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800/60">
        <div class="min-w-0">
            <p class="text-sm font-medium text-gray-900 dark:text-white">
                {{ 'settings.dataRetention.allowManualDeleteTitle' | transloco }}
            </p>
            <p class="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                {{ 'settings.dataRetention.allowManualDeleteDesc' | transloco }}
            </p>
        </div>
        <mat-slide-toggle
            color="primary"
            [checked]="current.allowManualDelete"
            (change)="setManualDelete($event.checked)"
        ></mat-slide-toggle>
    </div>
</div>
`, styles: ["/* src/app/core/data-retention/retention-policy-form.component.scss */\n.retention-field__label {\n  display: block;\n  font-size: 0.75rem;\n  font-weight: 500;\n  color: rgb(68, 64, 60);\n  line-height: 1rem;\n}\n.retention-field__select {\n  display: inline-flex;\n  align-items: center;\n  width: 100%;\n  min-height: 2.5rem;\n  height: 2.5rem;\n  padding: 0 0.75rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(231, 229, 228);\n  background: #fff;\n  font-size: 0.875rem;\n  color: rgb(68, 64, 60);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);\n  cursor: pointer;\n  outline: none;\n  transition:\n    background-color 0.12s ease,\n    border-color 0.12s ease,\n    color 0.12s ease,\n    box-shadow 0.12s ease;\n}\n.retention-field__select:hover:not(.mat-select-disabled) {\n  border-color: rgb(214, 211, 209);\n  background: rgb(250, 250, 249);\n}\n.retention-field__select.mat-select-focused,\n.retention-field__select:focus-visible {\n  border-color: rgb(12, 10, 9);\n  box-shadow: 0 0 0 2px #fff, 0 0 0 4px rgba(12, 10, 9, 0.15);\n}\n.retention-field__select ::ng-deep .mat-mdc-select-trigger {\n  display: inline-flex;\n  align-items: center;\n  justify-content: space-between;\n  width: 100%;\n  height: 100%;\n}\n.retention-field__select ::ng-deep .mat-mdc-select-value {\n  font-size: 0.875rem;\n  color: inherit;\n}\n.retention-field__select ::ng-deep .mat-mdc-select-arrow-wrapper {\n  transform: translateY(-1px);\n}\n.retention-field__select ::ng-deep .mat-mdc-select-arrow {\n  color: rgb(120, 113, 108);\n}\n.retention-field__input {\n  display: block;\n  width: 100%;\n  min-height: 2.5rem;\n  height: 2.5rem;\n  padding: 0.35rem 0.75rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(231, 229, 228);\n  background: #fff;\n  font-size: 0.875rem;\n  color: rgb(68, 64, 60);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);\n  outline: none;\n  transition:\n    background-color 0.12s ease,\n    border-color 0.12s ease,\n    color 0.12s ease,\n    box-shadow 0.12s ease;\n}\n.retention-field__input:hover:not(:disabled) {\n  border-color: rgb(214, 211, 209);\n  background: rgb(250, 250, 249);\n}\n.retention-field__input:focus {\n  border-color: rgb(12, 10, 9);\n  box-shadow: 0 0 0 2px #fff, 0 0 0 4px rgba(12, 10, 9, 0.15);\n}\n:host-context(.dark) .retention-field__label {\n  color: rgb(214, 211, 209);\n}\n:host-context(.dark) .retention-field__select,\n:host-context(.dark) .retention-field__input {\n  border-color: rgb(55, 65, 81);\n  background: rgba(17, 24, 39, 0.6);\n  color: rgb(214, 211, 209);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);\n}\n:host-context(.dark) .retention-field__select:hover:not(:disabled):not(.mat-select-disabled),\n:host-context(.dark) .retention-field__input:hover:not(:disabled):not(.mat-select-disabled) {\n  border-color: rgb(75, 85, 99);\n  background: rgba(31, 41, 55, 0.6);\n}\n:host-context(.dark) .retention-field__select.mat-select-focused,\n:host-context(.dark) .retention-field__select:focus,\n:host-context(.dark) .retention-field__input.mat-select-focused,\n:host-context(.dark) .retention-field__input:focus {\n  border-color: #fff;\n  box-shadow: 0 0 0 2px rgb(17, 24, 39), 0 0 0 4px rgba(255, 255, 255, 0.2);\n}\n:host-context(.dark) .retention-field__select ::ng-deep .mat-mdc-select-arrow {\n  color: rgb(156, 163, 175);\n}\n/*# sourceMappingURL=retention-policy-form.component.css.map */\n"] }]
  }], null, { policy: [{
    type: Input
  }], policyChange: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RetentionPolicyFormComponent, { className: "RetentionPolicyFormComponent", filePath: "src/app/core/data-retention/retention-policy-form.component.ts", lineNumber: 51 });
})();

export {
  RetentionPolicyFormComponent
};
//# sourceMappingURL=chunk-SQPMQOLO.js.map
