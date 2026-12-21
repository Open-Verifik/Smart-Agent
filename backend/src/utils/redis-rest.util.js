/**
 * Shared Redis REST helper used by rate limiting and connect-handoff.
 * Accepts the same URL/token pairs as the #382 rate limiter.
 */

const SHARED_STORE_TIMEOUT_MS = 2_500;

const readEnv = (key) => {
	const raw = process.env[key];
	if (typeof raw !== "string") return "";
	return raw.trim();
};

/**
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

const redisCommand = async (store, command) => {
	if (!store || store.misconfigured) {
		const err = new Error("Shared store is unavailable");
		err.code = "SharedStoreUnavailable";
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
			body: JSON.stringify(command),
			signal: controller.signal,
		});
		if (!response.ok) {
			const err = new Error("Shared store request failed");
			err.code = "SharedStoreUnavailable";
			throw err;
		}
		const payload = await response.json();
		if (!payload || payload.error) {
			const err = new Error("Shared store returned an error");
			err.code = "SharedStoreUnavailable";
			throw err;
		}
		return payload.result;
	} catch (err) {
		if (err && err.code === "SharedStoreUnavailable") throw err;
		const wrapped = new Error("Shared store is unreachable");
		wrapped.code = "SharedStoreUnavailable";
		throw wrapped;
	} finally {
		clearTimeout(timer);
	}
};

module.exports = {
	SHARED_STORE_TIMEOUT_MS,
	resolveSharedStore,
	redisCommand,
};
