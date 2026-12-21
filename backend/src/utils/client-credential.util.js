/**
 * Verify a caller-supplied Verifik JWT or API key before gateway guards treat
 * the request as a per-client credential.
 *
 * Session JWTs are checked with `verifySessionToken` (`/v2/auth/session`).
 * Non-JWT API keys fall back to `/v2/clients/me`. Fail closed on timeout,
 * non-200, or a payload without an owner. Positive results are cached by
 * token hash; failures are never cached.
 */

const axios = require("axios");
const crypto = require("crypto");
const config = require("../config");
const { extractClientBearerToken } = require("../config/smart-link-x402-policy");
const {
	verifySessionToken,
	extractOwnerFromSessionPayload,
} = require("./session-auth.util");

const API_KEY_CACHE_TTL_MS = Number(process.env.SESSION_VERIFY_CACHE_TTL_MS) || 60_000;
const API_KEY_CACHE_MAX_ENTRIES = 1000;

/** @type {Map<string, { ownerId: string, expiresAt: number }>} */
const apiKeyCache = new Map();

/** @type {null | ((token: string) => Promise<{ authenticated: boolean, ownerId: string | null }>)} */
let testApiKeyVerifierOverride = null;

const hashToken = (token) => crypto.createHash("sha256").update(token, "utf8").digest("hex");

const looksLikeJwt = (token) => /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token);

const pruneCache = (now) => {
	for (const [key, entry] of apiKeyCache.entries()) {
		if (entry.expiresAt <= now) apiKeyCache.delete(key);
	}
	while (apiKeyCache.size >= API_KEY_CACHE_MAX_ENTRIES) {
		const oldestKey = apiKeyCache.keys().next().value;
		if (!oldestKey) break;
		apiKeyCache.delete(oldestKey);
	}
};

const verifyApiKeyToken = async (token) => {
	if (testApiKeyVerifierOverride) {
		return testApiKeyVerifierOverride(token);
	}

	const now = Date.now();
	const cacheKey = hashToken(token);
	const cached = apiKeyCache.get(cacheKey);
	if (cached && cached.expiresAt > now) {
		return { authenticated: true, ownerId: cached.ownerId };
	}
	if (cached) apiKeyCache.delete(cacheKey);

	const baseUrl = (config.verifik?.apiUrl || "https://api.verifik.co").replace(/\/$/, "");
	try {
		const response = await axios.get(`${baseUrl}/v2/clients/me`, {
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
		apiKeyCache.set(cacheKey, {
			ownerId,
			expiresAt: now + API_KEY_CACHE_TTL_MS,
		});
		return { authenticated: true, ownerId };
	} catch (err) {
		const detail = err?.code || err?.message || "unknown";
		console.warn(`[ClientCredential] API key check failed: ${detail}`);
		return { authenticated: false, ownerId: null };
	}
};

/**
 * @param {string | undefined} authorization
 * @param {string | undefined} serviceToken
 * @returns {Promise<{ authenticated: boolean, ownerId: string | null, token: string | null }>}
 */
const verifyPerClientCredential = async (authorization, serviceToken) => {
	const token = extractClientBearerToken(authorization, serviceToken);
	if (!token) {
		return { authenticated: false, ownerId: null, token: null };
	}

	const session = await verifySessionToken(token);
	if (session.authenticated && session.ownerId) {
		return { authenticated: true, ownerId: session.ownerId, token };
	}

	if (!looksLikeJwt(token)) {
		const apiKey = await verifyApiKeyToken(token);
		if (apiKey.authenticated && apiKey.ownerId) {
			return { authenticated: true, ownerId: apiKey.ownerId, token };
		}
	}

	return { authenticated: false, ownerId: null, token: null };
};

const setApiKeyVerifierForTests = (fn) => {
	testApiKeyVerifierOverride = fn;
	apiKeyCache.clear();
};

const resetApiKeyVerifierForTests = () => {
	testApiKeyVerifierOverride = null;
	apiKeyCache.clear();
};

module.exports = {
	verifyPerClientCredential,
	verifyApiKeyToken,
	looksLikeJwt,
	setApiKeyVerifierForTests,
	resetApiKeyVerifierForTests,
};
