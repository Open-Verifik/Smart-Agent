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
  SmartEnrollProjectsService,
  isActiveUserHumanId,
  matchesEnrollModeFilter,
  pickPrimaryEnrollFlow,
  resolveEnrollModeBadge
} from "./chunk-5XQMMD3V.js";
import {
  isIncompleteSmartAccessWizard,
  resumeStepIndex
} from "./chunk-H3FBMRRA.js";
import {
  UnifiedCreditChipComponent
} from "./chunk-IP5C3RUT.js";
import {
  extractBillingGuardError,
  hasActiveUnmigratedLegacyPlan
} from "./chunk-SXOKGPQ7.js";
import {
  VerifikDocsLinkComponent
} from "./chunk-4UDVPEZS.js";
import {
  AuthRequiredGateService
} from "./chunk-SJGNYDR4.js";
import {
  Clipboard,
  ClipboardModule
} from "./chunk-B7ZHSHY5.js";
import {
  OnboardingService
} from "./chunk-7C6ZEA2B.js";
import {
  MatDivider,
  MatDividerModule
} from "./chunk-WXJWPVGL.js";
import {
  MatSlideToggle,
  MatSlideToggleModule
} from "./chunk-PVNAGTAY.js";
import {
  docsPageUrl
} from "./chunk-DCUT7NRX.js";
import "./chunk-KEYNDOVH.js";
import {
  DateTime
} from "./chunk-MTXLDCTH.js";
import {
  TeamFilterSelectComponent,
  extractProjectTeam
} from "./chunk-QDNISMRT.js";
import {
  MatMenu,
  MatMenuItem,
  MatMenuModule,
  MatMenuTrigger
} from "./chunk-LWVEZI5J.js";
import "./chunk-PMNUIYE2.js";
import "./chunk-PZPRJNYO.js";
import "./chunk-KYSZ2X3I.js";
import "./chunk-CZGV5BIJ.js";
import "./chunk-BMRKNOZU.js";
import "./chunk-EWT2CZE3.js";
import "./chunk-H7FI7BE5.js";
import "./chunk-X3UUREAC.js";
import "./chunk-NOINB7C5.js";
import "./chunk-CF4IDGAL.js";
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
  MatSnackBar,
  MatSnackBarModule
} from "./chunk-HBAA5N5A.js";
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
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
  Router,
  RouterLink,
  RouterModule
} from "./chunk-7WWERYGF.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogContent,
  MatDialogModule,
  MatDialogRef,
  MatDialogTitle
} from "./chunk-72TCHCHO.js";
import "./chunk-WFFCZIAA.js";
import {
  MatAnchor,
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-DECLK5W6.js";
import "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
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
  ɵɵtextInterpolate1
} from "./chunk-H6CGBOPK.js";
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
var _forTrack0 = ($index, $item) => $item._id;
function ProjectListComponent_ng_container_0_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", t_r2("projectList.totalCount") + ": " + ctx_r2.statusCounts().total);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.statusCounts().total, " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_23_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.loadDemoProject());
    });
    \u0275\u0275elementStart(1, "mat-icon", 49);
    \u0275\u0275text(2, "auto_awesome");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r2.seedingDemo());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r2(ctx_r2.seedingDemo() ? "smartEnrollProjects.loadingDemoProject" : "smartEnrollProjects.loadDemoProject"), " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 50);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_24_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.createProject());
    });
    \u0275\u0275element(1, "mat-icon", 51);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.createProject"));
  }
}
function ProjectListComponent_ng_container_0_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275element(1, "unified-credit-chip", 52);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("guardError", ctx_r2.billingGuardError());
  }
}
function ProjectListComponent_ng_container_0_Conditional_43_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53)(1, "div", 54)(2, "span", 55)(3, "mat-icon", 56);
    \u0275\u0275text(4, "error_outline");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div")(6, "p", 57);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 58);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 59)(11, "a", 60);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "a", 61)(14, "mat-icon", 62);
    \u0275\u0275text(15, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const billErr_r6 = ctx;
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.billingGuard." + billErr_r6.code + ".title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", billErr_r6.message || t_r2("smartEnrollProjects.billingGuard." + billErr_r6.code + ".body"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(5, _c05));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.billingGuard.viewPlans"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.billingGuard.addCredits"));
  }
}
function ProjectListComponent_ng_container_0_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ProjectListComponent_ng_container_0_Conditional_43_Conditional_0_Template, 18, 6, "div", 53);
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional((tmp_3_0 = ctx_r2.billingGuardError()) ? 0 : -1, tmp_3_0);
  }
}
function ProjectListComponent_ng_container_0_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 63);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_49_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.clearSearch());
    });
    \u0275\u0275elementStart(1, "mat-icon", 38);
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("title", t_r2("projectList.clearFilters"));
    \u0275\u0275attribute("aria-label", t_r2("projectList.clearFilters"));
  }
}
function ProjectListComponent_ng_container_0_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31)(1, "button", 64);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_50_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setModeFilter("all"));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 64);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_50_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setModeFilter("full_kyc"));
    });
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 64);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_50_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setModeFilter("human_id"));
    });
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", t_r2("smartEnrollProjects.list.filterAriaLabel"));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.modeFilter() === "all" ? "border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950" : "border-zinc-200/90 bg-white text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800");
    \u0275\u0275attribute("aria-pressed", ctx_r2.modeFilter() === "all");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.list.filterAll"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.modeFilter() === "full_kyc" ? "border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950" : "border-zinc-200/90 bg-white text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800");
    \u0275\u0275attribute("aria-pressed", ctx_r2.modeFilter() === "full_kyc");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.list.filterFullKyc"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.modeFilter() === "human_id" ? "border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950" : "border-zinc-200/90 bg-white text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800");
    \u0275\u0275attribute("aria-pressed", ctx_r2.modeFilter() === "human_id");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.list.filterHumanId"), " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 65);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_52_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.clearFilters());
    });
    \u0275\u0275elementStart(1, "mat-icon", 38);
    \u0275\u0275text(2, "filter_alt_off");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("projectList.clearFilters"));
  }
}
function ProjectListComponent_ng_container_0_Conditional_66_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275element(1, "mat-progress-spinner", 66);
    \u0275\u0275elementEnd();
  }
}
function ProjectListComponent_ng_container_0_Conditional_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, ctx_r2.error()), " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_68_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 69);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 70);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.emptyStaffTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.emptyStaffSubtitle"), " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_68_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h2", 69);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 70);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 71)(5, "button", 72);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_68_Conditional_4_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.createProject());
    });
    \u0275\u0275element(6, "mat-icon", 51);
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 73);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_68_Conditional_4_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.loadDemoProject());
    });
    \u0275\u0275elementStart(10, "mat-icon", 49);
    \u0275\u0275text(11, "auto_awesome");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.emptyHeroTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.emptyHeroSubtitle"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.createProject"));
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.seedingDemo());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r2(ctx_r2.seedingDemo() ? "smartEnrollProjects.loadingDemoProject" : "smartEnrollProjects.loadDemoProject"), " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43)(1, "div", 67);
    \u0275\u0275element(2, "mat-icon", 68);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, ProjectListComponent_ng_container_0_Conditional_68_Conditional_3_Template, 4, 2)(4, ProjectListComponent_ng_container_0_Conditional_68_Conditional_4_Template, 14, 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(!ctx_r2.canCreateProject() ? 3 : 4);
  }
}
function ProjectListComponent_ng_container_0_Conditional_69_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 44)(1, "div", 74)(2, "mat-icon", 75);
    \u0275\u0275text(3, "search_off");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "h2", 76);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 77);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 78);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_69_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.clearFilters());
    });
    \u0275\u0275elementStart(9, "mat-icon", 49);
    \u0275\u0275text(10, "filter_alt_off");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r2("projectList.noMatchesTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("projectList.noMatchesSubtitle"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r2("projectList.clearFilters"));
  }
}
function ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 84);
  }
  if (rf & 2) {
    const project_r13 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", project_r13.branding.logo, \u0275\u0275sanitizeUrl);
  }
}
function ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-icon", 85);
  }
}
function ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-slide-toggle", 125);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_14_Template_mat_slide_toggle_click_0_listener($event) {
      \u0275\u0275restoreView(_r14);
      return \u0275\u0275resetView($event.stopPropagation());
    })("change", function ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_14_Template_mat_slide_toggle_change_0_listener($event) {
      \u0275\u0275restoreView(_r14);
      const project_r13 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onFlowStatusToggle($event, project_r13));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const project_r13 = \u0275\u0275nextContext().$implicit;
    const flow_r15 = \u0275\u0275readContextLet(0);
    const isDraft_r16 = \u0275\u0275readContextLet(2);
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("checked", ctx_r2.flowToggleChecked(flow_r15))("disabled", !ctx_r2.canUpdateProject());
    \u0275\u0275attribute("aria-label", (isDraft_r16 ? t_r2("smartEnrollProjects.list.draft") : t_r2("smartEnrollProjects.list.active")) + " \u2014 " + (project_r13.name || project_r13._id));
  }
}
function ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275element(0, "mat-divider");
    \u0275\u0275elementStart(1, "button", 93);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_40_Template_button_click_1_listener($event) {
      \u0275\u0275restoreView(_r17);
      const project_r13 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openDeleteProjectDialog(project_r13, $event));
    });
    \u0275\u0275element(2, "mat-icon", 126);
    \u0275\u0275elementStart(3, "span", 127);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.list.menuDelete"), " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 98);
    \u0275\u0275element(1, "span", 128);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const isDraft_r16 = \u0275\u0275readContextLet(2);
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("ngClass", isDraft_r16 ? "border-zinc-200/90 bg-zinc-100 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300" : "border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", isDraft_r16 ? "bg-zinc-400 dark:bg-zinc-500" : "bg-emerald-500");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", isDraft_r16 ? t_r2("smartEnrollProjects.list.draft") : t_r2("smartEnrollProjects.list.active"), " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 100);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.list.modeBadge.active_user"), " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_46_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 130);
    \u0275\u0275text(1, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 131);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx);
  }
}
function ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 101)(1, "span", 129);
    \u0275\u0275text(2, "V2");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_46_Conditional_3_Template, 4, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_19_0;
    const project_r13 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275attribute("title", ctx_r2.projectStyleLabel(project_r13) || "V2");
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_19_0 = ctx_r2.projectStyleLabel(project_r13)) ? 3 : -1, tmp_19_0);
  }
}
function ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 102);
    \u0275\u0275text(1, " V1 ");
    \u0275\u0275elementEnd();
  }
}
function ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 103);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.list.demoMode"), " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 104);
    \u0275\u0275element(1, "span", 132);
    \u0275\u0275elementStart(2, "span", 131);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tb_r18 = ctx;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", tb_r18.color || "#52525b");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(tb_r18.name);
  }
}
function ProjectListComponent_ng_container_0_Conditional_70_For_2_For_74_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 117);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r19 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275attribute("title", (m_r19.staff == null ? null : m_r19.staff.name) || "")("aria-label", (m_r19.staff == null ? null : m_r19.staff.name) || "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.formatAcronym(m_r19.staff == null ? null : m_r19.staff.name), " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_70_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0)(1)(2);
    \u0275\u0275elementStart(3, "article", 81);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_70_For_2_Template_article_click_3_listener($event) {
      const project_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openProjectOrResume(project_r13, $event));
    });
    \u0275\u0275elementStart(4, "div", 82)(5, "div", 83);
    \u0275\u0275template(6, ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_6_Template, 1, 1, "img", 84)(7, ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_7_Template, 1, 0, "mat-icon", 85);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 86)(9, "h2", 87);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 88);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 89);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_70_For_2_Template_div_click_13_listener($event) {
      \u0275\u0275restoreView(_r12);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275template(14, ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_14_Template, 1, 3, "mat-slide-toggle", 90);
    \u0275\u0275elementStart(15, "button", 91);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_70_For_2_Template_button_click_15_listener($event) {
      \u0275\u0275restoreView(_r12);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275element(16, "mat-icon", 92);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "mat-menu", null, 0)(19, "button", 93);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_70_For_2_Template_button_click_19_listener($event) {
      const project_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openLiveEnrollment(project_r13, $event));
    });
    \u0275\u0275element(20, "mat-icon", 94);
    \u0275\u0275elementStart(21, "span");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "button", 93);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_70_For_2_Template_button_click_23_listener($event) {
      const project_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.copyLiveEnrollmentUrl(project_r13, $event));
    });
    \u0275\u0275element(24, "mat-icon", 95);
    \u0275\u0275elementStart(25, "span");
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "button", 93);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_70_For_2_Template_button_click_27_listener($event) {
      const project_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openSecurityModal(project_r13, $event));
    });
    \u0275\u0275element(28, "mat-icon", 96);
    \u0275\u0275elementStart(29, "span");
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "button", 93);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_70_For_2_Template_button_click_31_listener($event) {
      const project_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openProject(project_r13, $event));
    });
    \u0275\u0275elementStart(32, "span");
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "button", 93);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_70_For_2_Template_button_click_34_listener($event) {
      const project_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openRecords(project_r13, $event));
    });
    \u0275\u0275elementStart(35, "span");
    \u0275\u0275text(36);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "button", 93);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_70_For_2_Template_button_click_37_listener($event) {
      const project_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openStaff(project_r13, $event));
    });
    \u0275\u0275elementStart(38, "span");
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(40, ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_40_Template, 5, 1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(41, "div", 97);
    \u0275\u0275template(42, ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_42_Template, 3, 3, "span", 98);
    \u0275\u0275elementStart(43, "span", 99);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd();
    \u0275\u0275template(45, ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_45_Template, 2, 1, "span", 100)(46, ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_46_Template, 4, 2, "span", 101)(47, ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_47_Template, 2, 0, "span", 102)(48, ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_48_Template, 2, 1, "span", 103)(49, ProjectListComponent_ng_container_0_Conditional_70_For_2_Conditional_49_Template, 4, 3, "span", 104);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "div", 105);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_70_For_2_Template_div_click_50_listener($event) {
      \u0275\u0275restoreView(_r12);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(51, "p", 106);
    \u0275\u0275text(52);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "div", 107)(54, "button", 108);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_70_For_2_Template_button_click_54_listener($event) {
      const project_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openSection(project_r13, "signup", $event));
    });
    \u0275\u0275element(55, "mat-icon", 109);
    \u0275\u0275elementStart(56, "span", 110);
    \u0275\u0275text(57);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(58, "button", 108);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_70_For_2_Template_button_click_58_listener($event) {
      const project_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openSection(project_r13, "documents", $event));
    });
    \u0275\u0275element(59, "mat-icon", 111);
    \u0275\u0275elementStart(60, "span", 110);
    \u0275\u0275text(61);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(62, "button", 108);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_70_For_2_Template_button_click_62_listener($event) {
      const project_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openSection(project_r13, "liveness", $event));
    });
    \u0275\u0275element(63, "mat-icon", 112);
    \u0275\u0275elementStart(64, "span", 110);
    \u0275\u0275text(65);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(66, "button", 108);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_70_For_2_Template_button_click_66_listener($event) {
      const project_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openSection(project_r13, "api", $event));
    });
    \u0275\u0275element(67, "mat-icon", 113);
    \u0275\u0275elementStart(68, "span", 110);
    \u0275\u0275text(69);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(70, "div", 114);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_70_For_2_Template_div_click_70_listener($event) {
      \u0275\u0275restoreView(_r12);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(71, "div", 115)(72, "div", 116);
    \u0275\u0275repeaterCreate(73, ProjectListComponent_ng_container_0_Conditional_70_For_2_For_74_Template, 2, 3, "div", 117, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(75, "button", 118);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_70_For_2_Template_button_click_75_listener($event) {
      const project_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openStaff(project_r13, $event));
    });
    \u0275\u0275text(76, " + ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(77, "span", 119);
    \u0275\u0275text(78);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(79, "div", 120);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_70_For_2_Template_div_click_79_listener($event) {
      \u0275\u0275restoreView(_r12);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(80, "button", 121);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_70_For_2_Template_button_click_80_listener($event) {
      const project_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openLiveEnrollment(project_r13, $event));
    });
    \u0275\u0275element(81, "mat-icon", 122);
    \u0275\u0275elementStart(82, "span");
    \u0275\u0275text(83);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(84, "button", 123);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_70_For_2_Template_button_click_84_listener($event) {
      const project_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openRecords(project_r13, $event));
    });
    \u0275\u0275text(85);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "button", 124);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_70_For_2_Template_button_click_86_listener($event) {
      const project_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openProjectOrResume(project_r13, $event));
    });
    \u0275\u0275text(87);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_39_0;
    const project_r13 = ctx.$implicit;
    const projectMenu_r20 = \u0275\u0275reference(18);
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    const flow_r21 = \u0275\u0275storeLet(ctx_r2.currentFlow(project_r13));
    const mode_r22 = ctx_r2.modeBadge(project_r13);
    \u0275\u0275advance(2);
    \u0275\u0275storeLet(ctx_r2.isDraftFlow(flow_r21));
    \u0275\u0275advance(4);
    \u0275\u0275conditional((project_r13.branding == null ? null : project_r13.branding.logo) ? 6 : 7);
    \u0275\u0275advance(3);
    \u0275\u0275attribute("title", project_r13.name || project_r13._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", project_r13.name || project_r13._id, " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("title", project_r13._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.shortId(project_r13._id), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(flow_r21 ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("matMenuTriggerFor", projectMenu_r20)("title", t_r2("smartEnrollProjects.list.moreActions"));
    \u0275\u0275attribute("aria-label", t_r2("smartEnrollProjects.list.moreActions"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.list.menuLiveEnrollment"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.list.copyLiveUrl"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.list.menuSecurity"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.list.menuEdit"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.list.menuRecords"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.list.menuStaff"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.canDeleteProject() ? 40 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(flow_r21 ? 42 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", mode_r22 === "full_kyc" ? "border-zinc-200/80 bg-zinc-50 text-zinc-700 dark:border-zinc-700/80 dark:bg-zinc-800/80 dark:text-zinc-200" : "border-indigo-200/80 bg-indigo-50/70 text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.list.modeBadge." + mode_r22), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isActiveUser(project_r13) ? 45 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isV2Project(project_r13) ? 46 : 47);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(project_r13.demoMode ? 48 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_39_0 = ctx_r2.teamBadge(project_r13)) ? 49 : -1, tmp_39_0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r2("projectList.quickJump"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.list.signupForm"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.list.documents"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.list.biometrics"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.list.apiIntegration"));
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r2.membersForCard(project_r13).slice(0, 5));
    \u0275\u0275advance(2);
    \u0275\u0275property("title", t_r2("smartEnrollProjects.list.addMember"));
    \u0275\u0275attribute("aria-label", t_r2("smartEnrollProjects.list.addMember"));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("title", t_r2("smartEnrollProjects.updated") + ": " + ctx_r2.formatUpdated(project_r13.updatedAt));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.formatUpdated(project_r13.updatedAt), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("title", t_r2("smartEnrollProjects.list.openLiveEnrollment"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("projectList.openLive"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.list.menuRecords"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.list.menuEdit"), " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 79);
    \u0275\u0275repeaterCreate(1, ProjectListComponent_ng_container_0_Conditional_70_For_2_Template, 88, 38, "article", 80, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("xl:grid-cols-3", !ctx_r2.activePlan());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.filteredProjects());
  }
}
function ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 144);
  }
  if (rf & 2) {
    const project_r24 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", project_r24.branding.logo, \u0275\u0275sanitizeUrl);
  }
}
function ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-icon", 145);
  }
}
function ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 149)(1, "span", 98);
    \u0275\u0275element(2, "span", 128);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-slide-toggle", 125);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_15_Template_mat_slide_toggle_click_4_listener($event) {
      \u0275\u0275restoreView(_r25);
      return \u0275\u0275resetView($event.stopPropagation());
    })("change", function ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_15_Template_mat_slide_toggle_change_4_listener($event) {
      \u0275\u0275restoreView(_r25);
      const project_r24 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onFlowStatusToggle($event, project_r24));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const project_r24 = \u0275\u0275nextContext().$implicit;
    const flow_r26 = \u0275\u0275readContextLet(0);
    const isDraft_r27 = \u0275\u0275readContextLet(2);
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", isDraft_r27 ? "border-zinc-200/90 bg-zinc-100 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300" : "border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", isDraft_r27 ? "bg-zinc-400 dark:bg-zinc-500" : "bg-emerald-500");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", isDraft_r27 ? t_r2("smartEnrollProjects.list.draft") : t_r2("smartEnrollProjects.list.active"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r2.flowToggleChecked(flow_r26))("disabled", !ctx_r2.canUpdateProject());
    \u0275\u0275attribute("aria-label", (isDraft_r27 ? t_r2("smartEnrollProjects.list.draft") : t_r2("smartEnrollProjects.list.active")) + " \u2014 " + (project_r24.name || project_r24._id));
  }
}
function ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 150);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 100);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.list.modeBadge.active_user"), " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_22_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 130);
    \u0275\u0275text(1, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 163);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx);
  }
}
function ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 101)(1, "span", 129);
    \u0275\u0275text(2, "V2");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_22_Conditional_3_Template, 4, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_19_0;
    const project_r24 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275attribute("title", ctx_r2.projectStyleLabel(project_r24) || "V2");
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_19_0 = ctx_r2.projectStyleLabel(project_r24)) ? 3 : -1, tmp_19_0);
  }
}
function ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 102);
    \u0275\u0275text(1, " V1 ");
    \u0275\u0275elementEnd();
  }
}
function ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 103);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.list.demoMode"), " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 154);
    \u0275\u0275element(1, "span", 132);
    \u0275\u0275elementStart(2, "span", 164);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tb_r28 = ctx;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", tb_r28.color || "#52525b");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(tb_r28.name);
  }
}
function ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 155);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function ProjectListComponent_ng_container_0_Conditional_71_For_22_For_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 117);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r29 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275attribute("title", (m_r29.staff == null ? null : m_r29.staff.name) || "")("aria-label", (m_r29.staff == null ? null : m_r29.staff.name) || "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.formatAcronym(m_r29.staff == null ? null : m_r29.staff.name), " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_70_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275element(0, "mat-divider");
    \u0275\u0275elementStart(1, "button", 93);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_70_Template_button_click_1_listener($event) {
      \u0275\u0275restoreView(_r30);
      const project_r24 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openDeleteProjectDialog(project_r24, $event));
    });
    \u0275\u0275element(2, "mat-icon", 126);
    \u0275\u0275elementStart(3, "span", 127);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.list.menuDelete"), " ");
  }
}
function ProjectListComponent_ng_container_0_Conditional_71_For_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0)(1)(2);
    \u0275\u0275elementStart(3, "tr", 140);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_71_For_22_Template_tr_click_3_listener($event) {
      const project_r24 = \u0275\u0275restoreView(_r23).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openProjectOrResume(project_r24, $event));
    });
    \u0275\u0275elementStart(4, "th", 141)(5, "div", 142)(6, "div", 143);
    \u0275\u0275template(7, ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_7_Template, 1, 1, "img", 144)(8, ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_8_Template, 1, 0, "mat-icon", 145);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 12)(10, "div", 146);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 147);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(14, "td", 148);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_71_For_22_Template_td_click_14_listener($event) {
      \u0275\u0275restoreView(_r23);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275template(15, ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_15_Template, 5, 6, "div", 149)(16, ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_16_Template, 2, 0, "span", 150);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td", 151)(18, "div", 152)(19, "span", 99);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275template(21, ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_21_Template, 2, 1, "span", 100)(22, ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_22_Template, 4, 2, "span", 101)(23, ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_23_Template, 2, 0, "span", 102)(24, ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_24_Template, 2, 1, "span", 103);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "td", 153);
    \u0275\u0275template(26, ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_26_Template, 4, 3, "span", 154)(27, ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_27_Template, 2, 0, "span", 155);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "td", 148);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_71_For_22_Template_td_click_28_listener($event) {
      \u0275\u0275restoreView(_r23);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(29, "div", 115)(30, "div", 116);
    \u0275\u0275repeaterCreate(31, ProjectListComponent_ng_container_0_Conditional_71_For_22_For_32_Template, 2, 3, "div", 117, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "button", 118);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_71_For_22_Template_button_click_33_listener($event) {
      const project_r24 = \u0275\u0275restoreView(_r23).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openStaff(project_r24, $event));
    });
    \u0275\u0275text(34, " + ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(35, "td", 156);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "td", 157);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_71_For_22_Template_td_click_37_listener($event) {
      \u0275\u0275restoreView(_r23);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(38, "div", 158)(39, "button", 159);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_71_For_22_Template_button_click_39_listener($event) {
      const project_r24 = \u0275\u0275restoreView(_r23).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openLiveEnrollment(project_r24, $event));
    });
    \u0275\u0275element(40, "mat-icon", 122);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "button", 160);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_71_For_22_Template_button_click_41_listener($event) {
      const project_r24 = \u0275\u0275restoreView(_r23).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openRecords(project_r24, $event));
    });
    \u0275\u0275text(42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "button", 161);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_71_For_22_Template_button_click_43_listener($event) {
      const project_r24 = \u0275\u0275restoreView(_r23).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openProject(project_r24, $event));
    });
    \u0275\u0275text(44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "button", 91);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_71_For_22_Template_button_click_45_listener($event) {
      \u0275\u0275restoreView(_r23);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275element(46, "mat-icon", 162);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "mat-menu", null, 1)(49, "button", 93);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_71_For_22_Template_button_click_49_listener($event) {
      const project_r24 = \u0275\u0275restoreView(_r23).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openLiveEnrollment(project_r24, $event));
    });
    \u0275\u0275element(50, "mat-icon", 94);
    \u0275\u0275elementStart(51, "span");
    \u0275\u0275text(52);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "button", 93);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_71_For_22_Template_button_click_53_listener($event) {
      const project_r24 = \u0275\u0275restoreView(_r23).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.copyLiveEnrollmentUrl(project_r24, $event));
    });
    \u0275\u0275element(54, "mat-icon", 95);
    \u0275\u0275elementStart(55, "span");
    \u0275\u0275text(56);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(57, "button", 93);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_71_For_22_Template_button_click_57_listener($event) {
      const project_r24 = \u0275\u0275restoreView(_r23).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openSecurityModal(project_r24, $event));
    });
    \u0275\u0275element(58, "mat-icon", 96);
    \u0275\u0275elementStart(59, "span");
    \u0275\u0275text(60);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(61, "button", 93);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_71_For_22_Template_button_click_61_listener($event) {
      const project_r24 = \u0275\u0275restoreView(_r23).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openProject(project_r24, $event));
    });
    \u0275\u0275elementStart(62, "span");
    \u0275\u0275text(63);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(64, "button", 93);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_71_For_22_Template_button_click_64_listener($event) {
      const project_r24 = \u0275\u0275restoreView(_r23).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openRecords(project_r24, $event));
    });
    \u0275\u0275elementStart(65, "span");
    \u0275\u0275text(66);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(67, "button", 93);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Conditional_71_For_22_Template_button_click_67_listener($event) {
      const project_r24 = \u0275\u0275restoreView(_r23).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openStaff(project_r24, $event));
    });
    \u0275\u0275elementStart(68, "span");
    \u0275\u0275text(69);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(70, ProjectListComponent_ng_container_0_Conditional_71_For_22_Conditional_70_Template, 5, 1);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_28_0;
    const project_r24 = ctx.$implicit;
    const tableProjectMenu_r31 = \u0275\u0275reference(48);
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    const flow_r32 = \u0275\u0275storeLet(ctx_r2.currentFlow(project_r24));
    const mode_r33 = ctx_r2.modeBadge(project_r24);
    \u0275\u0275advance(2);
    \u0275\u0275storeLet(ctx_r2.isDraftFlow(flow_r32));
    \u0275\u0275advance(5);
    \u0275\u0275conditional((project_r24.branding == null ? null : project_r24.branding.logo) ? 7 : 8);
    \u0275\u0275advance(3);
    \u0275\u0275attribute("title", project_r24.name || project_r24._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", project_r24.name || project_r24._id, " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("title", project_r24._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.shortId(project_r24._id), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(flow_r32 ? 15 : 16);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", mode_r33 === "full_kyc" ? "border-zinc-200/80 bg-zinc-50 text-zinc-700 dark:border-zinc-700/80 dark:bg-zinc-800/80 dark:text-zinc-200" : "border-indigo-200/80 bg-indigo-50/70 text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.list.modeBadge." + mode_r33), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isActiveUser(project_r24) ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isV2Project(project_r24) ? 22 : 23);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(project_r24.demoMode ? 24 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_28_0 = ctx_r2.teamBadge(project_r24)) ? 26 : 27, tmp_28_0);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r2.membersForCard(project_r24).slice(0, 4));
    \u0275\u0275advance(2);
    \u0275\u0275property("title", t_r2("smartEnrollProjects.list.addMember"));
    \u0275\u0275attribute("aria-label", t_r2("smartEnrollProjects.list.addMember"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.formatUpdated(project_r24.updatedAt), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("title", t_r2("smartEnrollProjects.list.openLiveEnrollment"));
    \u0275\u0275attribute("aria-label", t_r2("smartEnrollProjects.list.openLiveEnrollment"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.list.menuRecords"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.list.edit"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("matMenuTriggerFor", tableProjectMenu_r31)("title", t_r2("smartEnrollProjects.list.moreActions"));
    \u0275\u0275attribute("aria-label", t_r2("smartEnrollProjects.list.moreActions"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.list.menuLiveEnrollment"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.list.copyLiveUrl"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.list.menuSecurity"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.list.menuEdit"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.list.menuRecords"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.list.menuStaff"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.canDeleteProject() ? 70 : -1);
  }
}
function ProjectListComponent_ng_container_0_Conditional_71_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46)(1, "table", 133)(2, "caption", 134);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "thead", 135)(5, "tr")(6, "th", 136);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 136);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 136);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 136);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 136);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 136);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th", 137);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "tbody", 138);
    \u0275\u0275repeaterCreate(21, ProjectListComponent_ng_container_0_Conditional_71_For_22_Template, 71, 31, "tr", 139, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", t_r2("smartEnrollProjects.title"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.title"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("projectList.colProject"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("projectList.colStatus"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("projectList.colType"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("projectList.colTeam"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("projectList.colMembers"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("projectList.colUpdated"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("projectList.colActions"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.filteredProjects());
  }
}
function ProjectListComponent_ng_container_0_Conditional_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "aside", 47);
    \u0275\u0275element(1, "usage-quota-preview", 165);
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
    \u0275\u0275elementStart(1, "div", 3)(2, "header", 4)(3, "div", 5)(4, "nav", 6)(5, "a", 7);
    \u0275\u0275text(6, " Verifik ");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "mat-icon", 8);
    \u0275\u0275elementStart(8, "span", 9);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "mat-icon", 8);
    \u0275\u0275elementStart(11, "span", 10);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 11)(14, "div", 12)(15, "div", 13)(16, "h1", 14);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275template(18, ProjectListComponent_ng_container_0_Conditional_18_Template, 2, 2, "span", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "p", 16);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 17);
    \u0275\u0275element(22, "verifik-docs-link", 18);
    \u0275\u0275template(23, ProjectListComponent_ng_container_0_Conditional_23_Template, 5, 2, "button", 19)(24, ProjectListComponent_ng_container_0_Conditional_24_Template, 4, 1, "button", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 21)(26, "button", 22);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setStatusFilter("all"));
    });
    \u0275\u0275elementStart(27, "span");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span", 23);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "button", 22);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Template_button_click_31_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setStatusFilter("active"));
    });
    \u0275\u0275elementStart(32, "span");
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "span", 23);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "button", 22);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Template_button_click_36_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setStatusFilter("draft"));
    });
    \u0275\u0275elementStart(37, "span");
    \u0275\u0275text(38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "span", 23);
    \u0275\u0275text(40);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(41, "main", 24);
    \u0275\u0275template(42, ProjectListComponent_ng_container_0_Conditional_42_Template, 2, 1, "div", 25)(43, ProjectListComponent_ng_container_0_Conditional_43_Template, 1, 1);
    \u0275\u0275elementStart(44, "div", 26)(45, "div", 27)(46, "mat-icon", 28);
    \u0275\u0275text(47, " search ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "input", 29);
    \u0275\u0275listener("input", function ProjectListComponent_ng_container_0_Template_input_input_48_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onSearchInput($event.target.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(49, ProjectListComponent_ng_container_0_Conditional_49_Template, 3, 2, "button", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275template(50, ProjectListComponent_ng_container_0_Conditional_50_Template, 7, 10, "div", 31);
    \u0275\u0275elementStart(51, "app-team-filter-select", 32);
    \u0275\u0275listener("valueChange", function ProjectListComponent_ng_container_0_Template_app_team_filter_select_valueChange_51_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onTeamFilterChange($event));
    })("teamsLoaded", function ProjectListComponent_ng_container_0_Template_app_team_filter_select_teamsLoaded_51_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.availableTeams.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(52, ProjectListComponent_ng_container_0_Conditional_52_Template, 5, 1, "button", 33);
    \u0275\u0275element(53, "span", 34);
    \u0275\u0275elementStart(54, "div", 35)(55, "button", 36);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Template_button_click_55_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setViewMode("cards"));
    });
    \u0275\u0275element(56, "mat-icon", 37);
    \u0275\u0275elementStart(57, "span");
    \u0275\u0275text(58);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(59, "button", 36);
    \u0275\u0275listener("click", function ProjectListComponent_ng_container_0_Template_button_click_59_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setViewMode("table"));
    });
    \u0275\u0275elementStart(60, "mat-icon", 38);
    \u0275\u0275text(61, "table_rows");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "span");
    \u0275\u0275text(63);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(64, "div", 39)(65, "div", 40);
    \u0275\u0275template(66, ProjectListComponent_ng_container_0_Conditional_66_Template, 2, 0, "div", 41)(67, ProjectListComponent_ng_container_0_Conditional_67_Template, 3, 3, "div", 42)(68, ProjectListComponent_ng_container_0_Conditional_68_Template, 5, 1, "div", 43)(69, ProjectListComponent_ng_container_0_Conditional_69_Template, 13, 3, "div", 44)(70, ProjectListComponent_ng_container_0_Conditional_70_Template, 3, 2, "div", 45)(71, ProjectListComponent_ng_container_0_Conditional_71_Template, 23, 9, "div", 46);
    \u0275\u0275elementEnd();
    \u0275\u0275template(72, ProjectListComponent_ng_container_0_Conditional_72_Template, 2, 1, "aside", 47);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_40_0;
    const t_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(t_r2("nav.smart_enroll"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.title"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.title"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.loading() && ctx_r2.statusCounts().total > 0 ? 18 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.subtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(!ctx_r2.loading() && ctx_r2.projects().length === 0 && ctx_r2.canCreateProject() ? 23 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.canCreateProject() ? 24 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r2("projectList.colStatus"));
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-selected", ctx_r2.statusFilter() === "all");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("projectList.filterAll"));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.statusFilter() === "all" ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950" : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.statusCounts().total, " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-selected", ctx_r2.statusFilter() === "active");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("projectList.filterActive"));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.statusFilter() === "active" ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950" : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.statusCounts().active, " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-selected", ctx_r2.statusFilter() === "draft");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("projectList.filterDraft"));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.statusFilter() === "draft" ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950" : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.statusCounts().draft, " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r2.hasLegacyQuotaPlan() && !ctx_r2.loading() ? 42 : 43);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", t_r2("smartEnrollProjects.list.filterAriaLabel"));
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r2.searchQuery())("placeholder", t_r2("projectList.searchPlaceholder"));
    \u0275\u0275attribute("aria-label", t_r2("projectList.searchPlaceholder"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.searchQuery() ? 49 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.hasHumanIdProjects() ? 50 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r2.selectedTeam());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.hasActiveFilters() ? 52 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", t_r2("projectList.viewCards") + " / " + t_r2("projectList.viewTable"));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.viewMode() === "cards" ? "bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-white" : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100");
    \u0275\u0275attribute("aria-pressed", ctx_r2.viewMode() === "cards");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("projectList.viewCards"));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.viewMode() === "table" ? "bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-white" : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100");
    \u0275\u0275attribute("aria-pressed", ctx_r2.viewMode() === "table");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("projectList.viewTable"));
    \u0275\u0275advance();
    \u0275\u0275classProp("workspace--split", !!ctx_r2.activePlan() && !ctx_r2.loading() && !ctx_r2.error());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.loading() ? 66 : ctx_r2.error() ? 67 : ctx_r2.projects().length === 0 ? 68 : ctx_r2.filteredProjects().length === 0 ? 69 : ctx_r2.viewMode() === "cards" ? 70 : 71);
    \u0275\u0275advance(6);
    \u0275\u0275conditional((tmp_40_0 = !ctx_r2.loading() && !ctx_r2.error() && ctx_r2.activePlan()) ? 72 : -1, tmp_40_0);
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
    this.searchQuery = signal("");
    this.statusFilter = signal("all");
    this.viewMode = signal("cards");
    this.billingGuardError = signal(null);
    this.seedingDemo = signal(false);
    this.statusCounts = computed(() => {
      const all = this.projects();
      let active = 0;
      let draft = 0;
      for (const project of all) {
        if (this.isDraftFlow(this.currentFlow(project))) {
          draft += 1;
        } else {
          active += 1;
        }
      }
      return { total: all.length, active, draft };
    });
    this.filteredProjects = computed(() => {
      const mode = this.modeFilter();
      const status = this.statusFilter();
      const query = this.searchQuery().trim().toLowerCase();
      return this.projects().filter((project) => {
        if (!matchesEnrollModeFilter(project, mode)) {
          return false;
        }
        if (status !== "all") {
          const draft = this.isDraftFlow(this.currentFlow(project));
          if (status === "active" && draft)
            return false;
          if (status === "draft" && !draft)
            return false;
        }
        if (query) {
          const name = (project.name || "").toLowerCase();
          const id = (project._id || "").toLowerCase();
          const teamName = (this.teamBadge(project)?.name || "").toLowerCase();
          if (!name.includes(query) && !id.includes(query) && !teamName.includes(query)) {
            return false;
          }
        }
        return true;
      });
    });
    this.hasActiveFilters = computed(() => this.searchQuery().trim().length > 0 || this.statusFilter() !== "all" || this.modeFilter() !== "all" || this.selectedTeam().length > 0);
    this.hasHumanIdProjects = computed(() => this.projects().some((project) => resolveEnrollModeBadge(project) !== "full_kyc"));
  }
  setModeFilter(filter) {
    this.modeFilter.set(filter);
  }
  setStatusFilter(status) {
    this.statusFilter.set(status);
  }
  setViewMode(mode) {
    this.viewMode.set(mode);
  }
  onSearchInput(value) {
    this.searchQuery.set(value);
  }
  clearSearch() {
    this.searchQuery.set("");
  }
  clearFilters() {
    this.searchQuery.set("");
    this.statusFilter.set("all");
    this.modeFilter.set("all");
    if (this.selectedTeam()) {
      this.onTeamFilterChange("");
    }
  }
  shortId(id) {
    if (!id)
      return "";
    return id.length > 14 ? `${id.slice(0, 6)}\u2026${id.slice(-4)}` : id;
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
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProjectListComponent, selectors: [["project-list"]], decls: 1, vars: 0, consts: [["projectMenu", "matMenu"], ["tableProjectMenu", "matMenu"], [4, "transloco"], [1, "flex", "min-h-full", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "border-b", "border-zinc-200/80", "bg-white", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "mx-auto", "w-full", "max-w-[1440px]", "px-5", "pt-5", "md:px-7", "md:pt-6"], ["aria-label", "Breadcrumb", 1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/chat", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-950", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], ["svgIcon", "heroicons_solid:chevron-right", "aria-hidden", "true", 1, "mx-1.5", "!h-3.5", "!w-3.5", "!text-[14px]", "text-zinc-400"], [1, "text-zinc-600", "dark:text-zinc-400"], [1, "font-semibold", "text-zinc-950", "dark:text-white"], [1, "mt-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-4", "pb-4"], [1, "min-w-0"], [1, "flex", "flex-wrap", "items-center", "gap-2.5"], [1, "text-2xl", "font-semibold", "tracking-tight", "text-zinc-950", "dark:text-zinc-50"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100", "px-2.5", "py-0.5", "text-xs", "font-semibold", "tabular-nums", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-200"], [1, "mt-1", "text-sm", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "flex-wrap", "items-center", "gap-2"], ["topic", "smartEnrollRecords"], ["type", "button", 1, "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "py-1.5", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "disabled:opacity-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:border-zinc-600", "dark:hover:bg-zinc-800", 3, "disabled"], ["type", "button", 1, "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-950", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-white", "shadow-sm", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-950", "focus-visible:ring-offset-2", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200", "dark:focus-visible:ring-white", "dark:focus-visible:ring-offset-zinc-900"], ["role", "tablist", 1, "projects-tablist", "-mx-1", "border-t", "border-zinc-100", "px-1", "dark:border-zinc-800/80"], ["type", "button", "role", "tab", 1, "projects-tab", 3, "click"], [1, "inline-flex", "min-w-[20px]", "items-center", "justify-center", "rounded-full", "px-1.5", "py-0.5", "text-[11px]", "font-semibold", "tabular-nums", "transition-colors", 3, "ngClass"], [1, "mx-auto", "w-full", "max-w-[1440px]", "flex-1", "px-5", "py-6", "md:px-7"], [1, "mb-5"], ["role", "toolbar", 1, "mb-5", "flex", "flex-wrap", "items-center", "gap-2.5", "rounded-2xl", "border", "border-zinc-200/80", "bg-white", "p-3", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "relative", "min-w-[220px]", "flex-1"], ["aria-hidden", "true", 1, "pointer-events-none", "absolute", "left-3", "top-1/2", "!h-4", "!w-4", "-translate-y-1/2", "!text-[16px]", "text-zinc-400", "dark:text-zinc-500"], ["type", "search", 1, "projects-search-input", "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-50/70", "py-2", "pl-9", "pr-8", "text-sm", "text-zinc-950", "placeholder:text-zinc-400", "transition-colors", "focus:border-zinc-900", "focus:bg-white", "focus:outline-none", "focus:ring-2", "focus:ring-zinc-900/10", "dark:border-zinc-700/80", "dark:bg-zinc-950/70", "dark:text-zinc-50", "dark:placeholder:text-zinc-500", "dark:focus:border-zinc-300", "dark:focus:bg-zinc-950", "dark:focus:ring-zinc-100/10", 3, "input", "value", "placeholder"], ["type", "button", 1, "absolute", "right-2", "top-1/2", "inline-flex", "h-6", "w-6", "-translate-y-1/2", "items-center", "justify-center", "rounded-full", "text-zinc-400", "transition-colors", "hover:bg-zinc-200/70", "hover:text-zinc-800", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-100", 3, "title"], ["role", "group", 1, "inline-flex", "flex-wrap", "items-center", "gap-1"], [3, "valueChange", "teamsLoaded", "value"], ["type", "button", 1, "inline-flex", "min-h-[34px]", "items-center", "gap-1", "rounded-xl", "px-2.5", "py-1.5", "text-xs", "font-semibold", "text-zinc-600", "transition-colors", "hover:bg-zinc-100", "hover:text-zinc-950", "dark:text-zinc-400", "dark:hover:bg-zinc-800", "dark:hover:text-white"], ["role", "separator", "aria-orientation", "vertical", 1, "hidden", "h-5", "border-r", "border-zinc-200", "sm:inline-block", "dark:border-zinc-800"], ["role", "group", 1, "inline-flex", "items-center", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-100/80", "p-0.5", "dark:border-zinc-800", "dark:bg-zinc-950"], ["type", "button", 1, "inline-flex", "min-h-[30px]", "items-center", "gap-1.5", "rounded-[10px]", "px-2.5", "py-1", "text-xs", "font-semibold", "transition-all", 3, "click", "ngClass"], ["svgIcon", "heroicons_outline:squares-2x2", "aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "!text-[14px]"], ["aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "workspace"], [1, "workspace__main", "min-w-0"], [1, "flex", "items-center", "justify-center", "py-20"], ["role", "alert", 1, "rounded-2xl", "border", "border-rose-200", "bg-rose-50", "px-4", "py-3.5", "text-sm", "font-medium", "text-rose-900", "dark:border-rose-900/60", "dark:bg-rose-950/40", "dark:text-rose-200"], [1, "mx-auto", "max-w-lg", "rounded-2xl", "border", "border-zinc-200/80", "bg-white", "px-7", "py-11", "text-center", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "rounded-2xl", "border", "border-zinc-200/80", "bg-white", "px-6", "py-12", "text-center", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "grid", "grid-cols-1", "gap-4", "md:grid-cols-2", 3, "xl:grid-cols-3"], ["tabindex", "0", "role", "region", 1, "projects-table-wrap", "rounded-2xl", "border", "border-zinc-200/80", "bg-white", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900"], [1, "workspace__aside"], ["type", "button", 1, "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "py-1.5", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "disabled:opacity-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:border-zinc-600", "dark:hover:bg-zinc-800", 3, "click", "disabled"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-[16px]"], ["type", "button", 1, "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-950", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-white", "shadow-sm", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-950", "focus-visible:ring-offset-2", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200", "dark:focus-visible:ring-white", "dark:focus-visible:ring-offset-zinc-900", 3, "click"], ["svgIcon", "heroicons_outline:plus", "aria-hidden", "true", 1, "!h-4", "!w-4", "!text-[16px]", "!text-current"], ["product", "smartEnroll", 3, "guardError"], ["role", "alert", 1, "relative", "mb-5", "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "overflow-hidden", "rounded-2xl", "border", "border-rose-200/90", "bg-gradient-to-r", "from-rose-50", "via-white", "to-indigo-50/70", "px-4", "py-3.5", "text-sm", "text-rose-950", "shadow-sm", "dark:border-rose-900/60", "dark:from-rose-950/55", "dark:via-zinc-900/90", "dark:to-indigo-950/40", "dark:text-rose-100"], [1, "flex", "items-center", "gap-2.5"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-rose-500/20", "bg-gradient-to-br", "from-rose-600", "to-indigo-600", "text-white", "shadow-sm"], ["aria-hidden", "true", 1, "!h-[18px]", "!w-[18px]", "!text-[18px]", "!text-current"], [1, "m-0", "font-semibold"], [1, "m-0", "text-xs", "opacity-90"], [1, "flex", "shrink-0", "items-center", "gap-2"], ["routerLink", "/subscription-plans", 1, "inline-flex", "items-center", "rounded-xl", "border", "border-zinc-200", "bg-white", "px-3", "py-1.5", "text-xs", "font-semibold", "text-zinc-800", "transition-colors", "hover:bg-zinc-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "queryParams"], ["routerLink", "/add-credits", 1, "inline-flex", "items-center", "gap-1", "rounded-xl", "bg-zinc-950", "px-3", "py-1.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200"], ["aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "!text-[14px]", "!text-current"], ["type", "button", 1, "absolute", "right-2", "top-1/2", "inline-flex", "h-6", "w-6", "-translate-y-1/2", "items-center", "justify-center", "rounded-full", "text-zinc-400", "transition-colors", "hover:bg-zinc-200/70", "hover:text-zinc-800", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-100", 3, "click", "title"], ["type", "button", 1, "min-h-[34px]", "rounded-xl", "border", "px-3", "py-1.5", "text-xs", "font-semibold", "transition-colors", 3, "click", "ngClass"], ["type", "button", 1, "inline-flex", "min-h-[34px]", "items-center", "gap-1", "rounded-xl", "px-2.5", "py-1.5", "text-xs", "font-semibold", "text-zinc-600", "transition-colors", "hover:bg-zinc-100", "hover:text-zinc-950", "dark:text-zinc-400", "dark:hover:bg-zinc-800", "dark:hover:text-white", 3, "click"], ["diameter", "36", "mode", "indeterminate"], [1, "mx-auto", "mb-4", "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-2xl", "border", "border-zinc-200", "bg-zinc-50", "text-zinc-700", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-300"], ["svgIcon", "heroicons_outline:rectangle-stack", "aria-hidden", "true", 1, "!h-6", "!w-6", "!text-[24px]"], [1, "text-lg", "font-semibold", "tracking-tight", "text-zinc-950", "dark:text-zinc-50"], [1, "mx-auto", "mt-1.5", "max-w-sm", "text-sm", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-6", "flex", "flex-wrap", "items-center", "justify-center", "gap-2.5"], ["type", "button", 1, "inline-flex", "min-h-[38px]", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-950", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "shadow-sm", "transition-colors", "hover:bg-zinc-800", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200", 3, "click"], ["type", "button", 1, "inline-flex", "min-h-[38px]", "items-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-4", "py-2", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "disabled:opacity-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click", "disabled"], [1, "mx-auto", "mb-3.5", "flex", "h-11", "w-11", "items-center", "justify-center", "rounded-2xl", "border", "border-zinc-200", "bg-zinc-50", "text-zinc-500", "dark:border-zinc-800", "dark:bg-zinc-950", "dark:text-zinc-400"], ["aria-hidden", "true", 1, "!h-5", "!w-5", "!text-[20px]"], [1, "text-base", "font-semibold", "tracking-tight", "text-zinc-950", "dark:text-zinc-50"], [1, "mx-auto", "mt-1", "max-w-sm", "text-sm", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "mt-5", "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-zinc-800", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], [1, "grid", "grid-cols-1", "gap-4", "md:grid-cols-2"], [1, "group", "flex", "cursor-pointer", "flex-col", "rounded-2xl", "border", "border-zinc-200/80", "bg-white", "p-5", "transition-all", "hover:border-zinc-300", "hover:shadow-md", "dark:border-zinc-800", "dark:bg-zinc-900", "dark:hover:border-zinc-700"], [1, "group", "flex", "cursor-pointer", "flex-col", "rounded-2xl", "border", "border-zinc-200/80", "bg-white", "p-5", "transition-all", "hover:border-zinc-300", "hover:shadow-md", "dark:border-zinc-800", "dark:bg-zinc-900", "dark:hover:border-zinc-700", 3, "click"], [1, "flex", "items-start", "gap-3"], [1, "flex", "h-11", "w-11", "shrink-0", "items-center", "justify-center", "overflow-hidden", "rounded-xl", "border", "border-zinc-200", "bg-zinc-50", "dark:border-zinc-800", "dark:bg-zinc-950"], ["alt", "", 1, "h-full", "w-full", "object-contain", "p-1.5", "dark:bg-white/95", 3, "src"], ["svgIcon", "heroicons_outline:folder", "aria-hidden", "true", 1, "!h-5", "!w-5", "!text-[20px]", "text-zinc-400", "dark:text-zinc-500"], [1, "min-w-0", "flex-1"], [1, "truncate", "text-[15px]", "font-semibold", "leading-snug", "tracking-tight", "text-zinc-950", "dark:text-zinc-50"], [1, "mt-0.5", "truncate", "font-mono", "text-[11px]", "text-zinc-400", "dark:text-zinc-500"], [1, "flex", "shrink-0", "items-center", "gap-1", 3, "click"], ["color", "primary", 1, "projects-toggle", 3, "checked", "disabled"], ["type", "button", 1, "inline-flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "border", "border-transparent", "text-zinc-400", "transition-colors", "hover:border-zinc-200", "hover:bg-zinc-50", "hover:text-zinc-700", "dark:text-zinc-500", "dark:hover:border-zinc-700", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-200", 3, "click", "matMenuTriggerFor", "title"], ["svgIcon", "heroicons_outline:ellipsis-vertical", "aria-hidden", "true", 1, "!h-4.5", "!w-4.5", "!text-[18px]"], ["mat-menu-item", "", "type", "button", 3, "click"], ["svgIcon", "heroicons_outline:arrow-top-right-on-square", 1, "menu-item-icon"], ["svgIcon", "heroicons_outline:link", 1, "menu-item-icon"], ["svgIcon", "heroicons_outline:shield-check", 1, "menu-item-icon"], [1, "mt-3.5", "flex", "flex-wrap", "items-center", "gap-1.5"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", 3, "ngClass"], [1, "inline-flex", "items-center", "rounded-full", "border", "px-2", "py-0.5", "text-[11px]", "font-medium", 3, "ngClass"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-emerald-200/80", "bg-emerald-50/70", "px-2", "py-0.5", "text-[11px]", "font-medium", "text-emerald-700", "dark:border-emerald-900/60", "dark:bg-emerald-950/40", "dark:text-emerald-300"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-50", "px-2", "py-0.5", "text-[11px]", "font-medium", "text-zinc-700", "dark:border-zinc-700/80", "dark:bg-zinc-800/70", "dark:text-zinc-300"], ["title", "V1 (Legacy)", 1, "inline-flex", "items-center", "rounded-full", "border", "border-zinc-200/80", "bg-zinc-100/70", "px-2", "py-0.5", "text-[11px]", "font-medium", "text-zinc-500", "dark:border-zinc-800", "dark:bg-zinc-800/60", "dark:text-zinc-400"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-zinc-200/90", "bg-zinc-100", "px-2", "py-0.5", "text-[11px]", "font-medium", "text-zinc-600", "dark:border-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-300"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-zinc-200/80", "bg-zinc-50", "px-2", "py-0.5", "text-[11px]", "font-medium", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800/80", "dark:text-zinc-200"], [1, "mt-4", "border-t", "border-zinc-100", "pt-3.5", "dark:border-zinc-800/80", 3, "click"], [1, "mb-2", "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-400", "dark:text-zinc-500"], [1, "grid", "grid-cols-2", "gap-1.5"], ["type", "button", 1, "inline-flex", "min-w-0", "items-center", "gap-1.5", "rounded-lg", "border", "border-zinc-200/75", "bg-zinc-50/70", "px-2.5", "py-1.5", "text-left", "text-xs", "font-medium", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-100", "hover:text-zinc-950", "dark:border-zinc-800", "dark:bg-zinc-950/60", "dark:text-zinc-300", "dark:hover:border-zinc-700", "dark:hover:bg-zinc-800", "dark:hover:text-white", 3, "click"], ["svgIcon", "heroicons_outline:phone", "aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "shrink-0", "!text-[14px]", "text-zinc-400", "dark:text-zinc-500"], [1, "truncate"], ["svgIcon", "heroicons_outline:envelope", "aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "shrink-0", "!text-[14px]", "text-zinc-400", "dark:text-zinc-500"], ["svgIcon", "heroicons_outline:face-smile", "aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "shrink-0", "!text-[14px]", "text-zinc-400", "dark:text-zinc-500"], ["svgIcon", "heroicons_outline:code-bracket", "aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "shrink-0", "!text-[14px]", "text-zinc-400", "dark:text-zinc-500"], [1, "mt-4", "flex", "items-center", "justify-between", "gap-2", "border-t", "border-zinc-100", "pt-3", "dark:border-zinc-800/80", 3, "click"], [1, "flex", "items-center"], [1, "flex", "items-center", "-space-x-1.5"], [1, "flex", "h-6", "w-6", "items-center", "justify-center", "rounded-full", "border-2", "border-white", "bg-zinc-900", "text-[10px]", "font-semibold", "text-white", "dark:border-zinc-900", "dark:bg-zinc-100", "dark:text-zinc-950"], ["type", "button", 1, "ml-1.5", "inline-flex", "h-6", "w-6", "items-center", "justify-center", "rounded-full", "border", "border-dashed", "border-zinc-300", "bg-white", "text-xs", "font-medium", "text-zinc-500", "transition-colors", "hover:border-zinc-500", "hover:bg-zinc-50", "hover:text-zinc-950", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-400", "dark:hover:border-zinc-500", "dark:hover:bg-zinc-800", "dark:hover:text-white", 3, "click", "title"], [1, "text-[11px]", "tabular-nums", "text-zinc-400", "dark:text-zinc-500"], [1, "mt-auto", "flex", "items-center", "gap-2", "pt-3.5", 3, "click"], ["type", "button", 1, "inline-flex", "min-h-[34px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-2.5", "py-1.5", "text-xs", "font-medium", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:border-zinc-600", "dark:hover:bg-zinc-800", 3, "click", "title"], ["svgIcon", "heroicons_outline:arrow-top-right-on-square", "aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "!text-[14px]"], ["type", "button", 1, "inline-flex", "min-h-[34px]", "flex-1", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "py-1.5", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:border-zinc-600", "dark:hover:bg-zinc-800", 3, "click"], ["type", "button", 1, "inline-flex", "min-h-[34px]", "flex-1", "items-center", "justify-center", "rounded-xl", "bg-zinc-950", "px-3", "py-1.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200", 3, "click"], ["color", "primary", 1, "projects-toggle", 3, "click", "change", "checked", "disabled"], ["svgIcon", "heroicons_outline:trash", 1, "menu-item-icon", "!text-rose-600", "dark:!text-rose-400"], [1, "text-rose-600", "dark:text-rose-400"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full", 3, "ngClass"], [1, "font-semibold", "text-zinc-900", "dark:text-zinc-100"], ["aria-hidden", "true", 1, "opacity-50"], [1, "max-w-[110px]", "truncate"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "rounded-full"], [1, "projects-table", "w-full", "text-left", "text-sm"], [1, "sr-only"], [1, "border-b", "border-zinc-200/80", "bg-zinc-50/90", "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:border-zinc-800", "dark:bg-zinc-900/95", "dark:text-zinc-400"], ["scope", "col", 1, "px-4", "py-3", "font-semibold"], ["scope", "col", 1, "px-4", "py-3", "text-right", "font-semibold"], [1, "divide-y", "divide-zinc-100", "dark:divide-zinc-800/70"], [1, "cursor-pointer", "transition-colors", "hover:bg-zinc-50/80", "dark:hover:bg-zinc-800/40"], [1, "cursor-pointer", "transition-colors", "hover:bg-zinc-50/80", "dark:hover:bg-zinc-800/40", 3, "click"], ["scope", "row", 1, "px-4", "py-3.5", "font-normal"], [1, "flex", "min-w-[200px]", "items-center", "gap-3"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "overflow-hidden", "rounded-xl", "border", "border-zinc-200", "bg-zinc-50", "dark:border-zinc-800", "dark:bg-zinc-950"], ["alt", "", 1, "h-full", "w-full", "object-contain", "p-1", "dark:bg-white/95", 3, "src"], ["svgIcon", "heroicons_outline:folder", "aria-hidden", "true", 1, "!h-4.5", "!w-4.5", "!text-[18px]", "text-zinc-400", "dark:text-zinc-500"], [1, "max-w-[240px]", "truncate", "text-sm", "font-semibold", "text-zinc-950", "dark:text-zinc-50"], [1, "font-mono", "text-[11px]", "text-zinc-400", "dark:text-zinc-500"], [1, "whitespace-nowrap", "px-4", "py-3.5", 3, "click"], [1, "inline-flex", "items-center", "gap-2"], [1, "text-xs", "text-zinc-400"], [1, "px-4", "py-3.5"], [1, "flex", "min-w-[160px]", "flex-wrap", "items-center", "gap-1.5"], [1, "whitespace-nowrap", "px-4", "py-3.5"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-zinc-200/80", "bg-zinc-50", "px-2.5", "py-0.5", "text-xs", "font-medium", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-800/80", "dark:text-zinc-200"], [1, "text-xs", "text-zinc-400", "dark:text-zinc-500"], [1, "whitespace-nowrap", "px-4", "py-3.5", "text-xs", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "whitespace-nowrap", "px-4", "py-3.5", "text-right", 3, "click"], [1, "inline-flex", "items-center", "justify-end", "gap-1.5"], ["type", "button", 1, "inline-flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "text-zinc-600", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-300", "dark:hover:bg-zinc-800", 3, "click", "title"], ["type", "button", 1, "inline-flex", "min-h-[32px]", "items-center", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-2.5", "py-1", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-950", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], ["type", "button", 1, "inline-flex", "min-h-[32px]", "items-center", "rounded-lg", "bg-zinc-950", "px-2.5", "py-1", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-white", "dark:text-zinc-950", "dark:hover:bg-zinc-200", 3, "click"], ["svgIcon", "heroicons_outline:ellipsis-vertical", "aria-hidden", "true", 1, "!h-4", "!w-4", "!text-[16px]"], [1, "max-w-[90px]", "truncate"], [1, "max-w-[120px]", "truncate"], [3, "plan"]], template: function ProjectListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, ProjectListComponent_ng_container_0_Template, 73, 40, "ng-container", 2);
      }
    }, dependencies: [
      ClipboardModule,
      CommonModule,
      NgClass,
      RouterModule,
      RouterLink,
      MatButtonModule,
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
      UsageQuotaPreviewComponent,
      VerifikDocsLinkComponent
    ], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  display: block;\n  min-height: 100%;\n}\n.workspace[_ngcontent-%COMP%] {\n  display: block;\n}\n.workspace--split[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 3fr) minmax(17rem, 1.35fr);\n  gap: 1.5rem;\n  align-items: start;\n}\n.workspace__aside[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 1.25rem;\n}\n@media (max-width: 1024px) {\n  .workspace--split[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .workspace__aside[_ngcontent-%COMP%] {\n    position: static;\n  }\n}\n.projects-tablist[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: nowrap;\n  align-items: center;\n  gap: 0.25rem;\n  overflow-x: auto;\n  overscroll-behavior-x: contain;\n  scroll-padding-inline: 1rem;\n  scrollbar-width: none;\n  -webkit-overflow-scrolling: touch;\n}\n.projects-tablist[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.projects-tab[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex: 0 0 auto;\n  padding: 0.75rem 0.875rem;\n  font-size: 0.8125rem;\n  font-weight: 500;\n  line-height: 1.25;\n  white-space: nowrap;\n  color: rgb(113, 113, 122);\n  transition: color 150ms ease;\n  cursor: pointer;\n}\n.projects-tab[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  inset-inline: 0.5rem;\n  inset-block-end: 0;\n  block-size: 2px;\n  border-radius: 9999px;\n  background-color: transparent;\n  transition: background-color 150ms ease;\n}\n.projects-tab[_ngcontent-%COMP%]:hover {\n  color: rgb(9, 9, 11);\n}\n.projects-tab[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid rgb(9, 9, 11);\n  outline-offset: -2px;\n  border-radius: 0.375rem;\n}\n.projects-tab[aria-selected=true][_ngcontent-%COMP%] {\n  color: rgb(9, 9, 11);\n  font-weight: 600;\n}\n.projects-tab[aria-selected=true][_ngcontent-%COMP%]::after {\n  background-color: rgb(9, 9, 11);\n  border-block-end: 2px solid currentColor;\n}\n.dark[_nghost-%COMP%]   .projects-tab[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .projects-tab[_ngcontent-%COMP%] {\n  color: rgb(161, 161, 170);\n}\n.dark[_nghost-%COMP%]   .projects-tab[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .projects-tab[_ngcontent-%COMP%]:hover {\n  color: rgb(250, 250, 250);\n}\n.dark[_nghost-%COMP%]   .projects-tab[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .projects-tab[_ngcontent-%COMP%]:focus-visible {\n  outline-color: rgb(250, 250, 250);\n}\n.dark[_nghost-%COMP%]   .projects-tab[aria-selected=true][_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .projects-tab[aria-selected=true][_ngcontent-%COMP%] {\n  color: rgb(255, 255, 255);\n}\n.dark[_nghost-%COMP%]   .projects-tab[aria-selected=true][_ngcontent-%COMP%]::after, .dark   [_nghost-%COMP%]   .projects-tab[aria-selected=true][_ngcontent-%COMP%]::after {\n  background-color: rgb(255, 255, 255);\n}\n.projects-search-input[_ngcontent-%COMP%]::-webkit-search-cancel-button {\n  -webkit-appearance: none;\n  appearance: none;\n}\n.projects-toggle[_ngcontent-%COMP%] {\n  transform: scale(0.84);\n  transform-origin: right center;\n}\n.menu-item-icon[_ngcontent-%COMP%] {\n  width: 1.125rem !important;\n  height: 1.125rem !important;\n  font-size: 1.125rem !important;\n  margin-right: 0.625rem;\n  vertical-align: middle;\n  color: rgb(113, 113, 122);\n}\n.projects-table-wrap[_ngcontent-%COMP%] {\n  overflow-x: auto;\n  overscroll-behavior-x: contain;\n  max-inline-size: 100%;\n}\n.projects-table-wrap[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid rgb(9, 9, 11);\n  outline-offset: 2px;\n}\n.dark[_nghost-%COMP%]   .projects-table-wrap[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .projects-table-wrap[_ngcontent-%COMP%]:focus-visible {\n  outline-color: rgb(250, 250, 250);\n}\n.projects-table[_ngcontent-%COMP%] {\n  border-collapse: separate;\n  border-spacing: 0;\n}\n.projects-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\n  position: sticky;\n  inset-block-start: 0;\n  z-index: 1;\n}\n/*# sourceMappingURL=project-list.component.css.map */'] });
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
      UsageQuotaPreviewComponent,
      VerifikDocsLinkComponent
    ], template: `<ng-container *transloco="let t">
    <div class="flex min-h-full min-w-0 flex-auto flex-col bg-[#FAFAFA] dark:bg-zinc-950">
        <!-- Full-bleed Monochrome Enterprise Header + Status Tablist -->
        <header class="border-b border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-900">
            <div class="mx-auto w-full max-w-[1440px] px-5 pt-5 md:px-7 md:pt-6">
                <!-- Breadcrumb -->
                <nav
                    aria-label="Breadcrumb"
                    class="flex flex-wrap items-center text-xs font-medium leading-none text-zinc-500 dark:text-zinc-400"
                >
                    <a
                        routerLink="/chat"
                        class="cursor-pointer text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-950 hover:underline dark:text-zinc-400 dark:hover:text-white"
                    >
                        Verifik
                    </a>
                    <mat-icon
                        class="mx-1.5 !h-3.5 !w-3.5 !text-[14px] text-zinc-400"
                        svgIcon="heroicons_solid:chevron-right"
                        aria-hidden="true"
                    ></mat-icon>
                    <span class="text-zinc-600 dark:text-zinc-400">{{ t('nav.smart_enroll') }}</span>
                    <mat-icon
                        class="mx-1.5 !h-3.5 !w-3.5 !text-[14px] text-zinc-400"
                        svgIcon="heroicons_solid:chevron-right"
                        aria-hidden="true"
                    ></mat-icon>
                    <span class="font-semibold text-zinc-950 dark:text-white">
                        {{ t('smartEnrollProjects.title') }}
                    </span>
                </nav>

                <!-- Title & Primary Actions Row -->
                <div class="mt-4 flex flex-wrap items-center justify-between gap-4 pb-4">
                    <div class="min-w-0">
                        <div class="flex flex-wrap items-center gap-2.5">
                            <h1 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                                {{ t('smartEnrollProjects.title') }}
                            </h1>
                            @if (!loading() && statusCounts().total > 0) {
                                <span
                                    class="inline-flex items-center rounded-full border border-zinc-200/90 bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                                    [attr.aria-label]="t('projectList.totalCount') + ': ' + statusCounts().total"
                                >
                                    {{ statusCounts().total }}
                                </span>
                            }
                        </div>
                        <p class="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                            {{ t('smartEnrollProjects.subtitle') }}
                        </p>
                    </div>

                    <div class="flex flex-wrap items-center gap-2">
                        <verifik-docs-link topic="smartEnrollRecords"></verifik-docs-link>

                        @if (!loading() && projects().length === 0 && canCreateProject()) {
                            <button
                                type="button"
                                [disabled]="seedingDemo()"
                                (click)="loadDemoProject()"
                                class="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">auto_awesome</mat-icon>
                                <span>
                                    {{
                                        t(
                                            seedingDemo()
                                                ? 'smartEnrollProjects.loadingDemoProject'
                                                : 'smartEnrollProjects.loadDemoProject'
                                        )
                                    }}
                                </span>
                            </button>
                        }

                        @if (canCreateProject()) {
                            <button
                                type="button"
                                (click)="createProject()"
                                class="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-zinc-950 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:ring-white dark:focus-visible:ring-offset-zinc-900"
                            >
                                <mat-icon
                                    class="!h-4 !w-4 !text-[16px] !text-current"
                                    svgIcon="heroicons_outline:plus"
                                    aria-hidden="true"
                                ></mat-icon>
                                <span>{{ t('smartEnrollProjects.createProject') }}</span>
                            </button>
                        }
                    </div>
                </div>

                <!-- Status Underline Tab Bar -->
                <div
                    role="tablist"
                    [attr.aria-label]="t('projectList.colStatus')"
                    class="projects-tablist -mx-1 border-t border-zinc-100 px-1 dark:border-zinc-800/80"
                >
                    <button
                        type="button"
                        role="tab"
                        class="projects-tab"
                        [attr.aria-selected]="statusFilter() === 'all'"
                        (click)="setStatusFilter('all')"
                    >
                        <span>{{ t('projectList.filterAll') }}</span>
                        <span
                            class="inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums transition-colors"
                            [ngClass]="
                                statusFilter() === 'all'
                                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                                    : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                            "
                        >
                            {{ statusCounts().total }}
                        </span>
                    </button>

                    <button
                        type="button"
                        role="tab"
                        class="projects-tab"
                        [attr.aria-selected]="statusFilter() === 'active'"
                        (click)="setStatusFilter('active')"
                    >
                        <span>{{ t('projectList.filterActive') }}</span>
                        <span
                            class="inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums transition-colors"
                            [ngClass]="
                                statusFilter() === 'active'
                                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                                    : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                            "
                        >
                            {{ statusCounts().active }}
                        </span>
                    </button>

                    <button
                        type="button"
                        role="tab"
                        class="projects-tab"
                        [attr.aria-selected]="statusFilter() === 'draft'"
                        (click)="setStatusFilter('draft')"
                    >
                        <span>{{ t('projectList.filterDraft') }}</span>
                        <span
                            class="inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums transition-colors"
                            [ngClass]="
                                statusFilter() === 'draft'
                                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                                    : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                            "
                        >
                            {{ statusCounts().draft }}
                        </span>
                    </button>
                </div>
            </div>
        </header>

        <!-- Main Workspace Content -->
        <main class="mx-auto w-full max-w-[1440px] flex-1 px-5 py-6 md:px-7">
            <!-- Unified Credits Chip / Legacy Billing Guard Banner -->
            @if (!hasLegacyQuotaPlan() && !loading()) {
                <div class="mb-5">
                    <unified-credit-chip
                        product="smartEnroll"
                        [guardError]="billingGuardError()"
                    ></unified-credit-chip>
                </div>
            } @else {
                @if (billingGuardError(); as billErr) {
                    <div
                        class="relative mb-5 flex flex-wrap items-center justify-between gap-3 overflow-hidden rounded-2xl border border-rose-200/90 bg-gradient-to-r from-rose-50 via-white to-indigo-50/70 px-4 py-3.5 text-sm text-rose-950 shadow-sm dark:border-rose-900/60 dark:from-rose-950/55 dark:via-zinc-900/90 dark:to-indigo-950/40 dark:text-rose-100"
                        role="alert"
                    >
                        <div class="flex items-center gap-2.5">
                            <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-rose-500/20 bg-gradient-to-br from-rose-600 to-indigo-600 text-white shadow-sm">
                                <mat-icon class="!h-[18px] !w-[18px] !text-[18px] !text-current" aria-hidden="true">error_outline</mat-icon>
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
                                class="inline-flex items-center rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                            >
                                {{ t('smartEnrollProjects.billingGuard.viewPlans') }}
                            </a>
                            <a
                                routerLink="/add-credits"
                                class="inline-flex items-center gap-1 rounded-xl bg-zinc-950 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                            >
                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px] !text-current" aria-hidden="true">add</mat-icon>
                                <span>{{ t('smartEnrollProjects.billingGuard.addCredits') }}</span>
                            </a>
                        </div>
                    </div>
                }
            }

            <!-- Compact Filter & View Toolbar -->
            <div
                role="toolbar"
                [attr.aria-label]="t('smartEnrollProjects.list.filterAriaLabel')"
                class="mb-5 flex flex-wrap items-center gap-2.5 rounded-2xl border border-zinc-200/80 bg-white p-3 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
            >
                <!-- Search Input -->
                <div class="relative min-w-[220px] flex-1">
                    <mat-icon
                        class="pointer-events-none absolute left-3 top-1/2 !h-4 !w-4 -translate-y-1/2 !text-[16px] text-zinc-400 dark:text-zinc-500"
                        aria-hidden="true"
                    >
                        search
                    </mat-icon>
                    <input
                        type="search"
                        [value]="searchQuery()"
                        (input)="onSearchInput($any($event.target).value)"
                        [placeholder]="t('projectList.searchPlaceholder')"
                        [attr.aria-label]="t('projectList.searchPlaceholder')"
                        class="projects-search-input w-full rounded-xl border border-zinc-200/90 bg-zinc-50/70 py-2 pl-9 pr-8 text-sm text-zinc-950 placeholder:text-zinc-400 transition-colors focus:border-zinc-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700/80 dark:bg-zinc-950/70 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-zinc-300 dark:focus:bg-zinc-950 dark:focus:ring-zinc-100/10"
                    />
                    @if (searchQuery()) {
                        <button
                            type="button"
                            (click)="clearSearch()"
                            [attr.aria-label]="t('projectList.clearFilters')"
                            [title]="t('projectList.clearFilters')"
                            class="absolute right-2 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-200/70 hover:text-zinc-800 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                        >
                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" aria-hidden="true">close</mat-icon>
                        </button>
                    }
                </div>

                <!-- Mode Filter Pills (when HumanID projects exist) -->
                @if (hasHumanIdProjects()) {
                    <div
                        role="group"
                        [attr.aria-label]="t('smartEnrollProjects.list.filterAriaLabel')"
                        class="inline-flex flex-wrap items-center gap-1"
                    >
                        <button
                            type="button"
                            (click)="setModeFilter('all')"
                            [attr.aria-pressed]="modeFilter() === 'all'"
                            class="min-h-[34px] rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors"
                            [ngClass]="
                                modeFilter() === 'all'
                                    ? 'border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950'
                                    : 'border-zinc-200/90 bg-white text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                            "
                        >
                            {{ t('smartEnrollProjects.list.filterAll') }}
                        </button>
                        <button
                            type="button"
                            (click)="setModeFilter('full_kyc')"
                            [attr.aria-pressed]="modeFilter() === 'full_kyc'"
                            class="min-h-[34px] rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors"
                            [ngClass]="
                                modeFilter() === 'full_kyc'
                                    ? 'border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950'
                                    : 'border-zinc-200/90 bg-white text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                            "
                        >
                            {{ t('smartEnrollProjects.list.filterFullKyc') }}
                        </button>
                        <button
                            type="button"
                            (click)="setModeFilter('human_id')"
                            [attr.aria-pressed]="modeFilter() === 'human_id'"
                            class="min-h-[34px] rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors"
                            [ngClass]="
                                modeFilter() === 'human_id'
                                    ? 'border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950'
                                    : 'border-zinc-200/90 bg-white text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                            "
                        >
                            {{ t('smartEnrollProjects.list.filterHumanId') }}
                        </button>
                    </div>
                }

                <!-- Team Filter -->
                <app-team-filter-select
                    [value]="selectedTeam()"
                    (valueChange)="onTeamFilterChange($event)"
                    (teamsLoaded)="availableTeams.set($event)"
                ></app-team-filter-select>

                @if (hasActiveFilters()) {
                    <button
                        type="button"
                        (click)="clearFilters()"
                        class="inline-flex min-h-[34px] items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                    >
                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" aria-hidden="true">filter_alt_off</mat-icon>
                        <span>{{ t('projectList.clearFilters') }}</span>
                    </button>
                }

                <span
                    role="separator"
                    aria-orientation="vertical"
                    class="hidden h-5 border-r border-zinc-200 sm:inline-block dark:border-zinc-800"
                ></span>

                <!-- Cards / Table Segmented View Switcher -->
                <div
                    role="group"
                    [attr.aria-label]="t('projectList.viewCards') + ' / ' + t('projectList.viewTable')"
                    class="inline-flex items-center rounded-xl border border-zinc-200/90 bg-zinc-100/80 p-0.5 dark:border-zinc-800 dark:bg-zinc-950"
                >
                    <button
                        type="button"
                        (click)="setViewMode('cards')"
                        [attr.aria-pressed]="viewMode() === 'cards'"
                        class="inline-flex min-h-[30px] items-center gap-1.5 rounded-[10px] px-2.5 py-1 text-xs font-semibold transition-all"
                        [ngClass]="
                            viewMode() === 'cards'
                                ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-white'
                                : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                        "
                    >
                        <mat-icon
                            class="!h-3.5 !w-3.5 !text-[14px]"
                            svgIcon="heroicons_outline:squares-2x2"
                            aria-hidden="true"
                        ></mat-icon>
                        <span>{{ t('projectList.viewCards') }}</span>
                    </button>
                    <button
                        type="button"
                        (click)="setViewMode('table')"
                        [attr.aria-pressed]="viewMode() === 'table'"
                        class="inline-flex min-h-[30px] items-center gap-1.5 rounded-[10px] px-2.5 py-1 text-xs font-semibold transition-all"
                        [ngClass]="
                            viewMode() === 'table'
                                ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-white'
                                : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                        "
                    >
                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" aria-hidden="true">table_rows</mat-icon>
                        <span>{{ t('projectList.viewTable') }}</span>
                    </button>
                </div>
            </div>

            <!-- Workspace Split (Legacy Quota Plan aside preserved) -->
            <div
                class="workspace"
                [class.workspace--split]="!!activePlan() && !loading() && !error()"
            >
                <div class="workspace__main min-w-0">
                    @if (loading()) {
                        <div class="flex items-center justify-center py-20">
                            <mat-progress-spinner diameter="36" mode="indeterminate"></mat-progress-spinner>
                        </div>
                    } @else if (error()) {
                        <div
                            role="alert"
                            class="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3.5 text-sm font-medium text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
                        >
                            {{ error()! | transloco }}
                        </div>
                    } @else if (projects().length === 0) {
                        <!-- First-run Empty State -->
                        <div class="mx-auto max-w-lg rounded-2xl border border-zinc-200/80 bg-white px-7 py-11 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                            <div class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                                <mat-icon
                                    class="!h-6 !w-6 !text-[24px]"
                                    svgIcon="heroicons_outline:rectangle-stack"
                                    aria-hidden="true"
                                ></mat-icon>
                            </div>
                            @if (!canCreateProject()) {
                                <h2 class="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                                    {{ t('smartEnrollProjects.emptyStaffTitle') }}
                                </h2>
                                <p class="mx-auto mt-1.5 max-w-sm text-sm text-zinc-500 dark:text-zinc-400">
                                    {{ t('smartEnrollProjects.emptyStaffSubtitle') }}
                                </p>
                            } @else {
                                <h2 class="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                                    {{ t('smartEnrollProjects.emptyHeroTitle') }}
                                </h2>
                                <p class="mx-auto mt-1.5 max-w-sm text-sm text-zinc-500 dark:text-zinc-400">
                                    {{ t('smartEnrollProjects.emptyHeroSubtitle') }}
                                </p>
                                <div class="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                                    <button
                                        type="button"
                                        (click)="createProject()"
                                        class="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                                    >
                                        <mat-icon
                                            class="!h-4 !w-4 !text-[16px] !text-current"
                                            svgIcon="heroicons_outline:plus"
                                            aria-hidden="true"
                                        ></mat-icon>
                                        <span>{{ t('smartEnrollProjects.createProject') }}</span>
                                    </button>
                                    <button
                                        type="button"
                                        [disabled]="seedingDemo()"
                                        (click)="loadDemoProject()"
                                        class="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                    >
                                        <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">auto_awesome</mat-icon>
                                        <span>
                                            {{
                                                t(
                                                    seedingDemo()
                                                        ? 'smartEnrollProjects.loadingDemoProject'
                                                        : 'smartEnrollProjects.loadDemoProject'
                                                )
                                            }}
                                        </span>
                                    </button>
                                </div>
                            }
                        </div>
                    } @else if (filteredProjects().length === 0) {
                        <!-- No Matches Empty State -->
                        <div class="rounded-2xl border border-zinc-200/80 bg-white px-6 py-12 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                            <div class="mx-auto mb-3.5 flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
                                <mat-icon class="!h-5 !w-5 !text-[20px]" aria-hidden="true">search_off</mat-icon>
                            </div>
                            <h2 class="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                                {{ t('projectList.noMatchesTitle') }}
                            </h2>
                            <p class="mx-auto mt-1 max-w-sm text-sm text-zinc-500 dark:text-zinc-400">
                                {{ t('projectList.noMatchesSubtitle') }}
                            </p>
                            <button
                                type="button"
                                (click)="clearFilters()"
                                class="mt-5 inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">filter_alt_off</mat-icon>
                                <span>{{ t('projectList.clearFilters') }}</span>
                            </button>
                        </div>
                    } @else if (viewMode() === 'cards') {
                        <!-- Monochrome Enterprise Cards View -->
                        <div
                            class="grid grid-cols-1 gap-4 md:grid-cols-2"
                            [class.xl:grid-cols-3]="!activePlan()"
                        >
                            @for (project of filteredProjects(); track project._id) {
                                @let flow = currentFlow(project);
                                @let mode = modeBadge(project);
                                @let isDraft = isDraftFlow(flow);
                                <article
                                    class="group flex cursor-pointer flex-col rounded-2xl border border-zinc-200/80 bg-white p-5 transition-all hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
                                    (click)="openProjectOrResume(project, $event)"
                                >
                                    <!-- Card Top: Logo, Title + ID, Toggle & Overflow Menu -->
                                    <div class="flex items-start gap-3">
                                        <div class="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
                                            @if (project.branding?.logo) {
                                                <img
                                                    class="h-full w-full object-contain p-1.5 dark:bg-white/95"
                                                    [src]="project.branding!.logo"
                                                    alt=""
                                                />
                                            } @else {
                                                <mat-icon
                                                    class="!h-5 !w-5 !text-[20px] text-zinc-400 dark:text-zinc-500"
                                                    svgIcon="heroicons_outline:folder"
                                                    aria-hidden="true"
                                                ></mat-icon>
                                            }
                                        </div>

                                        <div class="min-w-0 flex-1">
                                            <h2
                                                class="truncate text-[15px] font-semibold leading-snug tracking-tight text-zinc-950 dark:text-zinc-50"
                                                [attr.title]="project.name || project._id"
                                            >
                                                {{ project.name || project._id }}
                                            </h2>
                                            <p
                                                class="mt-0.5 truncate font-mono text-[11px] text-zinc-400 dark:text-zinc-500"
                                                [attr.title]="project._id"
                                            >
                                                {{ shortId(project._id) }}
                                            </p>
                                        </div>

                                        <div
                                            class="flex shrink-0 items-center gap-1"
                                            (click)="$event.stopPropagation()"
                                        >
                                            @if (flow) {
                                                <mat-slide-toggle
                                                    class="projects-toggle"
                                                    color="primary"
                                                    [checked]="flowToggleChecked(flow)"
                                                    [disabled]="!canUpdateProject()"
                                                    (click)="$event.stopPropagation()"
                                                    (change)="onFlowStatusToggle($event, project)"
                                                    [attr.aria-label]="
                                                        (isDraft
                                                            ? t('smartEnrollProjects.list.draft')
                                                            : t('smartEnrollProjects.list.active')) +
                                                        ' \u2014 ' +
                                                        (project.name || project._id)
                                                    "
                                                ></mat-slide-toggle>
                                            }

                                            <button
                                                type="button"
                                                [matMenuTriggerFor]="projectMenu"
                                                (click)="$event.stopPropagation()"
                                                [attr.aria-label]="t('smartEnrollProjects.list.moreActions')"
                                                [title]="t('smartEnrollProjects.list.moreActions')"
                                                class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-zinc-400 transition-colors hover:border-zinc-200 hover:bg-zinc-50 hover:text-zinc-700 dark:text-zinc-500 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                                            >
                                                <mat-icon
                                                    class="!h-4.5 !w-4.5 !text-[18px]"
                                                    svgIcon="heroicons_outline:ellipsis-vertical"
                                                    aria-hidden="true"
                                                ></mat-icon>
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
                                                    <span>{{ t('smartEnrollProjects.list.menuEdit') }}</span>
                                                </button>
                                                <button mat-menu-item type="button" (click)="openRecords(project, $event)">
                                                    <span>{{ t('smartEnrollProjects.list.menuRecords') }}</span>
                                                </button>
                                                <button mat-menu-item type="button" (click)="openStaff(project, $event)">
                                                    <span>{{ t('smartEnrollProjects.list.menuStaff') }}</span>
                                                </button>
                                                @if (canDeleteProject()) {
                                                    <mat-divider></mat-divider>
                                                    <button
                                                        mat-menu-item
                                                        type="button"
                                                        (click)="openDeleteProjectDialog(project, $event)"
                                                    >
                                                        <mat-icon
                                                            class="menu-item-icon !text-rose-600 dark:!text-rose-400"
                                                            svgIcon="heroicons_outline:trash"
                                                        ></mat-icon>
                                                        <span class="text-rose-600 dark:text-rose-400">
                                                            {{ t('smartEnrollProjects.list.menuDelete') }}
                                                        </span>
                                                    </button>
                                                }
                                            </mat-menu>
                                        </div>
                                    </div>

                                    <!-- Status + Metadata Badges Row -->
                                    <div class="mt-3.5 flex flex-wrap items-center gap-1.5">
                                        @if (flow) {
                                            <span
                                                class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                                                [ngClass]="
                                                    isDraft
                                                        ? 'border-zinc-200/90 bg-zinc-100 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                                                        : 'border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300'
                                                "
                                            >
                                                <span
                                                    class="h-1.5 w-1.5 rounded-full"
                                                    [ngClass]="isDraft ? 'bg-zinc-400 dark:bg-zinc-500' : 'bg-emerald-500'"
                                                    aria-hidden="true"
                                                ></span>
                                                {{
                                                    isDraft
                                                        ? t('smartEnrollProjects.list.draft')
                                                        : t('smartEnrollProjects.list.active')
                                                }}
                                            </span>
                                        }

                                        <span
                                            class="inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium"
                                            [ngClass]="
                                                mode === 'full_kyc'
                                                    ? 'border-zinc-200/80 bg-zinc-50 text-zinc-700 dark:border-zinc-700/80 dark:bg-zinc-800/80 dark:text-zinc-200'
                                                    : 'border-indigo-200/80 bg-indigo-50/70 text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-300'
                                            "
                                        >
                                            {{ t('smartEnrollProjects.list.modeBadge.' + mode) }}
                                        </span>

                                        @if (isActiveUser(project)) {
                                            <span class="inline-flex items-center rounded-full border border-emerald-200/80 bg-emerald-50/70 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                                                {{ t('smartEnrollProjects.list.modeBadge.active_user') }}
                                            </span>
                                        }

                                        @if (isV2Project(project)) {
                                            <span
                                                class="inline-flex items-center gap-1 rounded-full border border-zinc-200/90 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-700/80 dark:bg-zinc-800/70 dark:text-zinc-300"
                                                [attr.title]="projectStyleLabel(project) || 'V2'"
                                            >
                                                <span class="font-semibold text-zinc-900 dark:text-zinc-100">V2</span>
                                                @if (projectStyleLabel(project); as style) {
                                                    <span class="opacity-50" aria-hidden="true">\xB7</span>
                                                    <span class="max-w-[110px] truncate">{{ style }}</span>
                                                }
                                            </span>
                                        } @else {
                                            <span
                                                class="inline-flex items-center rounded-full border border-zinc-200/80 bg-zinc-100/70 px-2 py-0.5 text-[11px] font-medium text-zinc-500 dark:border-zinc-800 dark:bg-zinc-800/60 dark:text-zinc-400"
                                                title="V1 (Legacy)"
                                            >
                                                V1
                                            </span>
                                        }

                                        @if (project.demoMode) {
                                            <span class="inline-flex items-center rounded-full border border-zinc-200/90 bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                                                {{ t('smartEnrollProjects.list.demoMode') }}
                                            </span>
                                        }

                                        @if (teamBadge(project); as tb) {
                                            <span class="inline-flex items-center gap-1 rounded-full border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-200">
                                                <span
                                                    class="h-1.5 w-1.5 rounded-full"
                                                    [style.backgroundColor]="tb.color || '#52525b'"
                                                    aria-hidden="true"
                                                ></span>
                                                <span class="max-w-[110px] truncate">{{ tb.name }}</span>
                                            </span>
                                        }
                                    </div>

                                    <!-- Compact 2x2 Quick Setup Pills -->
                                    <div
                                        class="mt-4 border-t border-zinc-100 pt-3.5 dark:border-zinc-800/80"
                                        (click)="$event.stopPropagation()"
                                    >
                                        <p class="mb-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                                            {{ t('projectList.quickJump') }}
                                        </p>
                                        <div class="grid grid-cols-2 gap-1.5">
                                            <button
                                                type="button"
                                                (click)="openSection(project, 'signup', $event)"
                                                class="inline-flex min-w-0 items-center gap-1.5 rounded-lg border border-zinc-200/75 bg-zinc-50/70 px-2.5 py-1.5 text-left text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-white"
                                            >
                                                <mat-icon
                                                    class="!h-3.5 !w-3.5 shrink-0 !text-[14px] text-zinc-400 dark:text-zinc-500"
                                                    svgIcon="heroicons_outline:phone"
                                                    aria-hidden="true"
                                                ></mat-icon>
                                                <span class="truncate">{{ t('smartEnrollProjects.list.signupForm') }}</span>
                                            </button>

                                            <button
                                                type="button"
                                                (click)="openSection(project, 'documents', $event)"
                                                class="inline-flex min-w-0 items-center gap-1.5 rounded-lg border border-zinc-200/75 bg-zinc-50/70 px-2.5 py-1.5 text-left text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-white"
                                            >
                                                <mat-icon
                                                    class="!h-3.5 !w-3.5 shrink-0 !text-[14px] text-zinc-400 dark:text-zinc-500"
                                                    svgIcon="heroicons_outline:envelope"
                                                    aria-hidden="true"
                                                ></mat-icon>
                                                <span class="truncate">{{ t('smartEnrollProjects.list.documents') }}</span>
                                            </button>

                                            <button
                                                type="button"
                                                (click)="openSection(project, 'liveness', $event)"
                                                class="inline-flex min-w-0 items-center gap-1.5 rounded-lg border border-zinc-200/75 bg-zinc-50/70 px-2.5 py-1.5 text-left text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-white"
                                            >
                                                <mat-icon
                                                    class="!h-3.5 !w-3.5 shrink-0 !text-[14px] text-zinc-400 dark:text-zinc-500"
                                                    svgIcon="heroicons_outline:face-smile"
                                                    aria-hidden="true"
                                                ></mat-icon>
                                                <span class="truncate">{{ t('smartEnrollProjects.list.biometrics') }}</span>
                                            </button>

                                            <button
                                                type="button"
                                                (click)="openSection(project, 'api', $event)"
                                                class="inline-flex min-w-0 items-center gap-1.5 rounded-lg border border-zinc-200/75 bg-zinc-50/70 px-2.5 py-1.5 text-left text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-white"
                                            >
                                                <mat-icon
                                                    class="!h-3.5 !w-3.5 shrink-0 !text-[14px] text-zinc-400 dark:text-zinc-500"
                                                    svgIcon="heroicons_outline:code-bracket"
                                                    aria-hidden="true"
                                                ></mat-icon>
                                                <span class="truncate">{{ t('smartEnrollProjects.list.apiIntegration') }}</span>
                                            </button>
                                        </div>
                                    </div>

                                    <!-- Footer Meta: Members + Updated Timestamp -->
                                    <div
                                        class="mt-4 flex items-center justify-between gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-800/80"
                                        (click)="$event.stopPropagation()"
                                    >
                                        <div class="flex items-center">
                                            <div class="flex items-center -space-x-1.5">
                                                @for (m of membersForCard(project).slice(0, 5); track m._id) {
                                                    <div
                                                        class="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-zinc-900 text-[10px] font-semibold text-white dark:border-zinc-900 dark:bg-zinc-100 dark:text-zinc-950"
                                                        [attr.title]="m.staff?.name || ''"
                                                        [attr.aria-label]="m.staff?.name || ''"
                                                    >
                                                        {{ formatAcronym(m.staff?.name) }}
                                                    </div>
                                                }
                                            </div>
                                            <button
                                                type="button"
                                                (click)="openStaff(project, $event)"
                                                [attr.aria-label]="t('smartEnrollProjects.list.addMember')"
                                                [title]="t('smartEnrollProjects.list.addMember')"
                                                class="ml-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full border border-dashed border-zinc-300 bg-white text-xs font-medium text-zinc-500 transition-colors hover:border-zinc-500 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-white"
                                            >
                                                +
                                            </button>
                                        </div>

                                        <span
                                            class="text-[11px] tabular-nums text-zinc-400 dark:text-zinc-500"
                                            [attr.title]="t('smartEnrollProjects.updated') + ': ' + formatUpdated(project.updatedAt)"
                                        >
                                            {{ formatUpdated(project.updatedAt) }}
                                        </span>
                                    </div>

                                    <!-- Bottom Action Bar -->
                                    <div
                                        class="mt-auto flex items-center gap-2 pt-3.5"
                                        (click)="$event.stopPropagation()"
                                    >
                                        <button
                                            type="button"
                                            (click)="openLiveEnrollment(project, $event)"
                                            [title]="t('smartEnrollProjects.list.openLiveEnrollment')"
                                            class="inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
                                        >
                                            <mat-icon
                                                class="!h-3.5 !w-3.5 !text-[14px]"
                                                svgIcon="heroicons_outline:arrow-top-right-on-square"
                                                aria-hidden="true"
                                            ></mat-icon>
                                            <span>{{ t('projectList.openLive') }}</span>
                                        </button>

                                        <button
                                            type="button"
                                            (click)="openRecords(project, $event)"
                                            class="inline-flex min-h-[34px] flex-1 items-center justify-center rounded-xl border border-zinc-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
                                        >
                                            {{ t('smartEnrollProjects.list.menuRecords') }}
                                        </button>

                                        <button
                                            type="button"
                                            (click)="openProjectOrResume(project, $event)"
                                            class="inline-flex min-h-[34px] flex-1 items-center justify-center rounded-xl bg-zinc-950 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                                        >
                                            {{ t('smartEnrollProjects.list.menuEdit') }}
                                        </button>
                                    </div>
                                </article>
                            }
                        </div>
                    } @else {
                        <!-- Monochrome Enterprise Responsive Table View -->
                        <div
                            tabindex="0"
                            role="region"
                            [attr.aria-label]="t('smartEnrollProjects.title')"
                            class="projects-table-wrap rounded-2xl border border-zinc-200/80 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
                        >
                            <table class="projects-table w-full text-left text-sm">
                                <caption class="sr-only">{{ t('smartEnrollProjects.title') }}</caption>
                                <thead class="border-b border-zinc-200/80 bg-zinc-50/90 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/95 dark:text-zinc-400">
                                    <tr>
                                        <th scope="col" class="px-4 py-3 font-semibold">{{ t('projectList.colProject') }}</th>
                                        <th scope="col" class="px-4 py-3 font-semibold">{{ t('projectList.colStatus') }}</th>
                                        <th scope="col" class="px-4 py-3 font-semibold">{{ t('projectList.colType') }}</th>
                                        <th scope="col" class="px-4 py-3 font-semibold">{{ t('projectList.colTeam') }}</th>
                                        <th scope="col" class="px-4 py-3 font-semibold">{{ t('projectList.colMembers') }}</th>
                                        <th scope="col" class="px-4 py-3 font-semibold">{{ t('projectList.colUpdated') }}</th>
                                        <th scope="col" class="px-4 py-3 text-right font-semibold">{{ t('projectList.colActions') }}</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-zinc-100 dark:divide-zinc-800/70">
                                    @for (project of filteredProjects(); track project._id) {
                                        @let flow = currentFlow(project);
                                        @let mode = modeBadge(project);
                                        @let isDraft = isDraftFlow(flow);
                                        <tr
                                            class="cursor-pointer transition-colors hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40"
                                            (click)="openProjectOrResume(project, $event)"
                                        >
                                            <!-- Project -->
                                            <th scope="row" class="px-4 py-3.5 font-normal">
                                                <div class="flex min-w-[200px] items-center gap-3">
                                                    <div class="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
                                                        @if (project.branding?.logo) {
                                                            <img
                                                                class="h-full w-full object-contain p-1 dark:bg-white/95"
                                                                [src]="project.branding!.logo"
                                                                alt=""
                                                            />
                                                        } @else {
                                                            <mat-icon
                                                                class="!h-4.5 !w-4.5 !text-[18px] text-zinc-400 dark:text-zinc-500"
                                                                svgIcon="heroicons_outline:folder"
                                                                aria-hidden="true"
                                                            ></mat-icon>
                                                        }
                                                    </div>
                                                    <div class="min-w-0">
                                                        <div
                                                            class="max-w-[240px] truncate text-sm font-semibold text-zinc-950 dark:text-zinc-50"
                                                            [attr.title]="project.name || project._id"
                                                        >
                                                            {{ project.name || project._id }}
                                                        </div>
                                                        <div
                                                            class="font-mono text-[11px] text-zinc-400 dark:text-zinc-500"
                                                            [attr.title]="project._id"
                                                        >
                                                            {{ shortId(project._id) }}
                                                        </div>
                                                    </div>
                                                </div>
                                            </th>

                                            <!-- Status -->
                                            <td class="whitespace-nowrap px-4 py-3.5" (click)="$event.stopPropagation()">
                                                @if (flow) {
                                                    <div class="inline-flex items-center gap-2">
                                                        <span
                                                            class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                                                            [ngClass]="
                                                                isDraft
                                                                    ? 'border-zinc-200/90 bg-zinc-100 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                                                                    : 'border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300'
                                                            "
                                                        >
                                                            <span
                                                                class="h-1.5 w-1.5 rounded-full"
                                                                [ngClass]="isDraft ? 'bg-zinc-400 dark:bg-zinc-500' : 'bg-emerald-500'"
                                                                aria-hidden="true"
                                                            ></span>
                                                            {{
                                                                isDraft
                                                                    ? t('smartEnrollProjects.list.draft')
                                                                    : t('smartEnrollProjects.list.active')
                                                            }}
                                                        </span>
                                                        <mat-slide-toggle
                                                            class="projects-toggle"
                                                            color="primary"
                                                            [checked]="flowToggleChecked(flow)"
                                                            [disabled]="!canUpdateProject()"
                                                            (click)="$event.stopPropagation()"
                                                            (change)="onFlowStatusToggle($event, project)"
                                                            [attr.aria-label]="
                                                                (isDraft
                                                                    ? t('smartEnrollProjects.list.draft')
                                                                    : t('smartEnrollProjects.list.active')) +
                                                                ' \u2014 ' +
                                                                (project.name || project._id)
                                                            "
                                                        ></mat-slide-toggle>
                                                    </div>
                                                } @else {
                                                    <span class="text-xs text-zinc-400">\u2014</span>
                                                }
                                            </td>

                                            <!-- Configuration (Mode + Version + Demo) -->
                                            <td class="px-4 py-3.5">
                                                <div class="flex min-w-[160px] flex-wrap items-center gap-1.5">
                                                    <span
                                                        class="inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium"
                                                        [ngClass]="
                                                            mode === 'full_kyc'
                                                                ? 'border-zinc-200/80 bg-zinc-50 text-zinc-700 dark:border-zinc-700/80 dark:bg-zinc-800/80 dark:text-zinc-200'
                                                                : 'border-indigo-200/80 bg-indigo-50/70 text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-300'
                                                        "
                                                    >
                                                        {{ t('smartEnrollProjects.list.modeBadge.' + mode) }}
                                                    </span>

                                                    @if (isActiveUser(project)) {
                                                        <span class="inline-flex items-center rounded-full border border-emerald-200/80 bg-emerald-50/70 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                                                            {{ t('smartEnrollProjects.list.modeBadge.active_user') }}
                                                        </span>
                                                    }

                                                    @if (isV2Project(project)) {
                                                        <span
                                                            class="inline-flex items-center gap-1 rounded-full border border-zinc-200/90 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-700/80 dark:bg-zinc-800/70 dark:text-zinc-300"
                                                            [attr.title]="projectStyleLabel(project) || 'V2'"
                                                        >
                                                            <span class="font-semibold text-zinc-900 dark:text-zinc-100">V2</span>
                                                            @if (projectStyleLabel(project); as style) {
                                                                <span class="opacity-50" aria-hidden="true">\xB7</span>
                                                                <span class="max-w-[90px] truncate">{{ style }}</span>
                                                            }
                                                        </span>
                                                    } @else {
                                                        <span
                                                            class="inline-flex items-center rounded-full border border-zinc-200/80 bg-zinc-100/70 px-2 py-0.5 text-[11px] font-medium text-zinc-500 dark:border-zinc-800 dark:bg-zinc-800/60 dark:text-zinc-400"
                                                            title="V1 (Legacy)"
                                                        >
                                                            V1
                                                        </span>
                                                    }

                                                    @if (project.demoMode) {
                                                        <span class="inline-flex items-center rounded-full border border-zinc-200/90 bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                                                            {{ t('smartEnrollProjects.list.demoMode') }}
                                                        </span>
                                                    }
                                                </div>
                                            </td>

                                            <!-- Team -->
                                            <td class="whitespace-nowrap px-4 py-3.5">
                                                @if (teamBadge(project); as tb) {
                                                    <span class="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-zinc-50 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-200">
                                                        <span
                                                            class="h-1.5 w-1.5 rounded-full"
                                                            [style.backgroundColor]="tb.color || '#52525b'"
                                                            aria-hidden="true"
                                                        ></span>
                                                        <span class="max-w-[120px] truncate">{{ tb.name }}</span>
                                                    </span>
                                                } @else {
                                                    <span class="text-xs text-zinc-400 dark:text-zinc-500">\u2014</span>
                                                }
                                            </td>

                                            <!-- Members -->
                                            <td class="whitespace-nowrap px-4 py-3.5" (click)="$event.stopPropagation()">
                                                <div class="flex items-center">
                                                    <div class="flex items-center -space-x-1.5">
                                                        @for (m of membersForCard(project).slice(0, 4); track m._id) {
                                                            <div
                                                                class="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-zinc-900 text-[10px] font-semibold text-white dark:border-zinc-900 dark:bg-zinc-100 dark:text-zinc-950"
                                                                [attr.title]="m.staff?.name || ''"
                                                                [attr.aria-label]="m.staff?.name || ''"
                                                            >
                                                                {{ formatAcronym(m.staff?.name) }}
                                                            </div>
                                                        }
                                                    </div>
                                                    <button
                                                        type="button"
                                                        (click)="openStaff(project, $event)"
                                                        [attr.aria-label]="t('smartEnrollProjects.list.addMember')"
                                                        [title]="t('smartEnrollProjects.list.addMember')"
                                                        class="ml-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full border border-dashed border-zinc-300 bg-white text-xs font-medium text-zinc-500 transition-colors hover:border-zinc-500 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-white"
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </td>

                                            <!-- Updated -->
                                            <td class="whitespace-nowrap px-4 py-3.5 text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                                                {{ formatUpdated(project.updatedAt) }}
                                            </td>

                                            <!-- Actions -->
                                            <td class="whitespace-nowrap px-4 py-3.5 text-right" (click)="$event.stopPropagation()">
                                                <div class="inline-flex items-center justify-end gap-1.5">
                                                    <button
                                                        type="button"
                                                        (click)="openLiveEnrollment(project, $event)"
                                                        [attr.aria-label]="t('smartEnrollProjects.list.openLiveEnrollment')"
                                                        [title]="t('smartEnrollProjects.list.openLiveEnrollment')"
                                                        class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200/90 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                                                    >
                                                        <mat-icon
                                                            class="!h-3.5 !w-3.5 !text-[14px]"
                                                            svgIcon="heroicons_outline:arrow-top-right-on-square"
                                                            aria-hidden="true"
                                                        ></mat-icon>
                                                    </button>

                                                    <button
                                                        type="button"
                                                        (click)="openRecords(project, $event)"
                                                        class="inline-flex min-h-[32px] items-center rounded-lg border border-zinc-200/90 bg-white px-2.5 py-1 text-xs font-semibold text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                                    >
                                                        {{ t('smartEnrollProjects.list.menuRecords') }}
                                                    </button>

                                                    <button
                                                        type="button"
                                                        (click)="openProject(project, $event)"
                                                        class="inline-flex min-h-[32px] items-center rounded-lg bg-zinc-950 px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                                                    >
                                                        {{ t('smartEnrollProjects.list.edit') }}
                                                    </button>

                                                    <button
                                                        type="button"
                                                        [matMenuTriggerFor]="tableProjectMenu"
                                                        (click)="$event.stopPropagation()"
                                                        [attr.aria-label]="t('smartEnrollProjects.list.moreActions')"
                                                        [title]="t('smartEnrollProjects.list.moreActions')"
                                                        class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-zinc-400 transition-colors hover:border-zinc-200 hover:bg-zinc-50 hover:text-zinc-700 dark:text-zinc-500 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                                                    >
                                                        <mat-icon
                                                            class="!h-4 !w-4 !text-[16px]"
                                                            svgIcon="heroicons_outline:ellipsis-vertical"
                                                            aria-hidden="true"
                                                        ></mat-icon>
                                                    </button>

                                                    <mat-menu #tableProjectMenu="matMenu">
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
                                                            <span>{{ t('smartEnrollProjects.list.menuEdit') }}</span>
                                                        </button>
                                                        <button mat-menu-item type="button" (click)="openRecords(project, $event)">
                                                            <span>{{ t('smartEnrollProjects.list.menuRecords') }}</span>
                                                        </button>
                                                        <button mat-menu-item type="button" (click)="openStaff(project, $event)">
                                                            <span>{{ t('smartEnrollProjects.list.menuStaff') }}</span>
                                                        </button>
                                                        @if (canDeleteProject()) {
                                                            <mat-divider></mat-divider>
                                                            <button
                                                                mat-menu-item
                                                                type="button"
                                                                (click)="openDeleteProjectDialog(project, $event)"
                                                            >
                                                                <mat-icon
                                                                    class="menu-item-icon !text-rose-600 dark:!text-rose-400"
                                                                    svgIcon="heroicons_outline:trash"
                                                                ></mat-icon>
                                                                <span class="text-rose-600 dark:text-rose-400">
                                                                    {{ t('smartEnrollProjects.list.menuDelete') }}
                                                                </span>
                                                            </button>
                                                        }
                                                    </mat-menu>
                                                </div>
                                            </td>
                                        </tr>
                                    }
                                </tbody>
                            </table>
                        </div>
                    }
                </div>

                @if (!loading() && !error() && activePlan(); as plan) {
                    <aside class="workspace__aside">
                        <usage-quota-preview [plan]="plan"></usage-quota-preview>
                    </aside>
                }
            </div>
        </main>
    </div>
</ng-container>
`, styles: ['@charset "UTF-8";\n\n/* src/app/modules/smart-enroll/projects/project-list/project-list.component.scss */\n:host {\n  display: block;\n  min-height: 100%;\n}\n.workspace {\n  display: block;\n}\n.workspace--split {\n  display: grid;\n  grid-template-columns: minmax(0, 3fr) minmax(17rem, 1.35fr);\n  gap: 1.5rem;\n  align-items: start;\n}\n.workspace__aside {\n  position: sticky;\n  top: 1.25rem;\n}\n@media (max-width: 1024px) {\n  .workspace--split {\n    grid-template-columns: 1fr;\n  }\n  .workspace__aside {\n    position: static;\n  }\n}\n.projects-tablist {\n  display: flex;\n  flex-wrap: nowrap;\n  align-items: center;\n  gap: 0.25rem;\n  overflow-x: auto;\n  overscroll-behavior-x: contain;\n  scroll-padding-inline: 1rem;\n  scrollbar-width: none;\n  -webkit-overflow-scrolling: touch;\n}\n.projects-tablist::-webkit-scrollbar {\n  display: none;\n}\n.projects-tab {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex: 0 0 auto;\n  padding: 0.75rem 0.875rem;\n  font-size: 0.8125rem;\n  font-weight: 500;\n  line-height: 1.25;\n  white-space: nowrap;\n  color: rgb(113, 113, 122);\n  transition: color 150ms ease;\n  cursor: pointer;\n}\n.projects-tab::after {\n  content: "";\n  position: absolute;\n  inset-inline: 0.5rem;\n  inset-block-end: 0;\n  block-size: 2px;\n  border-radius: 9999px;\n  background-color: transparent;\n  transition: background-color 150ms ease;\n}\n.projects-tab:hover {\n  color: rgb(9, 9, 11);\n}\n.projects-tab:focus-visible {\n  outline: 2px solid rgb(9, 9, 11);\n  outline-offset: -2px;\n  border-radius: 0.375rem;\n}\n.projects-tab[aria-selected=true] {\n  color: rgb(9, 9, 11);\n  font-weight: 600;\n}\n.projects-tab[aria-selected=true]::after {\n  background-color: rgb(9, 9, 11);\n  border-block-end: 2px solid currentColor;\n}\n:host-context(.dark) .projects-tab {\n  color: rgb(161, 161, 170);\n}\n:host-context(.dark) .projects-tab:hover {\n  color: rgb(250, 250, 250);\n}\n:host-context(.dark) .projects-tab:focus-visible {\n  outline-color: rgb(250, 250, 250);\n}\n:host-context(.dark) .projects-tab[aria-selected=true] {\n  color: rgb(255, 255, 255);\n}\n:host-context(.dark) .projects-tab[aria-selected=true]::after {\n  background-color: rgb(255, 255, 255);\n}\n.projects-search-input::-webkit-search-cancel-button {\n  -webkit-appearance: none;\n  appearance: none;\n}\n.projects-toggle {\n  transform: scale(0.84);\n  transform-origin: right center;\n}\n.menu-item-icon {\n  width: 1.125rem !important;\n  height: 1.125rem !important;\n  font-size: 1.125rem !important;\n  margin-right: 0.625rem;\n  vertical-align: middle;\n  color: rgb(113, 113, 122);\n}\n.projects-table-wrap {\n  overflow-x: auto;\n  overscroll-behavior-x: contain;\n  max-inline-size: 100%;\n}\n.projects-table-wrap:focus-visible {\n  outline: 2px solid rgb(9, 9, 11);\n  outline-offset: 2px;\n}\n:host-context(.dark) .projects-table-wrap:focus-visible {\n  outline-color: rgb(250, 250, 250);\n}\n.projects-table {\n  border-collapse: separate;\n  border-spacing: 0;\n}\n.projects-table thead {\n  position: sticky;\n  inset-block-start: 0;\n  z-index: 1;\n}\n/*# sourceMappingURL=project-list.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProjectListComponent, { className: "ProjectListComponent", filePath: "src/app/modules/smart-enroll/projects/project-list/project-list.component.ts", lineNumber: 90 });
})();
export {
  ProjectListComponent
};
//# sourceMappingURL=chunk-FF6SQ2XF.js.map
