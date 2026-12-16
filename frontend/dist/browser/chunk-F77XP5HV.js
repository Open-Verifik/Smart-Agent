import {
  MatIcon,
  MatIconModule
} from "./chunk-KPJIDDLL.js";
import {
  MAT_DIALOG_DATA,
  MatDialogClose,
  MatDialogModule
} from "./chunk-Q6MQA5OI.js";
import {
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-MRSOK62J.js";
import {
  TranslocoDirective,
  TranslocoModule
} from "./chunk-MTVFKSFA.js";
import {
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-ZLFIHVQ6.js";

// src/app/modules/smart-enroll/projects/setup/steps/documents/document-type-preview-dialog/document-type-preview-dialog.component.ts
var _c0 = (a0) => ({ count: a0 });
var _forTrack0 = ($index, $item) => $item.mapKey;
function DocumentTypePreviewDialogComponent_ng_container_0_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.data.country, " ");
  }
}
function DocumentTypePreviewDialogComponent_ng_container_0_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.data.description, " ");
  }
}
function DocumentTypePreviewDialogComponent_ng_container_0_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 12);
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r0.data.frontImage, \u0275\u0275sanitizeUrl)("alt", t_r2("smartEnrollProjects.setup.documents.types.frontImage"));
  }
}
function DocumentTypePreviewDialogComponent_ng_container_0_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.types.noImage"), " ");
  }
}
function DocumentTypePreviewDialogComponent_ng_container_0_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "figure", 10)(1, "figcaption", 11);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "img", 12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.types.backImage"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r0.data.backImage, \u0275\u0275sanitizeUrl)("alt", t_r2("smartEnrollProjects.setup.documents.types.backImage"));
  }
}
function DocumentTypePreviewDialogComponent_ng_container_0_Conditional_19_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 3)(2, "p", 22);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 23);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 24);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const field_r3 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", field_r3.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", field_r3.mapKey, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", field_r3.type || "text", " ");
  }
}
function DocumentTypePreviewDialogComponent_ng_container_0_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 17)(2, "span", 18);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 19);
    \u0275\u0275text(5, " GPTPromptTemplate + DocumentType ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 20);
    \u0275\u0275repeaterCreate(7, DocumentTypePreviewDialogComponent_ng_container_0_Conditional_19_For_8_Template, 8, 3, "div", 21, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r2("smartBusiness.setup.docs.ocrSchemaTitle", \u0275\u0275pureFunction1(1, _c0, ctx_r0.data.fields == null ? null : ctx_r0.data.fields.length)), " ");
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r0.data.fields);
  }
}
function DocumentTypePreviewDialogComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "h2", 4);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, DocumentTypePreviewDialogComponent_ng_container_0_Conditional_6_Template, 2, 1, "p", 5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 6)(8, "mat-icon");
    \u0275\u0275text(9, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 7);
    \u0275\u0275template(11, DocumentTypePreviewDialogComponent_ng_container_0_Conditional_11_Template, 2, 1, "p", 8);
    \u0275\u0275elementStart(12, "div", 9)(13, "figure", 10)(14, "figcaption", 11);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, DocumentTypePreviewDialogComponent_ng_container_0_Conditional_16_Template, 1, 2, "img", 12)(17, DocumentTypePreviewDialogComponent_ng_container_0_Conditional_17_Template, 2, 1, "div", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275template(18, DocumentTypePreviewDialogComponent_ng_container_0_Conditional_18_Template, 4, 3, "figure", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, DocumentTypePreviewDialogComponent_ng_container_0_Conditional_19_Template, 9, 3, "div", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 15)(21, "button", 16);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r0.headerTitle || t_r2("smartEnrollProjects.setup.documents.types.previewTitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r0.data == null ? null : ctx_r0.data.country) ? 6 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional((ctx_r0.data == null ? null : ctx_r0.data.description) ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("md:grid-cols-2", !!(ctx_r0.data == null ? null : ctx_r0.data.backImage));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.types.frontImage"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r0.data == null ? null : ctx_r0.data.frontImage) ? 16 : 17);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((ctx_r0.data == null ? null : ctx_r0.data.backImage) ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r0.data == null ? null : ctx_r0.data.fields == null ? null : ctx_r0.data.fields.length) ? 19 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.localApi.close"), " ");
  }
}
var DocumentTypePreviewDialogComponent = class _DocumentTypePreviewDialogComponent {
  constructor() {
    this.data = inject(MAT_DIALOG_DATA);
  }
  get headerTitle() {
    const code = this.data?.code ? this.data.code.toUpperCase() : "";
    return code ? `${code} \u2013 ${this.data?.name || ""}` : this.data?.name || "";
  }
  static {
    this.\u0275fac = function DocumentTypePreviewDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DocumentTypePreviewDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DocumentTypePreviewDialogComponent, selectors: [["document-type-preview-dialog"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "flex", "max-h-[90vh]", "flex-col", "overflow-hidden", "rounded-lg", "bg-white", "dark:bg-gray-900"], [1, "flex", "items-center", "justify-between", "gap-4", "border-b", "border-stone-200", "bg-stone-50", "p-5", "dark:border-gray-700", "dark:bg-gray-900/60"], [1, "min-w-0"], [1, "m-0", "truncate", "text-base", "font-semibold", "text-stone-900", "dark:text-white"], [1, "m-0", "mt-0.5", "text-xs", "text-stone-500", "dark:text-stone-400"], ["mat-icon-button", "", "mat-dialog-close", ""], [1, "flex-1", "overflow-y-auto", "p-5"], [1, "m-0", "mb-4", "rounded-xl", "border", "border-stone-200/80", "bg-stone-50/80", "px-3.5", "py-2.5", "text-xs", "leading-relaxed", "text-stone-600", "dark:border-gray-700", "dark:bg-gray-800/50", "dark:text-stone-300"], [1, "grid", "grid-cols-1", "gap-4"], [1, "m-0", "flex", "flex-col", "gap-2"], [1, "text-xs", "font-semibold", "uppercase", "tracking-wide", "text-stone-500", "dark:text-stone-400"], ["loading", "lazy", 1, "max-h-72", "w-full", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "object-contain", "dark:border-gray-700", "dark:bg-gray-800", 3, "src", "alt"], [1, "flex", "h-40", "items-center", "justify-center", "rounded-xl", "border", "border-dashed", "border-stone-300", "text-xs", "text-stone-500", "dark:border-gray-700", "dark:text-stone-400"], [1, "mt-5"], [1, "flex", "justify-end", "gap-2", "border-t", "border-stone-200", "p-4", "dark:border-gray-700"], ["mat-flat-button", "", "color", "primary", "mat-dialog-close", "", 1, "rounded-xl"], [1, "mb-2.5", "flex", "items-center", "justify-between"], [1, "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-stone-500", "dark:text-stone-400"], [1, "rounded-full", "bg-emerald-50", "px-2.5", "py-0.5", "text-[10px]", "font-semibold", "text-emerald-700", "dark:bg-emerald-950/50", "dark:text-emerald-300"], [1, "grid", "grid-cols-1", "gap-2", "sm:grid-cols-2"], [1, "flex", "items-center", "justify-between", "gap-2", "rounded-lg", "border", "border-stone-200/80", "bg-stone-50/70", "px-3", "py-2", "dark:border-gray-700", "dark:bg-gray-800/40"], [1, "m-0", "truncate", "text-xs", "font-medium", "text-stone-800", "dark:text-stone-100"], [1, "m-0", "font-mono", "text-[10px]", "text-emerald-700", "dark:text-emerald-400"], [1, "shrink-0", "rounded", "bg-white", "px-1.5", "py-0.5", "font-mono", "text-[10px]", "uppercase", "text-stone-500", "border", "border-stone-200", "dark:border-gray-600", "dark:bg-gray-900", "dark:text-stone-400"]], template: function DocumentTypePreviewDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, DocumentTypePreviewDialogComponent_ng_container_0_Template, 23, 10, "ng-container", 0);
      }
    }, dependencies: [CommonModule, MatButtonModule, MatButton, MatIconButton, MatDialogModule, MatDialogClose, MatIconModule, MatIcon, TranslocoModule, TranslocoDirective], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DocumentTypePreviewDialogComponent, [{
    type: Component,
    args: [{ selector: "document-type-preview-dialog", standalone: true, imports: [CommonModule, MatButtonModule, MatDialogModule, MatIconModule, TranslocoModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <div class="flex max-h-[90vh] flex-col overflow-hidden rounded-lg bg-white dark:bg-gray-900">
        <div
            class="flex items-center justify-between gap-4 border-b border-stone-200 bg-stone-50 p-5 dark:border-gray-700 dark:bg-gray-900/60"
        >
            <div class="min-w-0">
                <h2 class="m-0 truncate text-base font-semibold text-stone-900 dark:text-white">
                    {{ headerTitle || t('smartEnrollProjects.setup.documents.types.previewTitle') }}
                </h2>
                @if (data?.country) {
                    <p class="m-0 mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                        {{ data.country }}
                    </p>
                }
            </div>
            <button mat-icon-button mat-dialog-close>
                <mat-icon>close</mat-icon>
            </button>
        </div>

        <div class="flex-1 overflow-y-auto p-5">
            @if (data?.description) {
                <p
                    class="m-0 mb-4 rounded-xl border border-stone-200/80 bg-stone-50/80 px-3.5 py-2.5 text-xs leading-relaxed text-stone-600 dark:border-gray-700 dark:bg-gray-800/50 dark:text-stone-300"
                >
                    {{ data.description }}
                </p>
            }

            <div class="grid grid-cols-1 gap-4" [class.md:grid-cols-2]="!!data?.backImage">
                <figure class="m-0 flex flex-col gap-2">
                    <figcaption
                        class="text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400"
                    >
                        {{ t('smartEnrollProjects.setup.documents.types.frontImage') }}
                    </figcaption>
                    @if (data?.frontImage) {
                        <img
                            [src]="data.frontImage"
                            [alt]="t('smartEnrollProjects.setup.documents.types.frontImage')"
                            loading="lazy"
                            class="max-h-72 w-full rounded-xl border border-stone-200 bg-stone-50 object-contain dark:border-gray-700 dark:bg-gray-800"
                        />
                    } @else {
                        <div
                            class="flex h-40 items-center justify-center rounded-xl border border-dashed border-stone-300 text-xs text-stone-500 dark:border-gray-700 dark:text-stone-400"
                        >
                            {{ t('smartEnrollProjects.setup.documents.types.noImage') }}
                        </div>
                    }
                </figure>

                @if (data?.backImage) {
                    <figure class="m-0 flex flex-col gap-2">
                        <figcaption
                            class="text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400"
                        >
                            {{ t('smartEnrollProjects.setup.documents.types.backImage') }}
                        </figcaption>
                        <img
                            [src]="data.backImage"
                            [alt]="t('smartEnrollProjects.setup.documents.types.backImage')"
                            loading="lazy"
                            class="max-h-72 w-full rounded-xl border border-stone-200 bg-stone-50 object-contain dark:border-gray-700 dark:bg-gray-800"
                        />
                    </figure>
                }
            </div>

            @if (data?.fields?.length) {
                <div class="mt-5">
                    <div class="mb-2.5 flex items-center justify-between">
                        <span
                            class="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400"
                        >
                            {{
                                t('smartBusiness.setup.docs.ocrSchemaTitle', {
                                    count: data.fields?.length,
                                })
                            }}
                        </span>
                        <span
                            class="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                        >
                            GPTPromptTemplate + DocumentType
                        </span>
                    </div>
                    <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        @for (field of data.fields; track field.mapKey) {
                            <div
                                class="flex items-center justify-between gap-2 rounded-lg border border-stone-200/80 bg-stone-50/70 px-3 py-2 dark:border-gray-700 dark:bg-gray-800/40"
                            >
                                <div class="min-w-0">
                                    <p
                                        class="m-0 truncate text-xs font-medium text-stone-800 dark:text-stone-100"
                                    >
                                        {{ field.name }}
                                    </p>
                                    <p
                                        class="m-0 font-mono text-[10px] text-emerald-700 dark:text-emerald-400"
                                    >
                                        {{ field.mapKey }}
                                    </p>
                                </div>
                                <span
                                    class="shrink-0 rounded bg-white px-1.5 py-0.5 font-mono text-[10px] uppercase text-stone-500 border border-stone-200 dark:border-gray-600 dark:bg-gray-900 dark:text-stone-400"
                                >
                                    {{ field.type || 'text' }}
                                </span>
                            </div>
                        }
                    </div>
                </div>
            }
        </div>

        <div class="flex justify-end gap-2 border-t border-stone-200 p-4 dark:border-gray-700">
            <button mat-flat-button color="primary" mat-dialog-close class="rounded-xl">
                {{ t('smartEnrollProjects.setup.documents.localApi.close') }}
            </button>
        </div>
    </div>
</ng-container>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DocumentTypePreviewDialogComponent, { className: "DocumentTypePreviewDialogComponent", filePath: "src/app/modules/smart-enroll/projects/setup/steps/documents/document-type-preview-dialog/document-type-preview-dialog.component.ts", lineNumber: 33 });
})();

export {
  DocumentTypePreviewDialogComponent
};
//# sourceMappingURL=chunk-F77XP5HV.js.map
