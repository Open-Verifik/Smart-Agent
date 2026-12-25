import DOMPurify from 'dompurify';
import type { ReportSection, ReportSectionFrame, SampleReportData, SmartReportTemplate } from './smart-report.service';

/**
 * Ready-made blocks of the Advanced builder. The server draws them, for the sheet and for the PDF,
 * so nothing here decides what a block says: this file names the blocks, asks for their pieces and
 * keeps what comes back to the few tags and attributes the server uses.
 */

export const READY_BLOCK_TYPE = 'readyBlock' as const;
export const READY_BLOCK_KINDS = ['findings', 'score', 'themeCards', 'sourceTables', 'idCheck', 'verification'] as const;
export type ReadyBlockKind = (typeof READY_BLOCK_KINDS)[number];

export interface ReadyBlockTool {
    kind: ReadyBlockKind;
    icon: string;
    labelKey: string;
    width: number;
    height: number;
}

export const READY_BLOCK_TOOLS: ReadyBlockTool[] = [
    { kind: 'findings', icon: 'fact_check', labelKey: 'readyBlocks.kind.findings', width: 714, height: 170 },
    { kind: 'score', icon: 'speed', labelKey: 'readyBlocks.kind.score', width: 300, height: 120 },
    { kind: 'themeCards', icon: 'dashboard', labelKey: 'readyBlocks.kind.themeCards', width: 714, height: 140 },
    { kind: 'sourceTables', icon: 'table_rows', labelKey: 'readyBlocks.kind.sourceTables', width: 714, height: 320 },
    { kind: 'idCheck', icon: 'badge', labelKey: 'readyBlocks.kind.idCheck', width: 714, height: 130 },
    { kind: 'verification', icon: 'qr_code_2', labelKey: 'readyBlocks.kind.verification', width: 400, height: 120 },
];

export type ReadyBlockFlag = 'showTitle' | 'showDetails' | 'showMeaning' | 'showQr';

/** The switches each block has. A switch that is not stored is on. */
export const READY_BLOCK_FLAGS: Record<ReadyBlockKind, ReadyBlockFlag[]> = {
    findings: ['showTitle', 'showMeaning'],
    score: ['showTitle'],
    themeCards: ['showTitle'],
    sourceTables: ['showTitle', 'showDetails'],
    idCheck: ['showTitle', 'showDetails'],
    verification: ['showQr'],
};

export function readyBlockKind(section: Pick<ReportSection, 'type' | 'config'> | null | undefined): ReadyBlockKind | null {
    if (section?.type !== READY_BLOCK_TYPE) return null;
    const kind = section.config?.['block'];
    return READY_BLOCK_KINDS.includes(kind as ReadyBlockKind) ? (kind as ReadyBlockKind) : null;
}

export function isReadyBlock(section: Pick<ReportSection, 'type' | 'config'> | null | undefined): boolean {
    return readyBlockKind(section) !== null;
}

export function hasReadyBlocks(sections: ReportSection[] | null | undefined): boolean {
    return (sections ?? []).some(isReadyBlock);
}

/** Ids travel inside a comment in the sheet sent to print, so they keep to letters, digits, `_` and `-`. */
const SAFE_ID = /^[A-Za-z0-9_-]{1,120}$/;
const UNSAFE_OBJECT_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

export function newReadyBlockId(kind: ReadyBlockKind, seed: number = Date.now()): string {
    return `bloque-${kind}-${seed}-${Math.random().toString(36).slice(2, 7)}`;
}

export function newReadyBlockSection(kind: ReadyBlockKind, frame: ReportSectionFrame, order: number): ReportSection {
    return {
        id: newReadyBlockId(kind),
        type: READY_BLOCK_TYPE,
        order,
        config: { block: kind },
        frame,
    };
}

const SHEET_MARGIN = 40;
const BLOCK_GAP = 24;
const FOOTER_SPACE = 80;

/**
 * Where a new block goes: under what the last sheet already has, so a report reads in the order its
 * blocks were added. A block that doesn't fit opens the next sheet.
 * @param logoBottom lowest point of the logo on the first sheet, or 0
 */
export function nextReadyBlockFrame(
    frames: (ReportSectionFrame | null | undefined)[],
    size: { width: number; height: number },
    paper: { width: number; height: number },
    logoBottom = 0
): ReportSectionFrame {
    const placed = frames.filter((frame): frame is ReportSectionFrame => frame != null);
    const page = placed.reduce((last, frame) => Math.max(last, frame.page ?? 0), 0);
    const bottoms = placed
        .filter((frame) => (frame.page ?? 0) === page)
        .map((frame) => (Number(frame.y) || 0) + (Number(frame.height) || 0));
    if (page === 0 && logoBottom > 0) bottoms.push(logoBottom);
    const y = bottoms.length ? Math.round(Math.max(...bottoms)) + BLOCK_GAP : SHEET_MARGIN;
    const fits = !bottoms.length || y + size.height <= paper.height - FOOTER_SPACE;
    const x = Math.max(0, Math.min(SHEET_MARGIN, Math.round((paper.width - size.width) / 2)));
    return { page: fits ? page : page + 1, x, y: fits ? y : SHEET_MARGIN, ...size };
}

// ---------- asking the server ----------

export interface ReadyBlocksRequest {
    sections: Pick<ReportSection, 'id' | 'type' | 'order' | 'config' | 'style'>[];
    primaryColor?: string;
    pageBackgroundColor?: string;
    endpointDesign?: SmartReportTemplate['endpointDesign'];
    presetSteps?: SmartReportTemplate['presetSteps'];
    sampleData: SampleReportData;
    locale: 'es' | 'en';
}

const STYLE_KEYS = ['backgroundColor', 'color', 'fontFamily', 'fontSize', 'borderRadius'] as const;

function blockStyle(style: ReportSection['style']): ReportSection['style'] {
    const picked: Record<string, unknown> = {};
    for (const key of STYLE_KEYS) {
        if (style?.[key] !== undefined && style[key] !== null) picked[key] = style[key];
    }
    return picked as ReportSection['style'];
}

/** What the server needs to draw the blocks of a sheet, or null when the sheet has none. */
export function readyBlocksRequest(
    template: Partial<SmartReportTemplate> | null | undefined,
    data: Record<string, unknown> | null | undefined,
    look: { primaryColor?: string | null; pageBackgroundColor?: string | null; locale?: string | null }
): ReadyBlocksRequest | null {
    const sections = (template?.sections ?? []).filter(isReadyBlock);
    if (!sections.length) return null;
    return {
        sections: sections.map(({ id, type, config, style }, order) => ({ id, type, order, config, style: blockStyle(style) })),
        ...(look.primaryColor ? { primaryColor: look.primaryColor } : {}),
        ...(look.pageBackgroundColor ? { pageBackgroundColor: look.pageBackgroundColor } : {}),
        ...(template?.endpointDesign ? { endpointDesign: template.endpointDesign } : {}),
        ...(template?.presetSteps?.length ? { presetSteps: template.presetSteps } : {}),
        // The same object as the sheet's row, so previews of one row share one answer.
        sampleData: (data ?? {}) as SampleReportData,
        locale: look.locale === 'en' ? 'en' : 'es',
    };
}

/** Changes only when the look or the options of a block change. The row is told apart by identity. */
export function readyBlocksLookKey(request: ReadyBlocksRequest): string {
    const { sampleData: _row, ...look } = request;
    return JSON.stringify(look);
}

// ---------- what comes back ----------

const TAGS = ['div', 'span', 'svg', 'path'];
const ATTRIBUTES = [
    'style',
    'class',
    'data-flow-row',
    'data-repeat-item',
    'viewBox',
    'd',
    'fill',
    'stroke',
    'stroke-width',
    'stroke-linecap',
    'stroke-dasharray',
    'shape-rendering',
];
/** A style that loads something, runs something or leaves the block is dropped whole. */
const UNSAFE_STYLE = /url\s*\(|expression\s*\(|@import|javascript:|behavior\s*:|-moz-binding|position\s*:\s*(fixed|absolute|sticky)|[<>\\]/i;

function dropUnsafeAttributes(root: ParentNode): void {
    root.querySelectorAll('*').forEach((node) => {
        const style = node.getAttribute('style');
        if (style && UNSAFE_STYLE.test(style)) node.removeAttribute('style');
        const name = node.getAttribute('class');
        if (name && name !== 'repeat-item') node.removeAttribute('class');
    });
}

/**
 * One piece of a block, kept to the tags and attributes the server draws with.
 * Returns '' where no document exists to check it against.
 */
export function sanitizeReadyBlockHtml(html: string): string {
    if (!html || typeof document === 'undefined') return '';
    const clean = DOMPurify.sanitize(html, {
        ALLOWED_TAGS: TAGS,
        ALLOWED_ATTR: ATTRIBUTES,
        ALLOW_DATA_ATTR: false,
        ALLOW_ARIA_ATTR: false,
        ALLOW_UNKNOWN_PROTOCOLS: false,
        RETURN_DOM_FRAGMENT: true,
    }) as unknown as DocumentFragment;
    dropUnsafeAttributes(clean);
    const holder = document.createElement('div');
    holder.appendChild(clean);
    return holder.innerHTML;
}

export function sanitizeReadyBlockUnits(blocks: unknown): Record<string, string[]> {
    if (!blocks || typeof blocks !== 'object') return {};
    const units: Record<string, string[]> = {};
    for (const [id, pieces] of Object.entries(blocks as Record<string, unknown>)) {
        if (!SAFE_ID.test(id) || UNSAFE_OBJECT_KEYS.has(id) || !Array.isArray(pieces)) continue;
        units[id] = pieces.filter((piece): piece is string => typeof piece === 'string').map(sanitizeReadyBlockHtml).filter(Boolean);
    }
    return units;
}

/** Own-property lookup so ids like `toString` or `constructor` never resolve to Object.prototype members. */
export function readyBlockUnitsFor(blocks: Record<string, string[]> | null | undefined, id: string): string[] | undefined {
    if (!blocks || !Object.prototype.hasOwnProperty.call(blocks, id)) return undefined;
    const units = blocks[id];
    return Array.isArray(units) ? units : undefined;
}

/** The pieces of a block that one sheet shows. */
export function readyBlockWindow<T>(units: T[], window: { start: number; end: number } | null): T[] {
    return window ? units.slice(window.start, window.end) : units;
}

// ---------- the sheet sent to print ----------

/**
 * Marks where a block goes in the sheet sent to print. The server writes the block there again,
 * from the stored report, so what the browser drew is not what gets printed.
 */
export function readyBlockPrintMarker(id: string, window: { start: number; end: number } | null, count: number): string | null {
    if (!SAFE_ID.test(id) || !Number.isInteger(count) || count < 0) return null;
    const from = window ? Math.max(0, window.start) : 0;
    const to = window ? Math.max(from, window.end) : -1;
    return `<!--ready-block:${id}:${from}:${to}:${count}--><!--/ready-block-->`;
}

/** Swaps every drawn block of a cloned sheet for its marker. False when a block cannot be marked. */
export function markReadyBlocksForPrint(sheet: ParentNode): boolean {
    let complete = true;
    sheet.querySelectorAll('[data-ready-block]').forEach((node) => {
        const host = node as HTMLElement;
        const from = Number(host.getAttribute('data-ready-from'));
        const to = Number(host.getAttribute('data-ready-to'));
        const window = to >= 0 ? { start: from, end: to } : null;
        const marker = readyBlockPrintMarker(host.getAttribute('data-ready-block') ?? '', window, Number(host.getAttribute('data-ready-count')));
        if (!marker) {
            complete = false;
            return;
        }
        host.removeAttribute('style');
        host.innerHTML = marker;
    });
    return complete;
}
