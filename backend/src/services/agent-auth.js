const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const { ethers } = require("ethers");
const config = require("../config");
const { getModels, isMongoEnabled } = require("../db/mongo");

/**
 * Proof of identity for the chat API (Mongo mode only).
 *
 * Two ways to prove who you are:
 *  1. Wallet: ask for a challenge, sign it with the wallet, exchange the
 *     signature for a short-lived session token (`x-agent-session`).
 *  2. Credits: a Verifik JWT in `Authorization: Bearer`, accepted only after
 *     the Verifik API itself says it is valid.
 *
 * Without proof, no conversation is created, listed, read or changed.
 */

const NONCE_TTL_MS = 5 * 60 * 1000;
const DEFAULT_SESSION_TTL_SECONDS = 60 * 60;
const SESSION_AUDIENCE = "smart-agent-chat";
const TOKEN_CACHE_MS = 60 * 1000;
const TOKEN_CACHE_MAX = 500;

const tokenCache = new Map();

const getSessionSecret = () => String(process.env.AGENT_SESSION_SECRET || "");
const isAuthConfigured = () => getSessionSecret().length >= 32;

const sessionTtlSeconds = () => {
	const value = Number(process.env.AGENT_SESSION_TTL_SECONDS);
	return Number.isFinite(value) && value >= 60 ? Math.min(value, 24 * 3600) : DEFAULT_SESSION_TTL_SECONDS;
};

const walletOwnerId = (address) => `wallet:${String(address).toLowerCase()}`;

const buildChallengeMessage = ({ address, nonce, issuedAt, expiresAt, domain }) =>
	[
		`${domain} wants you to sign in to Verifik Smart Agent.`,
		"",
		`Wallet: ${address}`,
		`Nonce: ${nonce}`,
		`Issued At: ${issuedAt}`,
		`Expires At: ${expiresAt}`,
		"",
		"Signing proves you own this wallet. It does not move funds or cost gas.",
	].join("\n");

const challengeDomain = () => {
	try {
		return new URL(config.publicOrigin || "https://ai.verifik.co").host;
	} catch {
		return "ai.verifik.co";
	}
};

/** @returns {Promise<{ nonce: string, message: string, expiresAt: string }>} */
const createChallenge = async (rawAddress) => {
	if (!ethers.isAddress(String(rawAddress || ""))) {
		const error = new Error("Invalid wallet address");
		error.status = 400;
		throw error;
	}
	const address = ethers.getAddress(String(rawAddress));
	const { AuthNonce } = await getModels();
	const nonce = crypto.randomBytes(16).toString("hex");
	const issuedAt = new Date();
	const expiresAt = new Date(issuedAt.getTime() + NONCE_TTL_MS);
	const message = buildChallengeMessage({
		address,
		nonce,
		issuedAt: issuedAt.toISOString(),
		expiresAt: expiresAt.toISOString(),
		domain: challengeDomain(),
	});
	await AuthNonce.create({ nonce, address: address.toLowerCase(), message, expiresAt });
	return { nonce, message, expiresAt: expiresAt.toISOString() };
};

/** @returns {Promise<{ token: string, expiresIn: number, ownerId: string }>} */
const verifyChallenge = async ({ nonce, signature }) => {
	const fail = () => {
		const error = new Error("Invalid or expired signature");
		error.status = 401;
		return error;
	};
	if (!isAuthConfigured()) {
		const error = new Error("Authentication is not configured");
		error.status = 503;
		throw error;
	}
	if (typeof nonce !== "string" || !/^[0-9a-f]{32}$/.test(nonce) || typeof signature !== "string" || signature.length > 400) {
		throw fail();
	}
	const { AuthNonce } = await getModels();
	const record = await AuthNonce.findOne({ nonce, usedAt: null, expiresAt: { $gt: new Date() } }).lean();
	if (!record) throw fail();

	let recovered;
	try {
		recovered = ethers.verifyMessage(record.message, signature).toLowerCase();
	} catch {
		throw fail();
	}
	if (recovered !== record.address) throw fail();

	// Single use: only one caller can flip usedAt from null.
	const consumed = await AuthNonce.findOneAndUpdate(
		{ nonce, usedAt: null, expiresAt: { $gt: new Date() } },
		{ $set: { usedAt: new Date() } },
	);
	if (!consumed) throw fail();

	const ownerId = walletOwnerId(record.address);
	const expiresIn = sessionTtlSeconds();
	const token = jwt.sign({ typ: "agent-session" }, getSessionSecret(), {
		algorithm: "HS256",
		subject: ownerId,
		audience: SESSION_AUDIENCE,
		expiresIn,
	});
	return { token, expiresIn, ownerId };
};

const readSession = (token) => {
	if (!isAuthConfigured() || !token) return null;
	try {
		const payload = jwt.verify(String(token), getSessionSecret(), { algorithms: ["HS256"], audience: SESSION_AUDIENCE });
		if (payload.typ !== "agent-session" || typeof payload.sub !== "string" || !/^wallet:0x[0-9a-f]{40}$/.test(payload.sub)) return null;
		return { ownerId: payload.sub, wallet: payload.sub.slice("wallet:".length), source: "wallet-session" };
	} catch {
		return null;
	}
};

const decodeJwtSubject = (token) => {
	try {
		const parts = String(token).split(".");
		const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
		const candidate = payload?.sub || payload?._id || payload?.clientId || payload?.id || null;
		return candidate ? String(candidate) : null;
	} catch {
		return null;
	}
};

/** Asks the Verifik API whether a bearer token is valid. Cached briefly. */
const validateVerifikToken = async (token) => {
	const base = config.verifik && config.verifik.apiUrl;
	if (!base) return null;
	const cacheKey = crypto.createHash("sha256").update(token).digest("hex");
	const cached = tokenCache.get(cacheKey);
	if (cached && cached.expires > Date.now()) return cached.ownerId;

	const checkPath = process.env.VERIFIK_TOKEN_CHECK_PATH || "/v2/auth/session";
	let response;
	try {
		response = await fetch(`${String(base).replace(/\/+$/, "")}${checkPath}`, {
			method: "GET",
			headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
			signal: AbortSignal.timeout(5000),
		});
	} catch (error) {
		console.error("[agent-auth] Verifik token check failed:", error && error.message ? error.message : "unknown");
		return null;
	}
	if (!response.ok) return null;

	const subject = decodeJwtSubject(token);
	if (!subject || !/^[A-Za-z0-9_.:-]{1,128}$/.test(subject)) return null;
	const ownerId = `user:${subject}`;
	if (tokenCache.size >= TOKEN_CACHE_MAX) tokenCache.clear();
	tokenCache.set(cacheKey, { ownerId, expires: Date.now() + TOKEN_CACHE_MS });
	return ownerId;
};

/**
 * Who is calling? Returns `{ ownerId, wallet?, source }` or null.
 * Only called in Mongo mode; the legacy file mode keeps its old behaviour.
 */
const resolveIdentity = async (ctx, { fallbackBearer = null } = {}) => {
	const sessionHeader = ctx.headers && ctx.headers["x-agent-session"];
	if (sessionHeader) {
		const session = readSession(sessionHeader);
		if (session) return session;
	}
	const authorization = ctx.headers && ctx.headers.authorization ? String(ctx.headers.authorization) : "";
	const bearer = authorization.replace(/^Bearer\s+/i, "").trim() || String(fallbackBearer || "").trim();
	const serviceToken = config.verifik && config.verifik.serviceToken;
	if (bearer && (!serviceToken || bearer !== serviceToken)) {
		const ownerId = await validateVerifikToken(bearer);
		if (ownerId) return { ownerId, wallet: null, source: "verifik-token" };
	}
	return null;
};

const clearTokenCacheForTests = () => tokenCache.clear();

module.exports = {
	isMongoEnabled,
	isAuthConfigured,
	createChallenge,
	verifyChallenge,
	readSession,
	resolveIdentity,
	walletOwnerId,
	buildChallengeMessage,
	clearTokenCacheForTests,
};
