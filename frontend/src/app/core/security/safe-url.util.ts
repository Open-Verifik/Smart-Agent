import { environment } from 'environments/environment';

const CONTROL_CHARS_RE = /[\x00-\x1f\x7f]/;
const SAFE_INTERNAL_PATH_RE = /^\/(?!\/|\\)/;
const SAFE_PDF_DATA_URL_RE = /^data:application\/pdf;base64,[A-Za-z0-9+/=\s]+$/i;
const SAFE_RASTER_IMAGE_DATA_URL_RE = /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=\s]+$/i;

function extractOrigin(rawUrl: string | null | undefined): string | null {
    const trimmed = typeof rawUrl === 'string' ? rawUrl.trim() : '';
    if (!trimmed || CONTROL_CHARS_RE.test(trimmed)) {
        return null;
    }
    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
            return null;
        }
        return parsed.origin && parsed.origin !== 'null' ? parsed.origin : null;
    } catch {
        return null;
    }
}

/**
 * True only for https URLs on verifik.app, *.verifik.app, or access.app while a
 * non-production build is itself served from one of those hosts. Production builds
 * never trust them, and a localhost session does not either.
 */
export function isLocalDevAppUrl(url: string | null | undefined): boolean {
    if (typeof url !== 'string' || environment.production || typeof window === 'undefined') {
        return false;
    }
    const pageHost = window.location.hostname.toLowerCase();
    const pageIsLocalDevApp =
        pageHost === 'verifik.app' || pageHost.endsWith('.verifik.app') || pageHost === 'access.app';
    if (!pageIsLocalDevApp) {
        return false;
    }
    try {
        const parsed = new URL(url, window.location.origin);
        if (parsed.protocol !== 'https:') {
            return false;
        }
        return isLocalDevAppHost(parsed.hostname);
    } catch {
        return false;
    }
}

function isLocalDevAppHost(hostname: string): boolean {
    if (environment.production || typeof window === 'undefined') {
        return false;
    }
    const pageHost = window.location.hostname.toLowerCase();
    const pageIsLocalDevApp =
        pageHost === 'verifik.app' || pageHost.endsWith('.verifik.app') || pageHost === 'access.app';
    if (!pageIsLocalDevApp) {
        return false;
    }
    const host = hostname.toLowerCase();
    return host === 'verifik.app' || host.endsWith('.verifik.app') || host === 'access.app';
}

function isVerifikDomain(hostname: string): boolean {
    const host = hostname.toLowerCase();
    return host === 'verifik.co' || host.endsWith('.verifik.co') || isLocalDevAppHost(host);
}

function isSafeBlobUrl(url: string): boolean {
    if (!url || CONTROL_CHARS_RE.test(url)) {
        return false;
    }
    try {
        const parsed = new URL(url);
        return parsed.protocol === 'blob:';
    } catch {
        return false;
    }
}

/**
 * Returns true for relative internal application paths starting with a single `/`
 * (rejecting protocol-relative `//`, backslash `/\`, and control characters).
 */
export function isSafeInternalPath(path: string | null | undefined): boolean {
    if (typeof path !== 'string') {
        return false;
    }
    const trimmed = path.trim();
    if (!trimmed || CONTROL_CHARS_RE.test(trimmed)) {
        return false;
    }
    return SAFE_INTERNAL_PATH_RE.test(trimmed);
}

/**
 * Returns true only for absolute `http:` or `https:` URLs (no `javascript:`, `data:`, `vbscript:`, etc.).
 */
export function isSafeHttpUrl(
    url: string | null | undefined,
    options?: { requireHttps?: boolean }
): boolean {
    if (typeof url !== 'string') {
        return false;
    }
    const trimmed = url.trim();
    if (!trimmed || CONTROL_CHARS_RE.test(trimmed)) {
        return false;
    }
    try {
        const parsed = new URL(trimmed);
        const protocol = parsed.protocol.toLowerCase();
        if (options?.requireHttps) {
            return protocol === 'https:';
        }
        return protocol === 'https:' || protocol === 'http:';
    } catch {
        return false;
    }
}

/**
 * Returns true only for absolute `https:` URLs.
 */
export function isSafeHttpsUrl(url: string | null | undefined): boolean {
    return isSafeHttpUrl(url, { requireHttps: true });
}

/**
 * Returns true only when `url` points to a trusted Verifik/same-origin API destination
 * eligible to receive `Authorization: Bearer` credentials:
 * - Relative `/` paths (excluding `//` and `/\`)
 * - Origins matching `environment.apiUrl`, `environment.baseUrl`, `environment.smartAgentUrl`,
 *   or `window.location.origin`
 * - `https:` URLs on `verifik.co` or `*.verifik.co`
 * - `https:` URLs on `verifik.app`, `*.verifik.app`, or `access.app` only while a
 *   non-production build is itself served from one of those local-dev hosts
 */
export function isTrustedApiUrl(url: string | null | undefined): boolean {
    if (typeof url !== 'string') {
        return false;
    }
    const trimmed = url.trim();
    if (!trimmed || CONTROL_CHARS_RE.test(trimmed)) {
        return false;
    }

    if (isSafeInternalPath(trimmed)) {
        return true;
    }

    let parsed: URL;
    try {
        parsed = new URL(trimmed);
    } catch {
        return false;
    }

    const protocol = parsed.protocol.toLowerCase();
    if (protocol !== 'https:' && protocol !== 'http:') {
        return false;
    }

    const trustedOrigins = new Set<string>();
    for (const candidate of [
        environment.apiUrl,
        environment.baseUrl,
        environment.smartAgentUrl,
        typeof window !== 'undefined' ? window.location?.origin : '',
    ]) {
        const origin = extractOrigin(candidate);
        if (origin) {
            trustedOrigins.add(origin);
        }
    }

    if (parsed.origin && parsed.origin !== 'null' && trustedOrigins.has(parsed.origin)) {
        return true;
    }

    if (protocol === 'https:' && isVerifikDomain(parsed.hostname)) {
        return true;
    }

    return false;
}

/**
 * Returns true for safe PDF sources: `data:application/pdf;base64,...`, `https:`, `http:`, or `blob:`.
 */
export function isSafePdfDataUrl(url: string | null | undefined): boolean {
    if (typeof url !== 'string') {
        return false;
    }
    const trimmed = url.trim();
    if (!trimmed) {
        return false;
    }
    if (SAFE_PDF_DATA_URL_RE.test(trimmed)) {
        return true;
    }
    return isSafeHttpUrl(trimmed) || isSafeBlobUrl(trimmed);
}

/**
 * Returns true for safe raster image sources: `data:image/(png|jpeg|jpg|webp|gif);base64,...`,
 * `https:`, `http:`, or `blob:`. Explicitly excludes `data:image/svg+xml` and executable schemes.
 */
export function isSafeRasterImageDataUrl(url: string | null | undefined): boolean {
    if (typeof url !== 'string') {
        return false;
    }
    const trimmed = url.trim();
    if (!trimmed) {
        return false;
    }
    if (SAFE_RASTER_IMAGE_DATA_URL_RE.test(trimmed)) {
        return true;
    }
    return isSafeHttpUrl(trimmed) || isSafeBlobUrl(trimmed);
}
