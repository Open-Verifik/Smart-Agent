import {
  getVerifikDocsTopicUrl
} from "./chunk-SXAORLFX.js";
import {
  MatTooltip,
  MatTooltipModule
} from "./chunk-RSNAJTRJ.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-KPJIDDLL.js";
import {
  TranslocoModule,
  TranslocoService,
  toSignal
} from "./chunk-MTVFKSFA.js";
import {
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  NgClass,
  computed,
  inject,
  input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-ZLFIHVQ6.js";

// src/app/shared/components/docs-link/verifik-docs-link.component.ts
function VerifikDocsLinkComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "mat-icon", 2);
    \u0275\u0275text(3, " arrow_outward ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.labelText());
  }
}
var VerifikDocsLinkComponent = class _VerifikDocsLinkComponent {
  constructor() {
    this._transloco = inject(TranslocoService);
    this._activeLang = toSignal(this._transloco.langChanges$, {
      initialValue: this._transloco.getActiveLang() || "en"
    });
    this.topic = input.required();
    this.variant = input("pill");
    this.labelKey = input("docsLink.label");
    this.tooltipKey = input("");
    this.href = computed(() => getVerifikDocsTopicUrl(this.topic(), this._activeLang()));
    this.labelText = computed(() => {
      const key = this.labelKey();
      const translated = this._transloco.translate(key);
      return translated && translated !== key ? translated : "Docs";
    });
    this.tooltipText = computed(() => {
      const key = this.tooltipKey() || `docsLink.topics.${this.topic()}`;
      const translated = this._transloco.translate(key);
      if (translated && translated !== key)
        return translated;
      const fallback = this._transloco.translate("docsLink.defaultTooltip");
      return fallback && fallback !== "docsLink.defaultTooltip" ? fallback : "Read documentation";
    });
    this.ariaLabel = computed(() => `${this.tooltipText()} (${this.labelText()})`);
    this.variantClasses = computed(() => {
      switch (this.variant()) {
        case "icon":
          return "h-6 w-6 justify-center rounded-full border border-zinc-200/90 bg-zinc-50 text-zinc-500 hover:border-zinc-300 hover:bg-white hover:text-zinc-900 dark:border-zinc-700/80 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-100";
        case "inline":
          return "gap-1 rounded-md px-1 py-0.5 text-[11px] font-medium text-zinc-500 underline-offset-2 hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-100";
        case "pill":
        default:
          return "gap-1 rounded-full border border-zinc-200/90 bg-zinc-50/90 px-2 py-0.5 text-[11px] font-medium text-zinc-600 hover:border-zinc-300 hover:bg-white hover:text-zinc-900 dark:border-zinc-700/80 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-100";
      }
    });
    this.iconClasses = computed(() => {
      if (this.variant() === "icon")
        return "!h-3.5 !w-3.5 !text-[14px]";
      return "!h-3 !w-3 !text-[13px] text-zinc-400 transition-colors group-hover/docs:text-zinc-700 dark:text-zinc-500 dark:group-hover/docs:text-zinc-200";
    });
  }
  static {
    this.\u0275fac = function VerifikDocsLinkComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _VerifikDocsLinkComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VerifikDocsLinkComponent, selectors: [["verifik-docs-link"]], inputs: { topic: [1, "topic"], variant: [1, "variant"], labelKey: [1, "labelKey"], tooltipKey: [1, "tooltipKey"] }, decls: 4, vars: 6, consts: [["target", "_blank", "rel", "noopener noreferrer", 1, "group/docs", "inline-flex", "shrink-0", "items-center", "transition-colors", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "focus-visible:ring-offset-1", "dark:focus-visible:ring-zinc-100", 3, "click", "href", "matTooltip", "ngClass"], ["aria-hidden", "true", 1, "shrink-0", 3, "ngClass"], ["aria-hidden", "true", 1, "!h-3", "!w-3", "!text-[12px]", "opacity-60", "transition-transform", "duration-150", "group-hover/docs:translate-x-0.5", "group-hover/docs:-translate-y-0.5", "group-hover/docs:opacity-100"]], template: function VerifikDocsLinkComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "a", 0);
        \u0275\u0275listener("click", function VerifikDocsLinkComponent_Template_a_click_0_listener($event) {
          return $event.stopPropagation();
        });
        \u0275\u0275elementStart(1, "mat-icon", 1);
        \u0275\u0275text(2, " menu_book ");
        \u0275\u0275elementEnd();
        \u0275\u0275template(3, VerifikDocsLinkComponent_Conditional_3_Template, 4, 1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275property("href", ctx.href(), \u0275\u0275sanitizeUrl)("matTooltip", ctx.tooltipText())("ngClass", ctx.variantClasses());
        \u0275\u0275attribute("aria-label", ctx.ariaLabel());
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.iconClasses());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.variant() !== "icon" ? 3 : -1);
      }
    }, dependencies: [CommonModule, NgClass, MatIconModule, MatIcon, MatTooltipModule, MatTooltip, TranslocoModule], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VerifikDocsLinkComponent, [{
    type: Component,
    args: [{
      selector: "verifik-docs-link",
      standalone: true,
      imports: [CommonModule, MatIconModule, MatTooltipModule, TranslocoModule],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `
        <a
            [href]="href()"
            target="_blank"
            rel="noopener noreferrer"
            (click)="$event.stopPropagation()"
            [matTooltip]="tooltipText()"
            [attr.aria-label]="ariaLabel()"
            class="group/docs inline-flex shrink-0 items-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-1 dark:focus-visible:ring-zinc-100"
            [ngClass]="variantClasses()"
        >
            <mat-icon
                aria-hidden="true"
                class="shrink-0"
                [ngClass]="iconClasses()"
            >
                menu_book
            </mat-icon>
            @if (variant() !== 'icon') {
                <span>{{ labelText() }}</span>
                <mat-icon
                    aria-hidden="true"
                    class="!h-3 !w-3 !text-[12px] opacity-60 transition-transform duration-150 group-hover/docs:translate-x-0.5 group-hover/docs:-translate-y-0.5 group-hover/docs:opacity-100"
                >
                    arrow_outward
                </mat-icon>
            }
        </a>
    `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VerifikDocsLinkComponent, { className: "VerifikDocsLinkComponent", filePath: "src/app/shared/components/docs-link/verifik-docs-link.component.ts", lineNumber: 46 });
})();

export {
  VerifikDocsLinkComponent
};
//# sourceMappingURL=chunk-CN2JL6SO.js.map
