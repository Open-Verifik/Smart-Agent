const { describe, it, before, after } = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("crypto");
const { ethers } = require("ethers");

/**
 * Integration tests for the optional MongoDB layer. They start an in-memory
 * MongoDB; if that cannot start (offline CI, unsupported platform) the suite
 * is skipped rather than failed.
 */

let mongod = null;
let skipReason = null;

const SECRET = "test-session-secret-0123456789abcdef0123456789";

before(async () => {
	try {
		const { MongoMemoryServer } = require("mongodb-memory-server");
		mongod = await MongoMemoryServer.create();
		process.env.SMART_AGENT_MONGODB_URI = mongod.getUri();
		process.env.SMART_AGENT_MONGODB_DB = "smart_agent_test";
		process.env.AGENT_SESSION_SECRET = SECRET;
	} catch (error) {
		skipReason = `in-memory MongoDB unavailable: ${error.message}`;
	}
});

after(async () => {
	if (skipReason) return;
	await require("../src/db/mongo").disconnectMongo();
	await mongod.stop();
	delete process.env.SMART_AGENT_MONGODB_URI;
});

const t = (name, fn) => it(name, async (ctx) => (skipReason ? ctx.skip(skipReason) : fn(ctx)));
const hash = () => `0x${crypto.randomBytes(32).toString("hex")}`;

describe("schemas and indexes", () => {
	t("creates the unique replay index and the TTL indexes", async () => {
		const { getModels } = require("../src/db/mongo");
		const { ProcessedTx, Conversation, Upload, AuthNonce } = await getModels();
		const names = async (model) => (await model.collection.indexes()).map((index) => index.name);
		assert.ok((await names(ProcessedTx)).includes("uniq_chain_tx"));
		assert.ok((await names(ProcessedTx)).includes("ttl_expires"));
		assert.ok((await names(Conversation)).includes("owner_updated"));
		assert.ok((await names(Upload)).includes("owner_created"));
		assert.ok((await names(AuthNonce)).includes("uniq_nonce"));
		const unique = (await ProcessedTx.collection.indexes()).find((index) => index.name === "uniq_chain_tx");
		assert.equal(unique.unique, true);
	});

	t("rejects invalid owners, hashes and roles", async () => {
		const { getModels } = require("../src/db/mongo");
		const { ProcessedTx, Conversation } = await getModels();
		await assert.rejects(Conversation.create({ ownerId: "someone", messages: [] }), /invalid ownerId/);
		await assert.rejects(Conversation.create({ ownerId: `wallet:0x${"a".repeat(40)}`, messages: [{ role: "root", content: "x" }] }));
		await assert.rejects(ProcessedTx.create({ chainId: 43114, txHash: "0x1234", claimId: "c" }));
	});
});

describe("x402 replay store", () => {
	t("only one of many concurrent claims wins", async () => {
		const { claimAsync, isUsedAsync } = require("../src/utils/txTracker");
		const txHash = hash();
		const results = await Promise.all(Array.from({ length: 12 }, () => claimAsync(txHash, 43114, { payer: "0xabc" })));
		assert.equal(results.filter((r) => r.ok).length, 1);
		assert.equal(await isUsedAsync(txHash, 43114), true);
		assert.equal(await isUsedAsync(txHash, 1), false, "same hash on another chain is a different payment");
	});

	t("release needs the matching claim id, then the hash can be used again", async () => {
		const { claimAsync, releaseAsync } = require("../src/utils/txTracker");
		const txHash = hash();
		const first = await claimAsync(txHash, 43114);
		assert.equal(await releaseAsync(txHash, 43114, "not-the-claim"), false);
		assert.equal((await claimAsync(txHash, 43114)).ok, false);
		assert.equal(await releaseAsync(txHash, 43114, first.claimId), true);
		assert.equal((await claimAsync(txHash, 43114)).ok, true);
	});
});

describe("verifyPayment age and payer binding", () => {
	const { resolveChainFromHeaders } = require("../src/config/chains");
	const x402 = require("../src/utils/x402-payment");
	const chain = resolveChainFromHeaders({});
	const payer = "0xaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
	const transferEvent = new ethers.Interface(["event Transfer(address indexed from, address indexed to, uint256 value)"]);
	const transferFn = new ethers.Interface(["function transfer(address to, uint256 amount)"]);

	const install = (blockTimestamp, from = payer) => {
		const token = x402.acceptedPaymentTokens(chain).find((entry) => entry.symbol === "USDC") || x402.acceptedPaymentTokens(chain)[0];
		const payTo = x402.getPaymentTarget(chain);
		const amount = ethers.parseUnits("1", token.decimals);
		const txHash = hash();
		const encoded = transferEvent.encodeEventLog("Transfer", [from, payTo, amount]);
		x402.setProviderForTests(chain.chainId, {
			async getNetwork() {
				return { chainId: BigInt(chain.chainId) };
			},
			async getTransaction() {
				return { to: token.address, from, value: 0n, data: transferFn.encodeFunctionData("transfer", [payTo, amount]), chainId: chain.chainId };
			},
			async getTransactionReceipt() {
				return { status: 1, blockNumber: 7, logs: [{ address: token.address, topics: encoded.topics, data: encoded.data }] };
			},
			async getBlock() {
				return { timestamp: blockTimestamp };
			},
		});
		return txHash;
	};

	it("accepts a fresh payment, binds the payer, and rejects replay", async (ctx) => {
		if (skipReason) return ctx.skip(skipReason);
		const now = Math.floor(Date.now() / 1000);
		const txHash = install(now - 30);
		const wrongPayer = await x402.verifyPayment({ txHash, chainId: chain.chainId, requiredPriceUsd: 0.05, expectedPayer: "0x2222222222222222222222222222222222222222" });
		assert.equal(wrongPayer.ok, false);
		assert.match(wrongPayer.body.error, /different wallet/);

		const ok = await x402.verifyPayment({ txHash, chainId: chain.chainId, requiredPriceUsd: 0.05, expectedPayer: payer.toUpperCase().replace("0X", "0x") });
		assert.equal(ok.ok, true);
		assert.ok(ok.claimId);

		const replay = await x402.verifyPayment({ txHash, chainId: chain.chainId, requiredPriceUsd: 0.05 });
		assert.equal(replay.ok, false);
		assert.match(replay.body.error, /already used/);
		x402.resetProvidersForTests();
	});

	it("rejects a payment older than the maximum age", async (ctx) => {
		if (skipReason) return ctx.skip(skipReason);
		const txHash = install(Math.floor(Date.now() / 1000) - 3 * 3600);
		const result = await x402.verifyPayment({ txHash, chainId: chain.chainId, requiredPriceUsd: 0.05 });
		assert.equal(result.ok, false);
		assert.equal(result.status, 402);
		assert.match(result.body.error, /too old/);
		x402.resetProvidersForTests();
	});
});

describe("wallet sign-in", () => {
	t("challenge → signature → session, single use, signer must match", async () => {
		const auth = require("../src/services/agent-auth");
		const wallet = ethers.Wallet.createRandom();
		const challenge = await auth.createChallenge(wallet.address);
		const signature = await wallet.signMessage(challenge.message);

		const other = ethers.Wallet.createRandom();
		await assert.rejects(auth.verifyChallenge({ nonce: challenge.nonce, signature: await other.signMessage(challenge.message) }), /Invalid or expired/);

		const session = await auth.verifyChallenge({ nonce: challenge.nonce, signature });
		assert.equal(session.ownerId, `wallet:${wallet.address.toLowerCase()}`);
		assert.equal(auth.readSession(session.token).wallet, wallet.address.toLowerCase());

		await assert.rejects(auth.verifyChallenge({ nonce: challenge.nonce, signature }), /Invalid or expired/, "nonce is single use");
		assert.equal(auth.readSession(`${session.token}x`), null);
	});

	t("resolveIdentity trusts only a signed session, never a claimed wallet", async () => {
		const auth = require("../src/services/agent-auth");
		const wallet = ethers.Wallet.createRandom();
		const challenge = await auth.createChallenge(wallet.address);
		const { token } = await auth.verifyChallenge({ nonce: challenge.nonce, signature: await wallet.signMessage(challenge.message) });

		const good = await auth.resolveIdentity({ headers: { "x-agent-session": token } });
		assert.equal(good.wallet, wallet.address.toLowerCase());
		assert.equal(await auth.resolveIdentity({ headers: {}, query: { walletAddress: wallet.address } }), null);
		assert.equal(await auth.resolveIdentity({ headers: { "x-agent-session": "garbage" } }), null);
	});
});

describe("conversations are private to their owner", () => {
	const alice = { ownerId: `wallet:0x${"a".repeat(40)}` };
	const bob = { ownerId: `wallet:0x${"b".repeat(40)}` };

	t("owner can read and list; others get not_found; bad ids never match", async () => {
		const svc = require("../src/services/conversation.service");
		const conversation = await svc.create(alice, "hello world");
		await svc.appendMessages(conversation.id, alice, [
			{ role: "user", content: "hi", images: [] },
			{ role: "assistant", content: "hey", unexpected: "dropped" },
		]);

		const mine = await svc.getForCaller(conversation.id, alice);
		assert.equal(mine.conversation.messages.length, 2);
		assert.equal(mine.conversation.messages[1].unexpected, undefined);
		assert.deepEqual((await svc.list(alice)).map((c) => c.id), [conversation.id]);

		assert.equal((await svc.getForCaller(conversation.id, bob)).error, "not_found");
		assert.deepEqual(await svc.list(bob), []);
		assert.equal((await svc.getForCaller("../../etc/passwd", alice)).error, "not_found");
		assert.equal((await svc.getForCaller(conversation.id, null)).error, "not_found");
		await assert.rejects(svc.appendMessages(conversation.id, bob, [{ role: "user", content: "x" }]), /not found/i);
		await assert.rejects(svc.updateTitle(conversation.id, bob, "mine now"), /not found/i);

		await svc.remove(conversation.id, bob);
		assert.ok((await svc.getForCaller(conversation.id, alice)).conversation, "another owner cannot delete");
		await svc.remove(conversation.id, alice);
		assert.equal((await svc.getForCaller(conversation.id, alice)).error, "not_found");
	});
});

describe("uploads", () => {
	const png = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), crypto.randomBytes(64)]);
	const owner = `wallet:0x${"c".repeat(40)}`;

	t("stores valid images, rejects spoofed ones, serves only via a valid signed link", async () => {
		const uploads = require("../src/services/upload.service");
		const ids = await uploads.saveImages(owner, [
			{ mimeType: "image/png", data: png.toString("base64") },
			{ mimeType: "image/png", data: Buffer.from("<html>not an image</html>").toString("base64") },
			{ mimeType: "text/html", data: png.toString("base64") },
		]);
		assert.equal(ids.length, 1);

		const url = new URL(uploads.signedUrl(ids[0]), "http://x");
		const params = { id: ids[0], expires: url.searchParams.get("expires"), sig: url.searchParams.get("sig") };
		const file = await uploads.openSigned(params);
		const chunks = [];
		for await (const chunk of file.stream) chunks.push(chunk);
		assert.ok(Buffer.concat(chunks).equals(png));
		assert.equal(file.mimeType, "image/png");

		assert.equal(await uploads.openSigned({ ...params, sig: `${params.sig.slice(0, -2)}xx` }), null);
		assert.equal(await uploads.openSigned({ ...params, expires: String(Number(params.expires) - 100000) }), null);
		assert.equal(await uploads.openSigned({ ...params, id: "not-an-id" }), null);
		assert.equal(uploads.verifySignature(ids[0], Math.floor(Date.now() / 1000) - 1, "x"), false);
	});
});

describe("HTTP routes in Mongo mode", () => {
	const http = require("http");

	const call = (port, method, path, { body, headers = {} } = {}) =>
		new Promise((resolve, reject) => {
			const payload = body ? JSON.stringify(body) : null;
			const req = http.request(
				{ host: "127.0.0.1", port, method, path, headers: { "content-type": "application/json", ...headers } },
				(res) => {
					let raw = "";
					res.on("data", (c) => (raw += c));
					res.on("end", () => {
						let json = null;
						try {
							json = JSON.parse(raw);
						} catch {}
						resolve({ status: res.statusCode, json });
					});
				},
			);
			req.on("error", reject);
			if (payload) req.write(payload);
			req.end();
		});

	t("sign in, own conversations, and no access without proof", async () => {
		const app = require("../src/index");
		const server = http.createServer(app.callback());
		await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
		const { port } = server.address();
		try {
			const wallet = ethers.Wallet.createRandom();
			const challenge = await call(port, "POST", "/api/agent/auth/challenge", { body: { address: wallet.address } });
			assert.equal(challenge.status, 200);
			const verified = await call(port, "POST", "/api/agent/auth/verify", {
				body: { nonce: challenge.json.nonce, signature: await wallet.signMessage(challenge.json.message) },
			});
			assert.equal(verified.status, 200);
			const session = { "x-agent-session": verified.json.token };

			const created = await call(port, "POST", "/api/agent/conversations", { body: { walletAddress: "0x" + "9".repeat(40) }, headers: session });
			assert.equal(created.status, 200);
			assert.equal(created.json.owner_address, `wallet:${wallet.address.toLowerCase()}`, "the claimed wallet is ignored");

			const list = await call(port, "GET", "/api/agent/conversations", { headers: session });
			assert.deepEqual(list.json.map((c) => c.id), [created.json.id]);

			const claimed = `?walletAddress=${wallet.address}`;
			assert.equal((await call(port, "GET", `/api/agent/conversations${claimed}`)).status, 401);
			assert.equal((await call(port, "GET", `/api/agent/history/${created.json.id}${claimed}`)).status, 401);
			assert.equal((await call(port, "POST", "/api/agent/chat", { body: { message: "hi" } })).status, 401);
			assert.equal((await call(port, "GET", "/api/uploads/anything.png")).status, 404);

			const other = ethers.Wallet.createRandom();
			const otherChallenge = await call(port, "POST", "/api/agent/auth/challenge", { body: { address: other.address } });
			const otherSession = await call(port, "POST", "/api/agent/auth/verify", {
				body: { nonce: otherChallenge.json.nonce, signature: await other.signMessage(otherChallenge.json.message) },
			});
			const intruder = { "x-agent-session": otherSession.json.token };
			assert.equal((await call(port, "GET", `/api/agent/history/${created.json.id}`, { headers: intruder })).status, 404);
			assert.equal((await call(port, "DELETE", `/api/agent/conversations/${created.json.id}`, { headers: intruder })).status, 404);
			assert.equal((await call(port, "GET", "/api/agent/history/..%2F..%2Fsecret", { headers: intruder })).status, 404);
			assert.equal((await call(port, "GET", `/api/agent/history/${created.json.id}`, { headers: session })).status, 200);
		} finally {
			await new Promise((resolve) => server.close(resolve));
		}
	});
});
