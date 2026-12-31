const { describe, it } = require("node:test");
const assert = require("node:assert/strict");

const axios = require("axios");
const { handleRequest } = require("../src/controllers/proxyController");

const forwardedParams = async (query) => {
	const previousAdapter = axios.defaults.adapter;
	let forwarded = null;
	axios.defaults.adapter = async (requestConfig) => {
		forwarded = new URL(axios.getUri(requestConfig)).searchParams;
		return {
			status: 200,
			statusText: "OK",
			headers: { "content-type": "application/json" },
			data: Buffer.from('{"data":[]}'),
			config: requestConfig,
		};
	};
	try {
		const ctx = {
			method: "GET",
			path: "/v2/document-types",
			header: {},
			headers: {},
			get: () => "",
			set: () => {},
			req: { socket: { remoteAddress: "127.0.0.1" } },
			request: { body: undefined },
			state: {},
			query,
		};
		await handleRequest(ctx);
		assert.equal(ctx.status, 200);
	} finally {
		axios.defaults.adapter = previousAdapter;
	}
	return forwarded;
};

describe("proxyController query forwarding", () => {
	it("keeps the name of a repeated filter", async () => {
		const params = await forwardedParams({ in_category: ["government_id", "passport", "license"], where_status: "active" });
		assert.deepEqual(params.getAll("in_category"), ["government_id", "passport", "license"]);
		assert.equal(params.has("in_category[]"), false);
		assert.equal(params.get("where_status"), "active");
	});

	it("leaves names that already end in brackets as they came", async () => {
		const params = await forwardedParams({ "populates[]": ["client", "assignee"] });
		assert.deepEqual(params.getAll("populates[]"), ["client", "assignee"]);
	});
});
