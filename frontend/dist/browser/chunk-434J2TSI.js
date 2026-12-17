import {
  buildColombiaVehicleReport,
  hasColombiaVehicleReportSteps
} from "./chunk-E4VTFNPA.js";
import {
  reportModelHasBlocks,
  reportModelHasRenderableContent,
  valueAtDataPath
} from "./chunk-CFJ43S7U.js";
import {
  MatRadioButton,
  MatRadioGroup,
  MatRadioModule
} from "./chunk-57JVWJZL.js";
import {
  featureGroup
} from "./chunk-7E6UL4CI.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-BMRKNOZU.js";
import {
  MatError,
  MatFormField,
  MatFormFieldModule,
  MatHint,
  MatLabel
} from "./chunk-CF4IDGAL.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  ɵNgNoValidate
} from "./chunk-HJZ4SAGZ.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-UNY3GGBI.js";
import {
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
} from "./chunk-6OLU52GS.js";
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef
} from "./chunk-72TCHCHO.js";
import {
  MatButtonModule,
  MatIconButton
} from "./chunk-DECLK5W6.js";
import {
  CommonModule,
  Component,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-H6CGBOPK.js";
import {
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-batch/report-builder/send-sample-modal/send-sample-modal.component.ts
var _c0 = (a0) => ({ index: a0 });
var _c1 = (a0) => ({ count: a0 });
function SendSampleModalComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartReport.atLeastOneRecipient"));
  }
}
function SendSampleModalComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartReport.enterValidEmails"));
  }
}
function SendSampleModalComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "p", 18);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-radio-group", 19)(5, "mat-radio-button", 20);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "mat-radio-button", 21);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, "smartReport.emailScopeHint"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(7, 5, "smartReport.emailScopeCurrent", \u0275\u0275pureFunction1(11, _c0, ctx_r0.currentRecordNumber)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(10, 8, "smartReport.emailScopeAll", \u0275\u0275pureFunction1(13, _c1, ctx_r0.batchRowCount)), " ");
  }
}
var EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
function emailsValidator(control) {
  const value = (control.value || "").trim();
  if (!value)
    return { required: true };
  const emails = value.split(",").map((v) => v.trim()).filter((v) => !!v);
  if (emails.length === 0)
    return { required: true };
  const invalid = emails.filter((e) => !EMAIL_REGEX.test(e));
  if (invalid.length > 0)
    return { invalidEmails: { value: invalid } };
  return null;
}
var SendSampleModalComponent = class _SendSampleModalComponent {
  get isSample() {
    return this._data?.isSample !== false;
  }
  get subjectPlaceholder() {
    return this.isSample ? this._transloco.translate("smartReport.subjectOptionalPlaceholder") : this._transloco.translate("smartReport.reportBatchPlaceholder");
  }
  get allowSendAll() {
    return this._data?.allowSendAll === true;
  }
  get currentRecordNumber() {
    return this._data?.currentRecordNumber ?? 1;
  }
  get batchRowCount() {
    return this._data?.batchRowCount ?? 1;
  }
  constructor() {
    this._dialogRef = inject(MatDialogRef);
    this._fb = inject(FormBuilder);
    this._data = inject(MAT_DIALOG_DATA, { optional: true });
    this._transloco = inject(TranslocoService);
    const defaultSubject = this._data?.defaultSubject || (this._data?.isSample === false ? this._transloco.translate("smartReport.reportBatchPlaceholder") : this._transloco.translate("smartReport.subjectOptionalPlaceholder"));
    this.form = this._fb.group({
      recipients: ["", [emailsValidator]],
      subject: [defaultSubject, []],
      emailScope: ["current"]
    });
  }
  onCancel() {
    this._dialogRef.close();
  }
  onSubmit() {
    const recipientsControl = this.form.get("recipients");
    if (this.form.invalid || !recipientsControl)
      return;
    const recipientsRaw = (recipientsControl.value || "").split(",").map((v) => v.trim()).filter((v) => !!v);
    const validRecipients = recipientsRaw.filter((e) => EMAIL_REGEX.test(e));
    if (validRecipients.length === 0) {
      recipientsControl.setErrors(recipientsRaw.length === 0 ? { required: true } : { invalidEmails: { value: recipientsRaw } });
      recipientsControl.markAsTouched();
      return;
    }
    const result = {
      recipients: validRecipients,
      subject: this.form.get("subject")?.value?.trim() || void 0,
      sendAll: this.allowSendAll && this.form.get("emailScope")?.value === "all"
    };
    this._dialogRef.close(result);
  }
  static {
    this.\u0275fac = function SendSampleModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SendSampleModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SendSampleModalComponent, selectors: [["send-sample-modal"]], decls: 44, vars: 30, consts: [[1, "flex", "flex-col", "w-full", "max-w-lg", "bg-white", "dark:bg-zinc-900"], [1, "px-6", "pt-6", "pb-4"], [1, "flex", "items-center", "justify-between"], [1, "flex", "items-center", "gap-3"], [1, "w-11", "h-11", "rounded-xl", "bg-zinc-900", "dark:bg-zinc-100", "flex", "items-center", "justify-center", "shadow-xs"], [1, "!w-5", "!h-5", "!text-[20px]", "!text-white", "dark:!text-zinc-900"], [1, "text-lg", "font-bold", "tracking-tight", "text-zinc-900", "dark:text-white"], [1, "text-sm", "text-zinc-500", "dark:text-zinc-400"], ["mat-icon-button", "", 1, "!-mr-2", "text-zinc-500", "dark:text-zinc-400", 3, "click"], [1, "px-6", "pb-6", "space-y-4", 3, "ngSubmit", "formGroup"], ["appearance", "outline", 1, "w-full"], ["matInput", "", "formControlName", "recipients", "rows", "3", 3, "placeholder"], ["matInput", "", "formControlName", "subject", 3, "placeholder"], [1, "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-50/70", "p-3", "dark:border-zinc-800", "dark:bg-zinc-950/60"], [1, "flex", "gap-2.5", "pt-3", "justify-end", "border-t", "border-zinc-200/85", "dark:border-zinc-800"], ["type", "button", 1, "inline-flex", "min-h-10", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-4", "text-sm", "font-medium", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-300", "dark:hover:bg-zinc-800", 3, "click"], ["type", "submit", 1, "inline-flex", "min-h-10", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-4", "text-sm", "font-semibold", "text-white", "shadow-xs", "transition-colors", "hover:bg-zinc-800", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "disabled"], [1, "!w-4", "!h-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"], [1, "mb-3", "text-sm", "text-zinc-600", "dark:text-zinc-400"], ["formControlName", "emailScope", 1, "flex", "flex-col", "gap-2"], ["value", "current"], ["value", "all"]], template: function SendSampleModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "mat-icon", 5);
        \u0275\u0275text(6, "send");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "div")(8, "h2", 6);
        \u0275\u0275text(9);
        \u0275\u0275pipe(10, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "p", 7);
        \u0275\u0275text(12);
        \u0275\u0275pipe(13, "transloco");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(14, "button", 8);
        \u0275\u0275listener("click", function SendSampleModalComponent_Template_button_click_14_listener() {
          return ctx.onCancel();
        });
        \u0275\u0275elementStart(15, "mat-icon");
        \u0275\u0275text(16, "close");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(17, "form", 9);
        \u0275\u0275listener("ngSubmit", function SendSampleModalComponent_Template_form_ngSubmit_17_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275elementStart(18, "mat-form-field", 10)(19, "mat-label");
        \u0275\u0275text(20);
        \u0275\u0275pipe(21, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275element(22, "textarea", 11);
        \u0275\u0275pipe(23, "transloco");
        \u0275\u0275elementStart(24, "mat-hint");
        \u0275\u0275text(25);
        \u0275\u0275pipe(26, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275template(27, SendSampleModalComponent_Conditional_27_Template, 3, 3, "mat-error")(28, SendSampleModalComponent_Conditional_28_Template, 3, 3, "mat-error");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "mat-form-field", 10)(30, "mat-label");
        \u0275\u0275text(31);
        \u0275\u0275pipe(32, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275element(33, "input", 12);
        \u0275\u0275elementEnd();
        \u0275\u0275template(34, SendSampleModalComponent_Conditional_34_Template, 11, 15, "div", 13);
        \u0275\u0275elementStart(35, "div", 14)(36, "button", 15);
        \u0275\u0275listener("click", function SendSampleModalComponent_Template_button_click_36_listener() {
          return ctx.onCancel();
        });
        \u0275\u0275text(37);
        \u0275\u0275pipe(38, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(39, "button", 16)(40, "mat-icon", 17);
        \u0275\u0275text(41, "send");
        \u0275\u0275elementEnd();
        \u0275\u0275text(42);
        \u0275\u0275pipe(43, "transloco");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        let tmp_6_0;
        let tmp_7_0;
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 14, ctx.isSample ? "smartReport.sendSampleReport" : "smartReport.sendReport"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 16, "smartReport.enterRecipientsAndSubject"), " ");
        \u0275\u0275advance(5);
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(21, 18, "smartReport.recipientEmails"));
        \u0275\u0275advance(2);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(23, 20, "smartReport.recipientsPlaceholder"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(26, 22, "smartReport.separateEmailsWithCommas"));
        \u0275\u0275advance(2);
        \u0275\u0275conditional(((tmp_6_0 = ctx.form.get("recipients")) == null ? null : tmp_6_0.hasError("required")) && ((tmp_6_0 = ctx.form.get("recipients")) == null ? null : tmp_6_0.touched) ? 27 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(((tmp_7_0 = ctx.form.get("recipients")) == null ? null : tmp_7_0.hasError("invalidEmails")) && ((tmp_7_0 = ctx.form.get("recipients")) == null ? null : tmp_7_0.touched) ? 28 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(32, 24, "smartReport.subjectOptional"));
        \u0275\u0275advance(2);
        \u0275\u0275property("placeholder", ctx.subjectPlaceholder);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.allowSendAll ? 34 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(38, 26, "smartReport.cancel"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.form.invalid || ctx.form.pending);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(43, 28, ctx.isSample ? "smartReport.sendSample" : "smartReport.sendReport"), " ");
      }
    }, dependencies: [
      CommonModule,
      ReactiveFormsModule,
      \u0275NgNoValidate,
      DefaultValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      FormGroupDirective,
      FormControlName,
      MatDialogModule,
      MatButtonModule,
      MatIconButton,
      MatIconModule,
      MatIcon,
      MatFormFieldModule,
      MatFormField,
      MatLabel,
      MatHint,
      MatError,
      MatInputModule,
      MatInput,
      MatRadioModule,
      MatRadioGroup,
      MatRadioButton,
      TranslocoModule,
      TranslocoPipe
    ], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=send-sample-modal.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SendSampleModalComponent, [{
    type: Component,
    args: [{ selector: "send-sample-modal", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatDialogModule,
      MatButtonModule,
      MatIconModule,
      MatFormFieldModule,
      MatInputModule,
      MatRadioModule,
      TranslocoModule
    ], template: `
        <div class="flex flex-col w-full max-w-lg bg-white dark:bg-zinc-900">
            <!-- Header -->
            <div class="px-6 pt-6 pb-4">
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-3">
                        <div
                            class="w-11 h-11 rounded-xl bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center shadow-xs"
                        >
                            <mat-icon class="!w-5 !h-5 !text-[20px] !text-white dark:!text-zinc-900">send</mat-icon>
                        </div>
                        <div>
                            <h2 class="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
                                {{ (isSample ? 'smartReport.sendSampleReport' : 'smartReport.sendReport') | transloco }}
                            </h2>
                            <p class="text-sm text-zinc-500 dark:text-zinc-400">
                                {{ 'smartReport.enterRecipientsAndSubject' | transloco }}
                            </p>
                        </div>
                    </div>
                    <button mat-icon-button (click)="onCancel()" class="!-mr-2 text-zinc-500 dark:text-zinc-400">
                        <mat-icon>close</mat-icon>
                    </button>
                </div>
            </div>

            <!-- Form -->
            <form [formGroup]="form" (ngSubmit)="onSubmit()" class="px-6 pb-6 space-y-4">
                <mat-form-field appearance="outline" class="w-full">
                    <mat-label>{{ 'smartReport.recipientEmails' | transloco }}</mat-label>
                    <textarea
                        matInput
                        formControlName="recipients"
                        [placeholder]="'smartReport.recipientsPlaceholder' | transloco"
                        rows="3"
                    ></textarea>
                    <mat-hint>{{ 'smartReport.separateEmailsWithCommas' | transloco }}</mat-hint>
                    @if (form.get('recipients')?.hasError('required') && form.get('recipients')?.touched) {
                        <mat-error>{{ 'smartReport.atLeastOneRecipient' | transloco }}</mat-error>
                    }
                    @if (form.get('recipients')?.hasError('invalidEmails') && form.get('recipients')?.touched) {
                        <mat-error>{{ 'smartReport.enterValidEmails' | transloco }}</mat-error>
                    }
                </mat-form-field>

                <mat-form-field appearance="outline" class="w-full">
                    <mat-label>{{ 'smartReport.subjectOptional' | transloco }}</mat-label>
                    <input matInput formControlName="subject" [placeholder]="subjectPlaceholder" />
                </mat-form-field>

                @if (allowSendAll) {
                    <div class="rounded-xl border border-zinc-200/90 bg-zinc-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-950/60">
                        <p class="mb-3 text-sm text-zinc-600 dark:text-zinc-400">
                            {{ 'smartReport.emailScopeHint' | transloco }}
                        </p>
                        <mat-radio-group formControlName="emailScope" class="flex flex-col gap-2">
                            <mat-radio-button value="current">
                                {{
                                    'smartReport.emailScopeCurrent'
                                        | transloco: { index: currentRecordNumber }
                                }}
                            </mat-radio-button>
                            <mat-radio-button value="all">
                                {{
                                    'smartReport.emailScopeAll'
                                        | transloco: { count: batchRowCount }
                                }}
                            </mat-radio-button>
                        </mat-radio-group>
                    </div>
                }

                <div class="flex gap-2.5 pt-3 justify-end border-t border-zinc-200/85 dark:border-zinc-800">
                    <button
                        type="button"
                        (click)="onCancel()"
                        class="inline-flex min-h-10 items-center justify-center rounded-xl border border-zinc-200/90 bg-white px-4 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                        {{ 'smartReport.cancel' | transloco }}
                    </button>
                    <button
                        type="submit"
                        [disabled]="form.invalid || form.pending"
                        class="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-4 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                    >
                        <mat-icon class="!w-4 !h-4 !text-[16px] !text-white dark:!text-zinc-900">send</mat-icon>
                        {{ (isSample ? 'smartReport.sendSample' : 'smartReport.sendReport') | transloco }}
                    </button>
                </div>
            </form>
        </div>
    `, styles: ["/* angular:styles/component:scss;aca37b045377af9e61ae87ec9ceba230614f528def48741d3190431076d12a3b;/private/tmp/verifik-sync-dev/frontend/src/app/modules/smart-batch/report-builder/send-sample-modal/send-sample-modal.component.ts */\n:host {\n  display: block;\n}\n/*# sourceMappingURL=send-sample-modal.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SendSampleModalComponent, { className: "SendSampleModalComponent", filePath: "src/app/modules/smart-batch/report-builder/send-sample-modal/send-sample-modal.component.ts", lineNumber: 156 });
})();

// src/app/modules/smart-batch/report-consult-stats.util.ts
var CONSULT_STATS_CATEGORY_KEYS = ["citizen", "vehicle", "company", "other"];
var FOUND_KEYS = ["found", "encontrado", "isFound", "hallado", "existe"];
var isEmptyPayload = (payload) => {
  if (payload == null)
    return true;
  if (Array.isArray(payload))
    return payload.length === 0;
  if (typeof payload !== "object")
    return false;
  return Object.keys(payload).length === 0;
};
var unwrapPayload = (payload) => {
  if (!payload || typeof payload !== "object" || Array.isArray(payload))
    return null;
  const record = payload;
  const nested = record["data"];
  if (nested && typeof nested === "object" && !Array.isArray(nested)) {
    return __spreadValues(__spreadValues({}, record), nested);
  }
  return record;
};
var foundFlag = (payload) => {
  const record = unwrapPayload(payload);
  if (!record)
    return null;
  for (const key of FOUND_KEYS) {
    if (key in record)
      return Boolean(record[key]);
  }
  return null;
};
var percent = (part, total) => {
  if (total <= 0)
    return "0%";
  return `${Math.round(part / total * 100)}%`;
};
var sequenceList = (results, errors, steps) => {
  const enabled = (steps ?? []).filter((step) => step.enabled !== false && Number.isFinite(Number(step.sequence)));
  if (enabled.length) {
    return [...new Set(enabled.map((step) => Number(step.sequence)))].sort((a, b) => a - b);
  }
  const keys = Object.keys(results ?? {}).map((key) => Number(key)).filter(Number.isFinite);
  const errorSteps = (errors ?? []).map((item) => Number(item.step)).filter(Number.isFinite);
  return [.../* @__PURE__ */ new Set([...keys, ...errorSteps])].sort((a, b) => a - b);
};
var skippedSet = (skipped) => {
  const next = /* @__PURE__ */ new Set();
  for (const item of skipped ?? []) {
    const sequence = Number(item.sequence ?? item.step);
    if (Number.isFinite(sequence))
      next.add(sequence);
  }
  return next;
};
var errorSet = (errors) => {
  const next = /* @__PURE__ */ new Set();
  for (const item of errors ?? []) {
    const sequence = Number(item.step);
    if (Number.isFinite(sequence))
      next.add(sequence);
  }
  return next;
};
var emptyCategoryCounts = () => ({
  citizen: 0,
  vehicle: 0,
  company: 0,
  other: 0
});
var stepCategory = (step) => {
  const feature = step?.appFeature && typeof step.appFeature === "object" ? step.appFeature : void 0;
  const group = featureGroup({
    code: feature?.code || step?.featureCode || step?.appFeatureCode || (typeof step?.appFeature === "string" ? step.appFeature : void 0),
    name: feature?.name || step?.name,
    url: feature?.url || step?.url,
    description: feature?.description || step?.description,
    baseCategory: feature?.baseCategory || step?.baseCategory
  });
  return CONSULT_STATS_CATEGORY_KEYS.includes(group) ? group : "other";
};
var buildConsultStats = (row, options) => {
  const results = row.results ?? {};
  const errors = row.errors ?? [];
  const skipped = options?.skipped ?? (Array.isArray(row.inputData?.["__batchSkippedSteps"]) ? row.inputData?.["__batchSkippedSteps"] : []);
  const sequences = sequenceList(results, errors, options?.steps ?? void 0);
  const skippedSteps = skippedSet(skipped);
  const failedSteps = errorSet(errors);
  const stepBySequence = new Map((options?.steps ?? []).filter((step) => Number.isFinite(Number(step.sequence))).map((step) => [Number(step.sequence), step]));
  const categories = emptyCategoryCounts();
  let successful = 0;
  let found = 0;
  let failed = 0;
  let skippedCount = 0;
  let empty = 0;
  for (const sequence of sequences) {
    categories[stepCategory(stepBySequence.get(sequence))] += 1;
    if (skippedSteps.has(sequence)) {
      skippedCount += 1;
      continue;
    }
    if (failedSteps.has(sequence)) {
      failed += 1;
      continue;
    }
    const payload = results[sequence] ?? results[String(sequence)];
    const hasData = !isEmptyPayload(payload);
    if (!hasData) {
      empty += 1;
      continue;
    }
    successful += 1;
    const flag = foundFlag(payload);
    if (flag === false)
      continue;
    found += 1;
  }
  const total = sequences.length;
  return __spreadValues({
    total,
    successful,
    found,
    failed,
    skipped: skippedCount,
    empty,
    successPercent: percent(successful, total),
    foundPercent: percent(found, total),
    failedPercent: percent(failed, total)
  }, categories);
};

// src/app/modules/smart-batch/template-match.util.ts
function resolvePath(path, data) {
  return valueAtDataPath(data, path);
}
function hasValue(value, forTable) {
  if (value == null)
    return false;
  if (forTable)
    return typeof value === "object" && !Array.isArray(value);
  return true;
}
function extractTemplateDataPaths(template) {
  const paths = [];
  const addFromSection = (section) => {
    if (!section?.dataPath)
      return;
    if (section.type === "field") {
      paths.push({ path: section.dataPath, label: section.label, isTable: false });
    } else if (section.type === "table") {
      paths.push({ path: section.dataPath, label: section.label, isTable: true });
    }
  };
  if (template.header?.dataPath)
    addFromSection(template.header);
  if (template.footer?.dataPath)
    addFromSection(template.footer);
  for (const s of template.sections ?? []) {
    addFromSection(s);
  }
  return paths;
}
function buildRowDataForResolution(row, options) {
  const data = {
    inputData: row.inputData ?? {},
    results: row.results ?? {}
  };
  const steps = options?.steps ?? [];
  data.consultStats = buildConsultStats({
    results: row.results,
    errors: row.errors ?? options?.errors,
    inputData: row.inputData
  }, { steps });
  let localReport;
  if (steps.length > 0 && hasColombiaVehicleReportSteps(steps)) {
    localReport = buildColombiaVehicleReport({
      rowIndex: row.rowIndex ?? 0,
      inputData: row.inputData,
      results: row.results,
      errors: row.errors ?? options?.errors
    }, steps, { batchName: options?.batchName });
  }
  if (reportModelHasRenderableContent(options?.report)) {
    data.report = options.report;
    return data;
  }
  if (reportModelHasRenderableContent(localReport)) {
    data.report = localReport;
  } else if (reportModelHasBlocks(localReport)) {
    data.report = localReport;
  }
  return data;
}
function validateTemplateAgainstData(template, rowData) {
  const paths = extractTemplateDataPaths(template);
  const matchedPaths = [];
  const missingPaths = [];
  for (const { path, label, isTable } of paths) {
    const value = resolvePath(path, rowData);
    if (hasValue(value, isTable)) {
      matchedPaths.push(path);
    } else {
      missingPaths.push({ path, label });
    }
  }
  return {
    matches: missingPaths.length === 0,
    matchedPaths,
    missingPaths
  };
}

export {
  SendSampleModalComponent,
  buildConsultStats,
  buildRowDataForResolution,
  validateTemplateAgainstData
};
//# sourceMappingURL=chunk-434J2TSI.js.map
