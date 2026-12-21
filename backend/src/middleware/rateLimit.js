/**
 * Per-IP rate limiter for Koa routes.
 *
 * Client identity comes from `getClientIp`, which ignores visitor-supplied
 * `X-Forwarded-For` / Koa `ctx.ip`. Can be disabled in automated benchmarks
 * via `RATE_LIMIT_DISABLED=true`.
 *
 * Counter storage:
 * - When a shared Redis REST store is configured, increments use atomic
 *   INCR + PEXPIRE so concurrent requests across serverless instances share
 *   one budget. If that store is unreachable, the limiter fails open onto
 *   the in-process counter and emits a structured warning.
 * - Otherwise the process uses an in-memory map and reserves a slot
 *   synchronously before any `await`, so concurrent requests on one instance
 *   cannot overshoot the advertised limit.
 */

const { getClientIp } = require("../utils/client-ip.util");
const { resolveSharedStore, redisCommand } = require("../utils/redis-rest.util");

const MAX_STORE_ENTRIES = 10_000;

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

	const result = await redisCommand(store, ["EVAL", RATE_LIMIT_LUA, "1", key, String(windowMs)]);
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

const warnStoreUnavailable = (bucket, err) => {
	console.warn(
		JSON.stringify({
			level: "warn",
			event: "rate_limit_store_unavailable",
			bucket,
			message: "Shared rate-limit store failed; falling back to in-process counters.",
			error: err && err.message ? err.message : "unknown",
		})
	);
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
			} catch (err) {
				warnStoreUnavailable(bucket, err);
				reservation = reserveMemorySlot(hits, key, windowMs, Date.now());
			}
		} else {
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
