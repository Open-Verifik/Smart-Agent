import {
  SmartLinksService
} from "./chunk-OBBI2TV7.js";
import {
  Clipboard
} from "./chunk-B7ZHSHY5.js";
import {
  MatSlideToggle,
  MatSlideToggleModule
} from "./chunk-PVNAGTAY.js";
import {
  DateTime
} from "./chunk-MTXLDCTH.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-BMRKNOZU.js";
import {
  MatOption,
  MatSelect,
  MatSelectModule
} from "./chunk-X3UUREAC.js";
import {
  MatFormField,
  MatFormFieldModule,
  MatLabel
} from "./chunk-CF4IDGAL.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgModel,
  NumberValueAccessor
} from "./chunk-HJZ4SAGZ.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-ZHPFQEO4.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-UNY3GGBI.js";
import {
  MatSnackBar
} from "./chunk-HBAA5N5A.js";
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoService
} from "./chunk-6OLU52GS.js";
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogModule,
  MatDialogRef,
  MatDialogTitle
} from "./chunk-72TCHCHO.js";
import {
  MatButtonModule,
  MatIconButton
} from "./chunk-DECLK5W6.js";
import {
  CommonModule,
  Component,
  NgClass,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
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
  ɵɵpureFunction1,
  ɵɵpureFunction3,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-H6CGBOPK.js";

// src/app/modules/smart-links/dialogs/smart-link-session-delete-dialog.component.ts
var _c0 = (a0) => ({ count: a0 });
var _c1 = (a0) => ({ shortCode: a0 });
function SmartLinkSessionDeleteDialogComponent_ng_container_0_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.dialogs.bulkSkipCompletedHint", \u0275\u0275pureFunction1(1, _c0, ctx_r1.data.skippedCompletedCount)), " ");
  }
}
function SmartLinkSessionDeleteDialogComponent_ng_container_0_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.errorMessage(), " ");
  }
}
function SmartLinkSessionDeleteDialogComponent_ng_container_0_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 13);
  }
}
function SmartLinkSessionDeleteDialogComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "h2", 2);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 3);
    \u0275\u0275listener("click", function SmartLinkSessionDeleteDialogComponent_ng_container_0_Template_button_click_4_listener() {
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
    \u0275\u0275template(11, SmartLinkSessionDeleteDialogComponent_ng_container_0_Conditional_11_Template, 2, 3, "div", 7);
    \u0275\u0275elementStart(12, "div", 8);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, SmartLinkSessionDeleteDialogComponent_ng_container_0_Conditional_14_Template, 2, 1, "div", 9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "mat-dialog-actions", 10)(16, "button", 11);
    \u0275\u0275listener("click", function SmartLinkSessionDeleteDialogComponent_ng_container_0_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 12);
    \u0275\u0275listener("click", function SmartLinkSessionDeleteDialogComponent_ng_container_0_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmDelete());
    });
    \u0275\u0275template(19, SmartLinkSessionDeleteDialogComponent_ng_container_0_Conditional_19_Template, 1, 0, "mat-spinner", 13);
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.data.mode === "bulk" ? t_r3("smartLinks.dialogs.bulkDeleteTitle", \u0275\u0275pureFunction1(11, _c0, (ctx_r1.data.sessionIds == null ? null : ctx_r1.data.sessionIds.length) || 0)) : t_r3("smartLinks.dialogs.deleteTitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r3("close"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", ctx_r1.data.mode === "bulk" ? t_r3("smartLinks.dialogs.bulkDeleteBody", \u0275\u0275pureFunction1(13, _c0, (ctx_r1.data.sessionIds == null ? null : ctx_r1.data.sessionIds.length) || 0)) : t_r3("smartLinks.dialogs.deleteBody", \u0275\u0275pureFunction1(15, _c1, (ctx_r1.data.session == null ? null : ctx_r1.data.session.shortCode) || "")), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r1.data.skippedCompletedCount || 0) > 0 ? 11 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.dialogs.deletePreserveNote"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.errorMessage() ? 14 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.deleting());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.actions.cancel"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.deleting());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.deleting() ? 19 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.actions.delete"));
  }
}
var SmartLinkSessionDeleteDialogComponent = class _SmartLinkSessionDeleteDialogComponent {
  constructor() {
    this.data = inject(MAT_DIALOG_DATA);
    this._dialogRef = inject(MatDialogRef);
    this._service = inject(SmartLinksService);
    this.deleting = signal(false);
    this.errorMessage = signal(null);
  }
  confirmDelete() {
    if (this.deleting())
      return;
    this.deleting.set(true);
    this.errorMessage.set(null);
    if (this.data.mode === "bulk" && this.data.projectId && this.data.sessionIds?.length) {
      this._service.bulkDeleteSessions(this.data.projectId, this.data.sessionIds).subscribe({
        next: (res) => {
          this.deleting.set(false);
          this._dialogRef.close({
            deleted: true,
            deletedCount: res.deletedCount,
            skippedCompleted: res.skippedCompleted
          });
        },
        error: (err) => {
          this.deleting.set(false);
          this.errorMessage.set(err?.error?.message || "Unable to delete selected links");
        }
      });
      return;
    }
    if (!this.data.session?._id) {
      this.deleting.set(false);
      return;
    }
    this._service.deleteSession(this.data.session._id).subscribe({
      next: () => {
        this.deleting.set(false);
        this._dialogRef.close({ deleted: true, deletedCount: 1, skippedCompleted: 0 });
      },
      error: (err) => {
        this.deleting.set(false);
        this.errorMessage.set(err?.error?.message || "Unable to delete link");
      }
    });
  }
  close() {
    this._dialogRef.close();
  }
  static {
    this.\u0275fac = function SmartLinkSessionDeleteDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SmartLinkSessionDeleteDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SmartLinkSessionDeleteDialogComponent, selectors: [["smart-link-session-delete-dialog"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "flex", "items-start", "justify-between", "gap-4"], ["mat-dialog-title", "", 1, "!m-0", "!font-semibold", "!text-lg", "!leading-snug", "!tracking-tight", "text-zinc-900", "dark:text-white", "md:!text-xl"], ["mat-icon-button", "", "type", "button", 1, "!text-zinc-500", "hover:!text-zinc-900", "dark:!text-zinc-400", "dark:hover:!text-white", 3, "click"], [1, "!pt-3"], [1, "space-y-3"], [1, "m-0", "text-sm", "leading-relaxed", "text-zinc-600", "dark:text-zinc-300"], [1, "rounded-xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "px-3.5", "py-2.5", "text-xs", "text-indigo-950", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900", "dark:text-indigo-100"], [1, "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50", "px-3", "py-2.5", "text-xs", "text-zinc-600", "dark:border-zinc-800", "dark:bg-zinc-950/70", "dark:text-zinc-300"], [1, "rounded-xl", "border", "border-rose-200/90", "bg-rose-50", "px-3", "py-2", "text-xs", "text-rose-700", "dark:border-rose-900/60", "dark:bg-rose-950/40", "dark:text-rose-200"], ["align", "end", 1, "!gap-2", "!pt-3"], ["type", "button", 1, "sl-btn-secondary", "inline-flex", "min-h-[38px]", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-4", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", "whitespace-nowrap", 3, "click", "disabled"], ["type", "button", 1, "sl-btn-danger", "inline-flex", "min-h-[38px]", "items-center", "justify-center", "gap-2", "rounded-xl", "bg-rose-600", "px-4", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-rose-700", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:bg-rose-500", "dark:hover:bg-rose-600", "whitespace-nowrap", 3, "click", "disabled"], ["diameter", "16", 1, "inline-block"]], template: function SmartLinkSessionDeleteDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, SmartLinkSessionDeleteDialogComponent_ng_container_0_Template, 22, 17, "ng-container", 0);
      }
    }, dependencies: [CommonModule, MatButtonModule, MatIconButton, MatDialogModule, MatDialogTitle, MatDialogActions, MatDialogContent, MatIconModule, MatIcon, MatProgressSpinnerModule, MatProgressSpinner, TranslocoModule, TranslocoDirective], styles: ["\n\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .overflow-auto[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]), .dark   [_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .overflow-auto[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]) {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   [_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback), .dark   [_nghost-%COMP%]   [_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #fb7185;\n  background-color: rgba(136, 19, 55, 0.25);\n}\n.dark[_nghost-%COMP%]   .mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]), .dark   [_nghost-%COMP%]   .mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]) {\n  border-color: #fb7185;\n}\n[_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #e11d48;\n  background-color: rgba(255, 241, 242, 0.75);\n}\n.mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]) {\n  border-color: #e11d48;\n}\n:is(button[mat-flat-button][_ngcontent-%COMP%], button[mat-stroked-button][_ngcontent-%COMP%], button[mat-button][_ngcontent-%COMP%], a[mat-flat-button][_ngcontent-%COMP%], a[mat-stroked-button][_ngcontent-%COMP%], a[mat-button][_ngcontent-%COMP%], .action-btn[_ngcontent-%COMP%], .gateway-tile[_ngcontent-%COMP%], .btn-live[_ngcontent-%COMP%], .btn-primary[_ngcontent-%COMP%], .btn-secondary[_ngcontent-%COMP%], .card-create-cta[_ngcontent-%COMP%], .sl-btn-primary[_ngcontent-%COMP%], .sl-btn-secondary[_ngcontent-%COMP%], .sl-btn-danger[_ngcontent-%COMP%]) {\n  white-space: nowrap;\n}\n@media (pointer: coarse), (max-width: 767px) {\n  :is(button[mat-flat-button][_ngcontent-%COMP%], button[mat-stroked-button][_ngcontent-%COMP%], button[mat-button][_ngcontent-%COMP%], a[mat-flat-button][_ngcontent-%COMP%], a[mat-stroked-button][_ngcontent-%COMP%], a[mat-button][_ngcontent-%COMP%], .action-btn[_ngcontent-%COMP%], .gateway-tile[_ngcontent-%COMP%], .btn-live[_ngcontent-%COMP%], .btn-primary[_ngcontent-%COMP%], .btn-secondary[_ngcontent-%COMP%], .record-stepper-btn[_ngcontent-%COMP%], .sl-btn-primary[_ngcontent-%COMP%], .sl-btn-secondary[_ngcontent-%COMP%], .sl-btn-danger[_ngcontent-%COMP%]) {\n    min-height: 44px;\n  }\n  button[mat-icon-button][_ngcontent-%COMP%] {\n    min-width: 44px;\n    min-height: 44px;\n  }\n}\n/*# sourceMappingURL=smart-links.shared.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmartLinkSessionDeleteDialogComponent, [{
    type: Component,
    args: [{ selector: "smart-link-session-delete-dialog", standalone: true, imports: [CommonModule, MatButtonModule, MatDialogModule, MatIconModule, MatProgressSpinnerModule, TranslocoModule], template: `<ng-container *transloco="let t">
    <div class="flex items-start justify-between gap-4">
        <h2
            mat-dialog-title
            class="!m-0 !font-semibold !text-lg !leading-snug !tracking-tight text-zinc-900 dark:text-white md:!text-xl"
        >
            {{
                data.mode === 'bulk'
                    ? t('smartLinks.dialogs.bulkDeleteTitle', { count: data.sessionIds?.length || 0 })
                    : t('smartLinks.dialogs.deleteTitle')
            }}
        </h2>
        <button
            mat-icon-button
            type="button"
            class="!text-zinc-500 hover:!text-zinc-900 dark:!text-zinc-400 dark:hover:!text-white"
            (click)="close()"
            [attr.aria-label]="t('close')"
        >
            <mat-icon>close</mat-icon>
        </button>
    </div>

    <mat-dialog-content class="!pt-3">
        <div class="space-y-3">
            <p class="m-0 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {{
                    data.mode === 'bulk'
                        ? t('smartLinks.dialogs.bulkDeleteBody', { count: data.sessionIds?.length || 0 })
                        : t('smartLinks.dialogs.deleteBody', { shortCode: data.session?.shortCode || '' })
                }}
            </p>

            @if ((data.skippedCompletedCount || 0) > 0) {
                <div
                    class="rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-3.5 py-2.5 text-xs text-indigo-950 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 dark:text-indigo-100"
                >
                    {{ t('smartLinks.dialogs.bulkSkipCompletedHint', { count: data.skippedCompletedCount }) }}
                </div>
            }

            <div
                class="rounded-xl border border-zinc-200/85 bg-zinc-50 px-3 py-2.5 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300"
            >
                {{ t('smartLinks.dialogs.deletePreserveNote') }}
            </div>

            @if (errorMessage()) {
                <div
                    class="rounded-xl border border-rose-200/90 bg-rose-50 px-3 py-2 text-xs text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
                >
                    {{ errorMessage() }}
                </div>
            }
        </div>
    </mat-dialog-content>

    <mat-dialog-actions align="end" class="!gap-2 !pt-3">
        <button
            type="button"
            class="sl-btn-secondary inline-flex min-h-[38px] items-center justify-center rounded-xl border border-zinc-200/90 bg-white px-4 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 whitespace-nowrap"
            [disabled]="deleting()"
            (click)="close()"
        >
            {{ t('smartLinks.actions.cancel') }}
        </button>
        <button
            type="button"
            class="sl-btn-danger inline-flex min-h-[38px] items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-rose-500 dark:hover:bg-rose-600 whitespace-nowrap"
            [disabled]="deleting()"
            (click)="confirmDelete()"
        >
            @if (deleting()) {
                <mat-spinner diameter="16" class="inline-block"></mat-spinner>
            }
            <span>{{ t('smartLinks.actions.delete') }}</span>
        </button>
    </mat-dialog-actions>
</ng-container>
`, styles: ["/* src/app/modules/smart-links/smart-links.shared.scss */\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) :is(pre, .overflow-x-auto, .overflow-auto, mat-dialog-content, select, input, textarea) {\n  color-scheme: dark;\n}\n:host-context(.dark) :is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #fb7185;\n  background-color: rgba(136, 19, 55, 0.25);\n}\n:host-context(.dark) .mat-mdc-form-field:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback)) :is(.mdc-notched-outline__leading, .mdc-notched-outline__notch, .mdc-notched-outline__trailing) {\n  border-color: #fb7185;\n}\n:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #e11d48;\n  background-color: rgba(255, 241, 242, 0.75);\n}\n.mat-mdc-form-field:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback)) :is(.mdc-notched-outline__leading, .mdc-notched-outline__notch, .mdc-notched-outline__trailing) {\n  border-color: #e11d48;\n}\n:is(button[mat-flat-button], button[mat-stroked-button], button[mat-button], a[mat-flat-button], a[mat-stroked-button], a[mat-button], .action-btn, .gateway-tile, .btn-live, .btn-primary, .btn-secondary, .card-create-cta, .sl-btn-primary, .sl-btn-secondary, .sl-btn-danger) {\n  white-space: nowrap;\n}\n@media (pointer: coarse), (max-width: 767px) {\n  :is(button[mat-flat-button], button[mat-stroked-button], button[mat-button], a[mat-flat-button], a[mat-stroked-button], a[mat-button], .action-btn, .gateway-tile, .btn-live, .btn-primary, .btn-secondary, .record-stepper-btn, .sl-btn-primary, .sl-btn-secondary, .sl-btn-danger) {\n    min-height: 44px;\n  }\n  button[mat-icon-button] {\n    min-width: 44px;\n    min-height: 44px;\n  }\n}\n/*# sourceMappingURL=smart-links.shared.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SmartLinkSessionDeleteDialogComponent, { className: "SmartLinkSessionDeleteDialogComponent", filePath: "src/app/modules/smart-links/dialogs/smart-link-session-delete-dialog.component.ts", lineNumber: 27 });
})();

// src/app/modules/smart-links/dialogs/smart-link-session-edit-dialog.component.ts
var _c02 = () => ({ label: "+1h", mins: 60 });
var _c12 = () => ({ label: "+24h", mins: 1440 });
var _c2 = () => ({ label: "+7d", mins: 10080 });
var _c3 = (a0, a1, a2) => [a0, a1, a2];
var _c4 = (a0) => ({ state: a0 });
var _forTrack0 = ($index, $item) => $item.mins;
function SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "mat-icon", 17);
    \u0275\u0275text(2, "lock");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartLinks.dialogs.completedLockedHint"));
  }
}
function SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_13_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-form-field", 9)(1, "mat-label");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 38);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_13_Conditional_31_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.redirectUrlOverride, $event) || (ctx_r1.redirectUrlOverride = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.dialogs.redirectOverrideLabel"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.redirectUrlOverride);
  }
}
function SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_13_For_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 39);
    \u0275\u0275listener("click", function SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_13_For_48_Template_button_click_0_listener() {
      const preset_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.setExtendMinutes(preset_r7.mins));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const preset_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", ctx_r1.extendMinutes === preset_r7.mins ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900" : "border-zinc-200/90 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", preset_r7.label, " ");
  }
}
function SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_13_Conditional_49_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartLinks.dialogs.reactivateState"));
  }
}
function SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_13_Conditional_49_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 42);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartLinks.dialogs.revokeState"));
  }
}
function SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_13_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-form-field", 9)(1, "mat-label");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-select", 24);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_13_Conditional_49_Template_mat_select_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.nextState, $event) || (ctx_r1.nextState = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(4, "mat-option", 40);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_13_Conditional_49_Conditional_6_Template, 2, 1, "mat-option", 41)(7, SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_13_Conditional_49_Conditional_7_Template, 2, 1, "mat-option", 42);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.dialogs.statusActionLabel"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.nextState);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.dialogs.keepState", \u0275\u0275pureFunction1(5, _c4, ctx_r1.data.session.state)));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canToggleReactivate ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.data.session.state !== "REVOKED" ? 7 : -1);
  }
}
function SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18)(1, "mat-form-field", 19)(2, "mat-label");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 20);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_13_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.email, $event) || (ctx_r1.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "mat-form-field", 19)(6, "mat-label");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "input", 21);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_13_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.phone, $event) || (ctx_r1.phone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "mat-form-field", 19)(10, "mat-label");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 22);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_13_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.countryCode, $event) || (ctx_r1.countryCode = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "mat-form-field", 19)(14, "mat-label");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "input", 23);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_13_Template_input_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.fullName, $event) || (ctx_r1.fullName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "mat-form-field", 19)(18, "mat-label");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "mat-select", 24);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_13_Template_mat_select_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.completionMode, $event) || (ctx_r1.completionMode = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(21, "mat-option", 25);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "mat-option", 26);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "mat-option", 27);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "mat-form-field", 19)(28, "mat-label");
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "input", 28);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_13_Template_input_ngModelChange_30_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.maxUses, $event) || (ctx_r1.maxUses = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(31, SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_13_Conditional_31_Template, 4, 2, "mat-form-field", 9);
    \u0275\u0275elementStart(32, "mat-form-field", 9)(33, "mat-label");
    \u0275\u0275text(34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "input", 29);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_13_Template_input_ngModelChange_35_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.callbackWebhookUrl, $event) || (ctx_r1.callbackWebhookUrl = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 30)(37, "div", 2)(38, "p", 31);
    \u0275\u0275text(39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "p", 32);
    \u0275\u0275text(41);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "mat-slide-toggle", 33);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_13_Template_mat_slide_toggle_ngModelChange_42_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.requireDocument, $event) || (ctx_r1.requireDocument = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div", 34)(44, "p", 35);
    \u0275\u0275text(45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "div", 36);
    \u0275\u0275repeaterCreate(47, SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_13_For_48_Template, 2, 2, "button", 37, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(49, SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_13_Conditional_49_Template, 8, 7, "mat-form-field", 9);
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartLinks.detail.prefillEmail"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.email);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartLinks.detail.prefillPhone"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.phone);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartLinks.dialogs.countryCodeLabel"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.countryCode);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartLinks.detail.fullNameLabel"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.fullName);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartLinks.detail.completionLabel"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.completionMode);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.completionModes.receipt"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.completionModes.redirect"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.completionModes.postMessage"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartLinks.setup.step2.maxUses"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.maxUses);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.completionMode === "redirect" ? 31 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartLinks.dialogs.callbackWebhookLabel"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.callbackWebhookUrl);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.detail.requireDocumentLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.detail.requireDocumentHint"), " ");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.requireDocument);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.dialogs.extendExpiryLabel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(\u0275\u0275pureFunction3(26, _c3, \u0275\u0275pureFunction0(23, _c02), \u0275\u0275pureFunction0(24, _c12), \u0275\u0275pureFunction0(25, _c2)));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.canToggleReactivate || ctx_r1.data.session.state !== "REVOKED" ? 49 : -1);
  }
}
function SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.errorMessage(), " ");
  }
}
function SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 16);
  }
}
function SmartLinkSessionEditDialogComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "div", 2)(3, "h2", 3);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 4);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 5);
    \u0275\u0275listener("click", function SmartLinkSessionEditDialogComponent_ng_container_0_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275elementStart(8, "mat-icon");
    \u0275\u0275text(9, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "mat-dialog-content", 6);
    \u0275\u0275template(11, SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_11_Template, 5, 1, "div", 7);
    \u0275\u0275elementStart(12, "div", 8);
    \u0275\u0275template(13, SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_13_Template, 50, 30);
    \u0275\u0275elementStart(14, "mat-form-field", 9)(15, "mat-label");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "input", 10);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkSessionEditDialogComponent_ng_container_0_Template_input_ngModelChange_17_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.externalRefId, $event) || (ctx_r1.externalRefId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "mat-form-field", 9)(19, "mat-label");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "textarea", 11);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkSessionEditDialogComponent_ng_container_0_Template_textarea_ngModelChange_21_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.notes, $event) || (ctx_r1.notes = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(22, SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_22_Template, 2, 1, "div", 12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "mat-dialog-actions", 13)(24, "button", 14);
    \u0275\u0275listener("click", function SmartLinkSessionEditDialogComponent_ng_container_0_Template_button_click_24_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275text(25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "button", 15);
    \u0275\u0275listener("click", function SmartLinkSessionEditDialogComponent_ng_container_0_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275template(27, SmartLinkSessionEditDialogComponent_ng_container_0_Conditional_27_Template, 1, 0, "mat-spinner", 16);
    \u0275\u0275elementStart(28, "span");
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.dialogs.editTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.data.session.shortCode);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r3("close"));
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.isCompleted ? 11 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r1.isCompleted ? 13 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartLinks.detail.externalRef"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.externalRefId);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartLinks.dialogs.notesLabel"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.notes);
    \u0275\u0275property("placeholder", t_r3("smartLinks.dialogs.notesPlaceholder"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.errorMessage() ? 22 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.actions.cancel"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.saving() ? 27 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.actions.saveChanges"));
  }
}
var SmartLinkSessionEditDialogComponent = class _SmartLinkSessionEditDialogComponent {
  constructor() {
    this.data = inject(MAT_DIALOG_DATA);
    this._dialogRef = inject(MatDialogRef);
    this._service = inject(SmartLinksService);
    this.isCompleted = this.data.session.state === "COMPLETED";
    this.canToggleReactivate = this.data.session.state === "REVOKED" || this.data.session.state === "EXPIRED";
    this.email = this.data.session.prefill?.email || "";
    this.phone = this.data.session.prefill?.phone || "";
    this.countryCode = this.data.session.prefill?.countryCode || "";
    this.fullName = this.data.session.prefill?.fullName || "";
    this.requireDocument = Boolean(this.data.session.requireDocument);
    this.completionMode = this.data.session.completionMode || "receipt";
    this.redirectUrlOverride = this.data.session.redirectUrlOverride || "";
    this.callbackWebhookUrl = this.data.session.callbackWebhookUrl || "";
    this.maxUses = this.data.session.maxUses ?? 1;
    this.externalRefId = this.data.session.externalRefId || "";
    this.notes = this.data.session.notes || "";
    this.extendMinutes = null;
    this.nextState = "keep";
    this.saving = signal(false);
    this.errorMessage = signal(null);
  }
  setExtendMinutes(mins) {
    this.extendMinutes = this.extendMinutes === mins ? null : mins;
  }
  save() {
    if (this.saving())
      return;
    this.saving.set(true);
    this.errorMessage.set(null);
    const payload = {
      externalRefId: this.externalRefId.trim(),
      notes: this.notes.trim()
    };
    if (!this.isCompleted) {
      payload.email = this.email.trim();
      payload.phone = this.phone.trim();
      payload.countryCode = this.countryCode.trim();
      payload.fullName = this.fullName.trim();
      payload.requireDocument = Boolean(this.requireDocument);
      payload.completionMode = this.completionMode;
      payload.redirectUrlOverride = this.redirectUrlOverride.trim();
      payload.callbackWebhookUrl = this.callbackWebhookUrl.trim();
      payload.maxUses = Math.max(0, Math.min(1e3, Number(this.maxUses ?? 1)));
      if (this.extendMinutes) {
        payload.extendMinutes = this.extendMinutes;
      }
      if (this.nextState === "CREATED" || this.nextState === "REVOKED") {
        payload.state = this.nextState;
      }
    }
    this._service.updateSession(this.data.session._id, payload).subscribe({
      next: (updated) => {
        this.saving.set(false);
        this._dialogRef.close(updated);
      },
      error: (err) => {
        this.saving.set(false);
        this.errorMessage.set(err?.error?.message || "Unable to update verification link");
      }
    });
  }
  close() {
    this._dialogRef.close();
  }
  static {
    this.\u0275fac = function SmartLinkSessionEditDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SmartLinkSessionEditDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SmartLinkSessionEditDialogComponent, selectors: [["smart-link-session-edit-dialog"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "flex", "items-start", "justify-between", "gap-4"], [1, "min-w-0"], ["mat-dialog-title", "", 1, "!m-0", "!font-semibold", "!text-lg", "!leading-snug", "!tracking-tight", "text-zinc-900", "dark:text-white", "md:!text-xl"], [1, "mt-1", "mb-0", "font-mono", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["mat-icon-button", "", "type", "button", 1, "!text-zinc-500", "hover:!text-zinc-900", "dark:!text-zinc-400", "dark:hover:!text-white", 3, "click"], [1, "!pt-3"], [1, "mb-4", "flex", "items-start", "gap-2.5", "rounded-xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "p-3", "text-xs", "text-indigo-950", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900", "dark:text-indigo-100"], [1, "space-y-4"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "w-full"], ["matInput", "", "placeholder", "ticket-9842", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "ngModelChange", "ngModel"], ["matInput", "", "rows", "2", 3, "ngModelChange", "ngModel", "placeholder"], [1, "rounded-xl", "border", "border-rose-200/90", "bg-rose-50", "px-3", "py-2", "text-xs", "text-rose-700", "dark:border-rose-900/60", "dark:bg-rose-950/40", "dark:text-rose-200"], ["align", "end", 1, "!gap-2", "!pt-3"], ["type", "button", 1, "sl-btn-secondary", "inline-flex", "min-h-[38px]", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-4", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", "whitespace-nowrap", 3, "click", "disabled"], ["type", "button", 1, "sl-btn-primary", "inline-flex", "min-h-[38px]", "items-center", "justify-center", "gap-2", "rounded-xl", "bg-zinc-900", "px-4", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "whitespace-nowrap", 3, "click", "disabled"], ["diameter", "16", 1, "inline-block"], [1, "!h-4", "!w-4", "shrink-0", "!text-indigo-600", "dark:!text-indigo-400"], [1, "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2"], ["appearance", "outline", "subscriptSizing", "dynamic"], ["matInput", "", "type", "email", "placeholder", "john.doe@company.com", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "ngModelChange", "ngModel"], ["matInput", "", "placeholder", "5551234567", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "ngModelChange", "ngModel"], ["matInput", "", "placeholder", "+1", 3, "ngModelChange", "ngModel"], ["matInput", "", "placeholder", "John Doe", 3, "ngModelChange", "ngModel"], [3, "ngModelChange", "ngModel"], ["value", "receipt"], ["value", "redirect"], ["value", "postMessage"], ["matInput", "", "type", "number", "min", "0", "max", "1000", 3, "ngModelChange", "ngModel"], ["matInput", "", "type", "url", "placeholder", "https://api.company.com/webhooks/smartlink", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "ngModelChange", "ngModel"], [1, "flex", "items-start", "justify-between", "gap-4", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/70", "px-4", "py-3", "dark:border-zinc-800", "dark:bg-zinc-950/60"], [1, "m-0", "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "m-0", "mt-0.5", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["color", "primary", 3, "ngModelChange", "ngModel"], [1, "rounded-xl", "border", "border-zinc-200/85", "p-3.5", "dark:border-zinc-800"], [1, "m-0", "text-xs", "font-semibold", "text-zinc-700", "dark:text-zinc-200"], [1, "mt-2.5", "flex", "flex-wrap", "gap-2"], ["type", "button", 1, "rounded-xl", "border", "px-3", "py-1", "text-xs", "font-semibold", "tabular-nums", "transition-colors", 3, "ngClass"], ["matInput", "", "type", "url", "placeholder", "https://app.company.com/callback", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "rounded-xl", "border", "px-3", "py-1", "text-xs", "font-semibold", "tabular-nums", "transition-colors", 3, "click", "ngClass"], ["value", "keep"], ["value", "CREATED"], ["value", "REVOKED"]], template: function SmartLinkSessionEditDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, SmartLinkSessionEditDialogComponent_ng_container_0_Template, 30, 16, "ng-container", 0);
      }
    }, dependencies: [CommonModule, NgClass, FormsModule, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, MinValidator, MaxValidator, NgModel, MatButtonModule, MatIconButton, MatDialogModule, MatDialogTitle, MatDialogActions, MatDialogContent, MatFormFieldModule, MatFormField, MatLabel, MatIconModule, MatIcon, MatInputModule, MatInput, MatProgressSpinnerModule, MatProgressSpinner, MatSelectModule, MatSelect, MatOption, MatSlideToggleModule, MatSlideToggle, TranslocoModule, TranslocoDirective], styles: ["\n\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .overflow-auto[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]), .dark   [_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .overflow-auto[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]) {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   [_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback), .dark   [_nghost-%COMP%]   [_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #fb7185;\n  background-color: rgba(136, 19, 55, 0.25);\n}\n.dark[_nghost-%COMP%]   .mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]), .dark   [_nghost-%COMP%]   .mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]) {\n  border-color: #fb7185;\n}\n[_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #e11d48;\n  background-color: rgba(255, 241, 242, 0.75);\n}\n.mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]) {\n  border-color: #e11d48;\n}\n:is(button[mat-flat-button][_ngcontent-%COMP%], button[mat-stroked-button][_ngcontent-%COMP%], button[mat-button][_ngcontent-%COMP%], a[mat-flat-button][_ngcontent-%COMP%], a[mat-stroked-button][_ngcontent-%COMP%], a[mat-button][_ngcontent-%COMP%], .action-btn[_ngcontent-%COMP%], .gateway-tile[_ngcontent-%COMP%], .btn-live[_ngcontent-%COMP%], .btn-primary[_ngcontent-%COMP%], .btn-secondary[_ngcontent-%COMP%], .card-create-cta[_ngcontent-%COMP%], .sl-btn-primary[_ngcontent-%COMP%], .sl-btn-secondary[_ngcontent-%COMP%], .sl-btn-danger[_ngcontent-%COMP%]) {\n  white-space: nowrap;\n}\n@media (pointer: coarse), (max-width: 767px) {\n  :is(button[mat-flat-button][_ngcontent-%COMP%], button[mat-stroked-button][_ngcontent-%COMP%], button[mat-button][_ngcontent-%COMP%], a[mat-flat-button][_ngcontent-%COMP%], a[mat-stroked-button][_ngcontent-%COMP%], a[mat-button][_ngcontent-%COMP%], .action-btn[_ngcontent-%COMP%], .gateway-tile[_ngcontent-%COMP%], .btn-live[_ngcontent-%COMP%], .btn-primary[_ngcontent-%COMP%], .btn-secondary[_ngcontent-%COMP%], .record-stepper-btn[_ngcontent-%COMP%], .sl-btn-primary[_ngcontent-%COMP%], .sl-btn-secondary[_ngcontent-%COMP%], .sl-btn-danger[_ngcontent-%COMP%]) {\n    min-height: 44px;\n  }\n  button[mat-icon-button][_ngcontent-%COMP%] {\n    min-width: 44px;\n    min-height: 44px;\n  }\n}\n/*# sourceMappingURL=smart-links.shared.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmartLinkSessionEditDialogComponent, [{
    type: Component,
    args: [{ selector: "smart-link-session-edit-dialog", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatButtonModule,
      MatDialogModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatProgressSpinnerModule,
      MatSelectModule,
      MatSlideToggleModule,
      TranslocoModule
    ], template: `<ng-container *transloco="let t">
    <div class="flex items-start justify-between gap-4">
        <div class="min-w-0">
            <h2
                mat-dialog-title
                class="!m-0 !font-semibold !text-lg !leading-snug !tracking-tight text-zinc-900 dark:text-white md:!text-xl"
            >
                {{ t('smartLinks.dialogs.editTitle') }}
            </h2>
            <p class="mt-1 mb-0 font-mono text-xs text-zinc-500 dark:text-zinc-400">{{ data.session.shortCode }}</p>
        </div>
        <button
            mat-icon-button
            type="button"
            class="!text-zinc-500 hover:!text-zinc-900 dark:!text-zinc-400 dark:hover:!text-white"
            (click)="close()"
            [attr.aria-label]="t('close')"
        >
            <mat-icon>close</mat-icon>
        </button>
    </div>

    <mat-dialog-content class="!pt-3">
        @if (isCompleted) {
            <div
                class="mb-4 flex items-start gap-2.5 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white p-3 text-xs text-indigo-950 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 dark:text-indigo-100"
            >
                <mat-icon class="!h-4 !w-4 shrink-0 !text-indigo-600 dark:!text-indigo-400">lock</mat-icon>
                <span>{{ t('smartLinks.dialogs.completedLockedHint') }}</span>
            </div>
        }

        <div class="space-y-4">
            @if (!isCompleted) {
                <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <mat-form-field appearance="outline" subscriptSizing="dynamic">
                        <mat-label>{{ t('smartLinks.detail.prefillEmail') }}</mat-label>
                        <input
                            matInput
                            type="email"
                            [(ngModel)]="email"
                            placeholder="john.doe@company.com"
                            autocorrect="off"
                            autocapitalize="none"
                            spellcheck="false"
                        />
                    </mat-form-field>

                    <mat-form-field appearance="outline" subscriptSizing="dynamic">
                        <mat-label>{{ t('smartLinks.detail.prefillPhone') }}</mat-label>
                        <input
                            matInput
                            [(ngModel)]="phone"
                            placeholder="5551234567"
                            autocorrect="off"
                            autocapitalize="none"
                            spellcheck="false"
                        />
                    </mat-form-field>

                    <mat-form-field appearance="outline" subscriptSizing="dynamic">
                        <mat-label>{{ t('smartLinks.dialogs.countryCodeLabel') }}</mat-label>
                        <input matInput [(ngModel)]="countryCode" placeholder="+1" />
                    </mat-form-field>

                    <mat-form-field appearance="outline" subscriptSizing="dynamic">
                        <mat-label>{{ t('smartLinks.detail.fullNameLabel') }}</mat-label>
                        <input matInput [(ngModel)]="fullName" placeholder="John Doe" />
                    </mat-form-field>

                    <mat-form-field appearance="outline" subscriptSizing="dynamic">
                        <mat-label>{{ t('smartLinks.detail.completionLabel') }}</mat-label>
                        <mat-select [(ngModel)]="completionMode">
                            <mat-option value="receipt">{{ t('smartLinks.completionModes.receipt') }}</mat-option>
                            <mat-option value="redirect">{{ t('smartLinks.completionModes.redirect') }}</mat-option>
                            <mat-option value="postMessage">{{ t('smartLinks.completionModes.postMessage') }}</mat-option>
                        </mat-select>
                    </mat-form-field>

                    <mat-form-field appearance="outline" subscriptSizing="dynamic">
                        <mat-label>{{ t('smartLinks.setup.step2.maxUses') }}</mat-label>
                        <input matInput type="number" min="0" max="1000" [(ngModel)]="maxUses" />
                    </mat-form-field>
                </div>

                @if (completionMode === 'redirect') {
                    <mat-form-field appearance="outline" subscriptSizing="dynamic" class="w-full">
                        <mat-label>{{ t('smartLinks.dialogs.redirectOverrideLabel') }}</mat-label>
                        <input
                            matInput
                            type="url"
                            [(ngModel)]="redirectUrlOverride"
                            placeholder="https://app.company.com/callback"
                            autocorrect="off"
                            autocapitalize="none"
                            spellcheck="false"
                        />
                    </mat-form-field>
                }

                <mat-form-field appearance="outline" subscriptSizing="dynamic" class="w-full">
                    <mat-label>{{ t('smartLinks.dialogs.callbackWebhookLabel') }}</mat-label>
                    <input
                        matInput
                        type="url"
                        [(ngModel)]="callbackWebhookUrl"
                        placeholder="https://api.company.com/webhooks/smartlink"
                        autocorrect="off"
                        autocapitalize="none"
                        spellcheck="false"
                    />
                </mat-form-field>

                <div
                    class="flex items-start justify-between gap-4 rounded-xl border border-zinc-200/85 bg-zinc-50/70 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950/60"
                >
                    <div class="min-w-0">
                        <p class="m-0 text-sm font-semibold text-zinc-900 dark:text-white">
                            {{ t('smartLinks.detail.requireDocumentLabel') }}
                        </p>
                        <p class="m-0 mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                            {{ t('smartLinks.detail.requireDocumentHint') }}
                        </p>
                    </div>
                    <mat-slide-toggle color="primary" [(ngModel)]="requireDocument"></mat-slide-toggle>
                </div>

                <div class="rounded-xl border border-zinc-200/85 p-3.5 dark:border-zinc-800">
                    <p class="m-0 text-xs font-semibold text-zinc-700 dark:text-zinc-200">
                        {{ t('smartLinks.dialogs.extendExpiryLabel') }}
                    </p>
                    <div class="mt-2.5 flex flex-wrap gap-2">
                        @for (preset of [
                            { label: '+1h', mins: 60 },
                            { label: '+24h', mins: 1440 },
                            { label: '+7d', mins: 10080 }
                        ]; track preset.mins) {
                            <button
                                type="button"
                                class="rounded-xl border px-3 py-1 text-xs font-semibold tabular-nums transition-colors"
                                [ngClass]="extendMinutes === preset.mins
                                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                                    : 'border-zinc-200/90 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800'"
                                (click)="setExtendMinutes(preset.mins)"
                            >
                                {{ preset.label }}
                            </button>
                        }
                    </div>
                </div>

                @if (canToggleReactivate || data.session.state !== 'REVOKED') {
                    <mat-form-field appearance="outline" subscriptSizing="dynamic" class="w-full">
                        <mat-label>{{ t('smartLinks.dialogs.statusActionLabel') }}</mat-label>
                        <mat-select [(ngModel)]="nextState">
                            <mat-option value="keep">{{ t('smartLinks.dialogs.keepState', { state: data.session.state }) }}</mat-option>
                            @if (canToggleReactivate) {
                                <mat-option value="CREATED">{{ t('smartLinks.dialogs.reactivateState') }}</mat-option>
                            }
                            @if (data.session.state !== 'REVOKED') {
                                <mat-option value="REVOKED">{{ t('smartLinks.dialogs.revokeState') }}</mat-option>
                            }
                        </mat-select>
                    </mat-form-field>
                }
            }

            <mat-form-field appearance="outline" subscriptSizing="dynamic" class="w-full">
                <mat-label>{{ t('smartLinks.detail.externalRef') }}</mat-label>
                <input
                    matInput
                    [(ngModel)]="externalRefId"
                    placeholder="ticket-9842"
                    autocorrect="off"
                    autocapitalize="none"
                    spellcheck="false"
                />
            </mat-form-field>

            <mat-form-field appearance="outline" subscriptSizing="dynamic" class="w-full">
                <mat-label>{{ t('smartLinks.dialogs.notesLabel') }}</mat-label>
                <textarea matInput rows="2" [(ngModel)]="notes" [placeholder]="t('smartLinks.dialogs.notesPlaceholder')"></textarea>
            </mat-form-field>

            @if (errorMessage()) {
                <div
                    class="rounded-xl border border-rose-200/90 bg-rose-50 px-3 py-2 text-xs text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
                >
                    {{ errorMessage() }}
                </div>
            }
        </div>
    </mat-dialog-content>

    <mat-dialog-actions align="end" class="!gap-2 !pt-3">
        <button
            type="button"
            class="sl-btn-secondary inline-flex min-h-[38px] items-center justify-center rounded-xl border border-zinc-200/90 bg-white px-4 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 whitespace-nowrap"
            [disabled]="saving()"
            (click)="close()"
        >
            {{ t('smartLinks.actions.cancel') }}
        </button>
        <button
            type="button"
            class="sl-btn-primary inline-flex min-h-[38px] items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white whitespace-nowrap"
            [disabled]="saving()"
            (click)="save()"
        >
            @if (saving()) {
                <mat-spinner diameter="16" class="inline-block"></mat-spinner>
            }
            <span>{{ t('smartLinks.actions.saveChanges') }}</span>
        </button>
    </mat-dialog-actions>
</ng-container>
`, styles: ["/* src/app/modules/smart-links/smart-links.shared.scss */\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) :is(pre, .overflow-x-auto, .overflow-auto, mat-dialog-content, select, input, textarea) {\n  color-scheme: dark;\n}\n:host-context(.dark) :is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #fb7185;\n  background-color: rgba(136, 19, 55, 0.25);\n}\n:host-context(.dark) .mat-mdc-form-field:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback)) :is(.mdc-notched-outline__leading, .mdc-notched-outline__notch, .mdc-notched-outline__trailing) {\n  border-color: #fb7185;\n}\n:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #e11d48;\n  background-color: rgba(255, 241, 242, 0.75);\n}\n.mat-mdc-form-field:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback)) :is(.mdc-notched-outline__leading, .mdc-notched-outline__notch, .mdc-notched-outline__trailing) {\n  border-color: #e11d48;\n}\n:is(button[mat-flat-button], button[mat-stroked-button], button[mat-button], a[mat-flat-button], a[mat-stroked-button], a[mat-button], .action-btn, .gateway-tile, .btn-live, .btn-primary, .btn-secondary, .card-create-cta, .sl-btn-primary, .sl-btn-secondary, .sl-btn-danger) {\n  white-space: nowrap;\n}\n@media (pointer: coarse), (max-width: 767px) {\n  :is(button[mat-flat-button], button[mat-stroked-button], button[mat-button], a[mat-flat-button], a[mat-stroked-button], a[mat-button], .action-btn, .gateway-tile, .btn-live, .btn-primary, .btn-secondary, .record-stepper-btn, .sl-btn-primary, .sl-btn-secondary, .sl-btn-danger) {\n    min-height: 44px;\n  }\n  button[mat-icon-button] {\n    min-width: 44px;\n    min-height: 44px;\n  }\n}\n/*# sourceMappingURL=smart-links.shared.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SmartLinkSessionEditDialogComponent, { className: "SmartLinkSessionEditDialogComponent", filePath: "src/app/modules/smart-links/dialogs/smart-link-session-edit-dialog.component.ts", lineNumber: 45 });
})();

// src/app/modules/smart-links/dialogs/smart-link-session-resend-dialog.component.ts
function SmartLinkSessionResendDialogComponent_ng_container_0_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-form-field", 10)(1, "mat-label");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 25);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkSessionResendDialogComponent_ng_container_0_Conditional_33_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.countryCode, $event) || (ctx_r1.countryCode = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartLinks.dialogs.countryCodeLabel"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.countryCode);
  }
}
function SmartLinkSessionResendDialogComponent_ng_container_0_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-form-field", 10)(1, "mat-label");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 26);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkSessionResendDialogComponent_ng_container_0_Conditional_34_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.recipientName, $event) || (ctx_r1.recipientName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartLinks.dispatch.name"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.recipientName);
  }
}
function SmartLinkSessionResendDialogComponent_ng_container_0_Conditional_35_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 27);
  }
  if (rf & 2) {
    const r_r7 = \u0275\u0275nextContext();
    \u0275\u0275property("src", r_r7.qrDataUrl, \u0275\u0275sanitizeUrl);
  }
}
function SmartLinkSessionResendDialogComponent_ng_container_0_Conditional_35_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r7 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3(" ", r_r7.dispatch.channel, " (", r_r7.dispatch.recipient, "): ", r_r7.dispatch.status, " ");
  }
}
function SmartLinkSessionResendDialogComponent_ng_container_0_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275template(1, SmartLinkSessionResendDialogComponent_ng_container_0_Conditional_35_Conditional_1_Template, 1, 1, "img", 27);
    \u0275\u0275elementStart(2, "div", 28)(3, "code", 29);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, SmartLinkSessionResendDialogComponent_ng_container_0_Conditional_35_Conditional_5_Template, 2, 3, "p", 30);
    \u0275\u0275elementStart(6, "div", 31)(7, "button", 32);
    \u0275\u0275listener("click", function SmartLinkSessionResendDialogComponent_ng_container_0_Conditional_35_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.copyReissuedUrl());
    });
    \u0275\u0275elementStart(8, "mat-icon", 33);
    \u0275\u0275text(9, "content_copy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "a", 34);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const r_r7 = ctx;
    const t_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(r_r7.qrDataUrl ? 1 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r7.url);
    \u0275\u0275advance();
    \u0275\u0275conditional(r_r7.dispatch ? 5 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r4("smartLinks.actions.copy"));
    \u0275\u0275advance();
    \u0275\u0275property("href", r_r7.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.list.openLive"), " ");
  }
}
function SmartLinkSessionResendDialogComponent_ng_container_0_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.errorMessage(), " ");
  }
}
function SmartLinkSessionResendDialogComponent_ng_container_0_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 23);
  }
}
function SmartLinkSessionResendDialogComponent_ng_container_0_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 24);
    \u0275\u0275text(1, "send");
    \u0275\u0275elementEnd();
  }
}
function SmartLinkSessionResendDialogComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "div", 2)(3, "h2", 3);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 4);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 5);
    \u0275\u0275listener("click", function SmartLinkSessionResendDialogComponent_ng_container_0_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275elementStart(8, "mat-icon");
    \u0275\u0275text(9, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "mat-dialog-content", 6)(11, "div", 7)(12, "div", 8);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 9)(15, "mat-form-field", 10)(16, "mat-label");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "mat-select", 11);
    \u0275\u0275listener("ngModelChange", function SmartLinkSessionResendDialogComponent_ng_container_0_Template_mat_select_ngModelChange_18_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onChannelChange($event));
    });
    \u0275\u0275elementStart(19, "mat-option", 12);
    \u0275\u0275text(20, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "mat-option", 13);
    \u0275\u0275text(22, "WhatsApp");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "mat-option", 14);
    \u0275\u0275text(24, "SMS");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "mat-form-field", 10)(26, "mat-label");
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "input", 15);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkSessionResendDialogComponent_ng_container_0_Template_input_ngModelChange_28_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.extendMinutes, $event) || (ctx_r1.extendMinutes = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "mat-form-field", 10)(30, "mat-label");
    \u0275\u0275text(31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "input", 16);
    \u0275\u0275twoWayListener("ngModelChange", function SmartLinkSessionResendDialogComponent_ng_container_0_Template_input_ngModelChange_32_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.recipient, $event) || (ctx_r1.recipient = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(33, SmartLinkSessionResendDialogComponent_ng_container_0_Conditional_33_Template, 4, 2, "mat-form-field", 10)(34, SmartLinkSessionResendDialogComponent_ng_container_0_Conditional_34_Template, 4, 2, "mat-form-field", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(35, SmartLinkSessionResendDialogComponent_ng_container_0_Conditional_35_Template, 14, 6, "div", 17)(36, SmartLinkSessionResendDialogComponent_ng_container_0_Conditional_36_Template, 2, 1, "div", 18);
    \u0275\u0275elementStart(37, "div", 19)(38, "button", 20);
    \u0275\u0275listener("click", function SmartLinkSessionResendDialogComponent_ng_container_0_Template_button_click_38_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.reissueAndCopy());
    });
    \u0275\u0275elementStart(39, "mat-icon", 21);
    \u0275\u0275text(40, "qr_code_2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "span");
    \u0275\u0275text(42);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "button", 22);
    \u0275\u0275listener("click", function SmartLinkSessionResendDialogComponent_ng_container_0_Template_button_click_43_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.sendToRecipient());
    });
    \u0275\u0275template(44, SmartLinkSessionResendDialogComponent_ng_container_0_Conditional_44_Template, 1, 0, "mat-spinner", 23)(45, SmartLinkSessionResendDialogComponent_ng_container_0_Conditional_45_Template, 2, 0, "mat-icon", 24);
    \u0275\u0275elementStart(46, "span");
    \u0275\u0275text(47);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_14_0;
    const t_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.dialogs.resendTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.dialogs.resendSubtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r4("close"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r4("smartLinks.dialogs.resendRotateNotice"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartLinks.dispatch.channel"));
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r1.channel);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(t_r4("smartLinks.detail.ttlMinutes"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.extendMinutes);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartLinks.dispatch.recipient"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.recipient);
    \u0275\u0275property("placeholder", ctx_r1.channel === "email" ? "user@company.com" : "3001234567");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.channel !== "email" ? 33 : 34);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_14_0 = ctx_r1.reissued()) ? 35 : -1, tmp_14_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.errorMessage() ? 36 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.loading());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartLinks.dialogs.reissueCopyBtn"));
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.loading() || !ctx_r1.recipient.trim());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loading() ? 44 : 45);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartLinks.dialogs.sendNowBtn"));
  }
}
var SmartLinkSessionResendDialogComponent = class _SmartLinkSessionResendDialogComponent {
  constructor() {
    this.data = inject(MAT_DIALOG_DATA);
    this._dialogRef = inject(MatDialogRef);
    this._service = inject(SmartLinksService);
    this._clipboard = inject(Clipboard);
    this._snack = inject(MatSnackBar);
    this._transloco = inject(TranslocoService);
    this.channel = this.data.session.prefill?.phone && !this.data.session.prefill?.email ? "whatsapp" : "email";
    this.recipient = this.channel === "email" ? this.data.session.prefill?.email || "" : this.data.session.prefill?.phone || "";
    this.recipientName = this.data.session.prefill?.fullName || "";
    this.countryCode = this.data.session.prefill?.countryCode || "+1";
    this.extendMinutes = 60;
    this.loading = signal(false);
    this.errorMessage = signal(null);
    this.reissued = signal(null);
  }
  onChannelChange(next) {
    this.channel = next;
    if (next === "email") {
      this.recipient = this.data.session.prefill?.email || "";
    } else {
      this.recipient = this.data.session.prefill?.phone || "";
    }
  }
  reissueAndCopy() {
    if (this.loading())
      return;
    this.loading.set(true);
    this.errorMessage.set(null);
    this._service.resendSession(this.data.session._id, {
      send: false,
      extendMinutes: Number(this.extendMinutes) || 60,
      rotateToken: true
    }).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.reissued.set(res);
        if (res.url) {
          this._clipboard.copy(res.url);
          this._snack.open(this._transloco.translate("smartLinks.actions.copied"), void 0, {
            duration: 2e3
          });
        }
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMessage.set(err?.error?.message || "Unable to reissue verification link");
      }
    });
  }
  sendToRecipient() {
    const cleanRecipient = this.recipient.trim();
    if (!cleanRecipient || this.loading())
      return;
    this.loading.set(true);
    this.errorMessage.set(null);
    this._service.resendSession(this.data.session._id, {
      send: true,
      channel: this.channel,
      recipient: cleanRecipient,
      countryCode: this.channel === "email" ? void 0 : this.countryCode.trim(),
      recipientName: this.recipientName.trim() || void 0,
      extendMinutes: Number(this.extendMinutes) || 60,
      rotateToken: true
    }).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.reissued.set(res);
        this._snack.open(this._transloco.translate("smartLinks.dialogs.resendSentToast"), void 0, { duration: 2500 });
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMessage.set(err?.error?.message || "Unable to send verification link");
      }
    });
  }
  copyReissuedUrl() {
    const url = this.reissued()?.url;
    if (!url)
      return;
    this._clipboard.copy(url);
    this._snack.open(this._transloco.translate("smartLinks.actions.copied"), void 0, { duration: 1800 });
  }
  close() {
    this._dialogRef.close(this.reissued() || void 0);
  }
  static {
    this.\u0275fac = function SmartLinkSessionResendDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SmartLinkSessionResendDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SmartLinkSessionResendDialogComponent, selectors: [["smart-link-session-resend-dialog"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "flex", "items-start", "justify-between", "gap-4"], [1, "min-w-0"], ["mat-dialog-title", "", 1, "!m-0", "!font-semibold", "!text-lg", "!leading-snug", "!tracking-tight", "text-zinc-900", "dark:text-white", "md:!text-xl"], [1, "mt-1", "mb-0", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["mat-icon-button", "", "type", "button", 1, "!text-zinc-500", "hover:!text-zinc-900", "dark:!text-zinc-400", "dark:hover:!text-white", 3, "click"], [1, "!pt-3"], [1, "space-y-4"], [1, "rounded-xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "px-3.5", "py-2.5", "text-xs", "text-indigo-950", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900", "dark:text-indigo-100"], [1, "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2"], ["appearance", "outline", "subscriptSizing", "dynamic"], [3, "ngModelChange", "ngModel"], ["value", "email"], ["value", "whatsapp"], ["value", "sms"], ["matInput", "", "type", "number", "min", "5", "max", "43200", 3, "ngModelChange", "ngModel"], ["matInput", "", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "ngModelChange", "ngModel", "placeholder"], [1, "flex", "flex-wrap", "items-center", "gap-4", "rounded-xl", "border", "border-emerald-200/90", "bg-emerald-50/70", "p-4", "dark:border-emerald-900/60", "dark:bg-emerald-950/30"], [1, "rounded-xl", "border", "border-rose-200/90", "bg-rose-50", "px-3", "py-2", "text-xs", "text-rose-700", "dark:border-rose-900/60", "dark:bg-rose-950/40", "dark:text-rose-200"], [1, "flex", "flex-col", "gap-2.5", "pt-1", "sm:flex-row"], ["type", "button", 1, "sl-btn-secondary", "flex-1", "inline-flex", "min-h-[42px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-4", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", "whitespace-nowrap", 3, "click", "disabled"], [1, "!h-4", "!w-4", "!text-[16px]"], ["type", "button", 1, "sl-btn-primary", "flex-1", "inline-flex", "min-h-[42px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-4", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "whitespace-nowrap", 3, "click", "disabled"], ["diameter", "16", 1, "inline-block"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"], ["matInput", "", "placeholder", "+1", 3, "ngModelChange", "ngModel"], ["matInput", "", "placeholder", "John Doe", 3, "ngModelChange", "ngModel"], ["alt", "Verification QR", 1, "h-24", "w-24", "shrink-0", "rounded-lg", "border", "border-zinc-200", "bg-white", "p-1", "dark:border-zinc-700", 3, "src"], [1, "min-w-0", "flex-1", "space-y-2"], [1, "block", "break-all", "text-xs", "text-zinc-800", "dark:text-zinc-200"], [1, "m-0", "text-xs", "font-medium", "text-emerald-800", "dark:text-emerald-200"], [1, "flex", "flex-wrap", "gap-2"], ["type", "button", 1, "sl-btn-secondary", "inline-flex", "min-h-[32px]", "items-center", "justify-center", "gap-1", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", "whitespace-nowrap", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], ["target", "_blank", "rel", "noopener noreferrer", 1, "sl-btn-primary", "inline-flex", "min-h-[32px]", "items-center", "justify-center", "rounded-xl", "bg-zinc-900", "px-3", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "whitespace-nowrap", 3, "href"]], template: function SmartLinkSessionResendDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, SmartLinkSessionResendDialogComponent_ng_container_0_Template, 48, 19, "ng-container", 0);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      DefaultValueAccessor,
      NumberValueAccessor,
      NgControlStatus,
      MinValidator,
      MaxValidator,
      NgModel,
      MatButtonModule,
      MatIconButton,
      MatDialogModule,
      MatDialogTitle,
      MatDialogContent,
      MatFormFieldModule,
      MatFormField,
      MatLabel,
      MatIconModule,
      MatIcon,
      MatInputModule,
      MatInput,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSelectModule,
      MatSelect,
      MatOption,
      TranslocoModule,
      TranslocoDirective
    ], styles: ["\n\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .overflow-auto[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]), .dark   [_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .overflow-auto[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]) {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   [_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback), .dark   [_nghost-%COMP%]   [_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #fb7185;\n  background-color: rgba(136, 19, 55, 0.25);\n}\n.dark[_nghost-%COMP%]   .mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]), .dark   [_nghost-%COMP%]   .mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]) {\n  border-color: #fb7185;\n}\n[_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #e11d48;\n  background-color: rgba(255, 241, 242, 0.75);\n}\n.mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]) {\n  border-color: #e11d48;\n}\n:is(button[mat-flat-button][_ngcontent-%COMP%], button[mat-stroked-button][_ngcontent-%COMP%], button[mat-button][_ngcontent-%COMP%], a[mat-flat-button][_ngcontent-%COMP%], a[mat-stroked-button][_ngcontent-%COMP%], a[mat-button][_ngcontent-%COMP%], .action-btn[_ngcontent-%COMP%], .gateway-tile[_ngcontent-%COMP%], .btn-live[_ngcontent-%COMP%], .btn-primary[_ngcontent-%COMP%], .btn-secondary[_ngcontent-%COMP%], .card-create-cta[_ngcontent-%COMP%], .sl-btn-primary[_ngcontent-%COMP%], .sl-btn-secondary[_ngcontent-%COMP%], .sl-btn-danger[_ngcontent-%COMP%]) {\n  white-space: nowrap;\n}\n@media (pointer: coarse), (max-width: 767px) {\n  :is(button[mat-flat-button][_ngcontent-%COMP%], button[mat-stroked-button][_ngcontent-%COMP%], button[mat-button][_ngcontent-%COMP%], a[mat-flat-button][_ngcontent-%COMP%], a[mat-stroked-button][_ngcontent-%COMP%], a[mat-button][_ngcontent-%COMP%], .action-btn[_ngcontent-%COMP%], .gateway-tile[_ngcontent-%COMP%], .btn-live[_ngcontent-%COMP%], .btn-primary[_ngcontent-%COMP%], .btn-secondary[_ngcontent-%COMP%], .record-stepper-btn[_ngcontent-%COMP%], .sl-btn-primary[_ngcontent-%COMP%], .sl-btn-secondary[_ngcontent-%COMP%], .sl-btn-danger[_ngcontent-%COMP%]) {\n    min-height: 44px;\n  }\n  button[mat-icon-button][_ngcontent-%COMP%] {\n    min-width: 44px;\n    min-height: 44px;\n  }\n}\n/*# sourceMappingURL=smart-links.shared.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmartLinkSessionResendDialogComponent, [{
    type: Component,
    args: [{ selector: "smart-link-session-resend-dialog", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatButtonModule,
      MatDialogModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatProgressSpinnerModule,
      MatSelectModule,
      TranslocoModule
    ], template: `<ng-container *transloco="let t">
    <div class="flex items-start justify-between gap-4">
        <div class="min-w-0">
            <h2
                mat-dialog-title
                class="!m-0 !font-semibold !text-lg !leading-snug !tracking-tight text-zinc-900 dark:text-white md:!text-xl"
            >
                {{ t('smartLinks.dialogs.resendTitle') }}
            </h2>
            <p class="mt-1 mb-0 text-xs text-zinc-500 dark:text-zinc-400">
                {{ t('smartLinks.dialogs.resendSubtitle') }}
            </p>
        </div>
        <button
            mat-icon-button
            type="button"
            class="!text-zinc-500 hover:!text-zinc-900 dark:!text-zinc-400 dark:hover:!text-white"
            (click)="close()"
            [attr.aria-label]="t('close')"
        >
            <mat-icon>close</mat-icon>
        </button>
    </div>

    <mat-dialog-content class="!pt-3">
        <div class="space-y-4">
            <div
                class="rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-3.5 py-2.5 text-xs text-indigo-950 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 dark:text-indigo-100"
            >
                {{ t('smartLinks.dialogs.resendRotateNotice') }}
            </div>

            <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <mat-form-field appearance="outline" subscriptSizing="dynamic">
                    <mat-label>{{ t('smartLinks.dispatch.channel') }}</mat-label>
                    <mat-select [ngModel]="channel" (ngModelChange)="onChannelChange($event)">
                        <mat-option value="email">Email</mat-option>
                        <mat-option value="whatsapp">WhatsApp</mat-option>
                        <mat-option value="sms">SMS</mat-option>
                    </mat-select>
                </mat-form-field>

                <mat-form-field appearance="outline" subscriptSizing="dynamic">
                    <mat-label>{{ t('smartLinks.detail.ttlMinutes') }}</mat-label>
                    <input matInput type="number" min="5" max="43200" [(ngModel)]="extendMinutes" />
                </mat-form-field>

                <mat-form-field appearance="outline" subscriptSizing="dynamic">
                    <mat-label>{{ t('smartLinks.dispatch.recipient') }}</mat-label>
                    <input
                        matInput
                        [(ngModel)]="recipient"
                        [placeholder]="channel === 'email' ? 'user@company.com' : '3001234567'"
                        autocorrect="off"
                        autocapitalize="none"
                        spellcheck="false"
                    />
                </mat-form-field>

                @if (channel !== 'email') {
                    <mat-form-field appearance="outline" subscriptSizing="dynamic">
                        <mat-label>{{ t('smartLinks.dialogs.countryCodeLabel') }}</mat-label>
                        <input matInput [(ngModel)]="countryCode" placeholder="+1" />
                    </mat-form-field>
                } @else {
                    <mat-form-field appearance="outline" subscriptSizing="dynamic">
                        <mat-label>{{ t('smartLinks.dispatch.name') }}</mat-label>
                        <input matInput [(ngModel)]="recipientName" placeholder="John Doe" />
                    </mat-form-field>
                }
            </div>

            @if (reissued(); as r) {
                <div
                    class="flex flex-wrap items-center gap-4 rounded-xl border border-emerald-200/90 bg-emerald-50/70 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30"
                >
                    @if (r.qrDataUrl) {
                        <img
                            [src]="r.qrDataUrl"
                            alt="Verification QR"
                            class="h-24 w-24 shrink-0 rounded-lg border border-zinc-200 bg-white p-1 dark:border-zinc-700"
                        />
                    }
                    <div class="min-w-0 flex-1 space-y-2">
                        <code class="block break-all text-xs text-zinc-800 dark:text-zinc-200">{{ r.url }}</code>
                        @if (r.dispatch) {
                            <p class="m-0 text-xs font-medium text-emerald-800 dark:text-emerald-200">
                                {{ r.dispatch.channel }} ({{ r.dispatch.recipient }}): {{ r.dispatch.status }}
                            </p>
                        }
                        <div class="flex flex-wrap gap-2">
                            <button
                                type="button"
                                class="sl-btn-secondary inline-flex min-h-[32px] items-center justify-center gap-1 rounded-xl border border-zinc-200/90 bg-white px-3 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 whitespace-nowrap"
                                (click)="copyReissuedUrl()"
                            >
                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">content_copy</mat-icon>
                                <span>{{ t('smartLinks.actions.copy') }}</span>
                            </button>
                            <a
                                [href]="r.url"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="sl-btn-primary inline-flex min-h-[32px] items-center justify-center rounded-xl bg-zinc-900 px-3 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white whitespace-nowrap"
                            >
                                {{ t('smartLinks.list.openLive') }}
                            </a>
                        </div>
                    </div>
                </div>
            }

            @if (errorMessage()) {
                <div
                    class="rounded-xl border border-rose-200/90 bg-rose-50 px-3 py-2 text-xs text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
                >
                    {{ errorMessage() }}
                </div>
            }

            <div class="flex flex-col gap-2.5 pt-1 sm:flex-row">
                <button
                    type="button"
                    class="sl-btn-secondary flex-1 inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-4 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 whitespace-nowrap"
                    [disabled]="loading()"
                    (click)="reissueAndCopy()"
                >
                    <mat-icon class="!h-4 !w-4 !text-[16px]">qr_code_2</mat-icon>
                    <span>{{ t('smartLinks.dialogs.reissueCopyBtn') }}</span>
                </button>
                <button
                    type="button"
                    class="sl-btn-primary flex-1 inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-4 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white whitespace-nowrap"
                    [disabled]="loading() || !recipient.trim()"
                    (click)="sendToRecipient()"
                >
                    @if (loading()) {
                        <mat-spinner diameter="16" class="inline-block"></mat-spinner>
                    } @else {
                        <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">send</mat-icon>
                    }
                    <span>{{ t('smartLinks.dialogs.sendNowBtn') }}</span>
                </button>
            </div>
        </div>
    </mat-dialog-content>
</ng-container>
`, styles: ["/* src/app/modules/smart-links/smart-links.shared.scss */\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) :is(pre, .overflow-x-auto, .overflow-auto, mat-dialog-content, select, input, textarea) {\n  color-scheme: dark;\n}\n:host-context(.dark) :is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #fb7185;\n  background-color: rgba(136, 19, 55, 0.25);\n}\n:host-context(.dark) .mat-mdc-form-field:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback)) :is(.mdc-notched-outline__leading, .mdc-notched-outline__notch, .mdc-notched-outline__trailing) {\n  border-color: #fb7185;\n}\n:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #e11d48;\n  background-color: rgba(255, 241, 242, 0.75);\n}\n.mat-mdc-form-field:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback)) :is(.mdc-notched-outline__leading, .mdc-notched-outline__notch, .mdc-notched-outline__trailing) {\n  border-color: #e11d48;\n}\n:is(button[mat-flat-button], button[mat-stroked-button], button[mat-button], a[mat-flat-button], a[mat-stroked-button], a[mat-button], .action-btn, .gateway-tile, .btn-live, .btn-primary, .btn-secondary, .card-create-cta, .sl-btn-primary, .sl-btn-secondary, .sl-btn-danger) {\n  white-space: nowrap;\n}\n@media (pointer: coarse), (max-width: 767px) {\n  :is(button[mat-flat-button], button[mat-stroked-button], button[mat-button], a[mat-flat-button], a[mat-stroked-button], a[mat-button], .action-btn, .gateway-tile, .btn-live, .btn-primary, .btn-secondary, .record-stepper-btn, .sl-btn-primary, .sl-btn-secondary, .sl-btn-danger) {\n    min-height: 44px;\n  }\n  button[mat-icon-button] {\n    min-width: 44px;\n    min-height: 44px;\n  }\n}\n/*# sourceMappingURL=smart-links.shared.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SmartLinkSessionResendDialogComponent, { className: "SmartLinkSessionResendDialogComponent", filePath: "src/app/modules/smart-links/dialogs/smart-link-session-resend-dialog.component.ts", lineNumber: 40 });
})();

// src/app/modules/smart-links/smart-link-session.util.ts
function resolveSessionTargetLabel(session, openLinkLabel = "Open link") {
  const id = session.outcome?.identity;
  if (id?.fullName)
    return id.fullName;
  if (session.prefill?.fullName)
    return session.prefill.fullName;
  if (id?.email)
    return id.email;
  if (session.prefill?.email)
    return session.prefill.email;
  if (id?.phone)
    return id.phone;
  if (session.prefill?.phone)
    return session.prefill.phone;
  return openLinkLabel;
}
function resolveSessionTargetSubLabel(session) {
  const id = session.outcome?.identity;
  const primary = resolveSessionTargetLabel(session, "");
  const email = id?.email || session.prefill?.email || "";
  const phone = id?.phone || session.prefill?.phone || "";
  if (email && email !== primary)
    return email;
  if (phone && phone !== primary)
    return phone;
  return session.externalRefId || "";
}
function sessionStatePillClass(state) {
  switch (state) {
    case "COMPLETED":
      return "border border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-300";
    case "OPENED":
    case "ROUTED":
    case "IN_PROGRESS":
      return "border border-blue-200/80 bg-blue-50 text-blue-700 dark:border-blue-800/70 dark:bg-blue-950/50 dark:text-blue-300";
    case "FAILED":
    case "REVOKED":
    case "EXPIRED":
      return "border border-rose-200/80 bg-rose-50 text-rose-700 dark:border-rose-800/70 dark:bg-rose-950/50 dark:text-rose-300";
    case "CREATED":
    default:
      return "border border-zinc-200/80 bg-zinc-100 text-zinc-700 dark:border-zinc-700/80 dark:bg-zinc-800 dark:text-zinc-300";
  }
}
function interactionIcon(type) {
  switch (type) {
    case "CREATED":
      return "add_link";
    case "CHILD_SPAWNED":
      return "call_split";
    case "DISPATCHED":
      return "send";
    case "OPENED":
      return "visibility";
    case "OTP_SENT":
      return "sms";
    case "OTP_VERIFIED":
      return "mark_email_read";
    case "IDENTIFIER_SUBMITTED":
      return "alternate_email";
    case "ROUTED":
      return "alt_route";
    case "IN_PROGRESS":
      return "hourglass_top";
    case "UPDATED":
      return "edit";
    case "REISSUED":
      return "autorenew";
    case "COMPLETED":
      return "verified";
    case "TOKEN_EXCHANGED":
      return "key";
    case "FAILED":
      return "error_outline";
    case "REVOKED":
      return "block";
    case "EXPIRED":
      return "schedule";
    default:
      return "radio_button_checked";
  }
}
function interactionBadgeClass(type) {
  switch (type) {
    case "COMPLETED":
    case "TOKEN_EXCHANGED":
    case "OTP_VERIFIED":
      return "bg-emerald-600 text-white dark:bg-emerald-500 dark:text-white";
    case "CHILD_SPAWNED":
      return "bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white";
    case "OPENED":
    case "OTP_SENT":
    case "ROUTED":
    case "IN_PROGRESS":
    case "IDENTIFIER_SUBMITTED":
      return "bg-blue-600 text-white dark:bg-blue-500 dark:text-white";
    case "FAILED":
    case "REVOKED":
    case "EXPIRED":
      return "bg-rose-600 text-white dark:bg-rose-500 dark:text-white";
    case "DISPATCHED":
    case "UPDATED":
    case "REISSUED":
    case "CREATED":
    default:
      return "bg-zinc-900 text-white dark:bg-zinc-700 dark:text-white";
  }
}
function extractLinkedSelfieDataUrl(detail) {
  if (!detail)
    return "";
  const candidates = [
    detail.linkedRegistration?.face,
    detail.linkedRegistration?.biometricValidation?.face,
    detail.linkedLogin?.face,
    detail.linkedLogin?.biometricValidation?.face
  ];
  for (const img of candidates) {
    if (!img)
      continue;
    if (img.base64) {
      return img.base64.startsWith("data:") ? img.base64 : `data:image/jpeg;base64,${img.base64}`;
    }
    if (img.url && /^https?:\/\//i.test(img.url)) {
      return img.url;
    }
  }
  return "";
}
function isLinkedSelfieSuppressed(detail) {
  if (!detail || extractLinkedSelfieDataUrl(detail))
    return false;
  const candidates = [
    detail.linkedRegistration?.face,
    detail.linkedRegistration?.biometricValidation?.face,
    detail.linkedRegistration?.documentValidation,
    detail.linkedLogin?.face,
    detail.linkedLogin?.biometricValidation?.face
  ];
  return candidates.some((c) => c?.retention?.mode === "none" || Boolean(c?.retention?.purgedAt));
}
function formatSessionDate(date, withSeconds = false) {
  if (!date)
    return "-";
  const parsed = DateTime.fromISO(date);
  if (!parsed.isValid)
    return date;
  return parsed.toFormat(withSeconds ? "MMM dd, yyyy HH:mm:ss" : "MMM dd, yyyy HH:mm");
}
var ACTIVE_AUTO_REFRESH_STATES = /* @__PURE__ */ new Set([
  "CREATED",
  "OPENED",
  "ROUTED",
  "IN_PROGRESS"
]);
var TERMINAL_SESSION_STATES = /* @__PURE__ */ new Set([
  "COMPLETED",
  "FAILED",
  "EXPIRED",
  "REVOKED"
]);
function isActiveAutoRefreshState(state) {
  return Boolean(state && ACTIVE_AUTO_REFRESH_STATES.has(state));
}
function isTerminalSessionState(state) {
  return Boolean(state && TERMINAL_SESSION_STATES.has(state));
}
function escapeCsvCell(value) {
  const raw = value === null || value === void 0 ? "" : String(value);
  const safe = /^[=+\-@]/.test(raw) ? `'${raw}` : raw;
  if (/[",\r\n]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}
function buildSessionsCsv(sessions, openLinkLabel = "Open link") {
  const headers = [
    "shortCode",
    "state",
    "target",
    "email",
    "phone",
    "requireDocument",
    "channel",
    "uses",
    "externalRefId",
    "createdAt",
    "completedAt",
    "notes"
  ];
  const lines = [headers.join(",")];
  for (const s of sessions || []) {
    const ident = s.outcome?.identity;
    const email = ident?.email || s.prefill?.email || "";
    const rawPhone = ident?.phone || s.prefill?.phone || "";
    const rawCountry = ident?.countryCode || s.prefill?.countryCode || "";
    const phone = rawPhone ? rawPhone.startsWith("+") || !rawCountry ? rawPhone : `${rawCountry}${rawPhone}` : "";
    const uses = `${s.useCount || 0}/${s.maxUses === 0 ? "unlimited" : s.maxUses ?? 1}`;
    const rowValues = [
      s.shortCode || "",
      s.state || "",
      resolveSessionTargetLabel(s, openLinkLabel),
      email,
      phone,
      s.requireDocument ? "true" : "false",
      s.createdByChannel || "api",
      uses,
      s.externalRefId || "",
      s.createdAt || "",
      s.completedAt || "",
      s.notes || ""
    ];
    lines.push(rowValues.map((v) => escapeCsvCell(v)).join(","));
  }
  return lines.join("\r\n");
}
function decodeJwtClaimsSafe(token) {
  if (!token || typeof token !== "string")
    return null;
  const parts = token.split(".");
  if (parts.length < 2)
    return null;
  try {
    const b64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const json = decodeURIComponent(atob(b64).split("").map((c) => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`).join(""));
    return JSON.parse(json);
  } catch {
    return null;
  }
}
var HIDDEN_TIMELINE_META_KEYS = /* @__PURE__ */ new Set([
  "targetProjectId",
  "targetRoute",
  "appRegistrationId",
  "appLoginId",
  "businessRegistrationId",
  "parentSessionId",
  "childSessionId",
  "registrationToken",
  "statusToken"
]);
var KNOWN_TIMELINE_META_LABELS = /* @__PURE__ */ new Set([
  "resolvedMode",
  "verificationAction",
  "hasExistingAccount",
  "requireDocument",
  "via",
  "channel",
  "recipient",
  "status",
  "expiresAt",
  "outcomeType",
  "confirmationCode",
  "livenessScore",
  "compareScore",
  "code",
  "changedFields",
  "shortCode",
  "email",
  "phone",
  "identifier",
  "openCount",
  "errorMessage"
]);
var KNOWN_TIMELINE_META_VALUES = /* @__PURE__ */ new Set([
  "personal",
  "business",
  "humanId",
  "access",
  "enroll",
  "face_liveness",
  "reverify",
  "human_id",
  "smart_access",
  "signed_link",
  "public_slug",
  "email",
  "sms",
  "whatsapp",
  "sent",
  "failed",
  "kyc",
  "kyb",
  "true",
  "false"
]);
var MONO_TIMELINE_META_KEYS = /* @__PURE__ */ new Set([
  "confirmationCode",
  "shortCode",
  "code"
]);
function humanizeCamelKey(key) {
  return key.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").replace(/^./, (c) => c.toUpperCase());
}
function formatTimelineMetaEntries(ev) {
  const meta = ev?.meta;
  if (!meta || typeof meta !== "object")
    return [];
  const items = [];
  for (const [key, raw] of Object.entries(meta)) {
    if (raw === void 0 || raw === null || raw === "")
      continue;
    if (HIDDEN_TIMELINE_META_KEYS.has(key))
      continue;
    if (ev.type === "IDENTIFIER_SUBMITTED" && key === "identifier")
      continue;
    if (ev.type === "OPENED" && key === "openCount")
      continue;
    const labelKey = KNOWN_TIMELINE_META_LABELS.has(key) ? `smartLinks.timeline.metaLabels.${key}` : void 0;
    const fallbackLabel = humanizeCamelKey(key);
    if (key === "expiresAt" && typeof raw === "string") {
      items.push({
        key,
        labelKey,
        fallbackLabel,
        rawValue: formatSessionDate(raw)
      });
      continue;
    }
    if ((key === "livenessScore" || key === "compareScore") && typeof raw === "number" && Number.isFinite(raw)) {
      const pct = raw <= 1 ? Math.round(raw * 100) : Math.round(raw);
      items.push({
        key,
        labelKey,
        fallbackLabel,
        rawValue: `${pct}%`
      });
      continue;
    }
    if (key === "changedFields" && Array.isArray(raw)) {
      items.push({
        key,
        labelKey,
        fallbackLabel,
        rawValue: raw.map((item) => humanizeCamelKey(String(item))).join(", ")
      });
      continue;
    }
    const strVal = typeof raw === "object" ? JSON.stringify(raw) : String(raw);
    const valueKey = KNOWN_TIMELINE_META_VALUES.has(strVal) ? `smartLinks.timeline.metaValues.${strVal}` : void 0;
    items.push({
      key,
      labelKey,
      fallbackLabel,
      valueKey,
      rawValue: strVal,
      isMono: MONO_TIMELINE_META_KEYS.has(key)
    });
  }
  return items.slice(0, 8);
}
function resolveTimelineSummaryDescriptor(ev) {
  const meta = ev?.meta || {};
  const fallback = ev?.summary || "";
  switch (ev.type) {
    case "CREATED": {
      const code = typeof meta["shortCode"] === "string" ? meta["shortCode"] : "";
      if (ev.actor === "public_slug") {
        return { key: "smartLinks.timeline.summaries.CREATED_public_slug", fallback };
      }
      return code ? { key: "smartLinks.timeline.summaries.CREATED_code", params: { code }, fallback } : { key: "smartLinks.timeline.summaries.CREATED", fallback };
    }
    case "CHILD_SPAWNED":
      return { key: "smartLinks.timeline.summaries.CHILD_SPAWNED", fallback };
    case "REISSUED":
      return { key: "smartLinks.timeline.summaries.REISSUED", fallback };
    case "OPENED": {
      const count = Number(meta["openCount"]);
      return Number.isFinite(count) && count > 0 ? { key: "smartLinks.timeline.summaries.OPENED_count", params: { count }, fallback } : { key: "smartLinks.timeline.summaries.OPENED", fallback };
    }
    case "OTP_SENT": {
      const channel = typeof meta["channel"] === "string" ? meta["channel"] : "";
      return channel ? { key: "smartLinks.timeline.summaries.OTP_SENT_channel", params: { channel }, fallback } : { key: "smartLinks.timeline.summaries.OTP_SENT", fallback };
    }
    case "OTP_VERIFIED":
      return { key: "smartLinks.timeline.summaries.OTP_VERIFIED", fallback };
    case "IDENTIFIER_SUBMITTED": {
      const identifier = typeof meta["identifier"] === "string" && meta["identifier"] ? meta["identifier"] : fallback.match(/\(([^)]+)\)/)?.[1] || "";
      return identifier ? {
        key: "smartLinks.timeline.summaries.IDENTIFIER_SUBMITTED_value",
        params: { identifier },
        fallback
      } : { key: "smartLinks.timeline.summaries.IDENTIFIER_SUBMITTED", fallback };
    }
    case "ROUTED": {
      const action = String(meta["verificationAction"] || "").trim();
      const mode = String(meta["resolvedMode"] || "").trim();
      if (action === "enroll")
        return { key: "smartLinks.timeline.summaries.ROUTED_enroll", fallback };
      if (action === "face_liveness")
        return { key: "smartLinks.timeline.summaries.ROUTED_face_liveness", fallback };
      if (action === "reverify")
        return { key: "smartLinks.timeline.summaries.ROUTED_reverify", fallback };
      if (action === "human_id" || mode === "humanId") {
        return { key: "smartLinks.timeline.summaries.ROUTED_human_id", fallback };
      }
      if (action === "business" || mode === "business") {
        return { key: "smartLinks.timeline.summaries.ROUTED_business", fallback };
      }
      if (action === "access" || mode === "access") {
        return { key: "smartLinks.timeline.summaries.ROUTED_access", fallback };
      }
      return { key: "smartLinks.timeline.summaries.ROUTED", fallback };
    }
    case "IN_PROGRESS":
      return { key: "smartLinks.timeline.summaries.IN_PROGRESS", fallback };
    case "DISPATCHED": {
      const recipient = typeof meta["recipient"] === "string" ? meta["recipient"] : "";
      const channel = typeof meta["channel"] === "string" ? meta["channel"] : "";
      return recipient && channel ? {
        key: "smartLinks.timeline.summaries.DISPATCHED_details",
        params: { channel, recipient },
        fallback
      } : { key: "smartLinks.timeline.summaries.DISPATCHED", fallback };
    }
    case "UPDATED":
      return { key: "smartLinks.timeline.summaries.UPDATED", fallback };
    case "COMPLETED": {
      const code = typeof meta["confirmationCode"] === "string" ? meta["confirmationCode"] : "";
      return code ? { key: "smartLinks.timeline.summaries.COMPLETED_code", params: { code }, fallback } : { key: "smartLinks.timeline.summaries.COMPLETED", fallback };
    }
    case "TOKEN_EXCHANGED":
      return { key: "smartLinks.timeline.summaries.TOKEN_EXCHANGED", fallback };
    case "FAILED": {
      const code = typeof meta["code"] === "string" ? meta["code"] : "";
      return code ? { key: "smartLinks.timeline.summaries.FAILED_code", params: { code }, fallback } : { key: "smartLinks.timeline.summaries.FAILED", fallback };
    }
    case "REVOKED":
      return { key: "smartLinks.timeline.summaries.REVOKED", fallback };
    case "EXPIRED":
      return { key: "smartLinks.timeline.summaries.EXPIRED", fallback };
    default:
      return { key: "", fallback };
  }
}

export {
  SmartLinkSessionDeleteDialogComponent,
  SmartLinkSessionEditDialogComponent,
  SmartLinkSessionResendDialogComponent,
  resolveSessionTargetLabel,
  resolveSessionTargetSubLabel,
  sessionStatePillClass,
  interactionIcon,
  interactionBadgeClass,
  extractLinkedSelfieDataUrl,
  isLinkedSelfieSuppressed,
  formatSessionDate,
  isActiveAutoRefreshState,
  isTerminalSessionState,
  buildSessionsCsv,
  decodeJwtClaimsSafe,
  formatTimelineMetaEntries,
  resolveTimelineSummaryDescriptor
};
//# sourceMappingURL=chunk-GLEYY2YQ.js.map
