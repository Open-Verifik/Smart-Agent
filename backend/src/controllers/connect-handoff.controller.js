const { verifyCallerSession, verifySessionToken } = require("../utils/session-auth.util");
const { extractClientBearerToken } = require("../config/smart-link-x402-policy");
const config = require("../config");
const { mintHandoffCode, redeemHandoffCode } = require("../utils/connect-handoff.util");
const { parseInput, connectHandoffMintSchema, connectHandoffRedeemSchema } = require("../validation");

const ALLOWED_AUDIENCES = new Set(["docs", "mcp"]);

const PRODUCTION_ORIGINS = {
	docs: new Set(["https://docs.verifik.co"]),
	mcp: new Set(["https://mcp.verifik.co"]),
};

const STAGING_MCP_ORIGINS = new Set([
	"https://staging-mcp.verifik.co",
	"https://sandbox-mcp.verifik.co",
]);

const isLoopbackOrigin = (origin) => {
	try {
		const parsed = new URL(origin);
		return (
			parsed.protocol === "http:" &&
			(parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1")
		);
	} catch {
		return false;
	}
};

const isAllowedHandoffOrigin = (audience, origin) => {
	if (typeof origin !== "string" || !origin) return false;
	let parsed;
	try {
		parsed = new URL(origin);
	} catch {
		return false;
	}
	if (parsed.origin !== origin.replace(/\/+$/, "") || parsed.username || parsed.password) {
		return false;
	}
	if (PRODUCTION_ORIGINS[audience]?.has(parsed.origin)) return true;
	if (audience === "mcp" && STAGING_MCP_ORIGINS.has(parsed.origin)) return true;
	if (process.env.NODE_ENV === "development" && isLoopbackOrigin(parsed.origin)) return true;
	return false;
};

const mintConnectHandoff = async (ctx) => {
	const session = await verifyCallerSession(ctx);
	if (!session.authenticated || !session.ownerId) {
		ctx.status = 401;
		ctx.body = { code: "Unauthorized", message: "A verified session is required to mint a connect handoff." };
		return;
	}

	const parsedBody = parseInput(
		connectHandoffMintSchema,
		ctx.request.body && typeof ctx.request.body === "object" ? ctx.request.body : {}
	);
	if (!parsedBody.ok) {
		ctx.status = 400;
		ctx.body = { code: "BadRequest", message: "Connect handoff origin or audience is not allowed." };
		return;
	}

	const audience = parsedBody.data.audience.trim();
	const origin = parsedBody.data.origin.trim();
	const state = parsedBody.data.state.trim();

	if (!ALLOWED_AUDIENCES.has(audience) || !isAllowedHandoffOrigin(audience, origin)) {
		ctx.status = 400;
		ctx.body = { code: "BadRequest", message: "Connect handoff origin or audience is not allowed." };
		return;
	}
	if (!state || state.length < 8 || state.length > 4096) {
		ctx.status = 400;
		ctx.body = { code: "BadRequest", message: "Connect handoff state nonce is missing or invalid." };
		return;
	}

	const authHeader = ctx.get("authorization") || "";
	const token = extractClientBearerToken(authHeader, config.verifik?.serviceToken);
	if (!token) {
		ctx.status = 401;
		ctx.body = { code: "Unauthorized", message: "A verified session is required to mint a connect handoff." };
		return;
	}

	try {
		const minted = await mintHandoffCode({
			token,
			ownerId: session.ownerId,
			origin,
			state,
			audience,
		});
		ctx.body = { data: minted };
	} catch (err) {
		ctx.status = 503;
		ctx.body = { code: "Unavailable", message: "Connect handoff is temporarily unavailable." };
	}
};

const redeemConnectHandoff = async (ctx) => {
	const parsedBody = parseInput(
		connectHandoffRedeemSchema,
		ctx.request.body && typeof ctx.request.body === "object" ? ctx.request.body : {}
	);
	if (!parsedBody.ok) {
		ctx.status = 400;
		ctx.body = { code: "BadRequest", message: "Connect handoff origin or audience is not allowed." };
		return;
	}

	const code = parsedBody.data.code.trim();
	const audience = parsedBody.data.audience.trim();
	const origin = parsedBody.data.origin.trim();
	const state = parsedBody.data.state.trim();

	if (!ALLOWED_AUDIENCES.has(audience) || !isAllowedHandoffOrigin(audience, origin)) {
		ctx.status = 400;
		ctx.body = { code: "BadRequest", message: "Connect handoff origin or audience is not allowed." };
		return;
	}

	const redeemed = await redeemHandoffCode({ code, origin, state, audience });
	if (!redeemed) {
		ctx.status = 401;
		ctx.body = { code: "Unauthorized", message: "Connect handoff code is invalid or already used." };
		return;
	}

	const session = await verifySessionToken(redeemed.token);
	if (!session.authenticated) {
		ctx.status = 401;
		ctx.body = { code: "Unauthorized", message: "Connect handoff session is no longer valid." };
		return;
	}

	ctx.body = {
		data: {
			token: redeemed.token,
			ownerId: redeemed.ownerId,
			audience,
		},
	};
};

module.exports = {
	mintConnectHandoff,
	redeemConnectHandoff,
	isAllowedHandoffOrigin,
};
