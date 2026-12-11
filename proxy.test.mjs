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

test('external rewrites target only the Verifik API', () => {
    const config = JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url), 'utf8'));
    const external = config.rewrites.filter((rule) => typeof rule.destination === 'string');
    assert.deepEqual(
        external.map((rule) => [rule.source, rule.destination]),
        [
            ['/v2/:path*', `${BACKEND_ORIGIN}/v2/:path*`],
            ['/v3/:path*', `${BACKEND_ORIGIN}/v3/:path*`],
            ['/api/:path*', `${BACKEND_ORIGIN}/api/:path*`],
        ],
    );
    const local = config.rewrites.filter((rule) => rule.destination && typeof rule.destination === 'object');
    assert.deepEqual(
        local.map((rule) => rule.source),
        ['/mcp', '/api/mcp', '/api/agent/:path*', '/api/proxy', '/api/uploads/:path*', '/openapi.json', '/.well-known/:path*', '/(.*)'],
    );
});

test('readEdgeSecret ignores missing, blank, and illegal values', () => {
    assert.equal(readEdgeSecret({}), null);
    assert.equal(readEdgeSecret({ TRUSTED_EDGE_PROXY_SECRET: '' }), null);
    assert.equal(readEdgeSecret({ TRUSTED_EDGE_PROXY_SECRET: '   ' }), null);
    assert.equal(readEdgeSecret({ TRUSTED_EDGE_PROXY_SECRET: 'good\nbad' }), null);
    assert.equal(readEdgeSecret({ TRUSTED_EDGE_PROXY_SECRET: 'good\rbad' }), null);
    assert.equal(readEdgeSecret({ TRUSTED_EDGE_PROXY_SECRET: 24 }), null);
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

test('secret is attached only on the upstream request to the Verifik API', () => {
    const response = run('https://preview.example/v2/clients/me?foo=1&foo=2', ENV, {
        headers: {
            authorization: 'Bearer visitor',
            host: 'preview.example',
            'x-verifik-edge-secret': 'visitor-supplied',
            'x-real-ip': '198.51.100.10',
            'x-forwarded-for': '203.0.113.8',
        },
    });
    assert.equal(response.headers.get('x-middleware-next'), null);
    assert.equal(response.headers.get('x-middleware-rewrite'), `${BACKEND_ORIGIN}/v2/clients/me?foo=1&foo=2`);
    assert.equal(response.headers.get('x-verifik-edge-secret'), null);
    assert.equal(response.headers.get('x-middleware-request-x-verifik-edge-secret'), SECRET);
    assert.equal(response.headers.get('x-middleware-request-authorization'), 'Bearer visitor');
    assert.equal(response.headers.get('x-middleware-request-x-forwarded-for'), '198.51.100.10');
    assert.equal(response.headers.get('x-middleware-request-host'), null);

    const overridden = response.headers.get('x-middleware-override-headers').split(',');
    assert.equal(overridden.includes('host'), false);
    assert.equal(overridden.includes('x-verifik-edge-secret'), true);
    assert.equal(response.headers.get('x-middleware-rewrite').includes(SECRET), false);
});

test('visitor forwarding headers are replaced with the platform client IP', () => {
    const forged = '2.208.200.68';
    const real = '198.51.100.10';
    const response = run('https://sandbox.verifik.co/v2/clients/me', ENV, {
        headers: {
            authorization: 'Bearer visitor',
            'x-verifik-edge-secret': 'visitor-supplied',
            'x-vercel-forwarded-for': `${forged}, 203.0.113.8`,
            'x-forwarded-for': forged,
            'x-real-ip': real,
            forwarded: `for=${forged}`,
            'cf-connecting-ip': forged,
            'x-verifik-client-ip': forged,
            'x-verifik-bridge': '1',
            'true-client-ip': forged,
            'x-client-ip': forged,
            'x-cluster-client-ip': forged,
            'fastly-client-ip': forged,
            'x-vercel-protection-bypass': 'forged-bypass',
            'x-vercel-trusted-oidc-idp-token': 'forged-oidc',
            'x-middleware-override-headers': 'x-vercel-forwarded-for',
            'x-middleware-request-x-vercel-forwarded-for': forged,
            cookie: '_vercel_jwt=platform-auth; _vercel_session=platform-sess; session=kept',
            'x-vercel-ip-country': 'CO',
        },
    });
    assert.equal(response.headers.get('x-middleware-request-x-verifik-client-ip'), real);
    assert.equal(response.headers.get('x-middleware-request-x-vercel-forwarded-for'), real);
    assert.equal(response.headers.get('x-middleware-request-x-forwarded-for'), real);
    assert.equal(response.headers.get('x-middleware-request-x-real-ip'), real);
    assert.equal(response.headers.get('x-middleware-request-forwarded'), null);
    assert.equal(response.headers.get('x-middleware-request-cf-connecting-ip'), null);
    assert.equal(response.headers.get('x-middleware-request-x-verifik-bridge'), null);
    assert.equal(response.headers.get('x-middleware-request-true-client-ip'), null);
    assert.equal(response.headers.get('x-middleware-request-x-client-ip'), null);
    assert.equal(response.headers.get('x-middleware-request-x-cluster-client-ip'), null);
    assert.equal(response.headers.get('x-middleware-request-fastly-client-ip'), null);
    assert.equal(response.headers.get('x-middleware-request-x-vercel-protection-bypass'), null);
    assert.equal(response.headers.get('x-middleware-request-x-vercel-trusted-oidc-idp-token'), null);
    assert.equal(response.headers.get('x-middleware-request-x-middleware-override-headers'), null);
    assert.equal(response.headers.get('x-middleware-request-x-middleware-request-x-vercel-forwarded-for'), null);
    assert.equal(response.headers.get('x-middleware-request-cookie'), 'session=kept');
    assert.equal(response.headers.get('x-middleware-request-x-verifik-edge-secret'), SECRET);
    assert.equal(response.headers.get('x-middleware-request-authorization'), 'Bearer visitor');
    assert.equal(response.headers.get('x-middleware-request-x-vercel-ip-country'), 'CO');
    assert.equal(response.headers.get('x-verifik-edge-secret'), null);

    const overridden = response.headers.get('x-middleware-override-headers').split(',');
    for (const name of ['x-verifik-client-ip', 'x-vercel-forwarded-for', 'x-forwarded-for', 'x-real-ip', 'x-verifik-edge-secret']) {
        assert.equal(overridden.includes(name), true, name);
    }
    for (const name of ['forwarded', 'cf-connecting-ip', 'x-verifik-bridge', 'true-client-ip', 'x-middleware-override-headers']) {
        assert.equal(overridden.includes(name), false, name);
    }
    const forwarded = JSON.stringify(headerMap(response));
    assert.equal(forwarded.includes(forged), false);
    assert.equal(forwarded.includes(SECRET), true);
    assert.equal(response.headers.get('x-middleware-rewrite').includes(SECRET), false);
    assert.equal(response.headers.get('x-middleware-rewrite').startsWith(`${BACKEND_ORIGIN}/`), true);
});

test('a forged x-real-ip list does not win over request.ip', () => {
    const response = run(
        'https://sandbox.verifik.co/v3/clients/me',
        ENV,
        {
            headers: {
                'x-real-ip': '2.208.200.68, 203.0.113.8',
                'x-vercel-forwarded-for': '2.208.200.68',
                'x-forwarded-for': '2.208.200.68',
                forwarded: 'for=2.208.200.68',
            },
        },
        '2001:db8::10',
    );
    assert.equal(response.headers.get('x-middleware-rewrite'), `${BACKEND_ORIGIN}/v3/clients/me`);
    assert.equal(response.headers.get('x-middleware-request-x-verifik-client-ip'), '2001:db8::10');
    assert.equal(response.headers.get('x-middleware-request-x-vercel-forwarded-for'), '2001:db8::10');
    assert.equal(response.headers.get('x-middleware-request-x-forwarded-for'), '2001:db8::10');
    assert.equal(response.headers.get('x-middleware-request-x-real-ip'), '2001:db8::10');
    assert.equal(JSON.stringify(headerMap(response)).includes('2.208.200.68'), false);
});

test('without a platform address, visitor IP headers are omitted', () => {
    const response = run('https://sandbox.verifik.co/api/clients/me', ENV, {
        headers: {
            'x-vercel-forwarded-for': '2.208.200.68',
            'x-forwarded-for': '203.0.113.8, 2.208.200.68',
            'x-real-ip': 'not-an-ip',
            forwarded: 'for=2.208.200.68',
            'cf-connecting-ip': '2.208.200.68',
            'x-verifik-edge-secret': 'visitor-supplied',
        },
    });
    assert.equal(response.headers.get('x-middleware-rewrite'), `${BACKEND_ORIGIN}/api/clients/me`);
    assert.equal(response.headers.get('x-middleware-request-x-verifik-edge-secret'), SECRET);
    for (const name of ['x-verifik-client-ip', 'x-vercel-forwarded-for', 'x-forwarded-for', 'x-real-ip', 'forwarded', 'cf-connecting-ip']) {
        assert.equal(response.headers.get(`x-middleware-request-${name}`), null, name);
    }
    assert.equal(JSON.stringify(headerMap(response)).includes('2.208.200.68'), false);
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

test('other /api paths still proxy to the Verifik API', () => {
    const response = run('https://sandbox.verifik.co/api/clients/me', ENV);
    assert.equal(response.headers.get('x-middleware-rewrite'), `${BACKEND_ORIGIN}/api/clients/me`);
    assert.equal(response.headers.get('x-middleware-request-x-verifik-edge-secret'), SECRET);
    assert.equal(response.headers.get('x-verifik-edge-secret'), null);
});
