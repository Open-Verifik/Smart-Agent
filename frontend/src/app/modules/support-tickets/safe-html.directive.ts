import { Directive, ElementRef, Input, OnChanges, inject } from '@angular/core';

const ALLOWED_ELEMENTS = new Set([
    'p',
    'br',
    'strong',
    'b',
    'em',
    'i',
    'u',
    'code',
    'pre',
    'ul',
    'ol',
    'li',
    'blockquote',
    'a',
    'span',
]);

const ALLOWED_ATTRS_BY_TAG: Record<string, Set<string>> = {
    a: new Set(['href', 'title', 'target', 'rel']),
};

const SAFE_URL_PROTOCOLS = new Set(['https:', 'http:', 'mailto:']);

/**
 * Validate a link href against a strict protocol allowlist (blocks `javascript:`, `data:`, `vbscript:`).
 */
export function isSafeHref(rawHref: string | null | undefined): boolean {
    // Browsers drop tab/CR/LF inside URLs, so "/\t/evil.com" would still resolve protocol-relative.
    const trimmed = String(rawHref || '').replace(/[\t\n\r]/g, '').trim();
    if (!trimmed) return false;
    // "//host", "/\host", "\\host" and "\/host" are all protocol-relative to a browser.
    if (/^[\/\\]{2}/.test(trimmed)) return false;
    if (trimmed.startsWith('/')) return true;
    try {
        const parsed = new URL(trimmed, 'https://app.verifik.co');
        return SAFE_URL_PROTOCOLS.has(parsed.protocol.toLowerCase());
    } catch {
        return false;
    }
}

/**
 * Strictly sanitize untrusted HTML into a clean DocumentFragment using DOMParser + allowlist walk.
 * Drops `<script>`, `<style>`, `<iframe>`, `<svg>`, `<object>`, event handlers, and unsafe URLs.
 */
export function sanitizeHtmlToFragment(doc: Document, rawHtml: string): DocumentFragment {
    const fragment = doc.createDocumentFragment();
    const input = String(rawHtml || '');
    if (!input.trim()) return fragment;

    const parser = new DOMParser();
    const parsed = parser.parseFromString(input, 'text/html');

    const walk = (sourceNode: Node, targetParent: Node): void => {
        if (sourceNode.nodeType === Node.TEXT_NODE) {
            targetParent.appendChild(doc.createTextNode(sourceNode.textContent || ''));
            return;
        }

        if (sourceNode.nodeType !== Node.ELEMENT_NODE) {
            return;
        }

        const sourceEl = sourceNode as HTMLElement;
        const tag = sourceEl.tagName.toLowerCase();

        // Completely drop executable or embedded subtrees
        if (
            tag === 'script' ||
            tag === 'style' ||
            tag === 'iframe' ||
            tag === 'object' ||
            tag === 'embed' ||
            tag === 'svg' ||
            tag === 'math' ||
            tag === 'template' ||
            tag === 'noscript'
        ) {
            return;
        }

        if (!ALLOWED_ELEMENTS.has(tag)) {
            // Unwrap disallowed formatting wrappers (div, font, table, etc.) while keeping safe text/children
            if (tag === 'div' || tag === 'h1' || tag === 'h2' || tag === 'h3' || tag === 'h4') {
                const p = doc.createElement('p');
                Array.from(sourceEl.childNodes).forEach((child) => walk(child, p));
                if (p.childNodes.length > 0) targetParent.appendChild(p);
                return;
            }
            Array.from(sourceEl.childNodes).forEach((child) => walk(child, targetParent));
            return;
        }

        const cleanEl = doc.createElement(tag);
        const allowedAttrs = ALLOWED_ATTRS_BY_TAG[tag];

        if (allowedAttrs) {
            for (const attr of Array.from(sourceEl.attributes)) {
                const name = attr.name.toLowerCase();
                if (!allowedAttrs.has(name)) continue;
                if (name === 'href') {
                    if (!isSafeHref(attr.value)) continue;
                    cleanEl.setAttribute('href', attr.value.trim());
                } else if (name === 'title') {
                    cleanEl.setAttribute('title', attr.value);
                }
            }
        }

        if (tag === 'a') {
            if (!cleanEl.hasAttribute('href')) {
                // Anchor with rejected href -> unwrap into plain text
                Array.from(sourceEl.childNodes).forEach((child) => walk(child, targetParent));
                return;
            }
            cleanEl.setAttribute('target', '_blank');
            cleanEl.setAttribute('rel', 'noopener noreferrer');
        }

        Array.from(sourceEl.childNodes).forEach((child) => walk(child, cleanEl));
        targetParent.appendChild(cleanEl);
    };

    Array.from(parsed.body.childNodes).forEach((child) => walk(child, fragment));
    return fragment;
}

/**
 * Convert simple Markdown (bold, inline code, bullet lists, paragraphs) into HTML string
 * ready to be rendered via `SafeHtmlDirective`. Escapes HTML first so raw tags never execute.
 */
export function formatSupportMarkdown(rawText: string): string {
    const escaped = String(rawText || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

    const lines = escaped.split('\n');
    const blocks: string[] = [];
    let listItems: string[] = [];

    const formatInline = (line: string): string =>
        line
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
            .replace(/\*([^*]+)\*/g, '<em>$1</em>');

    const flushList = (): void => {
        if (listItems.length > 0) {
            blocks.push(`<ul>${listItems.join('')}</ul>`);
            listItems = [];
        }
    };

    for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line) {
            flushList();
            continue;
        }
        const bulletMatch = line.match(/^[-*]\s+(.+)$/);
        const orderedMatch = line.match(/^\d+\.\s+(.+)$/);
        if (bulletMatch || orderedMatch) {
            listItems.push(`<li>${formatInline((bulletMatch || orderedMatch)![1])}</li>`);
        } else {
            flushList();
            blocks.push(`<p>${formatInline(line)}</p>`);
        }
    }
    flushList();

    return blocks.join('');
}

type SetHtmlCapableElement = HTMLElement & {
    setHTML?: (input: string, options?: { sanitizer?: Record<string, unknown> }) => void;
};

/**
 * Strictly sanitized HTML rendering directive (zero `bypassSecurityTrustHtml`).
 * Prefers the native Sanitizer API `Element.prototype.setHTML()` when available,
 * and falls back to our allowlist `DOMParser` sanitizer on browsers without `setHTML`.
 */
@Directive({
    selector: '[appSafeHtml]',
    standalone: true,
})
export class SafeHtmlDirective implements OnChanges {
    private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef);

    @Input('appSafeHtml') html: string | null | undefined = '';

    ngOnChanges(): void {
        const host = this._el.nativeElement as SetHtmlCapableElement;
        const value = String(this.html || '');

        if (!value.trim()) {
            host.textContent = '';
            return;
        }

        if (typeof host.setHTML === 'function') {
            try {
                host.setHTML(value, {
                    sanitizer: {
                        elements: Array.from(ALLOWED_ELEMENTS),
                        attributes: ['href', 'title', 'target', 'rel'],
                    },
                });
                // Harden anchor attributes post-setHTML
                host.querySelectorAll('a').forEach((anchor) => {
                    const href = anchor.getAttribute('href');
                    if (!isSafeHref(href)) {
                        anchor.removeAttribute('href');
                    } else {
                        anchor.setAttribute('target', '_blank');
                        anchor.setAttribute('rel', 'noopener noreferrer');
                    }
                });
                return;
            } catch {
                // Fall through to deterministic DOMParser allowlist sanitizer
            }
        }

        const fragment = sanitizeHtmlToFragment(host.ownerDocument, value);
        host.replaceChildren(fragment);
    }
}
