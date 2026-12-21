const proxyTargetSafetyGuard = require("../middleware/proxyTargetSafetyGuard");
const disabledEndpointGuard = require("../middleware/disabledEndpointGuard");
const smartLinkSessionGuard = require("../middleware/smartLinkSessionGuard");
const smartReportAuthGuard = require("../middleware/smartReportAuthGuard");
const x402Middleware = require("../middleware/x402");
const proxyController = require("../controllers/proxyController");
const { createRateLimiter } = require("../middleware/rateLimit");

/**
 * Registers legacy `/v2/*`, `/v3/*`, and public `/api/*` proxy routes on a Router instance.
 * `proxyTargetSafetyGuard` runs FIRST on every proxy route before all other guards.
 *
 * @param {import("@koa/router").Router} router
 * @returns {import("@koa/router").Router}
 */
const registerProxyRoutes = (router) => {
	const proxyLimiter = createRateLimiter({
		bucket: "proxy",
		max: 120,
		maxEnv: "RATE_LIMIT_PROXY_MAX",
		windowMs: 60_000,
	});

	const proxyChain = [
		proxyLimiter,
		proxyTargetSafetyGuard,
		disabledEndpointGuard,
		smartLinkSessionGuard,
		smartReportAuthGuard,
		x402Middleware,
		proxyController.handleRequest,
	];

	/**
	 * Legacy proxy routes — kept for backwards compatibility.
	 * These are the original /v2/* and /v3/* paths that hit Verifik directly.
	 */
	router.all(/^\/v2(?:\/.*)?$/, ...proxyChain);
	router.all(/^\/v3(?:\/.*)?$/, ...proxyChain);

	/**
	 * Generic proxy entry for Postman UI (x-target-url header required).
	 * Must be registered BEFORE the broad /api/* catch-all below so this
	 * exact path is never swallowed by the regex.
	 */
	router.all("/api/proxy", ...proxyChain);

	/**
	 * Public alias routes under /api — these are the canonical paths advertised
	 * in the OpenAPI spec / x402scan discovery.
	 *
	 *   /api/v3/*  →  Verifik /v3/* (handled first so the v3 prefix is preserved)
	 *   /api/*     →  Verifik /v2/* (v2 is implicit; paths like /api/co/cedula
	 *               map to /v2/co/cedula upstream via verifikPath in the manifest)
	 *
	 * Reserved paths that must NOT hit the Verifik proxy are excluded via the
	 * negative lookahead: agent/, mcp, proxy, uploads/
	 */
	router.all(/^\/api\/v3\/.+/, ...proxyChain);
	router.all(/^\/api\/(?!agent\/|mcp(?:\/|$)|proxy(?:\/|$)|uploads\/).+/, ...proxyChain);

	return router;
};

module.exports = { registerProxyRoutes };
