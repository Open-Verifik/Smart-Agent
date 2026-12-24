/**
 * SVG icons placed on the report sheet.
 *
 * The section stores a cleaned, standalone `<svg>` string. Color is applied when
 * rendering, so the same markup can be recolored without fetching it again. The
 * backend has its own copy of the cleaning and coloring rules for the PDF.
 */

import DOMPurify from 'dompurify';

export interface ReportIconSet {
    id: string;
    labelKey: string;
    url: string;
}

export interface ReportIconChoice {
    /** `set:name` for built-in icons, `prefix:name` for Iconify, `upload:file` for files. */
    name: string;
    svg: string;
}

/** Sprite files already shipped with the app (see `IconsService`). */
export const REPORT_ICON_SETS: ReportIconSet[] = [
    { id: 'mat_solid', labelKey: 'reportIcons.setMaterialSolid', url: 'icons/material-solid.svg' },
    { id: 'mat_outline', labelKey: 'reportIcons.setMaterialOutline', url: 'icons/material-outline.svg' },
    { id: 'heroicons_outline', labelKey: 'reportIcons.setHeroOutline', url: 'icons/heroicons-outline.svg' },
    { id: 'heroicons_solid', labelKey: 'reportIcons.setHeroSolid', url: 'icons/heroicons-solid.svg' },
    { id: 'feather', labelKey: 'reportIcons.setFeather', url: 'icons/feather.svg' },
];

export const ICONIFY_API = 'https://api.iconify.design';

/** Stored markup larger than this is refused; it keeps the template document small. */
export const REPORT_ICON_MAX_LENGTH = 60_000;

const SVG_NS = 'http://www.w3.org/2000/svg';

const ALLOWED_SVG_TAGS = new Set([
    'svg',
    'g',
    'path',
    'circle',
    'ellipse',
    'rect',
    'line',
    'polyline',
    'polygon',
    'defs',
    'clippath',
    'mask',
    'lineargradient',
    'radialgradient',
    'stop',
    'symbol',
    'use',
    'title',
    'desc',
    'pattern',
    'filter',
    'fegaussianblur',
    'feoffset',
    'feblend',
    'fecolormatrix',
    'fecomposite',
    'feflood',
    'femerge',
    'femergenode',
    'fedropshadow',
    'text',
    'tspan',
]);

const ALLOWED_SVG_ATTRS = new Set([
    'viewbox',
    'xmlns',
    'xmlns:xlink',
    'width',
    'height',
    'x',
    'y',
    'x1',
    'y1',
    'x2',
    'y2',
    'cx',
    'cy',
    'r',
    'rx',
    'ry',
    'dx',
    'dy',
    'd',
    'points',
    'fill',
    'fill-opacity',
    'fill-rule',
    'stroke',
    'stroke-width',
    'stroke-linecap',
    'stroke-linejoin',
    'stroke-miterlimit',
    'stroke-dasharray',
    'stroke-dashoffset',
    'stroke-opacity',
    'opacity',
    'transform',
    'preserveaspectratio',
    'clip-path',
    'clip-rule',
    'mask',
    'id',
    'class',
    'offset',
    'stop-color',
    'stop-opacity',
    'gradientunits',
    'gradienttransform',
    'spreadmethod',
    'fx',
    'fy',
    'fr',
    'href',
    'xlink:href',
    'color',
    'vector-effect',
    'paint-order',
    'shape-rendering',
    'filter',
    'stddeviation',
    'in',
    'in2',
    'result',
    'mode',
    'operator',
    'type',
    'values',
    'flood-color',
    'flood-opacity',
    'font-family',
    'font-size',
    'font-weight',
    'text-anchor',
    'dominant-baseline',
    'letter-spacing',
    'role',
    'aria-label',
    'aria-hidden',
    'focusable',
    'patternunits',
    'patterntransform',
    'maskunits',
    'clippathunits',
]);

const COLOR_PATTERN = /^(#[0-9a-f]{3,8}|rgba?\([\d\s.,%]+\)|hsla?\([\d\s.,%deg]+\)|[a-z]{3,20})$/i;

/** A CSS color that is safe to write into an SVG attribute. */
export function safeIconColor(value: string | null | undefined, fallback = '#111827'): string {
    const color = String(value ?? '').trim();

    return COLOR_PATTERN.test(color) ? color : fallback;
}

const _isSafeHref = (value: string): boolean => {
    const href = value.trim().toLowerCase();

    return /^#[a-z0-9_-]+$/i.test(href);
};

const _decodeCssEscapes = (value: string): string =>
    value.replace(/\\([0-9a-fA-F]{1,6})\s?|\\(.)/g, (_match, hex: string, ch: string) => {
        if (hex) {
            const code = parseInt(hex, 16);
            return Number.isFinite(code) ? String.fromCodePoint(code) : '';
        }
        return ch || '';
    });

const _cleanStyleText = (value: string): string => {
    if (!value || value.includes('\\')) return '';
    const decoded = _decodeCssEscapes(value);
    if (/@import|expression\s*\(|javascript\s*:|vbscript\s*:|image-set\s*\(|-webkit-image-set\s*\(|url\s*\(/i.test(decoded)) {
        return '';
    }
    return decoded
        .replace(/@import[^;]*;?/gi, '')
        .replace(/expression\s*\(/gi, '')
        .replace(/javascript\s*:/gi, '')
        .replace(/vbscript\s*:/gi, '');
};

/**
 * Parse any SVG text, drop anything that can run code or load remote content, and
 * return a standalone `<svg>` that fills its box. Ids and classes get a unique
 * prefix so two icons on the same sheet cannot restyle each other.
 */
const _safeSvgAttribute = (name: string, value: string): string | null => {
    const attr = name.toLowerCase();
    if (attr.startsWith('on') || !ALLOWED_SVG_ATTRS.has(attr)) return null;
    if ((attr === 'href' || attr === 'xlink:href') && !_isSafeHref(value)) return null;
    if (attr === 'style') {
        const cleaned = _cleanStyleText(value);
        return cleaned || null;
    }
    return value;
};

/** Rebuild a fresh SVG tree so parsed attacker markup is never reused as HTML. */
const _rebuildAllowedSvg = (source: Element, doc: Document): Element | null => {
    const tag = source.nodeName.toLowerCase();
    if (!ALLOWED_SVG_TAGS.has(tag)) return null;

    const clean = doc.createElementNS(SVG_NS, tag);
    for (const attribute of Array.from(source.attributes)) {
        const value = _safeSvgAttribute(attribute.name, attribute.value);
        if (value == null) continue;
        clean.setAttribute(attribute.name, value);
    }
    for (const child of Array.from(source.childNodes)) {
        if (child.nodeType === Node.TEXT_NODE) {
            clean.appendChild(doc.createTextNode(child.textContent ?? ''));
            continue;
        }
        if (child.nodeType !== Node.ELEMENT_NODE) continue;
        const rebuilt = _rebuildAllowedSvg(child as Element, doc);
        if (rebuilt) clean.appendChild(rebuilt);
    }
    return clean;
};

export function sanitizeIconSvg(raw: string): string | null {
    if (!raw || typeof DOMParser === 'undefined' || typeof document === 'undefined') return null;

    // DOMPurify is a recognized HTML/SVG sanitizer; the allowlist rebuild below
    // then drops anything still outside the report icon policy.
    const purified = DOMPurify.sanitize(raw, {
        USE_PROFILES: { svg: true, svgFilters: true },
        FORBID_TAGS: ['style', 'script', 'foreignObject'],
        FORBID_ATTR: ['style'],
    });
    if (!purified) return null;

    // Parse as XML, not HTML, then copy only allowlisted nodes into a new tree.
    const parsed = new DOMParser().parseFromString(purified, 'application/xml');
    const root = parsed.documentElement;

    if (!root || root.nodeName.toLowerCase() !== 'svg' || parsed.getElementsByTagName('parsererror').length) {
        return null;
    }

    const rebuilt = _rebuildAllowedSvg(root, document.implementation.createDocument(SVG_NS, 'svg', null));
    if (!rebuilt || rebuilt.nodeName.toLowerCase() !== 'svg' || rebuilt.children.length === 0) return null;

    const prefix = `i${Math.random().toString(36).slice(2, 8)}-`;
    let markup = new XMLSerializer().serializeToString(_standalone(rebuilt));

    markup = _prefixReferences(markup, prefix);

    return markup.length <= REPORT_ICON_MAX_LENGTH ? markup : null;
}

/** Root `<svg>` that scales to its box and keeps the drawing's own coordinates. */
function _standalone(root: Element): Element {
    const svg = root.cloneNode(true) as Element;

    if (!svg.getAttribute('viewBox')) {
        const width = parseFloat(svg.getAttribute('width') ?? '');
        const height = parseFloat(svg.getAttribute('height') ?? '');

        svg.setAttribute('viewBox', `0 0 ${width > 0 ? width : 24} ${height > 0 ? height : 24}`);
    }

    for (const name of ['width', 'height', 'x', 'y', 'id', 'class', 'style', 'aria-hidden']) {
        svg.removeAttribute(name);
    }

    svg.setAttribute('xmlns', SVG_NS);
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

    return svg;
}

function _prefixReferences(markup: string, prefix: string): string {
    return markup
        .replace(/\sid="([^"]+)"/g, (_m, id) => ` id="${prefix}${id}"`)
        .replace(/url\(\s*#([^)\s]+)\s*\)/g, (_m, id) => `url(#${prefix}${id})`)
        .replace(/(\s(?:xlink:)?href)="#([^"]+)"/g, (_m, attr, id) => `${attr}="#${prefix}${id}"`)
        .replace(/\sclass="([^"]+)"/g, (_m, names: string) =>
            ` class="${names
                .split(/\s+/)
                .filter(Boolean)
                .map((name) => `${prefix}${name}`)
                .join(' ')}"`
        )
        .replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/g, (_m, open, css: string, close) =>
            `${open}${css.replace(/\.(-?[_a-zA-Z][\w-]*)/g, `.${prefix}$1`)}${close}`
        );
}

/**
 * One-color icons take the chosen color on every painted fill and stroke.
 * `keepColors` leaves multicolor artwork (logos, flags) untouched.
 */
export function colorIconSvg(svg: string, color: string, keepColors = false): string {
    if (!svg || keepColors) return svg;

    const paint = safeIconColor(color);
    const unpainted = (value: string) => /^(none|transparent)$/i.test(value.trim());

    return svg
        .replace(/(\s(?:fill|stroke))\s*=\s*"([^"]*)"/gi, (match, attr, value) =>
            unpainted(value) ? match : `${attr}="${paint}"`
        )
        .replace(/((?:^|[;{\s"])(?:fill|stroke))\s*:\s*([^;"}]+)/gi, (match, prop, value) =>
            unpainted(value) ? match : `${prop}:${paint}`
        )
        .replace(/<svg\b([^>]*)>/i, (match, attrs: string) =>
            /\sfill\s*=/.test(attrs) ? match : `<svg${attrs} fill="${paint}">`
        );
}

const _spriteCache = new Map<string, Promise<Document>>();

function _loadSprite(set: ReportIconSet): Promise<Document> {
    let pending = _spriteCache.get(set.id);

    if (!pending) {
        pending = fetch(set.url)
            .then((response) => {
                if (!response.ok) throw new Error(`icons ${response.status}`);
                return response.text();
            })
            .then((text) => new DOMParser().parseFromString(text, 'image/svg+xml'));
        pending.catch(() => _spriteCache.delete(set.id));
        _spriteCache.set(set.id, pending);
    }

    return pending;
}

/** Icon ids inside a built-in sprite, in file order. */
export async function listSpriteIcons(set: ReportIconSet): Promise<string[]> {
    const doc = await _loadSprite(set);

    return Array.from(doc.querySelectorAll('symbol[id], defs > svg[id]'))
        .map((node) => node.getAttribute('id') || '')
        .filter(Boolean);
}

/** Standalone, unsanitized SVG for one sprite entry. */
export async function spriteIconSvg(set: ReportIconSet, id: string): Promise<string | null> {
    const doc = await _loadSprite(set);
    const node = Array.from(doc.querySelectorAll('symbol[id], defs > svg[id]')).find(
        (item) => item.getAttribute('id') === id
    );

    if (!node) return null;

    const svg = doc.createElementNS(SVG_NS, 'svg');

    for (const attribute of Array.from(node.attributes)) {
        if (attribute.name !== 'id') svg.setAttribute(attribute.name, attribute.value);
    }

    svg.innerHTML = node.innerHTML;

    const rawSvg = new XMLSerializer().serializeToString(svg);
    return sanitizeIconSvg(rawSvg);
}

/** Iconify search. Results are `prefix:name` ids. */
export async function searchIconify(query: string, limit = 96, prefixes?: string): Promise<string[]> {
    const term = query.trim();

    if (!term) return [];

    const scope = prefixes ? `&prefixes=${encodeURIComponent(prefixes)}` : '';
    const response = await fetch(`${ICONIFY_API}/search?query=${encodeURIComponent(term)}&limit=${limit}${scope}`);

    if (!response.ok) throw new Error(`iconify ${response.status}`);

    const body = (await response.json()) as { icons?: string[] };

    return Array.isArray(body.icons) ? body.icons : [];
}

export function iconifyPreviewUrl(id: string): string {
    const [prefix, name] = id.split(':');

    return `${ICONIFY_API}/${encodeURIComponent(prefix)}/${encodeURIComponent(name)}.svg`;
}

export async function iconifySvg(id: string): Promise<string | null> {
    const response = await fetch(iconifyPreviewUrl(id));

    return response.ok ? response.text() : null;
}
