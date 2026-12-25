import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { environment } from 'environments/environment';
import { catchError, map, Observable, of, shareReplay, tap, throwError } from 'rxjs';
import type { ReportChartBreakdown, ReportChartKind, ReportChartPalette } from './report-chart.util';
import { ensureVerificationSample } from './report-theme/report-theme.sample';
import {
    FALLBACK_SCORE_PROFILES,
    parseScoreProfiles,
    parseThemeStarters,
    SCORE_PROFILES_PATH,
    THEME_STARTERS_PATH,
    verificationRequestFields,
    type ScoreProfileOption,
    type ThemeStarterPayload,
    type VerificationRequestInput,
} from './report-theme/report-score-api.adapter';
import {
    extractReportThemeConfig,
    type ReportThemeId,
    type ReportThemePayload,
    type ReportThemeTokens,
    type ScoreSettings,
    type VerificationScoreModel,
} from './report-theme/report-theme.model';
import type { ReportCustomFont, ReportFontWeight } from './report-fonts.util';
import type { ReportValueRule } from './report-value-rules.util';
import { withoutBrowserVehicleReport } from './server-composed-sample.util';
import { readyBlocksLookKey, sanitizeReadyBlockUnits, type ReadyBlocksRequest } from './report-ready-block.util';

export type ReportSectionType =
    | 'header'
    | 'text'
    | 'table'
    | 'field'
    | 'image'
    | 'divider'
    | 'spacer'
    | 'shape'
    | 'dataTable'
    | 'card'
    | 'badge'
    | 'keyValueGrid'
    | 'repeater'
    | 'reportBlocks'
    | 'coverPage'
    | 'scoreGauge'
    | 'categoryBreakdown'
    | 'checkTable'
    | 'findings'
    | 'sources'
    | 'readyBlock';

export const REPORT_SHAPE_KINDS = [
    'rectangle',
    'square',
    'circle',
    'star',
    'triangle',
    'diamond',
    'bullet',
    'icon',
    'line',
] as const;

export type ReportShapeKind = (typeof REPORT_SHAPE_KINDS)[number];

export type ReportConditionOperator =
    | 'equals'
    | 'notEquals'
    | 'exists'
    | 'notExists'
    | 'contains'
    | 'in'
    | 'gt'
    | 'gte'
    | 'lt'
    | 'lte'
    | 'isEmpty'
    | 'notEmpty';

export type ReportStyleVariant = 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'primary';

export type ReportTextRole = 'title' | 'label' | 'value';
export type ReportCellPart = 'cell' | 'label' | 'value' | 'title';
export type ReportRowLineStyle = 'solid' | 'dotted' | 'dashed';

export interface ReportSectionFrame {
    x: number;
    y: number;
    width?: number;
    height?: number;
    page?: number;
    /** Height the designer dragged a data block to; content can still grow past it. */
    minHeight?: number;
    /** Title or text box the designer sized by hand. It no longer shrinks to the words. */
    fixedBox?: boolean;
}

/** Conditional image swap on a floating sheet image (same fields as layout image blocks). */
export type ReportSheetImageRuleBinding = {
    valueRules?: ReportValueRule[];
    ruleField?: string;
    ruleColumnKey?: string;
    ruleRulesSectionId?: string;
    ruleTableMode?: 'all' | 'any';
};

export interface ReportSheetImage extends ReportSheetImageRuleBinding {
    id: string;
    src: string;
    x: number;
    y: number;
    width: number;
    height: number;
    rotation?: number;
    page?: number;
    /** Paint order on the sheet. Higher stays in front. */
    zIndex?: number;
    /** When set, a click in the PDF jumps to this section. */
    linkToSectionId?: string;
    /** When set, a click opens this URL. The visible text stays the layer copy. */
    linkUrl?: string;
    /** Designer-only name in the layers list and jump picker. Does not change the PDF anchor. */
    layerName?: string;
}

/** Company logo repeated in the header or footer of every page. */
export type ReportHeaderLogoAlign = 'left' | 'center' | 'right';
export type ReportLogoBand = 'header' | 'footer';

export interface ReportHeaderLogo {
    id: string;
    src: string;
    align: ReportHeaderLogoAlign;
    /** Omitted logos stay in the header. */
    band?: ReportLogoBand;
    width: number;
    height: number;
}

export interface ReportTextRoleStyle {
    fontSize?: number;
    fontWeight?: ReportFontWeight;
    fontStyle?: 'normal' | 'italic';
    textDecoration?: 'none' | 'underline';
    fontFamily?: string;
    textAlign?: 'left' | 'center' | 'right' | 'justify';
    color?: string;
    /** Autolink color for emails and URLs in this role. Defaults to `#2563eb`. */
    linkColor?: string;
    /** Letter case applied to the text, see `applyTextCase`. */
    textCase?: 'none' | 'upper' | 'lower' | 'sentence' | 'title';
}

/** Per-parameter cell inside a keyValueGrid / card / table. */
export interface ReportKeyOverride {
    label?: string;
    labels?: { es?: string; en?: string; pt?: string };
    /**
     * @deprecated Text typed over a value by older builds. Ignored by the sheet and
     * the PDF, and dropped on save: values always come from the query.
     */
    value?: string;
    backgroundColor?: string;
    /** Table chip. Omitted means visible. */
    showTableBadge?: boolean;
    borderWidth?: number;
    borderColor?: string;
    borderRadius?: number;
    /** When set, this cell ignores the block-level row-line toggle. */
    showRowLine?: boolean;
    rowLineStyle?: ReportRowLineStyle;
    rowLineColor?: string;
    /** Line thickness in px. */
    rowLineWidth?: number;
    /** Dot or dash length in px. */
    rowLineMark?: number;
    labelStyle?: ReportTextRoleStyle;
    valueStyle?: ReportTextRoleStyle;
    /** Conditional formatting for this value; replaces the block-wide `valueRules`. */
    rules?: ReportValueRule[];
    /** Grid columns a field cell covers, from 1 to the block's `columnsPerRow`. */
    colSpan?: number;
    /** Cell height in sheet px; content can still grow past it. */
    minHeight?: number;
    /** Table column width in sheet px. */
    width?: number;
}

export interface ReportSectionCondition {
    field: string;
    operator: ReportConditionOperator;
    value?: any;
}

export interface ReportSection {
    id: string;
    type: ReportSectionType;
    order: number;
    dataPath?: string;
    label?: string;
    labels?: { es?: string; en?: string; pt?: string };
    /** Name shown in the layers panel and jump picker. PDF jumps still use `id`. */
    layerName?: string;
    staticContent?: string;
    /** Decorative shape when `type` is `shape`. */
    shape?: ReportShapeKind;
    /** Cleaned standalone `<svg>` when `shape` is `icon`. */
    iconSvg?: string;
    /** Where the icon came from, e.g. `mat_solid:directions_car` or `mdi:car`. */
    iconName?: string;
    /** Multicolor icons keep their own colors instead of `style.color`. */
    iconKeepColors?: boolean;

    /** dataTable: explicit columns; derived from the row keys when omitted. */
    columns?: { key: string; label?: string }[];
    maxColumns?: number;
    maxRows?: number;

    /** keyValueGrid */
    columnsPerRow?: number;
    /** Keys to omit from keyValueGrid / table / card parameter lists. */
    hiddenKeys?: string[];
    /** Display order of parameter and nested-table keys inside the block. */
    keyOrder?: string[];
    /** Row separators between parameters. Default true. */
    showRowLines?: boolean;
    /** Separator look. Default solid. */
    rowLineStyle?: ReportRowLineStyle;
    /** Separator color. Independent from cell/block background. */
    rowLineColor?: string;
    /** Separator thickness in px. Default 3. */
    rowLineWidth?: number;
    /** Dot or dash length in px. */
    rowLineMark?: number;
    /** Independent label, value, and cell chrome per parameter key. */
    keyOverrides?: Record<string, ReportKeyOverride>;
    /**
     * Conditional formatting for every value in the block without its own rules.
     * On shapes and icons the rules test `ruleField` and recolor the shape.
     */
    valueRules?: ReportValueRule[];
    /** Full data path a shape's `valueRules` read, e.g. `results.2.soat.0.estado`. */
    ruleField?: string;
    /** When `ruleField` is a table array, column key (e.g. `rtm.estado`) whose cell rules apply first. */
    ruleColumnKey?: string;
    /** Block that owns the column's conditional rules. */
    ruleRulesSectionId?: string;
    /** How table row effective values combine before shape rules run. */
    ruleTableMode?: 'all' | 'any';

    /** repeater: `{field}` placeholders resolved against each array item. */
    itemTitle?: string;
    itemTemplate?: string;
    /** When set, a click on this block in the PDF / preview jumps to that section. */
    linkToSectionId?: string;
    /** When set, a click opens this URL. The visible text stays the block copy. */
    linkUrl?: string;
    /**
     * Label + value placement. Omitted keeps the current look: stacked on fields
     * and grids, side-by-side on cards.
     */
    pairLayout?: 'stack' | 'inline';
    /**
     * How a stats (or similar) grid paints: the usual label/value table, a pie,
     * or bars. Omitted keeps the table.
     */
    chartKind?: ReportChartKind;
    /** `color` uses a distinct hue per series; `mono` tints the template primary. */
    chartPalette?: ReportChartPalette;
    /** Outcome counts, or one slice per endpoint category. */
    chartBreakdown?: ReportChartBreakdown;
    /** Series keys to plot. Omitted uses consultation outcome counts. */
    chartKeys?: string[];
    /** Per-series fill; wins over the palette when set. */
    chartColors?: Record<string, string>;

    /** reportBlocks: restrict to specific composed blocks, all when omitted. */
    blockIds?: string[];
    showDisplayRows?: boolean;

    showWhenEmpty?: boolean;
    emptyMessage?: string;

    /** Free placement on the sheet (canonical 96 DPI px from the page content origin). */
    frame?: ReportSectionFrame;

    style?: {
        fontSize?: number;
        fontWeight?: ReportFontWeight;
        fontStyle?: 'normal' | 'italic';
        textDecoration?: 'none' | 'underline';
        fontFamily?: string;
        textAlign?: 'left' | 'center' | 'right' | 'justify';
        color?: string;
        labelColor?: string;
        valueColor?: string;
        /** Title edits also copy this onto `style`, same as `color`. */
        linkColor?: string;
        /** Independent typography for the block title. */
        titleStyle?: ReportTextRoleStyle;
        /** Independent typography for parameter labels. */
        labelStyle?: ReportTextRoleStyle;
        /** Independent typography for parameter values. */
        valueStyle?: ReportTextRoleStyle;
        backgroundColor?: string;
        padding?: string;
        borderWidth?: number;
        borderColor?: string;
        borderRadius?: number;
        /** Chrome for HTML tables pasted into a text / title block. */
        tableBorderColor?: string;
        tableBorderWidth?: number;
        tableHeaderBackground?: string;
        tableHeaderColor?: string;
        tableCellBackground?: string;
        tableCellColor?: string;
        rotation?: number;
        /** Paint order on the sheet; higher stays on top when blocks overlap. */
        zIndex?: number;
        variant?: ReportStyleVariant;
        /** Data-driven appearance, first matching rule wins. */
        variantRules?: (ReportSectionCondition & { variant: ReportStyleVariant })[];
    };
    condition?: ReportSectionCondition;
    /** Theme blocks store an eyebrow and which columns stay visible. */
    config?: Record<string, unknown>;
}

export interface BatchConfigurationRef {
    _id?: string;
    id?: string;
    name?: string;
}

export interface ReportEmailDelivery {
    sentAt: Date | string;
    recipients: string[];
    subject?: string;
    status: 'sent' | 'failed' | 'delivered' | 'opened' | 'bounced';
    messageId?: string;
    errorMessage?: string;
}

export type ReportRenderMode = 'builder' | 'system_dossier';

/** Looks of a person report. "dossier" is the one simple reports had before the three shared designs. */
export const SYSTEM_REPORT_DESIGNS = ['classic', 'visual', 'score', 'dossier'] as const;
export type SystemReportDesign = (typeof SYSTEM_REPORT_DESIGNS)[number];
export const DEFAULT_SYSTEM_REPORT_DESIGN: SystemReportDesign = 'classic';

export interface SystemReportBranding {
    logoUrl: string;
    businessName: string;
    brandColor: string;
    contactEmail: string;
    contactWhatsapp: string;
    hideVerifikBranding: boolean;
    includeTrustScore: boolean;
    /** Left out until one is picked, because older servers refuse the field. */
    design?: SystemReportDesign;
}

export interface WhiteLabelEntitlement {
    included: boolean;
    addonUsd: number;
    baseAddonUsd?: number;
    isSandbox: boolean;
}

export interface SystemReportPreview {
    html: string;
    whiteLabel?: WhiteLabelEntitlement;
    /** Designs this report can use. Missing when it only has one. */
    designs?: string[];
}

export const defaultSystemBranding = (): SystemReportBranding => ({
    logoUrl: '',
    businessName: '',
    brandColor: '#0c0a08',
    contactEmail: '',
    contactWhatsapp: '',
    hideVerifikBranding: false,
    includeTrustScore: true,
});

export interface SmartReportTemplate {
    _id?: string;
    name: string;
    description?: string;
    type?: 'client' | 'System';
    systemKey?: string;
    country?: string;
    category?: 'citizen' | 'company' | 'vehicle';
    tier?: 'essential' | 'comprehensive';
    nameKey?: string;
    descriptionKey?: string;
    clonedFromSystemKey?: string;
    presetSteps?: {
        appFeatureCode: string;
        sequence: number;
        parameterDefaults?: Record<string, unknown>;
        inputFieldMapping?: Record<string, string>;
        queryMode?: string;
    }[];
    /**
     * 2 when the template was designed in the current editor.
     * Older saves omit it and keep the coordinates they were given.
     */
    layoutVersion?: number;
    batchConfiguration?: string | BatchConfigurationRef;
    client?: string;
    team?: string | { _id: string; name?: string; color?: string } | null;

    // Branding
    logo?: string;
    /**
     * One of premium_dark, light_cards, editorial, dashboard.
     * Omitted on templates that are still built from free shapes.
     */
    /** PR 760 theme id. Omitted or null on templates built from free shapes. */
    reportTheme?: ReportThemeId | ReportThemePayload | null;
    /** Option A (`system_dossier`) locked layout vs Option B (`builder`) drag-and-drop canvas. */
    renderMode?: ReportRenderMode;
    systemBranding?: SystemReportBranding | null;
    language?: 'es' | 'en' | 'pt';
    themeTokens?: ReportThemeTokens;
    /**
     * `percent` (default) or `unit`. Mirrors `scoreSettings.format` on the wire
     * as `scoreScale`. See `report-score-api.adapter.ts`.
     */
    scoreScale?: 'percent' | 'unit';
    /** Builder toggle, profile and scale. Flattened to `score` / `scoreProfile` / `scoreScale` on preview and generate. */
    scoreSettings?: ScoreSettings;
    primaryColor?: string;
    /** Library swatch only. Does not change report design. Default black. */
    identityColor?: string;
    pageBackgroundColor?: string;
    header?: ReportSection;
    footer?: ReportSection;
    legend?: string;
    legendPosition?: 'left' | 'center' | 'right';
    termsAndConditions?: string;
    termsPosition?: 'left' | 'center' | 'right';

    // Report sections
    sections: ReportSection[];

    // Page settings
    pageSize?: 'A4' | 'Letter' | 'Legal';
    orientation?: 'portrait' | 'landscape';
    margins?: { top: number; right: number; bottom: number; left: number };

    // PDF engine
    pdfEngine?: 'pdfkit' | 'puppeteer';

    // Page numbering
    showPageNumbers?: boolean;
    pageNumberPosition?:
        | 'top-left'
        | 'top-center'
        | 'top-right'
        | 'bottom-left'
        | 'bottom-center'
        | 'bottom-right';
    /** Hairline above or below the page number. */
    pageNumberDivider?: boolean;

    // Watermark
    watermark?: {
        enabled: boolean;
        type: 'logo' | 'text';
        /** Image used only as the watermark. Independent of header and footer logos. */
        logo?: string;
        text?: string;
        opacity?: number;
        pattern?: 'single' | 'repeated';
        x?: number;
        y?: number;
        width?: number;
        height?: number;
        rotation?: number;
    };

    // Security
    security?: {
        enabled: boolean;
        password?: string;
    };

    // Signature
    signature?: {
        enabled: boolean;
        image?: string;
        x: number;
        y: number;
        width: number;
        height: number;
        /** 0-based sheet. Omitted signatures stay on the first page. */
        page?: number;
    };

    // Workspace logo position & size (drag & drop overlay, parallel to signature)
    logoSettings?: {
        enabled: boolean;
        x: number;
        y: number;
        width: number;
        height: number;
        rotation?: number;
        /** When true and overlay is enabled, content auto-pushes below the logo. */
        autoFitContent?: boolean;
    };

    /** Extra logos/images placed freely on the sheet (canonical 96 DPI px). */
    sheetImages?: ReportSheetImage[];

    /** Fonts loaded for this template (Google Fonts, remote URL or uploaded file). */
    customFonts?: ReportCustomFont[];

    /** Per-layer lock and hide. Keys match the layers panel (`sec:id`, `img:id`, `hdr:id`, overlays). */
    layoutLayerFlags?: Record<string, { hidden?: boolean; locked?: boolean; name?: string }>;

    /** Paint order for watermark, signature, logo and header logos. */
    layoutOverlayZ?: Record<string, number>;

    /** Company logos locked to the header band and repeated on every page. */
    headerLogos?: ReportHeaderLogo[];

    /** Extra top padding (canonical 96 DPI px) added to the section content area. */
    bodyTopPadding?: number;

    /** Sample data for Helper Data panel and preview (persisted from report viewer) */
    sampleData?: SampleReportData;
    /**
     * Endpoint setup for this template. Kept separate from `sections`.
     * `simulated` uses prepared samples and must not run Data API queries.
     */
    endpointDesign?: {
        source: 'simulated' | 'live';
        flow?: unknown;
        endpoints?: Array<{
            sequence: number;
            appFeatureCode: string;
            appFeatureId?: string;
            name?: string;
            method?: string;
            url?: string;
            parameterDefaults?: Record<string, unknown>;
            inputFieldMapping?: Record<string, unknown>;
            dependencies?: unknown[];
            availability?: 'data' | 'empty' | 'missing';
            responseOutline?: unknown;
            simulatedResponse?: unknown;
        }>;
    };

    /** Designer sample emails. Batch sends live on each SmartReport instead. */
    emailHistory?: ReportEmailDelivery[];
    lastEmailedAt?: string;

    /**
     * Cached page-one render, sent only by the list endpoint. Absent when the
     * template has no sample data to render, in which case the card falls back to
     * its icon.
     */
    thumbnail?: {
        image?: string;
        hash?: string;
        generatedAt?: string;
    };

    isActive?: boolean;
    createdAt?: string;
    updatedAt?: string;
}

/** Same paint order the layout editor uses, so a saved template previews with every layer. */
export const templateLayerZ = (template: SmartReportTemplate): Record<string, number> => {
    const map: Record<string, number> = {};
    for (const [id, z] of Object.entries(template.layoutOverlayZ ?? {})) {
        const value = Number(z);
        if (Number.isFinite(value) && value > 0) map[id] = value;
    }
    for (const section of template.sections ?? []) {
        const z = Number(section.style?.zIndex);
        if (section.id && Number.isFinite(z) && z > 0) map[`sec:${section.id}`] = z;
    }
    (template.sheetImages ?? []).forEach((image, index) => {
        const z = Number(image.zIndex);
        map[`img:${image.id}`] = Number.isFinite(z) && z > 0 ? z : 48 + index;
    });
    return map;
};

const SYSTEM_TEMPLATE_FIELDS = [
    'type',
    'systemKey',
    'tier',
    'nameKey',
    'descriptionKey',
    'presetSteps',
] as const;

export const TEMPLATE_WRITE_KEYS = [
    'name',
    'description',
    'type',
    'systemKey',
    'country',
    'category',
    'tier',
    'nameKey',
    'descriptionKey',
    'presetSteps',
    'layoutVersion',
    'batchConfiguration',
    'logo',
    'reportTheme',
    'renderMode',
    'systemBranding',
    'language',
    'themeTokens',
    'scoreScale',
    'scoreSettings',
    'primaryColor',
    'identityColor',
    'pageBackgroundColor',
    'header',
    'footer',
    'legend',
    'legendPosition',
    'termsAndConditions',
    'termsPosition',
    'sections',
    'pageSize',
    'orientation',
    'margins',
    'pdfEngine',
    'showPageNumbers',
    'pageNumberPosition',
    'pageNumberDivider',
    'watermark',
    'security',
    'signature',
    'logoSettings',
    'sheetImages',
    'customFonts',
    'headerLogos',
    'bodyTopPadding',
    'layoutLayerFlags',
    'layoutOverlayZ',
    'sampleData',
    'endpointDesign',
    'isActive',
] as const;

export const SECTION_ALLOWED_KEYS = new Set([
    'id',
    'type',
    'order',
    'dataPath',
    'label',
    'labels',
    'layerName',
    'staticContent',
    'columns',
    'maxColumns',
    'maxRows',
    'columnsPerRow',
    'hiddenKeys',
    'keyOrder',
    'showRowLines',
    'rowLineStyle',
    'rowLineColor',
    'rowLineWidth',
    'rowLineMark',
    'keyOverrides',
    'valueRules',
    'ruleField',
    'ruleColumnKey',
    'ruleRulesSectionId',
    'ruleTableMode',
    'frame',
    'itemTitle',
    'itemTemplate',
    'linkToSectionId',
    'linkUrl',
    'pairLayout',
    'chartKind',
    'chartPalette',
    'chartBreakdown',
    'chartKeys',
    'chartColors',
    'blockIds',
    'showDisplayRows',
    'showWhenEmpty',
    'emptyMessage',
    'shape',
    'iconSvg',
    'iconName',
    'iconKeepColors',
    'x',
    'y',
    'width',
    'height',
    'page',
    'style',
    'condition',
    'customCells',
    'statusRules',
    'config',
    'cellOverrides',
]);

export const FRAME_ALLOWED_KEYS = new Set([
    'x',
    'y',
    'width',
    'height',
    'page',
    'minHeight',
    'fixedBox',
]);

/** Sanitize a section removing transient/runtime-only properties */
export const sanitizeSectionForApi = (section: Partial<ReportSection>): Partial<ReportSection> => {
    if (!section || typeof section !== 'object') return section;
    const sec = { ...section } as Record<string, unknown>;

    for (const key of Object.keys(sec)) {
        if (!SECTION_ALLOWED_KEYS.has(key)) {
            delete sec[key];
        }
    }

    if (sec['frame'] && typeof sec['frame'] === 'object') {
        const frame = { ...(sec['frame'] as Record<string, unknown>) };
        for (const fKey of Object.keys(frame)) {
            if (!FRAME_ALLOWED_KEYS.has(fKey)) {
                delete frame[fKey];
            }
        }
        sec['frame'] = frame as unknown as ReportSectionFrame;
    }

    if (sec['style'] && typeof sec['style'] === 'object') {
        const style = { ...(sec['style'] as Record<string, unknown>) };
        delete style['isDragging'];
        delete style['selected'];
        delete style['active'];
        delete style['hovered'];
        delete style['preview'];
        delete style['dragging'];
        delete style['resizing'];
        sec['style'] = style as unknown as ReportSection['style'];
    }

    return sec as Partial<ReportSection>;
};

/** Drop fields the template API rejects on write. */
export const sanitizeTemplateForApi = (
    template: Partial<SmartReportTemplate>,
    mode: 'create' | 'update' = 'create'
): Partial<SmartReportTemplate> => {
    const payload = JSON.parse(JSON.stringify(template)) as Partial<SmartReportTemplate> & {
        __v?: unknown;
    };

    delete payload._id;
    delete payload.client;
    delete payload.thumbnail;
    delete payload.createdAt;
    delete payload.updatedAt;
    delete payload.clonedFromSystemKey;
    delete payload.__v;
    delete payload.emailHistory;
    delete payload.lastEmailedAt;

    const batchRef = payload.batchConfiguration;
    if (!batchRef) {
        delete payload.batchConfiguration;
    } else if (typeof batchRef === 'object') {
        const id = (batchRef as BatchConfigurationRef)._id ?? (batchRef as BatchConfigurationRef).id;
        if (typeof id === 'string' && id) {
            payload.batchConfiguration = id;
        } else {
            delete payload.batchConfiguration;
        }
    }

    if (mode === 'update' && payload.logo === '') {
        payload.logo = '';
    } else if (typeof payload.logo !== 'string' || !payload.logo) {
        delete payload.logo;
    }

    if (mode === 'update') {
        for (const key of SYSTEM_TEMPLATE_FIELDS) {
            delete payload[key];
        }
    }

    // Retain only valid top-level write keys
    const allowedKeys = new Set<string>(TEMPLATE_WRITE_KEYS);
    for (const key of Object.keys(payload)) {
        if (!allowedKeys.has(key)) {
            delete (payload as Record<string, unknown>)[key];
        }
    }

    // Sanitize nested sections, header, and footer
    if (Array.isArray(payload.sections)) {
        payload.sections = payload.sections.map((s) => sanitizeSectionForApi(s) as ReportSection);
    }
    if (payload.header && typeof payload.header === 'object') {
        payload.header = sanitizeSectionForApi(payload.header) as ReportSection;
    }
    if (payload.footer && typeof payload.footer === 'object') {
        payload.footer = sanitizeSectionForApi(payload.footer) as ReportSection;
    }

    return payload;
};

/** Extract disallowed field names from a 400/409 backend validation error message */
export const extractDisallowedFields = (errorOrMessage: unknown): string[] => {
    let text = '';
    if (typeof errorOrMessage === 'string') {
        text = errorOrMessage;
    } else if (errorOrMessage && typeof errorOrMessage === 'object') {
        const err = errorOrMessage as Record<string, unknown>;
        if (typeof err['error'] === 'string') {
            text = err['error'];
        } else if (err['error'] && typeof err['error'] === 'object') {
            const nested = err['error'] as Record<string, unknown>;
            if (typeof nested['message'] === 'string') {
                text = nested['message'];
            }
        }
        if (!text && typeof err['message'] === 'string') {
            text = err['message'];
        }
    }

    if (!text || typeof text !== 'string') return [];

    const fields: string[] = [];
    const regex = /["'\\]*([^"'\s\\]+)["'\\]*\s+is not allowed/gi;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(text)) !== null) {
        if (match[1]) {
            fields.push(match[1]);
        }
    }
    return Array.from(new Set(fields));
};

/** Omit a disallowed property path from a payload object */
export const omitDisallowedPath = (obj: any, path: string): boolean => {
    if (!obj || typeof obj !== 'object' || !path) return false;

    if (Object.prototype.hasOwnProperty.call(obj, path)) {
        delete obj[path];
        return true;
    }

    const parts = path.replace(/\[(\w+)\]/g, '.$1').split('.');
    if (parts.length === 1) {
        if (parts[0] in obj) {
            delete obj[parts[0]];
            return true;
        }
        let removed = false;
        if (Array.isArray(obj.sections)) {
            for (const section of obj.sections) {
                if (section && typeof section === 'object') {
                    if (path in section) {
                        delete section[path];
                        removed = true;
                    }
                    if (section.frame && typeof section.frame === 'object' && path in section.frame) {
                        delete section.frame[path];
                        removed = true;
                    }
                    if (section.style && typeof section.style === 'object' && path in section.style) {
                        delete section.style[path];
                        removed = true;
                    }
                }
            }
        }
        return removed;
    }

    let current: any = obj;
    for (let i = 0; i < parts.length - 1; i++) {
        const part = parts[i];
        if (current == null || typeof current !== 'object') return false;
        current = current[part];
    }
    if (current && typeof current === 'object') {
        const lastPart = parts[parts.length - 1];
        if (lastPart in current) {
            delete current[lastPart];
            return true;
        }
    }
    return false;
};

export const cloneReportValue = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

export interface SmartReport {
    _id?: string;
    template: string | SmartReportTemplate;
    smartBatch: string;
    client: string;
    name?: string;
    status: 'pending' | 'generating' | 'generated' | 'failed' | 'sent';

    // PDF storage
    pdfUrl?: string;
    pdfSize?: number;
    pdfEngine?: 'pdfkit' | 'puppeteer';

    // Data snapshot
    dataSnapshot?: any;
    htmlSnapshot?: string;

    // Email tracking
    emailHistory?: ReportEmailDelivery[];

    generatedAt?: string;
    createdAt?: string;
    updatedAt?: string;
}

/** How the backend classified a node in the sample payload. */
export type DataNodeShape =
    | 'scalar'
    | 'status'
    | 'objectList'
    | 'scalarList'
    | 'flatObject'
    | 'nested'
    | 'blocks'
    | 'empty';

/**
 * One node of the sample payload, described by the backend.
 *
 * `suggestion` is a ready-to-insert section, which is what lets a user drop a data
 * node onto the page without typing a `dataPath` or naming columns by hand.
 */
export interface DataNode {
    path: string;
    key: string;
    label: string;
    shape: DataNodeShape;
    semantic?: 'plain' | 'status' | 'date' | 'amount' | 'boolean';
    sectionType: ReportSectionType;
    alternatives: ReportSectionType[];
    sample: string;
    count?: number;
    columns?: { key: string; label?: string }[];
    blockIds?: string[];
    suggestion: Partial<ReportSection> & { type: ReportSectionType };
    children?: DataNode[];
}

export interface DataIntrospection {
    nodes: DataNode[];
    batch: DataNode[];
    count: number;
    truncated: boolean;
}

/** What scanning an ID costs this account, in credits. */
export interface IdCheckPrice {
    readingCredits: number;
    creditsPerQuestion: number;
    totalCredits: number;
    questions: string[];
    isSandbox: boolean;
}

export interface IdCheckRequest {
    requestId: string;
    frontImage: string;
    backImage?: string;
    documentType?: string;
    questions: string[];
    expected: { documentNumber: string; fullName: string };
}

export type IdCheckVerdict =
    | 'matches'
    | 'not_authentic'
    | 'other_person'
    | 'other_name'
    | 'expired'
    | 'not_verified'
    | 'not_compared';

type IdCheckComparison = 'match' | 'mismatch' | 'not_compared';

/** Result of a scan. The whole number comes only here, to fill in the form: the server doesn't keep it. */
export interface IdCheckAnswer {
    id: string;
    status: 'done' | 'unreadable';
    document: {
        country: string | null;
        documentType: string | null;
        documentNumber: string | null;
        documentNumberMasked: string | null;
        fullName: string | null;
        expirationDate: string | null;
        isExpired: boolean;
    };
    authenticity: { result: 'passed' | 'failed' | 'unavailable' | 'not_requested'; questions: string[] };
    comparison: { number: IdCheckComparison; name: IdCheckComparison };
    verdict: IdCheckVerdict | null;
    totalCredits: number;
    isSandbox: boolean;
}

export interface SampleReportData {
    batchName?: string;
    rowIndex?: number;
    inputData?: Record<string, any>;
    results?: Record<string, any>;
    errors?: { step: number; message: string; code: string }[];
    /** Pre-composed Colombia vehicle report (optional; built at runtime when omitted). */
    report?: Record<string, any>;
    /** Batch steps so the PDF composer can match each result to its feature, same as Smart Batch. */
    steps?: {
        sequence: number;
        enabled?: boolean;
        featureCode?: string;
        appFeature?: { code?: string; name?: string; nameES?: string };
    }[];
    consultedAt?: string;
    /** Frozen when the sheet first paints the generation date; reused in PDF and email. */
    generatedAt?: string;
    /** Verification score block. Synthetic in the builder until a live run supplies one. */
    verificationScore?: VerificationScoreModel;
    processedAt?: string;
    startedAt?: string;
    createdAt?: string;
    /** Scan of the ID that went with this run, as the server stored it. */
    idCheck?: Record<string, unknown>;
}

@Injectable({
    providedIn: 'root',
})
export class SmartReportService {
    templates = signal<SmartReportTemplate[]>([]);
    private _themeStarters: Observable<ThemeStarterPayload[]> | null = null;
    private _scoreProfiles: Observable<ScoreProfileOption[]> | null = null;
    private _readyBlocks: { key: string; row: unknown; units: Observable<Record<string, string[]>> } | null = null;
    reports = signal<SmartReport[]>([]);
    isLoading = signal(false);
    /** Drops a template list that started before the latest save. */
    private _templateListEpoch = 0;

    constructor(private _httpClient: HttpClient) {}

    // ============================================
    // TEMPLATE METHODS
    // ============================================

    getTemplates(configId?: string, team?: string): Observable<SmartReportTemplate[]> {
        this.isLoading.set(true);
        const epoch = ++this._templateListEpoch;
        const params: Record<string, string> = {};
        if (configId) {
            params['batchConfiguration'] = configId;
        }
        if (team) {
            params['team'] = team;
        }
        return this._httpClient
            .get<{
                data: SmartReportTemplate[];
            }>(`${environment.apiUrl}/v2/smart-report-templates`, { params })
            .pipe(
                map((res) => res.data),
                tap({
                    next: (templates) => {
                        if (epoch !== this._templateListEpoch) return;
                        this.templates.set(templates);
                        this.isLoading.set(false);
                    },
                    error: () => {
                        if (epoch !== this._templateListEpoch) return;
                        this.isLoading.set(false);
                    },
                })
            );
    }

    getTemplate(id: string): Observable<SmartReportTemplate> {
        return this._httpClient
            .get<{
                data: SmartReportTemplate;
            }>(`${environment.apiUrl}/v2/smart-report-templates/${id}`)
            .pipe(map((res) => res.data));
    }

    /** Prepared sample for one endpoint. Does not execute the Data API. */
    getSimulatedResponse(
        code: string,
        availability: 'data' | 'empty' | 'missing' = 'data',
        listSize?: number
    ): Observable<{
        code: string;
        found: boolean;
        name?: string;
        country?: string;
        method?: string;
        url?: string;
        inputs?: unknown[];
        availability: 'data' | 'empty' | 'missing';
        outline?: unknown;
        sample: unknown;
    }> {
        return this._httpClient
            .get<{
                data: {
                    code: string;
                    found: boolean;
                    name?: string;
                    country?: string;
                    method?: string;
                    url?: string;
                    inputs?: unknown[];
                    availability: 'data' | 'empty' | 'missing';
                    outline?: unknown;
                    sample: unknown;
                };
            }>(
                `${environment.apiUrl}/v2/smart-report-templates/simulated-responses/${encodeURIComponent(code)}`,
                { params: { availability } }
            )
            .pipe(map((res) => res.data));
    }

    createTemplate(template: Partial<SmartReportTemplate>): Observable<SmartReportTemplate> {
        const payload = sanitizeTemplateForApi(template, 'create');
        const execute = (body: Partial<SmartReportTemplate>) =>
            this._httpClient.post<{
                data: SmartReportTemplate;
            }>(`${environment.apiUrl}/v2/smart-report-templates`, body);

        return execute(payload).pipe(
            catchError((err: any) => {
                if (err?.status === 400 || err?.status === 409) {
                    const disallowed = extractDisallowedFields(err);
                    if (disallowed.length > 0) {
                        const fallbackPayload = cloneReportValue(payload);
                        let modified = false;
                        for (const field of disallowed) {
                            if (omitDisallowedPath(fallbackPayload, field)) {
                                modified = true;
                            }
                        }
                        if (modified) {
                            return execute(fallbackPayload);
                        }
                    }
                }
                return throwError(() => err);
            }),
            map((res) => res.data),
            tap((newTemplate) => this._adoptTemplate(newTemplate))
        );
    }

    updateTemplate(
        id: string,
        template: Partial<SmartReportTemplate>
    ): Observable<SmartReportTemplate> {
        const payload = sanitizeTemplateForApi(template, 'update');
        const execute = (body: Partial<SmartReportTemplate>) =>
            this._httpClient.put<{
                data: SmartReportTemplate;
            }>(`${environment.apiUrl}/v2/smart-report-templates/${id}`, body);

        return execute(payload).pipe(
            catchError((err: any) => {
                if (err?.status === 400 || err?.status === 409) {
                    const disallowed = extractDisallowedFields(err);
                    if (disallowed.length > 0) {
                        const fallbackPayload = cloneReportValue(payload);
                        let modified = false;
                        for (const field of disallowed) {
                            if (omitDisallowedPath(fallbackPayload, field)) {
                                modified = true;
                            }
                        }
                        if (modified) {
                            return execute(fallbackPayload);
                        }
                    }
                }
                return throwError(() => err);
            }),
            map((res) => res.data),
            tap((updated) => this._adoptTemplate({ ...updated, _id: updated._id || id }))
        );
    }

    /** Keep a saved template in the list, ahead of any list request still in flight. */
    retainTemplate(template: SmartReportTemplate): void {
        this._adoptTemplate(template);
    }

    private _adoptTemplate(template: SmartReportTemplate): void {
        this._templateListEpoch += 1;
        const id = template._id;
        this.templates.update((list) => {
            if (!id) return [template, ...list];
            const index = list.findIndex((item) => item._id === id);
            if (index < 0) return [template, ...list];
            const current = list[index];
            const next = { ...current, ...template, name: template.name?.trim() || current.name };
            return list.map((item, itemIndex) => (itemIndex === index ? next : item));
        });
        this.isLoading.set(false);
    }

    deleteTemplate(id: string): Observable<any> {
        return this._httpClient
            .delete(`${environment.apiUrl}/v2/smart-report-templates/${id}`)
            .pipe(
                tap(() => {
                    this.templates.update((list) => list.filter((t) => t._id !== id));
                })
            );
    }

    generateLayout(options: {
        prompt: string;
        previewData: any;
        mode: 'create' | 'edit' | 'append';
        currentSections?: ReportSection[];
        selectedSection?: ReportSection | null;
    }): Observable<any> {
        return this._httpClient
            .post<{
                data: any;
            }>(`${environment.apiUrl}/v2/smart-report-templates/generate-layout`, options)
            .pipe(map((res) => res.data));
    }

    /**
     * Render the live preview through the same code path that produces the PDF.
     *
     * The template travels in the body so an unsaved draft can be previewed, and
     * the response is raw HTML for an iframe rather than a section view model.
     */
    getBrandingEntitlement(): Observable<WhiteLabelEntitlement> {
        return this._httpClient
            .get<{ data: WhiteLabelEntitlement }>(`${environment.apiUrl}/v2/smart-report-templates/branding-entitlement`)
            .pipe(map((res) => res.data));
    }

    /**
     * Render preview HTML plus optional white-label entitlement metadata in one call.
     */
    previewHtmlWithMeta(
        template: Partial<SmartReportTemplate>,
        sampleData: SampleReportData,
        options?: { preview?: boolean; language?: 'en' | 'es' | 'pt' }
    ): Observable<SystemReportPreview> {
        const clean = sanitizeTemplateForApi(template, 'create') as Record<string, unknown>;
        delete clean['scoreSettings'];
        const payload: Record<string, unknown> = {
            ...clean,
            ...(options?.language ? { language: options.language } : {}),
            sampleData: withoutBrowserVehicleReport(sampleData),
            ...(options?.preview === false ? { preview: false } : {}),
        };
        return this._httpClient
            .post<{ data: SystemReportPreview }>(
                `${environment.apiUrl}/v2/smart-report-templates/preview-html`,
                payload
            )
            .pipe(map((res) => res.data));
    }

    previewHtml(
        template: Partial<SmartReportTemplate>,
        sampleData: SampleReportData,
        options?: { preview?: boolean; language?: 'en' | 'es' | 'pt' }
    ): Observable<string> {
        const scoreSettings = template.scoreSettings
            ? { ...template.scoreSettings, format: template.scoreScale ?? template.scoreSettings.format }
            : null;
        // The builder stores `scoreSettings`. Preview sends `score`, `scoreProfile`
        // and `scoreScale` (`percent` by default). See report-score-api.adapter.ts.
        const clean = sanitizeTemplateForApi(template, 'create') as Record<string, unknown>;
        delete clean['scoreSettings'];
        const resolvedLocale =
            options?.language ??
            extractReportThemeConfig(template.reportTheme, template.themeTokens, scoreSettings, template.scoreScale)
                .tokens.locale;
        const payload: Record<string, unknown> = {
            ...clean,
            ...verificationRequestFields({
                theme: template.reportTheme,
                themeTokens: template.themeTokens,
                scoreSettings,
                structuredTheme: true,
            }),
            ...(resolvedLocale ? { language: resolvedLocale } : {}),
            sampleData: ensureVerificationSample(withoutBrowserVehicleReport(sampleData), scoreSettings, resolvedLocale),
            ...(options?.preview === false ? { preview: false } : {}),
        };
        const execute = (body: Record<string, unknown>) =>
            this._httpClient.post<{
                data: { html: string };
            }>(`${environment.apiUrl}/v2/smart-report-templates/preview-html`, body);

        return execute(payload).pipe(
            catchError((err: any) => {
                if (err?.status === 400 || err?.status === 409) {
                    const disallowed = extractDisallowedFields(err);
                    if (disallowed.length > 0) {
                        const fallbackPayload = cloneReportValue(payload);
                        let modified = false;
                        for (const field of disallowed) {
                            if (omitDisallowedPath(fallbackPayload, field)) {
                                modified = true;
                            }
                        }
                        if (modified) {
                            return execute(fallbackPayload);
                        }
                    }
                }
                return throwError(() => err);
            }),
            map((res) => res.data.html)
        );
    }

    /**
     * Spanish starters for the four report themes.
     * `GET /v2/smart-report-templates/theme-starters` (PR 760).
     * An empty list means the route is not deployed yet; the builder uses its local starter.
     */
    getThemeStarters(): Observable<ThemeStarterPayload[]> {
        if (!this._themeStarters) {
            this._themeStarters = this._httpClient.get<unknown>(`${environment.apiUrl}${THEME_STARTERS_PATH}`).pipe(
                map((body) => parseThemeStarters(body)),
                catchError(() => of([] as ThemeStarterPayload[])),
                shareReplay(1)
            );
        }
        return this._themeStarters;
    }

    /**
     * Profiles for the score dropdown. Falls back to `cabify_driver` when
     * `GET /v2/smart-report-templates/score-profiles` is missing or empty.
     */
    getScoreProfiles(): Observable<ScoreProfileOption[]> {
        if (!this._scoreProfiles) {
            this._scoreProfiles = this._httpClient.get<unknown>(`${environment.apiUrl}${SCORE_PROFILES_PATH}`).pipe(
                map((body) => {
                    const parsed = parseScoreProfiles(body);
                    return parsed.length ? parsed : FALLBACK_SCORE_PROFILES;
                }),
                catchError(() => of(FALLBACK_SCORE_PROFILES)),
                shareReplay(1)
            );
        }
        return this._scoreProfiles;
    }

    quoteIdCheck(): Observable<IdCheckPrice> {
        return this._httpClient
            .get<{ data: IdCheckPrice }>(`${environment.apiUrl}/v2/smart-reports/id-checks/price`)
            .pipe(map((res) => res.data));
    }

    /** Reads the photo of an ID and charges for it. Repeating a `requestId` never charges twice. */
    runIdCheck(request: IdCheckRequest): Observable<IdCheckAnswer> {
        return this._httpClient
            .post<{ data: IdCheckAnswer }>(`${environment.apiUrl}/v2/smart-reports/id-checks`, request)
            .pipe(map((res) => res.data));
    }

    /**
     * Pieces of the ready-made blocks of a sheet, by section id, as the PDF prints them.
     * Every preview of the same sheet and row shares one answer, already cleaned.
     */
    readyBlocks(request: ReadyBlocksRequest): Observable<Record<string, string[]>> {
        const key = readyBlocksLookKey(request);
        const cached = this._readyBlocks;
        if (cached && cached.key === key && cached.row === request.sampleData) return cached.units;
        const units = this._httpClient
            .post<{ data: { blocks: unknown } }>(`${environment.apiUrl}/v2/smart-report-templates/ready-blocks`, {
                ...request,
                sampleData: withoutBrowserVehicleReport(request.sampleData),
            })
            .pipe(
                map((res) => sanitizeReadyBlockUnits(res.data?.blocks)),
                catchError((error) => {
                    if (this._readyBlocks?.units === units) this._readyBlocks = null;
                    return throwError(() => error);
                }),
                shareReplay(1)
            );
        this._readyBlocks = { key, row: request.sampleData, units };
        return units;
    }

    /**
     * Describe a sample payload so the builder can offer a data palette instead of
     * asking the user to type dot paths.
     */
    introspect(sampleData: SampleReportData): Observable<DataIntrospection> {
        return this._httpClient
            .post<{
                data: DataIntrospection;
            }>(`${environment.apiUrl}/v2/smart-report-templates/introspect`, { sampleData })
            .pipe(map((res) => res.data));
    }

    sendTemplateSample(
        id: string,
        options: {
            recipients: string[];
            subject?: string;
            language?: 'en' | 'es';
            sampleData: SampleReportData;
            printHtml?: string;
        } & VerificationRequestInput
    ): Observable<{
        success: boolean;
        message: string;
        messageId?: string;
        error?: string;
        delivery?: ReportEmailDelivery;
    }> {
        return this._httpClient.post<{
            success: boolean;
            message: string;
            messageId?: string;
            error?: string;
            delivery?: ReportEmailDelivery;
        }>(`${environment.apiUrl}/v2/smart-report-templates/${id}/send-sample`, {
            recipients: options.recipients,
            subject: options.subject,
            language: options.language,
            printHtml: options.printHtml,
            sampleData: ensureVerificationSample(
                withoutBrowserVehicleReport(options.sampleData),
                options.scoreSettings,
                extractReportThemeConfig(options.theme, options.themeTokens, options.scoreSettings).tokens.locale
            ),
            ...verificationRequestFields(options),
        });
    }

    /**
     * Generate the same Puppeteer sample PDF as `sendTemplateSample` but receive
     * the file directly (no email) so the user can preview it locally.
     */
    downloadTemplateSample(
        id: string,
        body: { sampleData: SampleReportData; printHtml?: string; language?: 'en' | 'es' | 'pt' } & VerificationRequestInput
    ): Observable<Blob> {
        const resolvedLocale =
            body.language ??
            extractReportThemeConfig(body.theme, body.themeTokens, body.scoreSettings).tokens.locale;
        return this._httpClient.post(
            `${environment.apiUrl}/v2/smart-report-templates/${id}/download-sample`,
            {
                printHtml: body.printHtml,
                ...(resolvedLocale ? { language: resolvedLocale } : {}),
                sampleData: ensureVerificationSample(withoutBrowserVehicleReport(body.sampleData), body.scoreSettings, resolvedLocale),
                ...verificationRequestFields(body),
            },
            { responseType: 'blob' }
        );
    }

    // ============================================
    // REPORT METHODS
    // ============================================

    getReports(batchId?: string): Observable<SmartReport[]> {
        let params = {};
        if (batchId) {
            params = { smartBatch: batchId };
        }
        return this._httpClient
            .get<{ data: SmartReport[] }>(`${environment.apiUrl}/v2/smart-reports`, { params })
            .pipe(
                map((res) => res.data),
                tap((reports) => this.reports.set(reports))
            );
    }

    /**
     * Reports generated from a template, newest first.
     *
     * Unlike `getReports`, this does not replace the shared `reports` signal: the
     * builder's Deliver step asks about one template while a batch view may be
     * showing another batch's reports.
     */
    getReportsByTemplate(templateId: string): Observable<SmartReport[]> {
        return this._httpClient
            .get<{ data: SmartReport[] }>(`${environment.apiUrl}/v2/smart-reports`, {
                params: { template: templateId, sort: '-createdAt', limit: 200 },
            })
            .pipe(map((res) => res.data ?? []));
    }

    getReport(id: string): Observable<SmartReport> {
        return this._httpClient
            .get<{ data: SmartReport }>(`${environment.apiUrl}/v2/smart-reports/${id}`)
            .pipe(map((res) => res.data));
    }

    createReport(report: {
        template: string;
        smartBatch: string;
        name?: string;
    }): Observable<SmartReport> {
        return this._httpClient
            .post<{ data: SmartReport }>(`${environment.apiUrl}/v2/smart-reports`, report)
            .pipe(
                map((res) => res.data),
                tap((newReport) => {
                    this.reports.update((list) => [newReport, ...list]);
                })
            );
    }

    generateReport(
        id: string,
        options?: {
            engine?: 'pdfkit' | 'puppeteer';
            rowIndex?: number;
            printHtml?: string;
            language?: 'en' | 'es' | 'pt';
        } & VerificationRequestInput
    ): Observable<{ data: SmartReport; pdf: { buffer: string; size: number } }> {
        const body: Record<string, unknown> = { ...verificationRequestFields(options ?? {}) };
        if (options?.engine) body['engine'] = options.engine;
        if (options?.rowIndex != null) body['rowIndex'] = options.rowIndex;
        if (options?.printHtml) body['printHtml'] = options.printHtml;
        if (options?.language) body['language'] = options.language;
        return this._httpClient.post<{
            data: SmartReport;
            pdf: { buffer: string; size: number };
        }>(
            `${environment.apiUrl}/v2/smart-reports/${id}/generate`,
            Object.keys(body).length ? body : {}
        );
    }

    sendReportEmail(
        id: string,
        options: {
            recipients: string[];
            subject?: string;
            language?: 'en' | 'es';
            rowIndex?: number;
            sendAll?: boolean;
            engine?: 'pdfkit' | 'puppeteer';
            printHtml?: string;
            pdfBase64?: string;
            pdfFiles?: { filename: string; pdfBase64: string }[];
        }
    ): Observable<{ success: boolean; messageId?: string; error?: string }> {
        return this._httpClient.post<{
            success: boolean;
            messageId?: string;
            error?: string;
        }>(`${environment.apiUrl}/v2/smart-reports/${id}/send-email`, options);
    }

    getReportDownloadUrl(id: string): string {
        return `${environment.apiUrl}/v2/smart-reports/${id}/download`;
    }

    /**
     * Download report PDF as blob (includes auth header).
     * Use this instead of getReportDownloadUrl + window.open for protected endpoints.
     */
    downloadReport(id: string, rowIndex?: number): Observable<Blob> {
        return this._httpClient.get(`${environment.apiUrl}/v2/smart-reports/${id}/download`, {
            responseType: 'blob',
            ...(rowIndex != null ? { params: { rowIndex: String(rowIndex) } } : {}),
        });
    }

    createSignedLink(
        id: string,
        options?: { ttlSeconds?: number; rowIndex?: number }
    ): Observable<{
        reportId: string;
        url: string;
        relativeUrl: string;
        expiresAt: string;
        ttlSeconds: number;
        rowIndex?: number | null;
    }> {
        return this._httpClient
            .post<{
                data: {
                    reportId: string;
                    url: string;
                    relativeUrl: string;
                    expiresAt: string;
                    ttlSeconds: number;
                    rowIndex?: number | null;
                };
            }>(`${environment.apiUrl}/v2/smart-reports/${id}/signed-link`, options ?? {})
            .pipe(map((res) => res?.data));
    }
}
