import {
  SmartEnrollProjectsService,
  isActiveUserHumanId,
  matchesEnrollModeFilter,
  pickPrimaryEnrollFlow,
  resolveEnrollModeBadge
} from "./chunk-NEYNF4OT.js";
import {
  daysUntilReset,
  overageCount,
  remaining,
  usagePercent,
  usageTone
} from "./chunk-2VZFS2JK.js";
import {
  VERIFY_STYLE_LABELS,
  enrollmentSegment,
  readEnrollmentClient,
  readVerifyStyle
} from "./chunk-56U3HFSP.js";
import {
  isIncompleteSmartAccessWizard,
  resumeStepIndex
} from "./chunk-H3FBMRRA.js";
import {
  UnifiedCreditChipComponent
} from "./chunk-H2MJK6SS.js";
import {
  extractBillingGuardError,
  hasActiveUnmigratedLegacyPlan
} from "./chunk-SXOKGPQ7.js";
import {
  AuthRequiredGateService
} from "./chunk-56BHLORC.js";
import {
  Clipboard,
  ClipboardModule
} from "./chunk-MBSBNVYK.js";
import {
  OnboardingService
} from "./chunk-4OQALQ5Z.js";
import {
  MatDivider,
  MatDividerModule
} from "./chunk-OGSXOHSK.js";
import {
  MatSlideToggle,
  MatSlideToggleModule
} from "./chunk-NFH7LBMG.js";
import {
  docsPageUrl
} from "./chunk-SXAORLFX.js";
import {
  DateTime
} from "./chunk-6QCC24DR.js";
import "./chunk-2CBYOEVB.js";
import {
  TeamFilterSelectComponent,
  extractProjectTeam
} from "./chunk-UZJNZTZO.js";
import {
  MatMenu,
  MatMenuItem,
  MatMenuModule,
  MatMenuTrigger
} from "./chunk-JEW63HMO.js";
import "./chunk-QNPQGPNL.js";
import "./chunk-RSNAJTRJ.js";
import "./chunk-SMAPNJYI.js";
import "./chunk-263XHUXA.js";
import "./chunk-V5O5XDRI.js";
import "./chunk-RA3CX753.js";
import "./chunk-4XNUWOE4.js";
import "./chunk-WF4LQYBZ.js";
import "./chunk-LIVZONM4.js";
import "./chunk-KIDCOZ6S.js";
import "./chunk-XS3YI2SQ.js";
import "./chunk-LQZIFUC2.js";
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
import "./chunk-YVHMLHMU.js";
import "./chunk-DWI6MM5S.js";
import "./chunk-4RMNSJRL.js";
import {
  StaffPermissionService
} from "./chunk-Y3TYLV2M.js";
import "./chunk-3TKOBACE.js";
import "./chunk-M3252ONK.js";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogContent,
  MatDialogModule,
  MatDialogRef,
  MatDialogTitle
} from "./chunk-Q6MQA5OI.js";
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
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  MaxLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  PatternValidator,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-2WYJ6R7E.js";
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
} from "./chunk-MTVFKSFA.js";
import {
  Router,
  RouterLink,
  RouterModule
} from "./chunk-6EMV4K5Y.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  DecimalPipe,
  Inject,
  Input,
  NgClass,
  NgIf,
  ViewEncapsulation,
  catchError,
  computed,
  forkJoin,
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
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵreadContextLet,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstoreLet,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-ZLFIHVQ6.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/projects/legacy-quota/usage-quota-bar.component.ts
var _c0 = (a0, a1) => ({ used: a0, limit: a1 });
var _c1 = (a0) => ({ count: a0 });
function UsageQuotaBarComponent_ng_container_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "smartenroll.plans.usage.over", \u0275\u0275pureFunction1(4, _c1, ctx_r0.over)), " ");
  }
}
function UsageQuotaBarComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, "smartenroll.plans.usage.left", \u0275\u0275pureFunction1(4, _c1, ctx_r0.left)), " ");
  }
}
var UsageQuotaBarComponent = class _UsageQuotaBarComponent {
  constructor() {
    this.used = 0;
    this.limit = 0;
    this.label = "";
  }
  get percent() {
    return usagePercent(this.used, this.limit);
  }
  get left() {
    return remaining(this.used, this.limit);
  }
  get over() {
    return overageCount(this.used, this.limit);
  }
  get tone() {
    return usageTone(this.used, this.limit);
  }
  static {
    this.\u0275fac = function UsageQuotaBarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UsageQuotaBarComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UsageQuotaBarComponent, selectors: [["usage-quota-bar"]], inputs: { used: "used", limit: "limit", label: "label" }, decls: 13, vars: 14, consts: [["leftTpl", ""], [1, "usage-bar"], [1, "usage-bar__meta"], [1, "usage-bar__label", "dark:!text-slate-50"], [1, "usage-bar__counts", "dark:!text-slate-400"], ["role", "progressbar", "aria-valuemin", "0", "aria-valuemax", "100", 1, "usage-bar__track", "dark:!bg-white/10"], [1, "usage-bar__fill"], [1, "usage-bar__caption"], [4, "ngIf", "ngIfElse"]], template: function UsageQuotaBarComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "span", 3);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "span", 4);
        \u0275\u0275text(5);
        \u0275\u0275pipe(6, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "div", 5);
        \u0275\u0275element(8, "div", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "p", 7);
        \u0275\u0275template(10, UsageQuotaBarComponent_ng_container_10_Template, 3, 6, "ng-container", 8)(11, UsageQuotaBarComponent_ng_template_11_Template, 2, 6, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        const leftTpl_r2 = \u0275\u0275reference(12);
        \u0275\u0275attribute("data-tone", ctx.tone);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.label);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(6, 8, "smartenroll.plans.usage.used_of", \u0275\u0275pureFunction2(11, _c0, ctx.used, ctx.limit)), " ");
        \u0275\u0275advance(2);
        \u0275\u0275attribute("aria-valuenow", ctx.percent);
        \u0275\u0275advance();
        \u0275\u0275styleProp("width", ctx.percent, "%");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.over > 0)("ngIfElse", leftTpl_r2);
      }
    }, dependencies: [CommonModule, NgIf, TranslocoModule, TranslocoPipe], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.usage-bar[_ngcontent-%COMP%] {\n  padding: 4px 0;\n}\n.usage-bar__meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 6px;\n}\n.usage-bar__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: #0f0f2d;\n}\n.usage-bar__counts[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #6b7280;\n  font-variant-numeric: tabular-nums;\n}\n.usage-bar__track[_ngcontent-%COMP%] {\n  height: 8px;\n  border-radius: 999px;\n  background: #e5e7eb;\n  overflow: hidden;\n}\n.usage-bar__fill[_ngcontent-%COMP%] {\n  height: 100%;\n  border-radius: inherit;\n  background: #059669;\n  transition: width 0.35s ease;\n}\n.usage-bar[data-tone=warn][_ngcontent-%COMP%]   .usage-bar__fill[_ngcontent-%COMP%] {\n  background: #d97706;\n}\n.usage-bar[data-tone=alert][_ngcontent-%COMP%]   .usage-bar__fill[_ngcontent-%COMP%] {\n  background: #dc2626;\n}\n.usage-bar__caption[_ngcontent-%COMP%] {\n  margin: 6px 0 0;\n  font-size: 12px;\n  font-weight: 600;\n  color: #059669;\n}\n.usage-bar[data-tone=warn][_ngcontent-%COMP%]   .usage-bar__caption[_ngcontent-%COMP%] {\n  color: #d97706;\n}\n.usage-bar[data-tone=alert][_ngcontent-%COMP%]   .usage-bar__caption[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n.dark[_nghost-%COMP%]   .usage-bar__label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-bar__label[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .usage-bar__counts[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-bar__counts[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .usage-bar__track[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-bar__track[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.1);\n}\n.dark[_nghost-%COMP%]   .usage-bar__caption[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-bar__caption[_ngcontent-%COMP%] {\n  color: #34d399;\n}\n.dark[_nghost-%COMP%]   .usage-bar[data-tone=warn][_ngcontent-%COMP%]   .usage-bar__caption[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-bar[data-tone=warn][_ngcontent-%COMP%]   .usage-bar__caption[_ngcontent-%COMP%] {\n  color: #fbbf24;\n}\n.dark[_nghost-%COMP%]   .usage-bar[data-tone=alert][_ngcontent-%COMP%]   .usage-bar__caption[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-bar[data-tone=alert][_ngcontent-%COMP%]   .usage-bar__caption[_ngcontent-%COMP%] {\n  color: #f87171;\n}\n/*# sourceMappingURL=usage-quota-bar.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UsageQuotaBarComponent, [{
    type: Component,
    args: [{ selector: "usage-quota-bar", standalone: true, imports: [CommonModule, TranslocoModule], template: '<div class="usage-bar" [attr.data-tone]="tone">\n    <div class="usage-bar__meta">\n        <span class="usage-bar__label dark:!text-slate-50">{{ label }}</span>\n        <span class="usage-bar__counts dark:!text-slate-400">\n            {{ "smartenroll.plans.usage.used_of" | transloco: { used: used, limit: limit } }}\n        </span>\n    </div>\n    <div\n        class="usage-bar__track dark:!bg-white/10"\n        role="progressbar"\n        [attr.aria-valuenow]="percent"\n        aria-valuemin="0"\n        aria-valuemax="100"\n    >\n        <div class="usage-bar__fill" [style.width.%]="percent"></div>\n    </div>\n    <p class="usage-bar__caption">\n        <ng-container *ngIf="over > 0; else leftTpl">\n            {{ "smartenroll.plans.usage.over" | transloco: { count: over } }}\n        </ng-container>\n        <ng-template #leftTpl>\n            {{ "smartenroll.plans.usage.left" | transloco: { count: left } }}\n        </ng-template>\n    </p>\n</div>\n', styles: ["/* src/app/modules/smart-enroll/projects/legacy-quota/usage-quota-bar.component.scss */\n:host {\n  display: block;\n}\n.usage-bar {\n  padding: 4px 0;\n}\n.usage-bar__meta {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 6px;\n}\n.usage-bar__label {\n  font-size: 13px;\n  font-weight: 600;\n  color: #0f0f2d;\n}\n.usage-bar__counts {\n  font-size: 12px;\n  color: #6b7280;\n  font-variant-numeric: tabular-nums;\n}\n.usage-bar__track {\n  height: 8px;\n  border-radius: 999px;\n  background: #e5e7eb;\n  overflow: hidden;\n}\n.usage-bar__fill {\n  height: 100%;\n  border-radius: inherit;\n  background: #059669;\n  transition: width 0.35s ease;\n}\n.usage-bar[data-tone=warn] .usage-bar__fill {\n  background: #d97706;\n}\n.usage-bar[data-tone=alert] .usage-bar__fill {\n  background: #dc2626;\n}\n.usage-bar__caption {\n  margin: 6px 0 0;\n  font-size: 12px;\n  font-weight: 600;\n  color: #059669;\n}\n.usage-bar[data-tone=warn] .usage-bar__caption {\n  color: #d97706;\n}\n.usage-bar[data-tone=alert] .usage-bar__caption {\n  color: #dc2626;\n}\n:host-context(.dark) .usage-bar__label {\n  color: #f8fafc;\n}\n:host-context(.dark) .usage-bar__counts {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .usage-bar__track {\n  background: rgba(255, 255, 255, 0.1);\n}\n:host-context(.dark) .usage-bar__caption {\n  color: #34d399;\n}\n:host-context(.dark) .usage-bar[data-tone=warn] .usage-bar__caption {\n  color: #fbbf24;\n}\n:host-context(.dark) .usage-bar[data-tone=alert] .usage-bar__caption {\n  color: #f87171;\n}\n/*# sourceMappingURL=usage-quota-bar.component.css.map */\n"] }]
  }], null, { used: [{
    type: Input,
    args: [{ required: true }]
  }], limit: [{
    type: Input,
    args: [{ required: true }]
  }], label: [{
    type: Input,
    args: [{ required: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UsageQuotaBarComponent, { className: "UsageQuotaBarComponent", filePath: "src/app/modules/smart-enroll/projects/legacy-quota/usage-quota-bar.component.ts", lineNumber: 13 });
})();

// src/app/modules/smart-enroll/projects/legacy-quota/usage-quota-gauge.component.ts
var _c02 = (a0) => ({ count: a0 });
function UsageQuotaGaugeComponent_ng_container_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "smartenroll.plans.usage.over", \u0275\u0275pureFunction1(4, _c02, ctx_r0.over)), " ");
  }
}
function UsageQuotaGaugeComponent_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, "smartenroll.plans.usage.left", \u0275\u0275pureFunction1(4, _c02, ctx_r0.left)), " ");
  }
}
function UsageQuotaGaugeComponent_p_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.hint);
  }
}
var UsageQuotaGaugeComponent = class _UsageQuotaGaugeComponent {
  constructor() {
    this.used = 0;
    this.limit = 0;
    this.label = "";
    this.hint = "";
  }
  get percent() {
    return usagePercent(this.used, this.limit);
  }
  get left() {
    return remaining(this.used, this.limit);
  }
  get over() {
    return overageCount(this.used, this.limit);
  }
  get tone() {
    return usageTone(this.used, this.limit);
  }
  get dashArray() {
    return `${this.percent} 100`;
  }
  static {
    this.\u0275fac = function UsageQuotaGaugeComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UsageQuotaGaugeComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UsageQuotaGaugeComponent, selectors: [["usage-quota-gauge"]], inputs: { used: "used", limit: "limit", label: "label", hint: "hint" }, decls: 21, vars: 13, consts: [["leftTpl", ""], [1, "usage-gauge", "dark:!border-white/10", "dark:!bg-white/5"], [1, "usage-gauge__label", "dark:!text-slate-50"], [1, "usage-gauge__dial"], ["viewBox", "0 0 200 118", "role", "img", 1, "usage-gauge__svg"], ["pathLength", "100", "d", "M 24 100 A 76 76 0 0 1 176 100", 1, "usage-gauge__track", "dark:!stroke-white/20"], ["pathLength", "100", "d", "M 24 100 A 76 76 0 0 1 176 100", 1, "usage-gauge__fill"], [1, "usage-gauge__center"], [1, "usage-gauge__used", "dark:!text-slate-50"], [1, "usage-gauge__sep", "dark:!text-slate-400"], [1, "usage-gauge__limit", "dark:!text-slate-400"], [1, "usage-gauge__caption"], [4, "ngIf", "ngIfElse"], ["class", "usage-gauge__hint dark:!text-slate-400", 4, "ngIf"], [1, "usage-gauge__hint", "dark:!text-slate-400"]], template: function UsageQuotaGaugeComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "p", 2);
        \u0275\u0275text(2);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "div", 3);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(4, "svg", 4);
        \u0275\u0275element(5, "path", 5)(6, "path", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(7, "div", 7)(8, "span", 8);
        \u0275\u0275text(9);
        \u0275\u0275pipe(10, "number");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "span", 9);
        \u0275\u0275text(12, "/");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "span", 10);
        \u0275\u0275text(14);
        \u0275\u0275pipe(15, "number");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(16, "p", 11);
        \u0275\u0275template(17, UsageQuotaGaugeComponent_ng_container_17_Template, 3, 6, "ng-container", 12)(18, UsageQuotaGaugeComponent_ng_template_18_Template, 2, 6, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
        \u0275\u0275template(20, UsageQuotaGaugeComponent_p_20_Template, 2, 1, "p", 13);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const leftTpl_r2 = \u0275\u0275reference(19);
        \u0275\u0275attribute("data-tone", ctx.tone);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.label);
        \u0275\u0275advance(2);
        \u0275\u0275attribute("aria-label", ctx.label);
        \u0275\u0275advance(2);
        \u0275\u0275attribute("stroke-dasharray", ctx.dashArray);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 9, ctx.used));
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 11, ctx.limit));
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.over > 0)("ngIfElse", leftTpl_r2);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.hint);
      }
    }, dependencies: [CommonModule, NgIf, DecimalPipe, TranslocoModule, TranslocoPipe], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.usage-gauge[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e5e7eb;\n  border-radius: 12px;\n  padding: 16px 12px 14px;\n  text-align: center;\n}\n.usage-gauge__label[_ngcontent-%COMP%] {\n  margin: 0 0 4px;\n  font-size: 13px;\n  font-weight: 600;\n  color: #0f0f2d;\n}\n.usage-gauge__dial[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  max-width: 220px;\n  margin: 0 auto;\n}\n.usage-gauge__svg[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: auto;\n}\n.usage-gauge__track[_ngcontent-%COMP%], \n.usage-gauge__fill[_ngcontent-%COMP%] {\n  fill: none;\n  stroke-width: 14;\n  stroke-linecap: round;\n}\n.usage-gauge__track[_ngcontent-%COMP%] {\n  stroke: #e5e7eb;\n}\n.usage-gauge__fill[_ngcontent-%COMP%] {\n  stroke: #059669;\n  transition: stroke-dasharray 0.35s ease;\n}\n.usage-gauge[data-tone=warn][_ngcontent-%COMP%]   .usage-gauge__fill[_ngcontent-%COMP%] {\n  stroke: #d97706;\n}\n.usage-gauge[data-tone=alert][_ngcontent-%COMP%]   .usage-gauge__fill[_ngcontent-%COMP%] {\n  stroke: #dc2626;\n}\n.usage-gauge__center[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: 8px;\n  display: flex;\n  align-items: baseline;\n  justify-content: center;\n  gap: 4px;\n  font-variant-numeric: tabular-nums;\n}\n.usage-gauge__used[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 700;\n  color: #0f0f2d;\n  letter-spacing: -0.03em;\n}\n.usage-gauge__sep[_ngcontent-%COMP%], \n.usage-gauge__limit[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 600;\n  color: #6b7280;\n}\n.usage-gauge__caption[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  font-size: 13px;\n  font-weight: 600;\n  color: #059669;\n}\n.usage-gauge[data-tone=warn][_ngcontent-%COMP%]   .usage-gauge__caption[_ngcontent-%COMP%] {\n  color: #d97706;\n}\n.usage-gauge[data-tone=alert][_ngcontent-%COMP%]   .usage-gauge__caption[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n.usage-gauge__hint[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  font-size: 11px;\n  color: #6b7280;\n}\n.dark[_nghost-%COMP%]   .usage-gauge[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-gauge[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.04);\n  border-color: rgba(255, 255, 255, 0.1);\n}\n.dark[_nghost-%COMP%]   .usage-gauge__label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-gauge__label[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .usage-gauge__used[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-gauge__used[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .usage-gauge__sep[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-gauge__sep[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .usage-gauge__limit[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-gauge__limit[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .usage-gauge__hint[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-gauge__hint[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .usage-gauge__track[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-gauge__track[_ngcontent-%COMP%] {\n  stroke: rgba(255, 255, 255, 0.12);\n}\n.dark[_nghost-%COMP%]   .usage-gauge__caption[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-gauge__caption[_ngcontent-%COMP%] {\n  color: #34d399;\n}\n.dark[_nghost-%COMP%]   .usage-gauge[data-tone=warn][_ngcontent-%COMP%]   .usage-gauge__caption[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-gauge[data-tone=warn][_ngcontent-%COMP%]   .usage-gauge__caption[_ngcontent-%COMP%] {\n  color: #fbbf24;\n}\n.dark[_nghost-%COMP%]   .usage-gauge[data-tone=alert][_ngcontent-%COMP%]   .usage-gauge__caption[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-gauge[data-tone=alert][_ngcontent-%COMP%]   .usage-gauge__caption[_ngcontent-%COMP%] {\n  color: #f87171;\n}\n/*# sourceMappingURL=usage-quota-gauge.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UsageQuotaGaugeComponent, [{
    type: Component,
    args: [{ selector: "usage-quota-gauge", standalone: true, imports: [CommonModule, TranslocoModule], template: '<div class="usage-gauge dark:!border-white/10 dark:!bg-white/5" [attr.data-tone]="tone">\n    <p class="usage-gauge__label dark:!text-slate-50">{{ label }}</p>\n    <div class="usage-gauge__dial">\n        <svg class="usage-gauge__svg" viewBox="0 0 200 118" role="img" [attr.aria-label]="label">\n            <path\n                class="usage-gauge__track dark:!stroke-white/20"\n                pathLength="100"\n                d="M 24 100 A 76 76 0 0 1 176 100"\n            />\n            <path\n                class="usage-gauge__fill"\n                pathLength="100"\n                [attr.stroke-dasharray]="dashArray"\n                d="M 24 100 A 76 76 0 0 1 176 100"\n            />\n        </svg>\n        <div class="usage-gauge__center">\n            <span class="usage-gauge__used dark:!text-slate-50">{{ used | number }}</span>\n            <span class="usage-gauge__sep dark:!text-slate-400">/</span>\n            <span class="usage-gauge__limit dark:!text-slate-400">{{ limit | number }}</span>\n        </div>\n    </div>\n    <p class="usage-gauge__caption">\n        <ng-container *ngIf="over > 0; else leftTpl">\n            {{ "smartenroll.plans.usage.over" | transloco: { count: over } }}\n        </ng-container>\n        <ng-template #leftTpl>\n            {{ "smartenroll.plans.usage.left" | transloco: { count: left } }}\n        </ng-template>\n    </p>\n    <p *ngIf="hint" class="usage-gauge__hint dark:!text-slate-400">{{ hint }}</p>\n</div>\n', styles: ["/* src/app/modules/smart-enroll/projects/legacy-quota/usage-quota-gauge.component.scss */\n:host {\n  display: block;\n}\n.usage-gauge {\n  background: #ffffff;\n  border: 1px solid #e5e7eb;\n  border-radius: 12px;\n  padding: 16px 12px 14px;\n  text-align: center;\n}\n.usage-gauge__label {\n  margin: 0 0 4px;\n  font-size: 13px;\n  font-weight: 600;\n  color: #0f0f2d;\n}\n.usage-gauge__dial {\n  position: relative;\n  width: 100%;\n  max-width: 220px;\n  margin: 0 auto;\n}\n.usage-gauge__svg {\n  display: block;\n  width: 100%;\n  height: auto;\n}\n.usage-gauge__track,\n.usage-gauge__fill {\n  fill: none;\n  stroke-width: 14;\n  stroke-linecap: round;\n}\n.usage-gauge__track {\n  stroke: #e5e7eb;\n}\n.usage-gauge__fill {\n  stroke: #059669;\n  transition: stroke-dasharray 0.35s ease;\n}\n.usage-gauge[data-tone=warn] .usage-gauge__fill {\n  stroke: #d97706;\n}\n.usage-gauge[data-tone=alert] .usage-gauge__fill {\n  stroke: #dc2626;\n}\n.usage-gauge__center {\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: 8px;\n  display: flex;\n  align-items: baseline;\n  justify-content: center;\n  gap: 4px;\n  font-variant-numeric: tabular-nums;\n}\n.usage-gauge__used {\n  font-size: 22px;\n  font-weight: 700;\n  color: #0f0f2d;\n  letter-spacing: -0.03em;\n}\n.usage-gauge__sep,\n.usage-gauge__limit {\n  font-size: 15px;\n  font-weight: 600;\n  color: #6b7280;\n}\n.usage-gauge__caption {\n  margin: 4px 0 0;\n  font-size: 13px;\n  font-weight: 600;\n  color: #059669;\n}\n.usage-gauge[data-tone=warn] .usage-gauge__caption {\n  color: #d97706;\n}\n.usage-gauge[data-tone=alert] .usage-gauge__caption {\n  color: #dc2626;\n}\n.usage-gauge__hint {\n  margin: 4px 0 0;\n  font-size: 11px;\n  color: #6b7280;\n}\n:host-context(.dark) .usage-gauge {\n  background: rgba(255, 255, 255, 0.04);\n  border-color: rgba(255, 255, 255, 0.1);\n}\n:host-context(.dark) .usage-gauge__label,\n:host-context(.dark) .usage-gauge__used {\n  color: #f8fafc;\n}\n:host-context(.dark) .usage-gauge__sep,\n:host-context(.dark) .usage-gauge__limit,\n:host-context(.dark) .usage-gauge__hint {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .usage-gauge__track {\n  stroke: rgba(255, 255, 255, 0.12);\n}\n:host-context(.dark) .usage-gauge__caption {\n  color: #34d399;\n}\n:host-context(.dark) .usage-gauge[data-tone=warn] .usage-gauge__caption {\n  color: #fbbf24;\n}\n:host-context(.dark) .usage-gauge[data-tone=alert] .usage-gauge__caption {\n  color: #f87171;\n}\n/*# sourceMappingURL=usage-quota-gauge.component.css.map */\n"] }]
  }], null, { used: [{
    type: Input,
    args: [{ required: true }]
  }], limit: [{
    type: Input,
    args: [{ required: true }]
  }], label: [{
    type: Input,
    args: [{ required: true }]
  }], hint: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UsageQuotaGaugeComponent, { className: "UsageQuotaGaugeComponent", filePath: "src/app/modules/smart-enroll/projects/legacy-quota/usage-quota-gauge.component.ts", lineNumber: 13 });
})();

// src/app/modules/smart-enroll/projects/legacy-quota/usage-quota-preview.component.ts
var _c03 = () => ({ focus: "smart-enroll" });
var _c12 = (a0) => ({ count: a0 });
var _c2 = (a0) => ({ days: a0 });
function UsageQuotaPreviewComponent_div_0_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "span", 11);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 12);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 13);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 14);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r1 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r1("smartenroll.plans.usage.example"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r1("smartenroll.plans.usage.unlock_title", \u0275\u0275pureFunction1(4, _c12, ctx_r1.unlockCount)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r1("smartenroll.plans.usage.unlock_body"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r1("smartenroll.plans.usage.resets_monthly"));
  }
}
function UsageQuotaPreviewComponent_div_0_ng_template_3_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r1 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r1("smartenroll.plans.usage.resets_today"), " ");
  }
}
function UsageQuotaPreviewComponent_div_0_ng_template_3_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r1 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r1("smartenroll.plans.usage.resets_in_one"), " ");
  }
}
function UsageQuotaPreviewComponent_div_0_ng_template_3_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r1 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r1("smartenroll.plans.usage.resets_in", \u0275\u0275pureFunction1(1, _c2, ctx_r1.daysLeft)), " ");
  }
}
function UsageQuotaPreviewComponent_div_0_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 14);
    \u0275\u0275template(3, UsageQuotaPreviewComponent_div_0_ng_template_3_ng_container_3_Template, 2, 1, "ng-container", 16)(4, UsageQuotaPreviewComponent_div_0_ng_template_3_ng_container_4_Template, 2, 1, "ng-container", 16)(5, UsageQuotaPreviewComponent_div_0_ng_template_3_ng_container_5_Template, 2, 3, "ng-container", 16);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r1 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r1("smartenroll.plans.usage.title"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.daysLeft === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.daysLeft === 1);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.daysLeft > 1);
  }
}
function UsageQuotaPreviewComponent_div_0_usage_quota_bar_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "usage-quota-bar", 6);
  }
  if (rf & 2) {
    const t_r1 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("used", ctx_r1.plan.basicCount || 0)("limit", ctx_r1.plan.basicLimit || 0)("label", t_r1("smartenroll.plans.usage.basic"));
  }
}
function UsageQuotaPreviewComponent_div_0_a_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "open_in_new");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r1 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("href", ctx_r1.docsUrl, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r1("smartenroll.plans.usage.learn_more"), " ");
  }
}
function UsageQuotaPreviewComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "header", 3);
    \u0275\u0275template(2, UsageQuotaPreviewComponent_div_0_ng_container_2_Template, 9, 6, "ng-container", 4)(3, UsageQuotaPreviewComponent_div_0_ng_template_3_Template, 6, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 5);
    \u0275\u0275element(6, "usage-quota-gauge", 6)(7, "usage-quota-gauge", 6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 7);
    \u0275\u0275element(9, "usage-quota-bar", 6)(10, "usage-quota-bar", 6)(11, "usage-quota-bar", 6);
    \u0275\u0275template(12, UsageQuotaPreviewComponent_div_0_usage_quota_bar_12_Template, 1, 3, "usage-quota-bar", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "a", 9);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, UsageQuotaPreviewComponent_div_0_a_15_Template, 4, 2, "a", 10);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r1 = ctx.$implicit;
    const liveHead_r3 = \u0275\u0275reference(4);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("usage-preview--demo", ctx_r1.demo);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.demo)("ngIfElse", liveHead_r3);
    \u0275\u0275advance(4);
    \u0275\u0275property("used", ctx_r1.enrollUsed)("limit", ctx_r1.enrollLimit)("label", t_r1(ctx_r1.enrollLabelKey));
    \u0275\u0275advance();
    \u0275\u0275property("used", ctx_r1.plan.scanDocsCount || 0)("limit", ctx_r1.plan.scanDocsLimit || 0)("label", t_r1("smartenroll.plans.usage.scans"));
    \u0275\u0275advance(2);
    \u0275\u0275property("used", ctx_r1.plan.validateNamesCount || 0)("limit", ctx_r1.plan.validateNamesLimit || 0)("label", t_r1("smartenroll.plans.usage.names"));
    \u0275\u0275advance();
    \u0275\u0275property("used", ctx_r1.plan.backgroundCheckCount || 0)("limit", ctx_r1.plan.backgroundCheckLimit || 0)("label", t_r1("smartenroll.plans.usage.background"));
    \u0275\u0275advance();
    \u0275\u0275property("used", ctx_r1.plan.emailCount || 0)("limit", ctx_r1.plan.emailsLimit || 0)("label", t_r1("smartenroll.plans.usage.emails"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showBasicBar);
    \u0275\u0275advance();
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(23, _c03));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.demo ? t_r1("smartEnrollProjects.goToPlans") : t_r1("smartenroll.plans.usage.preview_cta"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.demo);
  }
}
var UsageQuotaPreviewComponent = class _UsageQuotaPreviewComponent {
  constructor() {
    this._transloco = inject(TranslocoService);
    this.demo = false;
  }
  get usesBiometrics() {
    return (Number(this.plan?.biometricsLimit) || 0) > 0;
  }
  get enrollUsed() {
    return this.usesBiometrics ? Number(this.plan?.biometricsCount) || 0 : Number(this.plan?.basicCount) || 0;
  }
  get enrollLimit() {
    return this.usesBiometrics ? Number(this.plan?.biometricsLimit) || 0 : Number(this.plan?.basicLimit) || 0;
  }
  get enrollLabelKey() {
    return this.usesBiometrics ? "smartenroll.plans.usage.biometrics" : "smartenroll.plans.usage.basic";
  }
  get daysLeft() {
    return daysUntilReset(this.plan?.endDate);
  }
  get unlockCount() {
    return this.enrollLimit || 100;
  }
  get showBasicBar() {
    return this.usesBiometrics && (Number(this.plan?.basicLimit) || 0) > 0;
  }
  get docsUrl() {
    const path = this._transloco.getActiveLang() === "es" ? "/verifik-es/smartenroll" : "/smartenroll";
    return docsPageUrl(path);
  }
  static {
    this.\u0275fac = function UsageQuotaPreviewComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UsageQuotaPreviewComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UsageQuotaPreviewComponent, selectors: [["usage-quota-preview"]], inputs: { plan: "plan", demo: "demo" }, decls: 1, vars: 0, consts: [["liveHead", ""], ["class", "usage-preview dark:!border-white/10 dark:!bg-gradient-to-b dark:!from-[#11122a] dark:!to-[#161828] dark:shadow-black/20", 3, "usage-preview--demo", 4, "transloco"], [1, "usage-preview", "dark:!border-white/10", "dark:!bg-gradient-to-b", "dark:!from-[#11122a]", "dark:!to-[#161828]", "dark:shadow-black/20"], [1, "usage-preview__head"], [4, "ngIf", "ngIfElse"], [1, "usage-preview__gauges"], [3, "used", "limit", "label"], [1, "usage-preview__bars"], [3, "used", "limit", "label", 4, "ngIf"], ["mat-flat-button", "", "color", "primary", "routerLink", "/subscription-plans", 1, "usage-preview__button", 3, "queryParams"], ["class", "usage-preview__learn dark:!text-slate-300 hover:dark:!text-blue-300", "target", "_blank", "rel", "noopener noreferrer", 3, "href", 4, "ngIf"], [1, "usage-preview__chip", "dark:!bg-blue-600/20", "dark:!text-blue-300"], [1, "usage-preview__title", "dark:!text-slate-50"], [1, "usage-preview__body", "dark:!text-slate-400"], [1, "usage-preview__reset", "dark:!text-blue-300"], [1, "usage-preview__eyebrow", "dark:!text-slate-400"], [4, "ngIf"], ["target", "_blank", "rel", "noopener noreferrer", 1, "usage-preview__learn", "dark:!text-slate-300", "hover:dark:!text-blue-300", 3, "href"]], template: function UsageQuotaPreviewComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, UsageQuotaPreviewComponent_div_0_Template, 16, 24, "div", 1);
      }
    }, dependencies: [
      CommonModule,
      NgIf,
      RouterModule,
      RouterLink,
      MatButtonModule,
      MatAnchor,
      MatIconModule,
      MatIcon,
      TranslocoModule,
      TranslocoDirective,
      UsageQuotaGaugeComponent,
      UsageQuotaBarComponent
    ], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.usage-preview[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.1rem;\n  padding: 1.25rem 1.3rem 1.35rem;\n  background: #fff;\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 16px;\n}\n.usage-preview__head[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.35rem;\n}\n.usage-preview__chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  margin-bottom: 0.25rem;\n  padding: 0.15rem 0.5rem;\n  border-radius: 999px;\n  background: rgb(239, 246, 255);\n  color: rgb(37, 99, 235);\n  font-size: 0.6875rem;\n  font-weight: 700;\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n}\n.usage-preview__eyebrow[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  color: rgb(107, 114, 128);\n}\n.usage-preview__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.2rem;\n  font-weight: 700;\n  letter-spacing: -0.03em;\n  color: rgb(17, 24, 39);\n  line-height: 1.3;\n}\n.usage-preview__body[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.875rem;\n  line-height: 1.5;\n  color: rgb(107, 114, 128);\n}\n.usage-preview__reset[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.9375rem;\n  font-weight: 700;\n  color: rgb(37, 99, 235);\n}\n.usage-preview__gauges[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 0.75rem;\n}\n.usage-preview__bars[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n}\n.usage-preview--demo[_ngcontent-%COMP%]   .usage-preview__gauges[_ngcontent-%COMP%], \n.usage-preview--demo[_ngcontent-%COMP%]   .usage-preview__bars[_ngcontent-%COMP%] {\n  opacity: 0.72;\n}\n.usage-preview__button[_ngcontent-%COMP%] {\n  width: 100%;\n  border-radius: 12px;\n}\n.usage-preview__learn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  align-self: center;\n  gap: 4px;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  color: rgb(55, 65, 81);\n  text-decoration: none;\n}\n.usage-preview__learn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.usage-preview__learn[_ngcontent-%COMP%]:hover {\n  color: rgb(37, 99, 235);\n}\n@media (max-width: 520px) {\n  .usage-preview__gauges[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.dark[_nghost-%COMP%]   .usage-preview[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-preview[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      180deg,\n      #11122a 0%,\n      #161828 100%);\n  border-color: rgba(255, 255, 255, 0.1);\n  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2);\n}\n.dark[_nghost-%COMP%]   .usage-preview__chip[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-preview__chip[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.2);\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .usage-preview__eyebrow[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-preview__eyebrow[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .usage-preview__body[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-preview__body[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .usage-preview__title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-preview__title[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .usage-preview__reset[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-preview__reset[_ngcontent-%COMP%] {\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .usage-preview__learn[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .usage-preview__learn[_ngcontent-%COMP%] {\n  color: rgb(203, 213, 225);\n}\n.dark[_nghost-%COMP%]   .usage-preview__learn[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .usage-preview__learn[_ngcontent-%COMP%]:hover {\n  color: rgb(147, 197, 253);\n}\n/*# sourceMappingURL=usage-quota-preview.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UsageQuotaPreviewComponent, [{
    type: Component,
    args: [{ selector: "usage-quota-preview", standalone: true, imports: [
      CommonModule,
      RouterModule,
      MatButtonModule,
      MatIconModule,
      TranslocoModule,
      UsageQuotaGaugeComponent,
      UsageQuotaBarComponent
    ], template: `<div
    class="usage-preview dark:!border-white/10 dark:!bg-gradient-to-b dark:!from-[#11122a] dark:!to-[#161828] dark:shadow-black/20"
    [class.usage-preview--demo]="demo"
    *transloco="let t"
>
    <header class="usage-preview__head">
        <ng-container *ngIf="demo; else liveHead">
            <span class="usage-preview__chip dark:!bg-blue-600/20 dark:!text-blue-300">{{
                t("smartenroll.plans.usage.example")
            }}</span>
            <h2 class="usage-preview__title dark:!text-slate-50">
                {{ t("smartenroll.plans.usage.unlock_title", { count: unlockCount }) }}
            </h2>
            <p class="usage-preview__body dark:!text-slate-400">{{ t("smartenroll.plans.usage.unlock_body") }}</p>
            <p class="usage-preview__reset dark:!text-blue-300">{{ t("smartenroll.plans.usage.resets_monthly") }}</p>
        </ng-container>
        <ng-template #liveHead>
            <p class="usage-preview__eyebrow dark:!text-slate-400">{{ t("smartenroll.plans.usage.title") }}</p>
            <p class="usage-preview__reset dark:!text-blue-300">
                <ng-container *ngIf="daysLeft === 0">
                    {{ t("smartenroll.plans.usage.resets_today") }}
                </ng-container>
                <ng-container *ngIf="daysLeft === 1">
                    {{ t("smartenroll.plans.usage.resets_in_one") }}
                </ng-container>
                <ng-container *ngIf="daysLeft > 1">
                    {{ t("smartenroll.plans.usage.resets_in", { days: daysLeft }) }}
                </ng-container>
            </p>
        </ng-template>
    </header>

    <div class="usage-preview__gauges">
        <usage-quota-gauge
            [used]="enrollUsed"
            [limit]="enrollLimit"
            [label]="t(enrollLabelKey)"
        ></usage-quota-gauge>
        <usage-quota-gauge
            [used]="plan.scanDocsCount || 0"
            [limit]="plan.scanDocsLimit || 0"
            [label]="t('smartenroll.plans.usage.scans')"
        ></usage-quota-gauge>
    </div>

    <div class="usage-preview__bars">
        <usage-quota-bar
            [used]="plan.validateNamesCount || 0"
            [limit]="plan.validateNamesLimit || 0"
            [label]="t('smartenroll.plans.usage.names')"
        ></usage-quota-bar>
        <usage-quota-bar
            [used]="plan.backgroundCheckCount || 0"
            [limit]="plan.backgroundCheckLimit || 0"
            [label]="t('smartenroll.plans.usage.background')"
        ></usage-quota-bar>
        <usage-quota-bar
            [used]="plan.emailCount || 0"
            [limit]="plan.emailsLimit || 0"
            [label]="t('smartenroll.plans.usage.emails')"
        ></usage-quota-bar>
        <usage-quota-bar
            *ngIf="showBasicBar"
            [used]="plan.basicCount || 0"
            [limit]="plan.basicLimit || 0"
            [label]="t('smartenroll.plans.usage.basic')"
        ></usage-quota-bar>
    </div>

    <a mat-flat-button color="primary" routerLink="/subscription-plans" [queryParams]="{ focus: 'smart-enroll' }" class="usage-preview__button">
        {{ demo ? t("smartEnrollProjects.goToPlans") : t("smartenroll.plans.usage.preview_cta") }}
    </a>
    <a
        *ngIf="demo"
        class="usage-preview__learn dark:!text-slate-300 hover:dark:!text-blue-300"
        [href]="docsUrl"
        target="_blank"
        rel="noopener noreferrer"
    >
        {{ t("smartenroll.plans.usage.learn_more") }}
        <mat-icon>open_in_new</mat-icon>
    </a>
</div>
`, styles: ["/* src/app/modules/smart-enroll/projects/legacy-quota/usage-quota-preview.component.scss */\n:host {\n  display: block;\n}\n.usage-preview {\n  display: flex;\n  flex-direction: column;\n  gap: 1.1rem;\n  padding: 1.25rem 1.3rem 1.35rem;\n  background: #fff;\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 16px;\n}\n.usage-preview__head {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.35rem;\n}\n.usage-preview__chip {\n  display: inline-flex;\n  margin-bottom: 0.25rem;\n  padding: 0.15rem 0.5rem;\n  border-radius: 999px;\n  background: rgb(239, 246, 255);\n  color: rgb(37, 99, 235);\n  font-size: 0.6875rem;\n  font-weight: 700;\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n}\n.usage-preview__eyebrow {\n  margin: 0;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  color: rgb(107, 114, 128);\n}\n.usage-preview__title {\n  margin: 0;\n  font-size: 1.2rem;\n  font-weight: 700;\n  letter-spacing: -0.03em;\n  color: rgb(17, 24, 39);\n  line-height: 1.3;\n}\n.usage-preview__body {\n  margin: 0;\n  font-size: 0.875rem;\n  line-height: 1.5;\n  color: rgb(107, 114, 128);\n}\n.usage-preview__reset {\n  margin: 0;\n  font-size: 0.9375rem;\n  font-weight: 700;\n  color: rgb(37, 99, 235);\n}\n.usage-preview__gauges {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 0.75rem;\n}\n.usage-preview__bars {\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n}\n.usage-preview--demo .usage-preview__gauges,\n.usage-preview--demo .usage-preview__bars {\n  opacity: 0.72;\n}\n.usage-preview__button {\n  width: 100%;\n  border-radius: 12px;\n}\n.usage-preview__learn {\n  display: inline-flex;\n  align-items: center;\n  align-self: center;\n  gap: 4px;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  color: rgb(55, 65, 81);\n  text-decoration: none;\n}\n.usage-preview__learn mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.usage-preview__learn:hover {\n  color: rgb(37, 99, 235);\n}\n@media (max-width: 520px) {\n  .usage-preview__gauges {\n    grid-template-columns: 1fr;\n  }\n}\n:host-context(.dark) .usage-preview {\n  background:\n    linear-gradient(\n      180deg,\n      #11122a 0%,\n      #161828 100%);\n  border-color: rgba(255, 255, 255, 0.1);\n  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2);\n}\n:host-context(.dark) .usage-preview__chip {\n  background: rgba(37, 99, 235, 0.2);\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .usage-preview__eyebrow,\n:host-context(.dark) .usage-preview__body {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .usage-preview__title {\n  color: #f8fafc;\n}\n:host-context(.dark) .usage-preview__reset {\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .usage-preview__learn {\n  color: rgb(203, 213, 225);\n}\n:host-context(.dark) .usage-preview__learn:hover {\n  color: rgb(147, 197, 253);\n}\n/*# sourceMappingURL=usage-quota-preview.component.css.map */\n"] }]
  }], null, { plan: [{
    type: Input,
    args: [{ required: true }]
  }], demo: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UsageQuotaPreviewComponent, { className: "UsageQuotaPreviewComponent", filePath: "src/app/modules/smart-enroll/projects/legacy-quota/usage-quota-preview.component.ts", lineNumber: 43 });
})();

// src/app/modules/smart-enroll/projects/project-security-modal/project-security-modal.component.ts
function ProjectSecurityModalComponent_div_0_Conditional_17_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.securitySettings.validated"), " ");
  }
}
function ProjectSecurityModalComponent_div_0_Conditional_17_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.securitySettings.otpHelperExisting"), " ");
  }
}
function ProjectSecurityModalComponent_div_0_Conditional_17_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.securitySettings.otpHelperNew"), " ");
  }
}
function ProjectSecurityModalComponent_div_0_Conditional_17_Conditional_10_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.securitySettings.otpRequired"), " ");
  }
}
function ProjectSecurityModalComponent_div_0_Conditional_17_Conditional_10_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.securitySettings.otpInvalid"), " ");
  }
}
function ProjectSecurityModalComponent_div_0_Conditional_17_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ProjectSecurityModalComponent_div_0_Conditional_17_Conditional_10_Conditional_0_Template, 2, 1, "p", 30)(1, ProjectSecurityModalComponent_div_0_Conditional_17_Conditional_10_Conditional_1_Template, 2, 1, "p", 30);
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275conditional(((tmp_4_0 = ctx_r1.form.get("demoOTP")) == null ? null : tmp_4_0.hasError("required")) ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_5_0 = ctx_r1.form.get("demoOTP")) == null ? null : tmp_5_0.hasError("pattern")) ? 1 : -1);
  }
}
function ProjectSecurityModalComponent_div_0_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 14)(1, "div", 20)(2, "label", 21);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, ProjectSecurityModalComponent_div_0_Conditional_17_Conditional_4_Template, 2, 1, "span", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 23)(6, "input", 24);
    \u0275\u0275listener("input", function ProjectSecurityModalComponent_div_0_Conditional_17_Template_input_input_6_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onOTPInput($event));
    })("blur", function ProjectSecurityModalComponent_div_0_Conditional_17_Template_input_blur_6_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onOTPBlur());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "p", 25);
    \u0275\u0275template(8, ProjectSecurityModalComponent_div_0_Conditional_17_Conditional_8_Template, 1, 1)(9, ProjectSecurityModalComponent_div_0_Conditional_17_Conditional_9_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, ProjectSecurityModalComponent_div_0_Conditional_17_Conditional_10_Template, 2, 2);
    \u0275\u0275elementStart(11, "div", 26)(12, "mat-icon", 27);
    \u0275\u0275text(13, "info");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 8)(15, "p", 28);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "ul", 29)(18, "li");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "li");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "li");
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_8_0;
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.securitySettings.otpLabel"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r1.data.project == null ? null : ctx_r1.data.project.demoOTP) ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("tracking-[0", !!((tmp_5_0 = ctx_r1.form.get("demoOTP")) == null ? null : tmp_5_0.value) && ((tmp_5_0 = ctx_r1.form.get("demoOTP")) == null ? null : tmp_5_0.value) !== "******");
    \u0275\u0275property("placeholder", t_r4(ctx_r1.otpPlaceholder));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.hasExistingOTP ? 8 : 9);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_8_0 = ctx_r1.form.get("demoOTP")) == null ? null : tmp_8_0.invalid) && ((tmp_8_0 = ctx_r1.form.get("demoOTP")) == null ? null : tmp_8_0.touched) ? 10 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.securitySettings.otpInfoTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.securitySettings.otpInfo1"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.securitySettings.otpInfo2"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.securitySettings.otpInfo3"));
  }
}
function ProjectSecurityModalComponent_div_0_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "mat-icon", 31);
    \u0275\u0275text(2, "lock");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 8)(4, "p", 9);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 32);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.securitySettings.demoModeDisabledTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.securitySettings.demoModeDisabledDescription"), " ");
  }
}
function ProjectSecurityModalComponent_div_0_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 19);
  }
}
function ProjectSecurityModalComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "header", 2)(2, "h2", 3);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 4);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "mat-dialog-content", 5)(7, "form", 6)(8, "div", 7)(9, "div", 8)(10, "p", 9);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 10);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "label", 11)(15, "input", 12);
    \u0275\u0275listener("change", function ProjectSecurityModalComponent_div_0_Template_input_change_15_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onDemoModeToggle());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "span", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(17, ProjectSecurityModalComponent_div_0_Conditional_17_Template, 24, 11, "section", 14)(18, ProjectSecurityModalComponent_div_0_Conditional_18_Template, 8, 2, "div", 15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 16)(20, "button", 17);
    \u0275\u0275listener("click", function ProjectSecurityModalComponent_div_0_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCancel());
    });
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "button", 18);
    \u0275\u0275listener("click", function ProjectSecurityModalComponent_div_0_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSave());
    });
    \u0275\u0275template(23, ProjectSecurityModalComponent_div_0_Conditional_23_Template, 1, 0, "mat-spinner", 19);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.securitySettings.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.securitySettings.description"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("formGroup", ctx_r1.form);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.isDemoModeEnabled ? "border-indigo-400 bg-indigo-50/50 ring-2 ring-indigo-500/20 dark:border-indigo-400 dark:bg-indigo-950/20 dark:ring-indigo-400/20" : "border-stone-200 bg-stone-50/50 dark:border-gray-700 dark:bg-gray-950/50");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.securitySettings.demoModeTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.securitySettings.demoModeDescription"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.isDemoModeEnabled ? 17 : 18);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.isUpdating);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.securitySettings.cancel"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.isFormValid || !ctx_r1.hasChanges || ctx_r1.isUpdating);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isUpdating ? 23 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.securitySettings.save"), " ");
  }
}
var PROJECT_SECURITY_DIALOG_PANEL_CLASS = "project-security-dialog-panel";
var ProjectSecurityModalComponent = class _ProjectSecurityModalComponent {
  constructor(data) {
    this.data = data;
    this._fb = inject(FormBuilder);
    this._projectsService = inject(SmartEnrollProjectsService);
    this._dialogRef = inject(MatDialogRef);
    this.isDemoModeEnabled = false;
    this.isUpdating = false;
    this.hasExistingOTP = false;
    this.form = this._fb.group({
      demoMode: [this.data.project?.demoMode ?? false],
      demoOTP: ["", [Validators.pattern(/^\d{6}$/)]]
    });
  }
  ngOnInit() {
    this.isDemoModeEnabled = this.data.project?.demoMode ?? false;
    this.hasExistingOTP = !!this.data.project?.demoOTP;
    setTimeout(() => {
      this.form.patchValue({
        demoMode: this.isDemoModeEnabled,
        demoOTP: this.hasExistingOTP ? "******" : ""
      });
      this._updateOTPState();
    }, 0);
  }
  onDemoModeToggle() {
    this.isDemoModeEnabled = this.form.get("demoMode")?.value;
    this._updateOTPState();
    if (!this.isDemoModeEnabled) {
      this.form.patchValue({ demoOTP: "" });
      this.hasExistingOTP = false;
    }
  }
  onOTPInput(event) {
    const input = event.target;
    const digitsOnly = input.value.replace(/\D/g, "").slice(0, 6);
    this.form.patchValue({ demoOTP: digitsOnly });
    if (this.hasExistingOTP && digitsOnly.length > 0 && digitsOnly !== "******") {
      this.hasExistingOTP = false;
    }
  }
  onOTPBlur() {
    const otpValue = this.form.get("demoOTP")?.value;
    if (!otpValue && this.data.project?.demoOTP) {
      this.form.patchValue({ demoOTP: "******" });
      this.hasExistingOTP = true;
    }
  }
  get otpPlaceholder() {
    return this.hasExistingOTP ? "smartEnrollProjects.securitySettings.otpPlaceholderExisting" : "smartEnrollProjects.securitySettings.otpPlaceholderNew";
  }
  get isFormValid() {
    if (!this.isDemoModeEnabled)
      return true;
    const otpValue = this.form.get("demoOTP")?.value;
    if (this.hasExistingOTP && otpValue === "******")
      return true;
    return otpValue?.length === 6 && /^\d{6}$/.test(otpValue);
  }
  get hasChanges() {
    const currentMode = this.form.get("demoMode")?.value;
    const previousMode = this.data.project?.demoMode ?? false;
    if (currentMode !== previousMode)
      return true;
    if (currentMode) {
      const currentOTP = this.form.get("demoOTP")?.value;
      if (this.hasExistingOTP && currentOTP === "******")
        return false;
      return currentOTP !== (this.data.project?.demoOTP ?? "");
    }
    return false;
  }
  onSave() {
    if (!this.isFormValid)
      return;
    this.isUpdating = true;
    const formData = this.form.value;
    const payload = {
      _id: this.data.project._id,
      name: this.data.project.name,
      demoMode: formData.demoMode,
      demoOTP: formData.demoMode && formData.demoOTP !== "******" ? formData.demoOTP : this.data.project.demoOTP
    };
    this._projectsService.updateProject(this.data.project._id, payload).subscribe({
      next: (response) => {
        this.data.project = response.data;
        this.isUpdating = false;
        this._dialogRef.close(true);
      },
      error: () => {
        this.isUpdating = false;
      }
    });
  }
  onCancel() {
    this._dialogRef.close(false);
  }
  _updateOTPState() {
    const otpControl = this.form.get("demoOTP");
    if (this.isDemoModeEnabled) {
      otpControl?.enable();
      otpControl?.setValidators([Validators.required, Validators.pattern(/^\d{6}$/)]);
    } else {
      otpControl?.disable();
      otpControl?.clearValidators();
    }
    otpControl?.updateValueAndValidity();
  }
  static {
    this.\u0275fac = function ProjectSecurityModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProjectSecurityModalComponent)(\u0275\u0275directiveInject(MAT_DIALOG_DATA));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProjectSecurityModalComponent, selectors: [["app-project-security-modal"]], decls: 1, vars: 0, consts: [["class", "flex w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900/70", 4, "transloco"], [1, "flex", "w-full", "max-w-lg", "flex-col", "overflow-hidden", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900/70"], [1, "border-b", "border-stone-200/90", "px-5", "py-5", "dark:border-gray-800", "md:p-6"], [1, "text-xl", "font-semibold", "tracking-tight", "text-stone-950", "dark:text-white"], [1, "mt-2", "text-sm", "leading-6", "text-stone-500", "dark:text-stone-400"], [1, "!flex", "!max-h-[min(62vh,520px)]", "!flex-col", "!gap-5", "!overflow-y-auto", "px-5", "py-5", "dark:text-stone-100", "md:p-6"], [1, "flex", "flex-col", "gap-5", 3, "formGroup"], [1, "flex", "items-center", "justify-between", "gap-4", "rounded-xl", "border", "px-4", "py-3", "transition", 3, "ngClass"], [1, "min-w-0"], [1, "text-sm", "font-semibold", "text-stone-950", "dark:text-white"], [1, "mt-0.5", "text-xs", "leading-relaxed", "text-stone-500", "dark:text-stone-400"], [1, "relative", "inline-flex", "shrink-0", "cursor-pointer", "items-center"], ["type", "checkbox", "formControlName", "demoMode", 1, "peer", "sr-only", 3, "change"], [1, "relative", "h-6", "w-11", "rounded-full", "bg-stone-300", "transition", "peer-checked:bg-indigo-600", "peer-focus-visible:ring-2", "peer-focus-visible:ring-indigo-500/40", "after:absolute", "after:left-[2px]", "after:top-[2px]", "after:h-5", "after:w-5", "after:rounded-full", "after:bg-white", "after:transition-all", "after:content-['']", "peer-checked:after:translate-x-5", "dark:bg-gray-600", "dark:peer-checked:bg-indigo-500"], [1, "flex", "flex-col", "gap-3"], [1, "flex", "gap-3", "rounded-xl", "border", "border-dashed", "border-stone-200", "px-4", "py-4", "dark:border-gray-700"], [1, "flex", "flex-col-reverse", "gap-2", "border-t", "border-stone-200/90", "px-5", "py-4", "dark:border-gray-800", "sm:flex-row", "sm:justify-end", "sm:gap-3", "md:px-6"], ["mat-stroked-button", "", "type", "button", 1, "!min-h-11", "w-full", "!rounded-xl", "!border-stone-200", "!font-medium", "sm:w-auto", "dark:!border-gray-700", 3, "click", "disabled"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "flex", "!min-h-11", "w-full", "shrink-0", "items-center", "justify-center", "gap-2", "!rounded-xl", "px-5", "sm:w-auto", 3, "click", "disabled"], ["diameter", "20", 1, "inline-block"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], ["for", "demo-otp", 1, "text-sm", "font-semibold", "text-stone-950", "dark:text-white"], [1, "shrink-0", "rounded-md", "bg-emerald-50", "px-2", "py-0.5", "text-[11px]", "font-semibold", "uppercase", "tracking-wide", "text-emerald-700", "dark:bg-emerald-950/40", "dark:text-emerald-400"], [1, "flex", "items-center", "justify-center", "rounded-xl", "border", "border-stone-200", "bg-stone-50/80", "px-4", "py-3", "focus-within:border-indigo-400", "focus-within:ring-2", "focus-within:ring-indigo-500/20", "dark:border-gray-700", "dark:bg-gray-950/50", "dark:focus-within:border-indigo-400", "dark:focus-within:ring-indigo-400/20"], ["id", "demo-otp", "type", "text", "inputmode", "numeric", "pattern", "[0-9]*", "maxlength", "6", "formControlName", "demoOTP", 1, "min-w-0", "w-full", "border-0", "bg-transparent", "text-center", "font-mono", "text-lg", "font-semibold", "text-stone-950", "outline-none", "placeholder:text-sm", "placeholder:font-normal", "placeholder:tracking-normal", "placeholder:text-stone-400", "dark:text-white", "dark:placeholder:text-stone-500", 3, "input", "blur", "placeholder"], [1, "text-xs", "leading-relaxed", "text-stone-500", "dark:text-stone-400"], [1, "flex", "gap-3", "rounded-xl", "border", "border-stone-200/90", "bg-stone-50", "px-4", "py-3", "text-sm", "dark:border-gray-700", "dark:bg-gray-950/50"], [1, "shrink-0", "text-stone-500", "dark:text-stone-400", 2, "font-size", "20px", "width", "20px", "height", "20px"], [1, "m-0", "text-sm", "font-semibold", "text-stone-950", "dark:text-white"], [1, "mt-2", "space-y-1.5", "text-xs", "leading-relaxed", "text-stone-600", "dark:text-stone-400"], [1, "text-xs", "text-red-600", "dark:text-red-400"], [1, "shrink-0", "text-stone-400", "dark:text-stone-500", 2, "font-size", "20px", "width", "20px", "height", "20px"], [1, "mt-1", "text-xs", "leading-relaxed", "text-stone-500", "dark:text-stone-400"]], template: function ProjectSecurityModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, ProjectSecurityModalComponent_div_0_Template, 25, 12, "div", 0);
      }
    }, dependencies: [CommonModule, NgClass, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, CheckboxControlValueAccessor, NgControlStatus, NgControlStatusGroup, MaxLengthValidator, PatternValidator, FormGroupDirective, FormControlName, MatButtonModule, MatButton, MatDialogModule, MatDialogContent, MatIconModule, MatIcon, MatProgressSpinnerModule, MatProgressSpinner, TranslocoModule, TranslocoDirective], styles: ["/* src/app/modules/smart-enroll/projects/project-security-modal/project-security-modal.component.scss */\n.project-security-dialog-panel.cdk-overlay-pane {\n  max-width: min(600px, 94vw);\n}\n.project-security-dialog-panel .mat-mdc-dialog-container {\n  padding: 0 !important;\n  overflow: hidden;\n  border-radius: 1rem;\n}\n.project-security-dialog-panel .mat-mdc-dialog-surface {\n  border-radius: 1rem !important;\n  overflow: hidden;\n  background: transparent !important;\n  box-shadow: 0 4px 6px -1px rgba(15, 23, 42, 0.08), 0 2px 4px -2px rgba(15, 23, 42, 0.08);\n}\n.dark .project-security-dialog-panel .mat-mdc-dialog-surface {\n  box-shadow: 0 8px 24px -4px rgba(0, 0, 0, 0.45), 0 4px 8px -4px rgba(0, 0, 0, 0.35);\n}\n/*# sourceMappingURL=project-security-modal.component.css.map */\n"], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProjectSecurityModalComponent, [{
    type: Component,
    args: [{ selector: "app-project-security-modal", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatButtonModule,
      MatDialogModule,
      MatIconModule,
      MatProgressSpinnerModule,
      TranslocoModule
    ], encapsulation: ViewEncapsulation.None, template: `<div
    class="flex w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900/70"
    *transloco="let t"
>
    <header class="border-b border-stone-200/90 px-5 py-5 dark:border-gray-800 md:p-6">
        <h2 class="text-xl font-semibold tracking-tight text-stone-950 dark:text-white">
            {{ t('smartEnrollProjects.securitySettings.title') }}
        </h2>
        <p class="mt-2 text-sm leading-6 text-stone-500 dark:text-stone-400">
            {{ t('smartEnrollProjects.securitySettings.description') }}
        </p>
    </header>

    <mat-dialog-content class="!flex !max-h-[min(62vh,520px)] !flex-col !gap-5 !overflow-y-auto px-5 py-5 dark:text-stone-100 md:p-6">
        <form [formGroup]="form" class="flex flex-col gap-5">
            <!-- Demo mode toggle (auto-recharge pattern) -->
            <div
                class="flex items-center justify-between gap-4 rounded-xl border px-4 py-3 transition"
                [ngClass]="
                    isDemoModeEnabled
                        ? 'border-indigo-400 bg-indigo-50/50 ring-2 ring-indigo-500/20 dark:border-indigo-400 dark:bg-indigo-950/20 dark:ring-indigo-400/20'
                        : 'border-stone-200 bg-stone-50/50 dark:border-gray-700 dark:bg-gray-950/50'
                "
            >
                <div class="min-w-0">
                    <p class="text-sm font-semibold text-stone-950 dark:text-white">
                        {{ t('smartEnrollProjects.securitySettings.demoModeTitle') }}
                    </p>
                    <p class="mt-0.5 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                        {{ t('smartEnrollProjects.securitySettings.demoModeDescription') }}
                    </p>
                </div>
                <label class="relative inline-flex shrink-0 cursor-pointer items-center">
                    <input
                        type="checkbox"
                        class="peer sr-only"
                        formControlName="demoMode"
                        (change)="onDemoModeToggle()"
                    />
                    <span
                        class="relative h-6 w-11 rounded-full bg-stone-300 transition peer-checked:bg-indigo-600 peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-500/40 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-5 dark:bg-gray-600 dark:peer-checked:bg-indigo-500"
                    ></span>
                </label>
            </div>

            @if (isDemoModeEnabled) {
                <section class="flex flex-col gap-3">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <label class="text-sm font-semibold text-stone-950 dark:text-white" for="demo-otp">
                            {{ t('smartEnrollProjects.securitySettings.otpLabel') }}
                        </label>
                        @if (data.project?.demoOTP) {
                            <span
                                class="shrink-0 rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400"
                            >
                                {{ t('smartEnrollProjects.securitySettings.validated') }}
                            </span>
                        }
                    </div>

                    <div
                        class="flex items-center justify-center rounded-xl border border-stone-200 bg-stone-50/80 px-4 py-3 focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-500/20 dark:border-gray-700 dark:bg-gray-950/50 dark:focus-within:border-indigo-400 dark:focus-within:ring-indigo-400/20"
                    >
                        <input
                            id="demo-otp"
                            type="text"
                            inputmode="numeric"
                            pattern="[0-9]*"
                            maxlength="6"
                            formControlName="demoOTP"
                            [placeholder]="t(otpPlaceholder)"
                            (input)="onOTPInput($event)"
                            (blur)="onOTPBlur()"
                            class="min-w-0 w-full border-0 bg-transparent text-center font-mono text-lg font-semibold text-stone-950 outline-none placeholder:text-sm placeholder:font-normal placeholder:tracking-normal placeholder:text-stone-400 dark:text-white dark:placeholder:text-stone-500"
                            [class.tracking-[0.35em]]="!!form.get('demoOTP')?.value && form.get('demoOTP')?.value !== '******'"
                        />
                    </div>

                    <p class="text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                        @if (hasExistingOTP) {
                            {{ t('smartEnrollProjects.securitySettings.otpHelperExisting') }}
                        } @else {
                            {{ t('smartEnrollProjects.securitySettings.otpHelperNew') }}
                        }
                    </p>

                    @if (form.get('demoOTP')?.invalid && form.get('demoOTP')?.touched) {
                        @if (form.get('demoOTP')?.hasError('required')) {
                            <p class="text-xs text-red-600 dark:text-red-400">
                                {{ t('smartEnrollProjects.securitySettings.otpRequired') }}
                            </p>
                        }
                        @if (form.get('demoOTP')?.hasError('pattern')) {
                            <p class="text-xs text-red-600 dark:text-red-400">
                                {{ t('smartEnrollProjects.securitySettings.otpInvalid') }}
                            </p>
                        }
                    }

                    <div
                        class="flex gap-3 rounded-xl border border-stone-200/90 bg-stone-50 px-4 py-3 text-sm dark:border-gray-700 dark:bg-gray-950/50"
                    >
                        <mat-icon
                            class="shrink-0 text-stone-500 dark:text-stone-400"
                            style="font-size: 20px; width: 20px; height: 20px"
                        >info</mat-icon>
                        <div class="min-w-0">
                            <p class="m-0 text-sm font-semibold text-stone-950 dark:text-white">
                                {{ t('smartEnrollProjects.securitySettings.otpInfoTitle') }}
                            </p>
                            <ul class="mt-2 space-y-1.5 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                                <li>{{ t('smartEnrollProjects.securitySettings.otpInfo1') }}</li>
                                <li>{{ t('smartEnrollProjects.securitySettings.otpInfo2') }}</li>
                                <li>{{ t('smartEnrollProjects.securitySettings.otpInfo3') }}</li>
                            </ul>
                        </div>
                    </div>
                </section>
            } @else {
                <div
                    class="flex gap-3 rounded-xl border border-dashed border-stone-200 px-4 py-4 dark:border-gray-700"
                >
                    <mat-icon
                        class="shrink-0 text-stone-400 dark:text-stone-500"
                        style="font-size: 20px; width: 20px; height: 20px"
                    >lock</mat-icon>
                    <div class="min-w-0">
                        <p class="text-sm font-semibold text-stone-950 dark:text-white">
                            {{ t('smartEnrollProjects.securitySettings.demoModeDisabledTitle') }}
                        </p>
                        <p class="mt-1 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                            {{ t('smartEnrollProjects.securitySettings.demoModeDisabledDescription') }}
                        </p>
                    </div>
                </div>
            }
        </form>
    </mat-dialog-content>

    <div class="flex flex-col-reverse gap-2 border-t border-stone-200/90 px-5 py-4 dark:border-gray-800 sm:flex-row sm:justify-end sm:gap-3 md:px-6">
        <button
            mat-stroked-button
            type="button"
            class="!min-h-11 w-full !rounded-xl !border-stone-200 !font-medium sm:w-auto dark:!border-gray-700"
            [disabled]="isUpdating"
            (click)="onCancel()"
        >
            {{ t('smartEnrollProjects.securitySettings.cancel') }}
        </button>
        <button
            mat-flat-button
            color="primary"
            type="button"
            class="flex !min-h-11 w-full shrink-0 items-center justify-center gap-2 !rounded-xl px-5 sm:w-auto"
            [disabled]="!isFormValid || !hasChanges || isUpdating"
            (click)="onSave()"
        >
            @if (isUpdating) {
                <mat-spinner diameter="20" class="inline-block"></mat-spinner>
            }
            {{ t('smartEnrollProjects.securitySettings.save') }}
        </button>
    </div>
</div>
`, styles: ["/* src/app/modules/smart-enroll/projects/project-security-modal/project-security-modal.component.scss */\n.project-security-dialog-panel.cdk-overlay-pane {\n  max-width: min(600px, 94vw);\n}\n.project-security-dialog-panel .mat-mdc-dialog-container {\n  padding: 0 !important;\n  overflow: hidden;\n  border-radius: 1rem;\n}\n.project-security-dialog-panel .mat-mdc-dialog-surface {\n  border-radius: 1rem !important;\n  overflow: hidden;\n  background: transparent !important;\n  box-shadow: 0 4px 6px -1px rgba(15, 23, 42, 0.08), 0 2px 4px -2px rgba(15, 23, 42, 0.08);\n}\n.dark .project-security-dialog-panel .mat-mdc-dialog-surface {\n  box-shadow: 0 8px 24px -4px rgba(0, 0, 0, 0.45), 0 4px 8px -4px rgba(0, 0, 0, 0.35);\n}\n/*# sourceMappingURL=project-security-modal.component.css.map */\n"] }]
  }], () => [{ type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProjectSecurityModalComponent, { className: "ProjectSecurityModalComponent", filePath: "src/app/modules/smart-enroll/projects/project-security-modal/project-security-modal.component.ts", lineNumber: 34 });
})();

// src/app/modules/smart-enroll/projects/dialogs/project-delete-dialog.component.ts
var _c04 = (a0) => ({ name: a0 });
function ProjectDeleteDialogComponent_ng_container_0_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.errorMessage(), " ");
  }
}
function ProjectDeleteDialogComponent_ng_container_0_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 12);
  }
}
function ProjectDeleteDialogComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "h2", 2);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 3);
    \u0275\u0275listener("click", function ProjectDeleteDialogComponent_ng_container_0_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275elementStart(5, "mat-icon");
    \u0275\u0275text(6, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "mat-dialog-content", 4)(8, "div", 5)(9, "p", 6);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 7);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, ProjectDeleteDialogComponent_ng_container_0_Conditional_13_Template, 2, 1, "div", 8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "mat-dialog-actions", 9)(15, "button", 10);
    \u0275\u0275listener("click", function ProjectDeleteDialogComponent_ng_container_0_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 11);
    \u0275\u0275listener("click", function ProjectDeleteDialogComponent_ng_container_0_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmDelete());
    });
    \u0275\u0275template(18, ProjectDeleteDialogComponent_ng_container_0_Conditional_18_Template, 1, 0, "mat-spinner", 12);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.deleteDialog.title"), " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r3("smartEnrollProjects.deleteDialog.cancel"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.deleteDialog.message", \u0275\u0275pureFunction1(10, _c04, ctx_r1.data.project.name || ctx_r1.data.project._id || "")), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.deleteDialog.preserveNote"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.errorMessage() ? 13 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.deleting());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.deleteDialog.cancel"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.deleting());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.deleting() ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.deleteDialog.confirm"), " ");
  }
}
var ProjectDeleteDialogComponent = class _ProjectDeleteDialogComponent {
  constructor() {
    this.data = inject(MAT_DIALOG_DATA);
    this._dialogRef = inject(MatDialogRef);
    this._projectsService = inject(SmartEnrollProjectsService);
    this._transloco = inject(TranslocoService);
    this.deleting = signal(false);
    this.errorMessage = signal(null);
  }
  confirmDelete() {
    const id = this.data.project?._id;
    if (!id || this.deleting())
      return;
    this.deleting.set(true);
    this.errorMessage.set(null);
    this._projectsService.deleteProject(id).subscribe({
      next: () => {
        this.deleting.set(false);
        this._dialogRef.close({ deleted: true });
      },
      error: (err) => {
        this.deleting.set(false);
        this.errorMessage.set(err?.error?.message || this._transloco.translate("smartEnrollProjects.deleteDialog.error"));
      }
    });
  }
  close() {
    this._dialogRef.close();
  }
  static {
    this.\u0275fac = function ProjectDeleteDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProjectDeleteDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProjectDeleteDialogComponent, selectors: [["smart-enroll-project-delete-dialog"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "flex", "items-start", "justify-between", "gap-4"], ["mat-dialog-title", "", 1, "!m-0", "!font-semibold", "!text-lg", "!leading-snug", "!tracking-tight", "text-stone-900", "dark:text-white", "md:!text-xl"], ["mat-icon-button", "", "type", "button", 1, "!text-stone-500", "dark:!text-stone-400", 3, "click"], [1, "!pt-3"], [1, "space-y-3"], [1, "m-0", "text-sm", "leading-relaxed", "text-stone-600", "dark:text-stone-300"], [1, "rounded-xl", "border", "border-stone-200", "bg-stone-50", "px-3", "py-2", "text-xs", "text-stone-600", "dark:border-gray-800", "dark:bg-gray-900/60", "dark:text-stone-300"], [1, "rounded-xl", "border", "border-red-200", "bg-red-50", "px-3", "py-2", "text-xs", "text-red-700", "dark:border-red-900/50", "dark:bg-red-950/40", "dark:text-red-300"], ["align", "end", 1, "!gap-2", "!pt-3"], ["mat-stroked-button", "", "type", "button", 1, "rounded-xl", "whitespace-nowrap", 3, "click", "disabled"], ["mat-flat-button", "", "color", "warn", "type", "button", 1, "rounded-xl", "whitespace-nowrap", 3, "click", "disabled"], ["diameter", "16", 1, "mr-2", "inline-block"]], template: function ProjectDeleteDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, ProjectDeleteDialogComponent_ng_container_0_Template, 20, 12, "ng-container", 0);
      }
    }, dependencies: [
      CommonModule,
      MatButtonModule,
      MatButton,
      MatIconButton,
      MatDialogModule,
      MatDialogTitle,
      MatDialogActions,
      MatDialogContent,
      MatIconModule,
      MatIcon,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      TranslocoModule,
      TranslocoDirective
    ], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProjectDeleteDialogComponent, [{
    type: Component,
    args: [{ selector: "smart-enroll-project-delete-dialog", standalone: true, imports: [
      CommonModule,
      MatButtonModule,
      MatDialogModule,
      MatIconModule,
      MatProgressSpinnerModule,
      TranslocoModule
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <div class="flex items-start justify-between gap-4">
        <h2
            mat-dialog-title
            class="!m-0 !font-semibold !text-lg !leading-snug !tracking-tight text-stone-900 dark:text-white md:!text-xl"
        >
            {{ t('smartEnrollProjects.deleteDialog.title') }}
        </h2>
        <button
            mat-icon-button
            type="button"
            class="!text-stone-500 dark:!text-stone-400"
            (click)="close()"
            [attr.aria-label]="t('smartEnrollProjects.deleteDialog.cancel')"
        >
            <mat-icon>close</mat-icon>
        </button>
    </div>

    <mat-dialog-content class="!pt-3">
        <div class="space-y-3">
            <p class="m-0 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                {{
                    t('smartEnrollProjects.deleteDialog.message', {
                        name: data.project.name || data.project._id || '',
                    })
                }}
            </p>

            <div
                class="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs text-stone-600 dark:border-gray-800 dark:bg-gray-900/60 dark:text-stone-300"
            >
                {{ t('smartEnrollProjects.deleteDialog.preserveNote') }}
            </div>

            @if (errorMessage()) {
                <div
                    class="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300"
                >
                    {{ errorMessage() }}
                </div>
            }
        </div>
    </mat-dialog-content>

    <mat-dialog-actions align="end" class="!gap-2 !pt-3">
        <button
            mat-stroked-button
            type="button"
            class="rounded-xl whitespace-nowrap"
            [disabled]="deleting()"
            (click)="close()"
        >
            {{ t('smartEnrollProjects.deleteDialog.cancel') }}
        </button>
        <button
            mat-flat-button
            color="warn"
            type="button"
            class="rounded-xl whitespace-nowrap"
            [disabled]="deleting()"
            (click)="confirmDelete()"
        >
            @if (deleting()) {
                <mat-spinner diameter="16" class="mr-2 inline-block"></mat-spinner>
            }
            {{ t('smartEnrollProjects.deleteDialog.confirm') }}
        </button>
    </mat-dialog-actions>
</ng-container>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProjectDeleteDialogComponent, { className: "ProjectDeleteDialogComponent", filePath: "src/app/modules/smart-enroll/projects/dialogs/project-delete-dialog.component.ts", lineNumber: 30 });
})();

// src/app/modules/smart-enroll/projects/project-list/project-list.component.ts
var _c05 = () => ({ focus: "smart-enroll" });
var _c13 = (a0, a1, a2) => ({ "border-stone-200 bg-stone-50 text-stone-700 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200": a0, "border-blue-100 bg-blue-50 text-blue-600 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-300": a1, "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-300": a2 });
var _forTrack0 = ($index, $item) => $item._id;
function ProjectListComponent_ng_container_0_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "unified-credit-chip", 13);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("guardError", ctx_r1.billingGuardError());
  }
}
function ProjectListComponent_ng_container_0_Conditional_23_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "div", 25)(2, "span", 26)(3, "mat-icon", 27);
    \u0275\u0275text(4, "error_outline");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div")(6, "p", 28);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 29);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 30)(11, "a", 31);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "a", 32)(14, "mat-icon", 33);
    \u0275\u0275text(15, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const billErr_r3 = ctx;
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.billingGuard." + billErr_r3.code + ".title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", billErr_r3.message || t_r4("smartEnrollProjects.billingGuard." + billErr_r3.code + ".body"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(5, _c05));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.billingGuard.viewPlans"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.billingGuard.addCredits"));
  }
}
function ProjectListComponent_ng_container_0_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ProjectListComponent_ng_container_0_Conditional_23_Conditional_0_Template, 18, 6, "div", 24);
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional((tmp_3_0 = ctx_r1.billingGuardError()) ? 0 : -1, tmp_3_0);
  }
}
function ProjectListComponent_ng_container_0_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15)(1, "button", 34);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_25_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setModeFilter("all"));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 34);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_25_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setModeFilter("full_kyc"));
    });
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 34);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_25_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setModeFilter("human_id"));
    });
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", t_r4("smartEnrollProjects.list.filterAriaLabel"));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.modeFilter() === "all" ? "border-stone-950 bg-stone-950 text-white dark:border-white dark:bg-white dark:text-stone-950" : "border-stone-200/90 bg-white text-stone-700 hover:bg-stone-50 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.list.filterAll"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.modeFilter() === "full_kyc" ? "border-stone-950 bg-stone-950 text-white dark:border-white dark:bg-white dark:text-stone-950" : "border-stone-200/90 bg-white text-stone-700 hover:bg-stone-50 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.list.filterFullKyc"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.modeFilter() === "human_id" ? "border-stone-950 bg-stone-950 text-white dark:border-white dark:bg-white dark:text-stone-950" : "border-stone-200/90 bg-white text-stone-700 hover:bg-stone-50 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.list.filterHumanId"), " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span");
  }
}
function ProjectListComponent_ng_container_0_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275element(1, "mat-progress-spinner", 35);
    \u0275\u0275elementEnd();
  }
}
function ProjectListComponent_ng_container_0_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, ctx_r1.error()));
  }
}
function ProjectListComponent_ng_container_0_Conditional_32_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 38);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 39);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.emptyStaffTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.emptyStaffSubtitle"));
  }
}
function ProjectListComponent_ng_container_0_Conditional_32_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h2", 38);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 39);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 40)(5, "button", 41);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_32_Conditional_4_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.createProject());
    });
    \u0275\u0275element(6, "mat-icon", 37);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 42);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_32_Conditional_4_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.loadDemoProject());
    });
    \u0275\u0275elementStart(9, "mat-icon");
    \u0275\u0275text(10, "auto_awesome");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.emptyHeroTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.emptyHeroSubtitle"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.createProject"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.seedingDemo());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4(ctx_r1.seedingDemo() ? "smartEnrollProjects.loadingDemoProject" : "smartEnrollProjects.loadDemoProject"), " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 36);
    \u0275\u0275element(2, "mat-icon", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, ProjectListComponent_ng_container_0_Conditional_32_Conditional_3_Template, 4, 2)(4, ProjectListComponent_ng_container_0_Conditional_32_Conditional_4_Template, 12, 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("empty-hero-icon--muted", !ctx_r1.canCreateProject());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r1.canCreateProject() ? 3 : 4);
  }
}
function ProjectListComponent_ng_container_0_Conditional_33_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 45);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_33_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.createProject());
    });
    \u0275\u0275elementStart(1, "div", 46);
    \u0275\u0275element(2, "mat-icon", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 47)(4, "h2", 48);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 49);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 50);
    \u0275\u0275text(9);
    \u0275\u0275elementStart(10, "span", 51);
    \u0275\u0275text(11, "\u203A");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275attribute("aria-label", t_r4("smartEnrollProjects.createProject"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.list.newProjectTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.list.newProjectSubtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.createProject"), " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_33_For_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 55);
  }
  if (rf & 2) {
    const project_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", project_r9.branding.logo, \u0275\u0275sanitizeUrl);
  }
}
function ProjectListComponent_ng_container_0_Conditional_33_For_3_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 56);
    \u0275\u0275element(1, "mat-icon", 87);
    \u0275\u0275elementEnd();
  }
}
function ProjectListComponent_ng_container_0_Conditional_33_For_3_Conditional_9_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 91);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.list.modeBadge.active_user"), " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_33_For_3_Conditional_9_Conditional_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 98);
    \u0275\u0275text(1, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 99);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx);
  }
}
function ProjectListComponent_ng_container_0_Conditional_33_For_3_Conditional_9_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 92)(1, "span", 97);
    \u0275\u0275text(2, "V2");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, ProjectListComponent_ng_container_0_Conditional_33_For_3_Conditional_9_Conditional_7_Conditional_3_Template, 4, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_19_0;
    const project_r9 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275attribute("title", ctx_r1.projectStyleLabel(project_r9) || "V2");
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_19_0 = ctx_r1.projectStyleLabel(project_r9)) ? 3 : -1, tmp_19_0);
  }
}
function ProjectListComponent_ng_container_0_Conditional_33_For_3_Conditional_9_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 93);
    \u0275\u0275text(1, "V1");
    \u0275\u0275elementEnd();
  }
}
function ProjectListComponent_ng_container_0_Conditional_33_For_3_Conditional_9_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 94);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", t_r4("smartEnrollProjects.list.demoMode"), ")");
  }
}
function ProjectListComponent_ng_container_0_Conditional_33_For_3_Conditional_9_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 95);
    \u0275\u0275element(1, "span", 100);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tb_r11 = ctx;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", tb_r11.color || "#2563eb");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", tb_r11.name, " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_33_For_3_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 59)(1, "span", 88);
    \u0275\u0275element(2, "span", 89);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 90);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, ProjectListComponent_ng_container_0_Conditional_33_For_3_Conditional_9_Conditional_6_Template, 2, 1, "span", 91)(7, ProjectListComponent_ng_container_0_Conditional_33_For_3_Conditional_9_Conditional_7_Template, 4, 2, "span", 92)(8, ProjectListComponent_ng_container_0_Conditional_33_For_3_Conditional_9_Conditional_8_Template, 2, 0, "span", 93)(9, ProjectListComponent_ng_container_0_Conditional_33_For_3_Conditional_9_Conditional_9_Template, 2, 1, "span", 94)(10, ProjectListComponent_ng_container_0_Conditional_33_For_3_Conditional_9_Conditional_10_Template, 3, 3, "span", 95);
    \u0275\u0275elementStart(11, "mat-slide-toggle", 96);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_33_For_3_Conditional_9_Template_mat_slide_toggle_click_11_listener($event) {
      \u0275\u0275restoreView(_r10);
      return \u0275\u0275resetView($event.stopPropagation());
    })("change", function ProjectListComponent_ng_container_0_Conditional_33_For_3_Conditional_9_Template_mat_slide_toggle_change_11_listener($event) {
      \u0275\u0275restoreView(_r10);
      const project_r9 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onFlowStatusToggle($event, project_r9));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_25_0;
    const flow_r12 = ctx;
    const project_r9 = \u0275\u0275nextContext().$implicit;
    const mode_r13 = \u0275\u0275readContextLet(0);
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("pill-on", !ctx_r1.isDraftFlow(flow_r12))("pill-off", ctx_r1.isDraftFlow(flow_r12));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.isDraftFlow(flow_r12) ? t_r4("smartEnrollProjects.list.draft") : t_r4("smartEnrollProjects.list.active"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(13, _c13, mode_r13 === "full_kyc", mode_r13 === "kyc_human_id" || mode_r13 === "biometric_only", mode_r13 === "legacy_human_id"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.list.modeBadge." + mode_r13), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isActiveUser(project_r9) ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isV2Project(project_r9) ? 7 : 8);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(project_r9.demoMode ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_25_0 = ctx_r1.teamBadge(project_r9)) ? 10 : -1, tmp_25_0);
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.flowToggleChecked(flow_r12))("disabled", !ctx_r1.canUpdateProject());
  }
}
function ProjectListComponent_ng_container_0_Conditional_33_For_3_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275element(0, "mat-divider");
    \u0275\u0275elementStart(1, "button", 101);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_33_For_3_Conditional_32_Template_button_click_1_listener($event) {
      \u0275\u0275restoreView(_r14);
      const project_r9 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openDeleteProjectDialog(project_r9, $event));
    });
    \u0275\u0275element(2, "mat-icon", 102);
    \u0275\u0275elementStart(3, "span", 103);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.list.menuDelete"), " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_33_For_3_For_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 78);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r15 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275attribute("title", (m_r15.staff == null ? null : m_r15.staff.name) || "")("aria-label", (m_r15.staff == null ? null : m_r15.staff.name) || "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatAcronym(m_r15.staff == null ? null : m_r15.staff.name), " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_33_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "article", 52);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_33_For_3_Template_article_click_1_listener($event) {
      const project_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openProjectOrResume(project_r9, $event));
    });
    \u0275\u0275elementStart(2, "div", 53)(3, "div", 54);
    \u0275\u0275template(4, ProjectListComponent_ng_container_0_Conditional_33_For_3_Conditional_4_Template, 1, 1, "img", 55)(5, ProjectListComponent_ng_container_0_Conditional_33_For_3_Conditional_5_Template, 2, 0, "div", 56);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 57)(7, "h2", 58);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, ProjectListComponent_ng_container_0_Conditional_33_For_3_Conditional_9_Template, 12, 17, "div", 59);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 60);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_33_For_3_Template_button_click_10_listener($event) {
      \u0275\u0275restoreView(_r8);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275element(11, "mat-icon", 61);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "mat-menu", null, 0)(14, "button", 62);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_33_For_3_Template_button_click_14_listener($event) {
      const project_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openLiveEnrollment(project_r9, $event));
    });
    \u0275\u0275element(15, "mat-icon", 63);
    \u0275\u0275elementStart(16, "span");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "button", 62);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_33_For_3_Template_button_click_18_listener($event) {
      const project_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyLiveEnrollmentUrl(project_r9, $event));
    });
    \u0275\u0275element(19, "mat-icon", 64);
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "button", 62);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_33_For_3_Template_button_click_22_listener($event) {
      const project_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSecurityModal(project_r9, $event));
    });
    \u0275\u0275element(23, "mat-icon", 65);
    \u0275\u0275elementStart(24, "span");
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "button", 62);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_33_For_3_Template_button_click_26_listener($event) {
      const project_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openProject(project_r9, $event));
    });
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "button", 62);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_33_For_3_Template_button_click_28_listener($event) {
      const project_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openRecords(project_r9, $event));
    });
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "button", 62);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_33_For_3_Template_button_click_30_listener($event) {
      const project_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openStaff(project_r9, $event));
    });
    \u0275\u0275text(31);
    \u0275\u0275elementEnd();
    \u0275\u0275template(32, ProjectListComponent_ng_container_0_Conditional_33_For_3_Conditional_32_Template, 5, 1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 66);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_33_For_3_Template_div_click_33_listener($event) {
      \u0275\u0275restoreView(_r8);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(34, "button", 67);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_33_For_3_Template_button_click_34_listener($event) {
      const project_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSection(project_r9, "signup", $event));
    });
    \u0275\u0275element(35, "mat-icon", 68);
    \u0275\u0275elementStart(36, "span", 69);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "span", 70);
    \u0275\u0275text(39, "\u203A");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "button", 67);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_33_For_3_Template_button_click_40_listener($event) {
      const project_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSection(project_r9, "documents", $event));
    });
    \u0275\u0275element(41, "mat-icon", 71);
    \u0275\u0275elementStart(42, "span", 69);
    \u0275\u0275text(43);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "span", 70);
    \u0275\u0275text(45, "\u203A");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "button", 67);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_33_For_3_Template_button_click_46_listener($event) {
      const project_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSection(project_r9, "liveness", $event));
    });
    \u0275\u0275element(47, "mat-icon", 72);
    \u0275\u0275elementStart(48, "span", 69);
    \u0275\u0275text(49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "span", 70);
    \u0275\u0275text(51, "\u203A");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "button", 73);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_33_For_3_Template_button_click_52_listener($event) {
      const project_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSection(project_r9, "api", $event));
    });
    \u0275\u0275element(53, "mat-icon", 74);
    \u0275\u0275elementStart(54, "span", 69);
    \u0275\u0275text(55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "span", 70);
    \u0275\u0275text(57, "\u203A");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(58, "div", 75);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_33_For_3_Template_div_click_58_listener($event) {
      \u0275\u0275restoreView(_r8);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(59, "div", 76);
    \u0275\u0275text(60);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "div", 77);
    \u0275\u0275repeaterCreate(62, ProjectListComponent_ng_container_0_Conditional_33_For_3_For_63_Template, 2, 3, "div", 78, _forTrack0);
    \u0275\u0275elementStart(64, "button", 79);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_33_For_3_Template_button_click_64_listener($event) {
      const project_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      ctx_r1.openStaff(project_r9, $event);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275text(65, " + ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(66, "div", 80);
    \u0275\u0275text(67);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "div", 81);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_33_For_3_Template_div_click_68_listener($event) {
      \u0275\u0275restoreView(_r8);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(69, "button", 82);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_33_For_3_Template_button_click_69_listener($event) {
      const project_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openLiveEnrollment(project_r9, $event));
    });
    \u0275\u0275element(70, "mat-icon", 83);
    \u0275\u0275text(71);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(72, "div", 84)(73, "button", 85);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_33_For_3_Template_button_click_73_listener($event) {
      const project_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openProject(project_r9, $event));
    });
    \u0275\u0275text(74);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(75, "button", 86);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_33_For_3_Template_button_click_75_listener($event) {
      const project_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openRecords(project_r9, $event));
    });
    \u0275\u0275text(76);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_17_0;
    const project_r9 = ctx.$implicit;
    const projectMenu_r16 = \u0275\u0275reference(13);
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275storeLet(ctx_r1.modeBadge(project_r9));
    \u0275\u0275advance(4);
    \u0275\u0275conditional((project_r9.branding == null ? null : project_r9.branding.logo) ? 4 : 5);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(project_r9.name || project_r9._id);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_17_0 = ctx_r1.currentFlow(project_r9)) ? 9 : -1, tmp_17_0);
    \u0275\u0275advance();
    \u0275\u0275property("matMenuTriggerFor", projectMenu_r16);
    \u0275\u0275attribute("aria-label", t_r4("smartEnrollProjects.list.moreActions"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.list.menuLiveEnrollment"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.list.copyLiveUrl"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.list.menuSecurity"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.list.menuEdit"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.list.menuRecords"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.list.menuStaff"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canDeleteProject() ? 32 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.list.signupForm"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.list.documents"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.list.biometrics"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.list.apiIntegration"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.list.members"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.membersForCard(project_r9).slice(0, 5));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", t_r4("smartEnrollProjects.list.addMember"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", t_r4("smartEnrollProjects.updated"), ": ", ctx_r1.formatUpdated(project_r9.updatedAt), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.list.openLiveEnrollment"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.list.edit"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.list.seeLogs"), " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275template(1, ProjectListComponent_ng_container_0_Conditional_33_Conditional_1_Template, 12, 4, "button", 43);
    \u0275\u0275repeaterCreate(2, ProjectListComponent_ng_container_0_Conditional_33_For_3_Template, 77, 24, "article", 44, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canCreateProject() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.filteredProjects());
  }
}
function ProjectListComponent_ng_container_0_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "aside", 23);
    \u0275\u0275element(1, "usage-quota-preview", 104);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("plan", ctx);
  }
}
function ProjectListComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 2)(2, "div", 3)(3, "header", 4)(4, "div", 5);
    \u0275\u0275element(5, "mat-icon", 6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div")(7, "h1", 7);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 8);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 9)(12, "a", 10);
    \u0275\u0275text(13, "Verifik");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 11);
    \u0275\u0275text(15, "/");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 12);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 11);
    \u0275\u0275text(19, "/");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 12);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(22, ProjectListComponent_ng_container_0_Conditional_22_Template, 1, 1, "unified-credit-chip", 13)(23, ProjectListComponent_ng_container_0_Conditional_23_Template, 1, 1);
    \u0275\u0275elementStart(24, "div", 14);
    \u0275\u0275template(25, ProjectListComponent_ng_container_0_Conditional_25_Template, 7, 7, "div", 15)(26, ProjectListComponent_ng_container_0_Conditional_26_Template, 1, 0, "span");
    \u0275\u0275elementStart(27, "app-team-filter-select", 16);
    \u0275\u0275listener("valueChange", function ProjectListComponent_ng_container_0_Template_app_team_filter_select_valueChange_27_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onTeamFilterChange($event));
    })("teamsLoaded", function ProjectListComponent_ng_container_0_Template_app_team_filter_select_teamsLoaded_27_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.availableTeams.set($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 17)(29, "div", 18);
    \u0275\u0275template(30, ProjectListComponent_ng_container_0_Conditional_30_Template, 2, 0, "div", 19)(31, ProjectListComponent_ng_container_0_Conditional_31_Template, 3, 3, "div", 20)(32, ProjectListComponent_ng_container_0_Conditional_32_Template, 5, 3, "div", 21)(33, ProjectListComponent_ng_container_0_Conditional_33_Template, 4, 1, "div", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275template(34, ProjectListComponent_ng_container_0_Conditional_34_Template, 2, 1, "aside", 23);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_11_0;
    const t_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.subtitle"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r4("nav.smart_enroll"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.title"));
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.hasLegacyQuotaPlan() && !ctx_r1.loading() ? 22 : 23);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.hasHumanIdProjects() ? 25 : 26);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r1.selectedTeam());
    \u0275\u0275advance();
    \u0275\u0275classProp("workspace--split", !!ctx_r1.activePlan() && !ctx_r1.loading() && !ctx_r1.error());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.loading() ? 30 : ctx_r1.error() ? 31 : ctx_r1.projects().length === 0 ? 32 : 33);
    \u0275\u0275advance(4);
    \u0275\u0275conditional((tmp_11_0 = !ctx_r1.loading() && !ctx_r1.error() && ctx_r1.activePlan()) ? 34 : -1, tmp_11_0);
  }
}
var ProjectListComponent = class _ProjectListComponent {
  constructor() {
    this._clipboard = inject(Clipboard);
    this._projectsService = inject(SmartEnrollProjectsService);
    this._router = inject(Router);
    this._authGate = inject(AuthRequiredGateService);
    this._dialog = inject(MatDialog);
    this._snackBar = inject(MatSnackBar);
    this._transloco = inject(TranslocoService);
    this._onboardingService = inject(OnboardingService);
    this._permissions = inject(StaffPermissionService);
    this.projects = signal([]);
    this.loading = signal(true);
    this.error = signal(null);
    this.activePlan = signal(null);
    this.hasLegacyQuotaPlan = signal(false);
    this.selectedTeam = signal("");
    this.availableTeams = signal([]);
    this.modeFilter = signal("all");
    this.billingGuardError = signal(null);
    this.seedingDemo = signal(false);
    this.filteredProjects = computed(() => {
      const filter = this.modeFilter();
      return this.projects().filter((project) => matchesEnrollModeFilter(project, filter));
    });
    this.hasHumanIdProjects = computed(() => this.projects().some((project) => resolveEnrollModeBadge(project) !== "full_kyc"));
  }
  setModeFilter(filter) {
    this.modeFilter.set(filter);
  }
  onTeamFilterChange(teamId) {
    this.selectedTeam.set(teamId || "");
    this.loading.set(true);
    this._loadProjects();
  }
  teamBadge(project) {
    return extractProjectTeam(project.team, this.availableTeams());
  }
  modeBadge(project) {
    return resolveEnrollModeBadge(project);
  }
  isActiveUser(project) {
    return isActiveUserHumanId(project);
  }
  ngOnInit() {
    this._authGate.runWithAuthOrDialog({
      onAuthenticated: () => this._loadProjectsAfterAuthGate(),
      panelClass: "auth-required-dialog"
    });
  }
  _loadProjectsAfterAuthGate() {
    const user = this._projectsService.parseStoredUser();
    if (user?.staff) {
      this._loadProjects();
      return;
    }
    forkJoin({
      plans: this._projectsService.getActiveSmartEnrollPlans().pipe(catchError(() => of({ data: [] }))),
      settings: this._projectsService.getClientSettings().pipe(catchError(() => of({ data: void 0 })))
    }).subscribe({
      next: ({ plans, settings }) => {
        const rows = plans?.data ?? [];
        const settingsData = settings?.data;
        const showLegacyQuota = hasActiveUnmigratedLegacyPlan(settingsData, rows.length);
        this.hasLegacyQuotaPlan.set(showLegacyQuota);
        this.activePlan.set(showLegacyQuota ? rows[0] ?? null : null);
        if (rows.length > 0) {
          this._onboardingService.markTaskCompletedLocally("subscribe_smart_enroll");
        }
        this._loadProjects();
      },
      error: () => {
        this.hasLegacyQuotaPlan.set(false);
        this.activePlan.set(null);
        this._loadProjects();
      }
    });
  }
  goToPlans() {
    this._router.navigate(["/subscription-plans"], { queryParams: { focus: "smart-enroll" } });
  }
  /** Staff users cannot create workspace projects — list is scoped to assignments only. */
  isWorkspaceStaff() {
    return !!this._projectsService.parseStoredUser()?.staff;
  }
  canCreateProject() {
    return this._permissions.can("smartEnrollProjects", "create") || this._permissions.can("humanAuthn", "create");
  }
  canUpdateProject() {
    return this._permissions.can("smartEnrollProjects", "update") || this._permissions.can("humanAuthn", "update");
  }
  canDeleteProject() {
    return this._permissions.can("smartEnrollProjects", "delete") || this._permissions.can("humanAuthn", "delete");
  }
  /** Opens the Smart Enroll setup wizard (`/projects/new/setup/0`). */
  createProject() {
    this._router.navigate(["/smart-enroll/projects", "new", "setup", "0"]);
  }
  /** Loads the unified SmartEnroll + HumanID demo project (linked with SmartFleet Live Demo). */
  loadDemoProject() {
    if (this.seedingDemo())
      return;
    this.seedingDemo.set(true);
    this._projectsService.seedDemoProject().subscribe({
      next: () => {
        this.seedingDemo.set(false);
        this._loadProjects();
      },
      error: () => {
        this.seedingDemo.set(false);
        this._snackBar.open(this._transloco.translate("smartEnrollProjects.demoSeedError"), void 0, { duration: 4e3 });
      }
    });
  }
  openProject(project, event) {
    event?.stopPropagation();
    this._router.navigate(["/smart-enroll/projects", project._id]);
  }
  /** Incomplete drafts reopen the wizard on the step that was saved. */
  openProjectOrResume(project, event) {
    event?.stopPropagation();
    if (!isIncompleteSmartAccessWizard(project, 6)) {
      this.openProject(project);
      return;
    }
    void this._router.navigate([
      "/smart-enroll/projects",
      project._id,
      "setup",
      resumeStepIndex(project, 6)
    ]);
  }
  openRecords(project, event) {
    event?.stopPropagation();
    this._router.navigate(["/smart-enroll/projects", project._id, "records"]);
  }
  openStaff(project, event) {
    event?.stopPropagation();
    this._router.navigate(["/smart-enroll/projects", project._id, "staff"]);
  }
  openSecurityModal(project, event) {
    event?.stopPropagation();
    const ref = this._dialog.open(ProjectSecurityModalComponent, {
      data: { project },
      width: "600px",
      maxWidth: "90vw",
      disableClose: false,
      panelClass: PROJECT_SECURITY_DIALOG_PANEL_CLASS
    });
    ref.afterClosed().subscribe((saved) => {
      if (saved) {
        this._loadProjects();
      }
    });
  }
  openDeleteProjectDialog(project, event) {
    event?.stopPropagation();
    if (!project?._id || !this.canDeleteProject())
      return;
    const ref = this._dialog.open(ProjectDeleteDialogComponent, {
      width: "460px",
      maxWidth: "95vw",
      data: { project }
    });
    ref.afterClosed().subscribe((result) => {
      if (result?.deleted) {
        this.projects.update((list) => list.filter((p) => p._id !== project._id));
        this._snackBar.open(this._transloco.translate("smartEnrollProjects.deleteDialog.successToast", {
          name: project.name || ""
        }), void 0, { duration: 2800 });
      }
    });
  }
  /**
   * Public Smart Enroll entry on the KYC / access host (`/verify/:projectId` or `/sign-up/:projectId`).
   */
  liveEnrollmentUrl(project) {
    const base = (environment.kycBaseUrl ?? "").replace(/\/+$/, "");
    const flow = this.currentFlow(project);
    const isHumanIdFlow = flow?.type === "humanAuthn" || Boolean(flow?.humanAuthn?.enabled);
    const segment = isHumanIdFlow ? "verify" : enrollmentSegment(readEnrollmentClient(flow));
    return `${base}/${segment}/${project._id}`;
  }
  openLiveEnrollment(project, event) {
    event?.stopPropagation();
    const url = this.liveEnrollmentUrl(project);
    if (typeof window !== "undefined") {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }
  copyLiveEnrollmentUrl(project, event) {
    event?.stopPropagation();
    this._clipboard.copy(this.liveEnrollmentUrl(project));
  }
  openSection(project, section, event) {
    event.stopPropagation();
    this._router.navigate(["/smart-enroll/projects", project._id], {
      queryParams: { section }
    });
  }
  membersForCard(project) {
    return (project.projectMembers ?? []).filter((m) => m.staff);
  }
  formatAcronym(name) {
    if (!name?.trim())
      return "?";
    const matches = name.match(/\b(\w)/g);
    return matches?.slice(0, 2).join("").toUpperCase() ?? "?";
  }
  onFlowStatusToggle(event, project) {
    const flow = this.currentFlow(project);
    if (!flow?._id) {
      event.source.checked = !event.source.checked;
      return;
    }
    this.billingGuardError.set(null);
    const nextStatus = event.checked ? "active" : "draft";
    this._projectsService.updateProjectFlow(flow._id, { status: nextStatus }).subscribe({
      next: (res) => {
        const status = res?.data?.status ?? nextStatus;
        this.projects.update((list) => list.map((p) => {
          if (p._id !== project._id)
            return p;
          return __spreadProps(__spreadValues({}, p), {
            projectFlows: p.projectFlows?.map((f) => f._id === flow._id ? __spreadProps(__spreadValues({}, f), { status }) : f) ?? []
          });
        }));
      },
      error: (err) => {
        event.source.checked = !event.checked;
        const billingErr = extractBillingGuardError(err);
        if (billingErr) {
          this.billingGuardError.set(billingErr);
          const ref = this._snackBar.open(this._transloco.translate(`smartEnrollProjects.billingGuard.${billingErr.code}.title`), this._transloco.translate("smartEnrollProjects.billingGuard.addCredits"), { duration: 5e3 });
          ref.onAction().subscribe(() => this._router.navigate(["/add-credits"]));
        }
      }
    });
  }
  flowToggleChecked(flow) {
    return !!flow?.status && flow.status !== "draft";
  }
  currentFlow(project) {
    return pickPrimaryEnrollFlow(project);
  }
  isV2Project(project) {
    const flow = this.currentFlow(project);
    return flow?.type === "humanAuthn" || Boolean(flow?.humanAuthn?.enabled) || readEnrollmentClient(flow) === "v2";
  }
  projectStyleLabel(project) {
    const flow = this.currentFlow(project);
    const style = readVerifyStyle(flow);
    if (!style)
      return null;
    const labels = VERIFY_STYLE_LABELS[style];
    if (!labels)
      return style.toUpperCase();
    const lang = (this._transloco?.getActiveLang() || "es").toLowerCase();
    return lang.startsWith("es") ? labels.es : labels.en;
  }
  isDraftFlow(flow) {
    return !flow?.status || flow.status === "draft";
  }
  formatUpdated(date) {
    if (!date)
      return "\u2014";
    return DateTime.fromISO(date).toFormat("MMM dd, yyyy");
  }
  _loadProjects() {
    const team = this.selectedTeam() || void 0;
    this._projectsService.listProjects(team).subscribe({
      next: (list) => {
        this.projects.set((list || []).filter((p) => p.target !== "business"));
        this.loading.set(false);
      },
      error: () => {
        this.error.set("smartEnrollProjects.loadError");
        this.loading.set(false);
      }
    });
  }
  static {
    this.\u0275fac = function ProjectListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProjectListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProjectListComponent, selectors: [["project-list"]], decls: 1, vars: 0, consts: [["projectMenu", "matMenu"], [4, "transloco"], [1, "page"], [1, "inner"], [1, "hero"], [1, "hero-icon"], ["svgIcon", "heroicons_outline:rectangle-stack"], [1, "title"], [1, "subtitle"], [1, "crumb"], ["routerLink", "/chat", 1, "crumb-link"], [1, "crumb-sep"], [1, "crumb-here"], ["product", "smartEnroll", 3, "guardError"], [1, "mb-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-3"], ["role", "group", 1, "inline-flex", "flex-wrap", "items-center", "gap-1.5"], [3, "valueChange", "teamsLoaded", "value"], [1, "workspace"], [1, "workspace__main"], [1, "state-loading"], [1, "banner-error"], [1, "empty-hero-card"], [1, "grid"], [1, "workspace__aside"], ["role", "alert", 1, "relative", "mb-5", "overflow-hidden", "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "rounded-2xl", "border", "border-rose-200/90", "bg-gradient-to-r", "from-rose-50", "via-white", "to-indigo-50/70", "px-4", "py-3.5", "text-sm", "text-rose-950", "shadow-sm", "dark:border-rose-900/60", "dark:from-rose-950/55", "dark:via-gray-900/90", "dark:to-indigo-950/40", "dark:text-rose-100"], [1, "flex", "items-center", "gap-2.5"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-rose-500/20", "bg-gradient-to-br", "from-rose-600", "to-indigo-600", "text-white", "shadow-sm"], [1, "!h-[18px]", "!w-[18px]", "!text-[18px]", "!text-current"], [1, "m-0", "font-semibold"], [1, "m-0", "text-xs", "opacity-90"], [1, "flex", "shrink-0", "items-center", "gap-2"], ["routerLink", "/subscription-plans", 1, "inline-flex", "items-center", "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-1.5", "text-xs", "font-semibold", "text-stone-800", "hover:bg-stone-50", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200", 3, "queryParams"], ["routerLink", "/add-credits", 1, "inline-flex", "items-center", "gap-1", "rounded-xl", "bg-stone-950", "px-3", "py-1.5", "text-xs", "font-semibold", "text-white", "hover:bg-stone-800", "dark:bg-white", "dark:text-stone-950", "dark:hover:bg-stone-200"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "!text-current"], ["type", "button", 1, "rounded-full", "border", "px-3", "py-1.5", "text-xs", "font-semibold", "transition", 3, "click", "ngClass"], ["diameter", "40", "mode", "indeterminate"], [1, "empty-hero-icon"], ["svgIcon", "heroicons_outline:plus-circle"], [1, "empty-hero-title"], [1, "empty-hero-text"], [1, "flex", "flex-wrap", "items-center", "justify-center", "gap-3"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "empty-hero-cta", 3, "click"], ["mat-stroked-button", "", "type", "button", 3, "click", "disabled"], ["type", "button", 1, "card", "card-create"], [1, "card"], ["type", "button", 1, "card", "card-create", 3, "click"], [1, "card-create-icon"], [1, "card-create-copy"], [1, "card-create-title"], [1, "card-create-text"], [1, "card-create-cta"], ["aria-hidden", "true"], [1, "card", 3, "click"], [1, "card-top"], [1, "card-brand"], ["alt", "", 1, "logo", 3, "src"], [1, "logo-fallback"], [1, "card-heading"], [1, "card-title"], [1, "status-row"], ["type", "button", "mat-icon-button", "", 1, "menu-btn", 3, "click", "matMenuTriggerFor"], ["svgIcon", "heroicons_outline:ellipsis-vertical"], ["mat-menu-item", "", "type", "button", 3, "click"], ["svgIcon", "heroicons_outline:arrow-top-right-on-square", 1, "menu-item-icon"], ["svgIcon", "heroicons_outline:link", 1, "menu-item-icon"], ["svgIcon", "heroicons_outline:shield-check", 1, "menu-item-icon"], [1, "rows", 3, "click"], ["type", "button", 1, "row", 3, "click"], ["svgIcon", "heroicons_outline:phone", 1, "row-ic"], [1, "row-label"], ["aria-hidden", "true", 1, "row-chev"], ["svgIcon", "heroicons_outline:envelope", 1, "row-ic"], ["svgIcon", "heroicons_outline:face-smile", 1, "row-ic"], ["type", "button", 1, "row", "row-last", 3, "click"], ["svgIcon", "heroicons_outline:code-bracket", 1, "row-ic"], [1, "members", 3, "click"], [1, "members-label"], [1, "members-strip"], [1, "member-avatar"], ["type", "button", 1, "member-add", 3, "click"], [1, "meta"], [1, "card-actions", 3, "click"], ["type", "button", 1, "btn-live", 3, "click"], ["svgIcon", "heroicons_outline:arrow-top-right-on-square", 1, "btn-live-icon"], [1, "card-actions-row"], ["type", "button", 1, "btn-primary", 3, "click"], ["type", "button", 1, "btn-secondary", 3, "click"], ["svgIcon", "heroicons_outline:folder"], [1, "pill"], [1, "pill-dot"], [1, "inline-flex", "items-center", "rounded-full", "border", "px-2", "py-0.5", "text-[11px]", "font-semibold", 3, "ngClass"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-emerald-200", "bg-emerald-50", "px-2", "py-0.5", "text-[11px]", "font-semibold", "text-emerald-700", "dark:border-emerald-900/60", "dark:bg-emerald-950/40", "dark:text-emerald-300"], [1, "version-badge", "version-badge-v2"], ["title", "V1 (Legacy)", 1, "version-badge", "version-badge-v1"], [1, "demo-badge"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-stone-200", "bg-stone-50", "px-2", "py-0.5", "text-[11px]", "font-medium", "text-stone-700", "dark:border-gray-700", "dark:bg-gray-800/80", "dark:text-stone-200"], ["color", "primary", 3, "click", "change", "checked", "disabled"], [1, "version-badge-tag"], [1, "version-badge-sep"], [1, "version-badge-style"], [1, "h-1.5", "w-1.5", "rounded-full"], ["mat-menu-item", "", "type", "button", 1, "menu-item-danger", 3, "click"], ["svgIcon", "heroicons_outline:trash", 1, "menu-item-icon", "text-rose-600", "dark:text-rose-400"], [1, "text-rose-600", "dark:text-rose-400"], [3, "plan"]], template: function ProjectListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, ProjectListComponent_ng_container_0_Template, 35, 11, "ng-container", 1);
      }
    }, dependencies: [
      ClipboardModule,
      CommonModule,
      NgClass,
      RouterModule,
      RouterLink,
      MatButtonModule,
      MatButton,
      MatIconButton,
      MatDialogModule,
      MatDividerModule,
      MatDivider,
      MatIconModule,
      MatIcon,
      MatMenuModule,
      MatMenu,
      MatMenuItem,
      MatMenuTrigger,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSlideToggleModule,
      MatSlideToggle,
      MatSnackBarModule,
      TranslocoModule,
      TranslocoDirective,
      TranslocoPipe,
      TeamFilterSelectComponent,
      UnifiedCreditChipComponent,
      UsageQuotaPreviewComponent
    ], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.page[_ngcontent-%COMP%] {\n  min-height: 100%;\n  background: rgb(249, 250, 251);\n}\n.inner[_ngcontent-%COMP%] {\n  max-width: 88rem;\n  margin: 0 auto;\n  padding: 2rem 1.25rem 3rem;\n}\n.workspace[_ngcontent-%COMP%] {\n  display: block;\n}\n.workspace--split[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 3fr) minmax(17rem, 2fr);\n  gap: 1.5rem;\n  align-items: start;\n}\n.workspace__aside[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 1.25rem;\n}\n.workspace--split[_ngcontent-%COMP%]   .grid[_ngcontent-%COMP%] {\n  grid-template-columns: 1fr;\n}\n@media (max-width: 960px) {\n  .workspace--split[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .workspace__aside[_ngcontent-%COMP%] {\n    position: static;\n  }\n}\n.hero[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.hero-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  background: rgb(239, 246, 255);\n  border: 1px solid rgb(219, 234, 254);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgb(37, 99, 235);\n  flex-shrink: 0;\n}\n.hero-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 26px;\n  height: 26px;\n  font-size: 26px;\n}\n.title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.875rem;\n  font-weight: 650;\n  letter-spacing: -0.03em;\n  color: rgb(17, 24, 39);\n}\n.subtitle[_ngcontent-%COMP%] {\n  margin: 0.4rem 0 0;\n  font-size: 1rem;\n  color: rgb(107, 114, 128);\n  line-height: 1.45;\n}\n.crumb[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: rgb(107, 114, 128);\n  margin-bottom: 1.5rem;\n}\n.crumb-link[_ngcontent-%COMP%] {\n  color: rgb(55, 65, 81);\n  text-decoration: underline;\n  text-underline-offset: 3px;\n}\n.crumb-sep[_ngcontent-%COMP%] {\n  margin: 0 0.35rem;\n  color: rgb(209, 213, 219);\n}\n.crumb-here[_ngcontent-%COMP%] {\n  color: rgb(75, 85, 99);\n}\n.workspace--split[_ngcontent-%COMP%]   .empty-hero-card[_ngcontent-%COMP%] {\n  max-width: none;\n}\n.usage-teaser[_ngcontent-%COMP%] {\n  max-width: 28rem;\n}\n.state-loading[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 4rem;\n}\n.banner-error[_ngcontent-%COMP%] {\n  border-radius: 12px;\n  border: 1px solid rgb(254, 202, 202);\n  background: rgb(254, 242, 242);\n  color: rgb(127, 29, 29);\n  padding: 0.85rem 1rem;\n  font-size: 0.9rem;\n}\n.plan-gate[_ngcontent-%COMP%] {\n  border-radius: 16px;\n  background: rgb(15, 23, 42);\n  color: #fff;\n  padding: 1.75rem 1.5rem 1.5rem;\n  max-width: 32rem;\n}\n.plan-gate-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.15rem;\n  font-weight: 650;\n}\n.plan-gate-text[_ngcontent-%COMP%] {\n  margin: 0.5rem 0 0;\n  font-size: 0.9rem;\n  color: rgb(203, 213, 225);\n}\n.plan-gate-muted[_ngcontent-%COMP%] {\n  margin: 0.75rem 0 0;\n  font-size: 0.85rem;\n  color: rgb(148, 163, 184);\n  line-height: 1.5;\n}\n.plan-gate-cta[_ngcontent-%COMP%] {\n  margin-top: 1.25rem;\n  width: 100%;\n  border-radius: 12px;\n}\n.empty-hero-card[_ngcontent-%COMP%] {\n  max-width: 36rem;\n  margin: 0 auto;\n  text-align: center;\n  padding: 2.75rem 1.75rem 2.25rem;\n  border-radius: 18px;\n  border: 1px solid rgb(229, 231, 235);\n  background:\n    linear-gradient(\n      180deg,\n      #fff 0%,\n      rgb(248, 250, 252) 100%);\n  box-shadow: 0 8px 32px rgba(15, 23, 42, 0.08);\n}\n.empty-hero-icon[_ngcontent-%COMP%] {\n  width: 4rem;\n  height: 4rem;\n  margin: 0 auto 1.25rem;\n  border-radius: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgb(239, 246, 255);\n  border: 1px solid rgb(219, 234, 254);\n  color: rgb(37, 99, 235);\n}\n.empty-hero-icon--muted[_ngcontent-%COMP%] {\n  background: rgb(243, 244, 246);\n  border-color: rgb(229, 231, 235);\n  color: rgb(107, 114, 128);\n}\n.empty-hero-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 2.25rem;\n  height: 2.25rem;\n  font-size: 2.25rem;\n}\n.empty-hero-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.35rem;\n  font-weight: 650;\n  letter-spacing: -0.02em;\n  color: rgb(17, 24, 39);\n  line-height: 1.3;\n}\n.empty-hero-text[_ngcontent-%COMP%] {\n  margin: 0.65rem auto 0;\n  max-width: 26rem;\n  font-size: 0.9375rem;\n  line-height: 1.55;\n  color: rgb(107, 114, 128);\n}\n.empty-hero-cta[_ngcontent-%COMP%] {\n  margin-top: 1.5rem;\n  min-width: 12rem;\n  border-radius: 12px !important;\n  padding: 0.5rem 1.25rem !important;\n  font-weight: 600 !important;\n}\n.empty-hero-cta[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  margin-right: 0.35rem;\n  vertical-align: middle;\n  width: 1.15rem;\n  height: 1.15rem;\n  font-size: 1.15rem;\n}\n.dark[_nghost-%COMP%]   .page[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .page[_ngcontent-%COMP%] {\n  background: #0f0f1f;\n}\n.dark[_nghost-%COMP%]   .title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .subtitle[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .subtitle[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .crumb[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .crumb[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .crumb-sep[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .crumb-sep[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .crumb-link[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .crumb-link[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .crumb-here[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .crumb-here[_ngcontent-%COMP%] {\n  color: rgb(226, 232, 240);\n}\n.dark[_nghost-%COMP%]   .empty-hero-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .empty-hero-card[_ngcontent-%COMP%] {\n  border-color: rgba(255, 255, 255, 0.1);\n  background:\n    linear-gradient(\n      180deg,\n      #11122a 0%,\n      #161828 100%);\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);\n}\n.dark[_nghost-%COMP%]   .empty-hero-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .empty-hero-icon[_ngcontent-%COMP%] {\n  background: rgba(43, 58, 240, 0.15);\n  border-color: rgba(79, 90, 246, 0.28);\n  color: rgb(129, 140, 248);\n}\n.dark[_nghost-%COMP%]   .empty-hero-icon--muted[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .empty-hero-icon--muted[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.06);\n  border-color: rgba(255, 255, 255, 0.1);\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .empty-hero-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .empty-hero-title[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .empty-hero-text[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .empty-hero-text[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .hero-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .hero-icon[_ngcontent-%COMP%] {\n  background: rgba(43, 58, 240, 0.15);\n  border-color: rgba(79, 90, 246, 0.28);\n  color: rgb(129, 140, 248);\n}\n.dark[_nghost-%COMP%]   .banner-error[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .banner-error[_ngcontent-%COMP%] {\n  background: rgba(127, 29, 29, 0.28);\n  border-color: rgba(248, 113, 113, 0.4);\n  color: rgb(254, 202, 202);\n}\n.dark[_nghost-%COMP%]   .card[_ngcontent-%COMP%]:not(.card-create), .dark   [_nghost-%COMP%]   .card[_ngcontent-%COMP%]:not(.card-create) {\n  border-color: rgba(255, 255, 255, 0.1);\n  background:\n    linear-gradient(\n      180deg,\n      #11122a 0%,\n      #161828 100%);\n  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2);\n}\n.dark[_nghost-%COMP%]   .card[_ngcontent-%COMP%]:not(.card-create):hover, .dark   [_nghost-%COMP%]   .card[_ngcontent-%COMP%]:not(.card-create):hover {\n  border-color: rgba(255, 255, 255, 0.16);\n  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);\n}\n.dark[_nghost-%COMP%]   .logo[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .logo[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.94);\n  padding: 5px;\n  box-sizing: border-box;\n  border: 1px solid rgba(255, 255, 255, 0.14);\n}\n.dark[_nghost-%COMP%]   .logo-fallback[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .logo-fallback[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.06);\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .card-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-title[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.2);\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  background: rgb(96, 165, 250);\n}\n.dark[_nghost-%COMP%]   .pill-off[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pill-off[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.06);\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .pill-off[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pill-off[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  background: rgb(100, 116, 139);\n}\n.dark[_nghost-%COMP%]   .demo-badge[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .demo-badge[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .version-badge-v2[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .version-badge-v2[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.16);\n  color: #6ee7b7;\n  border-color: rgba(52, 211, 153, 0.35);\n}\n.dark[_nghost-%COMP%]   .version-badge-v1[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .version-badge-v1[_ngcontent-%COMP%] {\n  background: rgba(148, 163, 184, 0.12);\n  color: #94a3b8;\n  border-color: rgba(148, 163, 184, 0.22);\n}\n.dark[_nghost-%COMP%]   .menu-btn[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .menu-btn[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n  border-color: rgba(255, 255, 255, 0.1);\n  background: rgba(255, 255, 255, 0.04);\n  box-shadow: none;\n}\n.dark[_nghost-%COMP%]   .menu-btn[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .menu-btn[_ngcontent-%COMP%]:hover {\n  color: #f8fafc;\n  background: rgba(255, 255, 255, 0.08);\n  border-color: rgba(255, 255, 255, 0.16);\n}\n.dark[_nghost-%COMP%]   .rows[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .rows[_ngcontent-%COMP%] {\n  border-top-color: rgba(255, 255, 255, 0.06);\n}\n.dark[_nghost-%COMP%]   .row[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .row[_ngcontent-%COMP%] {\n  border-bottom-color: rgba(255, 255, 255, 0.06);\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .row[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .row[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.04);\n}\n.dark[_nghost-%COMP%]   .row-ic[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .row-ic[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .row-chev[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .row-chev[_ngcontent-%COMP%] {\n  color: rgb(129, 140, 248);\n}\n.dark[_nghost-%COMP%]   .members-label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .members-label[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .member-add[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .member-add[_ngcontent-%COMP%] {\n  border-color: rgba(255, 255, 255, 0.15);\n  background: rgba(255, 255, 255, 0.04);\n  color: rgb(129, 140, 248);\n}\n.dark[_nghost-%COMP%]   .member-add[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .member-add[_ngcontent-%COMP%]:hover {\n  border-color: rgb(96, 165, 250);\n  background: rgba(37, 99, 235, 0.15);\n}\n.dark[_nghost-%COMP%]   .meta[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .meta[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%] {\n  background: transparent;\n  border-color: rgb(96, 165, 250);\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%]:hover {\n  background: rgba(37, 99, 235, 0.15);\n  border-color: rgb(129, 140, 248);\n  color: rgb(191, 219, 254);\n}\n.dark[_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%]:active, .dark   [_nghost-%COMP%]   .btn-live[_ngcontent-%COMP%]:active {\n  background: rgba(37, 99, 235, 0.25);\n}\n.dark[_nghost-%COMP%]   .btn-secondary[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .btn-secondary[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.04);\n  color: #f8fafc;\n  border-color: rgba(255, 255, 255, 0.1);\n}\n.dark[_nghost-%COMP%]   .btn-secondary[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .btn-secondary[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.08);\n  border-color: rgba(255, 255, 255, 0.16);\n}\n.grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1.25rem;\n}\n@media (min-width: 900px) {\n  .grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n.card[_ngcontent-%COMP%] {\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 16px;\n  background: #fff;\n  padding: 1.1rem 1.15rem 1rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.65rem;\n  cursor: pointer;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n  text-align: left;\n}\n.card[_ngcontent-%COMP%]:hover {\n  border-color: rgb(209, 213, 219);\n  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);\n}\n.card-create[_ngcontent-%COMP%] {\n  appearance: none;\n  background:\n    linear-gradient(\n      180deg,\n      rgb(239, 246, 255) 0%,\n      #ffffff 100%);\n  border-style: dashed;\n  border-color: rgb(191, 219, 254);\n  align-items: stretch;\n  text-align: left;\n  cursor: pointer;\n  transition:\n    border-color 0.15s ease,\n    background 0.15s ease,\n    box-shadow 0.15s ease,\n    transform 0.15s ease;\n}\n.card-create[_ngcontent-%COMP%]:hover {\n  border-color: rgb(96, 165, 250);\n  background:\n    linear-gradient(\n      180deg,\n      rgb(219, 234, 254) 0%,\n      #ffffff 100%);\n  box-shadow: 0 6px 18px rgba(37, 99, 235, 0.12);\n  transform: translateY(-1px);\n}\n.card-create[_ngcontent-%COMP%]:focus-visible {\n  outline: none;\n  border-color: rgb(37, 99, 235);\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.25);\n}\n.card-create-icon[_ngcontent-%COMP%] {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  background: rgb(219, 234, 254);\n  color: rgb(37, 99, 235);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.card-create-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1.85rem;\n  height: 1.85rem;\n  font-size: 1.85rem;\n}\n.card-create-copy[_ngcontent-%COMP%] {\n  flex: 1 1 auto;\n  min-width: 0;\n}\n.card-create-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.05rem;\n  font-weight: 650;\n  letter-spacing: -0.01em;\n  color: rgb(17, 24, 39);\n}\n.card-create-text[_ngcontent-%COMP%] {\n  margin: 0.35rem 0 0;\n  color: rgb(75, 85, 99);\n  font-size: 0.875rem;\n  line-height: 1.5;\n}\n.card-create-cta[_ngcontent-%COMP%] {\n  margin-top: auto;\n  align-self: flex-end;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.55rem 1rem;\n  border-radius: 999px;\n  background: rgb(37, 99, 235);\n  color: #fff;\n  font-weight: 600;\n  font-size: 0.875rem;\n}\n.dark[_nghost-%COMP%]   .card-create[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-create[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      180deg,\n      rgba(37, 99, 235, 0.12) 0%,\n      rgba(15, 15, 31, 0.6) 100%);\n  border-color: rgba(96, 165, 250, 0.35);\n}\n.dark[_nghost-%COMP%]   .card-create[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .card-create[_ngcontent-%COMP%]:hover {\n  border-color: rgb(96, 165, 250);\n  background:\n    linear-gradient(\n      180deg,\n      rgba(37, 99, 235, 0.2) 0%,\n      rgba(15, 15, 31, 0.6) 100%);\n}\n.dark[_nghost-%COMP%]   .card-create-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-create-icon[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.18);\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .card-create-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-create-title[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .card-create-text[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-create-text[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.card-top[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: start;\n  gap: 0.65rem;\n  position: relative;\n}\n.card-brand[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.logo[_ngcontent-%COMP%] {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  object-fit: contain;\n}\n.logo-fallback[_ngcontent-%COMP%] {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  background: rgb(243, 244, 246);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgb(107, 114, 128);\n}\n.card-heading[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.card-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.05rem;\n  font-weight: 650;\n  color: rgb(17, 24, 39);\n  line-height: 1.3;\n}\n.status-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.5rem;\n  margin-top: 0.35rem;\n}\n.pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  border-radius: 999px;\n  padding: 0.2rem 0.55rem 0.2rem 0.4rem;\n  font-size: 0.72rem;\n  font-weight: 650;\n  letter-spacing: 0.02em;\n}\n.pill-dot[_ngcontent-%COMP%] {\n  width: 6px;\n  height: 6px;\n  border-radius: 999px;\n  flex-shrink: 0;\n}\n.pill-on[_ngcontent-%COMP%] {\n  background: rgb(219, 234, 254);\n  color: rgb(30, 64, 175);\n}\n.pill-on[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  background: rgb(37, 99, 235);\n}\n.pill-off[_ngcontent-%COMP%] {\n  background: rgb(243, 244, 246);\n  color: rgb(75, 85, 99);\n}\n.pill-off[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  background: rgb(156, 163, 175);\n}\n.demo-badge[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 500;\n  color: rgb(107, 114, 128);\n  letter-spacing: 0.01em;\n}\n.version-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.25rem;\n  border-radius: 999px;\n  padding: 0.18rem 0.55rem;\n  font-size: 0.7rem;\n  line-height: 1;\n  letter-spacing: 0.02em;\n  border: 1px solid transparent;\n}\n.version-badge-tag[_ngcontent-%COMP%] {\n  font-weight: 750;\n}\n.version-badge-sep[_ngcontent-%COMP%] {\n  opacity: 0.6;\n  font-weight: 600;\n}\n.version-badge-style[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n.version-badge-v2[_ngcontent-%COMP%] {\n  background: #ecfdf5;\n  color: #047857;\n  border-color: rgba(16, 185, 129, 0.28);\n}\n.version-badge-v1[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  color: #64748b;\n  border-color: rgba(148, 163, 184, 0.25);\n  font-weight: 700;\n}\n.menu-btn[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  margin: 0;\n  justify-self: end;\n  align-self: start;\n  color: rgb(55, 65, 81);\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 999px;\n  background: rgb(255, 255, 255);\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05);\n}\n.menu-btn[_ngcontent-%COMP%]:hover {\n  color: rgb(17, 24, 39);\n  background: rgb(249, 250, 251);\n  border-color: rgb(209, 213, 219);\n}\n.menu-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n  font-size: 22px;\n}\n.menu-item-icon[_ngcontent-%COMP%] {\n  width: 1.15rem !important;\n  height: 1.15rem !important;\n  font-size: 1.15rem !important;\n  margin-right: 0.65rem;\n  vertical-align: middle;\n  color: rgb(107, 114, 128);\n}\n.rows[_ngcontent-%COMP%] {\n  border-top: 1px solid rgb(243, 244, 246);\n  margin-top: 0.15rem;\n}\n.row[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.65rem 0.15rem;\n  border: none;\n  border-bottom: 1px solid rgb(243, 244, 246);\n  background: transparent;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n  color: rgb(17, 24, 39);\n}\n.row-last[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.row[_ngcontent-%COMP%]:hover {\n  background: rgb(249, 250, 251);\n}\n.row-ic[_ngcontent-%COMP%] {\n  width: 1.15rem;\n  height: 1.15rem;\n  font-size: 1.15rem;\n  color: rgb(107, 114, 128);\n  flex-shrink: 0;\n}\n.row-label[_ngcontent-%COMP%] {\n  flex: 1;\n  font-size: 0.9rem;\n  font-weight: 500;\n}\n.row-chev[_ngcontent-%COMP%] {\n  color: rgb(37, 99, 235);\n  font-size: 1.25rem;\n  font-weight: 300;\n  line-height: 1;\n}\n.members[_ngcontent-%COMP%] {\n  padding-top: 0.35rem;\n}\n.members-label[_ngcontent-%COMP%] {\n  font-size: 0.65rem;\n  font-weight: 650;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: rgb(156, 163, 175);\n  margin-bottom: 0.35rem;\n}\n.members-strip[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.35rem;\n}\n.member-avatar[_ngcontent-%COMP%] {\n  width: 2rem;\n  height: 2rem;\n  border-radius: 999px;\n  background:\n    linear-gradient(\n      135deg,\n      rgb(59, 130, 246),\n      rgb(37, 99, 235));\n  color: #fff;\n  font-size: 0.65rem;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.member-add[_ngcontent-%COMP%] {\n  width: 2rem;\n  height: 2rem;\n  border-radius: 999px;\n  border: 1px dashed rgb(209, 213, 219);\n  background: rgb(252, 252, 252);\n  color: rgb(37, 99, 235);\n  font-size: 1.1rem;\n  font-weight: 600;\n  line-height: 1;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.member-add[_ngcontent-%COMP%]:hover {\n  border-color: rgb(59, 130, 246);\n  background: rgb(239, 246, 255);\n}\n.meta[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: rgb(156, 163, 175);\n}\n.card-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.55rem;\n  margin-top: 0.35rem;\n}\n.card-actions-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.btn-live[_ngcontent-%COMP%] {\n  width: 100%;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 999px;\n  padding: 0.62rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  cursor: pointer;\n  color: rgb(37, 99, 235);\n  background: rgb(255, 255, 255);\n  border: 1.5px solid rgb(37, 99, 235);\n  box-shadow: none;\n  transition:\n    background-color 0.15s ease,\n    border-color 0.15s ease,\n    color 0.15s ease;\n}\n.btn-live[_ngcontent-%COMP%]:hover {\n  background: rgb(239, 246, 255);\n  border-color: rgb(29, 78, 216);\n  color: rgb(29, 78, 216);\n}\n.btn-live[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid rgb(59, 130, 246);\n  outline-offset: 2px;\n}\n.btn-live[_ngcontent-%COMP%]:active {\n  background: rgb(219, 234, 254);\n}\n.btn-live-icon[_ngcontent-%COMP%] {\n  width: 1.05rem !important;\n  height: 1.05rem !important;\n  font-size: 1.05rem !important;\n  flex-shrink: 0;\n  color: inherit;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 6rem;\n  border: none;\n  border-radius: 999px;\n  padding: 0.55rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  cursor: pointer;\n  background: rgb(37, 99, 235);\n  color: #fff;\n}\n.btn-primary[_ngcontent-%COMP%]:hover {\n  background: rgb(29, 78, 216);\n}\n.btn-secondary[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 6rem;\n  border-radius: 999px;\n  padding: 0.55rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  cursor: pointer;\n  background: #fff;\n  color: rgb(17, 24, 39);\n  border: 1px solid rgb(229, 231, 235);\n}\n.btn-secondary[_ngcontent-%COMP%]:hover {\n  border-color: rgb(209, 213, 219);\n  background: rgb(249, 250, 251);\n}\n/*# sourceMappingURL=project-list.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProjectListComponent, [{
    type: Component,
    args: [{ selector: "project-list", standalone: true, imports: [
      ClipboardModule,
      CommonModule,
      RouterModule,
      MatButtonModule,
      MatDialogModule,
      MatDividerModule,
      MatIconModule,
      MatMenuModule,
      MatProgressSpinnerModule,
      MatSlideToggleModule,
      MatSnackBarModule,
      TranslocoModule,
      TeamFilterSelectComponent,
      UnifiedCreditChipComponent,
      UsageQuotaPreviewComponent
    ], template: `<ng-container *transloco="let t">
    <div class="page">
        <div class="inner">
            <header class="hero">
                <div class="hero-icon">
                    <mat-icon svgIcon="heroicons_outline:rectangle-stack"></mat-icon>
                </div>
                <div>
                    <h1 class="title">{{ t('smartEnrollProjects.title') }}</h1>
                    <p class="subtitle">{{ t('smartEnrollProjects.subtitle') }}</p>
                </div>
            </header>

            <div class="crumb">
                <a routerLink="/chat" class="crumb-link">Verifik</a>
                <span class="crumb-sep">/</span>
                <span class="crumb-here">{{ t('nav.smart_enroll') }}</span>
                <span class="crumb-sep">/</span>
                <span class="crumb-here">{{ t('smartEnrollProjects.title') }}</span>
            </div>

            @if (!hasLegacyQuotaPlan() && !loading()) {
                <unified-credit-chip
                    product="smartEnroll"
                    [guardError]="billingGuardError()"
                ></unified-credit-chip>
            } @else {
                @if (billingGuardError(); as billErr) {
                    <div
                        class="relative mb-5 overflow-hidden flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200/90 bg-gradient-to-r from-rose-50 via-white to-indigo-50/70 px-4 py-3.5 text-sm text-rose-950 shadow-sm dark:border-rose-900/60 dark:from-rose-950/55 dark:via-gray-900/90 dark:to-indigo-950/40 dark:text-rose-100"
                        role="alert"
                    >
                        <div class="flex items-center gap-2.5">
                            <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-rose-500/20 bg-gradient-to-br from-rose-600 to-indigo-600 text-white shadow-sm">
                                <mat-icon class="!h-[18px] !w-[18px] !text-[18px] !text-current">error_outline</mat-icon>
                            </span>
                            <div>
                                <p class="m-0 font-semibold">
                                    {{ t('smartEnrollProjects.billingGuard.' + billErr.code + '.title') }}
                                </p>
                                <p class="m-0 text-xs opacity-90">
                                    {{ billErr.message || t('smartEnrollProjects.billingGuard.' + billErr.code + '.body') }}
                                </p>
                            </div>
                        </div>
                        <div class="flex shrink-0 items-center gap-2">
                            <a
                                routerLink="/subscription-plans"
                                [queryParams]="{ focus: 'smart-enroll' }"
                                class="inline-flex items-center rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-50 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200"
                            >
                                {{ t('smartEnrollProjects.billingGuard.viewPlans') }}
                            </a>
                            <a
                                routerLink="/add-credits"
                                class="inline-flex items-center gap-1 rounded-xl bg-stone-950 px-3 py-1.5 text-xs font-semibold text-white hover:bg-stone-800 dark:bg-white dark:text-stone-950 dark:hover:bg-stone-200"
                            >
                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px] !text-current">add</mat-icon>
                                <span>{{ t('smartEnrollProjects.billingGuard.addCredits') }}</span>
                            </a>
                        </div>
                    </div>
                }
            }

            <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
                @if (hasHumanIdProjects()) {
                    <div
                        class="inline-flex flex-wrap items-center gap-1.5"
                        role="group"
                        [attr.aria-label]="t('smartEnrollProjects.list.filterAriaLabel')"
                    >
                        <button
                            type="button"
                            (click)="setModeFilter('all')"
                            class="rounded-full border px-3 py-1.5 text-xs font-semibold transition"
                            [ngClass]="
                                modeFilter() === 'all'
                                    ? 'border-stone-950 bg-stone-950 text-white dark:border-white dark:bg-white dark:text-stone-950'
                                    : 'border-stone-200/90 bg-white text-stone-700 hover:bg-stone-50 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200'
                            "
                        >
                            {{ t('smartEnrollProjects.list.filterAll') }}
                        </button>
                        <button
                            type="button"
                            (click)="setModeFilter('full_kyc')"
                            class="rounded-full border px-3 py-1.5 text-xs font-semibold transition"
                            [ngClass]="
                                modeFilter() === 'full_kyc'
                                    ? 'border-stone-950 bg-stone-950 text-white dark:border-white dark:bg-white dark:text-stone-950'
                                    : 'border-stone-200/90 bg-white text-stone-700 hover:bg-stone-50 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200'
                            "
                        >
                            {{ t('smartEnrollProjects.list.filterFullKyc') }}
                        </button>
                        <button
                            type="button"
                            (click)="setModeFilter('human_id')"
                            class="rounded-full border px-3 py-1.5 text-xs font-semibold transition"
                            [ngClass]="
                                modeFilter() === 'human_id'
                                    ? 'border-stone-950 bg-stone-950 text-white dark:border-white dark:bg-white dark:text-stone-950'
                                    : 'border-stone-200/90 bg-white text-stone-700 hover:bg-stone-50 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200'
                            "
                        >
                            {{ t('smartEnrollProjects.list.filterHumanId') }}
                        </button>
                    </div>
                } @else {
                    <span></span>
                }

                <app-team-filter-select
                    [value]="selectedTeam()"
                    (valueChange)="onTeamFilterChange($event)"
                    (teamsLoaded)="availableTeams.set($event)"
                ></app-team-filter-select>
            </div>

            <div
                class="workspace"
                [class.workspace--split]="!!activePlan() && !loading() && !error()"
            >
                <div class="workspace__main">
            @if (loading()) {
                <div class="state-loading">
                    <mat-progress-spinner diameter="40" mode="indeterminate"></mat-progress-spinner>
                </div>
            } @else if (error()) {
                <div class="banner-error">{{ error()! | transloco }}</div>
            } @else if (projects().length === 0) {
                <div class="empty-hero-card">
                    <div class="empty-hero-icon" [class.empty-hero-icon--muted]="!canCreateProject()">
                        <mat-icon svgIcon="heroicons_outline:plus-circle"></mat-icon>
                    </div>
                    @if (!canCreateProject()) {
                        <h2 class="empty-hero-title">{{ t('smartEnrollProjects.emptyStaffTitle') }}</h2>
                        <p class="empty-hero-text">{{ t('smartEnrollProjects.emptyStaffSubtitle') }}</p>
                    } @else {
                        <h2 class="empty-hero-title">{{ t('smartEnrollProjects.emptyHeroTitle') }}</h2>
                        <p class="empty-hero-text">{{ t('smartEnrollProjects.emptyHeroSubtitle') }}</p>
                        <div class="flex flex-wrap items-center justify-center gap-3">
                            <button
                                mat-flat-button
                                color="primary"
                                type="button"
                                class="empty-hero-cta"
                                (click)="createProject()"
                            >
                                <mat-icon svgIcon="heroicons_outline:plus-circle"></mat-icon>
                                {{ t('smartEnrollProjects.createProject') }}
                            </button>
                            <button
                                mat-stroked-button
                                type="button"
                                [disabled]="seedingDemo()"
                                (click)="loadDemoProject()"
                            >
                                <mat-icon>auto_awesome</mat-icon>
                                {{
                                    t(
                                        seedingDemo()
                                            ? 'smartEnrollProjects.loadingDemoProject'
                                            : 'smartEnrollProjects.loadDemoProject'
                                    )
                                }}
                            </button>
                        </div>
                    }
                </div>
            } @else {
                <div class="grid">
                    @if (canCreateProject()) {
                        <button
                            type="button"
                            class="card card-create"
                            (click)="createProject()"
                            [attr.aria-label]="t('smartEnrollProjects.createProject')"
                        >
                            <div class="card-create-icon">
                                <mat-icon svgIcon="heroicons_outline:plus-circle"></mat-icon>
                            </div>
                            <div class="card-create-copy">
                                <h2 class="card-create-title">{{ t('smartEnrollProjects.list.newProjectTitle') }}</h2>
                                <p class="card-create-text">{{ t('smartEnrollProjects.list.newProjectSubtitle') }}</p>
                            </div>
                            <span class="card-create-cta">
                                {{ t('smartEnrollProjects.createProject') }}
                                <span aria-hidden="true">\u203A</span>
                            </span>
                        </button>
                    }

                    @for (project of filteredProjects(); track project._id) {
                        @let mode = modeBadge(project);
                        <article class="card" (click)="openProjectOrResume(project, $event)">
                            <div class="card-top">
                                <div class="card-brand">
                                    @if (project.branding?.logo) {
                                        <img class="logo" [src]="project.branding!.logo" alt="" />
                                    } @else {
                                        <div class="logo-fallback">
                                            <mat-icon svgIcon="heroicons_outline:folder"></mat-icon>
                                        </div>
                                    }
                                </div>
                                <div class="card-heading">
                                    <h2 class="card-title">{{ project.name || project._id }}</h2>
                                    @if (currentFlow(project); as flow) {
                                        <div class="status-row">
                                            <span
                                                class="pill"
                                                [class.pill-on]="!isDraftFlow(flow)"
                                                [class.pill-off]="isDraftFlow(flow)"
                                            >
                                                <span class="pill-dot"></span>
                                                {{
                                                    isDraftFlow(flow)
                                                        ? t('smartEnrollProjects.list.draft')
                                                        : t('smartEnrollProjects.list.active')
                                                }}
                                            </span>
                                            <span
                                                class="inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold"
                                                [ngClass]="{
                                                    'border-stone-200 bg-stone-50 text-stone-700 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200': mode === 'full_kyc',
                                                    'border-blue-100 bg-blue-50 text-blue-600 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-300': mode === 'kyc_human_id' || mode === 'biometric_only',
                                                    'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-300': mode === 'legacy_human_id'
                                                }"
                                            >
                                                {{ t('smartEnrollProjects.list.modeBadge.' + mode) }}
                                            </span>
                                            @if (isActiveUser(project)) {
                                                <span class="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                                                    {{ t('smartEnrollProjects.list.modeBadge.active_user') }}
                                                </span>
                                            }
                                            @if (isV2Project(project)) {
                                                <span class="version-badge version-badge-v2" [attr.title]="projectStyleLabel(project) || 'V2'">
                                                    <span class="version-badge-tag">V2</span>
                                                    @if (projectStyleLabel(project); as style) {
                                                        <span class="version-badge-sep">\xB7</span>
                                                        <span class="version-badge-style">{{ style }}</span>
                                                    }
                                                </span>
                                            } @else {
                                                <span class="version-badge version-badge-v1" title="V1 (Legacy)">V1</span>
                                            }
                                            @if (project.demoMode) {
                                                <span class="demo-badge">({{ t('smartEnrollProjects.list.demoMode') }})</span>
                                            }
                                            @if (teamBadge(project); as tb) {
                                                <span class="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-stone-50 px-2 py-0.5 text-[11px] font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-800/80 dark:text-stone-200">
                                                    <span class="h-1.5 w-1.5 rounded-full" [style.backgroundColor]="tb.color || '#2563eb'"></span>
                                                    {{ tb.name }}
                                                </span>
                                            }
                                            <mat-slide-toggle
                                                color="primary"
                                                [checked]="flowToggleChecked(flow)"
                                                [disabled]="!canUpdateProject()"
                                                (click)="$event.stopPropagation()"
                                                (change)="onFlowStatusToggle($event, project)"
                                            ></mat-slide-toggle>
                                        </div>
                                    }
                                </div>
                                <button
                                    type="button"
                                    mat-icon-button
                                    class="menu-btn"
                                    [matMenuTriggerFor]="projectMenu"
                                    (click)="$event.stopPropagation()"
                                    [attr.aria-label]="t('smartEnrollProjects.list.moreActions')"
                                >
                                    <mat-icon svgIcon="heroicons_outline:ellipsis-vertical"></mat-icon>
                                </button>
                                <mat-menu #projectMenu="matMenu">
                                    <button mat-menu-item type="button" (click)="openLiveEnrollment(project, $event)">
                                        <mat-icon class="menu-item-icon" svgIcon="heroicons_outline:arrow-top-right-on-square"></mat-icon>
                                        <span>{{ t('smartEnrollProjects.list.menuLiveEnrollment') }}</span>
                                    </button>
                                    <button mat-menu-item type="button" (click)="copyLiveEnrollmentUrl(project, $event)">
                                        <mat-icon class="menu-item-icon" svgIcon="heroicons_outline:link"></mat-icon>
                                        <span>{{ t('smartEnrollProjects.list.copyLiveUrl') }}</span>
                                    </button>
                                    <button mat-menu-item type="button" (click)="openSecurityModal(project, $event)">
                                        <mat-icon class="menu-item-icon" svgIcon="heroicons_outline:shield-check"></mat-icon>
                                        <span>{{ t('smartEnrollProjects.list.menuSecurity') }}</span>
                                    </button>
                                    <button mat-menu-item type="button" (click)="openProject(project, $event)">
                                        {{ t('smartEnrollProjects.list.menuEdit') }}
                                    </button>
                                    <button mat-menu-item type="button" (click)="openRecords(project, $event)">
                                        {{ t('smartEnrollProjects.list.menuRecords') }}
                                    </button>
                                    <button mat-menu-item type="button" (click)="openStaff(project, $event)">
                                        {{ t('smartEnrollProjects.list.menuStaff') }}
                                    </button>
                                    @if (canDeleteProject()) {
                                        <mat-divider></mat-divider>
                                        <button
                                            mat-menu-item
                                            type="button"
                                            class="menu-item-danger"
                                            (click)="openDeleteProjectDialog(project, $event)"
                                        >
                                            <mat-icon
                                                class="menu-item-icon text-rose-600 dark:text-rose-400"
                                                svgIcon="heroicons_outline:trash"
                                            ></mat-icon>
                                            <span class="text-rose-600 dark:text-rose-400">
                                                {{ t('smartEnrollProjects.list.menuDelete') }}
                                            </span>
                                        </button>
                                    }
                                </mat-menu>
                            </div>

                            <div class="rows" (click)="$event.stopPropagation()">
                                <button type="button" class="row" (click)="openSection(project, 'signup', $event)">
                                    <mat-icon class="row-ic" svgIcon="heroicons_outline:phone"></mat-icon>
                                    <span class="row-label">{{ t('smartEnrollProjects.list.signupForm') }}</span>
                                    <span class="row-chev" aria-hidden="true">\u203A</span>
                                </button>
                                <button type="button" class="row" (click)="openSection(project, 'documents', $event)">
                                    <mat-icon class="row-ic" svgIcon="heroicons_outline:envelope"></mat-icon>
                                    <span class="row-label">{{ t('smartEnrollProjects.list.documents') }}</span>
                                    <span class="row-chev" aria-hidden="true">\u203A</span>
                                </button>
                                <button type="button" class="row" (click)="openSection(project, 'liveness', $event)">
                                    <mat-icon class="row-ic" svgIcon="heroicons_outline:face-smile"></mat-icon>
                                    <span class="row-label">{{ t('smartEnrollProjects.list.biometrics') }}</span>
                                    <span class="row-chev" aria-hidden="true">\u203A</span>
                                </button>
                                <button type="button" class="row row-last" (click)="openSection(project, 'api', $event)">
                                    <mat-icon class="row-ic" svgIcon="heroicons_outline:code-bracket"></mat-icon>
                                    <span class="row-label">{{ t('smartEnrollProjects.list.apiIntegration') }}</span>
                                    <span class="row-chev" aria-hidden="true">\u203A</span>
                                </button>
                            </div>

                            <div class="members" (click)="$event.stopPropagation()">
                                <div class="members-label">{{ t('smartEnrollProjects.list.members') }}</div>
                                <div class="members-strip">
                                    @for (m of membersForCard(project).slice(0, 5); track m._id) {
                                        <div
                                            class="member-avatar"
                                            [attr.title]="m.staff?.name || ''"
                                            [attr.aria-label]="m.staff?.name || ''"
                                        >
                                            {{ formatAcronym(m.staff?.name) }}
                                        </div>
                                    }
                                    <button
                                        type="button"
                                        class="member-add"
                                        (click)="openStaff(project, $event); $event.stopPropagation()"
                                        [attr.aria-label]="t('smartEnrollProjects.list.addMember')"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            <div class="meta">{{ t('smartEnrollProjects.updated') }}: {{ formatUpdated(project.updatedAt) }}</div>

                            <div class="card-actions" (click)="$event.stopPropagation()">
                                <button
                                    type="button"
                                    class="btn-live"
                                    (click)="openLiveEnrollment(project, $event)"
                                >
                                    <mat-icon class="btn-live-icon" svgIcon="heroicons_outline:arrow-top-right-on-square"></mat-icon>
                                    {{ t('smartEnrollProjects.list.openLiveEnrollment') }}
                                </button>
                                <div class="card-actions-row">
                                    <button type="button" class="btn-primary" (click)="openProject(project, $event)">
                                        {{ t('smartEnrollProjects.list.edit') }}
                                    </button>
                                    <button type="button" class="btn-secondary" (click)="openRecords(project, $event)">
                                        {{ t('smartEnrollProjects.list.seeLogs') }}
                                    </button>
                                </div>
                            </div>
                        </article>
                    }
                </div>
            }
                </div>

                @if (!loading() && !error() && activePlan(); as plan) {
                    <aside class="workspace__aside">
                        <usage-quota-preview [plan]="plan"></usage-quota-preview>
                    </aside>
                }
            </div>
        </div>
    </div>
</ng-container>
`, styles: ['@charset "UTF-8";\n\n/* src/app/modules/smart-enroll/projects/project-list/project-list.component.scss */\n:host {\n  display: block;\n}\n.page {\n  min-height: 100%;\n  background: rgb(249, 250, 251);\n}\n.inner {\n  max-width: 88rem;\n  margin: 0 auto;\n  padding: 2rem 1.25rem 3rem;\n}\n.workspace {\n  display: block;\n}\n.workspace--split {\n  display: grid;\n  grid-template-columns: minmax(0, 3fr) minmax(17rem, 2fr);\n  gap: 1.5rem;\n  align-items: start;\n}\n.workspace__aside {\n  position: sticky;\n  top: 1.25rem;\n}\n.workspace--split .grid {\n  grid-template-columns: 1fr;\n}\n@media (max-width: 960px) {\n  .workspace--split {\n    grid-template-columns: 1fr;\n  }\n  .workspace__aside {\n    position: static;\n  }\n}\n.hero {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.hero-icon {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  background: rgb(239, 246, 255);\n  border: 1px solid rgb(219, 234, 254);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgb(37, 99, 235);\n  flex-shrink: 0;\n}\n.hero-icon mat-icon {\n  width: 26px;\n  height: 26px;\n  font-size: 26px;\n}\n.title {\n  margin: 0;\n  font-size: 1.875rem;\n  font-weight: 650;\n  letter-spacing: -0.03em;\n  color: rgb(17, 24, 39);\n}\n.subtitle {\n  margin: 0.4rem 0 0;\n  font-size: 1rem;\n  color: rgb(107, 114, 128);\n  line-height: 1.45;\n}\n.crumb {\n  font-size: 0.75rem;\n  color: rgb(107, 114, 128);\n  margin-bottom: 1.5rem;\n}\n.crumb-link {\n  color: rgb(55, 65, 81);\n  text-decoration: underline;\n  text-underline-offset: 3px;\n}\n.crumb-sep {\n  margin: 0 0.35rem;\n  color: rgb(209, 213, 219);\n}\n.crumb-here {\n  color: rgb(75, 85, 99);\n}\n.workspace--split .empty-hero-card {\n  max-width: none;\n}\n.usage-teaser {\n  max-width: 28rem;\n}\n.state-loading {\n  display: flex;\n  justify-content: center;\n  padding: 4rem;\n}\n.banner-error {\n  border-radius: 12px;\n  border: 1px solid rgb(254, 202, 202);\n  background: rgb(254, 242, 242);\n  color: rgb(127, 29, 29);\n  padding: 0.85rem 1rem;\n  font-size: 0.9rem;\n}\n.plan-gate {\n  border-radius: 16px;\n  background: rgb(15, 23, 42);\n  color: #fff;\n  padding: 1.75rem 1.5rem 1.5rem;\n  max-width: 32rem;\n}\n.plan-gate-title {\n  margin: 0;\n  font-size: 1.15rem;\n  font-weight: 650;\n}\n.plan-gate-text {\n  margin: 0.5rem 0 0;\n  font-size: 0.9rem;\n  color: rgb(203, 213, 225);\n}\n.plan-gate-muted {\n  margin: 0.75rem 0 0;\n  font-size: 0.85rem;\n  color: rgb(148, 163, 184);\n  line-height: 1.5;\n}\n.plan-gate-cta {\n  margin-top: 1.25rem;\n  width: 100%;\n  border-radius: 12px;\n}\n.empty-hero-card {\n  max-width: 36rem;\n  margin: 0 auto;\n  text-align: center;\n  padding: 2.75rem 1.75rem 2.25rem;\n  border-radius: 18px;\n  border: 1px solid rgb(229, 231, 235);\n  background:\n    linear-gradient(\n      180deg,\n      #fff 0%,\n      rgb(248, 250, 252) 100%);\n  box-shadow: 0 8px 32px rgba(15, 23, 42, 0.08);\n}\n.empty-hero-icon {\n  width: 4rem;\n  height: 4rem;\n  margin: 0 auto 1.25rem;\n  border-radius: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgb(239, 246, 255);\n  border: 1px solid rgb(219, 234, 254);\n  color: rgb(37, 99, 235);\n}\n.empty-hero-icon--muted {\n  background: rgb(243, 244, 246);\n  border-color: rgb(229, 231, 235);\n  color: rgb(107, 114, 128);\n}\n.empty-hero-icon mat-icon {\n  width: 2.25rem;\n  height: 2.25rem;\n  font-size: 2.25rem;\n}\n.empty-hero-title {\n  margin: 0;\n  font-size: 1.35rem;\n  font-weight: 650;\n  letter-spacing: -0.02em;\n  color: rgb(17, 24, 39);\n  line-height: 1.3;\n}\n.empty-hero-text {\n  margin: 0.65rem auto 0;\n  max-width: 26rem;\n  font-size: 0.9375rem;\n  line-height: 1.55;\n  color: rgb(107, 114, 128);\n}\n.empty-hero-cta {\n  margin-top: 1.5rem;\n  min-width: 12rem;\n  border-radius: 12px !important;\n  padding: 0.5rem 1.25rem !important;\n  font-weight: 600 !important;\n}\n.empty-hero-cta mat-icon {\n  margin-right: 0.35rem;\n  vertical-align: middle;\n  width: 1.15rem;\n  height: 1.15rem;\n  font-size: 1.15rem;\n}\n:host-context(.dark) .page {\n  background: #0f0f1f;\n}\n:host-context(.dark) .title {\n  color: #f8fafc;\n}\n:host-context(.dark) .subtitle,\n:host-context(.dark) .crumb,\n:host-context(.dark) .crumb-sep {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .crumb-link,\n:host-context(.dark) .crumb-here {\n  color: rgb(226, 232, 240);\n}\n:host-context(.dark) .empty-hero-card {\n  border-color: rgba(255, 255, 255, 0.1);\n  background:\n    linear-gradient(\n      180deg,\n      #11122a 0%,\n      #161828 100%);\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);\n}\n:host-context(.dark) .empty-hero-icon {\n  background: rgba(43, 58, 240, 0.15);\n  border-color: rgba(79, 90, 246, 0.28);\n  color: rgb(129, 140, 248);\n}\n:host-context(.dark) .empty-hero-icon--muted {\n  background: rgba(255, 255, 255, 0.06);\n  border-color: rgba(255, 255, 255, 0.1);\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .empty-hero-title {\n  color: #f8fafc;\n}\n:host-context(.dark) .empty-hero-text {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .hero-icon {\n  background: rgba(43, 58, 240, 0.15);\n  border-color: rgba(79, 90, 246, 0.28);\n  color: rgb(129, 140, 248);\n}\n:host-context(.dark) .banner-error {\n  background: rgba(127, 29, 29, 0.28);\n  border-color: rgba(248, 113, 113, 0.4);\n  color: rgb(254, 202, 202);\n}\n:host-context(.dark) .card:not(.card-create) {\n  border-color: rgba(255, 255, 255, 0.1);\n  background:\n    linear-gradient(\n      180deg,\n      #11122a 0%,\n      #161828 100%);\n  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2);\n}\n:host-context(.dark) .card:not(.card-create):hover {\n  border-color: rgba(255, 255, 255, 0.16);\n  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);\n}\n:host-context(.dark) .logo {\n  background: rgba(255, 255, 255, 0.94);\n  padding: 5px;\n  box-sizing: border-box;\n  border: 1px solid rgba(255, 255, 255, 0.14);\n}\n:host-context(.dark) .logo-fallback {\n  background: rgba(255, 255, 255, 0.06);\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .card-title {\n  color: #f8fafc;\n}\n:host-context(.dark) .pill-on {\n  background: rgba(37, 99, 235, 0.2);\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .pill-on .pill-dot {\n  background: rgb(96, 165, 250);\n}\n:host-context(.dark) .pill-off {\n  background: rgba(255, 255, 255, 0.06);\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .pill-off .pill-dot {\n  background: rgb(100, 116, 139);\n}\n:host-context(.dark) .demo-badge {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .version-badge-v2 {\n  background: rgba(16, 185, 129, 0.16);\n  color: #6ee7b7;\n  border-color: rgba(52, 211, 153, 0.35);\n}\n:host-context(.dark) .version-badge-v1 {\n  background: rgba(148, 163, 184, 0.12);\n  color: #94a3b8;\n  border-color: rgba(148, 163, 184, 0.22);\n}\n:host-context(.dark) .menu-btn {\n  color: rgb(148, 163, 184);\n  border-color: rgba(255, 255, 255, 0.1);\n  background: rgba(255, 255, 255, 0.04);\n  box-shadow: none;\n}\n:host-context(.dark) .menu-btn:hover {\n  color: #f8fafc;\n  background: rgba(255, 255, 255, 0.08);\n  border-color: rgba(255, 255, 255, 0.16);\n}\n:host-context(.dark) .rows {\n  border-top-color: rgba(255, 255, 255, 0.06);\n}\n:host-context(.dark) .row {\n  border-bottom-color: rgba(255, 255, 255, 0.06);\n  color: #f8fafc;\n}\n:host-context(.dark) .row:hover {\n  background: rgba(255, 255, 255, 0.04);\n}\n:host-context(.dark) .row-ic {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .row-chev {\n  color: rgb(129, 140, 248);\n}\n:host-context(.dark) .members-label {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .member-add {\n  border-color: rgba(255, 255, 255, 0.15);\n  background: rgba(255, 255, 255, 0.04);\n  color: rgb(129, 140, 248);\n}\n:host-context(.dark) .member-add:hover {\n  border-color: rgb(96, 165, 250);\n  background: rgba(37, 99, 235, 0.15);\n}\n:host-context(.dark) .meta {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .btn-live {\n  background: transparent;\n  border-color: rgb(96, 165, 250);\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .btn-live:hover {\n  background: rgba(37, 99, 235, 0.15);\n  border-color: rgb(129, 140, 248);\n  color: rgb(191, 219, 254);\n}\n:host-context(.dark) .btn-live:active {\n  background: rgba(37, 99, 235, 0.25);\n}\n:host-context(.dark) .btn-secondary {\n  background: rgba(255, 255, 255, 0.04);\n  color: #f8fafc;\n  border-color: rgba(255, 255, 255, 0.1);\n}\n:host-context(.dark) .btn-secondary:hover {\n  background: rgba(255, 255, 255, 0.08);\n  border-color: rgba(255, 255, 255, 0.16);\n}\n.grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1.25rem;\n}\n@media (min-width: 900px) {\n  .grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n.card {\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 16px;\n  background: #fff;\n  padding: 1.1rem 1.15rem 1rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.65rem;\n  cursor: pointer;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n  text-align: left;\n}\n.card:hover {\n  border-color: rgb(209, 213, 219);\n  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);\n}\n.card-create {\n  appearance: none;\n  background:\n    linear-gradient(\n      180deg,\n      rgb(239, 246, 255) 0%,\n      #ffffff 100%);\n  border-style: dashed;\n  border-color: rgb(191, 219, 254);\n  align-items: stretch;\n  text-align: left;\n  cursor: pointer;\n  transition:\n    border-color 0.15s ease,\n    background 0.15s ease,\n    box-shadow 0.15s ease,\n    transform 0.15s ease;\n}\n.card-create:hover {\n  border-color: rgb(96, 165, 250);\n  background:\n    linear-gradient(\n      180deg,\n      rgb(219, 234, 254) 0%,\n      #ffffff 100%);\n  box-shadow: 0 6px 18px rgba(37, 99, 235, 0.12);\n  transform: translateY(-1px);\n}\n.card-create:focus-visible {\n  outline: none;\n  border-color: rgb(37, 99, 235);\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.25);\n}\n.card-create-icon {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  background: rgb(219, 234, 254);\n  color: rgb(37, 99, 235);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.card-create-icon mat-icon {\n  width: 1.85rem;\n  height: 1.85rem;\n  font-size: 1.85rem;\n}\n.card-create-copy {\n  flex: 1 1 auto;\n  min-width: 0;\n}\n.card-create-title {\n  margin: 0;\n  font-size: 1.05rem;\n  font-weight: 650;\n  letter-spacing: -0.01em;\n  color: rgb(17, 24, 39);\n}\n.card-create-text {\n  margin: 0.35rem 0 0;\n  color: rgb(75, 85, 99);\n  font-size: 0.875rem;\n  line-height: 1.5;\n}\n.card-create-cta {\n  margin-top: auto;\n  align-self: flex-end;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.55rem 1rem;\n  border-radius: 999px;\n  background: rgb(37, 99, 235);\n  color: #fff;\n  font-weight: 600;\n  font-size: 0.875rem;\n}\n:host-context(.dark) .card-create {\n  background:\n    linear-gradient(\n      180deg,\n      rgba(37, 99, 235, 0.12) 0%,\n      rgba(15, 15, 31, 0.6) 100%);\n  border-color: rgba(96, 165, 250, 0.35);\n}\n:host-context(.dark) .card-create:hover {\n  border-color: rgb(96, 165, 250);\n  background:\n    linear-gradient(\n      180deg,\n      rgba(37, 99, 235, 0.2) 0%,\n      rgba(15, 15, 31, 0.6) 100%);\n}\n:host-context(.dark) .card-create-icon {\n  background: rgba(37, 99, 235, 0.18);\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .card-create-title {\n  color: #f8fafc;\n}\n:host-context(.dark) .card-create-text {\n  color: rgb(148, 163, 184);\n}\n.card-top {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: start;\n  gap: 0.65rem;\n  position: relative;\n}\n.card-brand {\n  flex-shrink: 0;\n}\n.logo {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  object-fit: contain;\n}\n.logo-fallback {\n  width: 3.5rem;\n  height: 3.5rem;\n  border-radius: 12px;\n  background: rgb(243, 244, 246);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgb(107, 114, 128);\n}\n.card-heading {\n  flex: 1;\n  min-width: 0;\n}\n.card-title {\n  margin: 0;\n  font-size: 1.05rem;\n  font-weight: 650;\n  color: rgb(17, 24, 39);\n  line-height: 1.3;\n}\n.status-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.5rem;\n  margin-top: 0.35rem;\n}\n.pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  border-radius: 999px;\n  padding: 0.2rem 0.55rem 0.2rem 0.4rem;\n  font-size: 0.72rem;\n  font-weight: 650;\n  letter-spacing: 0.02em;\n}\n.pill-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 999px;\n  flex-shrink: 0;\n}\n.pill-on {\n  background: rgb(219, 234, 254);\n  color: rgb(30, 64, 175);\n}\n.pill-on .pill-dot {\n  background: rgb(37, 99, 235);\n}\n.pill-off {\n  background: rgb(243, 244, 246);\n  color: rgb(75, 85, 99);\n}\n.pill-off .pill-dot {\n  background: rgb(156, 163, 175);\n}\n.demo-badge {\n  font-size: 0.7rem;\n  font-weight: 500;\n  color: rgb(107, 114, 128);\n  letter-spacing: 0.01em;\n}\n.version-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.25rem;\n  border-radius: 999px;\n  padding: 0.18rem 0.55rem;\n  font-size: 0.7rem;\n  line-height: 1;\n  letter-spacing: 0.02em;\n  border: 1px solid transparent;\n}\n.version-badge-tag {\n  font-weight: 750;\n}\n.version-badge-sep {\n  opacity: 0.6;\n  font-weight: 600;\n}\n.version-badge-style {\n  font-weight: 600;\n}\n.version-badge-v2 {\n  background: #ecfdf5;\n  color: #047857;\n  border-color: rgba(16, 185, 129, 0.28);\n}\n.version-badge-v1 {\n  background: #f1f5f9;\n  color: #64748b;\n  border-color: rgba(148, 163, 184, 0.25);\n  font-weight: 700;\n}\n.menu-btn {\n  flex-shrink: 0;\n  margin: 0;\n  justify-self: end;\n  align-self: start;\n  color: rgb(55, 65, 81);\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 999px;\n  background: rgb(255, 255, 255);\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05);\n}\n.menu-btn:hover {\n  color: rgb(17, 24, 39);\n  background: rgb(249, 250, 251);\n  border-color: rgb(209, 213, 219);\n}\n.menu-btn mat-icon {\n  width: 22px;\n  height: 22px;\n  font-size: 22px;\n}\n.menu-item-icon {\n  width: 1.15rem !important;\n  height: 1.15rem !important;\n  font-size: 1.15rem !important;\n  margin-right: 0.65rem;\n  vertical-align: middle;\n  color: rgb(107, 114, 128);\n}\n.rows {\n  border-top: 1px solid rgb(243, 244, 246);\n  margin-top: 0.15rem;\n}\n.row {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.65rem 0.15rem;\n  border: none;\n  border-bottom: 1px solid rgb(243, 244, 246);\n  background: transparent;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n  color: rgb(17, 24, 39);\n}\n.row-last {\n  border-bottom: none;\n}\n.row:hover {\n  background: rgb(249, 250, 251);\n}\n.row-ic {\n  width: 1.15rem;\n  height: 1.15rem;\n  font-size: 1.15rem;\n  color: rgb(107, 114, 128);\n  flex-shrink: 0;\n}\n.row-label {\n  flex: 1;\n  font-size: 0.9rem;\n  font-weight: 500;\n}\n.row-chev {\n  color: rgb(37, 99, 235);\n  font-size: 1.25rem;\n  font-weight: 300;\n  line-height: 1;\n}\n.members {\n  padding-top: 0.35rem;\n}\n.members-label {\n  font-size: 0.65rem;\n  font-weight: 650;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: rgb(156, 163, 175);\n  margin-bottom: 0.35rem;\n}\n.members-strip {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.35rem;\n}\n.member-avatar {\n  width: 2rem;\n  height: 2rem;\n  border-radius: 999px;\n  background:\n    linear-gradient(\n      135deg,\n      rgb(59, 130, 246),\n      rgb(37, 99, 235));\n  color: #fff;\n  font-size: 0.65rem;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.member-add {\n  width: 2rem;\n  height: 2rem;\n  border-radius: 999px;\n  border: 1px dashed rgb(209, 213, 219);\n  background: rgb(252, 252, 252);\n  color: rgb(37, 99, 235);\n  font-size: 1.1rem;\n  font-weight: 600;\n  line-height: 1;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.member-add:hover {\n  border-color: rgb(59, 130, 246);\n  background: rgb(239, 246, 255);\n}\n.meta {\n  font-size: 0.75rem;\n  color: rgb(156, 163, 175);\n}\n.card-actions {\n  display: flex;\n  flex-direction: column;\n  gap: 0.55rem;\n  margin-top: 0.35rem;\n}\n.card-actions-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.btn-live {\n  width: 100%;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 999px;\n  padding: 0.62rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  cursor: pointer;\n  color: rgb(37, 99, 235);\n  background: rgb(255, 255, 255);\n  border: 1.5px solid rgb(37, 99, 235);\n  box-shadow: none;\n  transition:\n    background-color 0.15s ease,\n    border-color 0.15s ease,\n    color 0.15s ease;\n}\n.btn-live:hover {\n  background: rgb(239, 246, 255);\n  border-color: rgb(29, 78, 216);\n  color: rgb(29, 78, 216);\n}\n.btn-live:focus-visible {\n  outline: 2px solid rgb(59, 130, 246);\n  outline-offset: 2px;\n}\n.btn-live:active {\n  background: rgb(219, 234, 254);\n}\n.btn-live-icon {\n  width: 1.05rem !important;\n  height: 1.05rem !important;\n  font-size: 1.05rem !important;\n  flex-shrink: 0;\n  color: inherit;\n}\n.btn-primary {\n  flex: 1;\n  min-width: 6rem;\n  border: none;\n  border-radius: 999px;\n  padding: 0.55rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  cursor: pointer;\n  background: rgb(37, 99, 235);\n  color: #fff;\n}\n.btn-primary:hover {\n  background: rgb(29, 78, 216);\n}\n.btn-secondary {\n  flex: 1;\n  min-width: 6rem;\n  border-radius: 999px;\n  padding: 0.55rem 1rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  cursor: pointer;\n  background: #fff;\n  color: rgb(17, 24, 39);\n  border: 1px solid rgb(229, 231, 235);\n}\n.btn-secondary:hover {\n  border-color: rgb(209, 213, 219);\n  background: rgb(249, 250, 251);\n}\n/*# sourceMappingURL=project-list.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProjectListComponent, { className: "ProjectListComponent", filePath: "src/app/modules/smart-enroll/projects/project-list/project-list.component.ts", lineNumber: 88 });
})();
export {
  ProjectListComponent
};
//# sourceMappingURL=chunk-S3GMDB6W.js.map
