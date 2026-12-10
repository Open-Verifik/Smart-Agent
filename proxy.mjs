/**
 * Attach `x-verifik-edge-secret` only when sandbox.verifik.co proxies a request
 * to the Verifik API (https://sandbox-api.verifik.co).
 *
 * admin.verifik.co does this with a `routes` request-header transform. That
 * form can sit beside `rewrites` now, but an unset variable is expanded as the
 * literal "$TRUSTED_EDGE_PROXY_SECRET", so a missing secret would still send a
 * header. This middleware sends nothing and does not rewrite when the variable
 * is missing, empty, or not a legal header value — those requests keep using
 * the vercel.json rewrites exactly as they do today.
 *
 * When the variable is set, the request is rewritten to the same Verifik API
 * URL with the header on the upstream request. The value is not copied onto
 * the response. Visitor-supplied values are replaced. Local Smart-Agent
 * service routes and every other path are left untouched.
 *
 * The override headers match `@vercel/functions` rewrite()/next(). There is no
 * root package.json in this services project, so the helpers are inlined.
 */

const EDGE_SECRET_HEADER = 'x-verifik-edge-secret';
export const BACKEND_ORIGIN = 'https://sandbox-api.verifik.co';
const MAX_SECRET_LENGTH = 4096;

/** Hop-by-hop headers we must not pin onto the upstream request. */
const STRIP_BEFORE_UPSTREAM = ['host', 'connection', 'keep-alive', 'proxy-connection', 'transfer-encoding', 'te', 'trailer', 'upgrade'];

const LOCAL_API_EXACT = new Set(['/api/mcp', '/api/proxy']);

export function readEdgeSecret(env) {
    const value = env?.TRUSTED_EDGE_PROXY_SECRET;
    if (typeof value !== 'string') return null;
    if (value.length === 0 || value.length > MAX_SECRET_LENGTH) return null;
    if (/^[\t ]+$/.test(value)) return null;
    // CTLs would make Headers.set throw or split the header.
    if (/[\u0000-\u001F\u007F]/.test(value)) return null;
    return value;
}

function withoutTrailingSlash(pathname) {
    if (pathname.length > 1 && pathname.endsWith('/')) return pathname.slice(0, -1);
    return pathname;
}

/**
 * True when vercel.json's first matching rewrite sends this path to the
 * Verifik API. Mirrors path-to-regexp with a case-sensitive, optional
 * trailing slash (the same rules as these rewrites alongside `headers`).
 * Earlier service rewrites win for /api/mcp, /api/proxy, /api/agent, and
 * /api/uploads.
 */
export function isVerifikApiProxy(pathname) {
    if (typeof pathname !== 'string' || !pathname.startsWith('/')) return false;
    const path = withoutTrailingSlash(pathname);
    if (path === '/v2' || path.startsWith('/v2/')) return true;
    if (path === '/v3' || path.startsWith('/v3/')) return true;
    if (path !== '/api' && !path.startsWith('/api/')) return false;
    if (LOCAL_API_EXACT.has(path)) return false;
    if (path === '/api/agent' || path.startsWith('/api/agent/')) return false;
    if (path === '/api/uploads' || path.startsWith('/api/uploads/')) return false;
    return true;
}

function continueUnchanged() {
    const headers = new Headers();
    headers.set('x-middleware-next', '1');
    return new Response(null, { headers });
}

function rewriteUpstream(destination, requestHeaders) {
    const headers = new Headers();
    headers.set('x-middleware-rewrite', destination);
    const keys = [];
    for (const [key, value] of requestHeaders) {
        headers.set(`x-middleware-request-${key}`, value);
        keys.push(key);
    }
    if (keys.length > 0) {
        headers.set('x-middleware-override-headers', keys.join(','));
    }
    return new Response(null, { headers });
}

function verifikDestination(requestUrl) {
    const incoming = new URL(requestUrl);
    const destination = new URL(incoming.pathname + incoming.search, BACKEND_ORIGIN);
    if (destination.origin !== BACKEND_ORIGIN) return null;
    return destination.href;
}

export function proxy(request, env = process.env) {
    let pathname = '';
    try {
        pathname = new URL(request.url).pathname;
    } catch {
        return continueUnchanged();
    }

    if (!isVerifikApiProxy(pathname)) return continueUnchanged();

    let secret = null;
    try {
        secret = readEdgeSecret(env);
    } catch {
        return continueUnchanged();
    }
    if (!secret) return continueUnchanged();

    let requestHeaders;
    try {
        requestHeaders = new Headers(request.headers);
        for (const name of STRIP_BEFORE_UPSTREAM) requestHeaders.delete(name);
        // Replace any visitor-supplied value. Same effect as a routes `set`.
        requestHeaders.set(EDGE_SECRET_HEADER, secret);
    } catch {
        return continueUnchanged();
    }

    let destination = null;
    try {
        destination = verifikDestination(request.url);
    } catch {
        return continueUnchanged();
    }
    if (!destination) return continueUnchanged();

    return rewriteUpstream(destination, requestHeaders);
}

export default function proxyEntrypoint(request) {
    return proxy(request);
}
