import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { BACKEND_ORIGIN, isVerifikApiProxy, platformClientIp, proxy, readEdgeSecret } from './proxy.js';

const SECRET = 'test-edge-secret-0123456789abcdef';
const ENV = { TRUSTED_EDGE_PROXY_SECRET: SECRET };

function run(url, env = ENV, init, ip) {
    const request = new Request(url, init);
    if (ip !== undefined) Object.defineProperty(request, 'ip', { value: ip });
    return proxy(request, env);
}

function headerMap(response) {
    return Object.fromEntries(response.headers.entries());
}

function config() {
    return JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url), 'utf8'));
}

test('paid and SPA API namespaces rewrite to the Smart-Agent backend, not the upstream API', () => {
    const vercel = config();
    const external = vercel.rewrites.filter((rule) => typeof rule.destination === 'string');
    assert.deepEqual(external, []);
    const local = vercel.rewrites.filter((rule) => rule.destination && typeof rule.destination === 'object');
    assert.deepEqual(
        local.map((rule) => rule.source),
        [
            '/mcp',
            '/api/mcp',
            '/api/agent/:path*',
            '/api/proxy',
            '/api/uploads/:path*',
            '/openapi.json',
            '/.well-known/:path*',
            '/v2',
            '/v2/:path*',
            '/v3',
            '/v3/:path*',
            '/api',
            '/api/:path*',
            '/(.*)',
        ],
    );
    for (const rule of local.filter((item) => item.source !== '/(.*)')) {
        assert.equal(rule.destination.service, 'backend', rule.source);
    }
    assert.equal(Array.isArray(vercel.headers) && vercel.headers.length > 0, true);
    assert.equal(vercel.proxy.entrypoint, 'proxy.js');
    const csp = vercel.headers[0].headers.find((header) => header.key === 'Content-Security-Policy')?.value || '';
    assert.equal(csp.includes('quiknode.pro'), false);
    assert.equal(csp.includes('api.avax.network'), true);
    assert.equal(BACKEND_ORIGIN, 'https://sandbox-api.verifik.co');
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

test('no request path is rewritten directly to the Verifik API', () => {
    for (const path of [
        '/v2',
        '/v2/',
        '/v2/clients/me',
        '/v3',
        '/v3/clients/me',
        '/api',
        '/api/',
        '/api/clients/me',
        '/api/co/cedula',
        '/v20',
        '/mcp',
        '/openapi.json',
        '/.well-known/openid',
        '/api/mcp',
        '/api/proxy',
        '/api/agent/run',
        '/api/uploads/file.png',
        '/',
    ]) {
        assert.equal(isVerifikApiProxy(path), false, path);
    }
});

test('missing secret leaves the request on the existing rewrites', () => {
    const response = run('https://sandbox.verifik.co/v2/clients/me?x=1', {});
    const headers = headerMap(response);
    assert.equal(headers['x-middleware-next'], '1');
    assert.equal(headers['x-middleware-rewrite'], undefined);
    assert.equal(headers['x-middleware-override-headers'], undefined);
    assert.equal(headers['x-verifik-edge-secret'], undefined);
    assert.equal(JSON.stringify(headers).includes('x-verifik-edge-secret'), false);
});

test('illegal secret does not throw and does not add a header', () => {
    const response = run('https://sandbox.verifik.co/v2/clients/me', {
        TRUSTED_EDGE_PROXY_SECRET: 'line1\nline2',
    });
    assert.equal(response.headers.get('x-middleware-next'), '1');
    assert.equal(response.headers.get('x-middleware-rewrite'), null);
});

test('edge middleware leaves gateway paths on the backend rewrite', () => {
    const response = run('https://sandbox.verifik.co/v2/clients/me?x=1', ENV, {
        headers: {
            authorization: 'Bearer visitor',
            'x-verifik-edge-secret': 'visitor-supplied',
            'x-real-ip': '198.51.100.10',
        },
    });
    const headers = headerMap(response);
    assert.equal(headers['x-middleware-next'], '1');
    assert.equal(headers['x-middleware-rewrite'], undefined);
    assert.equal(JSON.stringify(headers).includes(SECRET), false);
    assert.equal(JSON.stringify(headers).includes(BACKEND_ORIGIN), false);
});

test('platform client IP helpers still parse a single address', () => {
    assert.equal(platformClientIp(new Request('https://sandbox.verifik.co/v2', { headers: { 'x-real-ip': ' 198.51.100.10 ' } })), '198.51.100.10');
    const withRuntimeIp = new Request('https://sandbox.verifik.co/v2');
    Object.defineProperty(withRuntimeIp, 'ip', { value: '203.0.113.50' });
    assert.equal(platformClientIp(withRuntimeIp), '203.0.113.50');
    const headerWins = new Request('https://sandbox.verifik.co/v2', { headers: { 'x-real-ip': '198.51.100.10' } });
    Object.defineProperty(headerWins, 'ip', { value: '203.0.113.50' });
    assert.equal(platformClientIp(headerWins), '198.51.100.10');
});

test('local service routes and the SPA do not receive the secret', () => {
    for (const path of ['/api/mcp', '/api/agent/run', '/api/proxy', '/api/uploads/a', '/mcp', '/openapi.json', '/']) {
        const response = run(`https://sandbox.verifik.co${path}`, ENV);
        const headers = headerMap(response);
        assert.equal(headers['x-middleware-next'], '1', path);
        assert.equal(headers['x-middleware-rewrite'], undefined, path);
        assert.equal(JSON.stringify(headers).includes(SECRET), false, path);
        assert.equal(JSON.stringify(headers).includes('x-verifik-edge-secret'), false, path);
    }
});
