const { describe, it, afterEach, mock } = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");

const AgentModule = require("../src/modules/agent.module");
const ConversationRepository = require("../src/repositories/conversation.repository");
const { setSessionVerifierForTests, resetSessionVerifierForTests } = require("../src/utils/session-auth.util");
const {
	parseInput,
	chatRequestSchema,
	updateConversationSchema,
	proofRequestSchema,
	connectHandoffMintSchema,
	connectHandoffRedeemSchema,
	avalancheRpcRequestSchema,
	walletBalancesQuerySchema,
	mcpJsonRpcRequestSchema,
	mcpToolCallParamsSchema,
	conversationIdParamSchema,
} = require("../src/validation");

const VALID_CONVERSATION_ID = "11111111-1111-4111-8111-111111111111";

describe("zod inbound schemas", () => {
	it("accepts a SPA-shaped chat payload, including null optional fields", () => {
		const parsed = parseInput(chatRequestSchema, {
			message: "Validate this ID",
			conversationId: null,
			paymentTx: null,
			paymentWallet: "0xabc",
			paymentAmount: null,
			paymentChainId: 43114,
			mode: "x402",
			userToken: null,
			images: [],
			pendingToolCall: null,
		});
		assert.equal(parsed.ok, true);
		assert.equal(parsed.data.message, "Validate this ID");
		assert.equal(parsed.data.paymentChainId, 43114);
	});

	it("rejects malformed chat payloads", () => {
		assert.equal(parseInput(chatRequestSchema, { message: { text: "nope" } }).ok, false);
		assert.equal(parseInput(chatRequestSchema, { conversationId: "not-a-uuid" }).ok, false);
		assert.equal(parseInput(chatRequestSchema, { images: "nope" }).ok, false);
		assert.equal(parseInput(chatRequestSchema, { pendingToolCall: ["x"] }).ok, false);
		assert.equal(parseInput(chatRequestSchema, { paymentChainId: { id: 1 } }).ok, false);
		assert.equal(parseInput(chatRequestSchema, { paymentAmount: "not-a-number" }).ok, false);
		assert.equal(parseInput(chatRequestSchema, { paymentAmount: Number.POSITIVE_INFINITY }).ok, false);
	});

	it("accepts finite numeric paymentAmount values and numeric strings", () => {
		const numeric = parseInput(chatRequestSchema, { message: "pay", paymentAmount: 0.05 });
		assert.equal(numeric.ok, true);
		assert.equal(numeric.data.paymentAmount, "0.05");

		const numericString = parseInput(chatRequestSchema, { message: "pay", paymentAmount: "1.25" });
		assert.equal(numericString.ok, true);
		assert.equal(numericString.data.paymentAmount, "1.25");
	});

	it("accepts conversation titles and extra client fields", () => {
		const parsed = parseInput(updateConversationSchema, {
			title: "Renamed chat",
			walletAddress: "ignored-by-server",
		});
		assert.equal(parsed.ok, true);
		assert.equal(parsed.data.title, "Renamed chat");
	});

	it("rejects empty or oversized conversation titles", () => {
		assert.equal(parseInput(updateConversationSchema, { title: "   " }).ok, false);
		assert.equal(parseInput(updateConversationSchema, { title: 12 }).ok, false);
		assert.equal(parseInput(updateConversationSchema, { title: "a".repeat(201) }).ok, false);
		assert.equal(parseInput(updateConversationSchema, {}).ok, false);
	});

	it("validates conversation id path params", () => {
		assert.equal(parseInput(conversationIdParamSchema, { conversationId: VALID_CONVERSATION_ID }).ok, true);
		assert.equal(parseInput(conversationIdParamSchema, { conversationId: "not-a-uuid" }).ok, false);
		assert.equal(parseInput(conversationIdParamSchema, { conversationId: "../etc/passwd" }).ok, false);
	});

	it("validates proof, handoff, RPC, wallet, and MCP payloads", () => {
		assert.equal(
			parseInput(proofRequestSchema, {
				toolName: "colombia_api_identity_lookup",
				args: { documentNumber: "123" },
				result: { ok: true },
				paymentTx: "0xabc",
			}).ok,
			true
		);
		assert.equal(parseInput(proofRequestSchema, { toolName: "t" }).ok, false);

		assert.equal(
			parseInput(connectHandoffMintSchema, {
				audience: "docs",
				origin: "https://docs.verifik.co",
				state: "nonce-123456",
			}).ok,
			true
		);
		assert.equal(parseInput(connectHandoffMintSchema, { audience: 1, origin: "https://docs.verifik.co", state: "nonce-123456" }).ok, false);

		assert.equal(
			parseInput(connectHandoffRedeemSchema, {
				code: "vh_example",
				audience: "mcp",
				origin: "https://mcp.verifik.co",
				state: "nonce-123456",
			}).ok,
			true
		);
		assert.equal(parseInput(connectHandoffRedeemSchema, { audience: "mcp" }).ok, false);

		assert.equal(
			parseInput(avalancheRpcRequestSchema, {
				jsonrpc: "2.0",
				id: 1,
				method: "eth_chainId",
				params: [],
			}).ok,
			true
		);
		assert.equal(parseInput(avalancheRpcRequestSchema, { method: "eth_chainId", params: { bad: true } }).ok, false);

		assert.equal(
			parseInput(walletBalancesQuerySchema, {
				walletAddress: "0x2222222222222222222222222222222222222222",
				chainId: "43114",
			}).ok,
			true
		);
		assert.equal(parseInput(walletBalancesQuerySchema, { walletAddress: "" }).ok, false);

		assert.equal(parseInput(mcpJsonRpcRequestSchema, { jsonrpc: "2.0", id: 1, method: "tools/list" }).ok, true);
		assert.equal(parseInput(mcpJsonRpcRequestSchema, { jsonrpc: "1.0", method: "tools/list" }).ok, false);
		assert.equal(parseInput(mcpToolCallParamsSchema, { name: "smart_report_run", arguments: { systemKey: "co.citizen.essential" } }).ok, true);
		assert.equal(parseInput(mcpToolCallParamsSchema, { arguments: {} }).ok, false);
	});
});

describe("zod HTTP validation errors", { concurrency: false }, () => {
	afterEach(() => {
		mock.restoreAll();
		resetSessionVerifierForTests();
	});

	const withServer = async (fn) => {
		const app = require("../src/index");
		const server = http.createServer(app.callback());
		await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
		const base = `http://127.0.0.1:${server.address().port}`;
		try {
			await fn(base);
		} finally {
			await new Promise((resolve) => server.close(resolve));
		}
	};

	it("returns 400 for malformed chat bodies and 200 for a valid chat body", async () => {
		mock.method(AgentModule, "chatWithAgent", async () => ({ role: "assistant", content: "ok" }));
		await withServer(async (base) => {
			const post = (body) =>
				fetch(`${base}/api/agent/chat`, {
					method: "POST",
					headers: { "content-type": "application/json" },
					body: JSON.stringify(body),
				});

			const invalidType = await post({ message: { text: "nope" } });
			assert.equal(invalidType.status, 400);
			assert.equal(typeof (await invalidType.json()).error, "string");

			const invalidConversation = await post({ message: "hello", conversationId: "not-a-uuid" });
			assert.equal(invalidConversation.status, 400);

			const ok = await post({
				message: "hello",
				conversationId: null,
				paymentTx: null,
				paymentChainId: null,
				images: [],
				pendingToolCall: null,
			});
			assert.equal(ok.status, 200);
			assert.equal((await ok.json()).content, "ok");
		});
	});

	it("returns 400 for invalid conversation updates and path ids", async () => {
		setSessionVerifierForTests(async () => ({ authenticated: true, ownerId: "owner-1" }));
		mock.method(ConversationRepository, "get", () => ({
			id: VALID_CONVERSATION_ID,
			owner_address: "owner-1",
			messages: [],
		}));
		mock.method(ConversationRepository, "updateTitle", (_id, title) => ({ id: VALID_CONVERSATION_ID, title }));

		await withServer(async (base) => {
			const badTitle = await fetch(`${base}/api/agent/conversations/${VALID_CONVERSATION_ID}`, {
				method: "PATCH",
				headers: {
					"content-type": "application/json",
					authorization: "Bearer valid-session-token",
				},
				body: JSON.stringify({ title: "" }),
			});
			assert.equal(badTitle.status, 400);
			assert.equal((await badTitle.json()).error, "A valid title (1-200 characters) is required");

			const badId = await fetch(`${base}/api/agent/history/not-a-uuid`, {
				headers: { authorization: "Bearer valid-session-token" },
			});
			assert.equal(badId.status, 400);
			assert.equal((await badId.json()).error, "Invalid conversation id.");

			const ok = await fetch(`${base}/api/agent/conversations/${VALID_CONVERSATION_ID}`, {
				method: "PATCH",
				headers: {
					"content-type": "application/json",
					authorization: "Bearer valid-session-token",
				},
				body: JSON.stringify({ title: "Updated title", walletAddress: "ignored" }),
			});
			assert.equal(ok.status, 200);
			assert.equal((await ok.json()).title, "Updated title");
		});
	});

	it("returns 400 for malformed MCP, RPC, wallet, proof, and handoff inputs", async () => {
		process.env.INTERNAL_PROOF_SECRET = "zod-proof-secret";
		await withServer(async (base) => {
			const mcp = await fetch(`${base}/mcp`, {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({ jsonrpc: "1.0", method: "tools/list", id: 1 }),
			});
			assert.equal(mcp.status, 400);
			assert.equal((await mcp.json()).error.message, "Invalid JSON-RPC 2.0 request");

			const rpc = await fetch(`${base}/api/agent/avalanche-rpc`, {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({ method: "eth_chainId", params: { bad: true } }),
			});
			assert.equal(rpc.status, 400);
			assert.equal((await rpc.json()).code, "BadRequest");

			const wallet = await fetch(`${base}/api/agent/wallet-balances`);
			assert.equal(wallet.status, 400);
			assert.equal((await wallet.json()).code, "MissingParameter");

			const proof = await fetch(`${base}/api/agent/proof`, {
				method: "POST",
				headers: {
					"content-type": "application/json",
					"x-internal-proof-secret": "zod-proof-secret",
				},
				body: JSON.stringify({ toolName: 12, result: { ok: true }, paymentTx: "0x1" }),
			});
			assert.equal(proof.status, 400);
			assert.equal((await proof.json()).error, "toolName, result, and paymentTx are required");

			const handoff = await fetch(`${base}/api/agent/connect-handoff/redeem`, {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({ code: 99, audience: "docs", origin: "https://docs.verifik.co", state: "nonce-123456" }),
			});
			assert.equal(handoff.status, 400);
			assert.equal((await handoff.json()).code, "BadRequest");
		});
	});
});
