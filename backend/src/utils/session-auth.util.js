const axios = require("axios");
const crypto = require("crypto");
const config = require("../config");
const { extractClientBearerToken } = require("../config/smart-link-x402-policy");

const SESSION_CACHE_TTL_MS = Number(process.env.SESSION_VERIFY_CACHE_TTL_MS) || 60_000;
const SESSION_CACHE_MAX_ENTRIES = 1000;

/** @type {Map<string, { ownerId: string, expiresAt: number }>} */
const sessionCache = new Map();

/** @type {null | ((token: string) => Promise<{ authenticated: boolean, ownerId: string | null }>)} */
let testVerifierOverride = null;

const hashToken = (token) => crypto.createHash("sha256").update(token, "utf8").digest("hex");

const extractOwnerFromSessionPayload = (payload) => {
	if (!payload || typeof payload !== "object") return null;
	const data = payload.data && typeof payload.data === "object" ? payload.data : payload;
	const user = data.user && typeof data.user === "object" ? data.user : null;
	const client = data.client && typeof data.client === "object" ? data.client : null;

	const candidate =
		data.clientId ||
		client?._id ||
		client?.id ||
		user?._id ||
		user?.id ||
		data.userId ||
		data._id ||
		data.id ||
		data.sub ||
		user?.email ||
		data.email ||
		null;

	if (!candidate) return null;
	const normalized = String(candidate).trim();
	return normalized || null;
};

const pruneCache = (now) => {
	for (const [key, entry] of sessionCache.entries()) {
		if (entry.expiresAt <= now) sessionCache.delete(key);
	}
	while (sessionCache.size >= SESSION_CACHE_MAX_ENTRIES) {
		const oldestKey = sessionCache.keys().next().value;
		if (!oldestKey) break;
		sessionCache.delete(oldestKey);
	}
};

/**
 * Verify a Verifik session token against `${VERIFIK_API_URL}/v2/auth/session?origin=app`
 * with a short-lived in-memory cache keyed by SHA-256(token).
 *
 * @param {string | null | undefined} rawToken
 * @returns {Promise<{ authenticated: boolean, ownerId: string | null }>}
 */
const verifySessionToken = async (rawToken) => {
	if (!rawToken || typeof rawToken !== "string") {
		return { authenticated: false, ownerId: null };
	}

	const bearerHeader = rawToken.startsWith("Bearer ") || rawToken.startsWith("bearer ")
		? rawToken
		: `Bearer ${rawToken}`;
	const token = extractClientBearerToken(bearerHeader, config.verifik?.serviceToken);
	if (!token) {
		return { authenticated: false, ownerId: null };
	}

	if (testVerifierOverride) {
		return testVerifierOverride(token);
	}

	const now = Date.now();
	const cacheKey = hashToken(token);
	const cached = sessionCache.get(cacheKey);
	if (cached && cached.expiresAt > now) {
		return { authenticated: true, ownerId: cached.ownerId };
	}
	if (cached) {
		sessionCache.delete(cacheKey);
	}

	const baseUrl = (config.verifik?.apiUrl || "https://api.verifik.co").replace(/\/$/, "");
	try {
		// origin=app makes /v2/auth/session echo the presented token and return the
		// owner (user) payload. Without it the backend signs a new token and omits
		// the owner, so every signed-in JWT is rejected below.
		const response = await axios.get(`${baseUrl}/v2/auth/session`, {
			params: { origin: "app" },
			headers: {
				Authorization: `Bearer ${token}`,
				Accept: "application/json",
			},
			timeout: 5000,
			maxRedirects: 0,
			validateStatus: () => true,
		});

		if (response.status !== 200) {
			return { authenticated: false, ownerId: null };
		}

		const ownerId = extractOwnerFromSessionPayload(response.data);
		if (!ownerId) {
			return { authenticated: false, ownerId: null };
		}

		pruneCache(now);
		sessionCache.set(cacheKey, {
			ownerId,
			expiresAt: now + SESSION_CACHE_TTL_MS,
		});

		return { authenticated: true, ownerId };
	} catch (err) {
		const detail = err?.code || err?.message || "unknown";
		console.warn(`[SessionAuth] Verifik session check failed: ${detail}`);
		return { authenticated: false, ownerId: null };
	}
};

/**
 * Extract and verify the caller's Bearer token from a Koa context.
 * Never trusts query parameters or raw walletAddress fields.
 *
 * @param {import("koa").Context} ctx
 * @param {{ bodyToken?: string | null }} [options]
 * @returns {Promise<{ authenticated: boolean, ownerId: string | null }>}
 */
const verifyCallerSession = async (ctx, options = {}) => {
	const authHeader =
		typeof ctx?.get === "function"
			? ctx.get("authorization")
			: ctx?.headers?.authorization || ctx?.header?.authorization || "";
	const candidate = authHeader || options.bodyToken || "";
	if (!candidate) {
		return { authenticated: false, ownerId: null };
	}
	return verifySessionToken(String(candidate));
};

const setSessionVerifierForTests = (fn) => {
	testVerifierOverride = fn;
	sessionCache.clear();
};

const resetSessionVerifierForTests = () => {
	testVerifierOverride = null;
	sessionCache.clear();
};

module.exports = {
	verifySessionToken,
	verifyCallerSession,
	extractOwnerFromSessionPayload,
	setSessionVerifierForTests,
	resetSessionVerifierForTests,
};
