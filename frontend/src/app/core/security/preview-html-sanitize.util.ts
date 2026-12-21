import DOMPurify from 'dompurify';
import type { Config } from 'dompurify';

/**
 * Full HTML documents rendered in sandboxed iframe `srcdoc` previews.
 * DOMPurify is the recognized sanitizer barrier. The DOM walk then keeps
 * legitimate `<style>`, stylesheet links, and layout while dropping scripts,
 * event handlers, and non-allowlisted URLs.
 */
const PREVIEW_PURIFY_CONFIG: Config = {
    WHOLE_DOCUMENT: true,
    ADD_TAGS: ['link', 'meta'],
    ADD_ATTR: ['charset', 'http-equiv', 'content'],
    ALLOW_DATA_ATTR: true,
    FORBID_TAGS: ['script', 'iframe', 'object', 'embed', 'base', 'frame', 'frameset', 'applet'],
};

const NAVIGATION_PROTOCOLS = new Set(['http:', 'https:', 'mailto:', 'tel:']);
const HTTP_PROTOCOLS = new Set(['http:', 'https:']);
const SAFE_IMAGE_MIMES = new Set(['png', 'jpeg', 'jpg', 'gif', 'webp', 'svg+xml']);
const DROP_TAGS = new Set([
    'script',
    'iframe',
    'object',
    'embed',
    'frame',
    'frameset',
    'applet',
    'base',
    'noscript',
]);

const URL_BASE = 'https://app.verifik.co';

const stripControls = (value: string): string => {
    let out = '';
    for (const ch of value) {
        const code = ch.charCodeAt(0);
        if (code <= 32 || code === 127) continue;
        out += ch;
    }
    return out;
};

const isProtocolRelative = (value: string): boolean => {
    if (value.length < 2) return false;
    const first = value[0];
    const second = value[1];
    return (first === '/' || first === '\\') && (second === '/' || second === '\\');
};

const parsedUrl = (value: string): URL | null => {
    const normalized = stripControls(value).trim();
    if (!normalized || isProtocolRelative(normalized)) return null;
    try {
        return new URL(normalized, URL_BASE);
    } catch {
        return null;
    }
};

const protocolOf = (value: string): string | null =>
    parsedUrl(value)?.protocol.toLowerCase() ?? null;

const isSafeDataImage = (value: string): boolean => {
    const lower = stripControls(value).trim().toLowerCase();
    if (!lower.startsWith('data:image/')) return false;
    const rest = lower.slice('data:image/'.length);
    const mimeEnd = rest.search(/[;,]/);
    const mime = (mimeEnd === -1 ? rest : rest.slice(0, mimeEnd)).trim();
    return SAFE_IMAGE_MIMES.has(mime);
};

const isSafeDataFont = (value: string): boolean => {
    const lower = stripControls(value).trim().toLowerCase();
    return (
        lower.startsWith('data:font/') ||
        lower.startsWith('data:application/font-woff') ||
        lower.startsWith('data:application/x-font-') ||
        lower.startsWith('data:application/vnd.ms-fontobject') ||
        lower.startsWith('data:application/octet-stream')
    );
};

const isHttpUrl = (value: string): boolean => {
    const protocol = protocolOf(value);
    return protocol != null && HTTP_PROTOCOLS.has(protocol);
};

const isSafeImageSource = (value: string): boolean => isSafeDataImage(value) || isHttpUrl(value);

const isSafeCssUrl = (value: string): boolean =>
    isSafeDataImage(value) || isSafeDataFont(value) || isHttpUrl(value);

const isSafeNavigationUrl = (value: string): boolean => {
    const normalized = stripControls(value).trim();
    if (!normalized || isProtocolRelative(normalized)) return false;
    if (normalized.startsWith('#') && !normalized.startsWith('#/')) return true;
    const protocol = protocolOf(normalized);
    return protocol != null && NAVIGATION_PROTOCOLS.has(protocol);
};

const compactLower = (value: string): string => {
    let out = '';
    for (const ch of value) {
        if (ch.charCodeAt(0) <= 32) continue;
        out += ch.toLowerCase();
    }
    return out;
};

const hasActiveContentCss = (css: string): boolean => {
    const compact = compactLower(css);
    return (
        compact.includes('expression(') ||
        compact.includes('-moz-binding') ||
        compact.includes('behavior:')
    );
};

const extractCssUrls = (css: string): string[] => {
    const urls: string[] = [];
    const lower = css.toLowerCase();
    let from = 0;
    while (from < lower.length) {
        const idx = lower.indexOf('url(', from);
        if (idx < 0) break;
        let i = idx + 4;
        while (i < css.length && css.charCodeAt(i) <= 32) i += 1;
        const quote = css[i] === '"' || css[i] === "'" ? css[i] : '';
        if (quote) i += 1;
        const start = i;
        if (quote) {
            while (i < css.length && css[i] !== quote) {
                i += css[i] === '\\' ? 2 : 1;
            }
            urls.push(css.slice(start, i));
        } else {
            while (i < css.length && css[i] !== ')' && css.charCodeAt(i) > 32) i += 1;
            urls.push(css.slice(start, i));
        }
        from = i + 1;
    }
    return urls;
};

const importTargetsAreSafe = (rule: string): boolean => {
    const lower = rule.toLowerCase();
    let from = 0;
    while (from < lower.length) {
        const idx = lower.indexOf('@import', from);
        if (idx < 0) return true;
        const after = rule.slice(idx + '@import'.length).trim();
        if (after.toLowerCase().startsWith('url(')) {
            from = idx + '@import'.length;
            continue;
        }
        const quote = after[0] === '"' || after[0] === "'" ? after[0] : '';
        if (!quote) return false;
        const end = after.indexOf(quote, 1);
        if (end < 1) return false;
        if (!isHttpUrl(after.slice(1, end))) return false;
        from = idx + '@import'.length;
    }
    return true;
};

const cssRuleIsSafe = (rule: string): boolean => {
    if (!rule.trim()) return true;
    if (hasActiveContentCss(rule)) return false;
    if (!extractCssUrls(rule).every(isSafeCssUrl)) return false;
    return importTargetsAreSafe(rule);
};

const splitTopLevelRules = (css: string): string[] => {
    const rules: string[] = [];
    let depth = 0;
    let start = 0;
    let quote = '';
    for (let i = 0; i < css.length; i += 1) {
        const ch = css[i];
        if (quote) {
            if (ch === '\\') {
                i += 1;
                continue;
            }
            if (ch === quote) quote = '';
            continue;
        }
        if (ch === '"' || ch === "'") {
            quote = ch;
            continue;
        }
        if (ch === '{') depth += 1;
        else if (ch === '}') {
            depth = Math.max(0, depth - 1);
            if (depth === 0) {
                rules.push(css.slice(start, i + 1));
                start = i + 1;
            }
        }
    }
    return rules;
};

const sanitizeStyleSheet = (css: string): string => {
    const rules = splitTopLevelRules(css);
    if (!rules.length) return cssRuleIsSafe(css) ? css : '';
    if (rules.every(cssRuleIsSafe)) return css;
    return rules.filter(cssRuleIsSafe).join('\n');
};

const sanitizeInlineStyle = (value: string): string => {
    if (cssRuleIsSafe(value)) return value;
    return value
        .split(';')
        .map((part) => part.trim())
        .filter((part) => part && cssRuleIsSafe(part))
        .join(';');
};

const isSafeSrcset = (value: string): boolean => {
    const trimmed = value.trim();
    if (!trimmed) return false;
    if (trimmed.toLowerCase().includes('data:')) {
        const token = trimmed.split(/\s+/)[0] ?? '';
        return isSafeImageSource(token);
    }
    return trimmed.split(',').every((part) => {
        const token = part.trim().split(/\s+/)[0] ?? '';
        return Boolean(token) && isSafeImageSource(token);
    });
};

const isSafeAttrUrl = (tag: string, name: string, value: string): boolean => {
    if (name === 'srcset') return isSafeSrcset(value);
    if (name === 'href' && tag === 'link') return isHttpUrl(value);
    if (
        name === 'src' ||
        name === 'poster' ||
        name === 'background' ||
        (name === 'href' && (tag === 'img' || tag === 'image' || tag === 'source'))
    ) {
        return isSafeImageSource(value) || (name === 'background' && isSafeNavigationUrl(value));
    }
    if (name === 'xlink:href' && (tag === 'image' || tag === 'use' || tag === 'feimage')) {
        return isSafeImageSource(value) || isSafeNavigationUrl(value);
    }
    return isSafeNavigationUrl(value);
};

const URL_ATTRS = new Set([
    'href',
    'src',
    'xlink:href',
    'action',
    'formaction',
    'poster',
    'background',
    'cite',
    'srcset',
]);

const sanitizeElement = (el: Element): void => {
    const tag = el.tagName.toLowerCase();
    if (DROP_TAGS.has(tag)) {
        el.remove();
        return;
    }
    if (tag === 'meta') {
        const equiv = stripControls(el.getAttribute('http-equiv') || '').toLowerCase();
        if (equiv === 'refresh' || equiv === 'set-cookie') {
            el.remove();
            return;
        }
    }
    if (tag === 'link') {
        const rel = (el.getAttribute('rel') || '').toLowerCase();
        const as = (el.getAttribute('as') || '').toLowerCase();
        const keepsLink =
            rel.includes('stylesheet') ||
            rel.includes('preload') ||
            rel === 'icon' ||
            as === 'style' ||
            as === 'font';
        if (!keepsLink) {
            el.remove();
            return;
        }
    }
    for (const attr of Array.from(el.attributes)) {
        const name = attr.name.toLowerCase();
        if (name.startsWith('on') || name === 'srcdoc') {
            el.removeAttribute(attr.name);
            continue;
        }
        if (name === 'style') {
            const next = sanitizeInlineStyle(attr.value);
            if (next) el.setAttribute('style', next);
            else el.removeAttribute(attr.name);
            continue;
        }
        if (URL_ATTRS.has(name) && !isSafeAttrUrl(tag, name, attr.value)) {
            el.removeAttribute(attr.name);
        }
    }
};

const stripComments = (root: Node): void => {
    const doc = root.nodeType === Node.DOCUMENT_NODE ? (root as Document) : root.ownerDocument;
    if (!doc) return;
    const comments: Comment[] = [];
    const walker = doc.createTreeWalker(root, NodeFilter.SHOW_COMMENT);
    let current = walker.nextNode();
    while (current) {
        comments.push(current as Comment);
        current = walker.nextNode();
    }
    comments.forEach((comment) => comment.remove());
};

const applyPreviewPolicy = (doc: Document): void => {
    stripComments(doc);
    for (const el of Array.from(doc.getElementsByTagName('*'))) {
        sanitizeElement(el);
    }
    for (const style of Array.from(doc.querySelectorAll('style'))) {
        style.textContent = sanitizeStyleSheet(style.textContent || '');
    }
};

const withDoctype = (html: string): string => {
    const trimmed = html.trim();
    if (!trimmed) return '';
    if (trimmed.slice(0, 9).toLowerCase() === '<!doctype') return trimmed;
    return `<!DOCTYPE html>${trimmed}`;
};

/**
 * Sanitizes a full preview document for `<iframe srcdoc>`.
 * `<style>` and http(s) stylesheets stay so the report layout still paints.
 * Returns an empty string when there is no DOM to sanitize with.
 */
export const sanitizePreviewHtmlDocument = (html: string): string => {
    const input = String(html ?? '');
    if (!input.trim()) return '';
    if (
        typeof DOMParser === 'undefined' ||
        typeof document === 'undefined' ||
        typeof DOMPurify?.sanitize !== 'function'
    ) {
        return '';
    }
    const purified = DOMPurify.sanitize(input, PREVIEW_PURIFY_CONFIG);
    if (!purified) return '';
    const parsed = new DOMParser().parseFromString(purified, 'text/html');
    applyPreviewPolicy(parsed);
    const root = parsed.documentElement;
    if (!root) return '';
    return withDoctype(root.outerHTML);
};
