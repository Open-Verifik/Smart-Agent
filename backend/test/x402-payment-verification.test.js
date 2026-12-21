const { describe, it, before, after } = require("node:test");
const assert = require("node:assert/strict");
const http = require("http");
const { randomBytes } = require("crypto");
const { ethers } = require("ethers");

const pricing = require("../src/utils/pricing");
const originalGetNativePrice = pricing.getNativePrice;
pricing.getNativePrice = async () => 40;

const { resolveChainFromHeaders } = require("../src/config/chains");
const {
	getPaymentTarget,
	setProviderForTests,
	resetProvidersForTests,
} = require("../src/utils/x402-payment");
const x402Middleware = require("../src/middleware/x402");
const { executeTool } = require("../src/modules/agent.module");
const { acceptClientTokens, resetClientTokenVerifiers } = require("./helpers/accept-client-tokens");

const chain = resolveChainFromHeaders({});
const payTo = getPaymentTarget(chain);
const payer = "0xaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
const stranger = "0x2222222222222222222222222222222222222222";
const fakeToken = "0x1111111111111111111111111111111111111111";
const usdcUnits = 50_000n; // $0.05 at 6 decimals, colombia_api_cedula_barcode price
const vkaUnits = ethers.parseUnits("0.05", 18);

const transferEvent = new ethers.Interface([
	"event Transfer(address indexed from, address indexed to, uint256 value)",
]);
const transferFn = new ethers.Interface(["function transfer(address to, uint256 amount)"]);

const newHash = () => `0x${randomBytes(32).toString("hex")}`;

const transferLog = (token, to, amount) => {
	const encoded = transferEvent.encodeEventLog("Transfer", [payer, to, amount]);
	return { address: token, topics: encoded.topics, data: encoded.data };
};

const transferData = (to, amount) => transferFn.encodeFunctionData("transfer", [to, amount]);

/**
 * @param {Array<{ hash: string, tx: object, receipt: object|null, throwOnTx?: boolean, throwOnReceipt?: boolean }>} rows
 */
const installProvider = (rows) => {
	const byHash = new Map(rows.map((row) => [row.hash.toLowerCase(), row]));
	let reads = 0;
	setProviderForTests(chain.chainId, {
		async getNetwork() {
			return { chainId: BigInt(chain.chainId) };
		},
		async getTransaction(hash) {
			reads += 1;
			const row = byHash.get(String(hash).toLowerCase());
			if (!row) return null;
			if (row.throwOnTx) throw new Error("rpc unavailable");
			return row.tx;
		},
		async getTransactionReceipt(hash) {
			const row = byHash.get(String(hash).toLowerCase());
			if (!row) return null;
			if (row.throwOnReceipt) throw new Error("rpc unavailable");
			return row.receipt;
		},
		readCount: () => reads,
	});
};

const tokenPayment = ({ to, logToken, logTo, logAmount, calldataAmount, status = 1, receipt, throwOnTx = false, throwOnReceipt = false }) => {
	const hash = newHash();
	const amount = calldataAmount === undefined ? logAmount : calldataAmount;
	return {
		hash,
		throwOnTx,
		throwOnReceipt,
		tx: {
			to,
			from: payer,
			value: 0n,
			data: transferData(payTo, amount),
			chainId: chain.chainId,
		},
		receipt:
			receipt === undefined
				? {
						status,
						blockNumber: 20,
						logs: [transferLog(logToken || to, logTo || payTo, logAmount)],
					}
				: receipt,
	};
};

const runGate = async (hash) => {
	let nextCalled = false;
	const ctx = {
		method: "GET",
		path: "/api/proxy",
		header: {
			// A listed tool; unlisted targets never reach the payment check.
			"x-target-url": "/v2/co/cedula/barcode",
			"x-payment-tx": hash,
			"x-payment-chain-id": String(chain.chainId),
		},
		state: {},
		set() {},
	};
	await x402Middleware(ctx, async () => {
		nextCalled = true;
	});
	return { ctx, nextCalled };
};

describe("x402 payment verification", () => {
	before(() => {
		acceptClientTokens();
	});
	after(() => {
		resetClientTokenVerifiers();
	});

	after(() => {
		pricing.getNativePrice = originalGetNativePrice;
		resetProvidersForTests();
	});

	it("rejects a transfer from a contract that is not USDC or VKA", async () => {
		const huge = ethers.parseUnits("1000000", 18);
		const row = tokenPayment({
			to: fakeToken,
			logToken: fakeToken,
			logTo: payTo,
			logAmount: huge,
		});
		installProvider([row]);
		const { ctx, nextCalled } = await runGate(row.hash);
		assert.equal(nextCalled, false);
		assert.equal(ctx.status, 402);
		assert.equal(ctx.body.error, "Unsupported payment token.");
	});

	it("rejects a reverted token transfer even when the receipt still contains a Transfer log", async () => {
		const row = tokenPayment({
			to: chain.usdcAddress,
			logAmount: usdcUnits,
			status: 0,
		});
		installProvider([row]);
		const { ctx, nextCalled } = await runGate(row.hash);
		assert.equal(nextCalled, false);
		assert.equal(ctx.status, 402);
		assert.equal(ctx.body.error, "Transaction failed.");
	});

	it("rejects a token transfer paid to the wrong recipient", async () => {
		const row = tokenPayment({
			to: chain.usdcAddress.toLowerCase(),
			logToken: chain.usdcAddress.toLowerCase(),
			logTo: stranger,
			logAmount: usdcUnits,
			calldataAmount: ethers.parseUnits("1000", 6),
		});
		installProvider([row]);
		const { ctx, nextCalled } = await runGate(row.hash);
		assert.equal(nextCalled, false);
		assert.equal(ctx.status, 402);
		assert.match(ctx.body.error, /recipient mismatch/i);
	});

	it("rejects an underpayment recorded in the receipt even if calldata claims a larger amount", async () => {
		const row = tokenPayment({
			to: chain.usdcAddress,
			logAmount: 1n,
			calldataAmount: ethers.parseUnits("1000", 6),
		});
		installProvider([row]);
		const { ctx, nextCalled } = await runGate(row.hash);
		assert.equal(nextCalled, false);
		assert.equal(ctx.status, 402);
		assert.equal(ctx.body.error, "Insufficient payment");
	});

	it("rejects a replay of an accepted transaction hash", async () => {
		const row = tokenPayment({
			to: chain.usdcAddress.toLowerCase(),
			logToken: chain.usdcAddress.toLowerCase(),
			logAmount: usdcUnits,
		});
		installProvider([row]);
		const first = await runGate(row.hash);
		assert.equal(first.nextCalled, true);
		assert.equal(first.ctx.state.payment.currency, "USDC");

		const second = await runGate(row.hash.toUpperCase());
		assert.equal(second.nextCalled, false);
		assert.equal(second.ctx.status, 402);
		assert.equal(second.ctx.body.error, "Payment transaction already used.");
	});

	it("accepts a valid USDC transfer proven by the receipt", async () => {
		const row = tokenPayment({
			to: chain.usdcAddress.toLowerCase(),
			logToken: chain.usdcAddress.toLowerCase(),
			logAmount: usdcUnits,
		});
		installProvider([row]);
		const { ctx, nextCalled } = await runGate(row.hash);
		assert.equal(nextCalled, true);
		assert.equal(ctx.status, undefined);
		assert.equal(ctx.state.payment.currency, "USDC");
		assert.equal(ctx.state.payment.amount, usdcUnits.toString());
		assert.equal(ctx.state.payment.chainId, chain.chainId);
	});

	it("accepts a valid VKA transfer proven by the receipt", async () => {
		assert.ok(chain.vkaTokenAddress, "default chain must have a configured VKA address");
		const row = tokenPayment({
			to: chain.vkaTokenAddress.toLowerCase(),
			logToken: chain.vkaTokenAddress.toLowerCase(),
			logAmount: vkaUnits,
		});
		installProvider([row]);
		const { ctx, nextCalled } = await runGate(row.hash);
		assert.equal(nextCalled, true);
		assert.equal(ctx.state.payment.currency, "VKA");
		assert.equal(ctx.state.payment.amount, vkaUnits.toString());
	});

	it("fails closed when the receipt is missing or the RPC errors", async () => {
		const pending = tokenPayment({
			to: chain.usdcAddress,
			logAmount: usdcUnits,
			receipt: null,
		});
		const broken = tokenPayment({
			to: chain.usdcAddress,
			logAmount: usdcUnits,
			throwOnReceipt: true,
		});
		installProvider([pending, broken]);

		const pendingResult = await runGate(pending.hash);
		assert.equal(pendingResult.nextCalled, false);
		assert.equal(pendingResult.ctx.status, 402);
		assert.match(pendingResult.ctx.body.error, /not yet confirmed/i);

		const brokenResult = await runGate(broken.hash);
		assert.equal(brokenResult.nextCalled, false);
		assert.equal(brokenResult.ctx.status, 503);
		assert.equal(brokenResult.ctx.body.error, "Payment verification unavailable");
	});

	it("still forwards a logged-in caller without reading the chain", async () => {
		let reads = 0;
		setProviderForTests(chain.chainId, {
			async getNetwork() {
				reads += 1;
				return { chainId: BigInt(chain.chainId) };
			},
			async getTransaction() {
				reads += 1;
				return null;
			},
			async getTransactionReceipt() {
				reads += 1;
				return null;
			},
		});
		let nextCalled = false;
		const ctx = {
			method: "GET",
			path: "/api/proxy",
			header: {
				authorization: "Bearer client-session-token",
				"x-payment-tx": newHash(),
			},
			state: {},
			set() {},
		};
		await x402Middleware(ctx, async () => {
			nextCalled = true;
		});
		assert.equal(nextCalled, true);
		assert.equal(reads, 0);
	});

	it("rejects a fake paymentTx submitted to POST /api/agent/chat before the proxy runs", async () => {
		const huge = ethers.parseUnits("1000000", 18);
		const row = tokenPayment({
			to: fakeToken,
			logToken: fakeToken,
			logTo: payTo,
			logAmount: huge,
		});
		installProvider([row]);

		const internal = await executeTool(
			"colombia_api_identity_lookup",
			{ documentType: "CC", documentNumber: "123456" },
			row.hash,
			null,
			null,
			null,
			chain.chainId,
		);
		assert.equal(internal.paymentRejected, true);
		assert.equal(internal.httpStatus, 402);
		assert.equal(internal.error, "Unsupported payment token.");

		const app = require("../src/index");
		const server = http.createServer(app.callback());
		await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
		try {
			const { port } = server.address();
			const response = await fetch(`http://127.0.0.1:${port}/api/agent/chat`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					message: "Payment complete. Please proceed.",
					paymentTx: row.hash,
					paymentChainId: chain.chainId,
					pendingToolCall: {
						tool: "colombia_api_identity_lookup",
						args: { documentType: "CC", documentNumber: "123456" },
					},
				}),
			});
			const body = await response.json();
			assert.equal(response.status, 402);
			assert.equal(body.error, "Unsupported payment token.");
			assert.equal(body.data, undefined);
		} finally {
			await new Promise((resolve) => server.close(resolve));
		}
	});
});
