/**
 * Attach `x-verifik-edge-secret` only when a request is proxied to the Verifik
 * API. The upstream origin comes from the external rewrites already declared
 * in vercel.json, including host conditions, so the same middleware follows
 * https://api.verifik.co on production hosts and https://sandbox-api.verifik.co
 * when that file sends the request there.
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

import { createRequire } from 'node:module';
import { isIP } from 'node:net';

const require = createRequire(import.meta.url);

const EDGE_SECRET_HEADER = 'x-verifik-edge-secret';
const CLIENT_IP_HEADER = 'x-verifik-client-ip';
const MAX_SECRET_LENGTH = 4096;
const VERIFIK_API_HOST = /^(?:[a-z0-9-]+-)?api\.verifik\.co$/;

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

const sourceCache = new Map();

function loadRewrites() {
    try {
        const config = require('./vercel.json');
        return Array.isArray(config.rewrites) ? config.rewrites : [];
    } catch (error) {
        console.error(`trusted-edge-proxy: could not read vercel.json rewrites (${error?.message || 'unknown'}); existing rewrites stay unchanged`);
        return [];
    }
}

const REWRITES = loadRewrites();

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

function sourceRegex(source) {
    const cached = sourceCache.get(source);
    if (cached) return cached;
    let pattern = '^';
    let i = 0;
    while (i < source.length) {
        // `/:name*` includes its slash. The `*` makes that whole segment optional,
        // which is how `/v2/:path*` matches both `/v2` and `/v2/clients/me`.
        if (source[i] === '/' && source[i + 1] === ':') {
            const match = /^\/:([A-Za-z0-9_]+)(\*|\+)?/.exec(source.slice(i));
            if (match) {
                if (match[2] === '*') pattern += '(?:/(.*))?';
                else if (match[2] === '+') pattern += '/(.+)';
                else pattern += '/([^/]+)';
                i += match[0].length;
                continue;
            }
        }
        if (source[i] === ':') {
            const match = /^:([A-Za-z0-9_]+)(\*|\+)?/.exec(source.slice(i));
            if (match) {
                if (match[2] === '*') pattern += '(.*)';
                else if (match[2] === '+') pattern += '(.+)';
                else pattern += '([^/]+)';
                i += match[0].length;
                continue;
            }
        }
        if (source.startsWith('(.*)', i)) {
            pattern += '(.*)';
            i += 4;
            continue;
        }
        const ch = source[i];
        pattern += '\\^$+?.()|[]{}*'.includes(ch) ? `\\${ch}` : ch;
        i += 1;
    }
    pattern += '$';
    const compiled = new RegExp(pattern);
    sourceCache.set(source, compiled);
    return compiled;
}

function conditionsMatch(rule, url) {
    const has = rule.has;
    if (has == null) return true;
    if (!Array.isArray(has) || has.length === 0) return true;
    return has.every((cond) => {
        if (!cond || typeof cond !== 'object' || cond.type !== 'host' || typeof cond.value !== 'string' || cond.value.length === 0) {
            return false;
        }
        return url.hostname.toLowerCase() === cond.value.toLowerCase();
    });
}

function verifikOrigin(destination) {
    if (typeof destination !== 'string') return null;
    let dest;
    try {
        dest = new URL(destination);
    } catch {
        return null;
    }
    if (dest.protocol !== 'https:' || !VERIFIK_API_HOST.test(dest.hostname)) return null;
    return dest.origin;
}

/**
 * Absolute upstream URL for the first vercel.json rewrite that matches this
 * request and points at the Verifik API. Local service rewrites win when they
 * are listed first. Returns null when the request should stay on the existing
 * rewrites.
 */
export function resolveUpstream(requestUrl) {
    let url;
    try {
        url = new URL(requestUrl);
    } catch {
        return null;
    }
    if (!url.pathname.startsWith('/') || url.pathname.startsWith('//')) return null;
    const path = withoutTrailingSlash(url.pathname);
    for (const rule of REWRITES) {
        if (!rule || typeof rule.source !== 'string') continue;
        let matched = false;
        try {
            matched = sourceRegex(rule.source).test(path);
        } catch {
            continue;
        }
        if (!matched || !conditionsMatch(rule, url)) continue;
        const origin = verifikOrigin(rule.destination);
        if (!origin) return null;
        try {
            const destination = new URL(url.pathname + url.search, origin);
            if (destination.origin !== origin) return null;
            return destination.href;
        } catch {
            return null;
        }
    }
    return null;
}

/**
 * True when vercel.json's first matching rewrite sends this path to the
 * Verifik API. Mirrors path-to-regexp with a case-sensitive, optional
 * trailing slash (the same rules as these rewrites alongside `headers`).
 * Earlier service rewrites win for /api/mcp, /api/proxy, /api/agent, and
 * /api/uploads. `host` selects host-conditioned rewrites; the default is a
 * production host so unconditional api.verifik.co rules apply.
 */
export function isVerifikApiProxy(pathname, host = 'app.verifik.co') {
    if (typeof pathname !== 'string' || !pathname.startsWith('/') || pathname.startsWith('//')) return false;
    try {
        return resolveUpstream(new URL(pathname, `https://${host}`).href) !== null;
    } catch {
        return false;
    }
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

export function proxy(request, env = process.env) {
    let destination = null;
    try {
        destination = resolveUpstream(request.url);
    } catch {
        return continueUnchanged();
    }
    if (!destination) return continueUnchanged();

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

    return rewriteUpstream(destination, requestHeaders);
}

export default function proxyEntrypoint(request) {
    return proxy(request);
}
