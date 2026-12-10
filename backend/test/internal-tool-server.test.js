const { describe, it, afterEach, mock } = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");

const config = require("../src/config");
const AgentModule = require("../src/modules/agent.module");
const Controller = require("../src/controllers/agent.controller");
const {
	getInternalToolBaseUrl,
	resetInternalToolServerForTests,
} = require("../src/utils/internal-tool-server");

const TOOL = "colombia_api_identity_lookup";
const ARGS = { documentType: "CC", documentNumber: "123456" };
const ENV_KEYS = ["VERCEL", "INTERNAL_TOOL_BASE_URL"];
const savedEnv = Object.fromEntries(ENV_KEYS.map((key) => [key, process.env[key]]));

const restoreEnv = () => {
	for (const key of ENV_KEYS) {
		if (savedEnv[key] === undefined) delete process.env[key];
		else process.env[key] = savedEnv[key];
	}
};

const listen = (handler) =>
	new Promise((resolve) => {
		const server = http.createServer(handler);
		server.listen(0, "127.0.0.1", () => resolve(server));
	});
const close = (server) => new Promise((resolve) => server.close(resolve));

describe("internal tool base URL", { concurrency: false }, () => {
	afterEach(() => {
		mock.restoreAll();
		restoreEnv();
		resetInternalToolServerForTests();
	});

	it("uses loopback on the configured port outside serverless", async () => {
		delete process.env.INTERNAL_TOOL_BASE_URL;
		const base = await getInternalToolBaseUrl({ serverless: false });
		assert.equal(base, `http://127.0.0.1:${config.port}`);
	});

	it("honours INTERNAL_TOOL_BASE_URL", async () => {
		process.env.INTERNAL_TOOL_BASE_URL = "http://127.0.0.1:4999/";
		assert.equal(await getInternalToolBaseUrl({ serverless: true }), "http://127.0.0.1:4999");
	});

	it("serves the app on a private ephemeral loopback port when serverless, once", async () => {
		delete process.env.INTERNAL_TOOL_BASE_URL;
		let loads = 0;
		const fakeApp = {
			callback: () => (req, res) => {
				res.setHeader("content-type", "application/json");
				res.end(JSON.stringify({ path: req.url }));
			},
		};
		const loadApp = () => {
			loads += 1;
			return fakeApp;
		};
		const [first, second] = await Promise.all([
			getInternalToolBaseUrl({ serverless: true, loadApp }),
			getInternalToolBaseUrl({ serverless: true, loadApp }),
		]);
		assert.equal(first, second);
		assert.equal(loads, 1);
		assert.match(first, /^http:\/\/127\.0\.0\.1:\d+$/);
		assert.notEqual(first, `http://127.0.0.1:${config.port}`);
		const body = await (await fetch(`${first}/ping`)).json();
		assert.equal(body.path, "/ping");
	});

	it("reports a start failure and retries next time", async () => {
		delete process.env.INTERNAL_TOOL_BASE_URL;
		await assert.rejects(
			getInternalToolBaseUrl({
				serverless: true,
				loadApp: () => {
					throw new Error("boom");
				},
			}),
			/boom/,
		);
		const ok = await getInternalToolBaseUrl({
			serverless: true,
			loadApp: () => ({ callback: () => (_req, res) => res.end("ok") }),
		});
		assert.match(ok, /^http:\/\/127\.0\.0\.1:\d+$/);
	});
});

describe("executeTool through the internal gate", { concurrency: false }, () => {
	afterEach(() => {
		mock.restoreAll();
		restoreEnv();
		resetInternalToolServerForTests();
	});

	it("rewrites the public tool URL and keeps credits mode on the user's bearer", async () => {
		let seen = null;
		const stub = await listen((req, res) => {
			seen = { url: req.url, auth: req.headers.authorization, payment: req.headers["x-payment-tx"] };
			res.setHeader("content-type", "application/json");
			res.end(JSON.stringify({ data: { fullName: "Test Person" } }));
		});
		try {
			process.env.INTERNAL_TOOL_BASE_URL = `http://127.0.0.1:${stub.address().port}`;
			const result = await AgentModule.executeTool(TOOL, ARGS, null, null, null, "user-session-token", null);
			assert.equal(result.status, "success");
			assert.equal(result.data.data.fullName, "Test Person");
			assert.match(seen.url, /^\/api\/co\/cedula/);
			assert.equal(seen.auth, "Bearer user-session-token");
			assert.equal(seen.payment, undefined);
		} finally {
			await close(stub);
		}
	});

	it("passes a 402 challenge through as payment_required, not an error", async () => {
		const stub = await listen((_req, res) => {
			res.statusCode = 402;
			res.setHeader("content-type", "application/json");
			res.end(JSON.stringify({ priceUsd: 0.05, chainId: 43114, receiver_address: "0x0000000000000000000000000000000000000001" }));
		});
		try {
			process.env.INTERNAL_TOOL_BASE_URL = `http://127.0.0.1:${stub.address().port}`;
			const result = await AgentModule.executeTool(TOOL, ARGS, null, null, null, null, null);
			assert.equal(result.status, "payment_required");
			assert.equal(result.details.toolName, TOOL);
			assert.equal(result.details.priceUsd, 0.05);
		} finally {
			await close(stub);
		}
	});

	it("returns a generic message when the internal gate is unreachable", async () => {
		process.env.INTERNAL_TOOL_BASE_URL = "http://127.0.0.1:1";
		const result = await AgentModule.executeTool(TOOL, ARGS, null, null, null, "user-session-token", null);
		assert.equal(result.status, "error");
		assert.doesNotMatch(result.error, /ECONNREFUSED|127\.0\.0\.1|connect/i);
		assert.match(result.error, /temporarily unavailable/i);
	});

	it("hides upstream error text from the client", async () => {
		const stub = await listen((_req, res) => {
			res.statusCode = 404;
			res.setHeader("content-type", "application/json");
			res.end(JSON.stringify({ message: "internal-upstream-detail-xyz" }));
		});
		try {
			process.env.INTERNAL_TOOL_BASE_URL = `http://127.0.0.1:${stub.address().port}`;
			const result = await AgentModule.executeTool(TOOL, ARGS, null, null, null, "user-session-token", null);
			assert.equal(result.status, "error");
			assert.equal(result.error.includes("internal-upstream-detail-xyz"), false);
			assert.doesNotMatch(result.error, /\b404\b/);
		} finally {
			await close(stub);
		}
	});

	it("serverless mode reaches the real x402 gate and returns a 402 prompt", async () => {
		delete process.env.INTERNAL_TOOL_BASE_URL;
		process.env.VERCEL = "1";
		const result = await AgentModule.executeTool(TOOL, ARGS, null, null, null, null, null);
		assert.equal(result.status, "payment_required");
		assert.equal(result.details.toolName, TOOL);
		assert.ok(result.details.receiver_address || result.details.wallet);
	});
});

describe("chat controller errors", { concurrency: false }, () => {
	afterEach(() => mock.restoreAll());

	it("does not return raw exception text to the client", async () => {
		mock.method(AgentModule, "chatWithAgent", async () => {
			throw new Error("connect ECONNREFUSED 127.0.0.1:3060");
		});
		const ctx = { request: { body: { message: "hello" } }, headers: {}, query: {}, params: {} };
		await Controller.chat(ctx);
		assert.equal(ctx.status, 500);
		assert.equal(JSON.stringify(ctx.body).includes("ECONNREFUSED"), false);
		assert.equal(typeof ctx.body.error, "string");
	});
});
