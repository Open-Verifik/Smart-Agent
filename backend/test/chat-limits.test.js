const { describe, it, afterEach, mock } = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");

const AgentModule = require("../src/modules/agent.module");
const Controller = require("../src/controllers/agent.controller");
const ConversationRepository = require("../src/repositories/conversation.repository");
const { LIMITS, validateChatRequest, trimHistory, decodedBase64Bytes } = require("../src/utils/chat-limits.util");
const { setSessionVerifierForTests, resetSessionVerifierForTests } = require("../src/utils/session-auth.util");

const png = (bytes) => `data:image/png;base64,${Buffer.alloc(bytes, 1).toString("base64")}`;

describe("chat request validation", () => {
	it("accepts a normal request", () => {
		assert.deepEqual(validateChatRequest({ message: "hello", images: [png(1000)], mode: "x402" }), { ok: true });
		assert.deepEqual(validateChatRequest({ paymentTx: "0xabc", pendingToolCall: { tool: "t", args: {} } }), { ok: true });
		assert.deepEqual(validateChatRequest({ message: "pay", paymentAmount: 0.05 }), { ok: true });
		assert.deepEqual(validateChatRequest({ message: "pay", paymentAmount: "1.25" }), { ok: true });
	});

	it("rejects non-finite paymentAmount values", () => {
		assert.equal(validateChatRequest({ message: "pay", paymentAmount: Number.NaN }).status, 400);
		assert.equal(validateChatRequest({ message: "pay", paymentAmount: "abc" }).status, 400);
	});

	it("rejects non-object bodies and wrong types", () => {
		for (const body of [null, "x", [], 5]) assert.equal(validateChatRequest(body).status, 400);
		assert.equal(validateChatRequest({ message: { a: 1 } }).status, 400);
		assert.equal(validateChatRequest({ images: "nope" }).status, 400);
		assert.equal(validateChatRequest({ conversationId: "x".repeat(500) }).status, 400);
	});

	it("caps the message at 4000 characters", () => {
		assert.equal(LIMITS.maxMessageChars, 4000);
		assert.equal(validateChatRequest({ message: "a".repeat(4000) }).ok, true);
		const tooLong = validateChatRequest({ message: "a".repeat(4001) });
		assert.equal(tooLong.status, 413);
		assert.equal(tooLong.ok, false);
		assert.doesNotMatch(tooLong.error, /gemini|google|model|token/i);
	});

	it("caps image count, type and decoded size", () => {
		assert.equal(LIMITS.maxImages, 3);
		assert.equal(validateChatRequest({ images: [png(10), png(10), png(10)] }).ok, true);
		assert.equal(validateChatRequest({ images: [png(10), png(10), png(10), png(10)] }).status, 400);
		assert.equal(validateChatRequest({ images: ["data:text/html;base64,AAAA"] }).status, 400);
		assert.equal(validateChatRequest({ images: ["not a data url"] }).status, 400);
		assert.equal(validateChatRequest({ images: [42] }).status, 400);

		assert.equal(validateChatRequest({ images: [png(5 * 1024 * 1024)] }).ok, true);
		const big = validateChatRequest({ images: [png(5 * 1024 * 1024 + 1)] });
		assert.equal(big.status, 413);
		assert.equal(big.error, "Image is too large.");
	});

	it("computes decoded size from base64 length", () => {
		for (const n of [0, 1, 2, 3, 4, 100, 1001]) {
			assert.equal(decodedBase64Bytes(Buffer.alloc(n, 7).toString("base64")), n);
		}
	});

	it("bounds the pending tool call", () => {
		const huge = { tool: "t", args: { a: "x".repeat(LIMITS.maxPendingToolCallChars) } };
		assert.equal(validateChatRequest({ pendingToolCall: huge }).status, 413);
	});

	it("keeps only the last 40 history entries (20 turns)", () => {
		const history = Array.from({ length: 100 }, (_v, i) => ({ role: "user", content: String(i) }));
		const trimmed = trimHistory(history);
		assert.equal(trimmed.length, 40);
		assert.equal(trimmed[0].content, "60");
		assert.equal(trimmed.at(-1).content, "99");
		assert.equal(trimHistory(history.slice(0, 5)).length, 5);
		assert.deepEqual(trimHistory(undefined), []);
	});
});

describe("chat route limits", { concurrency: false }, () => {
	afterEach(() => {
		mock.restoreAll();
		resetSessionVerifierForTests();
	});

	it("controller trims stored history before calling the model", async () => {
		setSessionVerifierForTests(async () => ({ authenticated: true, ownerId: "client-owner-1" }));
		const convId = "11111111-1111-4111-8111-111111111111";
		const stored = Array.from({ length: 100 }, (_v, i) => ({ role: "user", content: String(i) }));
		mock.method(ConversationRepository, "get", () => ({ id: convId, owner_address: "client-owner-1", messages: stored }));
		mock.method(ConversationRepository, "appendMessages", () => ({}));
		let seenHistory = null;
		mock.method(AgentModule, "chatWithAgent", async (_msg, history) => {
			seenHistory = history;
			return { role: "assistant", content: "ok" };
		});
		const ctx = {
			request: { body: { message: "hi", conversationId: convId } },
			headers: { authorization: "Bearer valid-session-token" },
			query: {},
			params: {},
		};
		await Controller.chat(ctx);
		assert.equal(ctx.status ?? 200, 200);
		assert.equal(seenHistory.length, 40);
		assert.equal(seenHistory.at(-1).content, "99");
	});

	it("controller rejects an over-long message before any model call", async () => {
		let called = false;
		mock.method(AgentModule, "chatWithAgent", async () => {
			called = true;
			return {};
		});
		const ctx = { request: { body: { message: "a".repeat(4001) } }, headers: {}, query: {}, params: {} };
		await Controller.chat(ctx);
		assert.equal(ctx.status, 413);
		assert.equal(called, false);
	});

	it("serves a smaller body limit on /api/agent/chat than on other routes", async () => {
		mock.method(AgentModule, "chatWithAgent", async () => ({ role: "assistant", content: "ok" }));
		mock.method(ConversationRepository, "create", () => ({ id: "c-new" }));
		mock.method(ConversationRepository, "appendMessages", () => ({}));
		const app = require("../src/index");
		const server = http.createServer(app.callback());
		await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
		const base = `http://127.0.0.1:${server.address().port}`;
		const post = (path, body) =>
			fetch(`${base}${path}`, { method: "POST", headers: { "content-type": "application/json" }, body });
		try {
			const filler = JSON.stringify({ message: "ok", pad: "a".repeat(1700 * 1024) });

			const chatTooBig = await post("/api/agent/chat", filler);
			assert.equal(chatTooBig.status, 413);
			assert.deepEqual(await chatTooBig.json(), { error: "Request is too large." });

			// Same size on another route is still inside the 2 MB default limit.
			const other = await post("/mcp", filler);
			assert.equal(other.status, 400);

			const longMessage = await post("/api/agent/chat", JSON.stringify({ message: "a".repeat(4001) }));
			assert.equal(longMessage.status, 413);
			assert.match((await longMessage.json()).error, /too long/i);

			const fourImages = await post(
				"/api/agent/chat",
				JSON.stringify({ message: "x", images: [png(10), png(10), png(10), png(10)] }),
			);
			assert.equal(fourImages.status, 400);

			const ok = await post("/api/agent/chat", JSON.stringify({ message: "hello" }));
			assert.equal(ok.status, 200);
			assert.equal((await ok.json()).content, "ok");
		} finally {
			await new Promise((resolve) => server.close(resolve));
		}
	});
});
