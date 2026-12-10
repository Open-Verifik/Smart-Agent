const { isDisabledPath } = require("../config/excluded-public-paths");
const { resolveProxyPath } = require("../config/smart-link-x402-policy");
const { canonicalizePath } = require("../utils/canonical-path");

/**
 * Reject requests to endpoints that are excluded from the agent catalog.
 * Runs before x402 so disabled routes cannot be paid for or proxied upstream.
 */
module.exports = async (ctx, next) => {
	if (ctx.method === "OPTIONS") return next();

	const targetUrl =
		typeof ctx.get === "function"
			? ctx.get("x-target-url")
			: ctx.header?.["x-target-url"] || "";
	const pathToCheck = resolveProxyPath(ctx.path, targetUrl);

	if (pathToCheck === "__INVALID_TARGET_URL__") {
		ctx.status = 400;
		ctx.body = {
			code: "BadRequest",
			message: "Invalid or unsafe x-target-url header.",
		};
		return;
	}

	const canonical = canonicalizePath(pathToCheck, { lowercase: true });
	if (!canonical.ok) {
		ctx.status = 400;
		ctx.body = {
			code: "BadRequest",
			message: canonical.reason,
		};
		return;
	}

	if (isDisabledPath(canonical.path)) {
		ctx.status = 503;
		ctx.body = {
			code: "ServiceUnavailable",
			message: "This endpoint is temporarily unavailable.",
		};
		return;
	}

	return next();
};
