const config = require("../config");
const { validateProxyTargetSafety } = require("../config/smart-report-auth-policy");

/**
 * First-line proxy target safety guard.
 * Runs BEFORE disabledEndpointGuard, smartLinkSessionGuard, smartReportAuthGuard,
 * x402Middleware, and proxyController so malformed percent-encoding, URL userinfo,
 * protocol-relative targets, or smuggled `x-target-url` headers are rejected immediately.
 */
module.exports = async (ctx, next) => {
	if (ctx.method === "OPTIONS") return next();

	const targetUrlHeader =
		typeof ctx.get === "function"
			? ctx.get("x-target-url")
			: ctx.header?.["x-target-url"] || "";
	const safety = validateProxyTargetSafety(
		ctx.path,
		targetUrlHeader,
		config.verifik?.apiUrl || "https://api.verifik.co"
	);

	if (!safety.valid) {
		ctx.status = 400;
		ctx.body = {
			code: "BadRequest",
			message: safety.reason,
		};
		return;
	}

	return next();
};
