import {
  ReportPreviewComponent
} from "./chunk-QL3WMLJW.js";
import {
  THEME_SECTION_TYPE,
  ensureVerificationSample,
  extractReportThemeConfig,
  normalizeReportThemeId,
  templateLayerZ
} from "./chunk-PYCM5CCH.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-KPJIDDLL.js";
import {
  CommonModule,
  Component,
  computed,
  effect,
  input,
  setClassMetadata,
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryAdvance,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵviewQuerySignal
} from "./chunk-ZLFIHVQ6.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-batch/batch-config-steps.util.ts
function batchStepFeatureId(step) {
  if (!step?.appFeature)
    return void 0;
  return typeof step.appFeature === "object" ? step.appFeature._id : step.appFeature;
}
function batchStepLabel(step) {
  const feature = step.appFeature;
  if (typeof feature === "object" && feature) {
    return (feature.nameES || feature.name || feature.code || "").trim() || `Paso ${step.sequence}`;
  }
  return `Paso ${step.sequence}`;
}
function orderedBatchSteps(steps) {
  return [...steps ?? []].filter((step) => step.enabled !== false).sort((a, b) => a.sequence - b.sequence);
}

// src/app/modules/smart-batch/report-theme/report-theme.starters.ts
var SHEET_WIDTH = 794;
var MARGIN_X = 28;
var CONTENT_WIDTH = SHEET_WIDTH - MARGIN_X * 2;
var SAFE_BOTTOM = 1088;
var stack = (page, rows, startY = 18) => {
  let y = startY;
  return rows.map((row) => {
    const spec = { kind: row.kind, page, y, height: row.height };
    y += row.height + 12;
    return spec;
  });
};
var STARTER_FRAMES = {
  premium_dark: [
    ...stack(0, [
      { kind: "coverPage", height: 132 },
      { kind: "scoreGauge", height: 242 },
      { kind: "categoryBreakdown", height: 326 },
      { kind: "findings", height: 318 }
    ]),
    ...stack(1, [
      { kind: "checkTable", height: 618 },
      { kind: "sources", height: 400 }
    ])
  ],
  light_cards: [
    ...stack(0, [
      { kind: "coverPage", height: 46 },
      { kind: "scoreGauge", height: 342 },
      { kind: "categoryBreakdown", height: 248 },
      { kind: "findings", height: 340 }
    ]),
    ...stack(1, [
      { kind: "checkTable", height: 580 },
      { kind: "sources", height: 380 }
    ])
  ],
  editorial: [
    ...stack(0, [
      { kind: "coverPage", height: 248 },
      { kind: "scoreGauge", height: 228 },
      { kind: "categoryBreakdown", height: 292 },
      { kind: "findings", height: 168 }
    ]),
    ...stack(1, [
      { kind: "checkTable", height: 520 },
      { kind: "sources", height: 300 }
    ])
  ],
  dashboard: [
    ...stack(0, [
      { kind: "coverPage", height: 92 },
      { kind: "scoreGauge", height: 196 },
      { kind: "categoryBreakdown", height: 430 },
      { kind: "findings", height: 210 }
    ]),
    ...stack(1, [
      { kind: "checkTable", height: 520 },
      { kind: "sources", height: 300 }
    ])
  ]
};
var blockId = (kind) => `theme-${kind}`;
var themeBlockSection = (kind, frame, config) => ({
  id: blockId(kind),
  type: THEME_SECTION_TYPE[kind],
  order: 0,
  label: kind,
  layerName: kind,
  dataPath: "verificationScore",
  config: __spreadValues({
    showWeights: config?.showWeights !== false,
    showDeductions: config?.showDeductions !== false,
    showFields: config?.showFields !== false
  }, config?.eyebrow ? { eyebrow: config.eyebrow } : {}),
  style: { backgroundColor: "transparent", padding: "0", zIndex: 4 },
  frame
});
var starterSections = (theme) => STARTER_FRAMES[theme].map((spec, order) => __spreadProps(__spreadValues({}, themeBlockSection(spec.kind, {
  x: MARGIN_X,
  y: spec.y,
  width: CONTENT_WIDTH,
  height: spec.height,
  page: spec.page
})), {
  order
}));
var frameForAddedBlock = (kind, existing) => {
  const height = kind === "checkTable" ? 520 : kind === "scoreGauge" ? 280 : kind === "categoryBreakdown" ? 260 : 200;
  const bottoms = existing.map((frame) => ({
    page: frame.page ?? 0,
    bottom: (frame.y ?? 0) + (frame.height ?? 0)
  }));
  const lastPage = bottoms.reduce((max, frame) => Math.max(max, frame.page), 0);
  const bottom = bottoms.filter((frame) => frame.page === lastPage).reduce((max, frame) => Math.max(max, frame.bottom), 18);
  const y = bottom + 12;
  if (y + height <= SAFE_BOTTOM) {
    return { x: MARGIN_X, y, width: CONTENT_WIDTH, height, page: lastPage };
  }
  return { x: MARGIN_X, y: 18, width: CONTENT_WIDTH, height, page: lastPage + 1 };
};
var withStarterFrames = (sections, theme) => {
  const local = starterSections(theme);
  return sections.map((section, index) => {
    if (section.frame)
      return section;
    const match = local.find((item) => item.type === section.type) ?? local[index];
    return match?.frame ? __spreadProps(__spreadValues({}, section), { frame: match.frame, order: section.order ?? index }) : section;
  });
};

// src/app/modules/smart-batch/report-template-thumb.component.ts
var _c0 = ["frame"];
var _c1 = ["*"];
var _c2 = () => [];
function ReportTemplateThumbComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 2);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r0.template().thumbnail.image, \u0275\u0275sanitizeUrl)("alt", ctx_r0.template().name);
  }
}
function ReportTemplateThumbComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3, 0)(2, "div", 5);
    \u0275\u0275element(3, "report-preview", 6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_13_0;
    let tmp_14_0;
    let tmp_15_0;
    let tmp_16_0;
    let tmp_17_0;
    let tmp_18_0;
    let tmp_19_0;
    let tmp_20_0;
    let tmp_21_0;
    let tmp_22_0;
    let tmp_28_0;
    let tmp_29_0;
    let tmp_30_0;
    let tmp_31_0;
    let tmp_32_0;
    let tmp_33_0;
    let tmp_34_0;
    let tmp_35_0;
    let tmp_36_0;
    let tmp_37_0;
    let tmp_38_0;
    let tmp_39_0;
    let tmp_40_0;
    let tmp_41_0;
    let tmp_42_0;
    let tmp_43_0;
    let tmp_44_0;
    let tmp_45_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r0.pageWidthMm(), "mm")("transform", ctx_r0.sheetScale());
    \u0275\u0275advance();
    \u0275\u0275property("template", ctx_r0.renderTemplate())("previewData", ctx_r0.previewData())("thumbnailMode", true)("primaryColor", ctx_r0.renderTemplate().primaryColor || "#4F46E5")("pageBackgroundColor", ctx_r0.renderPageBg())("orientation", ctx_r0.renderTemplate().orientation || "portrait")("pageSize", ctx_r0.renderTemplate().pageSize || "A4")("layerZ", ctx_r0.layerZ())("clickable", false)("logoUrl", ((tmp_13_0 = ctx_r0.renderTemplate().headerLogos) == null ? null : tmp_13_0.length) ? null : ctx_r0.renderTemplate().logo || null)("logoEnabled", !((tmp_14_0 = ctx_r0.renderTemplate().headerLogos) == null ? null : tmp_14_0.length) && !!ctx_r0.renderTemplate().logo)("logoX", (tmp_15_0 = (tmp_15_0 = ctx_r0.renderTemplate().logoSettings) == null ? null : tmp_15_0.x) !== null && tmp_15_0 !== void 0 ? tmp_15_0 : 32)("logoY", (tmp_16_0 = (tmp_16_0 = ctx_r0.renderTemplate().logoSettings) == null ? null : tmp_16_0.y) !== null && tmp_16_0 !== void 0 ? tmp_16_0 : 32)("logoWidth", (tmp_17_0 = (tmp_17_0 = ctx_r0.renderTemplate().logoSettings) == null ? null : tmp_17_0.width) !== null && tmp_17_0 !== void 0 ? tmp_17_0 : 160)("logoHeight", (tmp_18_0 = (tmp_18_0 = ctx_r0.renderTemplate().logoSettings) == null ? null : tmp_18_0.height) !== null && tmp_18_0 !== void 0 ? tmp_18_0 : 60)("logoRotation", (tmp_19_0 = (tmp_19_0 = ctx_r0.renderTemplate().logoSettings) == null ? null : tmp_19_0.rotation) !== null && tmp_19_0 !== void 0 ? tmp_19_0 : 0)("logoAutoFitContent", (tmp_20_0 = (tmp_20_0 = ctx_r0.renderTemplate().logoSettings) == null ? null : tmp_20_0.autoFitContent) !== null && tmp_20_0 !== void 0 ? tmp_20_0 : false)("sheetImages", (tmp_21_0 = ctx_r0.renderTemplate().sheetImages) !== null && tmp_21_0 !== void 0 ? tmp_21_0 : \u0275\u0275pureFunction0(46, _c2))("bodyTopPadding", (tmp_22_0 = ctx_r0.renderTemplate().bodyTopPadding) !== null && tmp_22_0 !== void 0 ? tmp_22_0 : 0)("legend", ctx_r0.renderTemplate().legend || "")("legendPosition", ctx_r0.renderTemplate().legendPosition || "left")("showPageNumbers", ctx_r0.renderTemplate().showPageNumbers || false)("pageNumberPosition", ctx_r0.renderTemplate().pageNumberPosition || "bottom-center")("pageNumberDivider", ctx_r0.renderTemplate().pageNumberDivider || false)("watermarkEnabled", ((tmp_28_0 = ctx_r0.renderTemplate().watermark) == null ? null : tmp_28_0.enabled) || false)("watermarkType", ((tmp_29_0 = ctx_r0.renderTemplate().watermark) == null ? null : tmp_29_0.type) || "text")("watermarkLogoUrl", ((tmp_30_0 = ctx_r0.renderTemplate().watermark) == null ? null : tmp_30_0.logo) || void 0)("watermarkText", ((tmp_31_0 = ctx_r0.renderTemplate().watermark) == null ? null : tmp_31_0.text) || ctx_r0.renderTemplate().name || "CONFIDENTIAL")("watermarkOpacity", (tmp_32_0 = (tmp_32_0 = ctx_r0.renderTemplate().watermark) == null ? null : tmp_32_0.opacity) !== null && tmp_32_0 !== void 0 ? tmp_32_0 : 0.08)("watermarkPattern", ((tmp_33_0 = ctx_r0.renderTemplate().watermark) == null ? null : tmp_33_0.pattern) || "single")("watermarkX", (tmp_34_0 = (tmp_34_0 = ctx_r0.renderTemplate().watermark) == null ? null : tmp_34_0.x) !== null && tmp_34_0 !== void 0 ? tmp_34_0 : 250)("watermarkY", (tmp_35_0 = (tmp_35_0 = ctx_r0.renderTemplate().watermark) == null ? null : tmp_35_0.y) !== null && tmp_35_0 !== void 0 ? tmp_35_0 : 420)("watermarkWidth", (tmp_36_0 = (tmp_36_0 = ctx_r0.renderTemplate().watermark) == null ? null : tmp_36_0.width) !== null && tmp_36_0 !== void 0 ? tmp_36_0 : 280)("watermarkHeight", (tmp_37_0 = (tmp_37_0 = ctx_r0.renderTemplate().watermark) == null ? null : tmp_37_0.height) !== null && tmp_37_0 !== void 0 ? tmp_37_0 : 160)("watermarkRotation", (tmp_38_0 = (tmp_38_0 = ctx_r0.renderTemplate().watermark) == null ? null : tmp_38_0.rotation) !== null && tmp_38_0 !== void 0 ? tmp_38_0 : -15)("signatureEnabled", !!(((tmp_39_0 = ctx_r0.renderTemplate().signature) == null ? null : tmp_39_0.enabled) && ((tmp_39_0 = ctx_r0.renderTemplate().signature) == null ? null : tmp_39_0.image)))("signatureImage", ((tmp_40_0 = ctx_r0.renderTemplate().signature) == null ? null : tmp_40_0.image) || null)("signatureX", (tmp_41_0 = (tmp_41_0 = ctx_r0.renderTemplate().signature) == null ? null : tmp_41_0.x) !== null && tmp_41_0 !== void 0 ? tmp_41_0 : 48)("signatureY", (tmp_42_0 = (tmp_42_0 = ctx_r0.renderTemplate().signature) == null ? null : tmp_42_0.y) !== null && tmp_42_0 !== void 0 ? tmp_42_0 : 720)("signatureWidth", (tmp_43_0 = (tmp_43_0 = ctx_r0.renderTemplate().signature) == null ? null : tmp_43_0.width) !== null && tmp_43_0 !== void 0 ? tmp_43_0 : 160)("signatureHeight", (tmp_44_0 = (tmp_44_0 = ctx_r0.renderTemplate().signature) == null ? null : tmp_44_0.height) !== null && tmp_44_0 !== void 0 ? tmp_44_0 : 64)("signaturePage", (tmp_45_0 = (tmp_45_0 = ctx_r0.renderTemplate().signature) == null ? null : tmp_45_0.page) !== null && tmp_45_0 !== void 0 ? tmp_45_0 : 0);
  }
}
function ReportTemplateThumbComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "mat-icon", 7);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.icon());
  }
}
var MM_TO_PX = 3.7795275591;
var ReportTemplateThumbComponent = class _ReportTemplateThumbComponent {
  constructor() {
    this.template = input.required();
    this.icon = input("description");
    this._frame = viewChild("frame");
    this._scale = signal(0.16);
    this.isLandscape = computed(() => this.template().orientation === "landscape");
    this.layerZ = computed(() => templateLayerZ(this.template()));
    this.pageWidthMm = computed(() => this.isLandscape() ? 297 : 210);
    this.pageHeightMm = computed(() => this.isLandscape() ? 210 : 297);
    this.sheetScale = computed(() => `scale(${this._scale()})`);
    this.accentStripe = computed(() => {
      const tpl = this.template();
      const themeId = normalizeReportThemeId(tpl.reportTheme);
      if (themeId) {
        const parsed = extractReportThemeConfig(tpl.reportTheme, tpl.themeTokens, tpl.scoreSettings, tpl.scoreScale);
        return parsed.tokens.accent || "#7145d6";
      }
      return tpl.identityColor || tpl.primaryColor || "#1e293b";
    });
    this.renderTemplate = computed(() => {
      const tpl = this.template();
      const themeId = normalizeReportThemeId(tpl.reportTheme);
      if (!themeId)
        return tpl;
      const sections = tpl.sections?.length ? withStarterFrames(tpl.sections.filter((s) => s.type !== "sourceCards"), themeId) : starterSections(themeId);
      return __spreadProps(__spreadValues({}, tpl), { sections });
    });
    this.renderPageBg = computed(() => {
      const tpl = this.template();
      const themeId = normalizeReportThemeId(tpl.reportTheme);
      if (themeId) {
        const parsed = extractReportThemeConfig(tpl.reportTheme, tpl.themeTokens, tpl.scoreSettings, tpl.scoreScale);
        return parsed.tokens.cover || parsed.tokens.page;
      }
      return tpl.pageBackgroundColor || "#ffffff";
    });
    this.previewData = computed(() => {
      const template = this.template();
      const sample = template.sampleData ?? {};
      const base = {
        batchName: sample.batchName || template.name || "",
        rowIndex: sample.rowIndex ?? 0,
        inputData: sample.inputData ?? {},
        results: sample.results ?? {},
        steps: sample.steps ?? [],
        errors: sample.errors,
        report: sample.report
      };
      if (normalizeReportThemeId(template.reportTheme)) {
        const parsed = extractReportThemeConfig(template.reportTheme, template.themeTokens, template.scoreSettings, template.scoreScale);
        return ensureVerificationSample(base, parsed.scoreSettings, parsed.tokens.locale);
      }
      return base;
    });
    effect((onCleanup) => {
      const el = this._frame()?.nativeElement;
      if (!el)
        return;
      const update = () => {
        const height = el.clientHeight;
        if (!height)
          return;
        this._scale.set(height / (this.pageHeightMm() * MM_TO_PX));
      };
      const observer = new ResizeObserver(update);
      observer.observe(el);
      update();
      onCleanup(() => observer.disconnect());
    });
  }
  static {
    this.\u0275fac = function ReportTemplateThumbComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ReportTemplateThumbComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReportTemplateThumbComponent, selectors: [["report-template-thumb"]], viewQuery: function ReportTemplateThumbComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._frame, _c0, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { template: [1, "template"], icon: [1, "icon"] }, ngContentSelectors: _c1, decls: 5, vars: 5, consts: [["frame", ""], [1, "report-template-thumb", "relative", "flex", "h-52", "items-center", "justify-center", "overflow-hidden", "rounded-xl", "border", "border-stone-200", "bg-stone-100/90", "p-2.5", "dark:border-gray-800", "dark:bg-gray-900/70"], [1, "h-full", "max-w-full", "rounded-md", "object-contain", "object-top", "shadow-md", "ring-1", "ring-black/10", 3, "src", "alt"], [1, "report-template-thumb__frame", "rounded-md", "shadow-md", "ring-1", "ring-black/10"], [1, "flex", "h-full", "items-center", "justify-center"], [1, "report-template-thumb__sheet"], [3, "template", "previewData", "thumbnailMode", "primaryColor", "pageBackgroundColor", "orientation", "pageSize", "layerZ", "clickable", "logoUrl", "logoEnabled", "logoX", "logoY", "logoWidth", "logoHeight", "logoRotation", "logoAutoFitContent", "sheetImages", "bodyTopPadding", "legend", "legendPosition", "showPageNumbers", "pageNumberPosition", "pageNumberDivider", "watermarkEnabled", "watermarkType", "watermarkLogoUrl", "watermarkText", "watermarkOpacity", "watermarkPattern", "watermarkX", "watermarkY", "watermarkWidth", "watermarkHeight", "watermarkRotation", "signatureEnabled", "signatureImage", "signatureX", "signatureY", "signatureWidth", "signatureHeight", "signaturePage"], [1, "!h-8", "!w-8", "!text-3xl", "text-stone-300", "dark:text-gray-700"]], template: function ReportTemplateThumbComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "div", 1);
        \u0275\u0275template(1, ReportTemplateThumbComponent_Conditional_1_Template, 1, 2, "img", 2)(2, ReportTemplateThumbComponent_Conditional_2_Template, 4, 47, "div", 3)(3, ReportTemplateThumbComponent_Conditional_3_Template, 3, 1, "div", 4);
        \u0275\u0275projection(4);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_2_0;
        \u0275\u0275styleProp("box-shadow", "inset 0 4px 0 0 " + ctx.accentStripe());
        \u0275\u0275classProp("report-template-thumb--landscape", ctx.isLandscape());
        \u0275\u0275advance();
        \u0275\u0275conditional(((tmp_2_0 = ctx.template().thumbnail) == null ? null : tmp_2_0.image) ? 1 : ((tmp_2_0 = ctx.renderTemplate().sections) == null ? null : tmp_2_0.length) ? 2 : 3);
      }
    }, dependencies: [CommonModule, MatIconModule, MatIcon, ReportPreviewComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.report-template-thumb__frame[_ngcontent-%COMP%] {\n  height: 100%;\n  aspect-ratio: 210/297;\n  container-type: size;\n  overflow: hidden;\n  pointer-events: none;\n}\n.report-template-thumb--landscape[_ngcontent-%COMP%]   .report-template-thumb__frame[_ngcontent-%COMP%] {\n  aspect-ratio: 297/210;\n}\n.report-template-thumb__sheet[_ngcontent-%COMP%] {\n  transform-origin: top left;\n}\n/*# sourceMappingURL=report-template-thumb.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReportTemplateThumbComponent, [{
    type: Component,
    args: [{ selector: "report-template-thumb", standalone: true, imports: [CommonModule, MatIconModule, ReportPreviewComponent], template: `
        <div
            class="report-template-thumb relative flex h-52 items-center justify-center overflow-hidden rounded-xl border border-stone-200 bg-stone-100/90 p-2.5 dark:border-gray-800 dark:bg-gray-900/70"
            [class.report-template-thumb--landscape]="isLandscape()"
            [style.box-shadow]="'inset 0 4px 0 0 ' + accentStripe()"
        >
            @if (template().thumbnail?.image) {
                <img
                    [src]="template().thumbnail.image"
                    [alt]="template().name"
                    class="h-full max-w-full rounded-md object-contain object-top shadow-md ring-1 ring-black/10"
                />
            } @else if (renderTemplate().sections?.length) {
                <div #frame class="report-template-thumb__frame rounded-md shadow-md ring-1 ring-black/10">
                    <div class="report-template-thumb__sheet" [style.width.mm]="pageWidthMm()" [style.transform]="sheetScale()">
                        <report-preview
                            [template]="renderTemplate()"
                            [previewData]="previewData()"
                            [thumbnailMode]="true"
                            [primaryColor]="renderTemplate().primaryColor || '#4F46E5'"
                            [pageBackgroundColor]="renderPageBg()"
                            [orientation]="renderTemplate().orientation || 'portrait'"
                            [pageSize]="renderTemplate().pageSize || 'A4'"
                            [layerZ]="layerZ()"
                            [clickable]="false"
                            [logoUrl]="renderTemplate().headerLogos?.length ? null : renderTemplate().logo || null"
                            [logoEnabled]="!renderTemplate().headerLogos?.length && !!renderTemplate().logo"
                            [logoX]="renderTemplate().logoSettings?.x ?? 32"
                            [logoY]="renderTemplate().logoSettings?.y ?? 32"
                            [logoWidth]="renderTemplate().logoSettings?.width ?? 160"
                            [logoHeight]="renderTemplate().logoSettings?.height ?? 60"
                            [logoRotation]="renderTemplate().logoSettings?.rotation ?? 0"
                            [logoAutoFitContent]="renderTemplate().logoSettings?.autoFitContent ?? false"
                            [sheetImages]="renderTemplate().sheetImages ?? []"
                            [bodyTopPadding]="renderTemplate().bodyTopPadding ?? 0"
                            [legend]="renderTemplate().legend || ''"
                            [legendPosition]="renderTemplate().legendPosition || 'left'"
                            [showPageNumbers]="renderTemplate().showPageNumbers || false"
                            [pageNumberPosition]="renderTemplate().pageNumberPosition || 'bottom-center'"
                            [pageNumberDivider]="renderTemplate().pageNumberDivider || false"
                            [watermarkEnabled]="renderTemplate().watermark?.enabled || false"
                            [watermarkType]="renderTemplate().watermark?.type || 'text'"
                            [watermarkLogoUrl]="renderTemplate().watermark?.logo || undefined"
                            [watermarkText]="renderTemplate().watermark?.text || renderTemplate().name || 'CONFIDENTIAL'"
                            [watermarkOpacity]="renderTemplate().watermark?.opacity ?? 0.08"
                            [watermarkPattern]="renderTemplate().watermark?.pattern || 'single'"
                            [watermarkX]="renderTemplate().watermark?.x ?? 250"
                            [watermarkY]="renderTemplate().watermark?.y ?? 420"
                            [watermarkWidth]="renderTemplate().watermark?.width ?? 280"
                            [watermarkHeight]="renderTemplate().watermark?.height ?? 160"
                            [watermarkRotation]="renderTemplate().watermark?.rotation ?? -15"
                            [signatureEnabled]="!!(renderTemplate().signature?.enabled && renderTemplate().signature?.image)"
                            [signatureImage]="renderTemplate().signature?.image || null"
                            [signatureX]="renderTemplate().signature?.x ?? 48"
                            [signatureY]="renderTemplate().signature?.y ?? 720"
                            [signatureWidth]="renderTemplate().signature?.width ?? 160"
                            [signatureHeight]="renderTemplate().signature?.height ?? 64"
                            [signaturePage]="renderTemplate().signature?.page ?? 0"
                        ></report-preview>
                    </div>
                </div>
            } @else {
                <div class="flex h-full items-center justify-center">
                    <mat-icon class="!h-8 !w-8 !text-3xl text-stone-300 dark:text-gray-700">{{
                        icon()
                    }}</mat-icon>
                </div>
            }
            <ng-content></ng-content>
        </div>
    `, styles: ["/* angular:styles/component:scss;406d85eb1ef72e21b1c3fed7f23b23dddcc858f4c220cb7eb7fffe69caae6ccb;/private/tmp/promote-scan-list/smart-agent/dev/frontend/src/app/modules/smart-batch/report-template-thumb.component.ts */\n:host {\n  display: block;\n}\n.report-template-thumb__frame {\n  height: 100%;\n  aspect-ratio: 210/297;\n  container-type: size;\n  overflow: hidden;\n  pointer-events: none;\n}\n.report-template-thumb--landscape .report-template-thumb__frame {\n  aspect-ratio: 297/210;\n}\n.report-template-thumb__sheet {\n  transform-origin: top left;\n}\n/*# sourceMappingURL=report-template-thumb.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReportTemplateThumbComponent, { className: "ReportTemplateThumbComponent", filePath: "src/app/modules/smart-batch/report-template-thumb.component.ts", lineNumber: 106 });
})();

export {
  batchStepFeatureId,
  batchStepLabel,
  orderedBatchSteps,
  themeBlockSection,
  starterSections,
  frameForAddedBlock,
  withStarterFrames,
  ReportTemplateThumbComponent
};
//# sourceMappingURL=chunk-GNZYXG5N.js.map
