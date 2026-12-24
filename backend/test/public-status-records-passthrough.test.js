const { describe, it } = require("node:test");
const assert = require("node:assert/strict");

const { isPublicPassthroughPath } = require("../src/config/public-passthrough-paths");
const x402Middleware = require("../src/middleware/x402");
const { buildUpstreamHeaders } = require("../src/controllers/proxyController");

const fakeCtx = (method, path, headers = {}) => {
	const lower = {};
	for (const [k, v] of Object.entries(headers)) lower[k.toLowerCase()] = v;
	return {
		method,
		path,
		header: lower,
		headers: lower,
		state: {},
		status: 0,
		body: null,
		called: false,
		get(name) {
			return lower[String(name).toLowerCase()] || "";
		},
		set() {},
	};
};

describe("public /v2/public/api-status-records GET-only passthrough", () => {
	it("allows exact GET /v2/public/api-status-records without a bearer token", async () => {
		assert.equal(isPublicPassthroughPath("/v2/public/api-status-records", "GET"), true);
		assert.equal(isPublicPassthroughPath("/v2/public/api-status-records", "get"), true);

		const ctx = fakeCtx("GET", "/v2/public/api-status-records");
		await x402Middleware(ctx, async () => {
			ctx.called = true;
		});
		assert.equal(ctx.called, true);
		assert.equal(ctx.status, 0);
	});

	it("blocks non-GET methods and omitted method on /v2/public/api-status-records", async () => {
		assert.equal(isPublicPassthroughPath("/v2/public/api-status-records"), false);
		for (const method of ["POST", "PUT", "PATCH", "DELETE", "HEAD"]) {
			assert.equal(isPublicPassthroughPath("/v2/public/api-status-records", method), false);
			const ctx = fakeCtx(method, "/v2/public/api-status-records");
			await x402Middleware(ctx, async () => {
				ctx.called = true;
			});
			assert.equal(ctx.called, false, `${method} must not pass through`);
			assert.equal(ctx.status, 404);
		}
	});

	it("does not open subpaths, sibling public paths, or protected status/client paths", async () => {
		const denied = [
			"/v2/public/api-status-records/123",
			"/v2/public/api-status-records/extra/path",
			"/v2/public/app-features/countries",
			"/v2/public/app-features/ocr_scan_gpt",
			"/v2/api-status-records",
			"/v2/clients/me",
		];
		for (const path of denied) {
			assert.equal(isPublicPassthroughPath(path, "GET"), false, `${path} must stay denied`);
			const ctx = fakeCtx("GET", path);
			await x402Middleware(ctx, async () => {
				ctx.called = true;
			});
			assert.equal(ctx.called, false, `${path} must not pass through`);
			assert.equal(ctx.status, 404);
		}
	});

	it("never attaches shared service token or payment headers on public status passthrough", () => {
		const ctx = fakeCtx("GET", "/v2/public/api-status-records");
		const headers = buildUpstreamHeaders(ctx, "/v2/public/api-status-records");
		assert.equal(headers.Authorization, undefined);
		assert.equal(headers["x-payment-tx"], undefined);
		assert.equal(headers["x-wallet-address"], undefined);
		assert.equal(headers["x-payment-amount"], undefined);

		const ctxWithTx = fakeCtx("GET", "/v2/public/api-status-records", {
			"x-payment-tx": "0x1234",
		});
		const headersWithTx = buildUpstreamHeaders(ctxWithTx, "/v2/public/api-status-records");
		assert.equal(headersWithTx.Authorization, undefined);
	});
});

describe("public /v2/public/app-features GET-only passthrough", () => {
	it("allows exact GET /v2/public/app-features without a bearer token", async () => {
		assert.equal(isPublicPassthroughPath("/v2/public/app-features", "GET"), true);
		const ctx = fakeCtx("GET", "/v2/public/app-features");
		await x402Middleware(ctx, async () => {
			ctx.called = true;
		});
		assert.equal(ctx.called, true);
		assert.equal(ctx.status, 0);
	});

	it("blocks non-GET methods on /v2/public/app-features", async () => {
		assert.equal(isPublicPassthroughPath("/v2/public/app-features"), false);
		for (const method of ["POST", "PUT", "PATCH", "DELETE", "HEAD"]) {
			assert.equal(isPublicPassthroughPath("/v2/public/app-features", method), false);
			const ctx = fakeCtx(method, "/v2/public/app-features");
			await x402Middleware(ctx, async () => {
				ctx.called = true;
			});
			assert.equal(ctx.called, false, method + " must not pass through");
			assert.equal(ctx.status, 404);
		}
	});

	it("never attaches shared service token or payment headers on public app-features passthrough", () => {
		const ctx = fakeCtx("GET", "/v2/public/app-features", { "x-payment-tx": "0x1234" });
		const headers = buildUpstreamHeaders(ctx, "/v2/public/app-features");
		assert.equal(headers.Authorization, undefined);
	});
});

describe("public /v2/public/pricing-tables/display GET-only passthrough", () => {
	it("allows exact GET /v2/public/pricing-tables/display without a bearer token", async () => {
		assert.equal(isPublicPassthroughPath("/v2/public/pricing-tables/display", "GET"), true);
		const ctx = fakeCtx("GET", "/v2/public/pricing-tables/display");
		await x402Middleware(ctx, async () => {
			ctx.called = true;
		});
		assert.equal(ctx.called, true);
		assert.equal(ctx.status, 0);
	});

	it("blocks non-GET methods on /v2/public/pricing-tables/display", async () => {
		assert.equal(isPublicPassthroughPath("/v2/public/pricing-tables/display"), false);
		for (const method of ["POST", "PUT", "PATCH", "DELETE", "HEAD"]) {
			assert.equal(isPublicPassthroughPath("/v2/public/pricing-tables/display", method), false);
			const ctx = fakeCtx(method, "/v2/public/pricing-tables/display");
			await x402Middleware(ctx, async () => {
				ctx.called = true;
			});
			assert.equal(ctx.called, false, method + " must not pass through");
			assert.equal(ctx.status, 404);
		}
	});
});

