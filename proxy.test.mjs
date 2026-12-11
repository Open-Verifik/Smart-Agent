import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { isVerifikApiProxy, proxy, readEdgeSecret, resolveUpstream } from './proxy.js';

const SECRET = 'test-edge-secret-0123456789abcdef';
const ENV = { TRUSTED_EDGE_PROXY_SECRET: SECRET };
const API = 'https://api.verifik.co';
const SANDBOX_API = 'https://sandbox-api.verifik.co';

function run(url, env = ENV, init) {
    return proxy(new Request(url, init), env);
}

function headerMap(response) {
    return Object.fromEntries(response.headers.entries());
}

function config() {
    return JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url), 'utf8'));
}

test('external rewrites keep the production and sandbox Verifik API origins', () => {
    const vercel = config();
    const external = vercel.rewrites.filter((rule) => typeof rule.destination === 'string');
    assert.deepEqual(
        external.map((rule) => [rule.source, rule.has?.[0]?.value ?? null, rule.destination]),
        [
            ['/v2/:path*', 'sandbox.verifik.co', `${SANDBOX_API}/v2/:path*`],
            ['/v3/:path*', 'sandbox.verifik.co', `${SANDBOX_API}/v3/:path*`],
            ['/api/:path*', 'sandbox.verifik.co', `${SANDBOX_API}/api/:path*`],
            ['/v2/:path*', null, `${API}/v2/:path*`],
            ['/v3/:path*', null, `${API}/v3/:path*`],
            ['/api/:path*', null, `${API}/api/:path*`],
        ],
    );
    const local = vercel.rewrites.filter((rule) => rule.destination && typeof rule.destination === 'object');
    assert.deepEqual(
        local.map((rule) => rule.source),
        ['/mcp', '/api/mcp', '/api/agent/:path*', '/api/proxy', '/api/uploads/:path*', '/openapi.json', '/.well-known/:path*', '/(.*)'],
    );
    assert.equal(Array.isArray(vercel.headers) && vercel.headers.length > 0, true);
    assert.equal(vercel.proxy.entrypoint, 'proxy.js');
    assert.deepEqual(vercel.routes.map((route) => route.src), ['^/v2(?:/.*)?$', '^/v3(?:/.*)?$', '^/api(?:/.*)?$']);
    for (const route of vercel.routes) {
        assert.equal(route.continue, true);
        assert.deepEqual(route.transforms, [
            { type: 'response.headers', op: 'delete', target: { key: 'x-verifik-edge-secret' } },
        ]);
    }
});

test('readEdgeSecret ignores missing, blank, and illegal values', () => {
    assert.equal(readEdgeSecret({}), null);
    assert.equal(readEdgeSecret({ TRUSTED_EDGE_PROXY_SECRET: '' }), null);
    assert.equal(readEdgeSecret({ TRUSTED_EDGE_PROXY_SECRET: '   ' }), null);
    assert.equal(readEdgeSecret({ TRUSTED_EDGE_PROXY_SECRET: '\t' }), null);
    assert.equal(readEdgeSecret({ TRUSTED_EDGE_PROXY_SECRET: 'good\nbad' }), null);
    assert.equal(readEdgeSecret({ TRUSTED_EDGE_PROXY_SECRET: 'good\rbad' }), null);
    assert.equal(readEdgeSecret({ TRUSTED_EDGE_PROXY_SECRET: 24 }), null);
    assert.equal(readEdgeSecret({ TRUSTED_EDGE_PROXY_SECRET: 'x'.repeat(4097) }), null);
    assert.equal(readEdgeSecret({ TRUSTED_EDGE_PROXY_SECRET: SECRET }), SECRET);
});

test('only Verifik API proxy paths are selected', () => {
    for (const path of ['/v2', '/v2/', '/v2/clients/me', '/v3', '/v3/clients/me', '/api', '/api/', '/api/clients/me', '/api/mcp/foo', '/api/proxy/extra']) {
        assert.equal(isVerifikApiProxy(path), true, path);
    }
    for (const path of [
        '/v20',
        '/V2/clients/me',
        '/',
        '/mcp',
        '/openapi.json',
        '/.well-known/openid',
        '/api/mcp',
        '/api/mcp/',
        '/api/proxy',
        '/api/proxy/',
        '/api/agent',
        '/api/agent/',
        '/api/agent/run',
        '/api/uploads',
        '/api/uploads/file.png',
    ]) {
        assert.equal(isVerifikApiProxy(path), false, path);
    }
});

test('upstream origin follows the vercel.json rewrite for the request host', () => {
    assert.equal(resolveUpstream('https://app.verifik.co/v2/clients/me?foo=1&foo=2'), `${API}/v2/clients/me?foo=1&foo=2`);
    assert.equal(resolveUpstream('https://ai.verifik.co/v3/clients/me'), `${API}/v3/clients/me`);
    assert.equal(resolveUpstream('https://preview.example/api/clients/me'), `${API}/api/clients/me`);
    assert.equal(
        resolveUpstream('https://smart-agent-git-example-miguel-llc1.vercel.app/v2/clients/me'),
        `${API}/v2/clients/me`,
    );
    assert.equal(resolveUpstream('https://sandbox.verifik.co/v2/clients/me?x=1'), `${SANDBOX_API}/v2/clients/me?x=1`);
    assert.equal(resolveUpstream('https://sandbox.verifik.co/api/clients/me'), `${SANDBOX_API}/api/clients/me`);
    assert.equal(resolveUpstream('https://app.verifik.co/api/mcp'), null);
    assert.equal(resolveUpstream('https://sandbox.verifik.co/api/agent/run'), null);
});

test('missing secret leaves the request on the existing rewrites', () => {
    const response = run('https://app.verifik.co/v2/clients/me?x=1', {});
    const headers = headerMap(response);
    assert.equal(headers['x-middleware-next'], '1');
    assert.equal(headers['x-middleware-rewrite'], undefined);
    assert.equal(headers['x-middleware-override-headers'], undefined);
    assert.equal(headers['x-verifik-edge-secret'], undefined);
    assert.equal(JSON.stringify(headers).includes('x-verifik-edge-secret'), false);
});

test('illegal secret does not throw and does not add a header', () => {
    const response = run('https://app.verifik.co/v2/clients/me', {
        TRUSTED_EDGE_PROXY_SECRET: 'line1\nline2',
    });
    assert.equal(response.headers.get('x-middleware-next'), '1');
    assert.equal(response.headers.get('x-middleware-rewrite'), null);
});

test('secret is attached only on the upstream request to the Verifik API', () => {
    const response = run('https://app.verifik.co/v2/clients/me?foo=1&foo=2', ENV, {
        headers: {
            authorization: 'Bearer visitor',
            host: 'app.verifik.co',
            'x-verifik-edge-secret': 'visitor-supplied',
            'x-forwarded-for': '203.0.113.8',
        },
    });
    assert.equal(response.headers.get('x-middleware-next'), null);
    assert.equal(response.headers.get('x-middleware-rewrite'), `${API}/v2/clients/me?foo=1&foo=2`);
    assert.equal(response.headers.get('x-verifik-edge-secret'), null);
    assert.equal(response.headers.get('x-middleware-request-x-verifik-edge-secret'), SECRET);
    assert.equal(response.headers.get('x-middleware-request-authorization'), 'Bearer visitor');
    assert.equal(response.headers.get('x-middleware-request-x-forwarded-for'), '203.0.113.8');
    assert.equal(response.headers.get('x-middleware-request-host'), null);

    const overridden = response.headers.get('x-middleware-override-headers').split(',');
    assert.equal(overridden.includes('host'), false);
    assert.equal(overridden.includes('x-verifik-edge-secret'), true);
    assert.equal(response.headers.get('x-middleware-rewrite').includes(SECRET), false);
    assert.equal(response.headers.get('x-middleware-rewrite').includes('sandbox-api'), false);
});

test('sandbox host uses the sandbox rewrite from vercel.json', () => {
    const response = run('https://sandbox.verifik.co/v3/clients/me', ENV, {
        headers: { 'x-verifik-edge-secret': 'visitor-supplied' },
    });
    assert.equal(response.headers.get('x-middleware-rewrite'), `${SANDBOX_API}/v3/clients/me`);
    assert.equal(response.headers.get('x-middleware-request-x-verifik-edge-secret'), SECRET);
});

test('local service routes and the SPA do not receive the secret', () => {
    for (const path of ['/api/mcp', '/api/agent/run', '/api/proxy', '/api/uploads/a', '/mcp', '/openapi.json', '/']) {
        const response = run(`https://app.verifik.co${path}`, ENV);
        const headers = headerMap(response);
        assert.equal(headers['x-middleware-next'], '1', path);
        assert.equal(headers['x-middleware-rewrite'], undefined, path);
        assert.equal(JSON.stringify(headers).includes(SECRET), false, path);
        assert.equal(JSON.stringify(headers).includes('x-verifik-edge-secret'), false, path);
    }
});

test('other /api paths still proxy to the Verifik API', () => {
    const response = run('https://ai.verifik.co/api/clients/me', ENV);
    assert.equal(response.headers.get('x-middleware-rewrite'), `${API}/api/clients/me`);
    assert.equal(response.headers.get('x-middleware-request-x-verifik-edge-secret'), SECRET);
    assert.equal(response.headers.get('x-verifik-edge-secret'), null);
});
