import { CommonModule } from '@angular/common';
import {
    AfterViewInit,
    ChangeDetectionStrategy,
    Component,
    ElementRef,
    EventEmitter,
    OnDestroy,
    Output,
    QueryList,
    ViewChild,
    ViewChildren,
    computed,
    effect,
    inject,
    input,
    signal,
    untracked,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { toSpanishValue } from '../spanish-value.util';
import { autolinkHtml } from '../report-autolink.util';
import {
    hasPastedTable,
    insertHtmlAtPlainSelection,
    pasteTablesFromClipboard,
    resolveTableChrome,
    sanitizePastedHtml,
} from '../report-paste-table.util';
import {
    barRects,
    buildChartSlices,
    isReportChartKind,
    pieArcs,
    ReportChartBar,
    ReportChartKind,
    ReportChartPieArc,
    ReportChartSlice,
} from '../report-chart.util';
import { reportDateStampForPath, substituteReportPlaceholders } from '../report-date-stamp.util';
import { isExternalReportHref, reportClickHref, reportJumpAnchorId } from '../report-jump.util';
import { colorIconSvg, sanitizeIconSvg } from '../report-icon.util';
import {
    ReportCellPart,
    ReportHeaderLogo,
    ReportLogoBand,
    ReportRowLineStyle,
    ReportSection,
    ReportSectionFrame,
    ReportShapeKind,
    ReportSheetImage,
    ReportTextRole,
    SmartReportService,
    SmartReportTemplate,
    templateLayerZ,
} from '../smart-report.service';
import {
    hasReadyBlocks,
    isReadyBlock,
    markReadyBlocksForPrint,
    readyBlocksRequest,
    readyBlockUnitsFor,
    readyBlockWindow,
} from '../report-ready-block.util';
import { HEADER_LOGO_BAND_TOP, HEADER_LOGO_INSET, companyLogoBand, fitHeaderLogoSize, headerLogoAlignAt, headerLogoBandHeight, placeCompanyLogos, PlacedHeaderLogo } from '../header-logos.util';
import {
    chunkLayoutSheetItems,
    collectLayoutSheetItems,
    displayParamLabel,
    formatParamDisplayValue,
    formatReportCellValue,
    humanizeParamKey,
    isAutoOmittedParamKey,
    resolveLocalizedOverrideLabel,
    tableDataName,
    LayoutSheetChunk,
    tableColumnPath,
    valueAtDataPath,
} from '../report-param-entries.util';
import { clampRowLineMark, clampRowLineWidth, defaultRowLineMark, rowLinePaint } from '../report-row-line.util';
import {
    resolveReportBlocksSection,
    type ResolvedReportBlocksSection,
} from '../report-blocks-preview.util';
import { resolveTextRole } from '../report-text-role.util';
import { applyTextCase, isReportTextCase, ReportTextCase } from '../report-text-case.util';
import { availableFontWeights, fontHeadMarkup, fontWeightStep, nearestFontWeight, registerReportFonts, ReportFontWeight } from '../report-fonts.util';
import { ReportThemeBlockComponent, type ThemeInlineEdit } from '../report-theme/report-theme-block.component';
import {
    defaultThemeTokens,
    extractReportThemeConfig,
    isReportThemeId,
    normalizeReportThemeId,
    themeBlockKindFromType,
    type ReportThemeId,
    type ReportThemeLocale,
    type ScoreDisplayFormat,
    type VerificationScoreModel,
} from '../report-theme/report-theme.model';
import { scalableImageSrc } from '../report-image.util';
import { resolveRuleImageSource, resolveShapeRuleValue } from '../report-shape-rules.util';
import { keyValueRules, matchValueRule, ReportValueRule, ruleIconMarkup } from '../report-value-rules.util';
import {
    clampReportSheetZ,
    REPORT_SHEET_Z_DRAG,
    REPORT_SHEET_Z_PEEK,
    REPORT_UI_Z_MARQUEE,
} from '../report-design-z-index.constants';
import { placeSheetFlow, SHEET_FLOW_SLOP, SheetFlowInput, SheetFlowSlice } from './report-sheet-flow';
import { AutoTableColumn, computeAutoColumnWidths, computeTableDensity } from './report-table-layout.util';

export type ReportOverlayId = 'logo' | 'watermark' | 'signature' | `img:${string}` | `hdr:${string}`;

export type ReportInlineTextKind = 'title' | 'body' | 'cellLabel' | 'cellValue' | 'itemTitle' | 'itemTemplate';

export type ReportInlineTextChange = {
    sectionId: string;
    kind: ReportInlineTextKind;
    key?: string;
    value: string;
};

export function isReportPageAnchor(section: ReportSection): boolean {
    return section.type === 'spacer' && section.id.startsWith('hoja-');
}

export type ReportResizeHandle = 'nw' | 'ne' | 'sw' | 'se' | 'n' | 'e' | 's' | 'w';

export type ReportCellSize = { colSpan?: number; minHeight?: number; width?: number };

export type ReportCellSizeChange = { sectionId: string; key: string } & ReportCellSize;

function resizeCursor(handle: ReportResizeHandle): string {
    if (handle === 'n' || handle === 's') return 'ns-resize';
    if (handle === 'e' || handle === 'w') return 'ew-resize';
    return handle === 'ne' || handle === 'sw' ? 'nesw-resize' : 'nwse-resize';
}

const MM_TO_PX = 3.7795275591;
/** Tailwind `mb-3` between blocks. Margin is not included in getBoundingClientRect. */
const SECTION_GAP_PX = 12;
/** Where a block starts when it spills onto the next page. */
const PAGE_INSET_PX = 32;
/** Wait before asking the server for the ready-made blocks again. */
const READY_BLOCKS_DELAY_MS = 150;

export type ReportPageSizeName = 'A4' | 'Letter' | 'Legal';

/** Portrait paper in millimeters. Matches Chromium `format` / 96 DPI preview. */
export const REPORT_PAGE_SIZE_MM: Record<ReportPageSizeName, { width: number; height: number }> = {
    A4: { width: 210, height: 297 },
    Letter: { width: 215.9, height: 279.4 },
    Legal: { width: 215.9, height: 355.6 },
};

export function resolvePageSizeName(value: string | null | undefined): ReportPageSizeName {
    return value === 'Letter' || value === 'Legal' ? value : 'A4';
}

export function reportPaperSizeMm(
    pageSize: string | null | undefined,
    orientation: 'portrait' | 'landscape' = 'portrait'
): { width: number; height: number } {
    const base = REPORT_PAGE_SIZE_MM[resolvePageSizeName(pageSize)];
    return orientation === 'landscape'
        ? { width: base.height, height: base.width }
        : { width: base.width, height: base.height };
}

export function reportPaperSizePx(
    pageSize: string | null | undefined,
    orientation: 'portrait' | 'landscape' = 'portrait'
): { width: number; height: number } {
    const mm = reportPaperSizeMm(pageSize, orientation);
    return { width: mm.width * MM_TO_PX, height: mm.height * MM_TO_PX };
}

/**
 * Shared report preview component - renders a template with data, paginating
 * sections into multiple A4-sized "paper" cards so the live preview matches
 * the actual PDF page breaks (true WYSIWYG with the Puppeteer output).
 */
@Component({
    selector: 'report-preview',
    standalone: true,
    imports: [CommonModule, MatIconModule, TranslocoModule, ReportThemeBlockComponent],
    templateUrl: './report-preview.component.html',
    styleUrls: ['./report-preview.component.scss'],
    styles: [
        `
            .layer-quiet,
            .layer-quiet * {
                pointer-events: none !important;
            }
            table {
                table-layout: fixed !important;
                width: 100% !important;
                max-width: 100% !important;
            }
            th,
            td {
                min-width: 0;
                max-width: 100%;
                overflow-wrap: anywhere !important;
                word-break: break-word !important;
            }
            td {
                overflow: hidden;
            }
            th [data-sheet-text],
            td [data-sheet-text] {
                display: block !important;
                width: auto !important;
                max-width: 100% !important;
                min-width: 0 !important;
                white-space: pre-wrap !important;
                overflow-wrap: anywhere !important;
                word-break: break-word !important;
            }
            .rp-page,
            [data-report-page] {
                contain: layout style;
                border-radius: 0 !important;
            }
            .selection-outline {
                outline: 1px solid rgba(129, 140, 248, 0.9);
                outline-offset: 6px;
                border-radius: 6px;
            }
            .selection-outline.selection-outline-tight {
                outline-offset: 2px;
                border-radius: 4px;
            }
            /* The outline sits outside the box and cannot be grabbed. This ring is that line. */
            .selection-move-ring {
                position: absolute;
                z-index: 12;
                pointer-events: none;
                inset: -12px;
            }
            .selection-move-ring-tight {
                inset: -8px;
            }
            .selection-move-ring-cell {
                inset: -5px;
            }
            .selection-move-ring > span {
                position: absolute;
                pointer-events: auto;
                cursor: grab;
                touch-action: none;
            }
            .selection-move-ring > span:nth-child(1) {
                top: 0;
                right: 0;
                left: 0;
                height: 12px;
            }
            .selection-move-ring > span:nth-child(2) {
                right: 0;
                bottom: 0;
                left: 0;
                height: 12px;
            }
            .selection-move-ring > span:nth-child(3) {
                top: 12px;
                bottom: 12px;
                left: 0;
                width: 12px;
            }
            .selection-move-ring > span:nth-child(4) {
                top: 12px;
                right: 0;
                bottom: 12px;
                width: 12px;
            }
            .selection-move-ring-tight > span:nth-child(1),
            .selection-move-ring-tight > span:nth-child(2) {
                height: 8px;
            }
            .selection-move-ring-tight > span:nth-child(3),
            .selection-move-ring-tight > span:nth-child(4) {
                top: 8px;
                bottom: 8px;
                width: 8px;
            }
            .selection-move-ring-cell > span:nth-child(1),
            .selection-move-ring-cell > span:nth-child(2) {
                height: 10px;
            }
            .selection-move-ring-cell > span:nth-child(3),
            .selection-move-ring-cell > span:nth-child(4) {
                top: 10px;
                bottom: 10px;
                width: 10px;
            }
            .report-move-hand,
            .report-move-hand :not([data-section-handle]):not([data-cell-handle]):not([data-overlay-handle]):not([data-inline-edit]) {
                cursor: grab;
            }
            .report-move-hand.is-grabbing,
            .report-move-hand.is-grabbing :not([data-section-handle]):not([data-cell-handle]):not([data-overlay-handle]):not([data-inline-edit]),
            .is-grabbing,
            .is-grabbing :not([data-section-handle]):not([data-cell-handle]):not([data-overlay-handle]):not([data-inline-edit]) {
                cursor: grabbing;
            }
            [data-inline-edit] {
                cursor: text;
            }
            textarea.hug-field {
                display: inline-block;
                field-sizing: content;
                width: auto;
                max-width: 100%;
                min-width: 1ch;
                height: auto;
                white-space: pre-wrap;
                vertical-align: top;
                box-sizing: border-box;
            }
            [data-overlay-handle],
            [data-section-handle],
            [data-cell-handle],
            [data-move-badge] {
                opacity: 0.72;
                transition: opacity 120ms ease, transform 120ms ease;
            }
            [data-overlay-handle]:hover,
            [data-section-handle]:hover,
            [data-cell-handle]:hover {
                opacity: 1;
            }
            .is-text-editing [data-cell-handle],
            .is-text-editing [data-move-badge] {
                opacity: 0;
                pointer-events: none;
            }
            .is-marquee [data-report-page],
            .is-marquee [data-report-page] * {
                cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'%3E%3Cpath d='M16 4v24M4 16h24' stroke='%23fff' stroke-width='4.2' stroke-linecap='round'/%3E%3Cpath d='M16 4v24M4 16h24' stroke='%23111827' stroke-width='1.8' stroke-linecap='round'/%3E%3C/svg%3E") 16 16, crosshair !important;
            }
            .is-marquee.is-grabbing [data-report-page],
            .is-marquee.is-grabbing [data-report-page] * {
                cursor: grabbing !important;
            }
            .marquee-box {
                position: fixed;
                z-index: ${REPORT_UI_Z_MARQUEE};
                border: 1px solid rgb(67 56 202);
                background: rgba(79, 70, 229, 0.28);
                pointer-events: none;
            }
            a.report-autolink {
                color: var(--report-link-color, #2563eb);
                text-decoration: none !important;
                text-decoration-line: none !important;
                text-decoration-color: transparent !important;
                outline: none;
                background: transparent;
                box-shadow: none;
                -webkit-tap-highlight-color: transparent;
            }
            a.report-autolink:hover,
            a.report-jump:hover {
                outline: none;
                background: transparent;
                box-shadow: none;
            }
            a.report-jump {
                position: absolute;
                inset: 0;
                z-index: 4;
                cursor: pointer;
                text-decoration: none !important;
                text-decoration-line: none !important;
                background: transparent;
            }
            a.report-jump.report-jump--edit {
                pointer-events: none;
                cursor: inherit;
            }
            :host table.report-rich-table {
                width: 100%;
                max-width: 100%;
                margin: 0.4em 0;
                border-collapse: collapse;
                table-layout: fixed;
                font: inherit;
                color: inherit;
            }
            :host table.report-rich-table th,
            :host table.report-rich-table td {
                border: var(--report-table-border-width, 1px) solid var(--report-table-border, #d6d3d1) !important;
                background-color: var(--report-table-cell-bg, #ffffff) !important;
                color: var(--report-table-cell-color, #1c1917) !important;
                padding: 6px 8px;
                vertical-align: top;
                word-break: break-word;
                overflow-wrap: anywhere;
            }
            :host table.report-rich-table thead th,
            :host table.report-rich-table thead td,
            :host table.report-rich-table th,
            :host table.report-rich-table:not(:has(thead)) tr:first-child > th,
            :host table.report-rich-table:not(:has(thead)) tr:first-child > td {
                background-color: var(--report-table-header-bg, #f5f5f4) !important;
                color: var(--report-table-header-color, #1c1917) !important;
                font-weight: 600;
            }
            :host table.report-rich-table th *,
            :host table.report-rich-table td * {
                color: inherit !important;
                background: transparent !important;
                background-color: transparent !important;
            }
            :host table.report-rich-table p {
                margin: 0;
            }
            :host [data-rich-table] {
                min-height: 1em;
                outline: none;
            }
            :host [data-rich-table] table.report-rich-table {
                user-select: text;
            }
        `,
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportPreviewComponent implements AfterViewInit, OnDestroy {
    private _domSanitizer = inject(DomSanitizer);
    private readonly _reports = inject(SmartReportService);
    /** Pieces of each ready-made block as the server draws them, already cleaned. */
    private readonly _readyUnits = signal<Record<string, string[]>>({});
    /** `loading` until the server answers, `failed` when it did not. */
    readonly readyBlocksState = signal<'idle' | 'loading' | 'ready' | 'failed'>('idle');
    private _readyHtmlCache = new Map<string, { source: string[]; html: SafeHtml }>();
    /** The sheet changed and the blocks on it are still the ones of before. */
    private _readyBlocksStale = false;
    private readonly _transloco = inject(TranslocoService);
    private readonly _activeLang = toSignal(this._transloco.langChanges$, {
        initialValue: this._transloco.getActiveLang(),
    });
    /** Same SafeHtml instance per markup so `[innerHTML]` does not repaint every check. */
    private _iconMarkupCache = new Map<string, SafeHtml>();
    private _sanitizedIconCache = new Map<string, string | null>();
    private _autolinkCache = new Map<string, SafeHtml>();
    private _sheetChunksWeakCache = new WeakMap<ReportSection, { dataRef: unknown; lang: 'es' | 'en'; chunks: LayoutSheetChunk[] }>();
    private _sheetChunksSigCache = new Map<string, { sig: string; dataRef: unknown; lang: 'es' | 'en'; chunks: LayoutSheetChunk[] }>();

    /** All paper cards in the rendered preview. The first card is used as the
     *  reference for canonical-to-screen scaling and overlay anchoring. */
    @ViewChildren('reportPage') private _reportPages!: QueryList<ElementRef<HTMLDivElement>>;
    /** Off-screen container that always renders every section so we can
     *  measure their natural heights independently of the visible (and
     *  paginated) rendering. */
    @ViewChildren('measureSection') private _measureSections!: QueryList<ElementRef<HTMLElement>>;
    /** Off-screen legend block used to compute the bottom reservation. */
    @ViewChild('measureLegend') private _measureLegend?: ElementRef<HTMLElement>;

    /** Template containing sections to render */
    template = input.required<SmartReportTemplate>();
    /** Data to resolve paths against (inputData, results, etc.) */
    previewData = input.required<Record<string, any>>();
    /**
     * Row counts the author designed against. The painted data may be a 1-row
     * or 10-row probe; this root stays the design sample so the PDF keeps the
     * drawn boxes until the row count actually changes.
     */
    designPreviewData = input<Record<string, any> | null>(null);
    /** Primary color for styling */
    primaryColor = input<string>('#4F46E5');
    /** Paper background color */
    pageBackgroundColor = input<string>('#ffffff');
    /** Orientation for container sizing */
    orientation = input<'portrait' | 'landscape'>('portrait');
    /** Paper format. Falls back to the template when omitted. */
    pageSize = input<ReportPageSizeName | null>(null);
    /** Visual scale of the sheet. Layout coordinates stay canonical. */
    viewZoom = input<number>(1);
    /** Whether sections are clickable (for builder edit mode) */
    clickable = input<boolean>(false);
    /** Currently selected section ID (for builder highlight) */
    selectedSectionId = input<string | null>(null);
    /** Other blocks chosen with Shift or Ctrl, moved together with the primary. */
    selectedSectionIds = input<string[]>([]);
    /** Parameter key selected inside a block */
    selectedCellKey = input<string | null>(null);
    /** Label, value, or whole cell */
    selectedCellPart = input<ReportCellPart | null>(null);
    /** Currently selected overlay (logo, watermark, signature) */
    selectedOverlay = input<ReportOverlayId | null>(null);
    /** Section click handler (optional). `additive` keeps the blocks already chosen. */
    sectionClick = input<((section: ReportSection, source?: { additive?: boolean }) => void) | null>(null);
    /** When true, right-click emits a custom menu instead of the browser menu. */
    customContextMenu = input<boolean>(false);
    /** When true, holding a block lets the user reorder it on the page. */
    reorderable = input<boolean>(false);
    /** Snapshot this instance for PDF, not the layout editor. */
    printCapture = input<boolean>(false);

    /** Logo URL or base64 */
    logoUrl = input<string | null>(null);
    /** Footer company / legend text */
    legend = input<string>('');
    legendPosition = input<'left' | 'center' | 'right'>('left');
    termsAndConditions = input<string>('');
    termsPosition = input<'left' | 'center' | 'right'>('left');
    /** Show page numbers */
    showPageNumbers = input<boolean>(false);
    /** Page number position */
    pageNumberPosition = input<string>('bottom-center');
    /** Hairline above a bottom number, or below a top number. */
    pageNumberDivider = input<boolean>(false);

    /** Watermark enabled */
    watermarkEnabled = input<boolean>(false);
    /** Watermark type (text or logo) */
    watermarkType = input<string>('text');
    /**
     * Image for a logo watermark.
     * Unset keeps the workspace logo. Null means the watermark has its own empty slot.
     */
    watermarkLogoUrl = input<string | null | undefined>(undefined);
    /** Logo watermark image. A dedicated upload wins; otherwise the workspace logo is used. */
    watermarkStampSrc = computed(() => {
        const dedicated = this.watermarkLogoUrl();
        if (dedicated !== undefined) return dedicated || null;
        return this.logoUrl();
    });
    /** Watermark text */
    watermarkText = input<string>('CONFIDENTIAL');
    /** Watermark opacity (0.01–0.5) */
    watermarkOpacity = input<number>(0.08);
    /** Watermark pattern (single or repeated) */
    watermarkPattern = input<string>('single');
    watermarkX = input<number>(250);
    watermarkY = input<number>(420);
    watermarkWidth = input<number>(280);
    watermarkHeight = input<number>(160);
    watermarkRotation = input<number>(-15);

    // Signature
    signatureEnabled = input<boolean>(false);
    signatureImage = input<string | null>(null);
    signatureX = input<number>(0);
    signatureY = input<number>(0);
    signatureWidth = input<number>(100);
    signatureHeight = input<number>(50);
    /** 0-based sheet the signature sits on. */
    signaturePage = input<number>(0);

    // Workspace logo (drag & drop overlay)
    logoEnabled = input<boolean>(false);
    logoX = input<number>(32);
    logoY = input<number>(32);
    logoWidth = input<number>(160);
    logoHeight = input<number>(60);
    logoRotation = input<number>(0);
    /** When true, content is auto-pushed below the logo overlay. */
    logoAutoFitContent = input<boolean>(false);
    /** Extra logos/images placed freely on the sheet. */
    sheetImages = input<ReportSheetImage[]>([]);
    /** Editor paint order. Missing keys keep the fallback used outside the layout step. */
    layerZ = input<Record<string, number>>({});
    /** Editor-only. Hidden layers stay in the file; they just leave the sheet while designing. */
    hiddenLayerIds = input<string[]>([]);
    /** Editor-only. A locked layer stays visible, but it cannot be selected, moved, or edited. */
    lockedLayerIds = input<string[]>([]);
    /** Editor-only. Locates a locked layer on the sheet without unlocking it. */
    peekedLayerId = input<string | null>(null);
    /** Drag a rectangle to choose several blocks and images, then move that group together. */
    marqueeMode = input(false);
    /** Overlays chosen together with the blocks. */
    selectedOverlayIds = input<ReportOverlayId[]>([]);

    /** Extra top padding (canonical 96 DPI px) added to the section content area. */
    bodyTopPadding = input<number>(0);

    /** Library cards: first sheet only, no off-screen measurement. */
    thumbnailMode = input<boolean>(false);

    /** Opened template preview: every row, column, icon and image, not a sample. */
    fullContent = input<boolean>(false);

    /** Explicit report output language (`es` | `en` | `pt`), independent of the app UI language. */
    reportLocale = input<ReportThemeLocale | null>(null);

    readonly effectiveReportLocale = computed<ReportThemeLocale>(() => {
        const explicit = this.reportLocale();
        if (explicit === 'en' || explicit === 'es' || explicit === 'pt') return explicit;
        const tpl = this.template();
        const themeObj = tpl?.reportTheme && typeof tpl.reportTheme === 'object' ? tpl.reportTheme : null;
        const fromTheme = themeObj?.locale ?? tpl?.themeTokens?.locale;
        if (fromTheme === 'en' || fromTheme === 'es' || fromTheme === 'pt') return fromTheme;
        return (this._activeLang() ?? this._transloco.getActiveLang() ?? 'es').toLowerCase().startsWith('en')
            ? 'en'
            : 'es';
    });

    readonly effectiveParamLang = computed<'es' | 'en'>(() =>
        this.effectiveReportLocale() === 'en' ? 'en' : 'es'
    );

    // Output
    @Output() signaturePositionChange = new EventEmitter<{ x: number; y: number; page?: number }>();
    @Output() signatureSizeChange = new EventEmitter<{ width: number; height: number }>();
    @Output() logoPositionChange = new EventEmitter<{ x: number; y: number }>();
    @Output() logoSizeChange = new EventEmitter<{ width: number; height: number }>();
    @Output() logoRotationChange = new EventEmitter<number>();
    @Output() watermarkPositionChange = new EventEmitter<{ x: number; y: number }>();
    @Output() watermarkSizeChange = new EventEmitter<{ width: number; height: number }>();
    @Output() watermarkRotationChange = new EventEmitter<number>();
    @Output() headerLogoAlignChange = new EventEmitter<{
        id: string;
        align: ReportHeaderLogo['align'];
        band: ReportLogoBand;
    }>();
    @Output() headerLogoSizeChange = new EventEmitter<{ id: string; width: number; height: number }>();
    @Output() sheetImageChange = new EventEmitter<ReportSheetImage>();
    @Output() overlaySelect = new EventEmitter<ReportOverlayId>();
    @Output() lockedLayerLocate = new EventEmitter<string>();
    @Output() backgroundClick = new EventEmitter<void>();
    @Output() sectionContextMenu = new EventEmitter<{ section: ReportSection; x: number; y: number }>();
    @Output() overlayContextMenu = new EventEmitter<{ overlay: ReportOverlayId; x: number; y: number }>();
    @Output() paperContextMenu = new EventEmitter<{ x: number; y: number }>();
    @Output() sectionReorder = new EventEmitter<{ fromId: string; toIndex: number }>();
    @Output() sectionFramesChange = new EventEmitter<{ id: string; frame: ReportSectionFrame }[]>();
    @Output() boxSelectionChange = new EventEmitter<{ sectionIds: string[]; overlayIds: ReportOverlayId[] }>();
    @Output() groupOverlayMove = new EventEmitter<{ id: ReportOverlayId; x: number; y: number; page?: number }[]>();
    @Output() sectionFrameChange = new EventEmitter<{ id: string; frame: ReportSectionFrame }>();
    @Output() sectionRotationChange = new EventEmitter<{ id: string; rotation: number }>();
    @Output() sectionFontSizeChange = new EventEmitter<{ id: string; fontSize: number }>();
    @Output() cellSelect = new EventEmitter<{
        section: ReportSection;
        key: string | null;
        part: ReportCellPart;
    }>();
    @Output() cellContextMenu = new EventEmitter<{
        section: ReportSection;
        key: string;
        x: number;
        y: number;
    }>();
    @Output() cellPlace = new EventEmitter<{
        section: ReportSection;
        key: string;
        clientX: number;
        clientY: number;
        extract: boolean;
    }>();
    @Output() inlineTextChange = new EventEmitter<ReportInlineTextChange>();
    @Output() themeInlineEdit = new EventEmitter<ThemeInlineEdit>();
    @Output() cellSizeChange = new EventEmitter<ReportCellSizeChange>();
    @Output() addPage = new EventEmitter<void>();
    @Output() removePage = new EventEmitter<void>();
    @Output() sheetDragChange = new EventEmitter<boolean>();

    /** Sections grouped into pages after measurement. Always has at least one
     *  page entry (which may be empty when there are no sections). */
    pages = signal<ReportSection[][]>([[]]);

    /** Drawn pages when a table continues. The saved frames stay as the author left them. */
    private readonly _sheetFlow = signal<SheetFlowSlice[] | null>(null);
    private readonly _flowRowCache = new Map<string, number[]>();
    private readonly _flowChromeCache = new Map<string, number>();
    private readonly _flowContinuationChromeCache = new Map<string, number>();
    private _flowPasses = 0;

    private isResizing = false;
    private isRotating = false;
    private isMoving = false;
    private resizeTarget: ReportOverlayId | null = null;
    private rotateTarget: ReportOverlayId | null = null;
    private moveTarget: ReportOverlayId | null = null;
    private startX = 0;
    private startY = 0;
    private startWidth = 0;
    private startHeight = 0;
    private startMoveX = 0;
    private startMoveY = 0;
    private rotateCenterX = 0;
    private rotateCenterY = 0;
    private startAngle = 0;
    private startRotation = 0;
    private pendingResize: { width: number; height: number } | null = null;
    private pendingMove: { x: number; y: number; page?: number } | null = null;
    /** Pointer offset inside the signature, so a page change does not jump the grab point. */
    private _overlayGrab: { dx: number; dy: number } | null = null;
    private resizeFrameId: number | null = null;
    private moveFrameId: number | null = null;
    private gestureEl: HTMLElement | null = null;
    private gesturePointerId: number | null = null;

    private _measureScheduled = false;
    private _measureFrameId: number | null = null;
    private _autoPinFrameId: number | null = null;
    private _autoPinAttempts = 0;
    private _contentFitFrameId: number | null = null;
    private readonly _host = inject(ElementRef<HTMLElement>);
    private _sectionDrag: {
        id: string;
        pointerId: number;
        startClientX: number;
        startClientY: number;
        startFrame: ReportSectionFrame;
        scrollTopAtStart: number;
        active: boolean;
        cellKey: string | null;
        cellPart: ReportCellPart;
        host: HTMLElement | null;
        companions: { id: string; startFrame: ReportSectionFrame }[];
        overlayMates: { id: ReportOverlayId; x: number; y: number; page: number; width: number; height: number }[];
    } | null = null;
    private _sectionDragMoved = false;
    private _marquee: {
        pointerId: number;
        startX: number;
        startY: number;
        additive: boolean;
        active: boolean;
    } | null = null;
    private _marqueeEl: HTMLDivElement | null = null;
    private _groupShift: {
        startPage: number;
        sections: { id: string; startFrame: ReportSectionFrame }[];
        overlays: { id: ReportOverlayId; x: number; y: number; page: number; width: number; height: number }[];
    } | null = null;
    /** A click on a field already selected it; the section click must not clear that ring. */
    private _keepCellSelection = false;
    private _cellDrag: {
        section: ReportSection;
        key: string;
        pointerId: number;
        startClientX: number;
        startClientY: number;
        extract: boolean;
    } | null = null;
    private _cellDragMoved = false;
    private readonly _onWindowCellMove = (event: PointerEvent): void => {
        const drag = this._cellDrag;
        if (!drag || event.pointerId !== drag.pointerId) return;
        if (Math.hypot(event.clientX - drag.startClientX, event.clientY - drag.startClientY) < 8) return;
        this._cellDragMoved = true;
        this._setSheetDragging(true);
        document.body.style.cursor = 'grabbing';
        document.body.style.userSelect = 'none';
    };
    private readonly _onWindowCellUp = (event: PointerEvent): void => {
        const drag = this._cellDrag;
        if (!drag || event.pointerId !== drag.pointerId) return;
        window.removeEventListener('pointermove', this._onWindowCellMove);
        window.removeEventListener('pointerup', this._onWindowCellUp, true);
        window.removeEventListener('pointercancel', this._onWindowCellUp, true);
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
        this._cellDrag = null;
        this._setSheetDragging(false);
        if (!this._cellDragMoved) return;
        this.cellPlace.emit({
            section: drag.section,
            key: drag.key,
            clientX: event.clientX,
            clientY: event.clientY,
            extract: drag.extract,
        });
        queueMicrotask(() => {
            this._cellDragMoved = false;
        });
    };
    private _pinnedIdsThisDrag = new Set<string>();
    private _sectionDragRaf: number | null = null;
    private _resizeRaf: number | null = null;
    private _rotateRaf: number | null = null;
    private _pendingDragPoint: { x: number; y: number } | null = null;
    private _pendingResizePoint: { x: number; y: number } | null = null;
    private _pendingRotatePoint: { x: number; y: number } | null = null;
    private _lockedViewScale: { x: number; y: number } | null = null;
    private _lockedPointerScale: { x: number; y: number } | null = null;
    private _pageInnerCache = new Map<number, HTMLElement | null>();
    private _pageRectCache: { scrollTop: number; rects: DOMRect[] } | null = null;
    private _alignCache: { key: string; x: number[]; y: number[] } | null = null;
    readonly draggingSectionId = signal<string | null>(null);
    /** Primary plus the other chosen blocks that follow the same drag. */
    private readonly _groupDragIds = signal<string[]>([]);
    /** Lines shown while dragging, when an edge or the center lines up with another block. */
    readonly alignmentGuides = signal<{ page: number; axis: 'x' | 'y'; at: number }[]>([]);
    private _sheetDragging = false;
    readonly sheetGrabbing = signal(false);
    readonly marqueeRect = signal<{ left: number; top: number; width: number; height: number } | null>(null);
    readonly freeLayout = computed(() => {
        if (Object.keys(this.liveFrames()).length > 0) return true;
        return (this.template().sections ?? []).some((section) => Boolean(section.frame));
    });

    private _setSheetDragging(active: boolean): void {
        if (this._sheetDragging === active) return;
        this._sheetDragging = active;
        this.sheetGrabbing.set(active);
        if (active) {
            this._lockedViewScale = this._readViewScale();
            this._lockedPointerScale = this._readPointerScale();
            this._pageInnerCache.clear();
            this._pageRectCache = null;
            this._alignCache = null;
        } else {
            this._lockedViewScale = null;
            this._lockedPointerScale = null;
            this._pageInnerCache.clear();
            this._pageRectCache = null;
            this._alignCache = null;
        }
        this.sheetDragChange.emit(active);
    }
    readonly liveRotations = signal<Record<string, number>>({});
    /**
     * Rotate handle sits fully above the element so it never covers it; when
     * the element is near the sheet top (which clips) it keeps the closer spot.
     */
    rotateHandleTop(elementTop: number | null | undefined): number {
        return typeof elementTop === 'number' && elementTop >= 42 ? -40 : -12;
    }

    /** Move badge goes outside the block corner when the sheet has room for it. */
    moveBadgeOffset(edge: number | null | undefined): number {
        return typeof edge === 'number' && edge >= 30 ? -28 : -10;
    }

    /**
     * Top-left is left free for the move badge. Handles are centred on the
     * selection outline, which sits 6px outside the block (`.selection-outline`).
     */
    readonly blockResizeHandles: { id: ReportResizeHandle; cls: string }[] = [
        { id: 'ne', cls: 'right-[-14px] top-[-14px] h-3.5 w-3.5 rounded-sm cursor-nesw-resize' },
        { id: 'sw', cls: 'bottom-[-14px] left-[-14px] h-3.5 w-3.5 rounded-sm cursor-nesw-resize' },
        { id: 'se', cls: 'bottom-[-14px] right-[-14px] h-3.5 w-3.5 rounded-sm cursor-nwse-resize' },
        { id: 'n', cls: 'left-1/2 top-[-14px] h-3.5 w-3.5 -translate-x-1/2 rounded-sm cursor-ns-resize' },
        { id: 's', cls: 'bottom-[-14px] left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-sm cursor-ns-resize' },
        { id: 'e', cls: 'right-[-14px] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-sm cursor-ew-resize' },
        { id: 'w', cls: 'left-[-14px] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-sm cursor-ew-resize' },
    ];
    /** Cell sizes while a cell edge is dragged, keyed by `${sectionId}|${key}`. */
    readonly liveCellSizes = signal<Record<string, ReportCellSize>>({});
    private _cellResize: {
        sectionId: string;
        key: string;
        axis: 'x' | 'y';
        pointerId: number;
        startClientX: number;
        startClientY: number;
        startWidth: number;
        startHeight: number;
        columnWidth: number;
        gap: number;
        columns: number;
    } | null = null;
    private _sectionResize: {
        id: string;
        pointerId: number;
        handle: ReportResizeHandle;
        startClientX: number;
        startClientY: number;
        startFrame: ReportSectionFrame;
        keepRatio: boolean;
        rotation: number;
        minSize: number;
        tracksMinHeight: boolean;
        /** The drag started on a flow slice, so the saved frame is the authored box. */
        sizedSlice: boolean;
        /** Title and free text: the handles change the font size instead of the box. */
        scalesFont: boolean;
        startFont: number;
        startBoxWidth: number;
        startBoxHeight: number;
        textAlign: string;
    } | null = null;
    private _sectionRotate: {
        id: string;
        pointerId: number;
        centerX: number;
        centerY: number;
        startAngle: number;
        startRotation: number;
    } | null = null;
    readonly editingText = signal<{
        sectionId: string;
        kind: ReportInlineTextKind;
        key?: string;
    } | null>(null);
    readonly inlineDraft = signal('');
    private _suppressInlineBlur = false;
    /** Text the editor opened with; leaving it untouched must not pin live data as fixed text. */
    private _inlineSeedValue = '';
    /** Double-click selects the whole phrase so the next key replaces it. */
    private _selectAllOnFocus = false;
    /** Plain-text offset from a double-click, so the caret lands on that word. */
    private _pendingCaret: number | null = null;
    readonly liveFrames = signal<Record<string, ReportSectionFrame>>({});
    /** Font multiplier while a title or text block is resized. */
    private readonly liveFontScales = signal<Record<string, number>>({});

    constructor() {
        effect(() => registerReportFonts(this.template()?.customFonts));
        effect((onCleanup) => {
            const request = readyBlocksRequest(this.template(), this.previewData(), {
                primaryColor: this.primaryColor(),
                pageBackgroundColor: this.pageBackgroundColor(),
                locale: this.effectiveReportLocale(),
            });
            if (!request) {
                untracked(() => this._setReadyUnits({}, 'idle'));
                return;
            }
            this._readyBlocksStale = true;
            untracked(() => this.readyBlocksState.set(Object.keys(this._readyUnits()).length ? 'ready' : 'loading'));
            // Typing a title or dragging a colour asks once, when the hand stops.
            let answer: { unsubscribe(): void } | null = null;
            const timer = setTimeout(() => {
                answer = this._reports.readyBlocks(request).subscribe({
                    next: (units) => this._setReadyUnits(units, 'ready'),
                    error: () => this._setReadyUnits({}, 'failed'),
                });
            }, READY_BLOCKS_DELAY_MS);
            onCleanup(() => {
                clearTimeout(timer);
                answer?.unsubscribe();
            });
        });
        effect(() => {
            const editing = this.editingText();
            if (!editing || !this.lockedLayerIds().includes(`sec:${editing.sectionId}`)) return;
            untracked(() => this.editingText.set(null));
        });

        // Single effect that tracks every input that influences pagination.
        // Reading the signals here registers the dependency; the actual work
        // is deferred to a rAF tick so the DOM has updated to reflect the new
        // template/section state before we measure.
        effect(() => {
            // Track inputs that should trigger a remeasure
            this.template().sections;
            this.previewData();
            this._sheetChunksSigCache.clear();
            this.legend();
            this.legendPosition();
            this.termsAndConditions();
            this.termsPosition();
            this.orientation();
            this.bodyTopPadding();
            this.logoEnabled();
            this.logoY();
            this.logoHeight();
            this.logoAutoFitContent();
            this.showPageNumbers();
            this.pageNumberPosition();
            this.pageNumberDivider();

            // Seed pages with everything in one bucket so the visible
            // rendering has something to show before measurement completes.
            // We only re-seed when the section identity actually changes to
            // avoid clobbering a freshly-computed pagination on minor edits.
            untracked(() => this._seedPagesIfNeeded());

            this._scheduleMeasurement();
        });
    }

    ngAfterViewInit(): void {
        // Re-measure whenever the off-screen section list re-renders so we
        // pick up height changes from edits (text length, table rows, ...)
        this._measureSections.changes.subscribe(() => this._scheduleMeasurement());
        this._reportPages.changes.subscribe(() => this._scheduleMeasurement());
        this._scheduleMeasurement();
        this._host.nativeElement.addEventListener('pointerdown', this._onLockedLayerPointerDown, true);
        this._host.nativeElement.addEventListener('pointerdown', this._onMarqueePointerDownCapture, true);
    }

    /** First paper card; used as the canonical scale + drag/resize anchor. */
    get reportPage(): ElementRef<HTMLDivElement> | undefined {
        return this._reportPages?.first;
    }

    /**
     * Keep `pages` in sync with the latest section references. Pagination
     * groups blocks by sheet, so the flat page order is not the template
     * order. Comparing those lists by index used to collapse every sheet
     * back onto page 1 and jump the viewport there.
     */
    private _seedPagesIfNeeded(): void {
        const sections = this.template().sections || [];
        const current = this.pages();
        const flatCurrent = current.flat();
        const incomingIds = new Set(sections.map((section) => section.id));
        const sameSet =
            flatCurrent.length === sections.length &&
            flatCurrent.every((section) => incomingIds.has(section.id));

        if (!sameSet) {
            const next = sections.length > 0 ? [sections.slice()] : [[]];
            this._replacePages(this._usesPinnedFrames() ? this._pagesFromFrames(sections) : next);
            return;
        }

        const byId = new Map(sections.map((section) => [section.id, section]));
        let referencesChanged = false;
        const refreshed = current.map((page) =>
            page.map((section) => {
                const fresh = byId.get(section.id);
                if (fresh && fresh !== section) referencesChanged = true;
                return fresh ?? section;
            })
        );

        if (referencesChanged) this._replacePages(refreshed);
    }

    private _scheduleMeasurement(): void {
        if (this._measureScheduled) return;
        this._measureScheduled = true;
        if (this._measureFrameId !== null) cancelAnimationFrame(this._measureFrameId);
        this._measureFrameId = requestAnimationFrame(() => {
            this._measureScheduled = false;
            this._measureFrameId = null;
            this._performMeasurement();
        });
    }

    private _performMeasurement(): void {
        const sections = this.template().sections || [];
        if (sections.length === 0) {
            this._setPagesIfDifferent([[]]);
            return;
        }

        if (this.hasFreeLayout()) {
            this._setPagesIfDifferent(this._pagesFromFrames(sections));
            this._scheduleAutoPinMissingFrames();
            this._scheduleContentFit();
            return;
        }

        if (this.thumbnailMode()) {
            this._setPagesIfDifferent([sections.slice()]);
            return;
        }

        const els = this._measureSections?.toArray() || [];
        if (els.length !== sections.length) {
            // Off-screen list hasn't caught up yet; try again next frame.
            this._scheduleMeasurement();
            return;
        }

        // Footer chrome must be measured before packing or the last blocks
        // spill into the Puppeteer footer margin.
        if (this._hasBottomChrome() && !this._measureLegend?.nativeElement) {
            this._scheduleMeasurement();
            return;
        }

        const heights = new Map<string, number>();
        for (const ref of els) {
            const el = ref.nativeElement;
            const id = el.dataset['sectionId'];
            if (!id) continue;
            heights.set(id, el.getBoundingClientRect().height);
        }

        const pageHeightDom = this.pageHeightPx();
        const innerPaddingTopBottom = this._getInnerPaddingTopBottom();
        const legendHeight = this._getLegendHeight();
        const topChromeHeight = this._getTopChromeHeight();
        const firstPageExtraTop = this.viewContentPaddingTop;

        const baseAvailable = Math.max(
            0,
            pageHeightDom - innerPaddingTopBottom - legendHeight - topChromeHeight
        );
        const firstPageAvailable = Math.max(0, baseAvailable - firstPageExtraTop);

        const newPages: ReportSection[][] = [[]];
        let acc = 0;
        let isFirstPage = true;

        for (const section of sections) {
            const h = (heights.get(section.id) || 0) + SECTION_GAP_PX;
            const available = isFirstPage ? firstPageAvailable : baseAvailable;
            const currentBucket = newPages[newPages.length - 1];

            // Start a fresh page when the next section overflows AND the
            // current page already has at least one section. Sections that
            // are larger than a full page just stay on their own page and
            // overflow visually (mirrors how Chromium handles them in print).
            if (currentBucket.length > 0 && acc + h > available) {
                newPages.push([]);
                acc = 0;
                isFirstPage = false;
            }

            newPages[newPages.length - 1].push(section);
            acc += h;
        }

        this._setPagesIfDifferent(newPages);
        this._scheduleAutoPinMissingFrames();
    }

    private _setPagesIfDifferent(newPages: ReportSection[][]): void {
        const current = this.pages();
        // Compare by reference too: same ids with stale object refs (because
        // the builder replaced a section with a spread copy) still need a
        // re-render so the visible cards pick up the latest content.
        const same =
            newPages.length === current.length &&
            newPages.every(
                (p, i) =>
                    p.length === current[i]?.length &&
                    p.every((s, j) => s.id === current[i][j].id && s === current[i][j])
            );
        if (same) return;
        this._replacePages(newPages);
    }

    /** Swap the sheet list without sending the viewport back to page 1. */
    private _replacePages(next: ReportSection[][]): void {
        const host = this._dragViewport();
        const top = host?.scrollTop ?? 0;
        this.pages.set(next);
        if (!host) return;
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                if (host.isConnected) host.scrollTop = top;
            });
        });
    }

    hasBottomChrome(): boolean {
        return (
            Boolean(this.legend()) ||
            Boolean(this.termsAndConditions()) ||
            (this.showPageNumbers() && this.pageNumberPosition().startsWith('bottom'))
        );
    }

    footerAlign(position: string): 'left' | 'center' | 'right' {
        if (position.includes('right') || position === 'right') return 'right';
        if (position.includes('center') || position === 'center') return 'center';
        return 'left';
    }

    private _hasBottomChrome(): boolean {
        return this.hasBottomChrome();
    }

    private _getLegendHeight(): number {
        if (!this._hasBottomChrome()) return 0;
        const el = this._measureLegend?.nativeElement;
        if (!el) return 0;
        return el.getBoundingClientRect().height;
    }

    private _getTopChromeHeight(): number {
        if (!(this.showPageNumbers() && this.pageNumberPosition().startsWith('top'))) return 0;
        const el = this.reportPage?.nativeElement.querySelector('[data-report-top-chrome]') as HTMLElement | null;
        return el?.getBoundingClientRect().height || 28;
    }

    private _getInnerPaddingTopBottom(): number {
        const inner = this.reportPage?.nativeElement.querySelector('[data-report-page-inner]') as HTMLElement | null;
        if (!inner) return 96;
        const style = getComputedStyle(inner);
        return (parseFloat(style.paddingTop) || 0) + (parseFloat(style.paddingBottom) || 0);
    }

    /** Canonical px per layout px. Ignores visual zoom so boxes keep their ratio. */
    private get _scaleFactors(): { x: number; y: number } {
        return this._lockedViewScale ?? this._readViewScale();
    }

    /** Canonical px per screen px. Use this for pointer drag / drop. */
    private get _pointerScaleFactors(): { x: number; y: number } {
        return this._lockedPointerScale ?? this._readPointerScale();
    }

    private _readViewScale(): { x: number; y: number } {
        const el = this.reportPage?.nativeElement;
        if (!el) return { x: 1, y: 1 };
        const currentWidth = el.offsetWidth;
        if (!currentWidth) return { x: 1, y: 1 };
        const scale = this.pageWidthPx() / currentWidth;
        return { x: scale, y: scale };
    }

    private _readPointerScale(): { x: number; y: number } {
        const el = this.reportPage?.nativeElement;
        if (!el) return { x: 1, y: 1 };
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return { x: 1, y: 1 };
        return {
            x: this.pageWidthPx() / rect.width,
            y: this.pageHeightPx() / rect.height,
        };
    }

    // Transforming Input (Canonical) -> View (Screen)
    get viewSignatureX(): number {
        return this.signatureX() / this._scaleFactors.x;
    }

    get viewSignatureY(): number {
        return this.signatureY() / this._scaleFactors.y;
    }

    // Width/Height might need scaling too if they are stored in Canonical px
    get viewSignatureWidth(): number {
        return this.signatureWidth() / this._scaleFactors.x;
    }

    get viewSignatureHeight(): number {
        return this.signatureHeight() / this._scaleFactors.y;
    }

    get viewLogoX(): number {
        return this.logoX() / this._scaleFactors.x;
    }

    get viewLogoY(): number {
        return this.logoY() / this._scaleFactors.y;
    }

    get viewLogoWidth(): number {
        return this.logoWidth() / this._scaleFactors.x;
    }

    get viewLogoHeight(): number {
        return this.logoHeight() / this._scaleFactors.y;
    }

    /** Company logos packed into the header or the footer. A drag stays inside that band. */
    headerLogoViews(): Array<PlacedHeaderLogo & { viewX: number; viewY: number; viewWidth: number; viewHeight: number }> {
        const scale = this._scaleFactors;
        const drag = this.headerLogoDragX();
        return placeCompanyLogos(this._headerLogosForView(), this.pageWidthPx(), this.pageHeightPx()).map((logo) => {
            const x = drag?.id === logo.id ? drag.x : logo.x;
            return {
                ...logo,
                x,
                viewX: x / scale.x,
                viewY: logo.y / scale.y,
                viewWidth: logo.width / scale.x,
                viewHeight: logo.height / scale.y,
            };
        });
    }

    headerBandTopView(): number {
        return HEADER_LOGO_BAND_TOP / this._scaleFactors.y;
    }

    headerBandHeightView(): number {
        return headerLogoBandHeight(this._logosInBand('header')) / this._scaleFactors.y;
    }

    hasHeaderLogos(): boolean {
        return this._logosInBand('header').length > 0;
    }

    headerLogoBorder(id: string): string {
        return this._overlayOutline(this.headerOverlayId(id), '1px dashed rgba(99, 102, 241, 0.85)');
    }

    headerOverlayId(id: string): ReportOverlayId {
        return `hdr:${id}`;
    }

    private _headerLogosForView(): ReportHeaderLogo[] {
        const resize = this.headerLogoResize();
        const drag = this.headerLogoDragX();
        return (this.template()?.headerLogos ?? []).map((logo) => {
            let next = logo;
            if (resize?.id === logo.id) next = { ...next, width: resize.width, height: resize.height };
            if (drag?.id === logo.id) next = { ...next, band: drag.band };
            return next;
        });
    }

    private _logosInBand(band: ReportLogoBand): ReportHeaderLogo[] {
        return this._headerLogosForView().filter((logo) => companyLogoBand(logo) === band);
    }

    get viewWatermarkX(): number {
        return this.watermarkX() / this._scaleFactors.x;
    }

    get viewWatermarkY(): number {
        return this.watermarkY() / this._scaleFactors.y;
    }

    get viewWatermarkWidth(): number {
        return this.watermarkWidth() / this._scaleFactors.x;
    }

    get viewWatermarkHeight(): number {
        return this.watermarkHeight() / this._scaleFactors.y;
    }

    sheetOverlayId(id: string): ReportOverlayId {
        return `img:${id}`;
    }

    sheetImagesForPage(pageIndex: number): ReportSheetImage[] {
        return this.sheetImages().filter((image) => (image.page ?? 0) === pageIndex);
    }

    sheetImageView(image: ReportSheetImage): { x: number; y: number; width: number; height: number } {
        const scales = this._scaleFactors;
        return {
            x: image.x / scales.x,
            y: image.y / scales.y,
            width: image.width / scales.x,
            height: image.height / scales.y,
        };
    }

    sheetImageBorder(id: string): string {
        return this._overlayOutline(this.sheetOverlayId(id), '1px dashed rgba(99, 102, 241, 0.85)');
    }

    private _sheetImageId(target: ReportOverlayId | null): string | null {
        return target?.startsWith('img:') ? target.slice(4) : null;
    }

    private _sheetImage(id: string | null): ReportSheetImage | null {
        if (!id) return null;
        return this.sheetImages().find((image) => image.id === id) ?? null;
    }

    /** Largest size that still fits the stamp box, so widening the box enlarges the text. */
    get viewWatermarkFontSize(): number {
        const height = Math.max(1, this.viewWatermarkHeight);
        const width = Math.max(1, this.viewWatermarkWidth);
        const text = (this.watermarkText() || '').replace(/\s+/g, ' ').trim();
        const heightCap = height * 0.86;
        if (!text) return Math.max(12, Math.min(height * 0.32, heightCap));
        const fromWidth = (width * 0.94) / (text.length * 0.68);
        return Math.max(12, Math.min(fromWidth, heightCap));
    }

    get logoRotateStyle(): string {
        return `rotate(${this.logoRotation()}deg)`;
    }

    get watermarkRotateStyle(): string {
        return `rotate(${this.watermarkRotation()}deg)`;
    }

    /** Keeps the stamp readable on any block color. The slider still lightens or darkens it. */
    watermarkPaintOpacity(): number {
        const value = Number(this.watermarkOpacity());
        const opacity = Number.isFinite(value) ? value : 0.08;
        return Math.min(0.4, Math.max(0.04, opacity));
    }

    get logoOverlayBorder(): string {
        return this._overlayOutline('logo', '1px dashed rgba(99, 102, 241, 0.85)');
    }

    get watermarkOverlayBorder(): string {
        return this._overlayOutline('watermark', '1px dashed rgba(217, 119, 6, 0.9)');
    }

    get signatureOverlayBorder(): string {
        return this._overlayOutline('signature', '1px dashed rgba(99, 102, 241, 0.85)');
    }

    private _overlayOutline(id: ReportOverlayId, outline: string): string {
        return this.isOverlayChosen(id) || this.isLayerPeeked(id) ? outline : 'none';
    }

    isOverlayChosen(id: ReportOverlayId): boolean {
        return this.clickable() && (this.selectedOverlay() === id || this.selectedOverlayIds().includes(id));
    }

    isOverlaySelected(id: ReportOverlayId): boolean {
        return this.clickable() && this.selectedOverlay() === id;
    }

    /** Shared paint order for blocks, images, and stamps. */
    layerZIndex(id: string, fallback: number): number {
        const value = Number(this.layerZ()[id]);
        if (Number.isFinite(value) && value > 0) return clampReportSheetZ(Math.round(value));
        const template = this.template();
        const stored = Number(template ? templateLayerZ(template)[id] : NaN);
        if (Number.isFinite(stored) && stored > 0) return clampReportSheetZ(Math.round(stored));
        const safe = Number.isFinite(fallback) ? fallback : 40;
        return clampReportSheetZ(Math.min(800, Math.max(1, Math.round(safe))));
    }

    isLayerHidden(id: string): boolean {
        if (this.hiddenLayerIds().includes(id)) return true;
        return Boolean(this.template()?.layoutLayerFlags?.[id]?.hidden);
    }

    isLayerLocked(id: string): boolean {
        return this.lockedLayerIds().includes(id);
    }

    isLayerPeeked(id: string): boolean {
        return this.clickable() && this.peekedLayerId() === id;
    }

    /** Hidden layers stay off the sheet, except while the layers panel is locating one. */
    layerVisibility(id: string): string | null {
        return this.isLayerHidden(id) && !this.isLayerPeeked(id) ? 'hidden' : null;
    }

    /** A hidden layer stays faint while the panel is only locating it. */
    layerPeekOpacity(id: string): number | null {
        return this.isLayerPeeked(id) && this.isLayerHidden(id) ? 0.55 : null;
    }

    layerPaintZ(id: string, fallback: number): number {
        if (this.isLayerPeeked(id)) return REPORT_SHEET_Z_PEEK;
        return this.layerZIndex(id, fallback);
    }

    /** Hand on the whole block when that block is selected and no inner piece is. */
    showsSectionMoveHand(section: ReportSection): boolean {
        if (!this.clickable() || !this.reorderable() || this.isLayerQuiet(`sec:${section.id}`)) return false;
        if (this.draggingSectionId() && this.draggingSectionId() !== section.id) return false;
        const chosen = this.selectedSectionId() === section.id || this.isSectionChosen(section);
        if (!chosen) return false;
        if (this.selectedSectionId() === section.id && this.selectedCellKey()) return false;
        return true;
    }

    /** Hand on an inner field or table only after that piece is selected. */
    showsCellMoveHand(section: ReportSection, key: string): boolean {
        if (!this.clickable() || !this.reorderable() || this.isLayerQuiet(`sec:${section.id}`)) return false;
        return this.isCellSelected(section, key);
    }

    showsSectionOutline(section: ReportSection): boolean {
        if (!this.clickable()) return false;
        if (this.isLayerPeeked(`sec:${section.id}`)) return true;
        if (this.isLayerLocked(`sec:${section.id}`) && this.isSectionChosen(section)) return true;
        if (this.isLayerQuiet(`sec:${section.id}`)) return false;
        if (this.isSectionChosen(section) && this.selectedSectionId() !== section.id) return true;
        const textBlock = section.type === 'header' || section.type === 'text';
        return (
            this.selectedSectionId() === section.id &&
            !this.selectedCellKey() &&
            (textBlock ||
                (this.selectedCellPart() !== 'title' &&
                    this.selectedCellPart() !== 'label' &&
                    this.selectedCellPart() !== 'value')) &&
            !this.isShapeSection(section)
        );
    }

    revealLayer(id: string): void {
        const selector = id.startsWith('sec:')
            ? `[data-section-id="${CSS.escape(id.slice(4))}"]`
            : `[data-overlay-id="${CSS.escape(id)}"]`;
        const node = (this._host.nativeElement as HTMLElement).querySelector(selector);
        if (node instanceof HTMLElement) {
            node.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
        }
    }

    private _sectionLocked(section: ReportSection): boolean {
        return this.isLayerLocked(`sec:${section.id}`);
    }

    /** Locked and hidden layers do not take the click, so the block behind them can be edited. */
    isLayerQuiet(id: string): boolean {
        return this.isLayerHidden(id) || this.isLayerLocked(id);
    }

    private _sectionPointer(section: ReportSection): string {
        if (this.isLayerQuiet(`sec:${section.id}`)) return 'none';
        if (this.draggingSectionId() && this.draggingSectionId() !== section.id) return 'none';
        return 'auto';
    }

    selectOverlay(id: ReportOverlayId, event?: Event): void {
        event?.stopPropagation();
        if (!this.clickable()) return;
        this.overlaySelect.emit(id);
    }

    onPaperClick(event: MouseEvent): void {
        if (!this.clickable()) return;
        const target = event.target as HTMLElement | null;
        if (target?.closest('[data-overlay-box]') || target?.closest('[data-report-section]')) {
            return;
        }
        this.backgroundClick.emit();
    }

    /** A click on a locked element names that layer. The element stays locked. */
    private _onLockedLayerPointerDown = (event: PointerEvent): void => {
        if (!this.clickable() || this.thumbnailMode() || this.printCapture() || event.button !== 0) return;
        const origin = event.target as HTMLElement | null;
        if (origin?.closest('[data-section-handle], [data-overlay-handle], [data-cell-handle], [data-inline-edit], [data-move-badge]')) {
            return;
        }
        const id = this._topSheetLayerAt(event.clientX, event.clientY);
        if (!id || !this.isLayerLocked(id)) return;
        event.preventDefault();
        event.stopPropagation();
        this.lockedLayerLocate.emit(id);
    };

    private _topSheetLayerAt(x: number, y: number): string | null {
        const root = this._host.nativeElement as HTMLElement;
        let best: { id: string; z: number } | null = null;
        const consider = (node: HTMLElement, id: string): void => {
            if (this.isLayerHidden(id) && !this.isLayerPeeked(id)) return;
            const style = getComputedStyle(node);
            if (style.display === 'none' || style.visibility === 'hidden') return;
            const rect = node.getBoundingClientRect();
            if (rect.width < 1 || rect.height < 1) return;
            if (x < rect.left || y < rect.top || x > rect.right || y > rect.bottom) return;
            const z = this._paintedZ(node);
            if (!best || z >= best.z) best = { id, z };
        };
        root.querySelectorAll('[data-report-section]').forEach((node) => {
            if (!(node instanceof HTMLElement)) return;
            const sectionId = node.getAttribute('data-section-id');
            if (!sectionId) return;
            const section = (this.template()?.sections ?? []).find((item) => item.id === sectionId);
            if (!section || this.isPageAnchor(section)) return;
            consider(node, `sec:${sectionId}`);
        });
        root.querySelectorAll('[data-overlay-box]').forEach((node) => {
            if (!(node instanceof HTMLElement)) return;
            const overlayId = node.getAttribute('data-overlay-id');
            if (overlayId) consider(node, overlayId);
        });
        return best?.id ?? null;
    }

    private _paintedZ(node: HTMLElement): number {
        let el: HTMLElement | null = node;
        const root = this._host.nativeElement;
        while (el && el !== root) {
            const z = Number(getComputedStyle(el).zIndex);
            if (Number.isFinite(z)) return z;
            el = el.parentElement;
        }
        return 0;
    }

    private _onMarqueePointerDownCapture = (event: PointerEvent): void => {
        this.onMarqueePointerDown(event);
    };

    onMarqueePointerDown(event: PointerEvent): void {
        if (!this.marqueeMode() || !this.clickable() || event.button !== 0) return;
        const origin = event.target as HTMLElement | null;
        if (origin?.closest('[data-section-handle], [data-overlay-handle], [data-cell-handle], [data-inline-edit], [data-move-badge]')) {
            return;
        }
        const hit = this._hitSelectable(origin);
        if (hit && this._hitIsSelected(hit)) return;
        event.stopPropagation();
        event.preventDefault();
        this._marquee = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            additive: event.shiftKey || event.ctrlKey || event.metaKey,
            active: false,
        };
        try {
            (event.currentTarget as HTMLElement | null)?.setPointerCapture?.(event.pointerId);
        } catch {
            /* the host may already have released the pointer */
        }
        window.addEventListener('pointermove', this._onMarqueeMove);
        window.addEventListener('pointerup', this._onMarqueeUp, true);
        window.addEventListener('pointercancel', this._onMarqueeUp, true);
    }

    private _onMarqueeMove = (event: PointerEvent): void => {
        const drag = this._marquee;
        if (!drag || event.pointerId !== drag.pointerId) return;
        const width = Math.abs(event.clientX - drag.startX);
        const height = Math.abs(event.clientY - drag.startY);
        if (!drag.active && width < 4 && height < 4) return;
        drag.active = true;
        event.preventDefault();
        this._paintMarquee({
            left: Math.min(drag.startX, event.clientX),
            top: Math.min(drag.startY, event.clientY),
            width,
            height,
        });
    };

    private _onMarqueeUp = (event: PointerEvent): void => {
        const drag = this._marquee;
        if (!drag || event.pointerId !== drag.pointerId) return;
        window.removeEventListener('pointermove', this._onMarqueeMove);
        window.removeEventListener('pointerup', this._onMarqueeUp, true);
        window.removeEventListener('pointercancel', this._onMarqueeUp, true);
        try {
            this._host.nativeElement.releasePointerCapture(event.pointerId);
        } catch {
            /* the pointer was already released */
        }
        const rect = this.marqueeRect();
        this._marquee = null;
        this._removeMarqueeEl();
        if (!drag.active || !rect) {
            const at = document.elementFromPoint(drag.startX, drag.startY) as HTMLElement | null;
            const clicked = this._hitSelectable(at);
            if (!clicked) {
                if (!drag.additive) this.boxSelectionChange.emit({ sectionIds: [], overlayIds: [] });
                return;
            }
            this._emitBoxSelection(
                clicked.kind === 'section' ? [clicked.id] : [],
                clicked.kind === 'overlay' ? [clicked.id as ReportOverlayId] : [],
                drag.additive
            );
            return;
        }
        this._finishMarquee(rect, drag.additive);
        this._swallowNextClick();
    };

    private _finishMarquee(rect: { left: number; top: number; width: number; height: number }, additive: boolean): void {
        const box = new DOMRect(rect.left, rect.top, rect.width, rect.height);
        const sectionIds: string[] = [];
        const overlayIds: ReportOverlayId[] = [];
        const seenSections = new Set<string>();
        const seenOverlays = new Set<string>();
        this._host.nativeElement.querySelectorAll('[data-report-section]').forEach((node) => {
            if (!(node instanceof HTMLElement)) return;
            const id = node.getAttribute('data-section-id');
            if (!id || seenSections.has(id) || this.isLayerHidden(`sec:${id}`)) return;
            const section = (this.template().sections ?? []).find((item) => item.id === id);
            if (!section || this.isPageAnchor(section)) return;
            const bounds = node.getBoundingClientRect();
            if (!this._rectsOverlap(bounds, box) || this._marqueeInside(bounds, box)) return;
            seenSections.add(id);
            sectionIds.push(id);
        });
        this._host.nativeElement.querySelectorAll('[data-overlay-box]').forEach((node) => {
            if (!(node instanceof HTMLElement)) return;
            const id = node.getAttribute('data-overlay-id');
            if (!id || seenOverlays.has(id) || this.isLayerHidden(id)) return;
            const bounds = node.getBoundingClientRect();
            if (!this._rectsOverlap(bounds, box) || this._marqueeInside(bounds, box)) return;
            seenOverlays.add(id);
            overlayIds.push(id as ReportOverlayId);
        });
        this._emitBoxSelection(sectionIds, overlayIds, additive);
    }

    private _emitBoxSelection(sectionIds: string[], overlayIds: ReportOverlayId[], additive: boolean): void {
        if (!additive) {
            this.boxSelectionChange.emit({ sectionIds, overlayIds });
            return;
        }
        this.boxSelectionChange.emit({
            sectionIds: [...new Set([...this.selectedSectionIds(), ...sectionIds])],
            overlayIds: [...new Set([...this.selectedOverlayIds(), ...overlayIds])],
        });
    }

    private _hitSelectable(origin: HTMLElement | null): { kind: 'section' | 'overlay'; id: string } | null {
        const sectionEl = origin?.closest('[data-report-section]') as HTMLElement | null;
        const sectionId = sectionEl?.getAttribute('data-section-id');
        if (sectionId && !this.isLayerQuiet(`sec:${sectionId}`)) {
            const section = (this.template().sections ?? []).find((item) => item.id === sectionId);
            if (section && !this.isPageAnchor(section)) return { kind: 'section', id: sectionId };
        }
        const overlayEl = origin?.closest('[data-overlay-box]') as HTMLElement | null;
        const overlayId = overlayEl?.getAttribute('data-overlay-id');
        if (overlayId && !this.isLayerQuiet(overlayId)) return { kind: 'overlay', id: overlayId };
        return null;
    }

    private _hitIsSelected(hit: { kind: 'section' | 'overlay'; id: string }): boolean {
        if (hit.kind === 'section') {
            return this.selectedSectionId() === hit.id || this.selectedSectionIds().includes(hit.id);
        }
        return this.selectedOverlay() === hit.id || this.selectedOverlayIds().includes(hit.id as ReportOverlayId);
    }

    private _paintMarquee(rect: { left: number; top: number; width: number; height: number }): void {
        this.marqueeRect.set(rect);
        let el = this._marqueeEl;
        if (!el) {
            el = document.createElement('div');
            el.setAttribute('data-report-marquee', '');
            el.style.position = 'fixed';
            el.style.zIndex = String(REPORT_UI_Z_MARQUEE);
            el.style.pointerEvents = 'none';
            el.style.border = '1px solid rgb(67, 56, 202)';
            el.style.background = 'rgba(79, 70, 229, 0.28)';
            document.body.appendChild(el);
            this._marqueeEl = el;
        }
        el.style.left = `${rect.left}px`;
        el.style.top = `${rect.top}px`;
        el.style.width = `${rect.width}px`;
        el.style.height = `${rect.height}px`;
    }

    private _removeMarqueeEl(): void {
        this._marqueeEl?.remove();
        this._marqueeEl = null;
        this.marqueeRect.set(null);
    }

    private _rectsOverlap(left: DOMRect, right: DOMRect): boolean {
        return left.right >= right.left && left.left <= right.right && left.bottom >= right.top && left.top <= right.bottom;
    }

    /** The shaded area sits inside this object, so the object behind stays put. */
    private _marqueeInside(element: DOMRect, marquee: DOMRect): boolean {
        return element.left < marquee.left && element.top < marquee.top && element.right > marquee.right && element.bottom > marquee.bottom;
    }

    private _swallowNextClick(): void {
        const stop = (event: Event) => {
            event.preventDefault();
            event.stopPropagation();
            window.removeEventListener('click', stop, true);
        };
        window.addEventListener('click', stop, true);
    }

    onPaperContextMenu(event: MouseEvent): void {
        if (!this.clickable() || !this.customContextMenu()) return;
        const target = event.target as HTMLElement | null;
        if (
            target?.closest('[data-overlay-box]') ||
            target?.closest('[data-report-section]') ||
            target?.closest('[data-report-cell]')
        ) {
            return;
        }
        event.preventDefault();
        event.stopPropagation();
        this.paperContextMenu.emit({ x: event.clientX, y: event.clientY });
    }

    /** Sheet coordinates under the pointer, for dropping new overlays. */
    canonicalPointAt(clientX: number, clientY: number): { x: number; y: number; page: number } {
        const page = this._pageIndexAtPoint(clientX, clientY, 0);
        const inner = this._pageInner(page);
        if (!inner) return { x: 48, y: 48, page };
        const origin = this._innerOrigin(inner);
        const scales = this._pointerScaleFactors;
        return {
            page,
            x: Math.max(0, (clientX - origin.left) * scales.x),
            y: Math.max(0, (clientY - origin.top) * scales.y),
        };
    }

    /** Top-left of a new block at the pointer, on the sheet under the cursor. */
    frameAtPointer(clientX: number, clientY: number, width: number, height: number): ReportSectionFrame | null {
        const pageCount = this._reportPages?.length ?? 0;
        if (!pageCount) return null;
        let page = this._pageForDrag(clientX, clientY, 0);
        if (page < 0) page = 0;
        if (page >= pageCount) page = pageCount - 1;
        const inner = this._pageInner(page);
        if (!inner) return null;
        const origin = this._innerOrigin(inner);
        const scales = this._pointerScaleFactors;
        const maxX = Math.max(0, this.pageWidthPx() - width);
        const x = Math.min(Math.max(0, Math.round((clientX - origin.left) * scales.x)), maxX);
        return this.fitFrameOnSheet({
            page,
            x,
            y: Math.max(0, Math.round((clientY - origin.top) * scales.y)),
            width,
            height,
        });
    }

    /** Section under the pointer, used when dropping a field or nested table. */
    sectionIdAt(clientX: number, clientY: number): string | null {
        const stack = document.elementsFromPoint(clientX, clientY);
        for (const node of stack) {
            const host = (node as HTMLElement).closest?.('[data-report-section]');
            const id = host?.getAttribute('data-section-id');
            if (id) return id;
        }
        return null;
    }

    onSectionActivate(section: ReportSection, event: Event): void {
        event.stopPropagation();
        if (this._sectionLocked(section)) return;
        if (this._sectionDragMoved) {
            this._sectionDragMoved = false;
            return;
        }
        if ((event.target as HTMLElement | null)?.closest('[data-inline-edit]')) return;
        if (!this.clickable() || !this.sectionClick()) return;
        const additive =
            event instanceof MouseEvent && (event.shiftKey || event.ctrlKey || event.metaKey);
        if (additive) {
            this.sectionClick()?.(section, { additive: true });
            return;
        }
        const host = event.target as HTMLElement | null;
        const fieldPart = host?.closest('[data-field-part]')?.getAttribute('data-field-part');
        if (fieldPart === 'label' || fieldPart === 'value') {
            this._keepCellSelection = false;
            this.cellSelect.emit({ section, key: null, part: fieldPart });
            this.sectionClick()!(section);
            return;
        }
        if (host?.closest('[data-sheet-role="title"]')) {
            this._keepCellSelection = false;
            this.cellSelect.emit({ section, key: null, part: 'title' });
            this.sectionClick()!(section);
            return;
        }
        const cell = host?.closest('[data-report-cell]');
        const cellKey = cell?.getAttribute('data-cell-key');
        if (cellKey) {
            this._keepCellSelection = false;
            const rawPart = host?.closest('[data-cell-part]')?.getAttribute('data-cell-part');
            const part: ReportCellPart = rawPart === 'label' || rawPart === 'value' ? rawPart : 'cell';
            this.cellSelect.emit({ section, key: cellKey, part });
            this.sectionClick()!(section);
            return;
        }
        if (this._keepCellSelection) {
            this._keepCellSelection = false;
            this.sectionClick()!(section);
            return;
        }
        this.cellSelect.emit({ section, key: null, part: 'cell' });
        this.sectionClick()!(section);
    }

    /** Title and free text are edited on the sheet. A click only selects them. */
    isCanvasText(kind: string): boolean {
        return kind === 'title' || kind === 'body' || kind === 'itemTitle';
    }

    /** Query values stay as data. Everything else on the sheet can be typed. */
    showsTextCursor(kind: string, measure?: boolean): boolean {
        return this.canInlineEdit(measure) && kind !== 'cellValue';
    }

    onSheetTextPointerDown(kind: string, event: Event): void {
        if (this.reorderable()) return;
        if (!this.isCanvasText(kind)) event.stopPropagation();
    }

    jumpAnchorId(sectionId: string): string {
        return reportJumpAnchorId(sectionId);
    }

    jumpHref(item?: { linkToSectionId?: string; linkUrl?: string } | string | null): string | null {
        if (typeof item === 'string') return reportClickHref({ linkToSectionId: item });
        return reportClickHref(item);
    }

    isExternalJump(href?: string | null): boolean {
        return isExternalReportHref(href);
    }

    isPairInline(section: ReportSection): boolean {
        if (section.pairLayout === 'inline') return true;
        if (section.pairLayout === 'stack') return false;
        return section.type === 'card';
    }

    onJumpClick(event: MouseEvent): void {
        if (this.clickable() && !this.printCapture()) {
            event.preventDefault();
            return;
        }
        const href = (event.currentTarget as HTMLAnchorElement | null)?.getAttribute('href') || '';
        if (isExternalReportHref(href)) return;
        const id = href.startsWith('#') ? href.slice(1) : '';
        if (!id) return;
        event.preventDefault();
        const target = this._host.nativeElement.querySelector(`#${id}`);
        target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    onSheetTextClick(
        section: ReportSection,
        kind: string,
        event: Event,
        key?: string,
        fallback = ''
    ): void {
        if (this.clickable() && !this.printCapture()) event.preventDefault();
        this._editSheetText(section, kind, event, key, fallback);
    }

    onSheetTextDoubleClick(
        section: ReportSection,
        kind: string,
        event: Event,
        key?: string,
        fallback = ''
    ): void {
        if (this.isEditingText(section.id, kind, key)) return;
        this._editSheetText(section, kind, event, key, fallback);
    }

    /** One click on sheet text opens the caret where the pointer is. */
    private _editSheetText(
        section: ReportSection,
        kind: string,
        event: Event,
        key?: string,
        fallback = ''
    ): void {
        if (kind === 'cellValue' || !this.canInlineEdit() || this._sectionDragMoved || this._cellDragMoved) return;
        event.preventDefault();
        event.stopPropagation();
        this._pendingCaret = this._textOffsetAt(event);
        this._selectAllOnFocus = false;
        this.startInlineEdit(section, kind, event, key, fallback);
    }

    /** Open the words of a title or text block, ready to replace or to type the first character. */
    beginInlineEdit(sectionId: string, replaceWith?: string): void {
        const section = (this.template().sections ?? []).find((item) => item.id === sectionId);
        if (!section || this._sectionLocked(section) || !this.canInlineEdit()) return;
        const kind: ReportInlineTextKind = section.type === 'text' ? 'body' : 'title';
        this._clearSectionDrag();
        this._flushInlineEdit();
        this._suppressInlineBlur = true;
        this.sectionClick()?.(section);
        this.cellSelect.emit({ section, key: null, part: kind === 'title' ? 'title' : 'cell' });
        this._inlineSeedValue = this._inlineSeed(section, kind);
        this.inlineDraft.set(replaceWith ?? this._inlineSeedValue);
        this._pendingCaret = null;
        this._selectAllOnFocus = replaceWith == null;
        this.editingText.set({ sectionId: section.id, kind });
        queueMicrotask(() => {
            this._suppressInlineBlur = false;
            this._focusInlineEditor();
        });
    }

    canInlineEdit(measure?: boolean): boolean {
        return Boolean(
            this.clickable() && this.sectionClick() && !this.thumbnailMode() && !this.printCapture() && !measure
        );
    }

    isEditingText(sectionId: string, kind: string, key?: string | null): boolean {
        const current = this.editingText();
        return (
            !!current &&
            current.sectionId === sectionId &&
            current.kind === kind &&
            (current.key ?? '') === (key ?? '')
        );
    }

    sheetTextContext(
        section: ReportSection,
        kind: ReportInlineTextKind | string,
        text: string,
        measure?: boolean,
        multiline = false,
        key?: string,
        fallback?: string
    ): {
        section: ReportSection;
        kind: string;
        text: string;
        measure?: boolean;
        key?: string;
        fallback?: string;
        multiline?: boolean;
    } {
        return { section, kind, text, measure, multiline, key, fallback };
    }

    startInlineEdit(
        section: ReportSection,
        kind: ReportInlineTextKind | string,
        event: Event,
        key?: string,
        fallback = ''
    ): void {
        event.preventDefault();
        event.stopPropagation();
        if (!this.canInlineEdit() || this._sectionLocked(section)) return;
        const editKind = kind as ReportInlineTextKind;
        this._clearSectionDrag();
        this._flushInlineEdit();
        this._suppressInlineBlur = true;
        this.sectionClick()?.(section);
        const onTitle = Boolean((event.target as HTMLElement | null)?.closest('[data-sheet-role="title"]'));
        if (section.type === 'field' && (editKind === 'title' || editKind === 'cellValue' || editKind === 'cellLabel')) {
            this.cellSelect.emit({
                section,
                key: null,
                part: editKind === 'cellValue' ? 'value' : 'label',
            });
        } else if ((editKind === 'cellLabel' || editKind === 'cellValue') && key) {
            this.cellSelect.emit({
                section,
                key: key.split('#')[0],
                part: editKind === 'cellLabel' ? 'label' : 'value',
            });
        } else if (onTitle) {
            this.cellSelect.emit({ section, key: null, part: 'title' });
        } else {
            this.cellSelect.emit({ section, key: null, part: 'cell' });
        }
        // Values come from each query, so a value cell is selected for styling but never rewritten.
        if (editKind === 'cellValue') return;
        this._inlineSeedValue = this._inlineSeed(section, editKind, key, fallback);
        this.inlineDraft.set(this._inlineSeedValue);
        this.editingText.set({ sectionId: section.id, kind: editKind, ...(key ? { key } : {}) });
        queueMicrotask(() => {
            this._suppressInlineBlur = false;
            this._focusInlineEditor();
        });
    }

    onInlineDraftInput(event: Event): void {
        const el = event.target as HTMLInputElement | HTMLTextAreaElement;
        this.inlineDraft.set(el.value);
        this._fitInlineEditor(el);
        if (el.classList.contains('hug-field')) this._scheduleContentFit();
    }

    onInlineRichInput(event: Event): void {
        const el = event.target as HTMLElement;
        this.inlineDraft.set(el.innerHTML);
        this._scheduleContentFit();
    }

    isRichTableEdit(section: ReportSection, kind: string, key?: string | null): boolean {
        return this.isEditingText(section.id, kind, key) && hasPastedTable(this.inlineDraft());
    }

    sectionHasRichTable(section: ReportSection): boolean {
        const editing = this.editingText();
        if (editing?.sectionId === section.id && (editing.kind === 'body' || editing.kind === 'title')) {
            return hasPastedTable(this.inlineDraft());
        }
        return hasPastedTable(section.staticContent || (section.type === 'header' ? section.label : ''));
    }

    /** Inspector chrome as CSS variables Angular can bind without ngStyle sanitizing them away. */
    richTableChrome(section: ReportSection) {
        return resolveTableChrome(section.style);
    }

    onInlinePaste(event: ClipboardEvent, multiline: boolean): void {
        if (!multiline) return;
        const html = event.clipboardData?.getData('text/html') || '';
        const plain = event.clipboardData?.getData('text/plain') || '';
        const fragment = pasteTablesFromClipboard(html, plain);
        if (!fragment) return;
        event.preventDefault();
        event.stopPropagation();
        this._selectAllOnFocus = false;
        const target = event.target as HTMLElement | null;
        if (target?.isContentEditable) {
            this._insertHtmlAtCaret(fragment);
            this.inlineDraft.set(target.innerHTML);
            this._scheduleContentFit();
            return;
        }
        if (target instanceof HTMLTextAreaElement) {
            const start = target.selectionStart ?? target.value.length;
            const end = target.selectionEnd ?? start;
            this.inlineDraft.set(insertHtmlAtPlainSelection(target.value, start, end, fragment));
            requestAnimationFrame(() => {
                this._focusInlineEditor();
                this._scheduleContentFit();
            });
        }
    }

    onInlineKeydown(event: KeyboardEvent, multiline: boolean): void {
        if (event.key === 'Escape') {
            event.preventDefault();
            this.commitInlineEdit();
            return;
        }
        if (event.key === 'Enter' && (!multiline || event.ctrlKey || event.metaKey)) {
            event.preventDefault();
            this.commitInlineEdit();
        }
    }

    commitInlineEdit(): void {
        if (this._suppressInlineBlur) return;
        this._flushInlineEdit();
    }

    private _flushInlineEdit(): void {
        const editing = this.editingText();
        if (!editing) return;
        const raw = this.inlineDraft();
        const value = hasPastedTable(raw) ? sanitizePastedHtml(raw) : raw;
        this.editingText.set(null);
        if (value === this._inlineSeedValue) return;
        this.inlineTextChange.emit({ ...editing, value });
    }

    private _inlineSeed(
        section: ReportSection,
        kind: ReportInlineTextKind,
        key?: string,
        fallback = ''
    ): string {
        if (kind === 'body') return section.staticContent || '';
        if (kind === 'itemTitle') return section.itemTitle || fallback || '';
        if (kind === 'itemTemplate') return section.itemTemplate || fallback || '';
        if (kind === 'cellLabel' && key) {
            return this.entryLabel(section, { key, label: fallback || key });
        }
        if (section.type === 'header') return section.staticContent || this._sectionDisplayLabel(section);
        return this._sectionDisplayLabel(section);
    }

    /**
     * The editor renders on the next change detection, so it may not exist yet.
     * An editor that never got focus never blurs, and would stay on the sheet.
     */
    private _focusInlineEditor(attempt = 0): void {
        if (!this.editingText()) return;
        const el = this._host.nativeElement.querySelector('[data-inline-edit]') as
            | HTMLInputElement
            | HTMLTextAreaElement
            | HTMLElement
            | null;
        if (!el) {
            if (attempt < 5) requestAnimationFrame(() => this._focusInlineEditor(attempt + 1));
            return;
        }
        if (el instanceof HTMLElement && el.isContentEditable) {
            if (!el.innerHTML.trim()) el.innerHTML = sanitizePastedHtml(this.inlineDraft());
            el.focus();
            this._placeRichCaret(el, this._selectAllOnFocus, this._takePendingCaret());
            this._selectAllOnFocus = false;
            this._scheduleContentFit();
            return;
        }
        const field = el as HTMLInputElement | HTMLTextAreaElement;
        field.focus();
        this._placeFieldCaret(field);
        this._fitInlineEditor(field);
    }

    private _placeFieldCaret(field: HTMLInputElement | HTMLTextAreaElement): void {
        const pending = this._takePendingCaret();
        if (this._selectAllOnFocus) {
            field.select();
            this._selectAllOnFocus = false;
            return;
        }
        const index = pending == null ? field.value.length : Math.max(0, Math.min(pending, field.value.length));
        field.setSelectionRange(index, index);
    }

    private _takePendingCaret(): number | null {
        const offset = this._pendingCaret;
        this._pendingCaret = null;
        return offset;
    }

    /** Character under the double-click, measured on the text that is still on the sheet. */
    private _textOffsetAt(event: Event): number | null {
        if (!(event instanceof MouseEvent)) return null;
        const host = (event.target as HTMLElement | null)?.closest('[data-sheet-text]') as HTMLElement | null;
        if (!host) return null;
        const previous = host.style.userSelect;
        host.style.userSelect = 'text';
        const hit = this._caretFromPoint(event.clientX, event.clientY);
        host.style.userSelect = previous;
        if (!hit || !host.contains(hit.node)) return null;
        const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
        let index = 0;
        let current = walker.nextNode();
        while (current) {
            if (current.parentElement?.closest('[data-rule-badge]')) {
                current = walker.nextNode();
                continue;
            }
            if (current === hit.node) {
                return index + Math.min(hit.offset, current.textContent?.length ?? 0);
            }
            index += current.textContent?.length ?? 0;
            current = walker.nextNode();
        }
        return null;
    }

    private _caretFromPoint(x: number, y: number): { node: Node; offset: number } | null {
        const doc = document as Document & {
            caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node; offset: number } | null;
            caretRangeFromPoint?: (x: number, y: number) => Range | null;
        };
        const position = doc.caretPositionFromPoint?.(x, y);
        if (position?.offsetNode) return { node: position.offsetNode, offset: position.offset };
        const range = doc.caretRangeFromPoint?.(x, y);
        if (!range) return null;
        return { node: range.startContainer, offset: range.startOffset };
    }

    private _placeRichCaret(el: HTMLElement, selectAll: boolean, plainOffset?: number | null): void {
        const selection = window.getSelection();
        if (!selection) return;
        if (!selectAll && plainOffset != null) {
            const placed = this._rangeAtPlainOffset(el, plainOffset);
            if (placed) {
                selection.removeAllRanges();
                selection.addRange(placed);
                return;
            }
        }
        const range = document.createRange();
        range.selectNodeContents(el);
        if (!selectAll) range.collapse(false);
        selection.removeAllRanges();
        selection.addRange(range);
    }

    private _rangeAtPlainOffset(root: HTMLElement, offset: number): Range | null {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let remaining = Math.max(0, offset);
        let current = walker.nextNode();
        let last: Text | null = null;
        while (current) {
            const text = current as Text;
            last = text;
            const length = text.textContent?.length ?? 0;
            if (remaining <= length) {
                const range = document.createRange();
                range.setStart(text, remaining);
                range.collapse(true);
                return range;
            }
            remaining -= length;
            current = walker.nextNode();
        }
        if (!last) return null;
        const range = document.createRange();
        range.setStart(last, last.textContent?.length ?? 0);
        range.collapse(true);
        return range;
    }

    private _insertHtmlAtCaret(html: string): void {
        const selection = window.getSelection();
        if (!selection || selection.rangeCount === 0) {
            document.execCommand('insertHTML', false, html);
            return;
        }
        const range = selection.getRangeAt(0);
        range.deleteContents();
        const holder = document.createElement('div');
        holder.innerHTML = sanitizePastedHtml(html);
        const frag = document.createDocumentFragment();
        let last: ChildNode | null = null;
        while (holder.firstChild) {
            last = holder.firstChild;
            frag.appendChild(holder.firstChild);
        }
        range.insertNode(frag);
        if (last) {
            range.setStartAfter(last);
            range.collapse(true);
            selection.removeAllRanges();
            selection.addRange(range);
        }
    }

    private _fitInlineEditor(el: HTMLInputElement | HTMLTextAreaElement): void {
        if (!(el instanceof HTMLTextAreaElement)) return;
        if (el.classList.contains('hug-field')) {
            const sizing = getComputedStyle(el).getPropertyValue('field-sizing').trim();
            // An explicit height overrides field-sizing and scrollHeight adds a blank line.
            if (sizing === 'content') {
                el.style.width = '';
                el.style.height = '';
                return;
            }
            const rawCap = el.style.maxWidth;
            const cap = rawCap.endsWith('px') ? parseFloat(rawCap) : (el.parentElement?.clientWidth ?? 0);
            el.style.width = '0px';
            const grown = Math.max(8, el.scrollWidth);
            el.style.width = `${cap > 0 ? Math.min(cap, grown) : grown}px`;
        }
        el.style.height = '0px';
        el.style.height = `${el.scrollHeight}px`;
    }

    /** A press anywhere else on the sheet closes the editor, even when that press keeps focus. */
    private _onHostPointerDownCapture = (event: PointerEvent): void => {
        if (!this.editingText()) return;
        if ((event.target as HTMLElement | null)?.closest('[data-inline-edit]')) return;
        this.commitInlineEdit();
    };

    onSectionPointerDown(section: ReportSection, event: PointerEvent): void {
        if (!this.clickable() || !this.reorderable() || event.button !== 0 || this._sectionLocked(section)) return;
        const origin = event.target as HTMLElement | null;
        if (origin?.closest('[data-overlay-box]') || origin?.closest('[data-overlay-handle]')) return;
        if (origin?.closest('[data-section-handle]') || origin?.closest('[data-cell-handle]')) return;
        if (origin?.closest('[data-inline-edit]')) return;
        const cellKey = origin?.closest('[data-report-cell]')?.getAttribute('data-cell-key') ?? null;
        const rawPart = origin?.closest('[data-cell-part]')?.getAttribute('data-cell-part');
        const cellPart: ReportCellPart = rawPart === 'label' || rawPart === 'value' ? rawPart : 'cell';
        this._sectionDragMoved = false;
        this._sectionDrag = {
            id: section.id,
            pointerId: event.pointerId,
            startClientX: event.clientX,
            startClientY: event.clientY,
            startFrame: this._visualFrame(section) ?? { page: 0, x: 0, y: 0, width: 0 },
            scrollTopAtStart: this._dragViewport()?.scrollTop ?? 0,
            active: false,
            cellKey,
            cellPart,
            host: event.currentTarget as HTMLElement | null,
            companions: [],
            overlayMates: [],
        };
        window.addEventListener('pointermove', this._onWindowSectionMove);
        window.addEventListener('pointerup', this._onWindowSectionUp, true);
        window.addEventListener('pointercancel', this._onWindowSectionUp, true);
    }

    startSectionResize(
        section: ReportSection,
        event: PointerEvent,
        handle: ReportResizeHandle = 'se'
    ): void {
        if (!this.clickable() || event.button !== 0 || this._sectionLocked(section)) return;
        event.preventDefault();
        event.stopPropagation();
        const frame = this.displayFrame(section);
        if (!frame) return;
        this._clearSectionDrag();
        const scalesFont = this._resizeScalesFont(section);
        const fixed = this._locksFrameHeight(section) || section.type === 'image';
        const vertical = /[ns]/.test(handle);
        const slice = vertical && this._splitsAcrossSheets(section) ? this._primarySlice(section.id) : null;
        let width = frame.width;
        let height = slice?.height || frame.height;
        const host = (event.currentTarget as HTMLElement | null)?.closest('[data-report-section]') as HTMLElement | null;
        const scales = this._scaleFactors;
        if (!width || !height) {
            width ||= host ? host.offsetWidth * scales.x : 48;
            height ||= host ? host.offsetHeight * scales.y : 48;
        }
        const boxWidth = scalesFont && host?.offsetWidth ? host.offsetWidth * scales.x : width || 48;
        const boxHeight = scalesFont && host?.offsetHeight ? host.offsetHeight * scales.y : height || 48;
        this._sectionResize = {
            id: section.id,
            pointerId: event.pointerId,
            handle,
            startClientX: event.clientX,
            startClientY: event.clientY,
            startFrame: {
                ...frame,
                width: width || 48,
                height: height || 48,
                ...(slice ? { y: slice.y, page: slice.page } : {}),
            },
            keepRatio: this.isShapeSection(section) && this.shapeKeepRatio(section),
            rotation: this.sectionRotation(section),
            minSize: scalesFont ? 4 : fixed ? 12 : 40,
            tracksMinHeight: !fixed,
            sizedSlice: Boolean(slice),
            scalesFont,
            startFont: scalesFont ? this.roleFontSize(section, 'title') : 16,
            startBoxWidth: boxWidth,
            startBoxHeight: boxHeight,
            textAlign: scalesFont ? this.roleTextAlign(section, 'title') : 'left',
        };
        this._setSheetDragging(true);
        document.body.style.userSelect = 'none';
        document.body.style.cursor = resizeCursor(handle);
        window.addEventListener('pointermove', this._onWindowSectionResizeMove);
        window.addEventListener('pointerup', this._onWindowSectionResizeUp, true);
        window.addEventListener('pointercancel', this._onWindowSectionResizeUp, true);
    }

    startSectionRotate(section: ReportSection, event: PointerEvent): void {
        if (!this.clickable() || event.button !== 0 || this._sectionLocked(section)) return;
        event.preventDefault();
        event.stopPropagation();
        const box = (event.currentTarget as HTMLElement).closest('[data-report-section]') as HTMLElement | null;
        if (!box) return;
        const rect = box.getBoundingClientRect();
        this._clearSectionDrag();
        this._sectionRotate = {
            id: section.id,
            pointerId: event.pointerId,
            centerX: rect.left + rect.width / 2,
            centerY: rect.top + rect.height / 2,
            startAngle: Math.atan2(event.clientY - (rect.top + rect.height / 2), event.clientX - (rect.left + rect.width / 2)),
            startRotation: this.sectionRotation(section),
        };
        this._setSheetDragging(true);
        document.body.style.userSelect = 'none';
        document.body.style.cursor = 'grabbing';
        window.addEventListener('pointermove', this._onWindowSectionRotateMove);
        window.addEventListener('pointerup', this._onWindowSectionRotateUp, true);
        window.addEventListener('pointercancel', this._onWindowSectionRotateUp, true);
    }

    private _onWindowSectionResizeMove = (event: PointerEvent): void => {
        const resize = this._sectionResize;
        if (!resize || event.pointerId !== resize.pointerId) return;
        event.preventDefault();
        this._pendingResizePoint = { x: event.clientX, y: event.clientY };
        if (this._resizeRaf !== null) return;
        this._resizeRaf = requestAnimationFrame(() => {
            this._resizeRaf = null;
            const point = this._pendingResizePoint;
            if (!point || !this._sectionResize) return;
            this._applySectionResize(point.x, point.y);
        });
    };

    private _applySectionResize(clientX: number, clientY: number): void {
        const resize = this._sectionResize;
        if (!resize) return;
        const scales = this._pointerScaleFactors;
        const start = resize.startFrame;
        const startW = resize.scalesFont ? resize.startBoxWidth || start.width || 48 : start.width || 48;
        const startH = resize.scalesFont ? resize.startBoxHeight || start.height || 48 : start.height || 48;
        const rad = (-resize.rotation * Math.PI) / 180;
        const dx = (clientX - resize.startClientX) * scales.x;
        const dy = (clientY - resize.startClientY) * scales.y;
        const localX = dx * Math.cos(rad) - dy * Math.sin(rad);
        const localY = dx * Math.sin(rad) + dy * Math.cos(rad);
        let width = startW;
        let height = startH;
        let x = start.x;
        let y = start.y;
        if (resize.handle.includes('e')) width = startW + localX;
        if (resize.handle.includes('w')) {
            width = startW - localX;
            x = start.x + localX;
        }
        if (resize.handle.includes('s')) height = startH + localY;
        if (resize.handle.includes('n')) {
            height = startH - localY;
            y = start.y + localY;
        }
        if (resize.keepRatio) {
            const ratio = startW / Math.max(1, startH);
            const fromWidth = Math.abs(width - startW) >= Math.abs(height - startH);
            if (fromWidth) height = width / ratio;
            else width = height * ratio;
            if (resize.handle.includes('w')) x = start.x + startW - width;
            if (resize.handle.includes('n')) y = start.y + startH - height;
        }
        width = Math.max(resize.minSize, width);
        height = Math.max(resize.minSize, height);
        if (resize.scalesFont) {
            this._applyFontResize(resize, width, height);
            return;
        }
        const prev = this.liveFrames()[resize.id];
        if (prev && prev.x === x && prev.y === y && prev.width === width && prev.height === height) return;
        this.liveFrames.update((current) => ({
            ...current,
            [resize.id]: {
                ...start,
                x,
                y,
                width,
                height,
                ...(resize.tracksMinHeight && /[ns]/.test(resize.handle) ? { minHeight: Math.round(height) } : {}),
            },
        }));
    };

    private _onWindowSectionResizeUp = (event: PointerEvent): void => {
        const resize = this._sectionResize;
        if (!resize || event.pointerId !== resize.pointerId) return;
        this._pendingResizePoint = { x: event.clientX, y: event.clientY };
        this._flushSectionResizeRaf();
        this._applySectionResize(event.clientX, event.clientY);
        const frame = this.liveFrames()[resize.id];
        this._sectionResize = null;
        this._pendingResizePoint = null;
        window.removeEventListener('pointermove', this._onWindowSectionResizeMove);
        window.removeEventListener('pointerup', this._onWindowSectionResizeUp, true);
        window.removeEventListener('pointercancel', this._onWindowSectionResizeUp, true);
        document.body.style.userSelect = '';
        document.body.style.cursor = '';
        const moved =
            Math.abs(event.clientX - resize.startClientX) > 2 || Math.abs(event.clientY - resize.startClientY) > 2;
        if (resize.scalesFont) {
            this._commitFontResize(resize, moved, frame);
        } else if (frame && moved) {
            const next = resize.sizedSlice ? this._resizedFlowFrame(resize.id, frame) : frame;
            this.sectionFrameChange.emit({ id: resize.id, frame: next });
        }
        this.liveFrames.set({});
        this._setSheetDragging(false);
        this._scheduleContentFit();
    };

    /** Pulling a title or text handle grows or shrinks the letters. */
    private _applyFontResize(
        resize: {
            id: string;
            handle: ReportResizeHandle;
            startFrame: ReportSectionFrame;
            rotation: number;
            startFont: number;
            startBoxWidth: number;
            startBoxHeight: number;
            textAlign: string;
        },
        width: number,
        height: number
    ): void {
        const startW = resize.startBoxWidth || 48;
        const startH = resize.startBoxHeight || 48;
        const sx = width / startW;
        const sy = height / startH;
        let scale = (sx + sy) / 2;
        if (!Number.isFinite(scale) || scale <= 0) scale = 1;
        const startFont = resize.startFont || 16;
        scale = Math.min(72 / startFont, Math.max(8 / startFont, scale));
        let x = resize.startFrame.x;
        const y = resize.startFrame.y;
        if (!resize.rotation) {
            const growW = startW * (scale - 1);
            if (resize.textAlign === 'center') x += growW / 2;
            else if (resize.textAlign === 'right') x += growW;
        }
        const prevScale = this.liveFontScales()[resize.id];
        const prev = this.liveFrames()[resize.id];
        if (prevScale === scale && prev && prev.x === x && prev.y === y) return;
        this.liveFontScales.update((current) => ({ ...current, [resize.id]: scale }));
        this.liveFrames.update((current) => ({
            ...current,
            [resize.id]: { ...resize.startFrame, x, y },
        }));
    }

    private _commitFontResize(
        resize: { id: string; startFont: number; startFrame: ReportSectionFrame },
        moved: boolean,
        frame: ReportSectionFrame | undefined
    ): void {
        const scale = this.liveFontScales()[resize.id] ?? 1;
        const fontSize = Math.round(Math.min(72, Math.max(8, (resize.startFont || 16) * scale)));
        this.liveFontScales.update((current) => {
            if (!(resize.id in current)) return current;
            const next = { ...current };
            delete next[resize.id];
            return next;
        });
        if (!moved) return;
        this.sectionFontSizeChange.emit({ id: resize.id, fontSize });
        if (!frame || (frame.x === resize.startFrame.x && frame.y === resize.startFrame.y)) return;
        const next: ReportSectionFrame = { ...resize.startFrame, x: frame.x, y: frame.y };
        delete next.minHeight;
        this.sectionFrameChange.emit({ id: resize.id, frame: next });
    }

    private _onWindowSectionRotateMove = (event: PointerEvent): void => {
        const rotate = this._sectionRotate;
        if (!rotate || event.pointerId !== rotate.pointerId) return;
        event.preventDefault();
        this._pendingRotatePoint = { x: event.clientX, y: event.clientY };
        if (this._rotateRaf !== null) return;
        this._rotateRaf = requestAnimationFrame(() => {
            this._rotateRaf = null;
            const point = this._pendingRotatePoint;
            if (!point || !this._sectionRotate) return;
            this._applySectionRotate(point.x, point.y);
        });
    };

    private _applySectionRotate(clientX: number, clientY: number): void {
        const rotate = this._sectionRotate;
        if (!rotate) return;
        const angle = Math.atan2(clientY - rotate.centerY, clientX - rotate.centerX);
        const degrees = rotate.startRotation + ((angle - rotate.startAngle) * 180) / Math.PI;
        const next = Math.round(((degrees % 360) + 360) % 360);
        const value = next > 180 ? next - 360 : next;
        if (this.liveRotations()[rotate.id] === value) return;
        this.liveRotations.update((current) => ({ ...current, [rotate.id]: value }));
    };

    private _onWindowSectionRotateUp = (event: PointerEvent): void => {
        const rotate = this._sectionRotate;
        if (!rotate || event.pointerId !== rotate.pointerId) return;
        this._pendingRotatePoint = { x: event.clientX, y: event.clientY };
        this._flushSectionRotateRaf();
        this._applySectionRotate(event.clientX, event.clientY);
        const rotation = this.liveRotations()[rotate.id] ?? 0;
        this._sectionRotate = null;
        this._pendingRotatePoint = null;
        window.removeEventListener('pointermove', this._onWindowSectionRotateMove);
        window.removeEventListener('pointerup', this._onWindowSectionRotateUp, true);
        window.removeEventListener('pointercancel', this._onWindowSectionRotateUp, true);
        document.body.style.userSelect = '';
        document.body.style.cursor = '';
        this.sectionRotationChange.emit({ id: rotate.id, rotation });
        this.liveRotations.set({});
        this._setSheetDragging(false);
    };

    private _onWindowSectionMove = (event: PointerEvent): void => {
        this.onSectionPointerMove(event);
    };

    private _onWindowSectionUp = (event: PointerEvent): void => {
        this.onSectionPointerUp(event);
    };

    onSectionPointerMove(event: PointerEvent): void {
        const drag = this._sectionDrag;
        if (!drag || event.pointerId !== drag.pointerId) return;
        if (!drag.active) {
            if (Math.hypot(event.clientX - drag.startClientX, event.clientY - drag.startClientY) < 8) {
                return;
            }
            const start = this._allSectionsHaveFrames()
                ? this.liveFrames()[drag.id] ??
                  this.template().sections?.find((section) => section.id === drag.id)?.frame ??
                  null
                : this._pinFlowLayout(drag.id);
            if (!start) {
                this._clearSectionDrag();
                return;
            }
            drag.startFrame = start;
            drag.scrollTopAtStart = this._dragViewport()?.scrollTop ?? drag.scrollTopAtStart;
            drag.active = true;
            this._sectionDragMoved = true;
            event.preventDefault();
            try {
                drag.host?.setPointerCapture(event.pointerId);
            } catch {
                /* Window listeners still follow the pointer if capture is unavailable. */
            }
            if (this.editingText()) this.commitInlineEdit();
            const dragged = this._sectionById(drag.id);
            const visual = dragged && this._primarySlice(drag.id) ? this._visualFrame(dragged) : null;
            if (visual) drag.startFrame = visual;
            drag.companions = this._dragCompanions(drag.id).map((mate) => {
                const section = this._sectionById(mate.id);
                const mateVisual = section && this._primarySlice(mate.id) ? this._visualFrame(section) : null;
                return mateVisual ? { ...mate, startFrame: mateVisual } : mate;
            });
            drag.overlayMates = this.selectedSectionIds().includes(drag.id) ? this._groupOverlayMates() : [];
            this.draggingSectionId.set(drag.id);
            this._groupDragIds.set([drag.id, ...drag.companions.map((mate) => mate.id)]);
            this._setSheetDragging(true);
            document.body.style.userSelect = 'none';
            document.body.style.cursor = 'grabbing';
        }
        event.preventDefault();
        this._pendingDragPoint = { x: event.clientX, y: event.clientY };
        this._scheduleSectionDragPaint();
    }

    private _scheduleSectionDragPaint(): void {
        if (this._sectionDragRaf !== null) return;
        this._sectionDragRaf = requestAnimationFrame(() => {
            this._sectionDragRaf = null;
            const drag = this._sectionDrag;
            const point = this._pendingDragPoint;
            if (!drag?.active || !point) return;
            this._applySectionDrag(drag, point.x, point.y);
        });
    }

    private _flushSectionDragRaf(): void {
        if (this._sectionDragRaf === null) return;
        cancelAnimationFrame(this._sectionDragRaf);
        this._sectionDragRaf = null;
    }

    private _flushSectionResizeRaf(): void {
        if (this._resizeRaf === null) return;
        cancelAnimationFrame(this._resizeRaf);
        this._resizeRaf = null;
    }

    private _flushSectionRotateRaf(): void {
        if (this._rotateRaf === null) return;
        cancelAnimationFrame(this._rotateRaf);
        this._rotateRaf = null;
    }

    onSectionPointerUp(event: PointerEvent): void {
        const drag = this._sectionDrag;
        if (!drag || event.pointerId !== drag.pointerId) return;
        const wasActive = drag.active;
        if (wasActive) {
            this._pendingDragPoint = { x: event.clientX, y: event.clientY };
            this._flushSectionDragRaf();
            this._applySectionDrag(drag, event.clientX, event.clientY);
        }
        const live = this.liveFrames();
        const changedIds = new Set<string>([
            drag.id,
            ...drag.companions.map((mate) => mate.id),
            ...this._pinnedIdsThisDrag,
        ]);
        const updates = [...changedIds]
            .map((id) => {
                const frame = live[id];
                return frame ? { id, frame: this._authoredFrameFromVisual(id, frame) } : null;
            })
            .filter((item): item is { id: string; frame: ReportSectionFrame } => Boolean(item));
        this._stopSectionDragListeners();
        this._sectionDrag = null;
        this._pinnedIdsThisDrag.clear();
        this.draggingSectionId.set(null);
        this._groupDragIds.set([]);
        this.alignmentGuides.set([]);
        this._setSheetDragging(false);
        document.body.style.userSelect = '';
        document.body.style.cursor = '';
        if (!wasActive) {
            this.liveFrames.set({});
            const section = this.template().sections?.find((item) => item.id === drag.id);
            if (section && drag.cellKey) {
                this._keepCellSelection = true;
                this.cellSelect.emit({ section, key: drag.cellKey, part: drag.cellPart });
                queueMicrotask(() => {
                    this._keepCellSelection = false;
                });
            }
            return;
        }
        this.sectionFramesChange.emit(updates);
        this.liveFrames.set({});
    }

    isSectionDropBefore(_section: ReportSection): boolean {
        return false;
    }

    isSectionDropAfter(_section: ReportSection): boolean {
        return false;
    }

    hasFreeLayout(): boolean {
        return this.freeLayout();
    }

    visiblePages(): ReportSection[][] {
        const pages = this._flowPages() ?? this.pages();
        if (!this.thumbnailMode()) return pages;
        return pages.length ? [pages[0]] : [[]];
    }

    private _flowPages(): ReportSection[][] | null {
        const flow = this._sheetFlow();
        if (!flow?.length) return null;
        const continuations = flow.filter((slice) => slice.continuation);
        const moved = this._followsFlow() ? flow.filter((slice) => !slice.continuation && !this.liveFrames()[slice.sectionId]) : [];
        if (!continuations.length && !moved.length) return null;
        const authored = this.pages();
        const maxPage = [...continuations, ...moved].reduce((max, slice) => Math.max(max, slice.page), authored.length - 1);
        const count = Math.max(authored.length, maxPage + 1, 1);
        const byId = new Map((this.template().sections ?? []).map((section) => [section.id, section]));
        const pages: ReportSection[][] = Array.from({ length: count }, (_, index) => [...(authored[index] ?? [])]);
        // A block pushed past the end of its sheet starts on the next one.
        for (const slice of moved) {
            const section = byId.get(slice.sectionId);
            if (!section || pages[slice.page]?.includes(section)) continue;
            pages.forEach((page) => {
                const at = page.indexOf(section);
                if (at >= 0) page.splice(at, 1);
            });
            pages[slice.page]?.push(section);
        }
        for (const slice of continuations) {
            const section = byId.get(slice.sectionId);
            const page = pages[slice.page];
            if (!section || !page || page.includes(section)) continue;
            page.push(section);
        }
        return pages;
    }

    private _pagesFromFrames(sections: ReportSection[]): ReportSection[][] {
        let pageCount = 1;
        for (const section of sections) {
            pageCount = Math.max(pageCount, (this.displayFrame(section)?.page ?? 0) + 1);
        }
        const newPages: ReportSection[][] = Array.from({ length: pageCount }, () => []);
        for (const section of sections) {
            const page = Math.min(Math.max(0, this.displayFrame(section)?.page ?? 0), pageCount - 1);
            newPages[page].push(section);
        }
        return newPages.length ? newPages : [[]];
    }

    isPageAnchor(section: ReportSection): boolean {
        return isReportPageAnchor(section);
    }

    emitAddPage(event: Event): void {
        event.stopPropagation();
        this.addPage.emit();
    }

    emitRemovePage(event: Event): void {
        event.stopPropagation();
        this.removePage.emit();
    }

    pageHasBlocks(pageSections: ReportSection[]): boolean {
        return pageSections.some((section) => !this.isPageAnchor(section));
    }

    canRemoveLastPage(): boolean {
        const pages = this.visiblePages();
        if (pages.length < 2) return false;
        const lastIndex = pages.length - 1;
        if (this.pageHasBlocks(pages[lastIndex] ?? [])) return false;
        return !this.sheetImages().some((image) => (image.page ?? 0) === lastIndex);
    }

    pageHost(pageIndex: number): HTMLElement | null {
        return this._reportPages?.toArray()[pageIndex]?.nativeElement ?? null;
    }

    /** Returns the next non-overlapping (0-based page, y) slot below existing blocks on the sheet. */
    nextAvailableBlockSlot(blockHeight = 420, gap = 24): { page: number; y: number } {
        const inset = PAGE_INSET_PX;
        const limit = Math.max(inset + 120, this.contentBottomLimitPx());
        const sections = (this.template().sections ?? []).filter((section) => !isReportPageAnchor(section));
        if (!sections.length) return { page: 0, y: inset };

        const flowBySection = new Map<string, SheetFlowSlice[]>();
        for (const slice of this._sheetFlow() ?? []) {
            const bucket = flowBySection.get(slice.sectionId) ?? [];
            bucket.push(slice);
            flowBySection.set(slice.sectionId, bucket);
        }

        let maxPage = 0;
        let maxBottomOnMaxPage = inset - gap;

        for (const section of sections) {
            const slices = flowBySection.get(section.id);
            if (slices?.length) {
                for (const slice of slices) {
                    const bottom = slice.y + slice.height;
                    if (slice.page > maxPage) {
                        maxPage = slice.page;
                        maxBottomOnMaxPage = bottom;
                    } else if (slice.page === maxPage && bottom > maxBottomOnMaxPage) {
                        maxBottomOnMaxPage = bottom;
                    }
                }
                continue;
            }
            const frame = this.displayFrame(section);
            if (!frame) continue;
            const page = Math.max(0, frame.page ?? 0);
            const y = Number(frame.y) || 0;
            const h = Math.max(24, Number(frame.height) || Number(frame.minHeight) || 24);
            const bottom = y + h;
            if (page > maxPage) {
                maxPage = page;
                maxBottomOnMaxPage = bottom;
            } else if (page === maxPage && bottom > maxBottomOnMaxPage) {
                maxBottomOnMaxPage = bottom;
            }
        }

        const candidateY = Math.round(maxBottomOnMaxPage + gap);
        if (candidateY + Math.min(blockHeight, 220) <= limit) {
            return { page: maxPage, y: Math.max(inset, candidateY) };
        }
        return { page: maxPage + 1, y: inset };
    }

    /** Lowest 0-based rendered page containing `sectionId` (handles multi-page endpoints, #1202). */
    firstPageForSection(sectionId: string): number {
        if (!sectionId) return 0;
        const pages = this.visiblePages();
        for (let pageIndex = 0; pageIndex < pages.length; pageIndex += 1) {
            if (pages[pageIndex]?.some((section) => section.id === sectionId)) return pageIndex;
        }
        const slice = this._primarySlice(sectionId);
        if (slice) return Math.max(0, slice.page);
        const section = this._sectionById(sectionId);
        return Math.max(0, (section ? this.displayFrame(section)?.page : 0) ?? 0);
    }

    /** First rendered DOM host for `sectionId`, optionally pinned to a specific 0-based page (#1202). */
    sectionHost(sectionId: string, pageIndex?: number): HTMLElement | null {
        if (!sectionId) return null;
        const selector = `[data-report-section][data-section-id="${CSS.escape(sectionId)}"]`;
        if (pageIndex != null) {
            const found = this.pageHost(pageIndex)?.querySelector(selector);
            if (found instanceof HTMLElement) return found;
        }
        for (const page of this._reportPages?.toArray() ?? []) {
            const found = page.nativeElement.querySelector(selector);
            if (found instanceof HTMLElement) return found;
        }
        return null;
    }

    /** Screen box of the selected block, its title, or one cell inside it. */
    anchorRect(sectionId: string, cellKey?: string | null, part?: ReportCellPart | null): DOMRect | null {
        const root = this._host.nativeElement as HTMLElement;
        if (!sectionId) return null;
        const section = root.querySelector(`[data-section-id="${CSS.escape(sectionId)}"]`);
        if (!(section instanceof HTMLElement)) return null;
        if (!cellKey && part === 'title') {
            const title = section.querySelector('[data-sheet-role="title"]');
            if (title instanceof HTMLElement) return title.getBoundingClientRect();
        }
        if (!cellKey && (part === 'label' || part === 'value')) {
            const piece = section.querySelector(`[data-field-part="${part}"]`);
            if (piece instanceof HTMLElement) return piece.getBoundingClientRect();
        }
        if (cellKey) {
            const cell = section.querySelector(`[data-cell-key="${CSS.escape(cellKey)}"]`);
            if (part === 'label' || part === 'value') {
                const piece = cell?.querySelector(`[data-cell-part="${part}"]`);
                if (piece instanceof HTMLElement) return piece.getBoundingClientRect();
            }
            if (cell instanceof HTMLElement) return cell.getBoundingClientRect();
        }
        return section.getBoundingClientRect();
    }

    overlayAnchorRect(id: ReportOverlayId | null | undefined): DOMRect | null {
        if (!id) return null;
        const root = this._host.nativeElement as HTMLElement;
        const box = root.querySelector(`[data-overlay-id="${CSS.escape(id)}"]`);
        return box instanceof HTMLElement ? box.getBoundingClientRect() : null;
    }

    isSectionChosen(section: ReportSection): boolean {
        if (!this.clickable()) return false;
        if (this.selectedSectionId() === section.id) return true;
        return this.selectedSectionIds().includes(section.id);
    }

    isFieldPartSelected(section: ReportSection, part: 'label' | 'value'): boolean {
        return (
            this.clickable() &&
            section.type === 'field' &&
            this.selectedSectionId() === section.id &&
            !this.selectedCellKey() &&
            this.selectedCellPart() === part
        );
    }

    isTitleSelected(section: ReportSection): boolean {
        return (
            this.clickable() &&
            this.selectedSectionId() === section.id &&
            !this.selectedCellKey() &&
            this.selectedCellPart() === 'title'
        );
    }

    onTitleContextMenu(section: ReportSection, event: MouseEvent): void {
        if (this.customContextMenu() || section.type === 'header') {
            this.onSectionContextMenu(section, event);
            return;
        }
        event.preventDefault();
        event.stopPropagation();
        if (!this.clickable()) return;
        this.cellSelect.emit({ section, key: null, part: 'title' });
        this.sectionClick()?.(section);
    }

    private _usesPinnedFrames(): boolean {
        return (this.template().sections ?? []).some((section) => Boolean(section.frame));
    }

    private _allSectionsHaveFrames(): boolean {
        const sections = this.template().sections ?? [];
        return sections.length > 0 && sections.every((section) => Boolean(this.displayFrame(section)));
    }

    displayFrame(section: ReportSection): ReportSectionFrame | null {
        return this.liveFrames()[section.id] ?? section.frame ?? null;
    }

    /** Current editor. Older templates keep the box that was saved. */
    private _usesCurrentLayout(): boolean {
        return Number(this.template()?.layoutVersion) >= 2;
    }

    paperName(): ReportPageSizeName {
        return resolvePageSizeName(this.pageSize() ?? this.template()?.pageSize);
    }

    paperSizeMm(): { width: number; height: number } {
        return reportPaperSizeMm(this.paperName(), this.orientation());
    }

    pageWidthCss(): string {
        return `${this.paperSizeMm().width}mm`;
    }

    pageHeightCss(): string {
        return `${this.paperSizeMm().height}mm`;
    }

    measureWidthCss(): string {
        return `${this.paperSizeMm().width}mm`;
    }

    zoomInnerTransform(): string {
        const zoom = this._viewZoom();
        return zoom === 1 ? 'none' : `scale(${zoom})`;
    }

    zoomedStackWidthPx(): number {
        return this.pageWidthPx() * this._viewZoom();
    }

    zoomedStackHeightPx(): number {
        const pages = Math.max(1, this.visiblePages().length);
        const gap = 16;
        let total = 0;
        for (let index = 0; index < pages; index += 1) {
            total += this.designPageStretchPx(index) ?? this.pageHeightPx();
        }
        return (total + gap * Math.max(0, pages - 1)) * this._viewZoom();
    }

    private _viewZoom(): number {
        const zoom = Number(this.viewZoom());
        return Number.isFinite(zoom) && zoom > 0 ? zoom : 1;
    }

    pageWidthPx(): number {
        return this.paperSizeMm().width * MM_TO_PX;
    }

    pageHeightPx(): number {
        return this.paperSizeMm().height * MM_TO_PX;
    }

    /**
     * The sheet stays the paper size. A long table continues on the next page
     * instead of stretching this one.
     */
    designPageStretchPx(_pageIndex: number): number | null {
        return null;
    }

    /** Last usable Y before the footer / bottom margin. */
    contentBottomLimitPx(): number {
        const legend = this._getLegendHeight() * this._scaleFactors.y;
        return Math.max(PAGE_INSET_PX + 80, this.pageHeightPx() - PAGE_INSET_PX - legend);
    }

    /** Keep a new block on its sheet. A later block must stay reachable above an earlier one. */
    fitFrameOnSheet(frame: ReportSectionFrame): ReportSectionFrame {
        const height = Number(frame.height) || 0;
        const y = Number(frame.y) || 0;
        const limit = this.contentBottomLimitPx();
        if (height > 0 && y + height > limit) {
            return { ...frame, y: Math.max(0, limit - height) };
        }
        return frame;
    }

    /**
     * Where a new content block goes: under the lowest block already on the sheet.
     * If it would collide with the footer, it starts on the next A4 page.
     */
    frameBelowContent(size: { width: number; height: number }): ReportSectionFrame | null {
        const boxes = (this.template().sections ?? [])
            .filter((section) => !isReportPageAnchor(section))
            .map((section) => this.displayFrame(section))
            .filter((frame): frame is ReportSectionFrame => Boolean(frame));
        if (!boxes.length) return null;

        const pageHeight = this.pageHeightPx();
        const lowest = boxes.reduce((best, frame) => {
            const bestRank = (best.page ?? 0) * pageHeight + (best.y ?? 0) + (best.height ?? 0);
            const nextRank = (frame.page ?? 0) * pageHeight + (frame.y ?? 0) + (frame.height ?? 0);
            return nextRank >= bestRank ? frame : best;
        });
        return this.fitFrameOnSheet({
            x: lowest.x ?? 24,
            y: (lowest.y ?? 0) + (lowest.height || size.height) + SECTION_GAP_PX,
            width: size.width,
            height: size.height,
            page: lowest.page ?? 0,
        });
    }

    private _setReadyUnits(units: Record<string, string[]>, state: 'idle' | 'ready' | 'failed'): void {
        this._readyBlocksStale = false;
        if (state === this.readyBlocksState() && (units === this._readyUnits() || state === 'idle')) return;
        this._readyHtmlCache.clear();
        this._readyUnits.set(units);
        this.readyBlocksState.set(state);
        this._scheduleContentFit();
    }

    isReadyBlock(section: ReportSection): boolean {
        return isReadyBlock(section);
    }

    /**
     * A ready-made block is as tall as what it says, which changes with every row. On a sheet that has
     * one, each block is drawn where the page flow puts it, so nothing is cut and what is under a block
     * moves down with it. Sheets without one keep the boxes as they were drawn.
     */
    private readonly _followsFlow = computed(() => hasReadyBlocks(this.template()?.sections));

    /** Where the flow puts the first part of a block, unless the block is being dragged or resized. */
    private _placedSlice(section: ReportSection, pageIndex?: number): SheetFlowSlice | null {
        if (!this._followsFlow() || this.liveFrames()[section.id]) return null;
        const slice = this._flowSlice(section.id, pageIndex);
        return slice && !slice.continuation ? slice : null;
    }

    /** A ready-made block paints its own cards, as a shape paints itself: the host adds nothing. */
    paintsOwnBox(section: ReportSection): boolean {
        return section.type === 'shape' || isReadyBlock(section);
    }

    readyBlockCount(section: ReportSection): number {
        return readyBlockUnitsFor(this._readyUnits(), section.id)?.length ?? 0;
    }

    /** The pieces of a block that belong on this sheet, as one trusted fragment. */
    readyBlockHtml(section: ReportSection, pageIndex?: number): SafeHtml | null {
        const units = readyBlockUnitsFor(this._readyUnits(), section.id);
        if (!units?.length) return null;
        const window = this.flowRowWindow(section.id, pageIndex);
        const key = `${section.id}:${window?.start ?? 0}:${window?.end ?? -1}`;
        const cached = this._readyHtmlCache.get(key);
        if (cached?.source === units) return cached.html;
        // Cleaned to four tags and their inline styles in `sanitizeReadyBlockUnits`.
        const html = this._domSanitizer.bypassSecurityTrustHtml(readyBlockWindow(units, window).join(''));
        this._readyHtmlCache.set(key, { source: units, html });
        return html;
    }

    /** The drawn box stays put. Extra content stays inside it, without a scrollbar. */
    keepsDrawnFrame(section: ReportSection): boolean {
        return (
            isReadyBlock(section) ||
            section.type === 'dataTable' ||
            section.type === 'table' ||
            section.type === 'keyValueGrid' ||
            section.type === 'card' ||
            section.type === 'repeater' ||
            section.type === 'reportBlocks' ||
            themeBlockKindFromType(section.type) != null
        );
    }

    isThemeSection(section: ReportSection): boolean {
        return themeBlockKindFromType(section.type) != null;
    }

    /** Theme blocks follow the template theme. A bare block still has a palette to paint with. */
    themeId(): ReportThemeId {
        return normalizeReportThemeId(this.template()?.reportTheme) ?? 'premium_dark';
    }

    themeTokens() {
        const tpl = this.template();
        const tokens = extractReportThemeConfig(tpl?.reportTheme, tpl?.themeTokens, tpl?.scoreSettings, tpl?.scoreScale).tokens;
        const explicit = this.reportLocale();
        return explicit ? { ...tokens, locale: explicit } : tokens;
    }

    /**
     * Resolves the rendered A4 sheet background color.
     * Themed templates paint their theme palette (`cover` on page 1 for dark themes, `page` on inner pages)
     * instead of falling back to the legacy `#ffffff` Mongoose default.
     */
    effectivePageBackground(pageIndex = 0): string {
        const tpl = this.template();
        const theme = normalizeReportThemeId(tpl?.reportTheme);
        if (theme) {
            const tokens = this.themeTokens();
            if (pageIndex === 0 && theme === 'premium_dark' && tokens.cover) {
                return tokens.cover;
            }
            return tokens.page || this.pageBackgroundColor() || '#ffffff';
        }
        return this.pageBackgroundColor() || '#ffffff';
    }

    effectivePageBorder(pageIndex = 0): string {
        const bg = this.effectivePageBackground(pageIndex).trim().toLowerCase();
        const m = /^#([0-9a-f]{6})$/.exec(bg);
        if (m) {
            const r = parseInt(m[1].slice(0, 2), 16);
            const g = parseInt(m[1].slice(2, 4), 16);
            const b = parseInt(m[1].slice(4, 6), 16);
            const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
            if (lum < 0.35) return 'rgba(255, 255, 255, 0.14)';
        }
        return '#e5e7eb';
    }

    themeScore(): VerificationScoreModel | null {
        const score = this.previewData()?.verificationScore;
        return score && typeof score === 'object' ? score : null;
    }

    themeScoreFormat(): ScoreDisplayFormat {
        const tpl = this.template();
        const obj = tpl?.reportTheme && typeof tpl.reportTheme === 'object' ? tpl.reportTheme : null;
        const scale = tpl?.scoreScale ?? obj?.scoreScale ?? tpl?.scoreSettings?.format;
        return scale === 'unit' ? 'unit' : 'percent';
    }

    themeScoreEnabled(): boolean {
        const tpl = this.template();
        const obj = tpl?.reportTheme && typeof tpl.reportTheme === 'object' ? tpl.reportTheme : null;
        if (obj?.scoreEnabled === false) return false;
        return tpl?.scoreSettings?.enabled !== false;
    }

    /** Lists, tables and repeaters keep the designed box on the sheet. The PDF grows them. */
    sectionFlowsInPrint(section: ReportSection): boolean {
        return (
            isReadyBlock(section) ||
            section.type === 'dataTable' ||
            section.type === 'keyValueGrid' ||
            section.type === 'card' ||
            section.type === 'repeater' ||
            section.type === 'reportBlocks'
        );
    }

    sectionDesignTop(section: ReportSection, pageIndex?: number): number | null {
        const slice = this._flowSlice(section.id, pageIndex);
        if (slice?.continuation || this._placedSlice(section, pageIndex)) return Math.round(slice!.y);
        const y = Number(this.displayFrame(section)?.y);
        return Number.isFinite(y) ? Math.round(y) : null;
    }

    sectionDesignHeight(section: ReportSection, pageIndex?: number): number | null {
        const slice = this._flowSlice(section.id, pageIndex);
        if (slice?.continuation || this._placedSlice(section, pageIndex)) return Math.round(slice!.height);
        const height = Number(this.displayFrame(section)?.height);
        return Number.isFinite(height) && height > 0 ? Math.round(height) : null;
    }

    /** The designer dragged this box. The PDF keeps that size instead of growing the table. */
    designSized(section: ReportSection): boolean {
        return this._splitsAcrossSheets(section) && Number(this.displayFrame(section)?.minHeight) > 0;
    }

    /** Body rows the design sample has. The PDF keeps this box until the count changes. */
    sectionDesignRows(section: ReportSection, pageIndex?: number): number | null {
        const window = this.flowRowWindow(section.id, pageIndex);
        if (window) return Math.max(0, window.end - window.start);
        if (isReadyBlock(section)) return this.readyBlockCount(section);
        const type = section.type;
        if (
            type !== 'dataTable' &&
            type !== 'repeater' &&
            type !== 'table' &&
            type !== 'keyValueGrid' &&
            type !== 'card' &&
            type !== 'reportBlocks'
        ) {
            return null;
        }
        const root = this.designPreviewData() ?? this.previewData();
        if (type === 'reportBlocks') {
            const resolved = resolveReportBlocksSection(section, root);
            if (!resolved) return 0;
            return resolved.blocks.reduce(
                (sum, block) => sum + block.tables.reduce((inner, table) => inner + table.rows.length, 0),
                0
            );
        }
        if (type === 'dataTable' || type === 'repeater') return this._recordsIn(section, root).length;
        const chunks = chunkLayoutSheetItems(
            collectLayoutSheetItems(section.dataPath ? valueAtDataPath(root, section.dataPath) : null, {
                hiddenKeys: section.hiddenKeys,
                keyOrder: section.keyOrder,
                keyOverrides: section.keyOverrides,
                lang: this.effectiveParamLang(),
            })
        );
        if (type === 'table') {
            return chunks.reduce((sum, chunk) => sum + (chunk.kind === 'fields' ? chunk.entries.length : 0), 0);
        }
        return chunks.reduce((sum, chunk) => sum + (chunk.kind === 'table' ? chunk.table.rows.length : 0), 0);
    }

    private _recordsIn(section: ReportSection, root: Record<string, any>): Record<string, any>[] {
        if (!section.dataPath) return [];
        const value = valueAtDataPath(root, section.dataPath);
        if (Array.isArray(value)) return value.filter((entry) => entry && typeof entry === 'object');
        if (value && typeof value === 'object') {
            const table = value as Record<string, unknown>;
            if (Array.isArray(table['rows'])) {
                return (table['rows'] as unknown[]).filter((entry) => entry && typeof entry === 'object') as Record<string, any>[];
            }
            return [value as Record<string, any>];
        }
        return [];
    }

    sectionHostStyle(section: ReportSection, pageIndex?: number): Record<string, string> {
        const frame = this.displayFrame(section);
        if (!this.hasFreeLayout() || !frame) return {};
        const slice = this._flowSlice(section.id, pageIndex);
        const dragging =
            this.draggingSectionId() === section.id || this._groupDragIds().includes(section.id);
        const useSlice = Boolean(slice?.continuation) || Boolean(this._placedSlice(section, pageIndex));
        const x = Number(frame.x);
        const y = useSlice && slice ? slice.y : Number(frame.y);
        const drawnHeight = useSlice && slice ? slice.height : Number(frame.height);
        if (!Number.isFinite(x) || !Number.isFinite(y)) return {};
        const scales = this._scaleFactors;
        const width = Number(frame.width) > 0 ? Number(frame.width) / scales.x : 0;
        const height = drawnHeight > 0 ? drawnHeight / scales.y : 0;
        const rotation = this.sectionRotation(section);
        const hug = this.hugsText(section);
        const moveRing = this.showsSectionMoveHand(section) && this.showsSectionOutline(section) && !slice?.continuation;
        const style: Record<string, string> = {
            position: 'absolute',
            top: `${y / scales.y}px`,
            marginBottom: '0px',
            zIndex: dragging
                ? String(REPORT_SHEET_Z_DRAG)
                : String(this.layerZIndex(`sec:${section.id}`, this._sectionZIndex(section))),
            pointerEvents: slice?.continuation ? 'none' : this._sectionPointer(section),
        };
        if (this.isLayerHidden(`sec:${section.id}`) && !this.isLayerPeeked(`sec:${section.id}`)) style['visibility'] = 'hidden';
        if (this.isLayerPeeked(`sec:${section.id}`)) style['zIndex'] = String(REPORT_SHEET_Z_PEEK);
        if (this.isLayerPeeked(`sec:${section.id}`) && this.isLayerHidden(`sec:${section.id}`)) style['opacity'] = '0.55';
        if (dragging) style['willChange'] = 'left, top, width, height';
        if (this.sectionHasRichTable(section) && !moveRing) {
            style['overflow'] = 'hidden';
            style['overflow-x'] = 'hidden';
        }
        if (hug) {
            const align = this.roleTextAlign(section, 'title');
            const boxW = Number(frame.width) > 0 ? Number(frame.width) : 0;
            if (!rotation && align === 'center' && boxW) {
                style['left'] = `${(x + boxW / 2) / scales.x}px`;
                style['transform'] = 'translateX(-50%)';
            } else if (!rotation && align === 'right' && boxW) {
                style['left'] = `${(x + boxW) / scales.x}px`;
                style['transform'] = 'translateX(-100%)';
            } else {
                style['left'] = `${x / scales.x}px`;
                if (rotation) {
                    style['transform'] = `rotate(${rotation}deg)`;
                    style['transform-origin'] = 'center center';
                }
            }
            style['width'] = 'max-content';
            style['height'] = 'auto';
            style['max-width'] = `${this.textHugMaxCss(section)}px`;
            style['overflow'] = 'visible';
            return style;
        }
        style['left'] = `${x / scales.x}px`;
        style['width'] = width ? `${width}px` : '100%';
        const clipToFrame = section.type === 'image';
        const flowClip = this.sectionFlowsInPrint(section) && !moveRing;
        if (this.textWrapsInBox(section)) {
            style['height'] = 'auto';
            const extra = Number(frame.minHeight) || 0;
            const vertical = this._sectionResize?.id === section.id && /[ns]/.test(this._sectionResize.handle);
            if (vertical && height) style['min-height'] = `${height}px`;
            else if (extra > 0) style['min-height'] = `${extra / scales.y}px`;
            style['overflow'] = 'visible';
        } else if (height) {
            if (this.keepsDrawnFrame(section)) {
                style['height'] = `${height}px`;
                style['overflow'] = 'visible';
                style['overflow-x'] = 'visible';
            } else if (flowClip || clipToFrame || section.type === 'shape') {
                style['height'] = `${height}px`;
                style['overflow'] = flowClip || (clipToFrame && !moveRing) ? 'hidden' : 'visible';
            } else {
                style['min-height'] = `${height}px`;
                style['overflow'] = 'visible';
            }
        } else {
            style['overflow'] = clipToFrame && !moveRing ? 'hidden' : 'visible';
        }
        if (rotation && this._rotatesHost(section)) {
            style['transform'] = `rotate(${rotation}deg)`;
            style['transform-origin'] = 'center center';
        }
        return style;
    }

    private _sectionZIndex(section: ReportSection): number {
        const stored = Number(section.style?.zIndex);
        if (Number.isFinite(stored) && stored > 0) return clampReportSheetZ(Math.round(stored));
        return 40;
    }

    /** A thin line turns its whole box, so the grab area and handles follow the stroke. */
    private _rotatesHost(section: ReportSection): boolean {
        return section.type !== 'shape' || this.shapeKind(section) === 'line';
    }

    sectionRotation(section: ReportSection): number {
        const live = this.liveRotations()[section.id];
        if (Number.isFinite(live)) return live;
        const stored = Number(section.style?.rotation);
        return Number.isFinite(stored) ? stored : 0;
    }

    isShapeSection(section: ReportSection): boolean {
        return section.type === 'shape';
    }

    isTextBlock(section: ReportSection): boolean {
        return section.type === 'header' || section.type === 'text';
    }

    /** Title or free text box the designer sized by hand. It no longer shrinks to the words. */
    textWrapsInBox(section: ReportSection): boolean {
        const frame = this.displayFrame(section) ?? section.frame;
        return Boolean(frame?.fixedBox);
    }

    /** Title and free text keep a box the size of the words. */
    hugsText(section: ReportSection): boolean {
        if (this.sectionHasRichTable(section)) return false;
        if (this.textWrapsInBox(section)) return false;
        return section.type === 'header' || section.type === 'text';
    }

    private _resizeScalesFont(section: ReportSection): boolean {
        return this.isTextBlock(section) && !this.sectionHasRichTable(section) && !this.textWrapsInBox(section);
    }

    /** Widest the words may grow before they wrap, in layout pixels. */
    textHugMaxCss(section: ReportSection): number {
        const scale = this._scaleFactors.x || 1;
        const page = this.pageWidthPx() / scale;
        const inset = PAGE_INSET_PX / scale;
        const frame = this.displayFrame(section);
        const x = (Number(frame?.x) || 0) / scale;
        const w = (Number(frame?.width) || 0) / scale;
        const align = this.roleTextAlign(section, 'title');
        let room = page - inset * 2;
        if (align === 'center') {
            const center = x + w / 2;
            room = 2 * Math.min(Math.max(0, center - inset), Math.max(0, page - inset - center));
        } else if (align === 'right') {
            room = x + w - inset;
        } else {
            room = page - inset - x;
        }
        return Math.max(32, Math.floor(room));
    }

    private _applySectionDrag(
        drag: {
            id: string;
            startClientX: number;
            startClientY: number;
            startFrame: ReportSectionFrame;
            scrollTopAtStart: number;
            companions?: { id: string; startFrame: ReportSectionFrame }[];
            overlayMates?: { id: ReportOverlayId; x: number; y: number; page: number; width: number; height: number }[];
        },
        clientX: number,
        clientY: number
    ): void {
        const scales = this._pointerScaleFactors;
        const width = drag.startFrame.width || 240;
        const height = drag.startFrame.height || 80;
        const fromPage = drag.startFrame.page ?? 0;
        let toPage = this._pageForDrag(clientX, clientY, fromPage);
        const creating = toPage > fromPage && toPage >= (this._reportPages?.length ?? 0);
        const scrollDelta = (this._dragViewport()?.scrollTop ?? drag.scrollTopAtStart) - drag.scrollTopAtStart;
        let x = drag.startFrame.x + (clientX - drag.startClientX) * scales.x;
        let y = creating
            ? PAGE_INSET_PX
            : drag.startFrame.y + (clientY - drag.startClientY + scrollDelta) * scales.y;
        const fromInner = this._pageInner(fromPage);
        const toInner = this._pageInner(toPage);
        if (!creating && fromInner && toInner && fromInner !== toInner) {
            const fromOrigin = this._innerOrigin(fromInner);
            const toOrigin = this._innerOrigin(toInner);
            x += (fromOrigin.left - toOrigin.left) * scales.x;
            y += (fromOrigin.top - toOrigin.top) * scales.y;
        }
        if (!creating) {
            let guard = 0;
            while (y < -24 && toPage > 0 && guard < 6) {
                const previous = this._pageInner(toPage - 1);
                if (!previous) break;
                y += this.pageHeightPx();
                toPage -= 1;
                guard += 1;
            }
        }
        if (!creating) {
            const keep = 48;
            const pageW = this.pageWidthPx();
            const pageH = this.pageHeightPx();
            const clamp = (nextX: number, nextY: number): { x: number; y: number } => ({
                x: Math.min(Math.max(0, nextX), Math.max(0, pageW - Math.min(width, keep))),
                y: Math.min(Math.max(0, nextY), Math.max(0, pageH - Math.min(height, keep))),
            });
            const bounded = clamp(x, y);
            const snapped = this._alignDragBox(drag.id, toPage, bounded.x, bounded.y, width, height);
            const placed = clamp(snapped.x, snapped.y);
            x = placed.x;
            y = placed.y;
        } else if (this.alignmentGuides().length) {
            this.alignmentGuides.set([]);
        }
        this._scrollDragViewport(clientX, clientY);
        const next: ReportSectionFrame = {
            ...drag.startFrame,
            page: toPage,
            x,
            y,
            width,
            height,
        };
        const dx = x - (drag.startFrame.x ?? 0);
        const dy = y - (drag.startFrame.y ?? 0);
        const dPage = toPage - (drag.startFrame.page ?? 0);
        const group: Record<string, ReportSectionFrame> = { [drag.id]: next };
        for (const mate of drag.companions ?? []) {
            const start = mate.startFrame;
            const mateWidth = start.width || 48;
            const mateHeight = start.height || 48;
            const keep = 48;
            const pageW = this.pageWidthPx();
            const pageH = this.pageHeightPx();
            group[mate.id] = {
                ...start,
                page: Math.max(0, (start.page ?? 0) + dPage),
                x: Math.min(Math.max(0, (start.x ?? 0) + dx), Math.max(0, pageW - Math.min(mateWidth, keep))),
                y: Math.min(Math.max(0, (start.y ?? 0) + dy), Math.max(0, pageH - Math.min(mateHeight, keep))),
            };
        }
        const prev = this.liveFrames()[drag.id];
        const same =
            prev &&
            prev.page === next.page &&
            prev.x === next.x &&
            prev.y === next.y &&
            prev.width === next.width &&
            prev.height === next.height;
        if (!same) {
            this.liveFrames.update((current) => ({ ...current, ...group }));
        }
        this._moveOverlayMates(drag.overlayMates, dx, dy, dPage);
        if (toPage !== fromPage) {
            this._setPagesIfDifferent(this._pagesFromFrames(this.template().sections || []));
            drag.startFrame = next;
            for (const mate of drag.companions ?? []) {
                const placed = group[mate.id];
                if (placed) mate.startFrame = { ...placed };
            }
            for (const mate of drag.overlayMates ?? []) {
                const clamped = this._clampOverlay(mate.x + dx, mate.y + dy, mate.width, mate.height);
                mate.x = clamped.x;
                mate.y = clamped.y;
                if (mate.id === 'signature' || mate.id.startsWith('img:')) mate.page = Math.max(0, mate.page + dPage);
            }
            drag.startClientX = clientX;
            drag.startClientY = clientY;
            drag.scrollTopAtStart = this._dragViewport()?.scrollTop ?? drag.scrollTopAtStart;
        }
    }

    /** Blocks already chosen, other than the one under the pointer, so a drag keeps them together. */
    private _dragCompanions(dragId: string): { id: string; startFrame: ReportSectionFrame }[] {
        const ids = this.selectedSectionIds();
        if (ids.length < 2 || !ids.includes(dragId)) return [];
        const sections = this.template().sections ?? [];
        const mates: { id: string; startFrame: ReportSectionFrame }[] = [];
        for (const id of ids) {
            if (id === dragId || this.isLayerLocked(`sec:${id}`)) continue;
            const section = sections.find((item) => item.id === id);
            const frame = section ? this.displayFrame(section) : null;
            if (!frame) continue;
            mates.push({ id, startFrame: { ...frame } });
        }
        return mates;
    }

    private _selectedSectionStarts(): { id: string; startFrame: ReportSectionFrame }[] {
        const sections = this.template().sections ?? [];
        const mates: { id: string; startFrame: ReportSectionFrame }[] = [];
        for (const id of this.selectedSectionIds()) {
            if (this.isLayerLocked(`sec:${id}`)) continue;
            const section = sections.find((item) => item.id === id);
            const frame = section ? this.displayFrame(section) : null;
            if (!frame) continue;
            mates.push({ id, startFrame: { ...frame } });
        }
        return mates;
    }

    private _groupOverlayMates(except?: string): {
        id: ReportOverlayId;
        x: number;
        y: number;
        page: number;
        width: number;
        height: number;
    }[] {
        const ids = new Set<string>(this.selectedOverlayIds());
        const primary = this.selectedOverlay();
        if (primary) ids.add(primary);
        if (except) ids.delete(except);
        const mates: {
            id: ReportOverlayId;
            x: number;
            y: number;
            page: number;
            width: number;
            height: number;
        }[] = [];
        for (const id of ids) {
            if (id.startsWith('hdr:') || this.isLayerLocked(id)) continue;
            const origin = this._overlayOrigin(id as ReportOverlayId);
            if (origin) mates.push(origin);
        }
        return mates;
    }

    private _overlayOrigin(id: ReportOverlayId): {
        id: ReportOverlayId;
        x: number;
        y: number;
        page: number;
        width: number;
        height: number;
    } | null {
        if (id === 'logo') {
            return { id, x: this.logoX(), y: this.logoY(), page: 0, width: this.logoWidth(), height: this.logoHeight() };
        }
        if (id === 'watermark') {
            return {
                id,
                x: this.watermarkX(),
                y: this.watermarkY(),
                page: 0,
                width: this.watermarkWidth(),
                height: this.watermarkHeight(),
            };
        }
        if (id === 'signature') {
            return {
                id,
                x: this.signatureX(),
                y: this.signatureY(),
                page: this.signaturePage() || 0,
                width: this.signatureWidth(),
                height: this.signatureHeight(),
            };
        }
        const image = this._sheetImage(this._sheetImageId(id));
        if (!image) return null;
        return { id, x: image.x, y: image.y, page: image.page ?? 0, width: image.width, height: image.height };
    }

    private _shiftGroupSections(dx: number, dy: number, dPage: number): void {
        const shift = this._groupShift;
        if (!shift?.sections.length || (dx === 0 && dy === 0 && dPage === 0)) return;
        const group: Record<string, ReportSectionFrame> = {};
        for (const mate of shift.sections) {
            const start = mate.startFrame;
            const width = start.width || 48;
            const height = start.height || 48;
            const clamped = this._clampOverlay((start.x ?? 0) + dx, (start.y ?? 0) + dy, width, height);
            group[mate.id] = {
                ...start,
                page: Math.max(0, (start.page ?? 0) + dPage),
                x: clamped.x,
                y: clamped.y,
            };
        }
        this.liveFrames.update((current) => ({ ...current, ...group }));
    }

    private _moveOverlayMates(
        mates: { id: ReportOverlayId; x: number; y: number; page: number; width: number; height: number }[] | undefined,
        dx: number,
        dy: number,
        dPage: number
    ): void {
        if (!mates?.length || (dx === 0 && dy === 0 && dPage === 0)) return;
        this.groupOverlayMove.emit(
            mates.map((mate) => {
                const page =
                    mate.id === 'signature' || mate.id.startsWith('img:') ? Math.max(0, mate.page + dPage) : mate.page;
                const clamped = this._clampOverlay(mate.x + dx, mate.y + dy, mate.width, mate.height);
                return { id: mate.id, x: clamped.x, y: clamped.y, page };
            })
        );
    }

    /**
     * While a block is moving, pull it onto a nearby edge or center of another
     * element and draw that line. The magnet is a few screen pixels, so the
     * block still sits wherever it is dropped once it leaves the line.
     */
    private _alignDragBox(
        dragId: string,
        page: number,
        x: number,
        y: number,
        width: number,
        height: number,
        ignoreOverlay?: ReportOverlayId
    ): { x: number; y: number } {
        const scales = this._pointerScaleFactors;
        const threshold = 6 * Math.max(scales.x, scales.y);
        const targets = this._alignmentPair(dragId, page, ignoreOverlay);
        const xTargets = targets.x;
        const yTargets = targets.y;
        const snap = (origin: number, size: number, targets: number[]): number => {
            const edges = [origin, origin + size / 2, origin + size];
            let best = threshold + 1;
            let delta = 0;
            for (const edge of edges) {
                for (const target of targets) {
                    const diff = target - edge;
                    if (Math.abs(diff) < best) {
                        best = Math.abs(diff);
                        delta = diff;
                    }
                }
            }
            return best <= threshold ? origin + delta : origin;
        };
        const nextX = snap(x, width, xTargets);
        const nextY = snap(y, height, yTargets);
        const view = this._scaleFactors;
        const guides: { page: number; axis: 'x' | 'y'; at: number }[] = [];
        const collect = (origin: number, size: number, targets: number[], axis: 'x' | 'y', scale: number) => {
            const edges = [origin, origin + size / 2, origin + size];
            const seen = new Set<number>();
            for (const edge of edges) {
                for (const target of targets) {
                    if (Math.abs(target - edge) > 1) continue;
                    const key = Math.round(target);
                    if (seen.has(key)) continue;
                    seen.add(key);
                    guides.push({ page, axis, at: target / scale });
                }
            }
        };
        collect(nextX, width, xTargets, 'x', view.x || 1);
        collect(nextY, height, yTargets, 'y', view.y || 1);
        const currentGuides = this.alignmentGuides();
        const sameGuides =
            currentGuides.length === guides.length &&
            currentGuides.every(
                (guide, index) =>
                    guide.axis === guides[index].axis &&
                    guide.page === guides[index].page &&
                    guide.at === guides[index].at
            );
        if (!sameGuides) this.alignmentGuides.set(guides);
        return { x: nextX, y: nextY };
    }

    private _alignmentPair(
        dragId: string,
        page: number,
        ignoreOverlay?: ReportOverlayId
    ): { x: number[]; y: number[] } {
        const key = `${dragId}:${page}:${ignoreOverlay ?? ''}`;
        if (this._alignCache?.key === key) return this._alignCache;
        const next = {
            key,
            x: this._alignmentTargets(dragId, page, 'x', ignoreOverlay),
            y: this._alignmentTargets(dragId, page, 'y', ignoreOverlay),
        };
        this._alignCache = next;
        return next;
    }

    /** Edges and centers of the other blocks on this sheet, plus the sheet center. */
    private _alignmentTargets(
        dragId: string,
        page: number,
        axis: 'x' | 'y',
        ignoreOverlay?: ReportOverlayId
    ): number[] {
        const targets: number[] = [];
        const pushBox = (left: number, top: number, width: number, height: number) => {
            if (axis === 'x') {
                targets.push(left, left + width / 2, left + width);
            } else {
                targets.push(top, top + height / 2, top + height);
            }
        };
        for (const section of this.template().sections ?? []) {
            if (section.id === dragId || isReportPageAnchor(section)) continue;
            const frame = this.liveFrames()[section.id] ?? section.frame;
            if (!frame || (frame.page ?? 0) !== page) continue;
            const boxWidth = Number(frame.width) || 0;
            const boxHeight = Number(frame.height) || 0;
            if (boxWidth <= 0 && boxHeight <= 0) continue;
            pushBox(Number(frame.x) || 0, Number(frame.y) || 0, boxWidth, boxHeight);
        }
        if (ignoreOverlay !== 'logo' && page === 0 && this.logoEnabled() && this.logoUrl()) {
            pushBox(this.logoX(), this.logoY(), this.logoWidth(), this.logoHeight());
        }
        if (ignoreOverlay !== 'signature' && page === (this.signaturePage() || 0) && this.signatureEnabled() && this.signatureImage()) {
            pushBox(this.signatureX(), this.signatureY(), this.signatureWidth(), this.signatureHeight());
        }
        if (ignoreOverlay !== 'watermark' && this.watermarkEnabled()) {
            pushBox(this.watermarkX(), this.watermarkY(), this.watermarkWidth(), this.watermarkHeight());
        }
        for (const image of this.sheetImages()) {
            if (ignoreOverlay === this.sheetOverlayId(image.id)) continue;
            if ((image.page ?? 0) !== page) continue;
            pushBox(image.x, image.y, image.width, image.height);
        }
        targets.push(axis === 'x' ? this.pageWidthPx() / 2 : this.pageHeightPx() / 2);
        return targets;
    }

    private _innerOrigin(inner: HTMLElement): { left: number; top: number } {
        const host = inner.getBoundingClientRect();
        const style = getComputedStyle(inner);
        return {
            left: host.left + (parseFloat(style.borderLeftWidth) || 0),
            top: host.top + (parseFloat(style.borderTopWidth) || 0),
        };
    }

    private _pageInner(pageIndex: number): HTMLElement | null {
        if (this._sheetDragging && this._pageInnerCache.has(pageIndex)) {
            return this._pageInnerCache.get(pageIndex) ?? null;
        }
        const pages = this._reportPages?.toArray() ?? [];
        const ref = pages[pageIndex] ?? pages[0];
        const inner =
            (ref?.nativeElement.querySelector('[data-report-page-inner]') as HTMLElement | null) ?? null;
        if (this._sheetDragging) this._pageInnerCache.set(pageIndex, inner);
        return inner;
    }

    private _pageRects(): DOMRect[] {
        const pages = this._reportPages?.toArray() ?? [];
        if (!this._sheetDragging) {
            return pages.map((page) => page.nativeElement.getBoundingClientRect());
        }
        const scrollTop = this._dragViewport()?.scrollTop ?? 0;
        if (
            this._pageRectCache &&
            this._pageRectCache.scrollTop === scrollTop &&
            this._pageRectCache.rects.length === pages.length
        ) {
            return this._pageRectCache.rects;
        }
        const rects = pages.map((page) => page.nativeElement.getBoundingClientRect());
        this._pageRectCache = { scrollTop, rects };
        return rects;
    }

    /** Paper under the pointer; stays on the current sheet until the cursor actually enters another. */
    private _pageIndexAtPoint(clientX: number, clientY: number, fallback: number): number {
        const hit = this._sheetIndexAtPoint(clientX, clientY);
        return hit == null ? fallback : hit;
    }

    /**
     * Sheet the pointer is on, or one past the last sheet when it has gone below
     * the page. That extra index is what opens the next A4 page. The gap above a
     * sheet counts as the sheet above, so the block does not stick at the top edge.
     */
    private _pageForDrag(clientX: number, clientY: number, fallback: number): number {
        const rects = this._pageRects();
        const hit = this._sheetIndexAtPoint(clientX, clientY);
        if (hit != null) return hit;
        if (!rects.length) return fallback;

        const last = rects[rects.length - 1];
        if (clientY > last.bottom && clientX >= last.left - 24 && clientX <= last.right + 24) {
            return rects.length;
        }

        for (let index = 0; index < rects.length; index++) {
            const rect = rects[index];
            const horizontallyNear = clientX >= rect.left - 24 && clientX <= rect.right + 24;
            if (!horizontallyNear || clientY >= rect.top) continue;
            const previousBottom = index === 0 ? Number.NEGATIVE_INFINITY : rects[index - 1].bottom;
            if (clientY >= previousBottom) return index === 0 ? 0 : index - 1;
        }
        return fallback;
    }

    /** Scrollable sheet list. The visita layout marks it; other editors use the nearest scroller. */
    private _dragViewport(): HTMLElement | null {
        const page = this._reportPages?.first?.nativeElement;
        if (!page) return null;
        const marked = page.closest('[data-document-viewport]') as HTMLElement | null;
        if (marked) return marked;
        let node = page.parentElement;
        while (node) {
            const style = getComputedStyle(node);
            const scrolls = /(auto|scroll)/.test(style.overflowY) && node.scrollHeight > node.clientHeight + 4;
            if (scrolls) return node;
            node = node.parentElement;
        }
        return null;
    }

    /**
     * The paper is taller than the editor viewport. Holding the pointer on the
     * edge scrolls the sheet and the next frame keeps the block under the cursor.
     */
    private _scrollDragViewport(clientX: number, clientY: number): void {
        const host = this._dragViewport();
        const drag = this._sectionDrag;
        if (!host || !drag?.active) return;
        const edge = 56;
        const step = 18;
        const rect = host.getBoundingClientRect();
        let next = host.scrollTop;
        if (clientY < rect.top + edge) next -= step;
        else if (clientY > rect.bottom - edge) next += step;
        const max = Math.max(0, host.scrollHeight - host.clientHeight);
        next = Math.min(max, Math.max(0, next));
        if (next === host.scrollTop) return;
        host.scrollTop = next;
        this._pageRectCache = null;
        this._scheduleSectionDragPaint();
    }

    private _sheetIndexAtPoint(clientX: number, clientY: number): number | null {
        const rects = this._pageRects();
        for (let index = 0; index < rects.length; index++) {
            const rect = rects[index];
            if (clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom) {
                return index;
            }
        }
        return null;
    }

    /** Drop trailing / leading empty sheets and persist 0-based page indexes. */
    private _framesForEmit(updates: { id: string; frame: ReportSectionFrame }[]): { id: string; frame: ReportSectionFrame }[] {
        const merged: Record<string, ReportSectionFrame> = {};
        for (const section of this.template().sections ?? []) {
            const frame = this.liveFrames()[section.id] ?? section.frame;
            if (frame) merged[section.id] = frame;
        }
        for (const item of updates) {
            merged[item.id] = item.frame;
        }
        return Object.entries(merged).map(([id, frame]) => ({
            id,
            frame,
        }));
    }

    /**
     * Layout coordinates of a block inside its page, in the same space that
     * `position:absolute; left/top` uses (the inner padding box).
     *
     * `getBoundingClientRect()` is avoided here: when the first drag pins a
     * flow layout into free placement, viewport rects can include ancestor
     * zoom/scale and send every sibling off the visible sheet.
     */
    private _sectionCssBox(el: HTMLElement): { x: number; y: number; width: number; height: number; page: number } {
        const inner = el.closest('[data-report-page-inner]') as HTMLElement | null;
        const pages = this._reportPages?.toArray() ?? [];
        const page = Math.max(
            0,
            pages.findIndex((ref) => ref.nativeElement.contains(el))
        );
        const width = el.offsetWidth;
        const height = el.offsetHeight;
        if (!inner) {
            return { x: 0, y: 0, width, height, page };
        }
        let x = el.offsetLeft;
        let y = el.offsetTop;
        if (el.offsetParent !== inner) {
            const box = el.getBoundingClientRect();
            const host = inner.getBoundingClientRect();
            const visualScaleX = host.width / (inner.offsetWidth || host.width || 1) || 1;
            const visualScaleY = host.height / (inner.offsetHeight || host.height || 1) || 1;
            const style = getComputedStyle(inner);
            x = (box.left - host.left - (parseFloat(style.borderLeftWidth) || 0)) / visualScaleX;
            y = (box.top - host.top - (parseFloat(style.borderTopWidth) || 0)) / visualScaleY;
        }
        return { x, y, width, height, page };
    }

    private _snapshotSectionFrames(): { id: string; frame: ReportSectionFrame }[] {
        const scales = this._scaleFactors;
        const result: { id: string; frame: ReportSectionFrame }[] = [];
        const pages = this._reportPages?.toArray() ?? [];
        pages.forEach((pageRef, pageIndex) => {
            pageRef.nativeElement.querySelectorAll('[data-report-section]').forEach((node) => {
                const el = node as HTMLElement;
                const id = el.dataset['sectionId'];
                if (!id) return;
                const placed = this._sectionCssBox(el);
                result.push({
                    id,
                    frame: {
                        page: placed.page || pageIndex,
                        x: placed.x * scales.x,
                        y: placed.y * scales.y,
                        width: placed.width * scales.x,
                        height: placed.height * scales.y,
                    },
                });
            });
        });
        return result;
    }

    /** Shapes keep the drawn size. Lists and tables grow until every row is visible. */
    private _locksFrameHeight(section: ReportSection): boolean {
        return section.type === 'shape' || section.type === 'divider' || section.type === 'spacer';
    }

    /**
     * Border-box height of the data inside the block.
     * A clipped list reports the hidden rows through the clip box, so the
     * frame can grow to the whole table instead of the short selection.
     */
    private _contentBoxHeight(el: HTMLElement): number {
        const clip = el.querySelector(':scope > [data-section-clip]') as HTMLElement | null;
        if (clip) {
            let needed = 0;
            for (const node of Array.from(clip.children)) {
                const child = node as HTMLElement;
                if (child.dataset?.['printHide'] != null) continue;
                needed = Math.max(needed, child.offsetTop + child.offsetHeight);
            }
            return el.offsetHeight + Math.max(0, needed - clip.clientHeight);
        }
        let bottom = 0;
        let found = false;
        for (const node of Array.from(el.children)) {
            const child = node as HTMLElement;
            if (child.dataset['printHide'] != null || child.dataset['sectionHandle'] != null) continue;
            const position = getComputedStyle(child).position;
            if (position === 'absolute' || position === 'fixed') continue;
            found = true;
            bottom = Math.max(bottom, child.offsetTop + child.offsetHeight);
        }
        if (!found) return el.offsetHeight;
        const style = getComputedStyle(el);
        return (
            bottom +
            (parseFloat(style.paddingBottom) || 0) +
            (parseFloat(style.borderTopWidth) || 0) +
            (parseFloat(style.borderBottomWidth) || 0)
        );
    }

    /**
     * After the sheet paints, store the content height so the selection ring,
     * drag box and PDF use the same size as the data on the block.
     */
    private _scheduleContentFit(followUp = false): void {
        if (!followUp) this._flowPasses = 0;
        if (this.thumbnailMode() || this._sectionDrag) return;
        if (!this._usesCurrentLayout()) {
            if (this._sheetFlow() !== null) this._sheetFlow.set(null);
            return;
        }
        if (!this.reorderable() && !this.printCapture() && !this.fullContent()) return;
        if (this._contentFitFrameId !== null) cancelAnimationFrame(this._contentFitFrameId);
        const fitFrames = this.reorderable() && !this.printCapture();
        this._contentFitFrameId = requestAnimationFrame(() => {
            this._contentFitFrameId = requestAnimationFrame(() => {
                this._contentFitFrameId = null;
                if (fitFrames) this._fitContentBoxHeights();
                this._layoutSheetFlow();
            });
        });
    }

    private _fitContentBoxHeights(): void {
        if (this._sectionDrag || this._sectionResize || this._cellResize) return;
        if (!this.hasFreeLayout() || !this.reorderable() || this.thumbnailMode()) return;
        const scales = this._scaleFactors;
        const sections = (this.template().sections ?? []).filter((section) => !isReportPageAnchor(section));
        const byId = new Map(sections.map((section) => [section.id, section]));
        const frames = new Map<string, ReportSectionFrame>();
        for (const section of sections) {
            const frame = this.displayFrame(section);
            if (frame) frames.set(section.id, { ...frame });
        }
        const desired = new Map<string, number>();
        const pages = this._reportPages?.toArray() ?? [];
        for (const pageRef of pages) {
            pageRef.nativeElement.querySelectorAll('[data-report-section]').forEach((node) => {
                const el = node as HTMLElement;
                const id = el.dataset['sectionId'];
                if (!id) return;
                const section = byId.get(id);
                if (
                    !section ||
                    this._locksFrameHeight(section) ||
                    this.hugsText(section) ||
                    this._splitsAcrossSheets(section) ||
                    !frames.has(id)
                ) {
                    return;
                }
                const natural = this._contentBoxHeight(el);
                if (!natural) return;
                const chosen = Number(frames.get(id)?.minHeight) || 0;
                desired.set(id, Math.max(24, chosen, Math.ceil(natural * scales.y)));
            });
        }
        const growing = [...desired.entries()]
            .flatMap(([id, height]) => {
                const frame = frames.get(id);
                if (!frame) return [];
                const current = Number(frame.height) || 0;
                if (Math.abs(height - current) <= 4) return [];
                return [{ id, height, current, page: frame.page ?? 0, y: frame.y ?? 0 }];
            })
            .sort((left, right) => left.page - right.page || left.y - right.y);
        for (const item of growing) {
            const frame = frames.get(item.id);
            if (!frame) continue;
            const oldBottom = (frame.y ?? 0) + item.current;
            const delta = item.height - item.current;
            frame.height = item.height;
            const growingSection = byId.get(item.id);
            if (growingSection && this.sectionHasRichTable(growingSection)) {
                const room = this.contentBottomLimitPx() - (Number(frame.y) || 0);
                if (room > 24) frame.height = Math.min(frame.height, room);
                continue;
            }
            if (delta <= 4) continue;
            const page = frame.page ?? 0;
            for (const [otherId, other] of frames) {
                if (otherId === item.id || (other.page ?? 0) !== page) continue;
                if ((other.y ?? 0) + 8 < oldBottom) continue;
                other.y = (other.y ?? 0) + delta;
            }
        }
        const updates: { id: string; frame: ReportSectionFrame }[] = [];
        for (const [id, frame] of frames) {
            const section = byId.get(id);
            const prev = section ? this.displayFrame(section) : null;
            if (!prev) continue;
            const changed =
                Math.abs((Number(prev.height) || 0) - (Number(frame.height) || 0)) > 4 ||
                Math.abs((prev.y ?? 0) - (frame.y ?? 0)) > 1 ||
                (prev.page ?? 0) !== (frame.page ?? 0);
            if (changed) updates.push({ id, frame });
        }
        for (const hug of this._huggingTextFrameUpdates(frames)) {
            const index = updates.findIndex((item) => item.id === hug.id);
            if (index >= 0) updates[index] = hug;
            else updates.push(hug);
        }
        if (!updates.length) return;
        // A one-item frame update raises that block. Height fitting is not a
        // selection, so pair it with another frame and leave the stack alone.
        if (updates.length === 1) {
            const other = sections.find((section) => section.id !== updates[0].id && frames.has(section.id));
            const otherFrame = other ? frames.get(other.id) : null;
            if (other && otherFrame) updates.push({ id: other.id, frame: { ...otherFrame } });
        }
        this.sectionFramesChange.emit(updates);
    }

    /** A data table is the block. A selected column still leaves the stretch handles. */
    stretchesAsTable(section: ReportSection): boolean {
        return section.type === 'dataTable' || section.type === 'table' || section.type === 'repeater';
    }

    /** A later slice of the same table. It is not a separate block. */
    flowContinuation(section: ReportSection, pageIndex?: number): boolean {
        return this._flowSlice(section.id, pageIndex)?.continuation === true;
    }

    /**
     * A split table keeps its closing edge. The clip would cut the bottom
     * border; the PDF already paints that edge, so the sheet should too.
     */
    flowSliceKeepsEdge(section: ReportSection, pageIndex?: number): boolean {
        if (isReadyBlock(section)) return true;
        const slice = this._flowSlice(section.id, pageIndex);
        return !!slice && slice.rowEnd > slice.rowStart;
    }

    flowRowIndex(section: ReportSection, pageIndex: number | undefined, localIndex: number): number {
        const window = this.flowRowWindow(section.id, pageIndex);
        return (window?.start ?? 0) + localIndex;
    }

    flowRowWindow(sectionId: string, pageIndex?: number): { start: number; end: number } | null {
        const slice = this._flowSlice(sectionId, pageIndex);
        if (!slice || slice.rowEnd < 0 || slice.rowEnd <= slice.rowStart) return null;
        return { start: slice.rowStart, end: slice.rowEnd };
    }

    repeaterRecords(section: ReportSection, pageIndex?: number): Record<string, any>[] {
        const records = this.structuralRecords(section);
        const shown = this.fullContent() ? records : records.slice(0, 2);
        return this._windowRows(shown, section.id, pageIndex);
    }

    tableRows(section: ReportSection, pageIndex?: number): { key: string; label: string; value: string }[] {
        return this._windowRows(this.resolveTableData(section), section.id, pageIndex);
    }

    private _windowRows<T>(rows: T[], sectionId: string, pageIndex?: number): T[] {
        const window = this.flowRowWindow(sectionId, pageIndex);
        return window ? rows.slice(window.start, window.end) : rows;
    }

    private _splitsAcrossSheets(section: ReportSection | undefined): boolean {
        return (
            isReadyBlock(section) ||
            section?.type === 'dataTable' ||
            section?.type === 'table' ||
            section?.type === 'repeater' ||
            section?.type === 'keyValueGrid' ||
            section?.type === 'card'
        );
    }

    /** Rows of one table inside a grid, limited to the rows that belong on this sheet. */
    flowChunkRows<T>(section: ReportSection, rows: T[], chunkKey: string, pageIndex?: number): T[] {
        const offset = this.chunkTableOffset(section, chunkKey);
        const window = this.flowRowWindow(section.id, pageIndex);
        if (!window) return rows;
        const start = Math.max(0, window.start - offset);
        const end = Math.min(rows.length, window.end - offset);
        return end > start ? rows.slice(start, end) : [];
    }

    /** Hides nested tables inside a grid/card on continuation pages where none of their rows appear. */
    flowChunkVisible(section: ReportSection, table: { key: string; rows: unknown[] }, pageIndex?: number): boolean {
        if (!this.flowRowWindow(section.id, pageIndex)) return true;
        return this.flowChunkRows(section, table.rows, table.key, pageIndex).length > 0;
    }

    flowChunkRowIndex(section: ReportSection, pageIndex: number | undefined, chunkKey: string, localIndex: number): number {
        const offset = this.chunkTableOffset(section, chunkKey);
        const window = this.flowRowWindow(section.id, pageIndex);
        if (!window) return offset + localIndex;
        return Math.max(window.start, offset) + localIndex;
    }

    private chunkTableOffset(section: ReportSection, chunkKey: string): number {
        let count = 0;
        for (const chunk of this.sheetChunks(section)) {
            if (chunk.kind !== 'table') continue;
            if (chunk.table.key === chunkKey) return count;
            count += chunk.table.rows.length;
        }
        return count;
    }

    private _sectionById(id: string): ReportSection | null {
        return (this.template().sections ?? []).find((section) => section.id === id) ?? null;
    }

    private _flowSlice(sectionId: string, pageIndex?: number): SheetFlowSlice | null {
        if (pageIndex == null || !sectionId) return null;
        return this._sheetFlow()?.find((slice) => slice.sectionId === sectionId && slice.page === pageIndex) ?? null;
    }

    private _primarySlice(sectionId: string): SheetFlowSlice | null {
        const flow = this._sheetFlow();
        if (!flow || !sectionId) return null;
        return flow.find((slice) => slice.sectionId === sectionId && !slice.continuation) ?? flow.find((slice) => slice.sectionId === sectionId) ?? null;
    }

    private _visualFrame(section: ReportSection): ReportSectionFrame | null {
        const frame = section.frame ?? this.displayFrame(section);
        if (!frame) return null;
        const slice = this._primarySlice(section.id);
        if (!slice) return { ...frame };
        return { ...frame, page: slice.page, y: slice.y, height: slice.height };
    }

    private _authoredFrameFromVisual(id: string, visual: ReportSectionFrame): ReportSectionFrame {
        const shift = this._primarySlice(id)?.shift ?? 0;
        const authored = this._sectionById(id)?.frame;
        const pageH = this.pageHeightPx() || 1;
        const visualGlobal = (visual.page ?? 0) * pageH + (Number(visual.y) || 0);
        const authoredGlobal = Math.max(0, visualGlobal - shift);
        const page = Math.floor(authoredGlobal / pageH);
        return {
            ...visual,
            page,
            y: authoredGlobal - page * pageH,
            height: authored?.height ?? visual.height,
        };
    }

    /** A resize that started on a split slice keeps the dragged size and the authored top. */
    private _resizedFlowFrame(id: string, visual: ReportSectionFrame): ReportSectionFrame {
        const authored = this._authoredFrameFromVisual(id, visual);
        return { ...authored, x: visual.x, width: visual.width, height: visual.height };
    }

    private _renderedRowCount(section: ReportSection): number {
        if (isReadyBlock(section)) return this.readyBlockCount(section);
        if (section.type === 'dataTable' || section.type === 'repeater') {
            const count = this.structuralRecords(section).length;
            return this.fullContent() ? count : Math.min(count, 2);
        }
        if (section.type === 'table') return this.resolveTableData(section).length;
        if (section.type === 'keyValueGrid' || section.type === 'card') {
            return this.sheetChunks(section).reduce(
                (sum, chunk) => sum + (chunk.kind === 'table' ? chunk.table.rows.length : 0),
                0
            );
        }
        return 0;
    }

    private _flowBoxWidth(section: ReportSection, frame: ReportSectionFrame): number {
        const width = Number(frame.width) || 0;
        const text = `${section.label || ''} ${section.dataPath || ''} ${section.staticContent || ''}`;
        if (section.id.startsWith('fecha-') || (section.type === 'field' && /fecha|consultedAt|generatedAt/i.test(text))) {
            return Math.min(width || 320, 320);
        }
        return width;
    }

    private _offsetWithin(node: HTMLElement, host: HTMLElement): number {
        let y = 0;
        let current: HTMLElement | null = node;
        while (current && current !== host) {
            y += current.offsetTop;
            const parent = current.offsetParent as HTMLElement | null;
            if (!parent || (parent !== host && !host.contains(parent))) return node.offsetTop;
            current = parent;
        }
        return y;
    }

    /** The clip hides the rows that do not fit. Let them lay out, then put the box back. */
    private _releaseFlowHosts(sectionId: string, read: () => void): void {
        const saved = this._flowHosts(sectionId).map((host) => {
            const clip = host.querySelector(':scope > [data-section-clip]') as HTMLElement | null;
            const snap = {
                host,
                clip,
                height: host.style.height,
                maxHeight: host.style.maxHeight,
                overflow: host.style.overflow,
                clipHeight: clip?.style.height ?? '',
                clipMaxHeight: clip?.style.maxHeight ?? '',
                clipOverflow: clip?.style.overflow ?? '',
                clipPosition: clip?.style.position ?? '',
                clipInset: clip?.style.inset ?? '',
            };
            host.style.height = 'auto';
            host.style.maxHeight = 'none';
            host.style.overflow = 'visible';
            if (clip) {
                clip.style.position = 'relative';
                clip.style.height = 'auto';
                clip.style.maxHeight = 'none';
                clip.style.overflow = 'visible';
                clip.style.inset = 'auto';
            }
            return snap;
        });
        saved.forEach((snap) => void snap.host.offsetHeight);
        try {
            read();
        } finally {
            for (const snap of saved) {
                snap.host.style.height = snap.height;
                snap.host.style.maxHeight = snap.maxHeight;
                snap.host.style.overflow = snap.overflow;
                if (!snap.clip) continue;
                snap.clip.style.height = snap.clipHeight;
                snap.clip.style.maxHeight = snap.clipMaxHeight;
                snap.clip.style.overflow = snap.clipOverflow;
                snap.clip.style.position = snap.clipPosition;
                snap.clip.style.inset = snap.clipInset;
            }
        }
    }

    private _flowHosts(sectionId: string): HTMLElement[] {
        const hosts: HTMLElement[] = [];
        const selector = `[data-report-section][data-section-id="${CSS.escape(sectionId)}"]`;
        for (const page of this._reportPages?.toArray() ?? []) {
            page.nativeElement.querySelectorAll(selector).forEach((node) => hosts.push(node as HTMLElement));
        }
        return hosts;
    }

    private _measureFlowRows(sectionId: string, scale: number): Map<number, number> {
        const found = new Map<number, number>();
        for (const host of this._flowHosts(sectionId)) {
            const tagged = Array.from(host.querySelectorAll('[data-flow-row]')).filter(
                (node) => !(node as HTMLElement).closest('td, th')
            ) as HTMLElement[];
            const rows = tagged.length
                ? tagged
                : (Array.from(host.querySelectorAll('tbody tr, [data-repeat-item]')).filter(
                      (node) => !(node as HTMLElement).closest('td, th')
                  ) as HTMLElement[]);
            rows.forEach((row, index) => {
                const taggedIndex = Number(row.getAttribute('data-flow-row'));
                const key = Number.isFinite(taggedIndex) ? taggedIndex : index;
                const height = row.offsetHeight * scale;
                if (height > 0) found.set(key, height);
            });
        }
        return found;
    }

    private _measureFlowChrome(sectionId: string, scale: number): number {
        for (const host of this._flowHosts(sectionId)) {
            const row = host.querySelector('[data-flow-row], tbody tr, [data-repeat-item]') as HTMLElement | null;
            if (!row || row.closest('td, th')) continue;
            const style = getComputedStyle(host);
            const chrome =
                this._offsetWithin(row, host) +
                (parseFloat(style.paddingBottom) || 0) +
                (parseFloat(style.borderBottomWidth) || 0);
            if (chrome > 0) {
                const canonical = chrome * scale;
                this._flowChromeCache.set(sectionId, canonical);
                return canonical;
            }
        }
        return this._flowChromeCache.get(sectionId) ?? 0;
    }

    /** Measures continuation overhead without repeating the section heading or KV grid. */
    private _measureFlowContinuationChrome(section: ReportSection, scale: number, fullChrome: number): number {
        for (const host of this._flowHosts(section.id)) {
            const hostStyle = getComputedStyle(host);
            const hostPad =
                (parseFloat(hostStyle.paddingTop) || 0) +
                (parseFloat(hostStyle.borderTopWidth) || 0) +
                (parseFloat(hostStyle.paddingBottom) || 0) +
                (parseFloat(hostStyle.borderBottomWidth) || 0);

            let measured = 0;
            if (section.type === 'keyValueGrid' || section.type === 'card') {
                const row = host.querySelector('[data-flow-row], tbody tr') as HTMLElement | null;
                const box = row && !row.closest('td, th') ? (row.closest('[data-report-cell]') as HTMLElement | null) : null;
                if (row && box) {
                    const boxStyle = getComputedStyle(box);
                    const boxBottom = (parseFloat(boxStyle.paddingBottom) || 0) + (parseFloat(boxStyle.borderBottomWidth) || 0);
                    measured = (hostPad + this._offsetWithin(row, box) + boxBottom + 8) * scale;
                } else {
                    const thead = host.querySelector('thead') as HTMLElement | null;
                    measured = (hostPad + (thead?.offsetHeight || 28) + 24) * scale;
                }
            } else if (section.type === 'dataTable') {
                const thead = host.querySelector('thead') as HTMLElement | null;
                measured = (hostPad + (thead?.offsetHeight || 28)) * scale;
            } else {
                measured = Math.max(8, hostPad) * scale;
            }

            if (measured > 0) {
                const bounded = fullChrome > 0 ? Math.min(fullChrome, measured) : measured;
                this._flowContinuationChromeCache.set(section.id, bounded);
                return bounded;
            }
        }
        const cached = this._flowContinuationChromeCache.get(section.id);
        if (cached != null) return fullChrome > 0 ? Math.min(fullChrome, cached) : cached;
        return fullChrome;
    }

    /** Measure rows, then keep each sheet at paper size and continue the table. */
    private _layoutSheetFlow(): void {
        if (this._sectionDrag || this._sectionResize || this._cellResize) return;
        if (!this.hasFreeLayout() || this.thumbnailMode()) return;
        const pageH = this.pageHeightPx();
        const pages = this._reportPages?.toArray() ?? [];
        if (!pageH || !pages.length) return;

        const scale = this._scaleFactors.y || 1;
        const items: SheetFlowInput[] = [];
        let incomplete = false;

        for (const section of this.template().sections ?? []) {
            if (!section?.id || isReportPageAnchor(section)) continue;
            const frame = section.frame;
            if (!frame || !Number.isFinite(Number(frame.x)) || !Number.isFinite(Number(frame.y))) continue;
            const height = Math.max(1, Number(frame.height) || Number(frame.minHeight) || 24);
            const authoredPage = frame.page ?? 0;
            const authoredY = Number(frame.y) || 0;
            let rowHeights: number[] = [];
            let chrome = 0;
            let continuationChrome: number | undefined;
            let measuredBoxHeight = 0;
            if (this._splitsAcrossSheets(section)) {
                const expected = this._renderedRowCount(section);
                let measured = new Map<number, number>();
                this._releaseFlowHosts(section.id, () => {
                    measured = this._measureFlowRows(section.id, scale);
                    chrome = this._measureFlowChrome(section.id, scale);
                    continuationChrome = this._measureFlowContinuationChrome(section, scale, chrome);
                    if (expected === 0 && (section.type === 'keyValueGrid' || section.type === 'card')) {
                        const firstHost = this._flowHosts(section.id)[0];
                        if (firstHost) {
                            measuredBoxHeight = Math.round(
                                Math.max(firstHost.scrollHeight, firstHost.getBoundingClientRect().height) * scale
                            );
                        }
                    }
                });
                if ((this._flowRowCache.get(section.id)?.length ?? 0) !== expected) this._flowRowCache.delete(section.id);
                const cached = this._flowRowCache.get(section.id) ?? [];
                if (expected > 1 && measured.size === 0 && cached.length !== expected) {
                    incomplete = true;
                } else if (expected > 0 || measured.size > 0) {
                    const count = Math.max(expected, measured.size, cached.length);
                    const known = [...measured.values(), ...cached].filter((rowHeight) => rowHeight > 0);
                    const average = known.length
                        ? known.reduce((sum, rowHeight) => sum + rowHeight, 0) / known.length
                        : 22 * scale;
                    rowHeights = Array.from({ length: count }, (_, index) => measured.get(index) || cached[index] || average);
                    if (measured.size >= count) this._flowRowCache.set(section.id, rowHeights.slice());
                }
            }
            const natural = rowHeights.length
                ? chrome + rowHeights.reduce((sum, rowHeight) => sum + rowHeight, 0)
                : Math.max(height, measuredBoxHeight);
            const capped = this._splitsAcrossSheets(section) && Number(frame.minHeight) > 0;
            items.push({
                sectionId: section.id,
                authoredPage,
                authoredY,
                top: authoredPage * pageH + authoredY,
                height,
                natural,
                growable: rowHeights.length > 0 || natural > height + SHEET_FLOW_SLOP,
                capped,
                left: Number(frame.x) || 0,
                width: this._flowBoxWidth(section, frame),
                chrome,
                continuationChrome,
                rowHeights,
            });
        }

        if (incomplete) {
            if (this._sheetFlow() !== null) this._sheetFlow.set(null);
            if (this._flowPasses < 3) {
                this._flowPasses += 1;
                this._scheduleContentFit(true);
            }
            return;
        }

        const next = placeSheetFlow(items, pageH, this.contentBottomLimitPx(), PAGE_INSET_PX);
        if (this._sameFlow(next)) {
            this._flowPasses = 0;
            return;
        }
        this._sheetFlow.set(next.length ? next : null);
        if (this._flowPasses < 2) {
            this._flowPasses += 1;
            this._scheduleContentFit(true);
        } else {
            this._flowPasses = 0;
        }
    }

    private _sameFlow(next: SheetFlowSlice[]): boolean {
        const prev = this._sheetFlow();
        if (!prev?.length) return next.length === 0;
        if (prev.length !== next.length) return false;
        return prev.every((slice, index) => {
            const other = next[index];
            return (
                other.sectionId === slice.sectionId &&
                other.page === slice.page &&
                other.continuation === slice.continuation &&
                other.rowStart === slice.rowStart &&
                other.rowEnd === slice.rowEnd &&
                Math.abs(other.y - slice.y) <= 1 &&
                Math.abs(other.height - slice.height) <= 2 &&
                Math.abs(other.shift - slice.shift) <= 1
            );
        });
    }

    /**
     * Header and text blocks shrink to the words. Center and right text keep
     * the edge they were aligned to, so a short title does not jump sideways.
     */
    private _huggingTextFrameUpdates(
        frames: Map<string, ReportSectionFrame>
    ): { id: string; frame: ReportSectionFrame }[] {
        const scales = this._scaleFactors;
        const updates: { id: string; frame: ReportSectionFrame }[] = [];
        const pages = this._reportPages?.toArray() ?? [];
        for (const pageRef of pages) {
            pageRef.nativeElement.querySelectorAll('[data-report-section]').forEach((node) => {
                const el = node as HTMLElement;
                const id = el.dataset['sectionId'];
                const type = el.dataset['sectionType'];
                if (!id || (type !== 'header' && type !== 'text')) return;
                const section = (this.template().sections ?? []).find((item) => item.id === id);
                const stored = section ? this.displayFrame(section) : null;
                const frame = (id && frames.get(id)) || stored;
                if (!section || !frame || !stored || !el.offsetWidth || !el.offsetHeight) return;
                if (this.sectionHasRichTable(section)) return;
                if (this.textWrapsInBox(section)) return;
                const placed = this._sectionCssBox(el);
                const inner = el.closest('[data-report-page-inner]');
                let cssX = placed.x;
                const align = this.roleTextAlign(section, 'title');
                const shifted =
                    !this.sectionRotation(section) &&
                    inner != null &&
                    el.offsetParent === inner &&
                    (align === 'center' || align === 'right');
                if (shifted && align === 'center') cssX -= placed.width / 2;
                else if (shifted) cssX -= placed.width;
                const x = Math.round(cssX * scales.x);
                const width = Math.max(1, Math.round(placed.width * scales.x));
                const height = Math.max(1, Math.round(placed.height * scales.y));
                const changed =
                    Math.abs((Number(stored.x) || 0) - x) > 2 ||
                    Math.abs((Number(stored.width) || 0) - width) > 2 ||
                    Math.abs((Number(stored.height) || 0) - height) > 2 ||
                    Math.abs((Number(stored.y) || 0) - (Number(frame.y) || 0)) > 1 ||
                    stored.minHeight != null;
                if (!changed) return;
                const next: ReportSectionFrame = { ...frame, x, width, height };
                delete next.minHeight;
                if (stored.fixedBox !== undefined) next.fixedBox = stored.fixedBox;
                updates.push({ id, frame: next });
            });
        }
        return updates;
    }

    /**
     * New reports add endpoint blocks without saved frames (flow layout).
     * Saved templates already have frames, which is why editing those feels
     * stable. Capture the stacked layout after pagination so the first drag
     * is the same as opening a stored template.
     */
    private _scheduleAutoPinMissingFrames(): void {
        if (!this.reorderable() || this.thumbnailMode() || this._sectionDrag) return;
        const sections = this.template().sections ?? [];
        if (!sections.length || sections.every((section) => Boolean(this.displayFrame(section)))) {
            this._autoPinAttempts = 0;
            return;
        }
        if (this._autoPinAttempts > 8) return;
        if (this._autoPinFrameId !== null) cancelAnimationFrame(this._autoPinFrameId);
        this._autoPinFrameId = requestAnimationFrame(() => {
            this._autoPinFrameId = requestAnimationFrame(() => {
                this._autoPinFrameId = null;
                this._autoPinMissingFrames();
            });
        });
    }

    private _autoPinMissingFrames(): void {
        if (this._sectionDrag || !this.reorderable() || this.thumbnailMode()) return;
        const sections = this.template().sections ?? [];
        if (!sections.length || sections.every((section) => Boolean(this.displayFrame(section)))) {
            this._autoPinAttempts = 0;
            return;
        }
        const pinned = this._snapshotSectionFrames();
        if (!pinned.length) {
            this._autoPinAttempts += 1;
            this._scheduleAutoPinMissingFrames();
            return;
        }
        const byId = new Map(pinned.map((item) => [item.id, item.frame]));
        const missing = sections.filter((section) => !this.displayFrame(section) && byId.has(section.id));
        if (!missing.length) {
            this._autoPinAttempts += 1;
            this._scheduleAutoPinMissingFrames();
            return;
        }
        this._autoPinAttempts = 0;
        this.sectionFramesChange.emit(this._framesBelowPlacedContent(missing, byId));
    }

    /**
     * A block added beside framed ones used to be pushed under the previous
     * block. Keep the measured spot so a later block is not locked below an earlier one.
     */
    private _framesBelowPlacedContent(
        missing: ReportSection[],
        measured: Map<string, ReportSectionFrame>
    ): { id: string; frame: ReportSectionFrame }[] {
        return missing.map((section) => ({ id: section.id, frame: measured.get(section.id)! }));
    }

    /**
     * Freeze every block at its current on-sheet position before the first
     * free-move. Without this, only the dragged block gets a frame and the
     * rest jump into absolute layout with (0,0) or viewport-scaled coords.
     */
    private _pinFlowLayout(dragId: string): ReportSectionFrame | null {
        const pinned = this._snapshotSectionFrames();
        const merged: Record<string, ReportSectionFrame> = { ...this.liveFrames() };
        for (const section of this.template().sections ?? []) {
            const current = merged[section.id] ?? section.frame;
            if (current) {
                merged[section.id] = current;
            }
        }
        for (const item of pinned) {
            if (!merged[item.id]) {
                merged[item.id] = item.frame;
                this._pinnedIdsThisDrag.add(item.id);
            }
        }
        const start = merged[dragId] ?? pinned.find((item) => item.id === dragId)?.frame ?? null;
        if (!start) return null;
        merged[dragId] = start;
        this.liveFrames.set(merged);
        return start;
    }

    private _stopSectionDragListeners(): void {
        window.removeEventListener('pointermove', this._onWindowSectionMove);
        window.removeEventListener('pointerup', this._onWindowSectionUp, true);
        window.removeEventListener('pointercancel', this._onWindowSectionUp, true);
        this._flushSectionDragRaf();
        this._flushSectionResizeRaf();
        this._flushSectionRotateRaf();
        this._pendingDragPoint = null;
    }

    private _clearSectionDrag(): void {
        this._stopSectionDragListeners();
        document.body.style.userSelect = '';
        document.body.style.cursor = '';
        this._sectionDrag = null;
        this._pinnedIdsThisDrag.clear();
        this.draggingSectionId.set(null);
        this._groupDragIds.set([]);
        this.alignmentGuides.set([]);
        this.liveFrames.set({});
    }

    onSectionContextMenu(section: ReportSection, event: MouseEvent): void {
        if (!this.clickable() || !this.customContextMenu() || this._sectionLocked(section)) return;
        event.preventDefault();
        event.stopPropagation();
        this.sectionClick()?.(section);
        this.sectionContextMenu.emit({ section, x: event.clientX, y: event.clientY });
    }

    onOverlayContextMenu(id: ReportOverlayId, event: MouseEvent): void {
        if (!this.clickable() || !this.customContextMenu() || this.isLayerLocked(id)) return;
        event.preventDefault();
        event.stopPropagation();
        this.overlaySelect.emit(id);
        this.overlayContextMenu.emit({ overlay: id, x: event.clientX, y: event.clientY });
    }

    /**
     * Effective top padding applied to the section content area, in canonical 96 DPI px.
     *
     * Behaviour: explicit wins.
     * - When `bodyTopPadding` > 0, the slider value is used directly (auto-fit is ignored).
     * - When `bodyTopPadding` is 0 and auto-fit is on with a visible logo overlay, the
     *   content is pushed down to clear the logo (`logoY + logoHeight + 16`).
     * - Otherwise 0.
     */
    get effectiveContentPaddingTop(): number {
        const base = this.bodyTopPadding() || 0;
        if (base > 0) return base;
        if (
            this.logoEnabled() &&
            this.logoAutoFitContent() &&
            this.logoUrl()
        ) {
            return (this.logoY() || 0) + (this.logoHeight() || 0) + 16;
        }
        return 0;
    }

    /** Same as `effectiveContentPaddingTop` but scaled down to the on-screen preview. */
    get viewContentPaddingTop(): number {
        return this.effectiveContentPaddingTop / this._scaleFactors.y;
    }

    private _headerDrag: {
        id: string;
        pointerId: number;
        startClientX: number;
        originX: number;
        width: number;
        band: ReportLogoBand;
    } | null = null;
    headerLogoDragX = signal<{ id: string; x: number; band: ReportLogoBand } | null>(null);
    headerLogoResize = signal<{ id: string; width: number; height: number } | null>(null);
    private _headerResize: {
        id: string;
        pointerId: number;
        startClientY: number;
        width: number;
        height: number;
    } | null = null;

    startHeaderLogoMove(event: PointerEvent, id: string): void {
        if (!this.clickable() || event.button !== 0 || this.isLayerLocked(`hdr:${id}`)) return;
        if ((event.target as HTMLElement | null)?.closest('[data-overlay-handle]')) return;
        event.stopPropagation();
        const placed = placeCompanyLogos(
            this.template()?.headerLogos ?? [],
            this.pageWidthPx(),
            this.pageHeightPx()
        ).find((logo) => logo.id === id);
        if (!placed) return;
        this.selectOverlay(`hdr:${id}`, event);
        const source = (this.template()?.headerLogos ?? []).find((logo) => logo.id === id);
        this._headerDrag = {
            id,
            pointerId: event.pointerId,
            startClientX: event.clientX,
            originX: placed.x,
            width: placed.width,
            band: companyLogoBand(source),
        };
        (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    }

    onHeaderLogoMove(event: PointerEvent): void {
        const drag = this._headerDrag;
        if (!drag || event.pointerId !== drag.pointerId) return;
        const page = (event.currentTarget as HTMLElement).closest('[data-report-page]') as HTMLElement | null;
        const rect = page?.getBoundingClientRect();
        const scale = rect?.width ? this.pageWidthPx() / rect.width : 1;
        const next = drag.originX + (event.clientX - drag.startClientX) * scale;
        const min = HEADER_LOGO_INSET;
        const max = Math.max(min, this.pageWidthPx() - HEADER_LOGO_INSET - drag.width);
        this.headerLogoDragX.set({
            id: drag.id,
            x: Math.min(max, Math.max(min, next)),
            band: drag.band,
        });
    }

    stopHeaderLogoMove(event: PointerEvent): void {
        const drag = this._headerDrag;
        if (!drag || event.pointerId !== drag.pointerId) return;
        const live = this.headerLogoDragX();
        const x = live?.id === drag.id ? live.x : drag.originX;
        const align = headerLogoAlignAt(x + drag.width / 2, this.pageWidthPx());
        this._headerDrag = null;
        this.headerLogoDragX.set(null);
        this.headerLogoAlignChange.emit({ id: drag.id, align, band: drag.band });
    }

    startHeaderLogoResize(event: PointerEvent, id: string): void {
        if (!this.clickable() || event.button !== 0 || this.isLayerLocked(`hdr:${id}`)) return;
        event.stopPropagation();
        event.preventDefault();
        const logo = (this.template()?.headerLogos ?? []).find((item) => item.id === id);
        if (!logo) return;
        this.selectOverlay(`hdr:${id}`, event);
        this._headerResize = {
            id,
            pointerId: event.pointerId,
            startClientY: event.clientY,
            width: logo.width,
            height: logo.height,
        };
        (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    }

    onHeaderLogoResize(event: PointerEvent): void {
        const drag = this._headerResize;
        if (!drag || event.pointerId !== drag.pointerId) return;
        const page = (event.currentTarget as HTMLElement).closest('[data-report-page]') as HTMLElement | null;
        const rect = page?.getBoundingClientRect();
        const scale = rect?.height ? this.pageHeightPx() / rect.height : 1;
        const next = fitHeaderLogoSize(drag.width, drag.height, drag.height + (event.clientY - drag.startClientY) * scale);
        this.headerLogoResize.set({ id: drag.id, width: next.width, height: next.height });
    }

    stopHeaderLogoResize(event: PointerEvent): void {
        const drag = this._headerResize;
        if (!drag || event.pointerId !== drag.pointerId) return;
        const live = this.headerLogoResize();
        const size =
            live?.id === drag.id
                ? { width: live.width, height: live.height }
                : fitHeaderLogoSize(drag.width, drag.height);
        this._headerResize = null;
        this.headerLogoResize.set(null);
        this.headerLogoSizeChange.emit({ id: drag.id, width: size.width, height: size.height });
    }

    startMove(event: PointerEvent, target: ReportOverlayId) {
        if (!this.clickable() || this.isResizing || this.isRotating || event.button !== 0 || this.isLayerLocked(target)) return;
        const origin = event.target as HTMLElement | null;
        if (origin?.closest('[data-overlay-handle]')) return;

        const keepGroup = this.selectedOverlay() === target || this.selectedOverlayIds().includes(target);
        if (keepGroup) {
            const sections = this._selectedSectionStarts();
            const overlays = this._groupOverlayMates(target);
            const image = this._sheetImage(this._sheetImageId(target));
            const startPage =
                target === 'signature' ? this.signaturePage() || 0 : image ? image.page ?? 0 : 0;
            this._groupShift = sections.length || overlays.length ? { startPage, sections, overlays } : null;
        } else {
            this._groupShift = null;
        }
        this.overlaySelect.emit(target);
        this.isMoving = true;
        this._setSheetDragging(true);
        this.moveTarget = target;
        this._movePage = this._pageIndexAtPoint(event.clientX, event.clientY, 0);
        this.startX = event.clientX;
        this.startY = event.clientY;

        const extra = this._sheetImage(this._sheetImageId(target));
        if (target === 'signature' || extra) {
            const page = extra ? Math.max(0, extra.page ?? 0) : Math.max(0, this.signaturePage() || 0);
            this._movePage = page;
            const local = this._sheetLocalPoint(event.clientX, event.clientY, page);
            const width = extra ? extra.width : this.signatureWidth();
            const height = extra ? extra.height : this.signatureHeight();
            const x = extra ? extra.x : this.signatureX();
            const y = extra ? extra.y : this.signatureY();
            this._overlayGrab = local
                ? { dx: local.x - x, dy: local.y - y }
                : { dx: width / 2, dy: height / 2 };
            this.startMoveX = x;
            this.startMoveY = y;
            this._capturePointer(event, this.onMove, this.stopMove, false);
            return;
        }
        this._overlayGrab = null;
        if (target === 'logo') {
            this.startMoveX = this.logoX();
            this.startMoveY = this.logoY();
        } else if (target === 'watermark') {
            this.startMoveX = this.watermarkX();
            this.startMoveY = this.watermarkY();
        } else {
            this.startMoveX = this.signatureX();
            this.startMoveY = this.signatureY();
        }

        this._capturePointer(event, this.onMove, this.stopMove);
    }

    private onMove = (event: PointerEvent) => {
        if (!this.isMoving) return;
        if ((this.moveTarget === 'signature' || this._sheetImageId(this.moveTarget)) && this._overlayGrab) {
            this.pendingMove = this._pagedOverlayMoveAt(event.clientX, event.clientY);
        } else {
            const scales = this._pointerScaleFactors;
            this.pendingMove = {
                x: Math.max(0, Math.round(this.startMoveX + (event.clientX - this.startX) * scales.x)),
                y: Math.max(0, Math.round(this.startMoveY + (event.clientY - this.startY) * scales.y)),
            };
        }
        if (this.moveFrameId !== null) return;
        this.moveFrameId = requestAnimationFrame(this._flushMove);
    };

    private _flushMove = () => {
        this.moveFrameId = null;
        const payload = this.pendingMove;
        if (!payload || !this.moveTarget) return;
        this.pendingMove = null;
        this._emitMove(payload);
    };

    private _movePage = 0;

    private _overlayBox(target: ReportOverlayId): { width: number; height: number } | null {
        if (target === 'logo') return { width: this.logoWidth(), height: this.logoHeight() };
        if (target === 'watermark') return { width: this.watermarkWidth(), height: this.watermarkHeight() };
        if (target === 'signature') return { width: this.signatureWidth(), height: this.signatureHeight() };
        const image = this._sheetImage(this._sheetImageId(target));
        if (!image) return null;
        return { width: image.width, height: image.height };
    }

    private _pagedOverlayMoveAt(clientX: number, clientY: number): { x: number; y: number; page: number } {
        const moving = this.moveTarget;
        const extra = this._sheetImage(this._sheetImageId(moving));
        const box = this._overlayBox(moving ?? 'signature') ?? { width: 160, height: 64 };
        const pages = this._reportPages?.toArray() ?? [];
        const last = Math.max(0, pages.length - 1);
        const hit = this._sheetIndexAtPoint(clientX, clientY);
        const page = Math.max(0, Math.min(last, hit == null ? this._movePage : hit));
        const local = this._sheetLocalPoint(clientX, clientY, page);
        const grab = this._overlayGrab ?? { dx: 0, dy: 0 };
        let x = local ? local.x - grab.dx : this.startMoveX;
        let y = local ? local.y - grab.dy : this.startMoveY;
        const clamped = extra
            ? this._clampOverlay(x, y, box.width, box.height)
            : this._clampOverlay(x, y, this.signatureWidth(), this.signatureHeight());
        this._movePage = page;
        return { x: clamped.x, y: clamped.y, page };
    }

    private _sheetLocalPoint(clientX: number, clientY: number, pageIndex: number): { x: number; y: number } | null {
        const el = this._reportPages?.toArray()[pageIndex]?.nativeElement;
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return null;
        const scales = this._pointerScaleFactors;
        return {
            x: (clientX - rect.left) * scales.x,
            y: (clientY - rect.top) * scales.y,
        };
    }

    private _clampOverlay(x: number, y: number, width: number, height: number): { x: number; y: number } {
        const keep = 48;
        const pageW = this.pageWidthPx();
        const pageH = this.pageHeightPx();
        return {
            x: Math.round(Math.min(Math.max(0, x), Math.max(0, pageW - Math.min(width, keep)))),
            y: Math.round(Math.min(Math.max(0, y), Math.max(0, pageH - Math.min(height, keep)))),
        };
    }

    private _emitMove(payload: { x: number; y: number; page?: number }) {
        const moving = this.moveTarget;
        const box = moving ? this._overlayBox(moving) : null;
        if (moving && box) {
            const snapped = this._alignDragBox(
                '',
                this._movePage,
                payload.x,
                payload.y,
                box.width,
                box.height,
                moving
            );
            const clamped =
                moving === 'signature' || this._sheetImageId(moving)
                    ? this._clampOverlay(snapped.x, snapped.y, box.width, box.height)
                    : { x: Math.round(snapped.x), y: Math.round(snapped.y) };
            payload = {
                x: clamped.x,
                y: clamped.y,
                page:
                    moving === 'signature' || this._sheetImageId(moving)
                        ? (payload.page ?? this._movePage)
                        : undefined,
            };
        }
        if (this._groupShift) {
            const dx = payload.x - this.startMoveX;
            const dy = payload.y - this.startMoveY;
            const dPage = payload.page == null ? 0 : (payload.page ?? this._movePage) - this._groupShift.startPage;
            this._shiftGroupSections(dx, dy, dPage);
            this._moveOverlayMates(this._groupShift.overlays, dx, dy, dPage);
        }
        const extraId = this._sheetImageId(this.moveTarget);
        const extra = this._sheetImage(extraId);
        if (this.moveTarget === 'logo') {
            this.logoPositionChange.emit(payload);
        } else if (this.moveTarget === 'watermark') {
            this.watermarkPositionChange.emit(payload);
        } else if (extra) {
            this.sheetImageChange.emit({
                ...extra,
                x: payload.x,
                y: payload.y,
                page: payload.page ?? extra.page ?? 0,
            });
        } else {
            this.signaturePositionChange.emit(payload);
        }
    }

    private stopMove = () => {
        this.isMoving = false;
        if (this.moveFrameId !== null) {
            cancelAnimationFrame(this.moveFrameId);
            this.moveFrameId = null;
        }
        if (this.pendingMove) {
            const payload = this.pendingMove;
            this.pendingMove = null;
            this._emitMove(payload);
        }
        const shift = this._groupShift;
        this._groupShift = null;
        if (shift?.sections.length) {
            const live = this.liveFrames();
            const updates = shift.sections
                .map((mate) => {
                    const frame = live[mate.id];
                    return frame ? { id: mate.id, frame } : null;
                })
                .filter((item): item is { id: string; frame: ReportSectionFrame } => Boolean(item));
            if (updates.length) this.sectionFramesChange.emit(updates);
            this.liveFrames.set({});
        }
        this.moveTarget = null;
        this._overlayGrab = null;
        this.alignmentGuides.set([]);
        this._setSheetDragging(false);
        this._releasePointer(this.onMove, this.stopMove);
    };

    startResize(event: PointerEvent, target: ReportOverlayId = 'signature') {
        if (event.button !== 0 || this.isLayerLocked(target)) return;
        this.isResizing = true;
        this._setSheetDragging(true);
        this.resizeTarget = target;
        this.startX = event.clientX;
        this.startY = event.clientY;

        const extra = this._sheetImage(this._sheetImageId(target));
        if (target === 'logo') {
            this.startWidth = this.logoWidth();
            this.startHeight = this.logoHeight();
        } else if (target === 'watermark') {
            this.startWidth = this.watermarkWidth();
            this.startHeight = this.watermarkHeight();
        } else if (extra) {
            this.startWidth = extra.width;
            this.startHeight = extra.height;
        } else {
            this.startWidth = this.signatureWidth();
            this.startHeight = this.signatureHeight();
        }

        this._capturePointer(event, this.onResize, this.stopResize);
    }

    startRotate(event: PointerEvent, target: ReportOverlayId) {
        if (event.button !== 0 || this.isLayerLocked(target)) return;
        const box = (event.currentTarget as HTMLElement).closest('[data-overlay-box]') as HTMLElement | null;
        if (!box) return;

        const rect = box.getBoundingClientRect();
        this.isRotating = true;
        this._setSheetDragging(true);
        this.rotateTarget = target;
        this.rotateCenterX = rect.left + rect.width / 2;
        this.rotateCenterY = rect.top + rect.height / 2;
        this.startAngle = Math.atan2(
            event.clientY - this.rotateCenterY,
            event.clientX - this.rotateCenterX
        );
        const extra = this._sheetImage(this._sheetImageId(target));
        this.startRotation =
            target === 'logo'
                ? this.logoRotation()
                : extra
                  ? extra.rotation || 0
                  : this.watermarkRotation();

        this._capturePointer(event, this.onRotate, this.stopRotate);
    }

    private onResize = (event: PointerEvent) => {
        if (!this.isResizing) return;
        const dx = event.clientX - this.startX;
        const dy = event.clientY - this.startY;

        const scales = this._pointerScaleFactors;

        this.pendingResize = {
            width: Math.max(24, Math.round(this.startWidth + dx * scales.x)),
            height: Math.max(16, Math.round(this.startHeight + dy * scales.y)),
        };

        if (this.resizeFrameId !== null) return;
        this.resizeFrameId = requestAnimationFrame(this._flushResize);
    };

    private _flushResize = () => {
        this.resizeFrameId = null;
        const payload = this.pendingResize;
        if (!payload) return;
        this.pendingResize = null;
        this._emitResize(payload);
    };

    private _emitResize(payload: { width: number; height: number }): void {
        const extra = this._sheetImage(this._sheetImageId(this.resizeTarget));
        if (this.resizeTarget === 'logo') {
            this.logoSizeChange.emit(payload);
        } else if (this.resizeTarget === 'watermark') {
            this.watermarkSizeChange.emit(payload);
        } else if (extra) {
            this.sheetImageChange.emit({ ...extra, width: payload.width, height: payload.height });
        } else {
            this.signatureSizeChange.emit(payload);
        }
    }

    private stopResize = () => {
        this.isResizing = false;
        if (this.resizeFrameId !== null) {
            cancelAnimationFrame(this.resizeFrameId);
            this.resizeFrameId = null;
        }
        if (this.pendingResize) {
            const payload = this.pendingResize;
            this.pendingResize = null;
            this._emitResize(payload);
        }
        this.resizeTarget = null;
        this._setSheetDragging(false);
        this._releasePointer(this.onResize, this.stopResize);
    };

    private onRotate = (event: PointerEvent) => {
        if (!this.isRotating) return;
        const angle = Math.atan2(
            event.clientY - this.rotateCenterY,
            event.clientX - this.rotateCenterX
        );
        const next = Math.round(this.startRotation + ((angle - this.startAngle) * 180) / Math.PI);
        const extra = this._sheetImage(this._sheetImageId(this.rotateTarget));
        if (this.rotateTarget === 'logo') {
            this.logoRotationChange.emit(next);
        } else if (extra) {
            this.sheetImageChange.emit({ ...extra, rotation: next });
        } else {
            this.watermarkRotationChange.emit(next);
        }
    };

    private stopRotate = () => {
        this.isRotating = false;
        this.rotateTarget = null;
        this._setSheetDragging(false);
        this._releasePointer(this.onRotate, this.stopRotate);
    };

    private _capturePointer(
        event: PointerEvent,
        move: (event: PointerEvent) => void,
        stop: () => void,
        captureElement = true
    ): void {
        event.preventDefault();
        event.stopPropagation();
        const el = event.currentTarget as HTMLElement | null;
        this.gestureEl = captureElement ? el : null;
        this.gesturePointerId = captureElement ? event.pointerId : null;
        if (captureElement) {
            try {
                el?.setPointerCapture(event.pointerId);
            } catch {
                /* element may not support capture */
            }
        }
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', stop, true);
        window.addEventListener('pointercancel', stop, true);
    }

    private _releasePointer(move: (event: PointerEvent) => void, stop: () => void): void {
        if (this.gestureEl && this.gesturePointerId != null) {
            try {
                this.gestureEl.releasePointerCapture(this.gesturePointerId);
            } catch {
                /* already released */
            }
        }
        this.gestureEl = null;
        this.gesturePointerId = null;
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', stop, true);
        window.removeEventListener('pointercancel', stop, true);
    }

    ngOnDestroy(): void {
        this._host.nativeElement.removeEventListener('pointerdown', this._onLockedLayerPointerDown, true);
        this._host.nativeElement.removeEventListener('pointerdown', this._onMarqueePointerDownCapture, true);
        this._removeMarqueeEl();
        this.stopResize();
        this.stopRotate();
        this.stopMove();
        this._clearSectionDrag();
        if (this._autoPinFrameId !== null) {
            cancelAnimationFrame(this._autoPinFrameId);
            this._autoPinFrameId = null;
        }
        if (this._contentFitFrameId !== null) {
        this._host.nativeElement.removeEventListener('pointerdown', this._onHostPointerDownCapture, true);
            cancelAnimationFrame(this._contentFitFrameId);
            this._contentFitFrameId = null;
        }
    };

    resolveDataPath(path: string | undefined): string {
        if (!path) return '';
        const source = this.previewData();
        const stamp = reportDateStampForPath(path, source, this._previewLocale());
        if (stamp) return stamp;
        const parts = path.split('.');
        let current: any = source;
        for (const part of parts) {
            if (current == null || typeof current !== 'object') return '';
            current = current[part];
        }
        if (current == null) return '';
        return formatReportCellValue(current, this.effectiveParamLang());
    }

    resolveTableData(section: ReportSection): { key: string; label: string; value: string }[] {
        return this.structuralEntries(section);
    }

    reportBlocksSection(section: ReportSection): ResolvedReportBlocksSection | null {
        return resolveReportBlocksSection(section, this.previewData() as Record<string, unknown>);
    }

    reportBlockStatusClasses(variant: ResolvedReportBlocksSection['blocks'][number]['statusVariant']): string {
        const map: Record<string, string> = {
            success: 'bg-emerald-50 text-emerald-800 border-emerald-200',
            danger: 'bg-rose-50 text-rose-800 border-rose-200',
            warning: 'bg-indigo-50 text-indigo-800 border-indigo-200',
            neutral: 'bg-stone-50 text-stone-700 border-stone-200',
        };
        return map[variant] ?? map['neutral'];
    }

    private _previewLocale(): string {
        return this.effectiveReportLocale();
    }

    private _sectionDisplayLabel(section: ReportSection): string {
        const locale = this.effectiveReportLocale();
        const localized = section.labels?.[locale]?.trim();
        return localized || section.label || '';
    }

    /**
     * The consulted value. A `keyOverrides[key].value` left by older templates is
     * ignored, as the PDF ignores it: values change with every query.
     */
    boundValue(_section: ReportSection, key: string, fallback: unknown): string {
        if (fallback == null) return '';
        const lang = this.effectiveParamLang();
        if (typeof fallback === 'object') return formatReportCellValue(fallback, lang);
        if (
            typeof fallback === 'boolean' ||
            (typeof fallback === 'string' &&
                (fallback.trim().toLowerCase() === 'true' || fallback.trim().toLowerCase() === 'false'))
        ) {
            return formatParamDisplayValue(key, fallback, { lang });
        }
        return toSpanishValue(String(fallback), lang);
    }

    pagePaintTrack(pageIndex: number): string {
        return `${pageIndex}:${String(this.previewData()?.['rowIndex'] ?? '')}`;
    }

    liveSheetText(
        section: ReportSection,
        kind: string,
        key?: string,
        fallback?: string
    ): string {
        this.previewData();
        this._activeLang();
        const fill = (text: string) => substituteReportPlaceholders(text, this.previewData(), this._previewLocale());
        if (kind === 'title') {
            const label = this._sectionDisplayLabel(section);
            return fill(section.staticContent || label || fallback || '');
        }
        if (kind === 'body') return fill(section.staticContent || fallback || '');
        if (kind === 'itemTitle') return fill(section.itemTitle || fallback || '');
        if (kind === 'itemTemplate') return fill(section.itemTemplate || fallback || '');
        if (kind === 'cellLabel' && key) {
            return this.entryLabel(section, { key, label: fallback || key });
        }
        if (kind === 'cellValue') {
            return this.boundValue(section, key || '__value', this._liveValueForKey(section, key, fallback));
        }
        return fallback || '';
    }

    /** `liveSheetText` with the role's letter case; inline editing keeps the stored text. */
    sheetDisplayText(section: ReportSection, kind: string, key?: string, fallback?: string): string {
        const live = this.liveSheetText(section, kind, key, fallback);
        if (hasPastedTable(live)) return live;
        return applyTextCase(live, this._sheetTextCase(section, kind, key));
    }

    sheetAutolinkHtml(section: ReportSection, kind: string, key?: string, fallback?: string): SafeHtml {
        const text = this.sheetDisplayText(section, kind, key, fallback) || '\u00a0';
        if (hasPastedTable(text)) {
            const markup = sanitizePastedHtml(text) || '\u00a0';
            return this._domSanitizer.bypassSecurityTrustHtml(markup);
        }
        return this.autolinkSafeHtml(text, this.sheetLinkColor(section, kind, key));
    }

    autolinkSafeHtml(text: string | null | undefined, linkColor?: string): SafeHtml {
        const markup = autolinkHtml(text || '\u00a0', linkColor);
        let safe = this._autolinkCache.get(markup);
        if (!safe) {
            if (this._autolinkCache.size > 400) this._autolinkCache.clear();
            safe = this._domSanitizer.bypassSecurityTrustHtml(markup);
            this._autolinkCache.set(markup, safe);
        }
        return safe;
    }

    /**
     * Cell keys look like `table.column#row`. The column's own case wins, then the
     * nested table's, then the block's role, the same order the PDF merges them.
     */
    private _sheetTextCase(section: ReportSection, kind: string, key?: string): ReportTextCase {
        const role = this.sheetTextRole(section, kind);
        if (role !== 'title' && key) {
            const styleKey = role === 'label' ? 'labelStyle' : 'valueStyle';
            let path = key.split('#')[0];
            while (path) {
                const own = section.keyOverrides?.[path]?.[styleKey]?.textCase;
                if (isReportTextCase(own)) return own;
                const dot = path.lastIndexOf('.');
                path = dot > 0 ? path.slice(0, dot) : '';
            }
        }
        return resolveTextRole(section, role, this.primaryColor()).textCase;
    }

    private _liveValueForKey(section: ReportSection, key?: string, fallback?: string): unknown {
        if (!key || key === '__value') {
            return this.resolveDataPath(section.dataPath) || fallback || '—';
        }
        const hash = key.lastIndexOf('#');
        if (hash > 0) {
            const storeKey = key.slice(0, hash);
            const rowIndex = Number(key.slice(hash + 1));
            if (Number.isFinite(rowIndex) && rowIndex >= 0) {
                const records = this.structuralRecords(section);
                if (records[rowIndex] && storeKey in records[rowIndex]) {
                    return records[rowIndex][storeKey];
                }
                for (const chunk of this.sheetChunks(section)) {
                    if (chunk.kind !== 'table') continue;
                    const column = chunk.table.columns.find(
                        (item) =>
                            item.key === storeKey ||
                            this.tableColumnKey(chunk.table.key, item.key) === storeKey
                    );
                    if (!column) continue;
                    const row = chunk.table.rows[rowIndex];
                    if (row) return row[column.key];
                }
            }
        }
        const entry = this.structuralEntries(section).find((item) => item.key === key);
        return entry?.value ?? fallback;
    }

    cellStoreKey(base: string, rowIndex: number): string {
        return `${base}#${rowIndex}`;
    }

    private _humanize(key: string): string {
        return humanizeParamKey(key, this.effectiveParamLang());
    }

    // ============================================
    // STRUCTURAL RENDERING
    // ============================================
    //
    // The rich section types are rendered exactly by the backend, which the builder
    // shows in an iframe. The canvas only needs enough of each block to select,
    // reorder and position it, so these helpers deliberately return an outline
    // rather than trying to reproduce the printed output.

    /** Raw value at a path, as opposed to `resolveDataPath`'s display string. */
    private _valueAt(path: string | undefined): any {
        if (!path) return null;
        const value = valueAtDataPath(this.previewData(), path);
        return value === undefined ? null : value;
    }

    /** Records behind a `dataTable` or `repeater`, normalizing a lone object. */
    structuralRecords(section: ReportSection): Record<string, any>[] {
        const value = this._valueAt(section.dataPath);

        if (Array.isArray(value)) {
            return value.filter((entry) => entry && typeof entry === 'object');
        }

        if (value && typeof value === 'object') {
            const table = value as Record<string, unknown>;
            if (Array.isArray(table['rows'])) {
                return (table['rows'] as unknown[]).filter(
                    (entry) => entry && typeof entry === 'object'
                ) as Record<string, any>[];
            }
            return [value as Record<string, any>];
        }

        return [];
    }

    /** Declared columns first, then any column still present in the records. */
    structuralColumns(section: ReportSection): { key: string; label: string }[] {
        const hidden = new Set(section.hiddenKeys ?? []);
        const declared = (section.columns ?? [])
            .filter((column) => column?.key)
            .map((column) => ({
                key: column.key,
                label: column.label || this._humanize(column.key),
            }));
        const labeled: { key: string; label: string }[] = [];
        const raw = this._valueAt(section.dataPath);
        if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
            const table = raw as Record<string, unknown>;
            if (Array.isArray(table['columns'])) {
                for (const column of table['columns'] as { key?: string; label?: string }[]) {
                    if (!column?.key) continue;
                    labeled.push({
                        key: String(column.key),
                        label: column.label || this._humanize(String(column.key)),
                    });
                }
            }
        }
        const keys: string[] = [];
        for (const record of this.structuralRecords(section)) {
            for (const key of Object.keys(record)) {
                if (!keys.includes(key)) keys.push(key);
            }
        }
        const discovered = keys.map((key) => ({ key, label: this._humanize(key) }));
        const seen = new Set<string>();
        const ordered: { key: string; label: string }[] = [];
        for (const column of [...declared, ...labeled, ...discovered]) {
            if (!column.key || seen.has(column.key) || hidden.has(column.key)) continue;
            if (isAutoOmittedParamKey(column.key) && !declared.some((item) => item.key === column.key)) continue;
            seen.add(column.key);
            ordered.push(column);
        }
        return ordered;
    }

    /** Two rows are enough to show shape without reproducing the document. */
    structuralSampleRows(section: ReportSection, pageIndex?: number): string[][] {
        const columns = this.structuralColumns(section);
        const records = this.structuralRecords(section);
        const shown = this._windowRows(this.fullContent() ? records : records.slice(0, 2), section.id, pageIndex);

        return shown
            .map((record) =>
                columns.map((column) => {
                    const value = record[column.key];

                    if (value == null) return '—';

                    return formatReportCellValue(value, this.effectiveParamLang());
                })
            );
    }

    onCellActivate(
        section: ReportSection,
        key: string,
        part: ReportCellPart,
        event: Event
    ): void {
        event.stopPropagation();
        if (!this.clickable() || this._sectionDragMoved || this._cellDragMoved || this._sectionLocked(section)) return;
        this.cellSelect.emit({ section, key, part });
    }

    onCellContextMenu(section: ReportSection, key: string, event: MouseEvent): void {
        if (!this.clickable() || !this.customContextMenu() || this._sectionLocked(section)) return;
        event.preventDefault();
        event.stopPropagation();
        this.sectionClick()?.(section);
        this.cellSelect.emit({ section, key, part: 'cell' });
        this.cellContextMenu.emit({ section, key, x: event.clientX, y: event.clientY });
    }

    onCellPointerDown(section: ReportSection, key: string, event: PointerEvent): void {
        if (!this.clickable() || !this.reorderable() || event.button !== 0 || this._sectionLocked(section)) return;
        if ((event.target as HTMLElement | null)?.closest('[data-inline-edit]')) return;
        if ((event.target as HTMLElement | null)?.closest('[data-cell-handle]')) return;
        if (!this.isCellSelected(section, key)) return;
        event.stopPropagation();
        this._clearSectionDrag();
        this._cellDragMoved = false;
        this._cellDrag = {
            section,
            key,
            pointerId: event.pointerId,
            startClientX: event.clientX,
            startClientY: event.clientY,
            extract: true,
        };
        window.addEventListener('pointermove', this._onWindowCellMove);
        window.addEventListener('pointerup', this._onWindowCellUp, true);
        window.addEventListener('pointercancel', this._onWindowCellUp, true);
    }

    isCellSelected(section: ReportSection, key: string, part?: ReportCellPart): boolean {
        if (!this.clickable() || this.selectedSectionId() !== section.id) return false;
        if (this.selectedCellKey() !== key) return false;
        if (!part) return true;
        return this.selectedCellPart() === part;
    }

    entryLabel(section: ReportSection, entry: { key: string; label: string }): string {
        const lang = this.effectiveParamLang();
        const override = section.keyOverrides?.[entry.key];
        if (override?.labels?.[lang]?.trim() || override?.label?.trim()) {
            return resolveLocalizedOverrideLabel(override, entry.key, lang);
        }
        return displayParamLabel(entry.key, entry.label, lang);
    }

    tableLabel(section: ReportSection, table: { key: string; label: string }): string {
        this._activeLang();
        const lang = this.effectiveParamLang();
        const override = section.keyOverrides?.[table.key];
        const custom = override?.labels?.[lang] ?? override?.label;
        if (typeof custom === 'string' && custom.trim()) return custom.trim();
        const name = tableDataName(table.key, lang) || this._sectionDisplayLabel(section).trim();
        if (!name) {
            const translated = this._transloco.translate('smartReport.sheetTable', undefined, lang);
            return translated && translated !== 'smartReport.sheetTable'
                ? translated
                : this._transloco.translate('smartReport.sheetTable');
        }
        const translated = this._transloco.translate('smartReport.sheetTableOf', { name }, lang);
        return translated && translated !== 'smartReport.sheetTableOf'
            ? translated
            : this._transloco.translate('smartReport.sheetTableOf', { name });
    }

    tableFill(section: ReportSection, key: string): string {
        return section.keyOverrides?.[key]?.backgroundColor || '#fffbeb';
    }

    tableEdge(section: ReportSection, key: string): string {
        return `color-mix(in srgb, ${this.tableFill(section, key)} 62%, #000000)`;
    }

    tableHeaderFill(section: ReportSection, key: string): string {
        return `color-mix(in srgb, ${this.tableFill(section, key)} 82%, #000000)`;
    }

    tableColumnKey(tableKey: string, column: string): string {
        return tableColumnPath(tableKey, column);
    }

    tableText(
        section: ReportSection,
        role: 'label' | 'value',
        tableKey: string,
        column?: string
    ): { fontFamily: string; fontSize: number; fontWeight: number; fontStyle: string; textDecoration: string; textAlign: string; color: string; linkColor: string } {
        const base = resolveTextRole(section, role, this.primaryColor(), tableKey);
        const fonts = this.template()?.customFonts ?? [];
        const snap = (family: string, weight: ReportFontWeight): number =>
            nearestFontWeight(availableFontWeights(family, fonts), fontWeightStep(weight));
        if (!column) return { ...base, fontWeight: snap(base.fontFamily, base.fontWeight) };
        const columnKey = tableColumnPath(tableKey, column);
        const nested =
            role === 'label'
                ? section.keyOverrides?.[columnKey]?.labelStyle
                : section.keyOverrides?.[columnKey]?.valueStyle;
        if (!nested) return { ...base, fontWeight: snap(base.fontFamily, base.fontWeight) };
        const size = Number(nested.fontSize);
        const align = nested.textAlign;
        const fontFamily = nested.fontFamily || base.fontFamily;
        return {
            fontFamily,
            fontSize: Number.isFinite(size) && size > 0 ? size : base.fontSize,
            fontWeight: snap(fontFamily, nested.fontWeight || base.fontWeight),
            fontStyle: nested.fontStyle || base.fontStyle,
            textDecoration: nested.textDecoration || base.textDecoration,
            textAlign:
                align === 'left' || align === 'center' || align === 'right' || align === 'justify'
                    ? align
                    : base.textAlign,
            color: nested.color || base.color,
            linkColor: nested.linkColor || base.linkColor,
        };
    }

    shapeKind(section: ReportSection): ReportShapeKind {
        const value = section.shape || section.staticContent;
        if (
            value === 'rectangle' ||
            value === 'square' ||
            value === 'circle' ||
            value === 'star' ||
            value === 'triangle' ||
            value === 'diamond' ||
            value === 'bullet' ||
            value === 'icon' ||
            value === 'line'
        ) {
            return value;
        }
        return 'rectangle';
    }

    /** A line shape paints only its stroke: `rowLineWidth` / `rowLineStyle`, colored like a shape fill. */
    lineStroke(section: ReportSection): string {
        const width = Math.max(1, Math.min(12, Math.round(Number(section.rowLineWidth) || 1)));
        const style = section.rowLineStyle === 'dashed' || section.rowLineStyle === 'dotted' ? section.rowLineStyle : 'solid';
        return `${width}px ${style} ${this.shapeFill(section)}`;
    }

    /** A divider section paints a horizontal rule with configurable thickness, style and color. */
    dividerBorderTop(section: ReportSection): string {
        const width = Math.max(1, Math.min(12, Math.round(Number(section.rowLineWidth) || 1)));
        const style = section.rowLineStyle === 'dashed' || section.rowLineStyle === 'dotted' ? section.rowLineStyle : 'solid';
        return `${width}px ${style} ${section.style?.color || '#E5E7EB'}`;
    }

    /** Vertical margin (px) on each side of a divider. Falls back to 4px when not configured. */
    dividerMargin(section: ReportSection): number {
        const v = Number(section.style?.padding);
        return Number.isFinite(v) && v >= 0 ? v : 4;
    }

    /**
     * Always re-sanitize stored `iconSvg` on read before coloring and trusting,
     * defending against legacy or tampered template records.
     */
    iconMarkup(section: ReportSection): SafeHtml | null {
        if (!section.iconSvg) return null;
        let sanitized = this._sanitizedIconCache.get(section.iconSvg);
        if (sanitized === undefined) {
            if (this._sanitizedIconCache.size > 200) this._sanitizedIconCache.clear();
            sanitized = sanitizeIconSvg(section.iconSvg);
            this._sanitizedIconCache.set(section.iconSvg, sanitized);
        }
        if (!sanitized) return null;
        const markup = colorIconSvg(sanitized, this.shapeFill(section), Boolean(section.iconKeepColors));
        let safe = this._iconMarkupCache.get(markup);
        if (!safe) {
            if (this._iconMarkupCache.size > 200) this._iconMarkupCache.clear();
            safe = this._domSanitizer.bypassSecurityTrustHtml(markup);
            this._iconMarkupCache.set(markup, safe);
        }
        return safe;
    }

    shapeKeepRatio(section: ReportSection): boolean {
        const kind = this.shapeKind(section);
        return kind !== 'rectangle' && kind !== 'line';
    }

    shapeRotateStyle(section: ReportSection): string {
        const rotation = this.sectionRotation(section);
        return rotation ? `rotate(${rotation}deg)` : 'none';
    }

    shapeFill(section: ReportSection): string {
        if (section.ruleField && section.valueRules?.length) {
            const root = this.previewData() as Record<string, unknown>;
            const sections = this.template()?.sections ?? [];
            const value = resolveShapeRuleValue(section, root, sections);
            const rule = matchValueRule(section.valueRules, value);
            if (rule?.color) return rule.color;
        }
        const color = section.style?.color;
        if (color === 'none' || color === 'transparent') return 'none';
        return color || section.style?.backgroundColor || this.primaryColor();
    }

    /** Resolved image URL for image blocks (static URL, data path, or conditional rule). */
    imageSource(section: ReportSection): string {
        const fromPath = section.dataPath ? String(this.resolveDataPath(section.dataPath) || '') : '';
        const fallback = fromPath || section.staticContent || '';
        const root = this.previewData() as Record<string, unknown>;
        const sections = this.template()?.sections ?? [];
        const src = resolveRuleImageSource(section, root, sections, fallback) || '';
        return src ? scalableImageSrc(src) : '';
    }

    sheetImageSrc(image: ReportSheetImage): string {
        const root = this.previewData() as Record<string, unknown>;
        const sections = this.template()?.sections ?? [];
        const src = resolveRuleImageSource(image, root, sections, image.src) || image.src || '';
        return src ? scalableImageSrc(src) : '';
    }

    /** Conditional-format rule that applies to a value cell, if any. */
    cellRule(section: ReportSection, kind: string, key?: string, fallback?: string): ReportValueRule | null {
        if (kind !== 'cellValue') return null;
        const rules = keyValueRules(section, (key || '__value').split('#')[0]);
        const raw = this._liveValueForKey(section, key, fallback);
        const forMatch =
            raw != null && typeof raw === 'object'
                ? formatReportCellValue(raw)
                : raw ?? fallback ?? '';
        if (rules.length) {
            const matched = matchValueRule(rules, forMatch);
            if (matched) return matched;
        }

        // Automatic semantic status badge for criminal checks, sanction lists, and finding statuses
        const valStr = String(forMatch).trim().toLowerCase();
        const leafKey = ((key || '').split('.').pop() || '').trim();

        if (valStr) {
            if (
                valStr === 'sin hallazgos' ||
                valStr === 'sin hallazgo' ||
                valStr === 'no registra antecedentes' ||
                valStr === 'no registra medidas' ||
                valStr === 'no registra' ||
                valStr === 'sin antecedentes' ||
                valStr === 'paz y salvo' ||
                valStr === 'al dia' ||
                valStr === 'al día'
            ) {
                return {
                    id: 'auto-clean',
                    operator: 'contains',
                    color: '#15803d',
                    backgroundColor: '#dcfce7',
                    bold: true,
                    badge: 'check',
                };
            }
            if (
                valStr === 'con hallazgos' ||
                valStr === 'con hallazgo' ||
                valStr === 'registra antecedentes' ||
                valStr === 'registra medidas' ||
                valStr === 'con antecedentes' ||
                valStr === 'con deuda' ||
                valStr === 'requerido'
            ) {
                return {
                    id: 'auto-alert',
                    operator: 'contains',
                    color: '#b91c1c',
                    backgroundColor: '#fee2e2',
                    bold: true,
                    badge: 'cross',
                };
            }
        }

        if (/^foundIn/i.test(leafKey)) {
            const isTrue = valStr === 'true' || valStr === 'si' || valStr === 'yes' || valStr === '1';
            const isFalse = valStr === 'false' || valStr === 'no' || valStr === '0';
            if (isTrue) {
                return {
                    id: 'auto-foundin-true',
                    operator: 'isTrue',
                    color: '#b91c1c',
                    backgroundColor: '#fee2e2',
                    bold: true,
                    badge: 'cross',
                    text: 'Con hallazgos',
                };
            }
            if (isFalse) {
                return {
                    id: 'auto-foundin-false',
                    operator: 'isFalse',
                    color: '#15803d',
                    backgroundColor: '#dcfce7',
                    bold: true,
                    badge: 'check',
                    text: 'Sin hallazgos',
                };
            }
        }

        return null;
    }

    ruleBadge(rule: ReportValueRule): SafeHtml | null {
        const markup = ruleIconMarkup(rule);
        if (!markup) return null;
        let safe = this._iconMarkupCache.get(markup);
        if (!safe) {
            if (this._iconMarkupCache.size > 200) this._iconMarkupCache.clear();
            safe = this._domSanitizer.bypassSecurityTrustHtml(markup);
            this._iconMarkupCache.set(markup, safe);
        }
        return safe;
    }

    shapeStroke(section: ReportSection): string {
        return Number(section.style?.borderWidth) > 0 ? section.style?.borderColor || '#111827' : 'none';
    }

    shapeStrokeWidth(section: ReportSection): number {
        const width = Number(section.style?.borderWidth);
        return width > 0 ? Math.max(1, Math.round(width)) : 0;
    }

    /**
     * Rectangle corner on one axis of the 0-100 shape viewBox. Rectangles stretch
     * that box to the frame, so each axis gets its own radius to keep the corner
     * circular. Past half the short side the shape becomes a pill.
     */
    shapeRectRadius(section: ReportSection, axis: 'x' | 'y' = 'x'): number {
        const kind = this.shapeKind(section);
        const raw = section.style?.borderRadius;
        const radius = Number(raw);
        if (raw == null || !Number.isFinite(radius) || radius < 0) return kind === 'square' ? 4 : 2;
        const frame = this.displayFrame(section);
        const frameWidth = Math.max(12, Number(frame?.width) || 96);
        const frameHeight = Math.max(12, Number(frame?.height) || frameWidth);
        const stretched = kind === 'rectangle';
        const boxWidth = stretched ? frameWidth : Math.min(frameWidth, frameHeight);
        const boxHeight = stretched ? frameHeight : boxWidth;
        const corner = Math.min(radius, boxWidth * 0.48, boxHeight * 0.48);
        return (corner * 100) / (axis === 'x' ? boxWidth : boxHeight);
    }

    cellBackground(section: ReportSection, key: string): string {
        return section.keyOverrides?.[key]?.backgroundColor || '';
    }

    cellHasBox(section: ReportSection, key: string): boolean {
        return Number(section.keyOverrides?.[key]?.borderWidth ?? 0) > 0;
    }

    cellBorder(section: ReportSection, key: string): string {
        if (!this.cellHasBox(section, key)) return 'none';
        const override = section.keyOverrides?.[key];
        const width = Math.max(1, Math.round(Number(override?.borderWidth ?? 1)));
        return `${width}px solid ${override?.borderColor || '#d6d3d1'}`;
    }

    cellRadius(section: ReportSection, key: string): number {
        const explicit = Number(section.keyOverrides?.[key]?.borderRadius);
        if (Number.isFinite(explicit) && explicit >= 0) return explicit;
        return this.cellHasBox(section, key) ? 8 : 0;
    }

    private _cellSize(section: ReportSection, key: string): ReportCellSize {
        const live = this.liveCellSizes()[`${section.id}|${key}`];
        if (live) return live;
        const override = section.keyOverrides?.[key];
        return { colSpan: override?.colSpan, minHeight: override?.minHeight, width: override?.width };
    }

    sectionGridCols(section: ReportSection): number {
        return Math.max(1, section.columnsPerRow || 2);
    }

    kvCellSpan(section: ReportSection, key: string, maxCols = 2, value?: string): number {
        const columns = Math.max(1, maxCols);
        const live = this.liveCellSizes()[`${section.id}|${key}`];
        const explicit = live?.colSpan ?? section.keyOverrides?.[key]?.colSpan;
        if (explicit !== undefined && explicit !== null && Number.isFinite(Number(explicit))) {
            return Math.min(columns, Math.max(1, Math.round(Number(explicit))));
        }

        if (columns > 1) {
            const leaf = (key.split('.').pop() || key).replace(/[_-\s]/g, '').toLowerCase();
            const autoSpanKeys = [
                'legend',
                'leyenda',
                'details',
                'detalle',
                'message',
                'mensaje',
                'observations',
                'observaciones',
                'notes',
                'notas',
                'description',
                'descripcion',
                'summary',
                'resumen',
            ];
            const resolvedVal = value !== undefined ? value : (this._valueAt(key) ?? '');
            const valStr = typeof resolvedVal === 'string' ? resolvedVal : (resolvedVal != null ? String(resolvedVal) : '');
            if (autoSpanKeys.includes(leaf) || valStr.length > 65) {
                return columns;
            }
        }
        return 1;
    }

    /** `grid-column` for a field cell that covers more than one column. */
    cellGridColumn(section: ReportSection, key: string, value?: string): string | null {
        const columns = this.sectionGridCols(section);
        const span = this.kvCellSpan(section, key, columns, value);
        return span > 1 ? `span ${span} / span ${span}` : null;
    }

    cellMinHeight(section: ReportSection, key: string): number | null {
        const value = Number(this._cellSize(section, key).minHeight);
        return value > 0 ? value / this._scaleFactors.y : null;
    }

    columnWidth(section: ReportSection, key: string): number | null {
        const value = Number(this._cellSize(section, key).width);
        return value > 0 ? value / this._scaleFactors.x : null;
    }

    /**
     * Column widths are shares of the table. Author-dragged widths win; otherwise
     * proportional widths are derived from headers and sample cell text (#1201).
     */
    columnShareWidth(
        section: ReportSection,
        columns: AutoTableColumn[] | { key: string; label?: string }[],
        tableKey: string,
        columnKey: string,
        rows: readonly (Record<string, unknown> | readonly unknown[])[] = []
    ): string | null {
        if (!columns?.length) return null;
        const index = columns.findIndex((column) => column.key === columnKey);
        if (index < 0) return null;
        const stored = columns.map((column) =>
            this.columnWidth(section, this.tableColumnKey(tableKey, column.key))
        );
        if (stored.some((width) => width != null && width > 0)) {
            const weights = stored.map((width) => (width != null && width > 0 ? width : 96));
            const total = weights.reduce((sum, width) => sum + width, 0);
            if (!(total > 0)) return null;
            return `${(weights[index] / total) * 100}%`;
        }
        const normalizedCols: AutoTableColumn[] = columns.map((col) => ({
            key: col.key,
            label: col.label ?? col.key,
        }));
        return computeAutoColumnWidths(normalizedCols, rows)[index] ?? null;
    }

    tableDensityFontSize(
        section: ReportSection,
        role: 'label' | 'value',
        columnCount: number,
        tableKey: string,
        columnKey: string,
        fallbackSize: number
    ): number {
        const colPath = this.tableColumnKey(tableKey, columnKey);
        const colOverride =
            role === 'label'
                ? section.keyOverrides?.[colPath]?.labelStyle?.fontSize
                : section.keyOverrides?.[colPath]?.valueStyle?.fontSize;
        const tableOverride = tableKey
            ? role === 'label'
                ? section.keyOverrides?.[tableKey]?.labelStyle?.fontSize
                : section.keyOverrides?.[tableKey]?.valueStyle?.fontSize
            : undefined;
        if ((Number.isFinite(Number(colOverride)) && Number(colOverride) > 0) || (Number.isFinite(Number(tableOverride)) && Number(tableOverride) > 0)) {
            return fallbackSize;
        }
        return computeTableDensity(columnCount, fallbackSize).fontSize;
    }

    tableDensityPadX(columnCount: number): number {
        return computeTableDensity(columnCount).padX;
    }

    tableDensityPadY(columnCount: number): number {
        return computeTableDensity(columnCount).padY;
    }

    /**
     * Drag a cell edge. `x` snaps a field cell to whole grid columns, `y` sets
     * its height, `w` sets a table column width.
     */
    startCellResize(section: ReportSection, key: string, axis: 'x' | 'y' | 'w', event: PointerEvent): void {
        if (!this.clickable() || event.button !== 0 || this._sectionLocked(section)) return;
        event.preventDefault();
        event.stopPropagation();
        const origin = event.currentTarget as HTMLElement | null;
        const cell = (
            axis === 'w'
                ? origin?.closest('th') ?? origin?.closest('[data-report-cell]')
                : origin?.closest('[data-report-cell]')
        ) as HTMLElement | null;
        if (!cell) return;
        this._clearSectionDrag();
        const rect = cell.getBoundingClientRect();
        const columns = Math.max(1, section.columnsPerRow || 2);
        let columnWidth = rect.width;
        let gap = 0;
        const grid = cell.parentElement;
        if (axis === 'x' && grid) {
            const gridRect = grid.getBoundingClientRect();
            const ratio = grid.offsetWidth ? gridRect.width / grid.offsetWidth : 1;
            gap = (parseFloat(getComputedStyle(grid).columnGap) || 0) * ratio;
            columnWidth = (gridRect.width - gap * (columns - 1)) / columns;
        }
        this._cellResize = {
            sectionId: section.id,
            key,
            axis: axis === 'y' ? 'y' : 'x',
            pointerId: event.pointerId,
            startClientX: event.clientX,
            startClientY: event.clientY,
            startWidth: rect.width,
            startHeight: rect.height,
            columnWidth: axis === 'x' ? columnWidth : 0,
            gap,
            columns,
        };
        this._setSheetDragging(true);
        document.body.style.userSelect = 'none';
        document.body.style.cursor = axis === 'y' ? 'ns-resize' : 'ew-resize';
        window.addEventListener('pointermove', this._onWindowCellResizeMove);
        window.addEventListener('pointerup', this._onWindowCellResizeUp, true);
        window.addEventListener('pointercancel', this._onWindowCellResizeUp, true);
    }

    /** Double-click on a cell handle drops the size back to automatic. */
    resetCellSize(section: ReportSection, key: string, axis: 'x' | 'y' | 'w', event: MouseEvent): void {
        event.preventDefault();
        event.stopPropagation();
        const size: ReportCellSize = axis === 'x' ? { colSpan: 1 } : axis === 'y' ? { minHeight: 0 } : { width: 0 };
        this.cellSizeChange.emit({ sectionId: section.id, key, ...size });
        this._scheduleContentFit();
    }

    private _cellResizeSize(clientX: number, clientY: number): ReportCellSize {
        const resize = this._cellResize!;
        const scales = this._pointerScaleFactors;
        if (resize.axis === 'y') {
            const height = Math.max(16, resize.startHeight + clientY - resize.startClientY);
            return { minHeight: Math.round(height * scales.y) };
        }
        const width = Math.max(24, resize.startWidth + clientX - resize.startClientX);
        if (!resize.columnWidth) return { width: Math.round(width * scales.x) };
        const span = Math.round((width + resize.gap) / (resize.columnWidth + resize.gap));
        return { colSpan: Math.min(resize.columns, Math.max(1, span)) };
    }

    private _onWindowCellResizeMove = (event: PointerEvent): void => {
        const resize = this._cellResize;
        if (!resize || event.pointerId !== resize.pointerId) return;
        event.preventDefault();
        const id = `${resize.sectionId}|${resize.key}`;
        const section = (this.template().sections ?? []).find((item) => item.id === resize.sectionId);
        const base = section ? this._cellSize(section, resize.key) : {};
        const size = { ...base, ...this._cellResizeSize(event.clientX, event.clientY) };
        this.liveCellSizes.update((current) => ({ ...current, [id]: size }));
    };

    private _onWindowCellResizeUp = (event: PointerEvent): void => {
        const resize = this._cellResize;
        if (!resize || event.pointerId !== resize.pointerId) return;
        const size = this._cellResizeSize(event.clientX, event.clientY);
        this._cellResize = null;
        window.removeEventListener('pointermove', this._onWindowCellResizeMove);
        window.removeEventListener('pointerup', this._onWindowCellResizeUp, true);
        window.removeEventListener('pointercancel', this._onWindowCellResizeUp, true);
        document.body.style.userSelect = '';
        document.body.style.cursor = '';
        const moved =
            Math.abs(event.clientX - resize.startClientX) > 2 || Math.abs(event.clientY - resize.startClientY) > 2;
        if (moved) this.cellSizeChange.emit({ sectionId: resize.sectionId, key: resize.key, ...size });
        this.liveCellSizes.set({});
        this._setSheetDragging(false);
        this._scheduleContentFit();
    };

    cellShowsRowLine(section: ReportSection, key: string, isLast: boolean): boolean {
        const override = section.keyOverrides?.[key];
        if (override?.showRowLine === false) return false;
        if (override?.showRowLine === true) return true;
        return this.sectionShowsRowLines(section) && !this.cellHasBox(section, key) && !isLast;
    }

    /** Header and row rules of a nested table follow that table's line setting. */
    tableShowsRowLines(section: ReportSection, key: string): boolean {
        const override = section.keyOverrides?.[key];
        if (override?.showRowLine === false) return false;
        if (override?.showRowLine === true) return true;
        return this.sectionShowsRowLines(section);
    }

    rowLineStyle(section: ReportSection, key?: string): ReportRowLineStyle {
        const override = key ? section.keyOverrides?.[key]?.rowLineStyle : undefined;
        if (override === 'dotted' || override === 'dashed' || override === 'solid') return override;
        return section.rowLineStyle === 'dotted' || section.rowLineStyle === 'dashed' ? section.rowLineStyle : 'solid';
    }

    rowLineColor(section: ReportSection, key?: string): string {
        return (key ? section.keyOverrides?.[key]?.rowLineColor : undefined) || section.rowLineColor || '#d6d3d1';
    }

    rowLineWidth(section: ReportSection, key?: string): number {
        return clampRowLineWidth((key ? section.keyOverrides?.[key]?.rowLineWidth : undefined) ?? section.rowLineWidth);
    }

    rowLineMark(section: ReportSection, key?: string): number {
        const style = this.rowLineStyle(section, key);
        return clampRowLineMark(
            (key ? section.keyOverrides?.[key]?.rowLineMark : undefined) ?? section.rowLineMark,
            style,
            defaultRowLineMark(style)
        );
    }

    rowLineFill(section: ReportSection, key?: string): string {
        return rowLinePaint(
            this.rowLineStyle(section, key),
            this.rowLineColor(section, key),
            this.rowLineWidth(section, key),
            this.rowLineMark(section, key)
        ).image;
    }

    rowLineBg(section: ReportSection, key?: string, isLast = false): Record<string, string> | null {
        const show = key ? this.cellShowsRowLine(section, key, isLast) : this.sectionShowsRowLines(section);
        if (!show) return null;
        const paint = rowLinePaint(
            this.rowLineStyle(section, key),
            this.rowLineColor(section, key),
            this.rowLineWidth(section, key),
            this.rowLineMark(section, key)
        );
        return {
            'background-image': paint.image,
            'background-repeat': 'no-repeat',
            'background-position': 'left bottom',
            'background-size': paint.size,
        };
    }

    rowLineCss(section: ReportSection, key?: string): string {
        const style = this.rowLineStyle(section, key);
        const color = this.rowLineColor(section, key);
        return `${this.rowLineWidth(section, key)}px ${style} ${color}`;
    }

    /** Entries behind a `keyValueGrid`, table, or card, honoring hidden keys. */
    structuralEntries(section: ReportSection): { key: string; label: string; value: string }[] {
        return this.sheetChunks(section).flatMap((chunk) => (chunk.kind === 'fields' ? chunk.entries : []));
    }

    sheetChunks(section: ReportSection): LayoutSheetChunk[] {
        const dataRef = this.previewData();
        const lang = this.effectiveParamLang();
        const cachedWeak = this._sheetChunksWeakCache.get(section);
        if (cachedWeak && cachedWeak.dataRef === dataRef && cachedWeak.lang === lang) {
            return cachedWeak.chunks;
        }

        const id = section.id || '__sec__';
        const customCells = (section as any).customCells ?? [];
        const sig = `${lang}:${id}:${section.dataPath}:${section.type}:${JSON.stringify(section.keyOverrides ?? {})}:${JSON.stringify(section.hiddenKeys ?? [])}:${JSON.stringify(section.keyOrder ?? [])}:${JSON.stringify(customCells)}:${JSON.stringify(section.columns ?? [])}:${JSON.stringify(section.style ?? {})}:${section.frame?.height ?? 0}:${section.frame?.fixedBox ?? false}`;

        const cachedSig = this._sheetChunksSigCache.get(id);
        if (cachedSig && cachedSig.sig === sig && cachedSig.dataRef === dataRef && cachedSig.lang === lang) {
            this._sheetChunksWeakCache.set(section, cachedSig);
            return cachedSig.chunks;
        }

        const chunks = chunkLayoutSheetItems(
            collectLayoutSheetItems(this._valueAt(section.dataPath), {
                hiddenKeys: section.hiddenKeys,
                keyOrder: section.keyOrder,
                keyOverrides: section.keyOverrides,
                lang,
            })
        );

        const entry = { sig, dataRef, lang, chunks };
        this._sheetChunksWeakCache.set(section, entry);
        this._sheetChunksSigCache.set(id, entry);
        return chunks;
    }

    sectionHasStructuredData(section: ReportSection): boolean {
        return this.sheetChunks(section).length > 0;
    }

    chartKind(section: ReportSection): ReportChartKind {
        return isReportChartKind(section.chartKind) ? section.chartKind : 'none';
    }

    showsChart(section: ReportSection): boolean {
        const kind = this.chartKind(section);
        return kind === 'pie' || kind === 'bar';
    }

    chartIsEmpty(section: ReportSection): boolean {
        return this.chartSlices(section).every((slice) => slice.value <= 0);
    }

    chartSlices(section: ReportSection): ReportChartSlice[] {
        const labels = Object.fromEntries(
            this.structuralEntries(section).map((entry) => [entry.key, entry.label])
        );
        return buildChartSlices({
            data: this._valueAt(section.dataPath),
            keys: section.chartKeys,
            labels,
            colors: section.chartColors,
            palette: section.chartPalette === 'mono' ? 'mono' : 'color',
            breakdown: section.chartBreakdown === 'category' ? 'category' : 'outcome',
            primaryColor: this.primaryColor(),
        });
    }

    chartBox(section: ReportSection): { width: number; height: number } {
        const width = Math.max(180, Number(section.frame?.width) || 320);
        const height = Math.max(140, (Number(section.frame?.height) || 200) - (section.label ? 28 : 0));
        return { width, height: Math.min(240, height) };
    }

    chartPieArcs(section: ReportSection): ReportChartPieArc[] {
        const box = this.chartBox(section);
        const radius = Math.max(28, Math.min(box.width * 0.28, box.height * 0.38));
        return pieArcs(this.chartSlices(section), radius + 10, box.height / 2, radius);
    }

    chartPieRadius(section: ReportSection): number {
        const box = this.chartBox(section);
        return Math.max(28, Math.min(box.width * 0.28, box.height * 0.38));
    }

    chartBars(section: ReportSection): ReportChartBar[] {
        const box = this.chartBox(section);
        return barRects(this.chartSlices(section), box.width, box.height);
    }

    chartLegendStep(section: ReportSection): number {
        const n = Math.max(1, this.chartSlices(section).length);
        return Math.max(16, Math.min(22, (this.chartBox(section).height - 16) / n));
    }

    sectionShowsRowLines(section: ReportSection): boolean {
        return section.showRowLines !== false;
    }

    roleFontFamily(section: ReportSection, role: ReportTextRole, key?: string): string {
        return resolveTextRole(section, role, this.primaryColor(), key).fontFamily;
    }

    roleFontSize(section: ReportSection, role: ReportTextRole, key?: string): number {
        const size = resolveTextRole(section, role, this.primaryColor(), key).fontSize;
        if (role !== 'title') return size;
        const scale = this.liveFontScales()[section.id];
        if (!scale || scale === 1) return size;
        return Math.min(72, Math.max(8, size * scale));
    }

    roleFontWeight(section: ReportSection, role: ReportTextRole, key?: string): number {
        const resolved = resolveTextRole(section, role, this.primaryColor(), key);
        return nearestFontWeight(
            availableFontWeights(resolved.fontFamily, this.template()?.customFonts ?? []),
            fontWeightStep(resolved.fontWeight)
        );
    }

    roleFontStyle(section: ReportSection, role: ReportTextRole, key?: string): 'normal' | 'italic' {
        return resolveTextRole(section, role, this.primaryColor(), key).fontStyle;
    }

    roleTextDecoration(section: ReportSection, role: ReportTextRole, key?: string): 'none' | 'underline' {
        return resolveTextRole(section, role, this.primaryColor(), key).textDecoration;
    }

    roleTextAlign(section: ReportSection, role: ReportTextRole, key?: string): string {
        return resolveTextRole(section, role, this.primaryColor(), key).textAlign;
    }

    roleColor(section: ReportSection, role: ReportTextRole, key?: string): string {
        return resolveTextRole(section, role, this.primaryColor(), key).color;
    }

    roleLinkColor(section: ReportSection, role: ReportTextRole, key?: string): string {
        return resolveTextRole(section, role, this.primaryColor(), key).linkColor;
    }

    sheetTextRole(section: ReportSection, kind: string): ReportTextRole {
        if (kind === 'cellLabel' || kind === 'label' || (kind === 'title' && section.type === 'field')) return 'label';
        if (kind === 'title' || kind === 'itemTitle' || (kind === 'body' && section.type === 'text')) return 'title';
        return 'value';
    }

    sheetLinkColor(section: ReportSection, kind: string, key?: string): string {
        return this.roleLinkColor(section, this.sheetTextRole(section, kind), key);
    }

    sectionFrameBorder(section: ReportSection): string {
        const width = Number(section.style?.borderWidth ?? 0);
        if (!width || width <= 0) return 'none';
        const color = section.style?.borderColor || '#d6d3d1';
        return `${Math.max(1, Math.round(width))}px solid ${color}`;
    }

    sectionFrameRadius(section: ReportSection): number {
        const explicit = Number(section.style?.borderRadius);
        if (Number.isFinite(explicit) && explicit >= 0) return explicit;
        return 0;
    }

    sectionFramePadding(section: ReportSection): string {
        if (Number(section.style?.borderWidth ?? 0) > 0) return '10px';
        const bg = section.style?.backgroundColor;
        if (bg && bg !== '#ffffff' && bg !== '#fff') return '10px';
        return '';
    }

    sectionFrameBackground(section: ReportSection): string | null {
        return section.style?.backgroundColor || null;
    }

    /**
     * Tailwind classes for a variant, mirroring the backend palette.
     *
     * `variantRules` are evaluated server-side; the canvas shows the static variant
     * so the block is recognizable without duplicating rule evaluation.
     */
    variantClasses(section: ReportSection): string {
        const palette: Record<string, string> = {
            neutral: 'bg-gray-50 text-gray-700 border-gray-200',
            success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
            warning: 'bg-indigo-50 text-indigo-700 border-indigo-200',
            danger: 'bg-rose-50 text-rose-700 border-rose-200',
            info: 'bg-blue-50 text-blue-700 border-blue-200',
            primary: 'bg-indigo-50 text-indigo-700 border-indigo-200',
        };

        return palette[section.style?.variant || 'neutral'] ?? palette.neutral;
    }

    /**
     * Snapshot the on-screen sheets as a standalone HTML document for Puppeteer,
     * so the PDF matches the editor instead of a second EJS layout.
     */
    exportPrintHtml(): string | null {
        const papers = this._reportPages?.toArray().map((ref) => ref.nativeElement) ?? [];
        if (!papers.length) return null;
        // Without the blocks on the sheet there is nothing true to send: the server then draws the whole page.
        const blocks = this.readyBlocksState();
        if (this._readyBlocksStale || blocks === 'loading' || blocks === 'failed') return null;

        const { width: pageWidthMm, height: pageHeightMm } = this.paperSizeMm();
        const sheets = papers.map((paper) => this._printSheetMarkup(paper, pageWidthMm, pageHeightMm));

        if (!sheets.length || sheets.some((sheet) => !sheet)) return null;

        const pageCount = sheets.length;
        const defaultFonts =
            '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&amp;display=swap" />';
        const layoutMark = this._usesCurrentLayout() ? ' data-layout-version="2"' : '';
        return `<!DOCTYPE html><html data-print-pages="${pageCount}"${layoutMark}><head><meta charset="utf-8"/>${defaultFonts}${fontHeadMarkup(this.template()?.customFonts)}<style>
@page{size:${pageWidthMm}mm ${pageHeightMm}mm;margin:0}
html,body{margin:0;padding:0;width:${pageWidthMm}mm;height:${pageCount * pageHeightMm}mm;overflow:hidden;background:#fff}
.print-sheet{width:${pageWidthMm}mm;height:${pageHeightMm}mm;max-height:${pageHeightMm}mm;overflow:hidden;position:relative;box-sizing:border-box;border-radius:0;break-after:avoid;page-break-after:avoid}
.print-sheet table{table-layout:fixed;width:100%;max-width:100%}
.print-sheet th,.print-sheet td{overflow-wrap:break-word;word-break:normal;min-width:0}
.print-sheet [data-report-page-inner]{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;box-sizing:border-box}
.print-sheet [data-report-footer]{position:absolute;left:0;right:0;bottom:0;width:100%;top:auto}
.print-sheet [data-report-top-chrome]{position:absolute;left:0;right:0;top:0;width:100%;bottom:auto}
.print-sheet + .print-sheet{break-before:page;page-break-before:always}
*{-webkit-print-color-adjust:exact;print-color-adjust:exact}
.print-sheet h1,.print-sheet h2,.print-sheet h3,.print-sheet h4,.print-sheet h5,.print-sheet h6,.print-sheet p{margin:0}
.print-sheet a.report-autolink,.print-sheet a.report-jump{text-decoration:none!important;text-decoration-line:none!important;-webkit-text-decoration-line:none!important;text-decoration-color:transparent!important;outline:none!important;background:transparent!important;box-shadow:none!important;-webkit-tap-highlight-color:transparent}
.print-sheet a.report-autolink{color:var(--report-link-color,#2563eb)!important}
.print-sheet a.report-autolink.is-underlined{text-decoration:underline!important;text-decoration-line:underline!important;-webkit-text-decoration-line:underline!important;text-decoration-color:currentColor!important}
.print-sheet a.report-jump{position:absolute;inset:0;z-index:4;background:transparent;pointer-events:auto!important}
@media print{a,a:link,a:visited,a[href],a.report-autolink,a.report-jump{text-decoration:none!important;text-decoration-line:none!important;-webkit-text-decoration-line:none!important;text-decoration-color:transparent!important}a.report-autolink.is-underlined{text-decoration:underline!important;text-decoration-line:underline!important;-webkit-text-decoration-line:underline!important;text-decoration-color:currentColor!important}}
</style></head><body>${sheets.join('')}</body></html>`;
    }

    private _printSheetMarkup(paper: HTMLElement, pageWidthMm: number, pageHeightMm: number): string {
        const clone = paper.cloneNode(true) as HTMLElement;
        this._inlineComputedStyles(paper, clone);
        clone.querySelectorAll('[data-print-hide],[data-overlay-handle]').forEach((node) => node.remove());
        this._stripPrintNoise(clone);
        if (!markReadyBlocksForPrint(clone)) return '';
        clone.querySelectorAll('[class*="ring-"]').forEach((node) => {
            (node as HTMLElement).style.boxShadow = 'none';
        });
        clone.style.boxShadow = 'none';
        clone.style.border = 'none';
        clone.style.borderRadius = '0';
        clone.style.margin = '0';
        clone.style.maxWidth = 'none';
        clone.style.boxSizing = 'border-box';
        clone.style.overflow = 'hidden';
        clone.style.position = 'relative';
        clone.style.left = 'auto';
        clone.style.top = 'auto';
        clone.style.width = `${pageWidthMm}mm`;
        clone.style.height = `${pageHeightMm}mm`;
        clone.style.minWidth = `${pageWidthMm}mm`;
        clone.style.minHeight = `${pageHeightMm}mm`;
        clone.style.maxWidth = `${pageWidthMm}mm`;
        clone.style.maxHeight = `${pageHeightMm}mm`;
        clone.style.zoom = '1';
        clone.style.transform = 'none';
        this._pinPrintedLayout(paper, clone, Number(paper.getAttribute('data-report-page-index') || 0));
        return `<div class="print-sheet" data-paper-height="${Math.round(this.pageHeightPx())}">${clone.outerHTML}</div>`;
    }

    private _pinPrintedLayout(source: HTMLElement, clone: HTMLElement, pageIndex = 0): void {
        const sourceInner =
            (source.querySelector('[data-report-page-inner]') as HTMLElement | null) ?? source;
        const cloneInner =
            (clone.querySelector('[data-report-page-inner]') as HTMLElement | null) ?? clone;
        cloneInner.style.position = 'absolute';
        cloneInner.style.left = '0';
        cloneInner.style.top = '0';
        cloneInner.style.right = '0';
        cloneInner.style.bottom = '0';
        cloneInner.style.width = '100%';
        cloneInner.style.height = '100%';
        cloneInner.style.minHeight = '0';
        cloneInner.style.maxHeight = 'none';
        cloneInner.style.overflow = 'hidden';
        cloneInner.style.margin = '0';

        clone.querySelectorAll('[data-sheet-image]').forEach((node) => {
            const el = node as HTMLElement;
            const imagePage = Number(el.getAttribute('data-sheet-image-page') || 0);
            if (imagePage !== pageIndex) {
                el.remove();
                return;
            }
            el.style.position = 'absolute';
            el.style.left = '0';
            el.style.top = '0';
            el.style.right = '0';
            el.style.bottom = '0';
            el.style.width = '100%';
            el.style.height = '100%';
            el.style.pointerEvents = 'none';
        });

        clone.querySelectorAll('[data-overlay-box]').forEach((node) => {
            const parent = (node as HTMLElement).parentElement;
            if (
                parent &&
                parent !== clone &&
                !parent.hasAttribute('data-report-page') &&
                !parent.hasAttribute('data-report-page-inner')
            ) {
                parent.style.position = 'absolute';
                parent.style.left = '0';
                parent.style.top = '0';
                parent.style.right = '0';
                parent.style.bottom = '0';
                parent.style.width = '100%';
                parent.style.height = '100%';
                parent.style.pointerEvents = 'none';
            }
        });

        if (this.hasFreeLayout()) {
            source.querySelectorAll('[data-report-section]').forEach((node) => {
                const src = node as HTMLElement;
                const id = src.getAttribute('data-section-id');
                const dst = id
                    ? (clone.querySelector(`[data-section-id="${CSS.escape(id)}"]`) as HTMLElement | null)
                    : null;
                if (dst) this._pinPrintedBox(src, dst, sourceInner);
            });
        }
        source.querySelectorAll('[data-overlay-box]').forEach((node) => {
            const src = node as HTMLElement;
            const id = src.getAttribute('data-overlay-id');
            if (!id) return;
            const dst = clone.querySelector(`[data-overlay-id="${CSS.escape(id)}"]`) as HTMLElement | null;
            if (dst) this._pinPrintedBox(src, dst, source);
        });
        this._pinPrintedLayoutFromModel(clone, pageIndex);
        this._relaxPrintedHugText(source, clone);
        this._stickPrintedChrome(clone);
    }

    /**
     * Title and free text keep the box already pinned from the sheet. Do not
     * stretch them to one long line: that drops Enter and shoves neighbours
     * (the generation date) when the PDF is emailed.
     */
    private _relaxPrintedHugText(source: HTMLElement, clone: HTMLElement): void {
        source.querySelectorAll('[data-report-section]').forEach((node) => {
            const src = node as HTMLElement;
            const type = src.getAttribute('data-section-type');
            if (type !== 'header' && type !== 'text') return;
            const id = src.getAttribute('data-section-id');
            const dst = id
                ? (clone.querySelector(`[data-section-id="${CSS.escape(id)}"]`) as HTMLElement | null)
                : null;
            if (!dst) return;
            const section = (this.template()?.sections ?? []).find((item) => item.id === id);
            const isHug = section ? this.hugsText(section) : src.style.width === 'max-content';
            const pinned = dst.style.left.includes('%') && dst.style.width.includes('%');
            dst.style.margin = '0';
            dst.style.maxHeight = 'none';
            dst.style.overflow = 'visible';
            dst.style.whiteSpace = 'pre-wrap';
            dst.style.overflowWrap = 'break-word';
            dst.style.wordBreak = 'normal';
            if (isHug && !pinned) {
                dst.style.width = 'max-content';
                dst.style.height = 'auto';
                if (src.style.maxWidth) {
                    dst.style.maxWidth = src.style.maxWidth;
                } else if (section) {
                    dst.style.maxWidth = `${this.textHugMaxCss(section)}px`;
                }
            }
            dst.querySelectorAll('h1, h2, h3, h4, h5, h6, p, span, div, a').forEach((child) => {
                const el = child as HTMLElement;
                el.style.marginTop = '0';
                el.style.marginBottom = '0';
                el.style.whiteSpace = 'pre-wrap';
                el.style.maxWidth = '100%';
                el.style.overflowWrap = 'break-word';
                el.style.wordBreak = 'normal';
                if (isHug && !pinned && el.tagName === 'DIV') {
                    el.style.width = 'fit-content';
                }
            });
            this._preservePrintedLineBreaks(dst);
        });
    }

    private _preservePrintedLineBreaks(root: HTMLElement): void {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const nodes: Text[] = [];
        while (walker.nextNode()) nodes.push(walker.currentNode as Text);
        for (const text of nodes) {
            const value = text.nodeValue || '';
            if (!/[\r\n\u2028\u2029]/.test(value)) continue;
            const parts = value.split(/\r\n|\n|\r|\u2028|\u2029/);
            const frag = document.createDocumentFragment();
            parts.forEach((part, index) => {
                frag.appendChild(document.createTextNode(part));
                if (index < parts.length - 1) frag.appendChild(document.createElement('br'));
            });
            text.parentNode?.replaceChild(frag, text);
        }
    }

    /** When the live sheet has no layout box (hidden tab), pin from saved frames. */
    private _pinPrintedLayoutFromModel(clone: HTMLElement, pageIndex: number): void {
        const pageW = this.pageWidthPx() || 1;
        const pageH = this.pageHeightPx() || 1;

        if (this.hasFreeLayout()) {
            for (const section of this.template()?.sections ?? []) {
                const frame = this.displayFrame(section);
                if (!frame || (frame.page ?? 0) !== pageIndex || !section.id) continue;
                const dst = clone.querySelector(
                    `[data-section-id="${CSS.escape(section.id)}"]`
                ) as HTMLElement | null;
                if (!dst || (dst.style.left && dst.style.width)) continue;
                dst.style.position = 'absolute';
                dst.style.margin = '0';
                dst.style.right = 'auto';
                dst.style.bottom = 'auto';
                dst.style.left = `${((Number(frame.x) || 0) / pageW) * 100}%`;
                dst.style.top = `${((Number(frame.y) || 0) / pageH) * 100}%`;
                if (Number(frame.width) > 0) {
                    dst.style.width = `${(Number(frame.width) / pageW) * 100}%`;
                }
                if (Number(frame.height) > 0) {
                    dst.style.height = `${(Number(frame.height) / pageH) * 100}%`;
                }
            }
        }

        // Fallback pinning for sheetImages when offsetWidth === 0 in offscreen capture
        const sheetImages = this.sheetImages()?.length ? this.sheetImages() : (this.template()?.sheetImages ?? []);
        for (const image of sheetImages) {
            if ((image.page ?? 0) !== pageIndex || !image.id) continue;
            const overlayId = this.sheetOverlayId(image.id);
            const dst = clone.querySelector(`[data-overlay-id="${CSS.escape(overlayId)}"]`) as HTMLElement | null;
            if (!dst) continue;
            const alreadyPinned = Boolean(
                dst.style.left && dst.style.left.includes('%') && dst.style.width && dst.style.width.includes('%')
            );
            if (alreadyPinned) continue;

            dst.style.position = 'absolute';
            dst.style.margin = '0';
            dst.style.right = 'auto';
            dst.style.bottom = 'auto';
            dst.style.left = `${((Number(image.x) || 0) / pageW) * 100}%`;
            dst.style.top = `${((Number(image.y) || 0) / pageH) * 100}%`;
            if (Number(image.width) > 0) {
                dst.style.width = `${(Number(image.width) / pageW) * 100}%`;
            }
            if (Number(image.height) > 0) {
                dst.style.height = `${(Number(image.height) / pageH) * 100}%`;
            }
            const rot = image.rotation || 0;
            if (rot) {
                dst.style.transform = `rotate(${rot}deg)`;
                dst.style.transformOrigin = 'center center';
            }
            dst.querySelectorAll('img').forEach((node) => {
                const img = node as HTMLElement;
                img.style.width = '100%';
                img.style.height = '100%';
                img.style.maxWidth = 'none';
                img.style.maxHeight = 'none';
                img.style.objectFit = 'contain';
            });
        }

        // Fallback pinning for logo
        if (pageIndex === 0) {
            const dst = clone.querySelector('[data-overlay-id="logo"]') as HTMLElement | null;
            if (dst) {
                const alreadyPinned = Boolean(
                    dst.style.left && dst.style.left.includes('%') && dst.style.width && dst.style.width.includes('%')
                );
                if (!alreadyPinned) {
                    const logoX = this.logoX() ?? this.template()?.logoSettings?.x ?? 32;
                    const logoY = this.logoY() ?? this.template()?.logoSettings?.y ?? 32;
                    const logoW = this.logoWidth() ?? this.template()?.logoSettings?.width ?? 160;
                    const logoH = this.logoHeight() ?? this.template()?.logoSettings?.height ?? 60;
                    const logoRot = this.logoRotation() ?? this.template()?.logoSettings?.rotation ?? 0;

                    dst.style.position = 'absolute';
                    dst.style.margin = '0';
                    dst.style.right = 'auto';
                    dst.style.bottom = 'auto';
                    dst.style.left = `${((Number(logoX) || 0) / pageW) * 100}%`;
                    dst.style.top = `${((Number(logoY) || 0) / pageH) * 100}%`;
                    if (Number(logoW) > 0) {
                        dst.style.width = `${(Number(logoW) / pageW) * 100}%`;
                    }
                    if (Number(logoH) > 0) {
                        dst.style.height = `${(Number(logoH) / pageH) * 100}%`;
                    }
                    if (logoRot) {
                        dst.style.transform = `rotate(${logoRot}deg)`;
                        dst.style.transformOrigin = 'center center';
                    }
                    dst.querySelectorAll('img').forEach((node) => {
                        const img = node as HTMLElement;
                        img.style.width = '100%';
                        img.style.height = '100%';
                        img.style.maxWidth = 'none';
                        img.style.maxHeight = 'none';
                        img.style.objectFit = 'contain';
                    });
                }
            }
        }

        // Fallback pinning for signature
        const sigPage = this.signaturePage() ?? this.template()?.signature?.page ?? 0;
        if (pageIndex === sigPage) {
            const dst = clone.querySelector('[data-overlay-id="signature"]') as HTMLElement | null;
            if (dst) {
                const alreadyPinned = Boolean(
                    dst.style.left && dst.style.left.includes('%') && dst.style.width && dst.style.width.includes('%')
                );
                if (!alreadyPinned) {
                    const sigX = this.signatureX() ?? this.template()?.signature?.x ?? 0;
                    const sigY = this.signatureY() ?? this.template()?.signature?.y ?? 0;
                    const sigW = this.signatureWidth() ?? this.template()?.signature?.width ?? 100;
                    const sigH = this.signatureHeight() ?? this.template()?.signature?.height ?? 50;

                    dst.style.position = 'absolute';
                    dst.style.margin = '0';
                    dst.style.right = 'auto';
                    dst.style.bottom = 'auto';
                    dst.style.left = `${((Number(sigX) || 0) / pageW) * 100}%`;
                    dst.style.top = `${((Number(sigY) || 0) / pageH) * 100}%`;
                    if (Number(sigW) > 0) {
                        dst.style.width = `${(Number(sigW) / pageW) * 100}%`;
                    }
                    if (Number(sigH) > 0) {
                        dst.style.height = `${(Number(sigH) / pageH) * 100}%`;
                    }
                    dst.querySelectorAll('img').forEach((node) => {
                        const img = node as HTMLElement;
                        img.style.width = '100%';
                        img.style.height = '100%';
                        img.style.maxWidth = 'none';
                        img.style.maxHeight = 'none';
                        img.style.objectFit = 'contain';
                    });
                }
            }
        }

        // Fallback pinning for watermark
        const watermarkDst = clone.querySelector('[data-overlay-box][data-overlay-id="watermark"]') as HTMLElement | null;
        if (watermarkDst) {
            const alreadyPinned = Boolean(
                watermarkDst.style.left &&
                    watermarkDst.style.left.includes('%') &&
                    watermarkDst.style.width &&
                    watermarkDst.style.width.includes('%')
            );
            if (!alreadyPinned) {
                const wX = this.watermarkX() ?? this.template()?.watermark?.x ?? 250;
                const wY = this.watermarkY() ?? this.template()?.watermark?.y ?? 420;
                const wW = this.watermarkWidth() ?? this.template()?.watermark?.width ?? 280;
                const wH = this.watermarkHeight() ?? this.template()?.watermark?.height ?? 160;
                const wRot = this.watermarkRotation() ?? this.template()?.watermark?.rotation ?? -15;

                watermarkDst.style.position = 'absolute';
                watermarkDst.style.margin = '0';
                watermarkDst.style.right = 'auto';
                watermarkDst.style.bottom = 'auto';
                watermarkDst.style.left = `${((Number(wX) || 0) / pageW) * 100}%`;
                watermarkDst.style.top = `${((Number(wY) || 0) / pageH) * 100}%`;
                if (Number(wW) > 0) {
                    watermarkDst.style.width = `${(Number(wW) / pageW) * 100}%`;
                }
                if (Number(wH) > 0) {
                    watermarkDst.style.height = `${(Number(wH) / pageH) * 100}%`;
                }
                if (wRot) {
                    watermarkDst.style.transform = `rotate(${wRot}deg)`;
                    watermarkDst.style.transformOrigin = 'center center';
                }
            }
        }

        // Fallback pinning for headerLogos
        const headerLogos = this.headerLogoViews();
        for (const hLogo of headerLogos) {
            const overlayId = this.headerOverlayId(hLogo.id);
            const dst = clone.querySelector(`[data-overlay-id="${CSS.escape(overlayId)}"]`) as HTMLElement | null;
            if (!dst) continue;
            const alreadyPinned = Boolean(
                dst.style.left && dst.style.left.includes('%') && dst.style.width && dst.style.width.includes('%')
            );
            if (alreadyPinned) continue;

            dst.style.position = 'absolute';
            dst.style.margin = '0';
            dst.style.right = 'auto';
            dst.style.bottom = 'auto';
            dst.style.left = `${((Number(hLogo.x) || 0) / pageW) * 100}%`;
            dst.style.top = `${((Number(hLogo.y) || 0) / pageH) * 100}%`;
            if (Number(hLogo.width) > 0) {
                dst.style.width = `${(Number(hLogo.width) / pageW) * 100}%`;
            }
            if (Number(hLogo.height) > 0) {
                dst.style.height = `${(Number(hLogo.height) / pageH) * 100}%`;
            }
            dst.querySelectorAll('img').forEach((node) => {
                const img = node as HTMLElement;
                img.style.width = '100%';
                img.style.height = '100%';
                img.style.maxWidth = 'none';
                img.style.maxHeight = 'none';
                img.style.objectFit = 'contain';
            });
        }
    }

    private _pinPrintedBox(src: HTMLElement, dst: HTMLElement, origin: HTMLElement): void {
        const parent = (src.offsetParent as HTMLElement | null) ?? origin;
        const parentW = parent.clientWidth || origin.clientWidth || 1;
        const parentH = parent.clientHeight || origin.clientHeight || 1;
        if (!src.offsetWidth && !src.offsetHeight) return;
        dst.style.position = 'absolute';
        dst.style.margin = '0';
        dst.style.right = 'auto';
        dst.style.bottom = 'auto';
        dst.style.left = `${(src.offsetLeft / parentW) * 100}%`;
        dst.style.top = `${(src.offsetTop / parentH) * 100}%`;
        dst.style.width = `${(src.offsetWidth / parentW) * 100}%`;
        dst.style.height = `${(src.offsetHeight / parentH) * 100}%`;
        const secType = src.getAttribute('data-section-type');
        if (secType && secType !== 'image' && secType !== 'shape') {
            dst.style.overflow = 'visible';
        }
        dst.style.transform = src.style.transform || 'none';
        dst.style.transformOrigin = src.style.transformOrigin || 'center center';
        const srcImgs = src.querySelectorAll('img');
        dst.querySelectorAll('img').forEach((node, i) => {
            const img = node as HTMLElement;
            const from = srcImgs[i] as HTMLElement | undefined;
            img.style.width = '100%';
            img.style.height = '100%';
            img.style.maxWidth = 'none';
            img.style.maxHeight = 'none';
            img.style.objectFit = 'contain';
            img.style.transform = from?.style.transform || 'none';
            img.style.transformOrigin = from?.style.transformOrigin || 'center center';
        });
        const srcSpans = src.querySelectorAll('span');
        dst.querySelectorAll('span').forEach((node, i) => {
            const from = srcSpans[i] as HTMLElement | undefined;
            if (from?.style.transform) (node as HTMLElement).style.transform = from.style.transform;
        });
    }

    private _stickPrintedChrome(clone: HTMLElement): void {
        clone.querySelectorAll('[data-report-footer]').forEach((node) => {
            const el = node as HTMLElement;
            el.style.position = 'absolute';
            el.style.left = '0';
            el.style.right = '0';
            el.style.bottom = '0';
            el.style.top = 'auto';
            el.style.width = '100%';
            el.style.height = 'auto';
            el.style.maxHeight = 'none';
            el.style.margin = '0';
            el.style.transform = 'none';
            el.style.zIndex = '1';
            el.style.background = 'transparent';
            el.style.pointerEvents = 'none';
        });
        clone.querySelectorAll('[data-report-top-chrome]').forEach((node) => {
            const el = node as HTMLElement;
            el.style.position = 'absolute';
            el.style.left = '0';
            el.style.right = '0';
            el.style.top = '0';
            el.style.bottom = 'auto';
            el.style.width = '100%';
            el.style.height = 'auto';
            el.style.margin = '0';
            el.style.zIndex = '1';
            el.style.background = 'transparent';
            el.style.pointerEvents = 'none';
        });
    }

    printSurfaceWidth(): number {
        return this._reportPages?.first?.nativeElement.getBoundingClientRect().width ?? 0;
    }

    /**
     * Chromium's print UA stylesheet underlines every `a[href]`. Screen CSS is
     * dropped when we rewrite `cssText`, so the PDF would show a line the
     * preview does not. Keep autolinks bare unless the designer underlined them.
     */
    private _pinPrintedLinkDecoration(source: HTMLElement, target: HTMLElement, computed: CSSStyleDeclaration): void {
        if (source.tagName !== 'A') return;
        const own = `${computed.getPropertyValue('text-decoration-line')} ${computed.getPropertyValue('text-decoration')}`;
        const underlined = /\bunderline\b/i.test(own);
        const color = computed.color;
        if (color) target.style.setProperty('color', color, 'important');
        if (underlined) {
            target.classList.add('is-underlined');
            target.style.setProperty('text-decoration', 'underline', 'important');
            target.style.setProperty('text-decoration-line', 'underline', 'important');
            target.style.setProperty('text-decoration-color', 'currentColor', 'important');
            return;
        }
        target.classList.remove('is-underlined');
        target.style.setProperty('text-decoration', 'none', 'important');
        target.style.setProperty('text-decoration-line', 'none', 'important');
        target.style.setProperty('text-decoration-color', 'transparent', 'important');
    }

    private _inlineComputedStyles(source: Element, target: Element): void {
        const computed = getComputedStyle(source);
        const keys = [
            'position',
            'top',
            'left',
            'right',
            'bottom',
            'width',
            'height',
            'min-width',
            'min-height',
            'max-width',
            'max-height',
            'margin',
            'padding',
            'display',
            'flex-direction',
            'flex-wrap',
            'align-items',
            'justify-content',
            'flex',
            'flex-grow',
            'flex-shrink',
            'flex-basis',
            'gap',
            'column-gap',
            'row-gap',
            'grid-template-columns',
            'grid-template-rows',
            'grid-column',
            'grid-column-start',
            'grid-column-end',
            'grid-row',
            'grid-row-start',
            'grid-row-end',
            'font-family',
            'font-size',
            'font-weight',
            'font-style',
            'text-decoration',
            'line-height',
            'letter-spacing',
            'text-align',
            'text-transform',
            'transform',
            'transform-origin',
            'color',
            '--report-link-color',
            'white-space',
            'overflow-wrap',
            'word-break',
            'background-color',
            'background-image',
            'background-repeat',
            'background-position',
            'background-size',
            'opacity',
            'border',
            'border-top',
            'border-right',
            'border-bottom',
            'border-left',
            'border-radius',
            'box-sizing',
            'overflow',
            'object-fit',
            'object-position',
            'z-index',
            'border-collapse',
            'vertical-align',
        ];
        const skip = new Set([
            '',
            'none',
            'normal',
            'auto',
            'static',
            'visible',
            'stretch',
            'start',
            'normal',
            'rgba(0, 0, 0, 0)',
            'rgba(0,0,0,0)',
            'transparent',
            '0px',
            '0',
        ]);
        let css = '';
        for (const key of keys) {
            const value = computed.getPropertyValue(key).trim();
            if (!value || skip.has(value)) {
                if (
                    (key === 'margin' ||
                        key === 'padding' ||
                        key === 'min-width' ||
                        key === 'min-height' ||
                        key === 'flex-shrink' ||
                        key === 'flex-grow' ||
                        key === 'flex-basis' ||
                        ((key === 'top' || key === 'left' || key === 'right' || key === 'bottom') &&
                            computed.position !== 'static')) &&
                    (value === '0px' || value === '0')
                ) {
                    css += `${key}:0;`;
                }
                continue;
            }
            if (key === 'transform' || key === 'transform-origin') continue;
            if (
                key === 'background-image' &&
                !value.includes('url(') &&
                !/gradient/i.test(value)
            ) {
                continue;
            }
            css += `${key}:${value};`;
        }
        const elSrc = source as HTMLElement;
        const elDst = target as HTMLElement;
        if (css) elDst.style.cssText = css;
        this._pinPrintedLinkDecoration(elSrc, elDst, computed);
        if (elSrc.style?.transform) elDst.style.transform = elSrc.style.transform;
        if (elSrc.style?.transformOrigin) elDst.style.transformOrigin = elSrc.style.transformOrigin;
        if (elSrc.style?.backgroundImage) elDst.style.backgroundImage = elSrc.style.backgroundImage;
        if (elSrc.style?.backgroundSize) elDst.style.backgroundSize = elSrc.style.backgroundSize;
        if (elSrc.style?.backgroundPosition) elDst.style.backgroundPosition = elSrc.style.backgroundPosition;
        if (elSrc.style?.backgroundRepeat) elDst.style.backgroundRepeat = elSrc.style.backgroundRepeat;
        if (elSrc.style?.gridColumn) elDst.style.gridColumn = elSrc.style.gridColumn;
        if (elSrc.style?.gridTemplateColumns) elDst.style.gridTemplateColumns = elSrc.style.gridTemplateColumns;
        if (elSrc.style?.minHeight) elDst.style.minHeight = elSrc.style.minHeight;
        if (elSrc.hasAttribute('data-section-clip')) {
            elDst.style.position = 'absolute';
            elDst.style.inset = '0';
            elDst.style.width = '100%';
            elDst.style.height = '100%';
            elDst.style.minHeight = '0';
            elDst.style.overflow = computed.overflowY === 'hidden' ? 'hidden' : 'visible';
        }
        if (computed.display === 'grid' || computed.display === 'inline-grid') {
            elDst.style.width = '100%';
            elDst.style.height = 'auto';
            if (elSrc.style?.gridTemplateColumns) {
                elDst.style.gridTemplateColumns = elSrc.style.gridTemplateColumns;
            }
        }
        if (elSrc.hasAttribute('data-report-cell')) {
            elDst.style.width = elSrc.style?.width || 'auto';
            elDst.style.height = elSrc.style?.height || 'auto';
            elDst.style.minWidth = '0';
            if (elSrc.style?.gridColumn) elDst.style.gridColumn = elSrc.style.gridColumn;
            if (elSrc.style?.minHeight) elDst.style.minHeight = elSrc.style.minHeight;
        }
        if (elSrc.hasAttribute('data-cell-part') || elSrc.hasAttribute('data-field-part')) {
            elDst.style.width = 'auto';
            elDst.style.height = 'auto';
            elDst.style.minWidth = '0';
        }
        if (elSrc.hasAttribute('data-sheet-text') || elSrc.getAttribute('data-sheet-role') === 'title') {
            elDst.style.width = elSrc.tagName === 'DIV' && computed.display === 'block' ? '100%' : 'auto';
            elDst.style.height = 'auto';
            elDst.style.maxWidth = elSrc.style?.maxWidth || '100%';
            if (elSrc.hasAttribute('data-value-rule')) {
                elDst.style.whiteSpace = 'nowrap';
            }
        }
        const tag = elSrc.tagName;
        const parentDisplay = elSrc.parentElement ? getComputedStyle(elSrc.parentElement).display : '';
        const inFlexOrGrid = parentDisplay.includes('flex') || parentDisplay.includes('grid');
        const isFitWidth = elSrc.classList.contains('w-fit') || elSrc.classList.contains('inline-block');
        if (tag === 'TABLE') {
            elDst.style.width = '100%';
            elDst.style.height = 'auto';
        } else if (tag === 'THEAD' || tag === 'TBODY' || tag === 'TR') {
            elDst.style.height = 'auto';
        } else if (tag === 'TH' || tag === 'TD') {
            elDst.style.height = 'auto';
            if (!elSrc.style?.width && !elSrc.classList.contains('w-1/3')) {
                elDst.style.width = 'auto';
            }
        } else if (
            (tag === 'DIV' || tag === 'P' || tag === 'H4') &&
            !elSrc.hasAttribute('data-report-page') &&
            !elSrc.hasAttribute('data-report-page-inner') &&
            !elSrc.hasAttribute('data-report-section') &&
            !elSrc.hasAttribute('data-overlay-box') &&
            !elSrc.hasAttribute('data-sheet-image') &&
            !elSrc.hasAttribute('data-report-icon') &&
            !elSrc.hasAttribute('data-cell-part') &&
            !elSrc.hasAttribute('data-field-part') &&
            !elSrc.hasAttribute('data-report-cell') &&
            !elSrc.hasAttribute('data-sheet-text') &&
            elSrc.getAttribute('data-sheet-role') !== 'title' &&
            !elSrc.querySelector('[data-overlay-box]') &&
            !elSrc.classList.contains('report-chart') &&
            !elSrc.closest('[data-section-type="shape"],[data-section-type="divider"],[data-section-type="spacer"],[data-section-type="image"],[data-overlay-box]')
        ) {
            if (!elSrc.style?.height && computed.position !== 'absolute') {
                elDst.style.height = 'auto';
            }
            if (tag === 'DIV' && computed.display === 'block' && !elSrc.style?.width && !inFlexOrGrid && !isFitWidth) {
                elDst.style.width = '100%';
            }
        }
        const srcKids = source.children;
        const dstKids = target.children;
        const n = Math.min(srcKids.length, dstKids.length);
        for (let i = 0; i < n; i++) this._inlineComputedStyles(srcKids[i], dstKids[i]);
    }

    private _stripPrintNoise(root: HTMLElement): void {
        root.querySelectorAll('*').forEach((node) => {
            const el = node as HTMLElement;
            for (let i = el.attributes.length - 1; i >= 0; i--) {
                const attr = el.attributes.item(i);
                if (!attr) continue;
                if (attr.name.startsWith('_ng') || attr.name.startsWith('ng-')) {
                    el.removeAttribute(attr.name);
                }
            }
            if (el.getAttribute('class') && !el.classList.contains('print-sheet')) {
                el.removeAttribute('class');
            }
        });
    }
}
