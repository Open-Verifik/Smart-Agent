const { describe, it } = require("node:test");
const assert = require("node:assert/strict");

const { buildUpstreamHeaders } = require("../src/controllers/proxyController");

const makeCtx = (headers = {}, extra = {}) => {
	const lower = {};
	for (const [k, v] of Object.entries(headers)) lower[k.toLowerCase()] = v;
	return {
		method: "GET",
		path: "/v2/projects/kyc/ip-location",
		header: lower,
		headers: lower,
		get: (name) => lower[String(name).toLowerCase()] || "",
		req: { socket: { remoteAddress: extra.remoteAddress || "127.0.0.1" } },
		...extra,
	};
};

describe("proxyController buildUpstreamHeaders client IP forwarding", () => {
	it("forwards Vercel platform x-real-ip as x-verifik-client-ip alongside edge secret and ignores spoofed headers", () => {
		const prevVercel = process.env.VERCEL;
		const prevSecret = process.env.TRUSTED_EDGE_PROXY_SECRET;
		process.env.VERCEL = "1";
		process.env.TRUSTED_EDGE_PROXY_SECRET = "test-edge-secret-at-least-24-chars-long";
		try {
			const ctx = makeCtx({
				"x-real-ip": "203.0.113.42",
				"x-forwarded-for": "1.1.1.1, 8.8.8.8",
				"x-vercel-forwarded-for": "1.1.1.1",
				"x-verifik-client-ip": "1.1.1.1",
				"x-verifik-edge-secret": "visitor-spoofed-secret",
			});
			const out = buildUpstreamHeaders(ctx, "/v2/projects/kyc/ip-location");
			assert.equal(out["x-verifik-client-ip"], "203.0.113.42");
			assert.equal(out["x-forwarded-for"], "203.0.113.42");
			assert.equal(out["x-verifik-edge-secret"], "test-edge-secret-at-least-24-chars-long");
			assert.equal(out["x-vercel-forwarded-for"], undefined);
		} finally {
			if (prevVercel === undefined) delete process.env.VERCEL;
			else process.env.VERCEL = prevVercel;
			if (prevSecret === undefined) delete process.env.TRUSTED_EDGE_PROXY_SECRET;
			else process.env.TRUSTED_EDGE_PROXY_SECRET = prevSecret;
		}
	});

	it("omits x-verifik-client-ip and x-forwarded-for when client IP cannot be determined", () => {
		const prevVercel = process.env.VERCEL;
		delete process.env.VERCEL;
		try {
			const ctx = makeCtx(
				{
					"x-forwarded-for": "1.1.1.1",
					"x-verifik-client-ip": "1.1.1.1",
				},
				{ req: { socket: {} } }
			);
			const out = buildUpstreamHeaders(ctx, "/v2/projects/kyc/ip-location");
			assert.equal(out["x-verifik-client-ip"], undefined);
			assert.equal(out["x-forwarded-for"], undefined);
		} finally {
			if (prevVercel === undefined) delete process.env.VERCEL;
			else process.env.VERCEL = prevVercel;
		}
	});
});
