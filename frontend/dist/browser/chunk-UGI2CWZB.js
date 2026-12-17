import {
  SmartLinksService
} from "./chunk-OBBI2TV7.js";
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
  ChangeDetectionStrategy,
  CommonModule,
  Component,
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
  ɵɵpureFunction1,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-H6CGBOPK.js";

// src/app/modules/smart-links/dialogs/smart-link-project-delete-dialog.component.ts
var _c0 = (a0) => ({ name: a0 });
function SmartLinkProjectDeleteDialogComponent_ng_container_0_Conditional_13_Template(rf, ctx) {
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
function SmartLinkProjectDeleteDialogComponent_ng_container_0_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 12);
  }
}
function SmartLinkProjectDeleteDialogComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "h2", 2);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 3);
    \u0275\u0275listener("click", function SmartLinkProjectDeleteDialogComponent_ng_container_0_Template_button_click_4_listener() {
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
    \u0275\u0275template(13, SmartLinkProjectDeleteDialogComponent_ng_container_0_Conditional_13_Template, 2, 1, "div", 8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "mat-dialog-actions", 9)(15, "button", 10);
    \u0275\u0275listener("click", function SmartLinkProjectDeleteDialogComponent_ng_container_0_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 11);
    \u0275\u0275listener("click", function SmartLinkProjectDeleteDialogComponent_ng_container_0_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmDelete());
    });
    \u0275\u0275template(18, SmartLinkProjectDeleteDialogComponent_ng_container_0_Conditional_18_Template, 1, 0, "mat-spinner", 12);
    \u0275\u0275elementStart(19, "span");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.dialogs.deleteHubTitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r3("close"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.dialogs.deleteHubBody", \u0275\u0275pureFunction1(10, _c0, ctx_r1.data.project.name || ctx_r1.data.project._id || "")), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.dialogs.deletePreserveNote"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.errorMessage() ? 13 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.deleting());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartLinks.actions.cancel"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.deleting());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.deleting() ? 18 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartLinks.actions.deleteHub"));
  }
}
var SmartLinkProjectDeleteDialogComponent = class _SmartLinkProjectDeleteDialogComponent {
  constructor() {
    this.data = inject(MAT_DIALOG_DATA);
    this._dialogRef = inject(MatDialogRef);
    this._service = inject(SmartLinksService);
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
    this._service.deleteSmartLinkProject(id).subscribe({
      next: () => {
        this.deleting.set(false);
        this._dialogRef.close({ deleted: true });
      },
      error: (err) => {
        this.deleting.set(false);
        this.errorMessage.set(err?.error?.message || this._transloco.translate("smartLinks.dialogs.deleteHubError"));
      }
    });
  }
  close() {
    this._dialogRef.close();
  }
  static {
    this.\u0275fac = function SmartLinkProjectDeleteDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SmartLinkProjectDeleteDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SmartLinkProjectDeleteDialogComponent, selectors: [["smart-link-project-delete-dialog"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "flex", "items-start", "justify-between", "gap-4"], ["mat-dialog-title", "", 1, "!m-0", "!font-semibold", "!text-lg", "!leading-snug", "!tracking-tight", "text-zinc-900", "dark:text-white", "md:!text-xl"], ["mat-icon-button", "", "type", "button", 1, "!text-zinc-500", "hover:!text-zinc-900", "dark:!text-zinc-400", "dark:hover:!text-white", 3, "click"], [1, "!pt-3"], [1, "space-y-3"], [1, "m-0", "text-sm", "leading-relaxed", "text-zinc-600", "dark:text-zinc-300"], [1, "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50", "px-3", "py-2.5", "text-xs", "text-zinc-600", "dark:border-zinc-800", "dark:bg-zinc-950/70", "dark:text-zinc-300"], [1, "rounded-xl", "border", "border-rose-200/90", "bg-rose-50", "px-3", "py-2", "text-xs", "text-rose-700", "dark:border-rose-900/60", "dark:bg-rose-950/40", "dark:text-rose-200"], ["align", "end", 1, "!gap-2", "!pt-3"], ["type", "button", 1, "sl-btn-secondary", "inline-flex", "min-h-[38px]", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-4", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", "whitespace-nowrap", 3, "click", "disabled"], ["type", "button", 1, "sl-btn-danger", "inline-flex", "min-h-[38px]", "items-center", "justify-center", "gap-2", "rounded-xl", "bg-rose-600", "px-4", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-rose-700", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:bg-rose-500", "dark:hover:bg-rose-600", "whitespace-nowrap", 3, "click", "disabled"], ["diameter", "16", 1, "inline-block"]], template: function SmartLinkProjectDeleteDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, SmartLinkProjectDeleteDialogComponent_ng_container_0_Template, 21, 12, "ng-container", 0);
      }
    }, dependencies: [CommonModule, MatButtonModule, MatIconButton, MatDialogModule, MatDialogTitle, MatDialogActions, MatDialogContent, MatIconModule, MatIcon, MatProgressSpinnerModule, MatProgressSpinner, TranslocoModule, TranslocoDirective], styles: ["\n\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .overflow-auto[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]), .dark   [_nghost-%COMP%]   :is(pre[_ngcontent-%COMP%], .overflow-x-auto[_ngcontent-%COMP%], .overflow-auto[_ngcontent-%COMP%], mat-dialog-content[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]) {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   [_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback), .dark   [_nghost-%COMP%]   [_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #fb7185;\n  background-color: rgba(136, 19, 55, 0.25);\n}\n.dark[_nghost-%COMP%]   .mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]), .dark   [_nghost-%COMP%]   .mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]) {\n  border-color: #fb7185;\n}\n[_ngcontent-%COMP%]:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #e11d48;\n  background-color: rgba(255, 241, 242, 0.75);\n}\n.mat-mdc-form-field[_ngcontent-%COMP%]:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback))   :is(.mdc-notched-outline__leading[_ngcontent-%COMP%], .mdc-notched-outline__notch[_ngcontent-%COMP%], .mdc-notched-outline__trailing[_ngcontent-%COMP%]) {\n  border-color: #e11d48;\n}\n:is(button[mat-flat-button][_ngcontent-%COMP%], button[mat-stroked-button][_ngcontent-%COMP%], button[mat-button][_ngcontent-%COMP%], a[mat-flat-button][_ngcontent-%COMP%], a[mat-stroked-button][_ngcontent-%COMP%], a[mat-button][_ngcontent-%COMP%], .action-btn[_ngcontent-%COMP%], .gateway-tile[_ngcontent-%COMP%], .btn-live[_ngcontent-%COMP%], .btn-primary[_ngcontent-%COMP%], .btn-secondary[_ngcontent-%COMP%], .card-create-cta[_ngcontent-%COMP%], .sl-btn-primary[_ngcontent-%COMP%], .sl-btn-secondary[_ngcontent-%COMP%], .sl-btn-danger[_ngcontent-%COMP%]) {\n  white-space: nowrap;\n}\n@media (pointer: coarse), (max-width: 767px) {\n  :is(button[mat-flat-button][_ngcontent-%COMP%], button[mat-stroked-button][_ngcontent-%COMP%], button[mat-button][_ngcontent-%COMP%], a[mat-flat-button][_ngcontent-%COMP%], a[mat-stroked-button][_ngcontent-%COMP%], a[mat-button][_ngcontent-%COMP%], .action-btn[_ngcontent-%COMP%], .gateway-tile[_ngcontent-%COMP%], .btn-live[_ngcontent-%COMP%], .btn-primary[_ngcontent-%COMP%], .btn-secondary[_ngcontent-%COMP%], .record-stepper-btn[_ngcontent-%COMP%], .sl-btn-primary[_ngcontent-%COMP%], .sl-btn-secondary[_ngcontent-%COMP%], .sl-btn-danger[_ngcontent-%COMP%]) {\n    min-height: 44px;\n  }\n  button[mat-icon-button][_ngcontent-%COMP%] {\n    min-width: 44px;\n    min-height: 44px;\n  }\n}\n/*# sourceMappingURL=smart-links.shared.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmartLinkProjectDeleteDialogComponent, [{
    type: Component,
    args: [{ selector: "smart-link-project-delete-dialog", standalone: true, imports: [CommonModule, MatButtonModule, MatDialogModule, MatIconModule, MatProgressSpinnerModule, TranslocoModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <div class="flex items-start justify-between gap-4">
        <h2
            mat-dialog-title
            class="!m-0 !font-semibold !text-lg !leading-snug !tracking-tight text-zinc-900 dark:text-white md:!text-xl"
        >
            {{ t('smartLinks.dialogs.deleteHubTitle') }}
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
                {{ t('smartLinks.dialogs.deleteHubBody', { name: data.project.name || data.project._id || '' }) }}
            </p>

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
            <span>{{ t('smartLinks.actions.deleteHub') }}</span>
        </button>
    </mat-dialog-actions>
</ng-container>
`, styles: ["/* src/app/modules/smart-links/smart-links.shared.scss */\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) :is(pre, .overflow-x-auto, .overflow-auto, mat-dialog-content, select, input, textarea) {\n  color-scheme: dark;\n}\n:host-context(.dark) :is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #fb7185;\n  background-color: rgba(136, 19, 55, 0.25);\n}\n:host-context(.dark) .mat-mdc-form-field:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback)) :is(.mdc-notched-outline__leading, .mdc-notched-outline__notch, .mdc-notched-outline__trailing) {\n  border-color: #fb7185;\n}\n:is(input, select, textarea):not(.mat-mdc-input-element):is(:user-invalid, .user-invalid-fallback) {\n  border-color: #e11d48;\n  background-color: rgba(255, 241, 242, 0.75);\n}\n.mat-mdc-form-field:has(:is(input, textarea):is(:user-invalid, .user-invalid-fallback)) :is(.mdc-notched-outline__leading, .mdc-notched-outline__notch, .mdc-notched-outline__trailing) {\n  border-color: #e11d48;\n}\n:is(button[mat-flat-button], button[mat-stroked-button], button[mat-button], a[mat-flat-button], a[mat-stroked-button], a[mat-button], .action-btn, .gateway-tile, .btn-live, .btn-primary, .btn-secondary, .card-create-cta, .sl-btn-primary, .sl-btn-secondary, .sl-btn-danger) {\n  white-space: nowrap;\n}\n@media (pointer: coarse), (max-width: 767px) {\n  :is(button[mat-flat-button], button[mat-stroked-button], button[mat-button], a[mat-flat-button], a[mat-stroked-button], a[mat-button], .action-btn, .gateway-tile, .btn-live, .btn-primary, .btn-secondary, .record-stepper-btn, .sl-btn-primary, .sl-btn-secondary, .sl-btn-danger) {\n    min-height: 44px;\n  }\n  button[mat-icon-button] {\n    min-width: 44px;\n    min-height: 44px;\n  }\n}\n/*# sourceMappingURL=smart-links.shared.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SmartLinkProjectDeleteDialogComponent, { className: "SmartLinkProjectDeleteDialogComponent", filePath: "src/app/modules/smart-links/dialogs/smart-link-project-delete-dialog.component.ts", lineNumber: 24 });
})();

export {
  SmartLinkProjectDeleteDialogComponent
};
//# sourceMappingURL=chunk-UGI2CWZB.js.map
