/**
 * Short-lived, single-use connect handoff codes for `/auth/docs-connect` and
 * `/auth/mcp-connect`. The long-lived session JWT stays off URLs and logs.
 *
 * Codes are AES-256-GCM sealed and HMAC-signed so any serverless instance can
 * redeem them. When a shared Redis REST store is configured, the token id is
 * also recorded so a code cannot be redeemed twice across instances.
 */

const crypto = require("crypto");
const { resolveSharedStore, redisCommand } = require("./redis-rest.util");

const HANDOFF_TTL_MS = 60_000;
const HANDOFF_MAX_ENTRIES = 2000;
const CODE_PREFIX = "vh1.";

/** @type {Map<string, number>} */
const usedIds = new Map();

const pruneUsed = (now) => {
	for (const [id, expiresAt] of usedIds.entries()) {
		if (expiresAt <= now) usedIds.delete(id);
	}
	while (usedIds.size >= HANDOFF_MAX_ENTRIES) {
		const oldest = usedIds.keys().next().value;
		if (!oldest) break;
		usedIds.delete(oldest);
	}
};

const readEnv = (key) => {
	const raw = process.env[key];
	if (typeof raw !== "string") return "";
	return raw.trim();
};

const resolveHandoffSecret = () => {
	const dedicated = readEnv("CONNECT_HANDOFF_SECRET");
	if (dedicated) return dedicated;
	const proof = readEnv("INTERNAL_PROOF_SECRET");
	if (proof) return proof;
	const service = readEnv("VERIFIK_SERVICE_TOKEN");
	if (service) {
		return crypto.createHash("sha256").update(`connect-handoff:${service}`, "utf8").digest("hex");
	}
	if (process.env.NODE_ENV === "production") return "";
	return "smart-agent-dev-connect-handoff";
};

const deriveKey = (secret) => crypto.createHash("sha256").update(`handoff-aes:${secret}`, "utf8").digest();

const signBody = (secret, body) =>
	crypto.createHmac("sha256", secret).update(body, "utf8").digest("base64url");

const safeEqual = (left, right) => {
	const a = Buffer.from(String(left));
	const b = Buffer.from(String(right));
	if (a.length !== b.length) return false;
	return crypto.timingSafeEqual(a, b);
};

const sealPayload = (secret, payload) => {
	const iv = crypto.randomBytes(12);
	const cipher = crypto.createCipheriv("aes-256-gcm", deriveKey(secret), iv);
	const ciphertext = Buffer.concat([cipher.update(JSON.stringify(payload), "utf8"), cipher.final()]);
	const tag = cipher.getAuthTag();
	const body = Buffer.concat([iv, ciphertext, tag]).toString("base64url");
	return `${CODE_PREFIX}${body}.${signBody(secret, body)}`;
};

const openPayload = (secret, code) => {
	if (typeof code !== "string" || !code.startsWith(CODE_PREFIX)) return null;
	const rest = code.slice(CODE_PREFIX.length);
	const split = rest.lastIndexOf(".");
	if (split <= 0) return null;
	const body = rest.slice(0, split);
	const signature = rest.slice(split + 1);
	if (!safeEqual(signature, signBody(secret, body))) return null;
	let packed;
	try {
		packed = Buffer.from(body, "base64url");
	} catch {
		return null;
	}
	if (packed.length < 12 + 16 + 2) return null;
	const iv = packed.subarray(0, 12);
	const tag = packed.subarray(packed.length - 16);
	const ciphertext = packed.subarray(12, packed.length - 16);
	try {
		const decipher = crypto.createDecipheriv("aes-256-gcm", deriveKey(secret), iv);
		decipher.setAuthTag(tag);
		const json = Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString("utf8");
		const payload = JSON.parse(json);
		return payload && typeof payload === "object" ? payload : null;
	} catch {
		return null;
	}
};

const markUsedLocally = (jti, expiresAt) => {
	const now = Date.now();
	pruneUsed(now);
	if (usedIds.has(jti) && usedIds.get(jti) > now) return false;
	usedIds.set(jti, expiresAt);
	return true;
};

const markUsedShared = async (jti, ttlMs) => {
	const store = resolveSharedStore();
	if (!store) return { ok: true, shared: false };
	if (store.misconfigured) {
		console.warn(
			JSON.stringify({
				level: "warn",
				event: "connect_handoff_store_misconfigured",
				message: "Connect handoff shared store is misconfigured; redeeming with signed token only.",
			})
		);
		return { ok: true, shared: false };
	}
	try {
		const result = await redisCommand(store, [
			"SET",
			`handoff:used:${jti}`,
			"1",
			"NX",
			"PX",
			String(Math.max(1, ttlMs)),
		]);
		return { ok: result === "OK", shared: true };
	} catch (err) {
		console.warn(
			JSON.stringify({
				level: "warn",
				event: "connect_handoff_store_unavailable",
				message: "Connect handoff shared store is unreachable; redeeming with signed token only.",
				error: err && err.message ? err.message : "unknown",
			})
		);
		return { ok: true, shared: false };
	}
};

const mintHandoffCode = async ({ token, ownerId, origin, state, audience }) => {
	const secret = resolveHandoffSecret();
	if (!secret) {
		const err = new Error("Connect handoff secret is not configured");
		err.code = "HandoffSecretMissing";
		throw err;
	}
	const now = Date.now();
	const payload = {
		v: 1,
		jti: crypto.randomBytes(16).toString("hex"),
		token,
		ownerId,
		origin,
		state,
		audience,
		exp: now + HANDOFF_TTL_MS,
	};
	return { code: sealPayload(secret, payload), expiresIn: Math.floor(HANDOFF_TTL_MS / 1000) };
};

const redeemHandoffCode = async ({ code, origin, state, audience }) => {
	const secret = resolveHandoffSecret();
	if (!secret || !code || typeof code !== "string") return null;
	const payload = openPayload(secret, code.trim());
	if (!payload) return null;
	if (payload.exp <= Date.now()) return null;
	if (payload.origin !== origin || payload.state !== state || payload.audience !== audience) return null;
	if (typeof payload.token !== "string" || !payload.token || typeof payload.jti !== "string") return null;

	const ttlMs = Math.max(1, payload.exp - Date.now());
	const shared = await markUsedShared(payload.jti, ttlMs);
	if (!shared.ok) return null;
	if (!markUsedLocally(payload.jti, payload.exp)) return null;

	return { token: payload.token, ownerId: payload.ownerId };
};

const resetHandoffsForTests = () => {
	usedIds.clear();
};

module.exports = {
	HANDOFF_TTL_MS,
	mintHandoffCode,
	redeemHandoffCode,
	resetHandoffsForTests,
};
