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
 * The rewrite used to copy the incoming forwarding headers onto that upstream
 * request. With the edge secret, the API trusts the rightmost
 * `x-vercel-forwarded-for` as the visitor. A client-supplied value therefore
 * became the client address. `x-vercel-forwarded-for`, `x-forwarded-for`, and
 * `x-real-ip` on the upstream request are now one platform address, or they
 * are omitted. Visitor `x-vercel-forwarded-for`, `x-forwarded-for`,
 * `forwarded`, `x-real-ip`, and `cf-connecting-ip` are removed first.
 *
 * The override headers match `@vercel/functions` rewrite()/next().
 */

import { isIP } from 'node:net';

const EDGE_SECRET_HEADER = 'x-verifik-edge-secret';
const CLIENT_IP_HEADER = 'x-verifik-client-ip';
export const BACKEND_ORIGIN = 'https://sandbox-api.verifik.co';
const MAX_SECRET_LENGTH = 4096;

/** Hop-by-hop headers we must not pin onto the upstream request. */
const STRIP_BEFORE_UPSTREAM = ['host', 'connection', 'keep-alive', 'proxy-connection', 'transfer-encoding', 'te', 'trailer', 'upgrade'];

/**
 * Forwarding, proxy, and platform headers a visitor can set. `x-middleware-override-headers`
 * drops any name we do not put back, so deleting these removes them from the upstream request.
 * Any incoming `x-middleware-*` header is also stripped so it cannot inject rewrite instructions.
 */
const STRIP_VISITOR_IP_HEADERS = [
    'x-vercel-forwarded-for',
    'x-forwarded-for',
    'forwarded',
    'x-real-ip',
    'cf-connecting-ip',
    CLIENT_IP_HEADER,
    'x-verifik-bridge',
    'true-client-ip',
    'x-client-ip',
    'x-cluster-client-ip',
    'fastly-client-ip',
    'x-vercel-trusted-oidc-idp-token',
    'x-vercel-protection-bypass',
    'x-vercel-set-bypass-cookie',
];

const PLATFORM_COOKIE_NAMES = new Set(['_vercel_jwt', '_vercel_session']);

function stripPlatformCookies(headers) {
    const raw = headers.get('cookie');
    if (!raw) return;
    const kept = raw
        .split(';')
        .map((part) => part.trim())
        .filter((part) => {
            const name = part.split('=')[0]?.trim().toLowerCase();
            return name && !PLATFORM_COOKIE_NAMES.has(name);
        });
    if (kept.length === 0) headers.delete('cookie');
    else headers.set('cookie', kept.join('; '));
}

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

function singleIp(value) {
    if (typeof value !== 'string') return null;
    const ip = value.trim();
    if (!ip || ip.length > 45 || /[\s,]/.test(ip) || ip.includes('%')) return null;
    if (isIP(ip) === 0) return null;
    return ip;
}

/**
 * Client address Vercel calculated for this connection.
 *
 * Routing Middleware has no socket of its own. `ipAddress()` from
 * `@vercel/functions` reads `x-real-ip`, which the Vercel proxy sets to the
 * address its edge accepted and replaces when the visitor sent one. Vercel
 * also overwrites `x-forwarded-for` and does not forward external IPs.
 * https://vercel.com/docs/headers/request-headers
 * https://vercel.com/docs/routing-middleware/js-reference
 *
 * `request.ip` is only a fallback when `x-real-ip` is not one address. A
 * visitor cannot set that property. `x-forwarded-for` and
 * `x-vercel-forwarded-for` are never the source: a list can keep a
 * visitor-chosen entry, and this proxy was copying `x-vercel-forwarded-for`
 * through unchanged.
 */
export function platformClientIp(request) {
    let header = null;
    try {
        header = request?.headers?.get?.('x-real-ip');
    } catch {
        header = null;
    }
    const fromHeader = singleIp(header);
    if (fromHeader) return fromHeader;

    let runtimeIp = null;
    try {
        runtimeIp = request?.ip;
    } catch {
        runtimeIp = null;
    }
    return singleIp(runtimeIp);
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
        for (const name of STRIP_VISITOR_IP_HEADERS) requestHeaders.delete(name);
        for (const key of [...requestHeaders.keys()]) {
            if (key.toLowerCase().startsWith('x-middleware-')) requestHeaders.delete(key);
        }
        requestHeaders.delete(EDGE_SECRET_HEADER);
        stripPlatformCookies(requestHeaders);
        const clientIp = platformClientIp(request);
        if (clientIp) {
            requestHeaders.set(CLIENT_IP_HEADER, clientIp);
            requestHeaders.set('x-vercel-forwarded-for', clientIp);
            requestHeaders.set('x-forwarded-for', clientIp);
            requestHeaders.set('x-real-ip', clientIp);
        }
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
