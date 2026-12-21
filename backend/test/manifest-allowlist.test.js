const { describe, it, before, after } = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const { acceptClientTokens, resetClientTokenVerifiers } = require("./helpers/accept-client-tokens");

const config = require("../src/config");
const manifest = require("../src/config/tools-manifest.json");
const { findListedTool } = require("../src/utils/manifest-routes");
const x402Middleware = require("../src/middleware/x402");
const { buildUpstreamHeaders } = require("../src/controllers/proxyController");

const SERVICE_TOKEN = "svc-test-token-not-real";
const FAKE_HASH = `0x${"ab".repeat(32)}`;
const cedula = manifest.endpoints.find((t) => t.id === "colombia_api_identity_lookup");

const runGate = async ({ method = "GET", path, headers = {} }) => {
	let nextCalled = false;
	const ctx = { method, path, header: { ...headers }, state: {}, set() {}, get: (n) => headers[String(n).toLowerCase()] || "" };
	await x402Middleware(ctx, async () => {
		nextCalled = true;
	});
	return { ctx, nextCalled };
};

describe("manifest allowlist", () => {
	let savedToken;
	before(() => {
		savedToken = config.verifik.serviceToken;
		config.verifik.serviceToken = SERVICE_TOKEN;
		acceptClientTokens();
	});
	after(() => {
		config.verifik.serviceToken = savedToken;
		resetClientTokenVerifiers();
	});

	it("resolves every listed tool by public path, verifikPath and /api alias", () => {
		for (const tool of manifest.endpoints) {
			const method = String(tool.method || "GET").toUpperCase();
			const publicPath = new URL(tool.url).pathname;
			for (const route of [publicPath, tool.verifikPath, `/api${tool.verifikPath}`]) {
				const found = findListedTool(route, method);
				assert.ok(found, `${tool.id} must stay allowed at ${method} ${route}`);
				// Several tools can share one route and method; the first listed wins, as before.
				const first = manifest.endpoints.find(
					(t) =>
						String(t.method || "GET").toUpperCase() === method &&
						[new URL(t.url).pathname, t.verifikPath, `/api${t.verifikPath}`].includes(route),
				);
				assert.equal(found.priceUsd, first.priceUsd, `${tool.id} price at ${route}`);
			}
		}
	});

	it("does not list unknown paths, suffixes, case or dot-segment variants, or wrong methods", () => {
		for (const path of [
			"/api/co/clients",
			"/v2/clients",
			"/cedula",
			"/co/cedula",
			"/api/co/cedula/not-a-tool",
			"/api/co/cedula/../clients",
			"/API/CO/CEDULA",
			"/api/proxy",
			"/",
		]) {
			assert.equal(findListedTool(path, "GET"), null, path);
		}
		assert.equal(findListedTool("/api/co/cedula", "DELETE"), null);
		assert.equal(findListedTool("/api/co/cedula", "POST"), null);
		assert.ok(findListedTool("/api/co/cedula", "HEAD"));
		assert.ok(findListedTool("/api/co/cedula/", "GET"));
	});

	it("prices the /api/v2 alias at the tool price, not the old $0.05 default", async () => {
		assert.equal(cedula.priceUsd, 0.3);
		for (const path of ["/api/co/cedula", "/v2/co/cedula", "/api/v2/co/cedula"]) {
			const { ctx, nextCalled } = await runGate({ path });
			assert.equal(nextCalled, false);
			assert.equal(ctx.status, 402, path);
			assert.equal(ctx.body.priceUsd, 0.3, path);
		}
	});

	it("returns 404, never a price, for an unlisted path without a caller credential", async () => {
		for (const headers of [
			{},
			{ "x-payment-tx": FAKE_HASH },
			{ authorization: `Bearer ${SERVICE_TOKEN}`, "x-payment-tx": FAKE_HASH },
		]) {
			const { ctx, nextCalled } = await runGate({ path: "/api/co/clients", headers });
			assert.equal(nextCalled, false);
			assert.equal(ctx.status, 404);
			assert.equal(ctx.body.code, "NotFound");
			assert.equal(ctx.state.payment, undefined);
		}
		const viaProxy = await runGate({
			path: "/api/proxy",
			headers: { "x-target-url": "https://api.verifik.co/v2/clients", "x-payment-tx": FAKE_HASH },
		});
		assert.equal(viaProxy.ctx.status, 404);
		const bare = await runGate({ path: "/api/proxy", headers: { "x-payment-tx": FAKE_HASH } });
		assert.equal(bare.ctx.status, 404);
	});

	it("keeps the caller's own bearer (credits mode) flowing on unlisted paths", async () => {
		const { nextCalled, ctx } = await runGate({
			path: "/api/proxy",
			headers: { "x-target-url": "/v2/smart-reports", authorization: "Bearer client-session-token" },
		});
		assert.equal(nextCalled, true);
		assert.equal(ctx.status, undefined);
	});

	it("attaches the shared service token only for listed tools after payment", () => {
		const mk = (path, method = "GET") => ({
			method,
			path,
			get: (n) => ({ "x-payment-tx": FAKE_HASH }[String(n).toLowerCase()] || ""),
			header: {},
			ip: "127.0.0.1",
		});
		const listed = buildUpstreamHeaders(mk("/api/co/cedula"), "/v2/co/cedula");
		assert.equal(listed.Authorization, `Bearer ${SERVICE_TOKEN}`);

		const unlisted = buildUpstreamHeaders(mk("/api/co/clients"), "/v2/co/clients");
		assert.equal(unlisted.Authorization, undefined);

		const wrongMethod = buildUpstreamHeaders(mk("/api/co/cedula", "DELETE"), "/v2/co/cedula");
		assert.equal(wrongMethod.Authorization, undefined);
	});

	it("end to end: unlisted /api/proxy is 404, a listed target still gets the payment checks", async () => {
		const app = require("../src/index");
		const server = http.createServer(app.callback());
		await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
		const base = `http://127.0.0.1:${server.address().port}`;
		try {
			const unlisted = await fetch(`${base}/api/proxy`, { headers: { "x-payment-tx": FAKE_HASH } });
			assert.equal(unlisted.status, 404);
			const noTarget = await fetch(`${base}/api/co/clients`);
			assert.equal(noTarget.status, 404);
			const listed = await fetch(`${base}/api/proxy`, {
				headers: { "x-target-url": "/v2/co/cedula", "x-payment-tx": "0xnot-a-hash" },
			});
			assert.equal(listed.status, 402);
			assert.match((await listed.json()).error, /invalid/i);
		} finally {
			await new Promise((resolve) => server.close(resolve));
		}
	});
});
