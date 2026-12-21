const { describe, it, before, after, afterEach } = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");

const app = require("../src/index");
const {
	createRateLimiter,
	resetRateLimitersForTests,
	resolveSharedStore,
} = require("../src/middleware/rateLimit");

const SHARED_STORE_ENV_KEYS = [
	"RATE_LIMIT_REDIS_REST_URL",
	"RATE_LIMIT_REDIS_REST_TOKEN",
	"UPSTASH_REDIS_REST_URL",
	"UPSTASH_REDIS_REST_TOKEN",
	"KV_REST_API_URL",
	"KV_REST_API_TOKEN",
	"RATE_LIMIT_PROXY_MAX",
	"RATE_LIMIT_MCP_MAX",
	"RATE_LIMIT_WALLET_MAX",
	"RATE_LIMIT_DISABLED",
];

const savedEnv = {};

const clearRateLimitEnv = () => {
	for (const key of SHARED_STORE_ENV_KEYS) delete process.env[key];
};

const headerBag = () => {
	const headers = {};
	return {
		headers,
		set(name, value) {
			headers[String(name).toLowerCase()] = String(value);
		},
	};
};

const makeCtx = (ip, bag = headerBag()) => ({
	method: "GET",
	ip,
	req: { socket: { remoteAddress: ip } },
	headers: {},
	get(name) {
		return this.headers[String(name).toLowerCase()] || "";
	},
	set: bag.set,
	_headers: bag.headers,
});

const assertRateLimitHeaders = (headers, { limit, remaining, resetAtMin }) => {
	assert.equal(headers["x-ratelimit-limit"], String(limit));
	assert.equal(headers["x-ratelimit-remaining"], String(remaining));
	const reset = Number(headers["x-ratelimit-reset"]);
	assert.equal(Number.isFinite(reset), true);
	assert.ok(reset >= resetAtMin, `reset ${reset} should be >= ${resetAtMin}`);
};

const startMockRedis = async ({ fail = false } = {}) => {
	/** @type {Map<string, { count: number, resetAt: number }>} */
	const hits = new Map();
	const server = http.createServer((req, res) => {
		if (fail) {
			res.statusCode = 500;
			res.end(JSON.stringify({ error: "unavailable" }));
			return;
		}
		const chunks = [];
		req.on("data", (chunk) => chunks.push(chunk));
		req.on("end", () => {
			try {
				const command = JSON.parse(Buffer.concat(chunks).toString("utf8"));
				assert.equal(command[0], "EVAL");
				const key = command[3];
				const windowMs = Number(command[4]);
				const now = Date.now();
				let record = hits.get(key);
				if (!record || record.resetAt <= now) {
					record = { count: 0, resetAt: now + windowMs };
					hits.set(key, record);
				}
				record.count += 1;
				res.setHeader("Content-Type", "application/json");
				res.end(JSON.stringify({ result: [record.count, Math.max(1, record.resetAt - now)] }));
			} catch (err) {
				res.statusCode = 400;
				res.end(JSON.stringify({ error: err.message }));
			}
		});
	});
	await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
	const { port } = server.address();
	return {
		url: `http://127.0.0.1:${port}`,
		token: "test-rate-limit-token",
		close: () => new Promise((resolve) => server.close(resolve)),
	};
};

describe("concurrent per-IP rate limiting", { concurrency: false }, () => {
	let server;
	let baseUrl;

	before(async () => {
		for (const key of SHARED_STORE_ENV_KEYS) savedEnv[key] = process.env[key];
		clearRateLimitEnv();
		server = http.createServer(app.callback());
		await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
		baseUrl = `http://127.0.0.1:${server.address().port}`;
	});

	after(async () => {
		clearRateLimitEnv();
		for (const [key, value] of Object.entries(savedEnv)) {
			if (value === undefined) delete process.env[key];
			else process.env[key] = value;
		}
		resetRateLimitersForTests();
		await new Promise((resolve) => server.close(resolve));
	});

	afterEach(() => {
		clearRateLimitEnv();
		resetRateLimitersForTests();
	});

	it("reserves in-process slots before async work so a concurrent burst cannot exceed the limit", async () => {
		const limiter = createRateLimiter({ bucket: "burst-memory", max: 5, windowMs: 60_000 });
		const ip = "198.51.100.21";
		let admitted = 0;

		const results = await Promise.all(
			Array.from({ length: 20 }, async () => {
				const bag = headerBag();
				const ctx = makeCtx(ip, bag);
				await limiter(ctx, async () => {
					await new Promise((resolve) => setTimeout(resolve, 25));
					admitted += 1;
					ctx.status = 200;
				});
				return { status: ctx.status || 200, headers: bag.headers };
			})
		);

		const allowed = results.filter((row) => row.status !== 429);
		const blocked = results.filter((row) => row.status === 429);
		assert.equal(admitted, 5);
		assert.equal(allowed.length, 5);
		assert.equal(blocked.length, 15);

		const resetAtMin = Math.floor(Date.now() / 1000);
		for (const row of allowed) {
			assert.equal(row.headers["x-ratelimit-limit"], "5");
			const remaining = Number(row.headers["x-ratelimit-remaining"]);
			assert.ok(remaining >= 0 && remaining <= 4);
			assert.ok(Number(row.headers["x-ratelimit-reset"]) >= resetAtMin);
		}
		for (const row of blocked) {
			assertRateLimitHeaders(row.headers, { limit: 5, remaining: 0, resetAtMin });
		}
	});

	it("advertised X-RateLimit headers match sequential enforcement", async () => {
		const limiter = createRateLimiter({ bucket: "headers-memory", max: 2, windowMs: 60_000 });
		const resetAtMin = Math.floor(Date.now() / 1000);

		const firstBag = headerBag();
		const first = makeCtx("198.51.100.22", firstBag);
		await limiter(first, async () => {
			first.status = 200;
		});
		assert.equal(first.status, 200);
		assertRateLimitHeaders(firstBag.headers, { limit: 2, remaining: 1, resetAtMin });

		const secondBag = headerBag();
		const second = makeCtx("198.51.100.22", secondBag);
		await limiter(second, async () => {
			second.status = 200;
		});
		assert.equal(second.status, 200);
		assertRateLimitHeaders(secondBag.headers, { limit: 2, remaining: 0, resetAtMin });

		const thirdBag = headerBag();
		const third = makeCtx("198.51.100.22", thirdBag);
		await limiter(third, async () => {
			third.status = 200;
		});
		assert.equal(third.status, 429);
		assertRateLimitHeaders(thirdBag.headers, { limit: 2, remaining: 0, resetAtMin });
		assert.ok(Number(thirdBag.headers["retry-after"]) >= 1);
	});

	it("shares one atomic counter across limiter instances when Redis REST is configured", async () => {
		const store = await startMockRedis();
		process.env.UPSTASH_REDIS_REST_URL = store.url;
		process.env.UPSTASH_REDIS_REST_TOKEN = store.token;
		try {
			assert.deepEqual(resolveSharedStore(), { url: store.url, token: store.token });
			const limiterA = createRateLimiter({ bucket: "shared-burst", max: 4, windowMs: 60_000 });
			const limiterB = createRateLimiter({ bucket: "shared-burst", max: 4, windowMs: 60_000 });
			const ip = "203.0.113.44";

			const fire = (limiter) => {
				const bag = headerBag();
				const ctx = makeCtx(ip, bag);
				return limiter(ctx, async () => {
					await new Promise((resolve) => setTimeout(resolve, 20));
					ctx.status = 200;
				}).then(() => ({ status: ctx.status || 200, headers: bag.headers }));
			};

			const results = await Promise.all([
				...Array.from({ length: 6 }, () => fire(limiterA)),
				...Array.from({ length: 6 }, () => fire(limiterB)),
			]);
			const allowed = results.filter((row) => row.status !== 429);
			assert.equal(allowed.length, 4);
			assert.equal(results.length - allowed.length, 8);
			for (const row of results.filter((item) => item.status === 429)) {
				assert.equal(row.headers["x-ratelimit-limit"], "4");
				assert.equal(row.headers["x-ratelimit-remaining"], "0");
				assert.ok(row.headers["x-ratelimit-reset"]);
			}
		} finally {
			await store.close();
		}
	});

	it("fails open with a structured warning when a configured shared store is unreachable", async () => {
		process.env.RATE_LIMIT_REDIS_REST_URL = "http://127.0.0.1:1";
		process.env.RATE_LIMIT_REDIS_REST_TOKEN = "unused-token";
		const limiter = createRateLimiter({ bucket: "fail-open", max: 10, windowMs: 60_000 });
		let passed = 0;
		const warnings = [];
		const originalWarn = console.warn;
		console.warn = (message) => warnings.push(String(message));
		try {
			const ctx = makeCtx("198.51.100.23");
			await limiter(ctx, async () => {
				passed += 1;
				ctx.status = 200;
			});
			assert.equal(passed, 1);
			assert.equal(ctx.status, 200);
			assert.equal(warnings.some((row) => row.includes("rate_limit_store_unavailable")), true);
		} finally {
			console.warn = originalWarn;
		}
	});

	it("fails open when the shared store is only partially configured", async () => {
		process.env.KV_REST_API_URL = "https://example.upstash.io";
		const limiter = createRateLimiter({ bucket: "partial-store", max: 10, windowMs: 60_000 });
		let passed = 0;
		const ctx = makeCtx("198.51.100.24");
		await limiter(ctx, async () => {
			passed += 1;
			ctx.status = 200;
		});
		assert.equal(passed, 1);
		assert.equal(ctx.status, 200);
	});

	it("does not let a visitor-supplied X-Forwarded-For choose the rate-limit bucket", async () => {
		const limiter = createRateLimiter({ bucket: "spoof-ip", max: 1, windowMs: 60_000 });
		const first = makeCtx("198.51.100.40");
		first.headers["x-forwarded-for"] = "203.0.113.1";
		await limiter(first, async () => {
			first.status = 200;
		});
		assert.equal(first.status, 200);

		const spoofed = makeCtx("198.51.100.40");
		spoofed.headers["x-forwarded-for"] = "203.0.113.99";
		spoofed.ip = "203.0.113.99";
		await limiter(spoofed, async () => {
			spoofed.status = 200;
		});
		assert.equal(spoofed.status, 429);
	});

	it("enforces concurrent HTTP bursts on /api/proxy, /mcp, and /api/agent/wallet-balances", async () => {
		process.env.RATE_LIMIT_PROXY_MAX = "4";
		process.env.RATE_LIMIT_MCP_MAX = "4";
		process.env.RATE_LIMIT_WALLET_MAX = "4";

		const burst = async (path, ip, init = {}) => {
			const responses = await Promise.all(
				Array.from({ length: 12 }, () =>
					fetch(`${baseUrl}${path}`, {
						...init,
						headers: {
							...(init.headers || {}),
						},
					})
				)
			);
			const parsed = await Promise.all(
				responses.map(async (res) => ({
					status: res.status,
					limit: res.headers.get("x-ratelimit-limit"),
					remaining: res.headers.get("x-ratelimit-remaining"),
					reset: res.headers.get("x-ratelimit-reset"),
				}))
			);
			return parsed;
		};

		const cases = [
			{ path: "/api/proxy", ip: "198.51.100.31" },
			{ path: "/mcp", ip: "198.51.100.32" },
			{
				path: "/api/agent/wallet-balances?walletAddress=0x2222222222222222222222222222222222222222",
				ip: "198.51.100.33",
			},
		];

		for (const testCase of cases) {
			const rows = await burst(testCase.path, testCase.ip);
			const admitted = rows.filter((row) => row.status !== 429);
			const blocked = rows.filter((row) => row.status === 429);
			assert.ok(admitted.length <= 4, `${testCase.path} admitted ${admitted.length}`);
			assert.equal(admitted.length, 4, `${testCase.path} should admit exactly the limit`);
			assert.equal(blocked.length, 8, `${testCase.path} should reject the rest`);
			for (const row of rows) {
				assert.equal(row.limit, "4", `${testCase.path} Limit header`);
				assert.ok(row.reset, `${testCase.path} Reset header`);
				assert.equal(Number.isFinite(Number(row.reset)), true);
			}
			for (const row of blocked) {
				assert.equal(row.remaining, "0", `${testCase.path} Remaining on 429`);
			}
			for (const row of admitted) {
				const remaining = Number(row.remaining);
				assert.ok(remaining >= 0 && remaining <= 3, `${testCase.path} Remaining ${row.remaining}`);
			}
		}
	});
});
