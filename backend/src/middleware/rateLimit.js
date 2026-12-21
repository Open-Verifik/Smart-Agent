/**
 * Per-IP rate limiter for Koa routes.
 *
 * Relies on `app.proxy = true` in `src/index.js` so `ctx.ip` resolves the
 * trusted client IP without trusting arbitrary spoofed headers directly.
 * Can be disabled in automated benchmarks via `RATE_LIMIT_DISABLED=true`.
 *
 * Counter storage:
 * - When a shared Redis REST store is configured, increments use atomic
 *   INCR + PEXPIRE so concurrent requests across serverless instances share
 *   one budget. If that store is unreachable, the limiter fails closed.
 * - Otherwise the process uses an in-memory map and reserves a slot
 *   synchronously before any `await`, so concurrent requests on one instance
 *   cannot overshoot the advertised limit.
 */

const MAX_STORE_ENTRIES = 10_000;
const SHARED_STORE_TIMEOUT_MS = 2_500;

const RATE_LIMIT_LUA = [
	'local current = redis.call("INCR", KEYS[1])',
	'if current == 1 then',
	'  redis.call("PEXPIRE", KEYS[1], ARGV[1])',
	"end",
	'local ttl = redis.call("PTTL", KEYS[1])',
	"return {current, ttl}",
].join("\n");

/** @type {Set<Map<string, { count: number, resetAt: number }>>} */
const memoryStores = new Set();

const parseLimitInt = (envKey, fallback) => {
	const raw = process.env[envKey];
	if (raw === undefined || raw === "") return fallback;
	const parsed = Number.parseInt(raw, 10);
	return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

const readEnv = (key) => {
	const raw = process.env[key];
	if (typeof raw !== "string") return "";
	return raw.trim();
};

const getClientIp = (ctx) => {
	if (ctx?.ip) return String(ctx.ip);
	if (ctx?.request?.ip) return String(ctx.request.ip);
	if (ctx?.req?.socket?.remoteAddress) return String(ctx.req.socket.remoteAddress);
	return "unknown";
};

/**
 * Resolve the shared Redis REST store, if configured.
 * A partial configuration is treated as configured-but-unusable so the
 * limiter fails closed instead of silently falling back to process memory.
 *
 * @returns {{ url: string, token: string } | { misconfigured: true } | null}
 */
const resolveSharedStore = () => {
	const pairs = [
		["RATE_LIMIT_REDIS_REST_URL", "RATE_LIMIT_REDIS_REST_TOKEN"],
		["UPSTASH_REDIS_REST_URL", "UPSTASH_REDIS_REST_TOKEN"],
		["KV_REST_API_URL", "KV_REST_API_TOKEN"],
	];

	for (const [urlKey, tokenKey] of pairs) {
		const url = readEnv(urlKey);
		const token = readEnv(tokenKey);
		if (!url && !token) continue;
		if (!url || !token) return { misconfigured: true };
		try {
			const parsed = new URL(url);
			if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
				return { misconfigured: true };
			}
			return { url: parsed.origin + parsed.pathname.replace(/\/$/, ""), token };
		} catch {
			return { misconfigured: true };
		}
	}

	return null;
};

const reserveMemorySlot = (hits, key, windowMs, now) => {
	if (hits.size >= MAX_STORE_ENTRIES) {
		for (const [entryKey, entry] of hits.entries()) {
			if (entry.resetAt <= now) hits.delete(entryKey);
		}
	}

	let record = hits.get(key);
	if (!record || record.resetAt <= now) {
		if (!record && hits.size >= MAX_STORE_ENTRIES) {
			return { overflow: true, count: Number.POSITIVE_INFINITY, resetAt: now + windowMs };
		}
		record = { count: 0, resetAt: now + windowMs };
		hits.set(key, record);
	}

	record.count += 1;
	return { count: record.count, resetAt: record.resetAt };
};

const consumeSharedSlot = async (store, key, windowMs) => {
	if (store.misconfigured) {
		const err = new Error("Rate limit store is misconfigured");
		err.code = "RateLimitStoreUnavailable";
		throw err;
	}

	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), SHARED_STORE_TIMEOUT_MS);
	try {
		const response = await fetch(store.url, {
			method: "POST",
			headers: {
				Authorization: `Bearer ${store.token}`,
				"Content-Type": "application/json",
			},
			body: JSON.stringify(["EVAL", RATE_LIMIT_LUA, "1", key, String(windowMs)]),
			signal: controller.signal,
		});
		if (!response.ok) {
			const err = new Error("Rate limit store request failed");
			err.code = "RateLimitStoreUnavailable";
			throw err;
		}
		const payload = await response.json();
		if (!payload || payload.error) {
			const err = new Error("Rate limit store returned an error");
			err.code = "RateLimitStoreUnavailable";
			throw err;
		}
		const result = payload.result;
		const count = Number(Array.isArray(result) ? result[0] : result);
		const ttlMs = Number(Array.isArray(result) ? result[1] : windowMs);
		if (!Number.isFinite(count) || count < 1) {
			const err = new Error("Rate limit store returned an invalid counter");
			err.code = "RateLimitStoreUnavailable";
			throw err;
		}
		const now = Date.now();
		const resetAt = now + (Number.isFinite(ttlMs) && ttlMs > 0 ? ttlMs : windowMs);
		return { count, resetAt };
	} catch (err) {
		if (err && err.code === "RateLimitStoreUnavailable") throw err;
		const wrapped = new Error("Rate limit store is unreachable");
		wrapped.code = "RateLimitStoreUnavailable";
		throw wrapped;
	} finally {
		clearTimeout(timer);
	}
};

const applyRateLimitHeaders = (ctx, { limit, remaining, resetAt }) => {
	if (typeof ctx.set !== "function") return;
	ctx.set("X-RateLimit-Limit", String(limit));
	ctx.set("X-RateLimit-Remaining", String(Math.max(0, remaining)));
	ctx.set("X-RateLimit-Reset", String(Math.ceil(resetAt / 1000)));
};

const rejectTooMany = (ctx, resetAt, now) => {
	const retryAfterSec = Math.max(1, Math.ceil((resetAt - now) / 1000));
	if (typeof ctx.set === "function") {
		ctx.set("Retry-After", String(retryAfterSec));
	}
	ctx.status = 429;
	ctx.body = {
		code: "TooManyRequests",
		error: "Too many requests. Please try again later.",
	};
};

const rejectStoreUnavailable = (ctx) => {
	ctx.status = 503;
	ctx.body = {
		code: "RateLimitStoreUnavailable",
		error: "Rate limiting is temporarily unavailable. Please try again later.",
	};
};

/**
 * Create a Koa rate-limiting middleware instance.
 *
 * @param {object} options
 * @param {string} [options.bucket] - Bucket name prefix
 * @param {number} [options.max] - Max requests per window
 * @param {string} [options.maxEnv] - Optional env var name overriding `max` dynamically
 * @param {number} [options.windowMs] - Window duration in milliseconds
 */
const createRateLimiter = ({
	bucket = "default",
	max = 60,
	maxEnv = null,
	windowMs = 60_000,
} = {}) => {
	/** @type {Map<string, { count: number, resetAt: number }>} */
	const hits = new Map();
	memoryStores.add(hits);

	const middleware = async (ctx, next) => {
		if (ctx.method === "OPTIONS") return next();
		if (process.env.RATE_LIMIT_DISABLED === "true") return next();

		const effectiveMax = maxEnv ? parseLimitInt(maxEnv, max) : max;
		const key = `rl:${bucket}:${getClientIp(ctx)}`;
		const sharedStore = resolveSharedStore();

		let reservation;
		if (sharedStore) {
			try {
				reservation = await consumeSharedSlot(sharedStore, key, windowMs);
			} catch {
				rejectStoreUnavailable(ctx);
				return;
			}
		} else {
			// Reserve before any await so concurrent requests on this instance
			// cannot all observe the same pre-increment count.
			reservation = reserveMemorySlot(hits, key, windowMs, Date.now());
		}

		const now = Date.now();
		const remaining = Math.max(0, effectiveMax - reservation.count);
		applyRateLimitHeaders(ctx, {
			limit: effectiveMax,
			remaining,
			resetAt: reservation.resetAt,
		});

		if (reservation.overflow || reservation.count > effectiveMax) {
			rejectTooMany(ctx, reservation.resetAt, now);
			return;
		}

		return next();
	};

	middleware.reset = () => hits.clear();
	return middleware;
};

const resetRateLimitersForTests = () => {
	for (const hits of memoryStores) hits.clear();
};

module.exports = {
	createRateLimiter,
	getClientIp,
	resetRateLimitersForTests,
	resolveSharedStore,
};
