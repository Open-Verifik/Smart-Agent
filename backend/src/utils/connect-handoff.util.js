/**
 * Short-lived, single-use connect handoff codes for `/auth/docs-connect` and
 * `/auth/mcp-connect`. The long-lived session JWT stays on the Smart-Agent
 * origin; the opener or MCP server redeems the code once.
 */

const crypto = require("crypto");

const HANDOFF_TTL_MS = 60_000;
const HANDOFF_MAX_ENTRIES = 2000;

/** @type {Map<string, { token: string, ownerId: string, origin: string, state: string, audience: string, expiresAt: number }>} */
const handoffs = new Map();

const prune = (now) => {
	for (const [code, entry] of handoffs.entries()) {
		if (entry.expiresAt <= now) handoffs.delete(code);
	}
	while (handoffs.size >= HANDOFF_MAX_ENTRIES) {
		const oldest = handoffs.keys().next().value;
		if (!oldest) break;
		handoffs.delete(oldest);
	}
};

const mintHandoffCode = ({ token, ownerId, origin, state, audience }) => {
	const now = Date.now();
	prune(now);
	const code = `vh_${crypto.randomBytes(24).toString("base64url")}`;
	handoffs.set(code, {
		token,
		ownerId,
		origin,
		state,
		audience,
		expiresAt: now + HANDOFF_TTL_MS,
	});
	return { code, expiresIn: Math.floor(HANDOFF_TTL_MS / 1000) };
};

const redeemHandoffCode = ({ code, origin, state, audience }) => {
	if (!code || typeof code !== "string") return null;
	const entry = handoffs.get(code);
	handoffs.delete(code);
	if (!entry) return null;
	if (entry.expiresAt <= Date.now()) return null;
	if (entry.origin !== origin || entry.state !== state || entry.audience !== audience) return null;
	return { token: entry.token, ownerId: entry.ownerId };
};

const resetHandoffsForTests = () => {
	handoffs.clear();
};

module.exports = {
	HANDOFF_TTL_MS,
	mintHandoffCode,
	redeemHandoffCode,
	resetHandoffsForTests,
};
