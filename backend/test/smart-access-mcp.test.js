const { describe, it, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { acceptClientTokens, resetClientTokenVerifiers } = require("./helpers/accept-client-tokens");

const { isSmartReportProtectedPath } = require("../src/config/smart-report-auth-policy");
const McpController = require("../src/controllers/mcp.controller");
const manifest = require("../src/config/tools-manifest.json");
const smartAccessMcp = require("../src/config/smart-access-mcp-tools.json");
const buildOpenApiFromManifest = require("../src/utils/buildOpenApiFromManifest");

const { buildWellKnownX402 } = buildOpenApiFromManifest;

describe("SmartAccess MCP tools & tenant isolation", () => {
	before(() => {
		acceptClientTokens();
	});
	after(() => {
		resetClientTokenVerifiers();
	});

	it("protects SmartAccess v2/v3 tenant paths against x402 bypass while preserving public exceptions", () => {
		for (const protectedPath of [
			"/v2/app-logins",
			"/api/v2/app-logins/rec_1",
			"/v2/projects/proj_1",
			"/v2/project-flows/flow_1",
			"/v3/auth/users",
			"/v3/auth/sessions/sess_1/revoke",
			"/v3/auth/webhooks/flow_1/test",
			"/v3/auth/protection/flow_1",
			"/v3/auth/usage",
			"/v3/auth/step-up",
			"/v3/oidc/clients/flow_1",
			"/api/v3/auth/users",
		]) {
			assert.equal(isSmartReportProtectedPath(protectedPath), true, `Expected protected: ${protectedPath}`);
		}

		assert.equal(isSmartReportProtectedPath("/v3/reports-b2c/public/preview"), false);
		assert.equal(isSmartReportProtectedPath("/v2/co/cedula"), false);
	});

	it("lists all 12 SmartAccess MCP tools and publishes them under bearerAuth in OpenAPI only", async () => {
		const ctx = {
			request: { body: { jsonrpc: "2.0", id: 1, method: "tools/list" } },
			get: () => "",
		};
		await McpController.handleMcpRequest(ctx);
		assert.equal(ctx.status, 200);

		const registeredNames = ctx.body.result.tools.map((tool) => tool.name);
		assert.equal(smartAccessMcp.tools.length, 12);
		for (const tool of smartAccessMcp.tools) {
			assert.ok(registeredNames.includes(tool.name), `Missing MCP tool ${tool.name}`);
		}

		const openapi = buildOpenApiFromManifest(manifest, { publicOrigin: "https://ai.verifik.co" });
		assert.deepEqual(openapi.paths["/v2/app-logins"]?.get?.security, [{ bearerAuth: [] }]);
		assert.equal(openapi.paths["/v2/app-logins"]?.get?.["x-payment-info"], undefined);
		assert.ok(openapi.paths["/v3/auth/webhooks/{projectFlowId}/test"]?.post?.tags?.includes("SmartAccess"));
		assert.deepEqual(openapi.paths["/v3/auth/step-up"]?.post?.security, [{ bearerAuth: [] }]);

		const x402Resources = buildWellKnownX402(manifest).resources;
		assert.equal(
			x402Resources.some((url) => url.includes("/app-logins") || url.includes("/auth/webhooks") || url.includes("/oidc/clients")),
			false
		);
	});

	it("requires per-client JWT and dispatches smart_access_list_records and smart_access_send_test_webhook", async () => {
		const unauthCtx = {
			request: {
				body: {
					jsonrpc: "2.0",
					id: 2,
					method: "tools/call",
					params: { name: "smart_access_list_records", arguments: { where_project: "proj_1" } },
				},
			},
			get: () => "",
		};
		await McpController.handleMcpRequest(unauthCtx);
		assert.equal(unauthCtx.status, 401);

		const captured = [];
		const listCtx = {
			ip: "198.51.100.5",
			request: {
				body: {
					jsonrpc: "2.0",
					id: 3,
					method: "tools/call",
					params: {
						name: "smart_access_list_records",
						arguments: { where_project: "proj_69ebc", page: 1, perPage: 10 },
					},
				},
			},
			get: (h) => (h === "authorization" ? "Bearer client_jwt_sa_123" : ""),
		};
		await McpController.handleMcpRequest(listCtx, {
			httpClient: {
				request: async (req) => {
					captured.push(req);
					return { status: 200, data: { data: [], total: 0 } };
				},
			},
		});
		assert.equal(captured.length, 1);
		assert.equal(captured[0].method, "GET");
		assert.ok(captured[0].url.endsWith("/v2/app-logins"));
		assert.deepEqual(captured[0].params, { where_project: "proj_69ebc", page: 1, perPage: 10 });
		assert.equal(captured[0].headers.Authorization, "Bearer client_jwt_sa_123");

		const webhookCtx = {
			ip: "198.51.100.5",
			request: {
				body: {
					jsonrpc: "2.0",
					id: 4,
					method: "tools/call",
					params: {
						name: "smart_access_send_test_webhook",
						arguments: { projectFlowId: "flow_abc123" },
					},
				},
			},
			get: (h) => (h === "authorization" ? "Bearer client_jwt_sa_123" : ""),
		};
		await McpController.handleMcpRequest(webhookCtx, {
			httpClient: {
				request: async (req) => {
					captured.push(req);
					return { status: 200, data: { data: { delivered: true, statusCode: 200 } } };
				},
			},
		});
		assert.equal(captured.length, 2);
		assert.equal(captured[1].method, "POST");
		assert.ok(captured[1].url.endsWith("/v3/auth/webhooks/flow_abc123/test"));

		const traversalCtx = {
			request: {
				body: {
					jsonrpc: "2.0",
					id: 5,
					method: "tools/call",
					params: {
						name: "smart_access_get_oidc_config",
						arguments: { projectFlowId: "../admin" },
					},
				},
			},
			get: (h) => (h === "authorization" ? "Bearer client_jwt_sa_123" : ""),
		};
		await McpController.handleMcpRequest(traversalCtx);
		assert.equal(traversalCtx.body.result.isError, true);
		assert.equal(captured.length, 2);
	});
});
