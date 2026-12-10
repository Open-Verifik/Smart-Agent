/**
 * Lightweight in-memory per-IP rate limiter for Koa routes.
 *
 * Relies on `app.proxy = true` in `src/index.js` so `ctx.ip` resolves the
 * trusted client IP without trusting arbitrary spoofed headers directly.
 * Can be disabled in automated benchmarks via `RATE_LIMIT_DISABLED=true`.
 */

const MAX_STORE_ENTRIES = 10_000;

const parseLimitInt = (envKey, fallback) => {
	const raw = process.env[envKey];
	if (raw === undefined || raw === "") return fallback;
	const parsed = Number.parseInt(raw, 10);
	return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

const getClientIp = (ctx) => {
	if (ctx?.ip) return String(ctx.ip);
	if (ctx?.request?.ip) return String(ctx.request.ip);
	if (ctx?.req?.socket?.remoteAddress) return String(ctx.req.socket.remoteAddress);
	return "unknown";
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

	const cleanup = (now) => {
		if (hits.size < MAX_STORE_ENTRIES) return;
		for (const [key, entry] of hits.entries()) {
			if (entry.resetAt <= now) hits.delete(key);
		}
		while (hits.size >= MAX_STORE_ENTRIES) {
			const oldest = hits.keys().next().value;
			if (!oldest) break;
			hits.delete(oldest);
		}
	};

	const middleware = async (ctx, next) => {
		if (ctx.method === "OPTIONS") return next();
		if (process.env.RATE_LIMIT_DISABLED === "true") return next();

		const effectiveMax = maxEnv ? parseLimitInt(maxEnv, max) : max;
		const now = Date.now();
		cleanup(now);

		const key = `${bucket}:${getClientIp(ctx)}`;
		let record = hits.get(key);
		if (!record || record.resetAt <= now) {
			record = { count: 0, resetAt: now + windowMs };
			hits.set(key, record);
		}

		record.count += 1;
		const remaining = Math.max(0, effectiveMax - record.count);
		if (typeof ctx.set === "function") {
			ctx.set("X-RateLimit-Limit", String(effectiveMax));
			ctx.set("X-RateLimit-Remaining", String(remaining));
		}

		if (record.count > effectiveMax) {
			const retryAfterSec = Math.max(1, Math.ceil((record.resetAt - now) / 1000));
			if (typeof ctx.set === "function") {
				ctx.set("Retry-After", String(retryAfterSec));
			}
			ctx.status = 429;
			ctx.body = {
				code: "TooManyRequests",
				error: "Too many requests. Please try again later.",
			};
			return;
		}

		return next();
	};

	middleware.reset = () => hits.clear();
	return middleware;
};

module.exports = {
	createRateLimiter,
	getClientIp,
};
