import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import {
    isSafeHttpUrl,
    isSafeInternalPath,
    isSafeRasterImageDataUrl,
} from 'app/core/security/safe-url.util';

const ALLOWED_ELEMENTS = new Set([
    'p',
    'br',
    'strong',
    'b',
    'em',
    'i',
    'u',
    's',
    'del',
    'code',
    'pre',
    'ul',
    'ol',
    'li',
    'blockquote',
    'a',
    'span',
    'div',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'img',
    'table',
    'thead',
    'tbody',
    'tr',
    'th',
    'td',
]);

const DROPPED_SUBTREE_TAGS = new Set([
    'script',
    'style',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'form',
    'input',
    'button',
    'textarea',
    'select',
    'meta',
    'link',
    'base',
]);

const ALLOWED_ATTRS_BY_TAG: Record<string, Set<string>> = {
    a: new Set(['href', 'title']),
    img: new Set(['src', 'alt', 'title', 'width', 'height']),
    td: new Set(['colspan', 'rowspan']),
    th: new Set(['colspan', 'rowspan']),
};

const SAFE_DIMENSION_RE = /^\d{1,4}(?:px|%)?$/;
const SAFE_SPAN_RE = /^\d{1,2}$/;

function isSafeNotificationHref(rawHref: string | null | undefined): boolean {
    const trimmed = String(rawHref || '').replace(/[\t\n\r]/g, '').trim();
    if (!trimmed) return false;
    if (isSafeInternalPath(trimmed)) return true;
    if (isSafeHttpUrl(trimmed)) return true;
    try {
        const parsed = new URL(trimmed);
        return parsed.protocol.toLowerCase() === 'mailto:';
    } catch {
        return false;
    }
}

/**
 * Strictly sanitizes notification HTML via DOMParser + element/attribute allowlist.
 * Allows safe formatting and raster `<img>` elements (including base64 PNG/JPEG/WEBP/GIF)
 * while stripping scripts, event handlers, inline styles, SVGs, iframes, and unsafe URLs.
 */
export const sanitizeNotificationBodyHtml = (body: string | null | undefined): string => {
    const input = String(body || '');
    if (!input.trim()) {
        return '';
    }

    if (typeof DOMParser === 'undefined' || typeof document === 'undefined') {
        return input
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    const parser = new DOMParser();
    const parsed = parser.parseFromString(input, 'text/html');
    const container = document.createElement('div');

    const walk = (sourceNode: Node, targetParent: Node): void => {
        if (sourceNode.nodeType === Node.TEXT_NODE) {
            targetParent.appendChild(document.createTextNode(sourceNode.textContent || ''));
            return;
        }

        if (sourceNode.nodeType !== Node.ELEMENT_NODE) {
            return;
        }

        const sourceEl = sourceNode as HTMLElement;
        const tag = sourceEl.tagName.toLowerCase();

        if (DROPPED_SUBTREE_TAGS.has(tag)) {
            return;
        }

        if (!ALLOWED_ELEMENTS.has(tag)) {
            Array.from(sourceEl.childNodes).forEach((child) => walk(child, targetParent));
            return;
        }

        const cleanEl = document.createElement(tag);
        const allowedAttrs = ALLOWED_ATTRS_BY_TAG[tag];

        if (allowedAttrs) {
            for (const attr of Array.from(sourceEl.attributes)) {
                const name = attr.name.toLowerCase();
                if (!allowedAttrs.has(name)) continue;

                const value = attr.value.trim();
                if (name === 'href') {
                    if (!isSafeNotificationHref(value)) continue;
                    cleanEl.setAttribute('href', value);
                } else if (name === 'src') {
                    if (!isSafeRasterImageDataUrl(value)) continue;
                    cleanEl.setAttribute('src', value);
                } else if (name === 'width' || name === 'height') {
                    if (SAFE_DIMENSION_RE.test(value)) {
                        cleanEl.setAttribute(name, value);
                    }
                } else if (name === 'colspan' || name === 'rowspan') {
                    if (SAFE_SPAN_RE.test(value)) {
                        cleanEl.setAttribute(name, value);
                    }
                } else {
                    cleanEl.setAttribute(name, attr.value);
                }
            }
        }

        if (tag === 'img') {
            if (!cleanEl.hasAttribute('src')) {
                return;
            }
            targetParent.appendChild(cleanEl);
            return;
        }

        if (tag === 'a') {
            if (!cleanEl.hasAttribute('href')) {
                Array.from(sourceEl.childNodes).forEach((child) => walk(child, targetParent));
                return;
            }
            cleanEl.setAttribute('target', '_blank');
            cleanEl.setAttribute('rel', 'noopener noreferrer');
        }

        Array.from(sourceEl.childNodes).forEach((child) => walk(child, cleanEl));
        targetParent.appendChild(cleanEl);
    };

    Array.from(parsed.body.childNodes).forEach((child) => walk(child, container));
    return container.innerHTML;
};

/**
 * Sanitizes notification body HTML client-side with an allowlist DOMParser sanitizer before
 * trusting it for `[innerHTML]` so safe formatting and inline raster images render without XSS.
 */
export const trustNotificationBodyHtml = (
    sanitizer: DomSanitizer,
    body: string | null | undefined
): SafeHtml => sanitizer.bypassSecurityTrustHtml(sanitizeNotificationBodyHtml(body));
