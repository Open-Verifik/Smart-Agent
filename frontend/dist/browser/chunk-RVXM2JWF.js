import {
  PersonSingleSelectComponent
} from "./chunk-BSTJLHC7.js";
import {
  CreatePersonResultComponent
} from "./chunk-AFYDGXXR.js";
import "./chunk-3AIBJSEC.js";
import "./chunk-CB4ZMDG7.js";
import {
  truncateCode
} from "./chunk-KIP3W7OE.js";
import "./chunk-DCHTNWCP.js";
import {
  DemoResultActionsComponent
} from "./chunk-KKGG4ZRQ.js";
import {
  DemoStageCardComponent
} from "./chunk-V232S5ZX.js";
import {
  BiometricsDemoApiService,
  DemoPageShellComponent,
  DemoStageHeroComponent,
  mapPersonDocsToListItems,
  normalizePersonsListPayload
} from "./chunk-2CHSH46L.js";
import {
  DemoRelatedDocsSectionComponent
} from "./chunk-YEKBFR3F.js";
import "./chunk-SMRM7GCJ.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  ɵNgNoValidate
} from "./chunk-HJZ4SAGZ.js";
import {
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
} from "./chunk-6OLU52GS.js";
import {
  Router
} from "./chunk-7WWERYGF.js";
import "./chunk-E7WJJ6NH.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  EventEmitter,
  HostListener,
  Input,
  NgClass,
  Output,
  ViewChild,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-H6CGBOPK.js";
import "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/demos/shared/collection-single-select.component.ts
var _c0 = ["rootRef"];
var _c1 = ["searchInput"];
var _c2 = (a0) => ({ "opacity-50 cursor-not-allowed": a0 });
var _c3 = (a0) => ({ "text-on-surface-variant": a0 });
var _c4 = (a0) => ({ "border-primary bg-primary": a0 });
var _forTrack0 = ($index, $item) => $item._id;
function CollectionSingleSelectComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartEnrollDemos.common.loadingCollections"), " ");
  }
}
function CollectionSingleSelectComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", ctx_r1.summary, " ");
  }
}
function CollectionSingleSelectComponent_Conditional_9_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartEnrollDemos.common.noCollectionsAvailable"), " ");
  }
}
function CollectionSingleSelectComponent_Conditional_9_Conditional_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 15);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartEnrollDemos.common.noMatches"), " ");
  }
}
function CollectionSingleSelectComponent_Conditional_9_Conditional_2_Conditional_13_For_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 19);
  }
}
function CollectionSingleSelectComponent_Conditional_9_Conditional_2_Conditional_13_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "li", 16)(2, "button", 17);
    \u0275\u0275listener("click", function CollectionSingleSelectComponent_Conditional_9_Conditional_2_Conditional_13_For_1_Template_button_click_2_listener() {
      const it_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.pick(it_r5.code));
    });
    \u0275\u0275elementStart(3, "span", 18);
    \u0275\u0275template(4, CollectionSingleSelectComponent_Conditional_9_Conditional_2_Conditional_13_For_1_Conditional_4_Template, 1, 0, "span", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 20)(6, "span", 21);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 22);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const it_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    const checked_r6 = ctx_r1.selectedCode === it_r5.code;
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-selected", checked_r6);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", checked_r6 ? "bg-primary/10" : "hover:bg-surface-container-high/80");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(6, _c4, checked_r6));
    \u0275\u0275advance();
    \u0275\u0275conditional(checked_r6 ? 4 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(it_r5.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.truncateCode(it_r5.code));
  }
}
function CollectionSingleSelectComponent_Conditional_9_Conditional_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, CollectionSingleSelectComponent_Conditional_9_Conditional_2_Conditional_13_For_1_Template, 10, 8, "li", 16, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275repeater(ctx_r1.filtered());
  }
}
function CollectionSingleSelectComponent_Conditional_9_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "label", 11);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 3)(5, "span", 12);
    \u0275\u0275text(6, " search ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "input", 13, 1);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275listener("ngModelChange", function CollectionSingleSelectComponent_Conditional_9_Conditional_2_Template_input_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.search.set($event));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "ul", 14);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275template(12, CollectionSingleSelectComponent_Conditional_9_Conditional_2_Conditional_12_Template, 3, 3, "li", 15)(13, CollectionSingleSelectComponent_Conditional_9_Conditional_2_Conditional_13_Template, 2, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("for", ctx_r1.listId + "-search");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 8, "smartEnrollDemos.common.searchCollectionsSr"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("id", ctx_r1.listId + "-search")("ngModel", ctx_r1.search())("placeholder", \u0275\u0275pipeBind1(9, 10, "smartEnrollDemos.common.searchCollectionsPlaceholder"));
    \u0275\u0275advance(3);
    \u0275\u0275property("id", ctx_r1.listId);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(11, 12, "smartEnrollDemos.common.collectionsListAria"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.filtered().length === 0 ? 12 : 13);
  }
}
function CollectionSingleSelectComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275template(1, CollectionSingleSelectComponent_Conditional_9_Conditional_1_Template, 3, 3, "div", 9)(2, CollectionSingleSelectComponent_Conditional_9_Conditional_2_Template, 14, 14);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.items.length === 0 ? 1 : 2);
  }
}
function CollectionSingleSelectComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8)(1, "span", 23);
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.error, " ");
  }
}
var matchesSearch = (item, q) => {
  if (!q.trim())
    return true;
  const s = q.trim().toLowerCase();
  const hay = [item.name, item.code, item.description ?? ""].join(" ").toLowerCase();
  return hay.includes(s);
};
var CollectionSingleSelectComponent = class _CollectionSingleSelectComponent {
  constructor() {
    this.items = [];
    this.selectedCode = null;
    this.disabled = false;
    this.loading = false;
    this.error = null;
    this.labelId = "";
    this.selectedCodeChange = new EventEmitter();
    this.listId = `collection-single-${Math.random().toString(36).slice(2, 9)}`;
    this.open = signal(false);
    this.search = signal("");
    this._transloco = inject(TranslocoService);
    this.byCode = computed(() => {
      const m = /* @__PURE__ */ new Map();
      for (const it of this.items)
        m.set(it.code, it);
      return m;
    });
    this.filtered = computed(() => this.items.filter((it) => matchesSearch(it, this.search())));
    this.truncateCode = truncateCode;
  }
  get summary() {
    const selected = this.selectedCode ? this.byCode().get(this.selectedCode) : void 0;
    if (selected)
      return selected.name || truncateCode(selected.code);
    return this._transloco.translate("smartEnrollDemos.common.selectCollection");
  }
  toggleOpen() {
    if (this.disabled || this.loading)
      return;
    const next = !this.open();
    this.open.set(next);
    if (next) {
      requestAnimationFrame(() => this.searchInput?.nativeElement.focus());
    } else {
      this.search.set("");
    }
  }
  close() {
    this.open.set(false);
    this.search.set("");
  }
  pick(code) {
    this.selectedCodeChange.emit(code);
    this.close();
  }
  onDocumentMouseDown(event) {
    if (!this.open())
      return;
    if (!this.rootRef?.nativeElement.contains(event.target)) {
      this.close();
    }
  }
  onEscape() {
    if (this.open())
      this.close();
  }
  static {
    this.\u0275fac = function CollectionSingleSelectComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CollectionSingleSelectComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CollectionSingleSelectComponent, selectors: [["app-collection-single-select"]], viewQuery: function CollectionSingleSelectComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
        \u0275\u0275viewQuery(_c1, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.rootRef = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.searchInput = _t.first);
      }
    }, hostBindings: function CollectionSingleSelectComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("mousedown", function CollectionSingleSelectComponent_mousedown_HostBindingHandler($event) {
          return ctx.onDocumentMouseDown($event);
        }, false, \u0275\u0275resolveDocument)("keydown.escape", function CollectionSingleSelectComponent_keydown_escape_HostBindingHandler() {
          return ctx.onEscape();
        }, false, \u0275\u0275resolveDocument);
      }
    }, inputs: { items: "items", selectedCode: "selectedCode", disabled: "disabled", loading: "loading", error: "error", labelId: "labelId" }, outputs: { selectedCodeChange: "selectedCodeChange" }, decls: 11, vars: 14, consts: [["rootRef", ""], ["searchInput", ""], [1, "space-y-2"], [1, "relative"], ["type", "button", "aria-haspopup", "listbox", 1, "w-full", "flex", "items-center", "justify-between", "gap-2", "bg-surface-container-low", "border", "border-outline-variant/30", "rounded-lg", "px-4", "py-3", "text-left", "text-sm", "text-on-surface", "focus:outline-none", "focus:border-primary/60", "transition-colors", 3, "click", "id", "disabled", "ngClass"], [3, "ngClass"], [1, "material-symbols-outlined", "text-on-surface-variant/70", "shrink-0"], ["role", "presentation", 1, "absolute", "left-0", "right-0", "top-[calc(100%+6px)]", "z-50", "flex", "max-h-[min(320px,calc(100vh-220px))]", "flex-col", "overflow-hidden", "rounded-lg", "border", "border-outline-variant/30", "bg-surface-container-low", "shadow-lg"], [1, "text-sm", "text-error", "flex", "items-center", "gap-1"], [1, "px-4", "py-6", "text-sm", "text-on-surface-variant", "text-center"], [1, "shrink-0", "border-b", "border-outline-variant/20", "p-2"], [1, "sr-only", 3, "for"], ["aria-hidden", "true", 1, "material-symbols-outlined", "pointer-events-none", "absolute", "left-2.5", "top-1/2", "-translate-y-1/2", "text-[18px]", "text-on-surface-variant/70"], ["type", "search", "autocomplete", "off", 1, "w-full", "rounded-lg", "border", "border-outline-variant/30", "bg-surface-container-high/50", "py-2", "pl-9", "pr-3", "text-sm", "text-on-surface", "outline-none", "placeholder:text-on-surface-variant/50", "focus:border-primary/60", 3, "ngModelChange", "id", "ngModel", "placeholder"], ["role", "listbox", 1, "min-h-0", "flex-1", "overflow-y-auto", "overscroll-contain", "py-1", 3, "id"], [1, "px-3", "py-6", "text-center", "text-xs", "text-on-surface-variant"], ["role", "option", 1, "px-1"], ["type", "button", 1, "w-full", "flex", "cursor-pointer", "items-start", "gap-3", "rounded-md", "px-2", "py-2", "text-left", "text-sm", "transition-colors", 3, "click", "ngClass"], ["aria-hidden", "true", 1, "mt-0.5", "h-4", "w-4", "shrink-0", "rounded-full", "border", "border-outline-variant", "flex", "items-center", "justify-center", 3, "ngClass"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-white"], [1, "min-w-0", "flex-1"], [1, "font-medium", "text-on-surface", "block", "truncate"], [1, "text-xs", "text-on-surface-variant", "font-mono"], [1, "material-symbols-outlined", "text-sm"]], template: function CollectionSingleSelectComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 2, 0)(2, "div", 3)(3, "button", 4);
        \u0275\u0275listener("click", function CollectionSingleSelectComponent_Template_button_click_3_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.toggleOpen());
        });
        \u0275\u0275elementStart(4, "span", 5);
        \u0275\u0275template(5, CollectionSingleSelectComponent_Conditional_5_Template, 2, 3)(6, CollectionSingleSelectComponent_Conditional_6_Template, 1, 1);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "span", 6);
        \u0275\u0275text(8);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(9, CollectionSingleSelectComponent_Conditional_9_Template, 3, 1, "div", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275template(10, CollectionSingleSelectComponent_Conditional_10_Template, 4, 1, "p", 8);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("id", ctx.labelId || null)("disabled", ctx.disabled || ctx.loading)("ngClass", \u0275\u0275pureFunction1(10, _c2, ctx.disabled || ctx.loading));
        \u0275\u0275attribute("aria-expanded", ctx.open())("aria-controls", ctx.open() ? ctx.listId : null);
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(12, _c3, !ctx.selectedCode));
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading ? 5 : 6);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.open() ? "expand_less" : "expand_more", " ");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.open() && !ctx.loading ? 9 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.error ? 10 : -1);
      }
    }, dependencies: [FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, NgClass, TranslocoModule, TranslocoPipe], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CollectionSingleSelectComponent, [{
    type: Component,
    args: [{ selector: "app-collection-single-select", standalone: true, imports: [FormsModule, NgClass, TranslocoModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div #rootRef class="space-y-2">
    <div class="relative">
        <button
            type="button"
            [id]="labelId || null"
            [disabled]="disabled || loading"
            aria-haspopup="listbox"
            [attr.aria-expanded]="open()"
            [attr.aria-controls]="open() ? listId : null"
            (click)="toggleOpen()"
            class="w-full flex items-center justify-between gap-2 bg-surface-container-low border border-outline-variant/30 rounded-lg px-4 py-3 text-left text-sm text-on-surface focus:outline-none focus:border-primary/60 transition-colors"
            [ngClass]="{ 'opacity-50 cursor-not-allowed': disabled || loading }"
        >
            <span [ngClass]="{ 'text-on-surface-variant': !selectedCode }">
                @if (loading) {
                    {{ 'smartEnrollDemos.common.loadingCollections' | transloco }}
                } @else {
                    {{ summary }}
                }
            </span>
            <span class="material-symbols-outlined text-on-surface-variant/70 shrink-0">
                {{ open() ? 'expand_less' : 'expand_more' }}
            </span>
        </button>

        @if (open() && !loading) {
            <div
                class="absolute left-0 right-0 top-[calc(100%+6px)] z-50 flex max-h-[min(320px,calc(100vh-220px))] flex-col overflow-hidden rounded-lg border border-outline-variant/30 bg-surface-container-low shadow-lg"
                role="presentation"
            >
                @if (items.length === 0) {
                    <div class="px-4 py-6 text-sm text-on-surface-variant text-center">
                        {{ 'smartEnrollDemos.common.noCollectionsAvailable' | transloco }}
                    </div>
                } @else {
                    <div class="shrink-0 border-b border-outline-variant/20 p-2">
                        <label [for]="listId + '-search'" class="sr-only">
                            {{ 'smartEnrollDemos.common.searchCollectionsSr' | transloco }}
                        </label>
                        <div class="relative">
                            <span
                                class="material-symbols-outlined pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[18px] text-on-surface-variant/70"
                                aria-hidden="true"
                            >
                                search
                            </span>
                            <input
                                #searchInput
                                [id]="listId + '-search'"
                                type="search"
                                autocomplete="off"
                                [ngModel]="search()"
                                (ngModelChange)="search.set($event)"
                                [placeholder]="'smartEnrollDemos.common.searchCollectionsPlaceholder' | transloco"
                                class="w-full rounded-lg border border-outline-variant/30 bg-surface-container-high/50 py-2 pl-9 pr-3 text-sm text-on-surface outline-none placeholder:text-on-surface-variant/50 focus:border-primary/60"
                            />
                        </div>
                    </div>
                    <ul
                        [id]="listId"
                        role="listbox"
                        [attr.aria-label]="'smartEnrollDemos.common.collectionsListAria' | transloco"
                        class="min-h-0 flex-1 overflow-y-auto overscroll-contain py-1"
                    >
                        @if (filtered().length === 0) {
                            <li class="px-3 py-6 text-center text-xs text-on-surface-variant">
                                {{ 'smartEnrollDemos.common.noMatches' | transloco }}
                            </li>
                        } @else {
                            @for (it of filtered(); track it._id) {
                                @let checked = selectedCode === it.code;
                                <li role="option" [attr.aria-selected]="checked" class="px-1">
                                    <button
                                        type="button"
                                        (click)="pick(it.code)"
                                        class="w-full flex cursor-pointer items-start gap-3 rounded-md px-2 py-2 text-left text-sm transition-colors"
                                        [ngClass]="checked ? 'bg-primary/10' : 'hover:bg-surface-container-high/80'"
                                    >
                                        <span
                                            class="mt-0.5 h-4 w-4 shrink-0 rounded-full border border-outline-variant flex items-center justify-center"
                                            [ngClass]="{ 'border-primary bg-primary': checked }"
                                            aria-hidden="true"
                                        >
                                            @if (checked) {
                                                <span class="h-1.5 w-1.5 rounded-full bg-white"></span>
                                            }
                                        </span>
                                        <span class="min-w-0 flex-1">
                                            <span class="font-medium text-on-surface block truncate">{{ it.name }}</span>
                                            <span class="text-xs text-on-surface-variant font-mono">{{ truncateCode(it.code) }}</span>
                                        </span>
                                    </button>
                                </li>
                            }
                        }
                    </ul>
                }
            </div>
        }
    </div>
    @if (error) {
        <p class="text-sm text-error flex items-center gap-1">
            <span class="material-symbols-outlined text-sm">error_outline</span>
            {{ error }}
        </p>
    }
</div>
` }]
  }], null, { items: [{
    type: Input,
    args: [{ required: true }]
  }], selectedCode: [{
    type: Input
  }], disabled: [{
    type: Input
  }], loading: [{
    type: Input
  }], error: [{
    type: Input
  }], labelId: [{
    type: Input
  }], selectedCodeChange: [{
    type: Output
  }], rootRef: [{
    type: ViewChild,
    args: ["rootRef"]
  }], searchInput: [{
    type: ViewChild,
    args: ["searchInput"]
  }], onDocumentMouseDown: [{
    type: HostListener,
    args: ["document:mousedown", ["$event"]]
  }], onEscape: [{
    type: HostListener,
    args: ["document:keydown.escape"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CollectionSingleSelectComponent, { className: "CollectionSingleSelectComponent", filePath: "src/app/modules/smart-enroll/demos/shared/collection-single-select.component.ts", lineNumber: 34 });
})();

// src/app/modules/smart-enroll/demos/shared/demo-confirm-modal.component.ts
var _c02 = ["confirmButton"];
function DemoConfirmModalComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div", 3)(3, "h2", 4);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 5);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 6)(8, "button", 7);
    \u0275\u0275listener("click", function DemoConfirmModalComponent_Conditional_0_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCancel());
    });
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 8, 0);
    \u0275\u0275listener("click", function DemoConfirmModalComponent_Conditional_0_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onConfirm());
    });
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-labelledby", ctx_r1.titleId);
    \u0275\u0275advance(2);
    \u0275\u0275property("id", ctx_r1.titleId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.description);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.resolvedCancel, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.variant === "danger" ? "bg-error text-white" : "bg-primary-cta text-on-primary-container");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.confirmLabel, " ");
  }
}
var DemoConfirmModalComponent = class _DemoConfirmModalComponent {
  constructor() {
    this.open = false;
    this.title = "";
    this.description = "";
    this.confirmLabel = "";
    this.cancelLabel = "";
    this.variant = "danger";
    this.confirmed = new EventEmitter();
    this.cancelled = new EventEmitter();
    this.titleId = `demo-confirm-${Math.random().toString(36).slice(2, 9)}`;
    this._transloco = inject(TranslocoService);
  }
  ngOnChanges(changes) {
    if (changes["open"]?.currentValue === true) {
      requestAnimationFrame(() => this.confirmButton?.nativeElement.focus());
    }
  }
  get resolvedCancel() {
    return this.cancelLabel || this._transloco.translate("smartEnrollDemos.common.cancel");
  }
  onEscape() {
    if (this.open) {
      this.cancelled.emit();
    }
  }
  onConfirm() {
    this.confirmed.emit();
  }
  onCancel() {
    this.cancelled.emit();
  }
  static {
    this.\u0275fac = function DemoConfirmModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DemoConfirmModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DemoConfirmModalComponent, selectors: [["app-demo-confirm-modal"]], viewQuery: function DemoConfirmModalComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c02, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.confirmButton = _t.first);
      }
    }, hostBindings: function DemoConfirmModalComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown.escape", function DemoConfirmModalComponent_keydown_escape_HostBindingHandler() {
          return ctx.onEscape();
        }, false, \u0275\u0275resolveDocument);
      }
    }, inputs: { open: "open", title: "title", description: "description", confirmLabel: "confirmLabel", cancelLabel: "cancelLabel", variant: "variant" }, outputs: { confirmed: "confirmed", cancelled: "cancelled" }, features: [\u0275\u0275NgOnChangesFeature], decls: 1, vars: 1, consts: [["confirmButton", ""], ["role", "presentation", 1, "fixed", "inset-0", "z-[100]", "flex", "items-center", "justify-center", "p-4", "bg-black/55", "backdrop-blur-[2px]"], ["role", "dialog", "aria-modal", "true", 1, "w-full", "max-w-md", "rounded-2xl", "border", "border-outline-variant/25", "bg-surface-container-low", "shadow-xl", "shadow-black/30"], [1, "p-6", "space-y-4"], [1, "text-lg", "font-bold", "text-on-surface", "tracking-tight", 3, "id"], [1, "text-sm", "text-on-surface-variant", "leading-relaxed"], [1, "flex", "flex-col-reverse", "sm:flex-row", "gap-3", "pt-2"], ["type", "button", 1, "flex-1", "py-3", "bg-surface-container", "text-on-surface", "font-semibold", "rounded-lg", "ghost-border", "hover:bg-surface-container-high", "transition-all", "active:scale-[0.98]", 3, "click"], ["type", "button", 1, "flex-1", "py-3", "font-bold", "rounded-lg", "shadow-primary", "hover:opacity-90", "active:scale-[0.98]", "transition-all", 3, "click", "ngClass"]], template: function DemoConfirmModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, DemoConfirmModalComponent_Conditional_0_Template, 13, 7, "div", 1);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.open ? 0 : -1);
      }
    }, dependencies: [NgClass, TranslocoModule], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DemoConfirmModalComponent, [{
    type: Component,
    args: [{ selector: "app-demo-confirm-modal", standalone: true, imports: [NgClass, TranslocoModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `@if (open) {
    <div class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]" role="presentation">
        <div
            role="dialog"
            aria-modal="true"
            [attr.aria-labelledby]="titleId"
            class="w-full max-w-md rounded-2xl border border-outline-variant/25 bg-surface-container-low shadow-xl shadow-black/30"
        >
            <div class="p-6 space-y-4">
                <h2 [id]="titleId" class="text-lg font-bold text-on-surface tracking-tight">{{ title }}</h2>
                <p class="text-sm text-on-surface-variant leading-relaxed">{{ description }}</p>
                <div class="flex flex-col-reverse sm:flex-row gap-3 pt-2">
                    <button
                        type="button"
                        (click)="onCancel()"
                        class="flex-1 py-3 bg-surface-container text-on-surface font-semibold rounded-lg ghost-border hover:bg-surface-container-high transition-all active:scale-[0.98]"
                    >
                        {{ resolvedCancel }}
                    </button>
                    <button
                        #confirmButton
                        type="button"
                        (click)="onConfirm()"
                        class="flex-1 py-3 font-bold rounded-lg shadow-primary hover:opacity-90 active:scale-[0.98] transition-all"
                        [ngClass]="
                            variant === 'danger'
                                ? 'bg-error text-white'
                                : 'bg-primary-cta text-on-primary-container'
                        "
                    >
                        {{ confirmLabel }}
                    </button>
                </div>
            </div>
        </div>
    </div>
}
` }]
  }], null, { open: [{
    type: Input,
    args: [{ required: true }]
  }], title: [{
    type: Input,
    args: [{ required: true }]
  }], description: [{
    type: Input,
    args: [{ required: true }]
  }], confirmLabel: [{
    type: Input,
    args: [{ required: true }]
  }], cancelLabel: [{
    type: Input
  }], variant: [{
    type: Input
  }], confirmed: [{
    type: Output
  }], cancelled: [{
    type: Output
  }], confirmButton: [{
    type: ViewChild,
    args: ["confirmButton"]
  }], onEscape: [{
    type: HostListener,
    args: ["document:keydown.escape"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DemoConfirmModalComponent, { className: "DemoConfirmModalComponent", filePath: "src/app/modules/smart-enroll/demos/shared/demo-confirm-modal.component.ts", lineNumber: 26 });
})();

// src/app/modules/smart-enroll/demos/pages/delete-person/delete-person-demo.component.ts
function DeletePersonDemoComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-demo-stage-hero", 1);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275pipe(4, "transloco");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("eyebrow", \u0275\u0275pipeBind1(1, 5, "smartEnrollDemos.demoStage.manage"))("title", \u0275\u0275pipeBind1(2, 7, "smartEnrollDemos.deletePerson.heroTitleForm"))("subtitle", \u0275\u0275pipeBind1(3, 9, "smartEnrollDemos.deletePerson.heroSubtitleForm"))("chipLabel", \u0275\u0275pipeBind1(4, 11, "smartEnrollDemos.demoStage.personTitle"))("chipValue", ctx_r0.selectedPersonChip);
  }
}
function DeletePersonDemoComponent_Conditional_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartEnrollDemos.deletePerson.heroTitleResult"), " ");
  }
}
function DeletePersonDemoComponent_Conditional_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartEnrollDemos.deletePerson.heroTitleForm"), " ");
  }
}
function DeletePersonDemoComponent_Conditional_3_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartEnrollDemos.deletePerson.heroSubtitleResult"), " ");
  }
}
function DeletePersonDemoComponent_Conditional_3_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartEnrollDemos.deletePerson.heroSubtitleForm"), " ");
  }
}
function DeletePersonDemoComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "h2", 9);
    \u0275\u0275template(2, DeletePersonDemoComponent_Conditional_3_Conditional_2_Template, 2, 3)(3, DeletePersonDemoComponent_Conditional_3_Conditional_3_Template, 2, 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 10);
    \u0275\u0275template(5, DeletePersonDemoComponent_Conditional_3_Conditional_5_Template, 2, 3)(6, DeletePersonDemoComponent_Conditional_3_Conditional_6_Template, 2, 3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.step === "result" ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.step === "result" ? 5 : 6);
  }
}
function DeletePersonDemoComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 3);
  }
}
function DeletePersonDemoComponent_Conditional_5_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 20);
    \u0275\u0275element(1, "span", 30);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "smartEnrollDemos.deletePerson.loadingPersonCollections"), " ");
  }
}
function DeletePersonDemoComponent_Conditional_5_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 21)(1, "span", 31);
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.loadPersonDetailError, " ");
  }
}
function DeletePersonDemoComponent_Conditional_5_Conditional_45_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "span", 31);
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.collectionsError, " ");
  }
}
function DeletePersonDemoComponent_Conditional_5_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "label", 32);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementStart(4, "span", 17);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, DeletePersonDemoComponent_Conditional_5_Conditional_45_Conditional_7_Template, 4, 1, "div", 33);
    \u0275\u0275elementStart(8, "app-collection-single-select", 34);
    \u0275\u0275listener("selectedCodeChange", function DeletePersonDemoComponent_Conditional_5_Conditional_45_Template_app_collection_single_select_selectedCodeChange_8_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectedCollectionCode = $event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "smartEnrollDemos.deletePerson.collectionLabel"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 8, "smartEnrollDemos.common.requiredStar"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.collectionsError ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("items", ctx_r0.collectionsForPicker)("selectedCode", ctx_r0.selectedCollectionCode)("loading", ctx_r0.collectionsLoading || ctx_r0.loadingPersonDetail);
  }
}
function DeletePersonDemoComponent_Conditional_5_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28)(1, "span", 31);
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.error, " ");
  }
}
function DeletePersonDemoComponent_Conditional_5_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartEnrollDemos.deletePerson.submitFull"), " ");
  }
}
function DeletePersonDemoComponent_Conditional_5_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "smartEnrollDemos.deletePerson.submitCollection"), " ");
  }
}
function DeletePersonDemoComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 11);
    \u0275\u0275listener("ngSubmit", function DeletePersonDemoComponent_Conditional_5_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.handleSubmit());
    });
    \u0275\u0275elementStart(1, "app-demo-stage-card", 12);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementStart(4, "div", 4)(5, "div", 13);
    \u0275\u0275element(6, "p", 14);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275element(8, "p", 14);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 15)(11, "label", 16);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementStart(14, "span", 17);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "p", 18);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "app-person-single-select", 19);
    \u0275\u0275listener("selectedIdChange", function DeletePersonDemoComponent_Conditional_5_Template_app_person_single_select_selectedIdChange_20_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onPersonSelected($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(21, DeletePersonDemoComponent_Conditional_5_Conditional_21_Template, 4, 3, "p", 20)(22, DeletePersonDemoComponent_Conditional_5_Conditional_22_Template, 4, 1, "p", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "fieldset", 22)(24, "legend", 23);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "label", 24)(28, "input", 25);
    \u0275\u0275listener("change", function DeletePersonDemoComponent_Conditional_5_Template_input_change_28_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.handleModeChange("full"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span")(30, "span", 26);
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span", 27);
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(36, "label", 24)(37, "input", 25);
    \u0275\u0275listener("change", function DeletePersonDemoComponent_Conditional_5_Template_input_change_37_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.handleModeChange("collection"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "span")(39, "span", 26);
    \u0275\u0275text(40);
    \u0275\u0275pipe(41, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "span", 27);
    \u0275\u0275text(43);
    \u0275\u0275pipe(44, "transloco");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(45, DeletePersonDemoComponent_Conditional_5_Conditional_45_Template, 9, 10, "div")(46, DeletePersonDemoComponent_Conditional_5_Conditional_46_Template, 4, 1, "div", 28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "button", 29);
    \u0275\u0275template(48, DeletePersonDemoComponent_Conditional_5_Conditional_48_Template, 2, 3)(49, DeletePersonDemoComponent_Conditional_5_Conditional_49_Template, 2, 3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("title", \u0275\u0275pipeBind1(2, 24, "smartEnrollDemos.demoStage.personTitle"))("help", \u0275\u0275pipeBind1(3, 26, "smartEnrollDemos.demoStage.deleteHelp"));
    \u0275\u0275advance(5);
    \u0275\u0275property("innerHTML", \u0275\u0275pipeBind1(7, 28, "smartEnrollDemos.deletePerson.fullDeleteRich"), \u0275\u0275sanitizeHtml);
    \u0275\u0275advance(2);
    \u0275\u0275property("innerHTML", \u0275\u0275pipeBind1(9, 30, "smartEnrollDemos.deletePerson.partialDeleteRich"), \u0275\u0275sanitizeHtml);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 32, "smartEnrollDemos.deletePerson.personLabel"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 34, "smartEnrollDemos.common.requiredStar"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 36, "smartEnrollDemos.deletePerson.personHint"));
    \u0275\u0275advance(2);
    \u0275\u0275property("items", ctx_r0.personRows)("selectedId", ctx_r0.selectedPersonId)("loading", ctx_r0.personsLoading)("error", ctx_r0.personsError);
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r0.selectedPersonId == null ? null : ctx_r0.selectedPersonId.trim()) && ctx_r0.loadingPersonDetail ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.loadPersonDetailError ? 22 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(26, 38, "smartEnrollDemos.deletePerson.modeLegend"));
    \u0275\u0275advance(3);
    \u0275\u0275property("checked", ctx_r0.mode === "full");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(32, 40, "smartEnrollDemos.deletePerson.modeFullTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(35, 42, "smartEnrollDemos.deletePerson.modeFullHint"));
    \u0275\u0275advance(3);
    \u0275\u0275property("checked", ctx_r0.mode === "collection");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(41, 44, "smartEnrollDemos.deletePerson.modeCollectionTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(44, 46, "smartEnrollDemos.deletePerson.modeCollectionHint"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.mode === "collection" ? 45 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.error ? 46 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !(ctx_r0.selectedPersonId == null ? null : ctx_r0.selectedPersonId.trim()) || ctx_r0.mode === "collection" && (!(ctx_r0.selectedCollectionCode == null ? null : ctx_r0.selectedCollectionCode.trim()) || ctx_r0.loadingPersonDetail || !!ctx_r0.loadPersonDetailError) || ctx_r0.collectionsLoading || ctx_r0.personsLoading);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.mode === "full" ? 48 : 49);
  }
}
function DeletePersonDemoComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275element(1, "div", 35);
    \u0275\u0275elementStart(2, "p", 36);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 1, "smartEnrollDemos.deletePerson.processing"));
  }
}
function DeletePersonDemoComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-create-person-result", 37);
    \u0275\u0275listener("enrollAnother", function DeletePersonDemoComponent_Conditional_7_Template_app_create_person_result_enrollAnother_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.reset());
    })("backToDemos", function DeletePersonDemoComponent_Conditional_7_Template_app_create_person_result_backToDemos_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.backToDemos());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("result", ctx_r0.result);
  }
}
function DeletePersonDemoComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 38)(2, "div", 39)(3, "span", 40);
    \u0275\u0275text(4, "task_alt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div")(6, "p", 41);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 42);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(12, "details", 43)(13, "summary", 44)(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 45);
    \u0275\u0275text(18, " expand_more ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "pre", 46);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "app-demo-result-actions", 47);
    \u0275\u0275pipe(22, "transloco");
    \u0275\u0275pipe(23, "transloco");
    \u0275\u0275listener("secondary", function DeletePersonDemoComponent_Conditional_8_Template_app_demo_result_actions_secondary_21_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.reset());
    })("primary", function DeletePersonDemoComponent_Conditional_8_Template_app_demo_result_actions_primary_21_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.backToDemos());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 7, "smartEnrollDemos.deletePerson.resultNoPersonDocTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 9, "smartEnrollDemos.deletePerson.resultNoPersonDocBody"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 11, "smartEnrollDemos.personResult.rawDebug"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.redactedResultJson);
    \u0275\u0275advance();
    \u0275\u0275property("secondaryLabel", \u0275\u0275pipeBind1(22, 13, "smartEnrollDemos.personResult.anotherAction"))("primaryLabel", \u0275\u0275pipeBind1(23, 15, "smartEnrollDemos.common.backToDemos"))("primaryRouterLink", null);
  }
}
function DeletePersonDemoComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "details", 7)(1, "summary", 48)(2, "span", 49)(3, "span", 50);
    \u0275\u0275text(4, "menu_book");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 51);
    \u0275\u0275text(8, " expand_more ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 52)(10, "p");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementStart(13, "a", 53);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "p", 54);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275element(19, "br");
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 5, "smartEnrollDemos.deletePerson.apiRefSummary"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 7, "smartEnrollDemos.deletePerson.apiRefOfficialDocs"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 9, "smartEnrollDemos.deletePerson.apiRefLinkLabel"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 11, "smartEnrollDemos.deletePerson.apiRefEndpointLine"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 13, "smartEnrollDemos.deletePerson.apiRefOptionalQuery"), " ");
  }
}
var DOCS_BASE = "https://docs.verifik.co";
var RELATED_DOC_HREFS = [
  `${DOCS_BASE}/resources/the-person-object`,
  `${DOCS_BASE}/resources/list-all-persons`,
  `${DOCS_BASE}/resources/retrieve-a-person`,
  `${DOCS_BASE}/resources/persons/delete-a-person`,
  `${DOCS_BASE}/resources/create-a-person`,
  `${DOCS_BASE}/resources/create-a-person-with-liveness`,
  `${DOCS_BASE}/resources/persons/update-a-person`,
  `${DOCS_BASE}/resources/persons`
];
var RELATED_DOC_BADGE_MUTED = [true, false, false, false, false, false, false, true];
var readPersonPayload = (body) => {
  if (!body || typeof body !== "object" || Array.isArray(body))
    return null;
  const envelope = body;
  const inner = envelope["data"];
  if (inner && typeof inner === "object" && !Array.isArray(inner)) {
    return inner;
  }
  return null;
};
var isPlainObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
var redactThumbnailsForDebug = (value) => {
  if (value === null || typeof value !== "object")
    return value;
  if (Array.isArray(value))
    return value.map(redactThumbnailsForDebug);
  const o = value;
  const next = {};
  for (const [k, v] of Object.entries(o)) {
    if (k === "thumbnail" && typeof v === "string" && v.length > 64) {
      next[k] = `[base64 image, ${v.length} characters]`;
    } else {
      next[k] = redactThumbnailsForDebug(v);
    }
  }
  return next;
};
var DeletePersonDemoComponent = class _DeletePersonDemoComponent {
  constructor() {
    this._api = inject(BiometricsDemoApiService);
    this._router = inject(Router);
    this._transloco = inject(TranslocoService);
    this._cdr = inject(ChangeDetectorRef);
    this.authChecked = false;
    this.step = "form";
    this.selectedPersonId = null;
    this.personsLoading = false;
    this.personsError = null;
    this.personRows = [];
    this.mode = "full";
    this.selectedCollectionCode = null;
    this.collectionItems = [];
    this.collectionsLoading = false;
    this.collectionsError = null;
    this.error = null;
    this.result = null;
    this.loadingPersonDetail = false;
    this.loadPersonDetailError = null;
    this.personMemberCodes = [];
    this.confirmOpen = false;
    this.relatedDocs = [];
  }
  get selectedPersonChip() {
    const row = this.personRows.find((person) => person._id === this.selectedPersonId);
    return row?.name || this._transloco.translate("smartEnrollDemos.demoStage.notSet");
  }
  ngOnInit() {
    if (!this._api.ensureAuthenticated()) {
      this.authChecked = true;
      return;
    }
    this.authChecked = true;
    this.relatedDocs = this.buildRelatedDocs();
    this.loadCollections();
    this.loadPersons();
  }
  get showApiReference() {
    return this.step !== "result";
  }
  get collectionsForPicker() {
    if (!this.personMemberCodes.length)
      return [];
    const memberSet = new Set(this.personMemberCodes);
    return this.collectionItems.filter((c) => memberSet.has(c.code) || memberSet.has(c._id));
  }
  get resultData() {
    return this.result && "data" in this.result ? this.result["data"] : void 0;
  }
  get hasPersonPayload() {
    return isPlainObject(this.resultData);
  }
  get confirmTitle() {
    return this.mode === "full" ? this._transloco.translate("smartEnrollDemos.deletePerson.confirmTitleFull") : this._transloco.translate("smartEnrollDemos.deletePerson.confirmTitleCollection");
  }
  get confirmDescription() {
    return this.mode === "full" ? this._transloco.translate("smartEnrollDemos.deletePerson.confirmDescFull") : this._transloco.translate("smartEnrollDemos.deletePerson.confirmDescCollection");
  }
  get confirmLabel() {
    return this.mode === "full" ? this._transloco.translate("smartEnrollDemos.deletePerson.confirmSubmitFull") : this._transloco.translate("smartEnrollDemos.deletePerson.confirmSubmitCollection");
  }
  get redactedResultJson() {
    return this.result ? JSON.stringify(redactThumbnailsForDebug(this.result), null, 2) : "";
  }
  loadCollections() {
    this.collectionsLoading = true;
    this.collectionsError = null;
    this._cdr.markForCheck();
    this._api.listCollections().subscribe({
      next: (items) => {
        this.collectionItems = items;
        this.collectionsLoading = false;
        this._cdr.markForCheck();
      },
      error: (err) => {
        this.collectionsError = err.error ?? err.message ?? "Failed to load collections";
        this.collectionItems = [];
        this.collectionsLoading = false;
        this._cdr.markForCheck();
      }
    });
  }
  loadPersons() {
    this.personsLoading = true;
    this.personsError = null;
    this._cdr.markForCheck();
    this._api.getPersons({ page: 1, limit: 200 }).subscribe({
      next: (data) => {
        const body = data;
        const raw = normalizePersonsListPayload(body?.data);
        this.personRows = mapPersonDocsToListItems(raw);
        this.personsLoading = false;
        this._cdr.markForCheck();
      },
      error: (err) => {
        this.personsError = err.error ?? err.message ?? "Failed to load people";
        this.personRows = [];
        this.personsLoading = false;
        this._cdr.markForCheck();
      }
    });
  }
  onPersonSelected(id) {
    this.selectedPersonId = id;
    this.selectedCollectionCode = null;
    if (!id?.trim()) {
      this.personMemberCodes = [];
      this.loadPersonDetailError = null;
      this.loadingPersonDetail = false;
      this._cdr.markForCheck();
      return;
    }
    this.loadPersonDetail(id.trim());
  }
  loadPersonDetail(id) {
    this.loadingPersonDetail = true;
    this.loadPersonDetailError = null;
    this._cdr.markForCheck();
    this._api.getPerson(id).subscribe({
      next: (data) => {
        this.loadingPersonDetail = false;
        const person = readPersonPayload(data);
        const cols = person && Array.isArray(person["collections"]) ? person["collections"].filter((c) => typeof c === "string") : [];
        this.personMemberCodes = cols;
        this._cdr.markForCheck();
      },
      error: (err) => {
        this.loadingPersonDetail = false;
        this.loadPersonDetailError = err.error ?? err.message ?? "Failed to load person";
        this.personMemberCodes = [];
        this._cdr.markForCheck();
      }
    });
  }
  handleModeChange(next) {
    this.mode = next;
    if (next === "full")
      this.selectedCollectionCode = null;
  }
  handleSubmit() {
    const id = this.selectedPersonId?.trim();
    if (!id)
      return;
    if (this.mode === "collection" && !this.selectedCollectionCode?.trim()) {
      this.error = this._transloco.translate("smartEnrollDemos.deletePerson.errSelectCollection");
      this._cdr.markForCheck();
      return;
    }
    this.error = null;
    this.confirmOpen = true;
    this._cdr.markForCheck();
  }
  performDelete() {
    this.confirmOpen = false;
    const id = this.selectedPersonId?.trim();
    if (!id)
      return;
    this.step = "processing";
    this.error = null;
    this._cdr.markForCheck();
    const collection = this.mode === "collection" && this.selectedCollectionCode ? this.selectedCollectionCode.trim() : void 0;
    this._api.deletePerson(id, collection).subscribe({
      next: (data) => {
        this.result = data;
        this.step = "result";
        this._cdr.markForCheck();
      },
      error: (err) => {
        this.error = err.error ?? err.message ?? "Request failed";
        this.step = "form";
        this._cdr.markForCheck();
      }
    });
  }
  cancelConfirm() {
    this.confirmOpen = false;
  }
  reset() {
    this.step = "form";
    this.selectedPersonId = null;
    this.mode = "full";
    this.selectedCollectionCode = null;
    this.personMemberCodes = [];
    this.loadPersonDetailError = null;
    this.confirmOpen = false;
    this.error = null;
    this.result = null;
  }
  backToDemos() {
    void this._router.navigate(["/smart-enroll/demos"]);
  }
  buildRelatedDocs() {
    return RELATED_DOC_HREFS.map((href, i) => ({
      href,
      title: this._transloco.translate(`smartEnrollDemos.deletePerson.relatedDocs.${i}.title`),
      description: this._transloco.translate(`smartEnrollDemos.deletePerson.relatedDocs.${i}.description`),
      badge: this._transloco.translate(`smartEnrollDemos.deletePerson.relatedDocs.${i}.badge`),
      badgeMuted: RELATED_DOC_BADGE_MUTED[i]
    }));
  }
  static {
    this.\u0275fac = function DeletePersonDemoComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DeletePersonDemoComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DeletePersonDemoComponent, selectors: [["app-delete-person-demo"]], decls: 11, vars: 8, consts: [["variant", "danger", 3, "confirmed", "cancelled", "open", "title", "description", "confirmLabel"], [3, "eyebrow", "title", "subtitle", "chipLabel", "chipValue"], [1, "mb-8"], [1, "h-60", "rounded-2xl", "bg-stone-200/70", "animate-pulse", "dark:bg-gray-800"], [1, "space-y-5"], [1, "flex", "flex-col", "items-center", "justify-center", "py-20", "gap-4"], ["mode", "delete", 3, "result"], [1, "mt-10", "rounded-xl", "border", "border-outline-variant/20", "bg-surface-container-low/50", "text-left", "max-w-3xl", "mx-auto", "w-full", "px-4", "py-3", "group"], [3, "items"], [1, "mb-2", "text-3xl", "font-black", "tracking-tight", "text-on-surface"], [1, "text-on-surface-variant"], [1, "space-y-5", 3, "ngSubmit"], ["number", "01", 3, "title", "help"], [1, "rounded-xl", "border", "border-outline-variant/20", "bg-surface-container-low/50", "p-4", "space-y-2", "text-sm", "text-on-surface-variant"], [3, "innerHTML"], [1, "rounded-xl", "border", "border-outline-variant/20", "bg-surface-container-low/50", "p-4", "space-y-3"], ["id", "del-person-label", 1, "block", "text-sm", "font-semibold", "text-on-surface"], [1, "text-error"], [1, "text-xs", "text-on-surface-variant"], ["labelId", "del-person-label", 3, "selectedIdChange", "items", "selectedId", "loading", "error"], [1, "text-sm", "text-on-surface-variant", "flex", "items-center", "gap-2"], [1, "text-sm", "text-error", "flex", "items-center", "gap-1"], [1, "space-y-3", "rounded-xl", "border", "border-outline-variant/20", "p-4"], [1, "text-sm", "font-semibold", "text-on-surface", "px-1"], [1, "flex", "items-start", "gap-3", "cursor-pointer"], ["type", "radio", "name", "del-mode", 1, "mt-1", 3, "change", "checked"], [1, "font-medium", "text-on-surface"], [1, "block", "text-xs", "text-on-surface-variant"], [1, "px-4", "py-3", "bg-error-container/20", "border", "border-error/20", "rounded-lg", "flex", "items-center", "gap-2", "text-sm", "text-error"], ["type", "submit", 1, "w-full", "py-3", "bg-error", "text-white", "font-bold", "rounded-lg", "shadow-primary", "hover:opacity-90", "active:scale-95", "transition-all", "disabled:opacity-50", 3, "disabled"], [1, "inline-block", "h-4", "w-4", "border-2", "border-primary", "border-t-transparent", "rounded-full", "animate-spin"], [1, "material-symbols-outlined", "text-sm"], ["id", "del-col-label", 1, "block", "text-sm", "font-semibold", "text-on-surface", "mb-1.5"], [1, "mb-2", "text-sm", "text-error", "flex", "items-center", "gap-1.5"], ["labelId", "del-col-label", 3, "selectedCodeChange", "items", "selectedCode", "loading"], [1, "w-12", "h-12", "border-2", "border-primary", "border-t-transparent", "rounded-full", "animate-spin"], [1, "text-on-surface", "font-semibold"], ["mode", "delete", 3, "enrollAnother", "backToDemos", "result"], [1, "rounded-2xl", "bg-surface-container-low", "border", "border-primary/20", "p-6"], [1, "flex", "items-center", "gap-3"], [1, "material-symbols-outlined", "text-primary", "text-3xl"], [1, "font-bold", "text-on-surface", "text-lg"], [1, "text-sm", "text-on-surface-variant", "mt-1"], [1, "rounded-xl", "border", "border-outline-variant/20", "bg-surface-container-low/50", "px-4", "py-3", "group"], [1, "cursor-pointer", "list-none", "font-bold", "text-sm", "text-on-surface-variant", "flex", "items-center", "justify-between", "gap-2"], [1, "material-symbols-outlined", "text-on-surface-variant/70", "group-open:rotate-180", "transition-transform", "text-lg"], [1, "mt-3", "text-[0.65rem]", "font-mono", "bg-surface-container-high/80", "rounded-lg", "p-3", "overflow-x-auto", "text-on-surface", "whitespace-pre-wrap"], [3, "secondary", "primary", "secondaryLabel", "primaryLabel", "primaryRouterLink"], [1, "cursor-pointer", "list-none", "font-bold", "text-sm", "text-primary", "flex", "items-center", "justify-between", "gap-2"], [1, "flex", "items-center", "gap-2"], [1, "material-symbols-outlined", "text-lg"], [1, "material-symbols-outlined", "text-on-surface-variant/70", "group-open:rotate-180", "transition-transform"], [1, "mt-4", "space-y-3", "text-sm", "text-on-surface-variant", "border-t", "border-outline-variant/15", "pt-4"], ["href", "https://docs.verifik.co/resources/persons/delete-a-person", "target", "_blank", "rel", "noopener noreferrer", 1, "text-primary", "underline", "underline-offset-2"], [1, "text-xs", "leading-relaxed", "font-mono"]], template: function DeletePersonDemoComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-demo-confirm-modal", 0);
        \u0275\u0275listener("confirmed", function DeletePersonDemoComponent_Template_app_demo_confirm_modal_confirmed_0_listener() {
          return ctx.performDelete();
        })("cancelled", function DeletePersonDemoComponent_Template_app_demo_confirm_modal_cancelled_0_listener() {
          return ctx.cancelConfirm();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(1, "app-demo-page-shell");
        \u0275\u0275template(2, DeletePersonDemoComponent_Conditional_2_Template, 5, 13, "app-demo-stage-hero", 1)(3, DeletePersonDemoComponent_Conditional_3_Template, 7, 2, "div", 2)(4, DeletePersonDemoComponent_Conditional_4_Template, 1, 0, "div", 3)(5, DeletePersonDemoComponent_Conditional_5_Template, 50, 48, "form", 4)(6, DeletePersonDemoComponent_Conditional_6_Template, 5, 3, "div", 5)(7, DeletePersonDemoComponent_Conditional_7_Template, 1, 1, "app-create-person-result", 6)(8, DeletePersonDemoComponent_Conditional_8_Template, 24, 17, "div", 4)(9, DeletePersonDemoComponent_Conditional_9_Template, 22, 15, "details", 7);
        \u0275\u0275element(10, "app-demo-related-docs-section", 8);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275property("open", ctx.confirmOpen)("title", ctx.confirmTitle)("description", ctx.confirmDescription)("confirmLabel", ctx.confirmLabel);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.step === "form" && ctx.authChecked ? 2 : 3);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.authChecked ? 4 : ctx.step === "form" ? 5 : ctx.step === "processing" ? 6 : ctx.hasPersonPayload ? 7 : 8);
        \u0275\u0275advance(5);
        \u0275\u0275conditional(ctx.showApiReference ? 9 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("items", ctx.relatedDocs);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      \u0275NgNoValidate,
      NgControlStatusGroup,
      NgForm,
      TranslocoModule,
      TranslocoPipe,
      DemoPageShellComponent,
      DemoStageHeroComponent,
      DemoStageCardComponent,
      DemoRelatedDocsSectionComponent,
      DemoConfirmModalComponent,
      DemoResultActionsComponent,
      CollectionSingleSelectComponent,
      CreatePersonResultComponent,
      PersonSingleSelectComponent
    ], styles: ['@charset "UTF-8";\n\n\n\n.smart-enroll-demos[_ngcontent-%COMP%] {\n  --color-surface: 250 250 249;\n  --color-surface-container-lowest: 255 255 255;\n  --color-surface-container-low: 255 255 255;\n  --color-surface-container: 245 245 244;\n  --color-surface-container-high: 231 229 228;\n  --color-surface-container-highest: 214 211 209;\n  --color-surface-bright: 255 255 255;\n  --color-surface-dim: 250 250 249;\n  --color-surface-variant: 231 229 228;\n  --color-surface-tint: 38 66 255;\n  --color-primary: 38 66 255;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 219 234 254;\n  --color-primary-container: 219 234 254;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 28 25 23;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 28 25 23;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 87 83 78;\n  --color-secondary-fixed: 245 245 244;\n  --color-secondary-fixed-dim: 231 229 228;\n  --color-secondary-container: 231 229 228;\n  --color-on-secondary: 28 25 23;\n  --color-on-secondary-fixed: 28 25 23;\n  --color-on-secondary-fixed-variant: 68 64 60;\n  --color-on-secondary-container: 68 64 60;\n  --color-tertiary: 13 148 136;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 153 246 228;\n  --color-tertiary-container: 204 251 241;\n  --color-on-tertiary: 255 255 255;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 19 78 74;\n  --color-background: 250 250 249;\n  --color-on-background: 28 25 23;\n  --color-on-surface: 28 25 23;\n  --color-on-surface-variant: 87 83 78;\n  --color-inverse-surface: 28 25 23;\n  --color-inverse-on-surface: 250 250 249;\n  --color-outline: 168 162 158;\n  --color-outline-variant: 214 211 209;\n  --color-error: 185 28 28;\n  --color-error-container: 254 226 226;\n  --color-on-error: 255 255 255;\n  --color-on-error-container: 127 29 29;\n  --frost: rgb(38 66 255 / 0.12);\n  --frost-variant: rgb(38 66 255 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(28 25 23 / 0.08);\n  --shadow-float: 0 16px 60px rgb(28 25 23 / 0.12);\n  --shadow-glow: 0 0 40px rgb(38 66 255 / 0.08);\n  --shadow-scan-line: 0 0 15px rgb(38 66 255 / 0.35);\n  --shadow-primary: 0 1px 2px rgb(38 66 255 / 0.12), 0 4px 14px rgb(38 66 255 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(38 66 255 / 0.12);\n  --bg-primary-gradient:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 38 66 255;\n  --utility-text-gradient-to: 26 47 153;\n  --utility-scanning-ring-outer: 38 66 255;\n  --utility-scanning-ring-inner: 26 47 153;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n  min-height: 100%;\n  width: 100%;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .material-symbols-outlined[_ngcontent-%COMP%] {\n  font-family: "Material Symbols Outlined", sans-serif;\n  font-weight: normal;\n  font-style: normal;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  font-variation-settings:\n    "FILL" 0,\n    "wght" 400,\n    "GRAD" 0,\n    "opsz" 24;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .glass-panel-dark[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.9);\n  backdrop-filter: blur(20px);\n  -webkit-backdrop-filter: blur(20px);\n  border-bottom: 1px solid rgb(var(--color-outline-variant)/0.35);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scan-line[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 28;\n  pointer-events: none;\n  width: 100%;\n  height: 2px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      rgb(var(--color-surface-tint)),\n      transparent);\n  box-shadow: var(--shadow-scan-line);\n  animation: _ngcontent-%COMP%_demoScanAnim 3s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_demoScanAnim {\n  0% {\n    top: 20%;\n    opacity: 0;\n  }\n  20% {\n    opacity: 1;\n  }\n  80% {\n    opacity: 1;\n  }\n  100% {\n    top: 80%;\n    opacity: 0;\n  }\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tl[_ngcontent-%COMP%], \n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tr[_ngcontent-%COMP%], \n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-bl[_ngcontent-%COMP%], \n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-br[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 30;\n  pointer-events: none;\n  width: 2rem;\n  height: 2rem;\n  border-color: rgb(var(--color-surface-tint));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tl[_ngcontent-%COMP%] {\n  top: 1.5rem;\n  left: 1.5rem;\n  border-top: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tr[_ngcontent-%COMP%] {\n  top: 1.5rem;\n  right: 1.5rem;\n  border-top: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-bl[_ngcontent-%COMP%] {\n  bottom: 1.5rem;\n  left: 1.5rem;\n  border-bottom: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-br[_ngcontent-%COMP%] {\n  bottom: 1.5rem;\n  right: 1.5rem;\n  border-bottom: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .blueprint-grid[_ngcontent-%COMP%] {\n  background-image: radial-gradient(rgb(var(--color-primary)/0.45) 0.5px, transparent 0.5px);\n  background-size: 20px 20px;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-primary-cta[_ngcontent-%COMP%] {\n  background: var(--utility-primary-cta);\n  color: rgb(var(--utility-primary-cta-color));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgba(28, 25, 23, 0.08);\n  background-color: rgb(28, 25, 23);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(255, 255, 255);\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.06);\n  text-decoration: none;\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(41, 37, 36);\n  border-color: rgba(28, 25, 23, 0.12);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary.demo-btn-inline[_ngcontent-%COMP%] {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(231, 229, 228);\n  background-color: rgb(255, 255, 255);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(28, 25, 23);\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(250, 250, 249);\n  border-color: rgb(214, 211, 209);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary.demo-btn-inline[_ngcontent-%COMP%] {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .shadow-primary[_ngcontent-%COMP%] {\n  box-shadow: var(--shadow-primary);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .shadow-ring-frost[_ngcontent-%COMP%] {\n  box-shadow: var(--shadow-ring-frost);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .shadow-ambient[_ngcontent-%COMP%] {\n  box-shadow: var(--shadow-ambient);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-frost[_ngcontent-%COMP%] {\n  border-color: var(--frost);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanning-ring[_ngcontent-%COMP%] {\n  box-shadow: 0 0 20px 2px rgb(var(--utility-scanning-ring-outer)/0.25), inset 0 0 20px 2px rgb(var(--utility-scanning-ring-inner)/0.15);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container-low[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container-high[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container-lowest[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container-lowest));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-error-container\\/20[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-error-container)/0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-on-surface[_ngcontent-%COMP%] {\n  color: rgb(var(--color-on-surface));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-on-surface-variant[_ngcontent-%COMP%] {\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-on-primary-container[_ngcontent-%COMP%] {\n  color: rgb(var(--color-on-primary-container));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-primary[_ngcontent-%COMP%] {\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-error[_ngcontent-%COMP%] {\n  color: rgb(var(--color-error));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/20[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/30[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/15[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.15);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/10[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.1);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-error\\/20[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-error)/0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-error[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-error));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .placeholder-on-surface-variant\\/50[_ngcontent-%COMP%]::placeholder {\n  color: rgb(var(--color-on-surface-variant)/0.5);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .hover\\:bg-surface-container[_ngcontent-%COMP%]:hover {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .focus\\:border-primary\\/60[_ngcontent-%COMP%]:focus {\n  border-color: rgb(var(--color-primary)/0.6);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .hover\\:border-primary\\/40[_ngcontent-%COMP%]:hover {\n  border-color: rgb(var(--color-primary)/0.4);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .ring-primary-20[_ngcontent-%COMP%] {\n  box-shadow: 0 0 0 4px rgba(38, 66, 255, 0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-primary-10[_ngcontent-%COMP%] {\n  background: rgba(38, 66, 255, 0.06);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .selected-liveness[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n  background: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle[_ngcontent-%COMP%]:hover {\n  border-color: rgb(var(--color-outline-variant)/0.5);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle--on[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__icon[_ngcontent-%COMP%] {\n  background: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__icon--on[_ngcontent-%COMP%] {\n  background: rgb(var(--color-primary)/0.15);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  border-radius: 9999px;\n  padding: 0.125rem 0.5rem;\n  font-size: 0.625rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage--encrypt[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.15);\n  color: rgb(180, 83, 9);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage--decrypt[_ngcontent-%COMP%] {\n  background: rgb(var(--color-primary)/0.12);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__track[_ngcontent-%COMP%] {\n  background: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__track--on[_ngcontent-%COMP%] {\n  background: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-callout[_ngcontent-%COMP%] {\n  border: 1px solid rgb(var(--color-outline-variant)/0.25);\n  background: rgb(var(--color-surface-container-low));\n  border-radius: 0.75rem;\n  padding: 0.875rem 1rem;\n  font-size: 0.8125rem;\n  line-height: 1.5;\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .selected-tolerance[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-primary)/0.5);\n  background: rgb(var(--color-primary)/0.08);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%] {\n  --slider-track-size: 0.5rem;\n  --slider-thumb-size: 1.125rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: rgb(214 211 209);\n  --slider-fill-color: rgb(var(--color-primary));\n  --slider-thumb-color: var(--slider-fill-color);\n  --slider-direction: to right;\n  --slider-progress: calc(progress(var(--control-value, 0.65), var(--attr-min, 0.5), var(--attr-max, 0.75)) * 100%);\n  appearance: none;\n  width: 100%;\n  height: 2rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  accent-color: var(--slider-fill-color);\n  cursor: pointer;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]:dir(rtl) {\n  --slider-direction: to left;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.375rem;\n}\n@supports not (opacity: progress(1, 0, 100)) {\n  .smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%] {\n    --slider-progress: calc( ((var(--control-value, 0.65) - var(--attr-min, 0.5)) / max(var(--attr-max, 0.75) - var(--attr-min, 0.5), 0.0001)) * 100% );\n  }\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-webkit-slider-runnable-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress),\n      var(--slider-track-color) var(--slider-progress));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-moz-range-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-moz-range-progress {\n  height: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-moz-range-thumb {\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 2.75rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(214, 211, 209);\n  background-color: rgba(250, 250, 249, 0.75);\n  padding: 0.625rem 0.875rem;\n  font-size: 1rem;\n  line-height: 1.4;\n  color: rgb(28, 25, 23);\n  transition:\n    border-color 150ms ease,\n    background-color 150ms ease,\n    box-shadow 150ms ease;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]::placeholder {\n  color: rgb(120, 113, 108);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:focus-visible {\n  outline: none;\n  border-color: rgb(37, 99, 235);\n  background-color: rgb(255, 255, 255);\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:user-invalid {\n  border-color: rgb(185, 28, 28);\n  background-color: rgba(254, 242, 242, 0.65);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%] {\n  --color-surface: 15 23 42;\n  --color-surface-container-lowest: 2 6 23;\n  --color-surface-container-low: 15 23 42;\n  --color-surface-container: 30 41 59;\n  --color-surface-container-high: 51 65 85;\n  --color-surface-container-highest: 71 85 105;\n  --color-surface-bright: 30 41 59;\n  --color-surface-dim: 2 6 23;\n  --color-surface-variant: 51 65 85;\n  --color-surface-tint: 37 99 235;\n  --color-primary: 96 165 250;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 191 219 254;\n  --color-primary-container: 37 99 235;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 15 23 42;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 248 250 252;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 148 163 184;\n  --color-secondary-fixed: 226 232 240;\n  --color-secondary-fixed-dim: 148 163 184;\n  --color-secondary-container: 51 65 85;\n  --color-on-secondary: 248 250 252;\n  --color-on-secondary-fixed: 15 23 42;\n  --color-on-secondary-fixed-variant: 51 65 85;\n  --color-on-secondary-container: 203 213 225;\n  --color-tertiary: 45 212 191;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 94 234 212;\n  --color-tertiary-container: 13 148 136;\n  --color-on-tertiary: 4 47 46;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 248 250 252;\n  --color-background: 15 23 42;\n  --color-on-background: 248 250 252;\n  --color-on-surface: 248 250 252;\n  --color-on-surface-variant: 148 163 184;\n  --color-inverse-surface: 248 250 252;\n  --color-inverse-on-surface: 15 23 42;\n  --color-outline: 100 116 139;\n  --color-outline-variant: 51 65 85;\n  --color-error: 252 165 165;\n  --color-error-container: 127 29 29;\n  --color-on-error: 127 29 29;\n  --color-on-error-container: 254 226 226;\n  --frost: rgb(96 165 250 / 0.12);\n  --frost-variant: rgb(96 165 250 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(2 6 23 / 0.35);\n  --shadow-float: 0 16px 60px rgb(2 6 23 / 0.45);\n  --shadow-glow: 0 0 40px rgb(37 99 235 / 0.1);\n  --shadow-scan-line: 0 0 15px rgb(96 165 250 / 0.4);\n  --shadow-primary: 0 1px 2px rgb(37 99 235 / 0.12), 0 4px 14px rgb(37 99 235 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(96 165 250 / 0.12);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 96 165 250;\n  --utility-text-gradient-to: 37 99 235;\n  --utility-scanning-ring-outer: 96 165 250;\n  --utility-scanning-ring-inner: 37 99 235;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .glass-panel-dark[_ngcontent-%COMP%] {\n  background: rgb(var(--color-surface-container)/0.85);\n  border-bottom-color: rgb(var(--color-outline-variant)/0.35);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%] {\n  border-color: rgba(255, 255, 255, 0.1);\n  background-color: rgb(248, 250, 252);\n  color: rgb(15, 23, 42);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(226, 232, 240);\n  border-color: rgba(255, 255, 255, 0.15);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant));\n  background-color: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface));\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(var(--color-surface-container-high));\n  border-color: rgb(var(--color-outline));\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage--encrypt[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.12);\n  color: rgb(251, 191, 36);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   input[type=date][_ngcontent-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   input[type=date][_ngcontent-%COMP%]::-webkit-calendar-picker-indicator {\n  cursor: pointer;\n  opacity: 0.85;\n  filter: invert(1);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%] {\n  --slider-track-color: rgb(51 65 85);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%] {\n  border-color: rgb(55, 65, 81);\n  background-color: rgba(31, 41, 55, 0.7);\n  color: rgb(249, 250, 251);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]::placeholder {\n  color: rgb(156, 163, 175);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:focus-visible {\n  border-color: rgb(96, 165, 250);\n  background-color: rgb(17, 24, 39);\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.22);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:user-invalid {\n  border-color: rgb(248, 113, 113);\n  background-color: rgba(127, 29, 29, 0.25);\n}\n.smart-enroll-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%], \n.human-authn-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%] {\n  transition: all 0.3s;\n}\n.smart-enroll-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover, \n.human-authn-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(255, 255, 255, 0.02);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover, \n.dark[_ngcontent-%COMP%]   .human-authn-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(30, 41, 59, 0.5);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n/*# sourceMappingURL=_demos-theme.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DeletePersonDemoComponent, [{
    type: Component,
    args: [{ selector: "app-delete-person-demo", standalone: true, imports: [
      CommonModule,
      FormsModule,
      TranslocoModule,
      DemoPageShellComponent,
      DemoStageHeroComponent,
      DemoStageCardComponent,
      DemoRelatedDocsSectionComponent,
      DemoConfirmModalComponent,
      DemoResultActionsComponent,
      CollectionSingleSelectComponent,
      CreatePersonResultComponent,
      PersonSingleSelectComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<app-demo-confirm-modal
    [open]="confirmOpen"
    [title]="confirmTitle"
    [description]="confirmDescription"
    [confirmLabel]="confirmLabel"
    variant="danger"
    (confirmed)="performDelete()"
    (cancelled)="cancelConfirm()"
/>

<app-demo-page-shell>
    @if (step === 'form' && authChecked) {
        <app-demo-stage-hero
            [eyebrow]="'smartEnrollDemos.demoStage.manage' | transloco"
            [title]="'smartEnrollDemos.deletePerson.heroTitleForm' | transloco"
            [subtitle]="'smartEnrollDemos.deletePerson.heroSubtitleForm' | transloco"
            [chipLabel]="'smartEnrollDemos.demoStage.personTitle' | transloco"
            [chipValue]="selectedPersonChip"
        />
    } @else {
        <div class="mb-8">
            <h2 class="mb-2 text-3xl font-black tracking-tight text-on-surface">
                @if (step === 'result') {
                    {{ 'smartEnrollDemos.deletePerson.heroTitleResult' | transloco }}
                } @else {
                    {{ 'smartEnrollDemos.deletePerson.heroTitleForm' | transloco }}
                }
            </h2>
            <p class="text-on-surface-variant">
                @if (step === 'result') {
                    {{ 'smartEnrollDemos.deletePerson.heroSubtitleResult' | transloco }}
                } @else {
                    {{ 'smartEnrollDemos.deletePerson.heroSubtitleForm' | transloco }}
                }
            </p>
        </div>
    }

    @if (!authChecked) {
        <div class="h-60 rounded-2xl bg-stone-200/70 animate-pulse dark:bg-gray-800"></div>
    } @else if (step === 'form') {
        <form (ngSubmit)="handleSubmit()" class="space-y-5">
            <app-demo-stage-card
                number="01"
                [title]="'smartEnrollDemos.demoStage.personTitle' | transloco"
                [help]="'smartEnrollDemos.demoStage.deleteHelp' | transloco"
            >
            <div class="space-y-5">
            <div class="rounded-xl border border-outline-variant/20 bg-surface-container-low/50 p-4 space-y-2 text-sm text-on-surface-variant">
                <p [innerHTML]="'smartEnrollDemos.deletePerson.fullDeleteRich' | transloco"></p>
                <p [innerHTML]="'smartEnrollDemos.deletePerson.partialDeleteRich' | transloco"></p>
            </div>

            <div class="rounded-xl border border-outline-variant/20 bg-surface-container-low/50 p-4 space-y-3">
                <label class="block text-sm font-semibold text-on-surface" id="del-person-label">
                    {{ 'smartEnrollDemos.deletePerson.personLabel' | transloco }}
                    <span class="text-error">{{ 'smartEnrollDemos.common.requiredStar' | transloco }}</span>
                </label>
                <p class="text-xs text-on-surface-variant">{{ 'smartEnrollDemos.deletePerson.personHint' | transloco }}</p>
                <app-person-single-select
                    labelId="del-person-label"
                    [items]="personRows"
                    [selectedId]="selectedPersonId"
                    (selectedIdChange)="onPersonSelected($event)"
                    [loading]="personsLoading"
                    [error]="personsError"
                />
                @if (selectedPersonId?.trim() && loadingPersonDetail) {
                    <p class="text-sm text-on-surface-variant flex items-center gap-2">
                        <span class="inline-block h-4 w-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></span>
                        {{ 'smartEnrollDemos.deletePerson.loadingPersonCollections' | transloco }}
                    </p>
                }
                @if (loadPersonDetailError) {
                    <p class="text-sm text-error flex items-center gap-1">
                        <span class="material-symbols-outlined text-sm">error_outline</span>
                        {{ loadPersonDetailError }}
                    </p>
                }
            </div>

            <fieldset class="space-y-3 rounded-xl border border-outline-variant/20 p-4">
                <legend class="text-sm font-semibold text-on-surface px-1">{{ 'smartEnrollDemos.deletePerson.modeLegend' | transloco }}</legend>
                <label class="flex items-start gap-3 cursor-pointer">
                    <input
                        type="radio"
                        name="del-mode"
                        [checked]="mode === 'full'"
                        (change)="handleModeChange('full')"
                        class="mt-1"
                    />
                    <span>
                        <span class="font-medium text-on-surface">{{ 'smartEnrollDemos.deletePerson.modeFullTitle' | transloco }}</span>
                        <span class="block text-xs text-on-surface-variant">{{ 'smartEnrollDemos.deletePerson.modeFullHint' | transloco }}</span>
                    </span>
                </label>
                <label class="flex items-start gap-3 cursor-pointer">
                    <input
                        type="radio"
                        name="del-mode"
                        [checked]="mode === 'collection'"
                        (change)="handleModeChange('collection')"
                        class="mt-1"
                    />
                    <span>
                        <span class="font-medium text-on-surface">{{ 'smartEnrollDemos.deletePerson.modeCollectionTitle' | transloco }}</span>
                        <span class="block text-xs text-on-surface-variant">{{ 'smartEnrollDemos.deletePerson.modeCollectionHint' | transloco }}</span>
                    </span>
                </label>
            </fieldset>

            @if (mode === 'collection') {
                <div>
                    <label class="block text-sm font-semibold text-on-surface mb-1.5" id="del-col-label">
                        {{ 'smartEnrollDemos.deletePerson.collectionLabel' | transloco }}
                        <span class="text-error">{{ 'smartEnrollDemos.common.requiredStar' | transloco }}</span>
                    </label>
                    @if (collectionsError) {
                        <div class="mb-2 text-sm text-error flex items-center gap-1.5">
                            <span class="material-symbols-outlined text-sm">error_outline</span>
                            {{ collectionsError }}
                        </div>
                    }
                    <app-collection-single-select
                        labelId="del-col-label"
                        [items]="collectionsForPicker"
                        [selectedCode]="selectedCollectionCode"
                        (selectedCodeChange)="selectedCollectionCode = $event"
                        [loading]="collectionsLoading || loadingPersonDetail"
                    />
                </div>
            }

            @if (error) {
                <div class="px-4 py-3 bg-error-container/20 border border-error/20 rounded-lg flex items-center gap-2 text-sm text-error">
                    <span class="material-symbols-outlined text-sm">error_outline</span>
                    {{ error }}
                </div>
            }
            </div>
            </app-demo-stage-card>

            <button
                type="submit"
                [disabled]="
                    !selectedPersonId?.trim() ||
                    (mode === 'collection' &&
                        (!selectedCollectionCode?.trim() || loadingPersonDetail || !!loadPersonDetailError)) ||
                    collectionsLoading ||
                    personsLoading
                "
                class="w-full py-3 bg-error text-white font-bold rounded-lg shadow-primary hover:opacity-90 active:scale-95 transition-all disabled:opacity-50"
            >
                @if (mode === 'full') {
                    {{ 'smartEnrollDemos.deletePerson.submitFull' | transloco }}
                } @else {
                    {{ 'smartEnrollDemos.deletePerson.submitCollection' | transloco }}
                }
            </button>
        </form>
    } @else if (step === 'processing') {
        <div class="flex flex-col items-center justify-center py-20 gap-4">
            <div class="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p class="text-on-surface font-semibold">{{ 'smartEnrollDemos.deletePerson.processing' | transloco }}</p>
        </div>
    } @else if (hasPersonPayload) {
        <app-create-person-result
            mode="delete"
            [result]="result"
            (enrollAnother)="reset()"
            (backToDemos)="backToDemos()"
        />
    } @else {
        <div class="space-y-5">
            <div class="rounded-2xl bg-surface-container-low border border-primary/20 p-6">
                <div class="flex items-center gap-3">
                    <span class="material-symbols-outlined text-primary text-3xl">task_alt</span>
                    <div>
                        <p class="font-bold text-on-surface text-lg">{{ 'smartEnrollDemos.deletePerson.resultNoPersonDocTitle' | transloco }}</p>
                        <p class="text-sm text-on-surface-variant mt-1">{{ 'smartEnrollDemos.deletePerson.resultNoPersonDocBody' | transloco }}</p>
                    </div>
                </div>
            </div>
            <details class="rounded-xl border border-outline-variant/20 bg-surface-container-low/50 px-4 py-3 group">
                <summary class="cursor-pointer list-none font-bold text-sm text-on-surface-variant flex items-center justify-between gap-2">
                    <span>{{ 'smartEnrollDemos.personResult.rawDebug' | transloco }}</span>
                    <span class="material-symbols-outlined text-on-surface-variant/70 group-open:rotate-180 transition-transform text-lg">
                        expand_more
                    </span>
                </summary>
                <pre class="mt-3 text-[0.65rem] font-mono bg-surface-container-high/80 rounded-lg p-3 overflow-x-auto text-on-surface whitespace-pre-wrap">{{
                    redactedResultJson
                }}</pre>
            </details>
            <app-demo-result-actions
                [secondaryLabel]="'smartEnrollDemos.personResult.anotherAction' | transloco"
                [primaryLabel]="'smartEnrollDemos.common.backToDemos' | transloco"
                [primaryRouterLink]="null"
                (secondary)="reset()"
                (primary)="backToDemos()"
            />
        </div>
    }

    @if (showApiReference) {
        <details class="mt-10 rounded-xl border border-outline-variant/20 bg-surface-container-low/50 text-left max-w-3xl mx-auto w-full px-4 py-3 group">
            <summary class="cursor-pointer list-none font-bold text-sm text-primary flex items-center justify-between gap-2">
                <span class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-lg">menu_book</span>
                    {{ 'smartEnrollDemos.deletePerson.apiRefSummary' | transloco }}
                </span>
                <span class="material-symbols-outlined text-on-surface-variant/70 group-open:rotate-180 transition-transform">
                    expand_more
                </span>
            </summary>
            <div class="mt-4 space-y-3 text-sm text-on-surface-variant border-t border-outline-variant/15 pt-4">
                <p>
                    {{ 'smartEnrollDemos.deletePerson.apiRefOfficialDocs' | transloco }}
                    <a
                        href="https://docs.verifik.co/resources/persons/delete-a-person"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="text-primary underline underline-offset-2"
                    >
                        {{ 'smartEnrollDemos.deletePerson.apiRefLinkLabel' | transloco }}
                    </a>
                </p>
                <p class="text-xs leading-relaxed font-mono">
                    {{ 'smartEnrollDemos.deletePerson.apiRefEndpointLine' | transloco }}
                    <br />
                    {{ 'smartEnrollDemos.deletePerson.apiRefOptionalQuery' | transloco }}
                </p>
            </div>
        </details>
    }

    <app-demo-related-docs-section [items]="relatedDocs" />
</app-demo-page-shell>
`, styles: ['@charset "UTF-8";\n\n/* src/app/modules/smart-enroll/demos/styles/_demos-theme.scss */\n.smart-enroll-demos {\n  --color-surface: 250 250 249;\n  --color-surface-container-lowest: 255 255 255;\n  --color-surface-container-low: 255 255 255;\n  --color-surface-container: 245 245 244;\n  --color-surface-container-high: 231 229 228;\n  --color-surface-container-highest: 214 211 209;\n  --color-surface-bright: 255 255 255;\n  --color-surface-dim: 250 250 249;\n  --color-surface-variant: 231 229 228;\n  --color-surface-tint: 38 66 255;\n  --color-primary: 38 66 255;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 219 234 254;\n  --color-primary-container: 219 234 254;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 28 25 23;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 28 25 23;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 87 83 78;\n  --color-secondary-fixed: 245 245 244;\n  --color-secondary-fixed-dim: 231 229 228;\n  --color-secondary-container: 231 229 228;\n  --color-on-secondary: 28 25 23;\n  --color-on-secondary-fixed: 28 25 23;\n  --color-on-secondary-fixed-variant: 68 64 60;\n  --color-on-secondary-container: 68 64 60;\n  --color-tertiary: 13 148 136;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 153 246 228;\n  --color-tertiary-container: 204 251 241;\n  --color-on-tertiary: 255 255 255;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 19 78 74;\n  --color-background: 250 250 249;\n  --color-on-background: 28 25 23;\n  --color-on-surface: 28 25 23;\n  --color-on-surface-variant: 87 83 78;\n  --color-inverse-surface: 28 25 23;\n  --color-inverse-on-surface: 250 250 249;\n  --color-outline: 168 162 158;\n  --color-outline-variant: 214 211 209;\n  --color-error: 185 28 28;\n  --color-error-container: 254 226 226;\n  --color-on-error: 255 255 255;\n  --color-on-error-container: 127 29 29;\n  --frost: rgb(38 66 255 / 0.12);\n  --frost-variant: rgb(38 66 255 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(28 25 23 / 0.08);\n  --shadow-float: 0 16px 60px rgb(28 25 23 / 0.12);\n  --shadow-glow: 0 0 40px rgb(38 66 255 / 0.08);\n  --shadow-scan-line: 0 0 15px rgb(38 66 255 / 0.35);\n  --shadow-primary: 0 1px 2px rgb(38 66 255 / 0.12), 0 4px 14px rgb(38 66 255 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(38 66 255 / 0.12);\n  --bg-primary-gradient:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 38 66 255;\n  --utility-text-gradient-to: 26 47 153;\n  --utility-scanning-ring-outer: 38 66 255;\n  --utility-scanning-ring-inner: 26 47 153;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n  min-height: 100%;\n  width: 100%;\n}\n.smart-enroll-demos .material-symbols-outlined {\n  font-family: "Material Symbols Outlined", sans-serif;\n  font-weight: normal;\n  font-style: normal;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  font-variation-settings:\n    "FILL" 0,\n    "wght" 400,\n    "GRAD" 0,\n    "opsz" 24;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.smart-enroll-demos .glass-panel-dark {\n  background: rgba(255, 255, 255, 0.9);\n  backdrop-filter: blur(20px);\n  -webkit-backdrop-filter: blur(20px);\n  border-bottom: 1px solid rgb(var(--color-outline-variant)/0.35);\n}\n.smart-enroll-demos .scan-line {\n  position: absolute;\n  z-index: 28;\n  pointer-events: none;\n  width: 100%;\n  height: 2px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      rgb(var(--color-surface-tint)),\n      transparent);\n  box-shadow: var(--shadow-scan-line);\n  animation: demoScanAnim 3s linear infinite;\n}\n@keyframes demoScanAnim {\n  0% {\n    top: 20%;\n    opacity: 0;\n  }\n  20% {\n    opacity: 1;\n  }\n  80% {\n    opacity: 1;\n  }\n  100% {\n    top: 80%;\n    opacity: 0;\n  }\n}\n.smart-enroll-demos .scanner-corner-tl,\n.smart-enroll-demos .scanner-corner-tr,\n.smart-enroll-demos .scanner-corner-bl,\n.smart-enroll-demos .scanner-corner-br {\n  position: absolute;\n  z-index: 30;\n  pointer-events: none;\n  width: 2rem;\n  height: 2rem;\n  border-color: rgb(var(--color-surface-tint));\n}\n.smart-enroll-demos .scanner-corner-tl {\n  top: 1.5rem;\n  left: 1.5rem;\n  border-top: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos .scanner-corner-tr {\n  top: 1.5rem;\n  right: 1.5rem;\n  border-top: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos .scanner-corner-bl {\n  bottom: 1.5rem;\n  left: 1.5rem;\n  border-bottom: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos .scanner-corner-br {\n  bottom: 1.5rem;\n  right: 1.5rem;\n  border-bottom: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos .blueprint-grid {\n  background-image: radial-gradient(rgb(var(--color-primary)/0.45) 0.5px, transparent 0.5px);\n  background-size: 20px 20px;\n}\n.smart-enroll-demos .bg-primary-cta {\n  background: var(--utility-primary-cta);\n  color: rgb(var(--utility-primary-cta-color));\n}\n.smart-enroll-demos .demo-btn-primary {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgba(28, 25, 23, 0.08);\n  background-color: rgb(28, 25, 23);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(255, 255, 255);\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.06);\n  text-decoration: none;\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos .demo-btn-primary:hover:not(:disabled) {\n  background-color: rgb(41, 37, 36);\n  border-color: rgba(28, 25, 23, 0.12);\n}\n.smart-enroll-demos .demo-btn-primary:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos .demo-btn-primary:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos .demo-btn-primary.demo-btn-inline {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos .demo-btn-secondary {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(231, 229, 228);\n  background-color: rgb(255, 255, 255);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(28, 25, 23);\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos .demo-btn-secondary:hover:not(:disabled) {\n  background-color: rgb(250, 250, 249);\n  border-color: rgb(214, 211, 209);\n}\n.smart-enroll-demos .demo-btn-secondary:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos .demo-btn-secondary:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos .demo-btn-secondary.demo-btn-inline {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos .shadow-primary {\n  box-shadow: var(--shadow-primary);\n}\n.smart-enroll-demos .shadow-ring-frost {\n  box-shadow: var(--shadow-ring-frost);\n}\n.smart-enroll-demos .shadow-ambient {\n  box-shadow: var(--shadow-ambient);\n}\n.smart-enroll-demos .border-frost {\n  border-color: var(--frost);\n}\n.smart-enroll-demos .scanning-ring {\n  box-shadow: 0 0 20px 2px rgb(var(--utility-scanning-ring-outer)/0.25), inset 0 0 20px 2px rgb(var(--utility-scanning-ring-inner)/0.15);\n}\n.smart-enroll-demos .bg-surface {\n  background-color: rgb(var(--color-surface));\n}\n.smart-enroll-demos .bg-surface-container {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos .bg-surface-container-low {\n  background-color: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos .bg-surface-container-high {\n  background-color: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos .bg-surface-container-lowest {\n  background-color: rgb(var(--color-surface-container-lowest));\n}\n.smart-enroll-demos .bg-error-container\\/20 {\n  background-color: rgb(var(--color-error-container)/0.2);\n}\n.smart-enroll-demos .text-on-surface {\n  color: rgb(var(--color-on-surface));\n}\n.smart-enroll-demos .text-on-surface-variant {\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos .text-on-primary-container {\n  color: rgb(var(--color-on-primary-container));\n}\n.smart-enroll-demos .text-primary {\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos .text-error {\n  color: rgb(var(--color-error));\n}\n.smart-enroll-demos .border-outline-variant\\/20 {\n  border-color: rgb(var(--color-outline-variant)/0.2);\n}\n.smart-enroll-demos .border-outline-variant\\/30 {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n}\n.smart-enroll-demos .border-outline-variant\\/15 {\n  border-color: rgb(var(--color-outline-variant)/0.15);\n}\n.smart-enroll-demos .border-outline-variant\\/10 {\n  border-color: rgb(var(--color-outline-variant)/0.1);\n}\n.smart-enroll-demos .border-error\\/20 {\n  border-color: rgb(var(--color-error)/0.2);\n}\n.smart-enroll-demos .border-error {\n  border-color: rgb(var(--color-error));\n}\n.smart-enroll-demos .placeholder-on-surface-variant\\/50::placeholder {\n  color: rgb(var(--color-on-surface-variant)/0.5);\n}\n.smart-enroll-demos .hover\\:bg-surface-container:hover {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos .focus\\:border-primary\\/60:focus {\n  border-color: rgb(var(--color-primary)/0.6);\n}\n.smart-enroll-demos .hover\\:border-primary\\/40:hover {\n  border-color: rgb(var(--color-primary)/0.4);\n}\n.smart-enroll-demos .ring-primary-20 {\n  box-shadow: 0 0 0 4px rgba(38, 66, 255, 0.2);\n}\n.smart-enroll-demos .bg-primary-10 {\n  background: rgba(38, 66, 255, 0.06);\n}\n.smart-enroll-demos .selected-liveness {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos .human-id-liveness-toggle {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n  background: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos .human-id-liveness-toggle:hover {\n  border-color: rgb(var(--color-outline-variant)/0.5);\n}\n.smart-enroll-demos .human-id-liveness-toggle--on {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos .human-id-liveness-toggle__icon {\n  background: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos .human-id-liveness-toggle__icon--on {\n  background: rgb(var(--color-primary)/0.15);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos .human-id-liveness-toggle__stage {\n  display: inline-flex;\n  align-items: center;\n  border-radius: 9999px;\n  padding: 0.125rem 0.5rem;\n  font-size: 0.625rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.smart-enroll-demos .human-id-liveness-toggle__stage--encrypt {\n  background: rgba(245, 158, 11, 0.15);\n  color: rgb(180, 83, 9);\n}\n.smart-enroll-demos .human-id-liveness-toggle__stage--decrypt {\n  background: rgb(var(--color-primary)/0.12);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos .human-id-liveness-toggle__track {\n  background: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos .human-id-liveness-toggle__track--on {\n  background: rgb(var(--color-primary));\n}\n.smart-enroll-demos .human-id-liveness-callout {\n  border: 1px solid rgb(var(--color-outline-variant)/0.25);\n  background: rgb(var(--color-surface-container-low));\n  border-radius: 0.75rem;\n  padding: 0.875rem 1rem;\n  font-size: 0.8125rem;\n  line-height: 1.5;\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos .selected-tolerance {\n  border-color: rgb(var(--color-primary)/0.5);\n  background: rgb(var(--color-primary)/0.08);\n}\n.smart-enroll-demos .demo-range-input {\n  --slider-track-size: 0.5rem;\n  --slider-thumb-size: 1.125rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: rgb(214 211 209);\n  --slider-fill-color: rgb(var(--color-primary));\n  --slider-thumb-color: var(--slider-fill-color);\n  --slider-direction: to right;\n  --slider-progress: calc(progress(var(--control-value, 0.65), var(--attr-min, 0.5), var(--attr-max, 0.75)) * 100%);\n  appearance: none;\n  width: 100%;\n  height: 2rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  accent-color: var(--slider-fill-color);\n  cursor: pointer;\n}\n.smart-enroll-demos .demo-range-input:dir(rtl) {\n  --slider-direction: to left;\n}\n.smart-enroll-demos .demo-range-input:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.375rem;\n}\n@supports not (opacity: progress(1, 0, 100)) {\n  .smart-enroll-demos .demo-range-input {\n    --slider-progress: calc( ((var(--control-value, 0.65) - var(--attr-min, 0.5)) / max(var(--attr-max, 0.75) - var(--attr-min, 0.5), 0.0001)) * 100% );\n  }\n}\n.smart-enroll-demos .demo-range-input::-webkit-slider-runnable-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress),\n      var(--slider-track-color) var(--slider-progress));\n}\n.smart-enroll-demos .demo-range-input::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos .demo-range-input::-moz-range-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.smart-enroll-demos .demo-range-input::-moz-range-progress {\n  height: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.smart-enroll-demos .demo-range-input::-moz-range-thumb {\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos .demo-input {\n  width: 100%;\n  min-height: 2.75rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(214, 211, 209);\n  background-color: rgba(250, 250, 249, 0.75);\n  padding: 0.625rem 0.875rem;\n  font-size: 1rem;\n  line-height: 1.4;\n  color: rgb(28, 25, 23);\n  transition:\n    border-color 150ms ease,\n    background-color 150ms ease,\n    box-shadow 150ms ease;\n}\n.smart-enroll-demos .demo-input::placeholder {\n  color: rgb(120, 113, 108);\n}\n.smart-enroll-demos .demo-input:focus-visible {\n  outline: none;\n  border-color: rgb(37, 99, 235);\n  background-color: rgb(255, 255, 255);\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);\n}\n.smart-enroll-demos .demo-input:user-invalid {\n  border-color: rgb(185, 28, 28);\n  background-color: rgba(254, 242, 242, 0.65);\n}\n.dark .smart-enroll-demos {\n  --color-surface: 15 23 42;\n  --color-surface-container-lowest: 2 6 23;\n  --color-surface-container-low: 15 23 42;\n  --color-surface-container: 30 41 59;\n  --color-surface-container-high: 51 65 85;\n  --color-surface-container-highest: 71 85 105;\n  --color-surface-bright: 30 41 59;\n  --color-surface-dim: 2 6 23;\n  --color-surface-variant: 51 65 85;\n  --color-surface-tint: 37 99 235;\n  --color-primary: 96 165 250;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 191 219 254;\n  --color-primary-container: 37 99 235;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 15 23 42;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 248 250 252;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 148 163 184;\n  --color-secondary-fixed: 226 232 240;\n  --color-secondary-fixed-dim: 148 163 184;\n  --color-secondary-container: 51 65 85;\n  --color-on-secondary: 248 250 252;\n  --color-on-secondary-fixed: 15 23 42;\n  --color-on-secondary-fixed-variant: 51 65 85;\n  --color-on-secondary-container: 203 213 225;\n  --color-tertiary: 45 212 191;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 94 234 212;\n  --color-tertiary-container: 13 148 136;\n  --color-on-tertiary: 4 47 46;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 248 250 252;\n  --color-background: 15 23 42;\n  --color-on-background: 248 250 252;\n  --color-on-surface: 248 250 252;\n  --color-on-surface-variant: 148 163 184;\n  --color-inverse-surface: 248 250 252;\n  --color-inverse-on-surface: 15 23 42;\n  --color-outline: 100 116 139;\n  --color-outline-variant: 51 65 85;\n  --color-error: 252 165 165;\n  --color-error-container: 127 29 29;\n  --color-on-error: 127 29 29;\n  --color-on-error-container: 254 226 226;\n  --frost: rgb(96 165 250 / 0.12);\n  --frost-variant: rgb(96 165 250 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(2 6 23 / 0.35);\n  --shadow-float: 0 16px 60px rgb(2 6 23 / 0.45);\n  --shadow-glow: 0 0 40px rgb(37 99 235 / 0.1);\n  --shadow-scan-line: 0 0 15px rgb(96 165 250 / 0.4);\n  --shadow-primary: 0 1px 2px rgb(37 99 235 / 0.12), 0 4px 14px rgb(37 99 235 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(96 165 250 / 0.12);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 96 165 250;\n  --utility-text-gradient-to: 37 99 235;\n  --utility-scanning-ring-outer: 96 165 250;\n  --utility-scanning-ring-inner: 37 99 235;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n}\n.dark .smart-enroll-demos .glass-panel-dark {\n  background: rgb(var(--color-surface-container)/0.85);\n  border-bottom-color: rgb(var(--color-outline-variant)/0.35);\n}\n.dark .smart-enroll-demos .demo-btn-primary {\n  border-color: rgba(255, 255, 255, 0.1);\n  background-color: rgb(248, 250, 252);\n  color: rgb(15, 23, 42);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);\n}\n.dark .smart-enroll-demos .demo-btn-primary:hover:not(:disabled) {\n  background-color: rgb(226, 232, 240);\n  border-color: rgba(255, 255, 255, 0.15);\n}\n.dark .smart-enroll-demos .demo-btn-secondary {\n  border-color: rgb(var(--color-outline-variant));\n  background-color: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface));\n}\n.dark .smart-enroll-demos .demo-btn-secondary:hover:not(:disabled) {\n  background-color: rgb(var(--color-surface-container-high));\n  border-color: rgb(var(--color-outline));\n}\n.dark .smart-enroll-demos .human-id-liveness-toggle__stage--encrypt {\n  background: rgba(245, 158, 11, 0.12);\n  color: rgb(251, 191, 36);\n}\n.dark .smart-enroll-demos input[type=date] {\n  color-scheme: dark;\n}\n.dark .smart-enroll-demos input[type=date]::-webkit-calendar-picker-indicator {\n  cursor: pointer;\n  opacity: 0.85;\n  filter: invert(1);\n}\n.dark .smart-enroll-demos .demo-range-input {\n  --slider-track-color: rgb(51 65 85);\n}\n.dark .smart-enroll-demos .demo-input {\n  border-color: rgb(55, 65, 81);\n  background-color: rgba(31, 41, 55, 0.7);\n  color: rgb(249, 250, 251);\n}\n.dark .smart-enroll-demos .demo-input::placeholder {\n  color: rgb(156, 163, 175);\n}\n.dark .smart-enroll-demos .demo-input:focus-visible {\n  border-color: rgb(96, 165, 250);\n  background-color: rgb(17, 24, 39);\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.22);\n}\n.dark .smart-enroll-demos .demo-input:user-invalid {\n  border-color: rgb(248, 113, 113);\n  background-color: rgba(127, 29, 29, 0.25);\n}\n.smart-enroll-demos-hub .demo-card,\n.human-authn-demos-hub .demo-card {\n  transition: all 0.3s;\n}\n.smart-enroll-demos-hub .demo-card:hover,\n.human-authn-demos-hub .demo-card:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(255, 255, 255, 0.02);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n.dark .smart-enroll-demos-hub .demo-card:hover,\n.dark .human-authn-demos-hub .demo-card:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(30, 41, 59, 0.5);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n/*# sourceMappingURL=_demos-theme.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DeletePersonDemoComponent, { className: "DeletePersonDemoComponent", filePath: "src/app/modules/smart-enroll/demos/pages/delete-person/delete-person-demo.component.ts", lineNumber: 96 });
})();
export {
  DeletePersonDemoComponent
};
//# sourceMappingURL=chunk-RVXM2JWF.js.map
