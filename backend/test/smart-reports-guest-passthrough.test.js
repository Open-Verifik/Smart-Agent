const { describe, it } = require("node:test");
const assert = require("node:assert/strict");

const { isPublicPassthroughPath } = require("../src/config/public-passthrough-paths");
const x402Middleware = require("../src/middleware/x402");
const smartReportAuthGuard = require("../src/middleware/smartReportAuthGuard");
const { buildUpstreamHeaders, decodeBody } = require("../src/controllers/proxyController");

const ID = "6b21d5519a7d62285d95f277";
const CATALOG = "/v2/smartcheck/catalog";
const ALLOWED = [
	["POST", "/v2/projects/phone-login"],
	["POST", "/v2/projects/phone-login/confirm"],
	["POST", `${CATALOG}/session/challenge`],
	["POST", `${CATALOG}/session`],
	["GET", `${CATALOG}/app-config`],
	["GET", `${CATALOG}/templates`],
	["GET", `${CATALOG}/presets`],
	["GET", `${CATALOG}/batch-configurations/${ID}`],
	["GET", `${CATALOG}/batch-configurations/${ID}/input-schema`],
	["POST", `${CATALOG}/templates/${ID}/preview`],
];
const DENIED = [
	["GET", CATALOG],
	["GET", `${CATALOG}/other`],
	["GET", `${CATALOG}/templates/${ID}`],
	["GET", `${CATALOG}/templates/${ID}/preview/extra`],
	["GET", `${CATALOG}/batch-configurations`],
	["GET", `${CATALOG}/batch-configurations/not-an-id`],
	["GET", `${CATALOG}/../../clients/me`],
	["POST", "/v2/projects/phone-login/other"],
	["GET", "/v2/projects"],
	["GET", "/v2/smart-report-app/config"],
	["GET", "/v2/smartcheck/payment-return"],
];
const METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE"];

const fakeCtx = (method, path, header = {}) => ({
	method,
	path,
	header,
	headers: header,
	state: {},
	status: 0,
	body: null,
	get: (name) => header[String(name).toLowerCase()] || "",
	set() {},
});

const passes = async (method, path) => {
	const ctx = fakeCtx(method, path);
	let reached = false;
	await smartReportAuthGuard(ctx, () => x402Middleware(ctx, async () => (reached = true)));
	return reached;
};

describe("SMART Reports app routes without a session", () => {
	it("lets each route through with its own method only", async () => {
		for (const [method, path] of ALLOWED) {
			for (const candidate of METHODS) {
				assert.equal(await passes(candidate, path), candidate === method, `${candidate} ${path}`);
			}
			assert.equal(isPublicPassthroughPath(path), false, `${path} without a method`);
		}
	});

	it("keeps everything around them closed", async () => {
		for (const [method, path] of DENIED) assert.equal(await passes(method, path), false, `${method} ${path}`);
	});

	it("forwards the app signature to the catalog and nowhere else", () => {
		const signature = { "x-app-time": "1", "x-app-nonce": "n", "x-app-signature": "s" };
		const catalog = buildUpstreamHeaders(fakeCtx("GET", `${CATALOG}/templates`, signature), `${CATALOG}/templates`);
		const other = buildUpstreamHeaders(fakeCtx("GET", "/v2/clients/me", signature), "/v2/clients/me");

		for (const [name, value] of Object.entries(signature)) {
			assert.equal(catalog[name], value);
			assert.equal(other[name], undefined);
		}
		assert.equal(catalog.Authorization, undefined);
	});

	it("keeps files as bytes and parses the rest", () => {
		const pdf = Buffer.from([0x25, 0x50, 0x44, 0x46, 0xff, 0xfe, 0x00]);
		assert.equal(decodeBody(pdf, "application/pdf"), pdf);
		assert.deepEqual(decodeBody(Buffer.from('{"a":"ñ"}'), "application/json; charset=utf-8"), { a: "ñ" });
		assert.equal(decodeBody(Buffer.from("hola"), "text/plain"), "hola");
		assert.equal(decodeBody(Buffer.alloc(0), undefined), "");
	});
});
