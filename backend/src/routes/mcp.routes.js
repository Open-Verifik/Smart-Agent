const McpController = require("../controllers/mcp.controller");
const { createRateLimiter } = require("../middleware/rateLimit");

/**
 * Model Context Protocol (Streamable HTTP) routes.
 * Mounted at both `/mcp` and `/api/mcp`.
 *
 * @param {import("@koa/router").Router} router
 */
module.exports = (router) => {
	const mcpLimiter = createRateLimiter({
		bucket: "mcp",
		max: 120,
		maxEnv: "RATE_LIMIT_MCP_MAX",
		windowMs: 60_000,
	});

	router.get("/mcp", mcpLimiter, McpController.getMcpInfo);
	router.post("/mcp", mcpLimiter, (ctx) => McpController.handleMcpRequest(ctx));
	router.get("/api/mcp", mcpLimiter, McpController.getMcpInfo);
	router.post("/api/mcp", mcpLimiter, (ctx) => McpController.handleMcpRequest(ctx));
};
