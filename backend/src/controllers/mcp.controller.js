/**
 * Streamable HTTP Model Context Protocol (MCP) JSON-RPC 2.0 endpoint (`POST /mcp`, `GET /mcp`).
 *
 * Exposes SmartReports headless tools (`smart_report_*`) and SmartLink session creation
 * (`smart_link_create_session`) to Claude Desktop, Cursor, Antigravity, ChatGPT Agents, and
 * custom MCP clients. Always enforces per-client Bearer JWT tenant isolation before dispatching.
 */

const axios = require("axios");
const net = require("net");
const config = require("../config");
const toolsManifest = require("../config/tools-manifest.json");
const smartReportsMcp = require("../config/smart-reports-mcp-tools.json");
const teamRbacMcp = require("../config/team-rbac-mcp-tools.json");
const vehicleReportsMcp = require("../config/vehicle-reports-mcp-tools.json");
const smartAccessMcp = require("../config/smart-access-mcp-tools.json");
const { verifyPerClientCredential } = require("../utils/client-credential.util");
const { getClientIp } = require("../utils/client-ip.util");
const { parseInput, mcpJsonRpcRequestSchema, mcpToolCallParamsSchema } = require("../validation");

const PROTOCOL_VERSION = "2025-03-26";
const SERVER_INFO = {
	name: "verifik-mcp",
	version: "1.0.0",
};

const MAX_RESPONSE_BYTES = 20 * 1024 * 1024;
const MAX_BATCH_INPUT_ROWS = 500;
const MAX_EMAIL_RECIPIENTS = 20;
const FORBIDDEN_PROTO_KEYS = new Set(["__proto__", "constructor", "prototype"]);
const SAFE_PATH_PARAM_REGEX = /^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/;
const RESERVED_ID_LITERALS = new Set([
	"run",
	"preview-html",
	"introspect",
	"generate-layout",
	"theme-starters",
	"score-profiles",
	"simulated-responses",
]);

const buildToolRegistry = () => {
	const registry = new Map();

	for (const tool of [
		...(smartReportsMcp.tools || []),
		...(teamRbacMcp.tools || []),
		...(vehicleReportsMcp.tools || []),
		...(smartAccessMcp.tools || []),
	]) {
		registry.set(tool.name, {
			name: tool.name,
			description: tool.description,
			inputSchema: tool.inputSchema || { type: "object", properties: {} },
			method: tool.method,
			verifikPath: tool.verifikPath,
			requiresClientJwt: true,
		});
	}

	const smartLinkCreate = (toolsManifest.endpoints || []).find(
		(manifestEndpoint) => manifestEndpoint.id === "smart_link_create_session"
	);
	if (smartLinkCreate) {
		registry.set("smart_link_create_session", {
			name: "smart_link_create_session",
			description: smartLinkCreate.description,
			inputSchema: smartLinkCreate.parameters || { type: "object", properties: {} },
			method: smartLinkCreate.method || "POST",
			verifikPath: smartLinkCreate.verifikPath || "/v3/smart-links/sessions",
			requiresClientJwt: true,
		});
	}

	return registry;
};

const CACHED_TOOL_REGISTRY = buildToolRegistry();

const validatePathParameterValue = (paramName, rawValue) => {
	if (typeof rawValue !== "string" && typeof rawValue !== "number") {
		throw new Error(`Invalid path parameter ${paramName}: expected string or number`);
	}
	const trimmedValue = String(rawValue).trim();
	if (!trimmedValue) {
		throw new Error(`Missing required path parameter: ${paramName}`);
	}
	if (
		trimmedValue === "." ||
		trimmedValue === ".." ||
		trimmedValue.includes("..") ||
		!SAFE_PATH_PARAM_REGEX.test(trimmedValue)
	) {
		throw new Error(`Invalid characters in path parameter: ${paramName}`);
	}
	if (paramName === "id" && RESERVED_ID_LITERALS.has(trimmedValue.toLowerCase())) {
		throw new Error(`Invalid resource identifier for parameter: ${paramName}`);
	}
	return encodeURIComponent(trimmedValue);
};

const stripPrototypeKeys = (value) => {
	if (Array.isArray(value)) {
		return value.map(stripPrototypeKeys);
	}
	if (value && typeof value === "object") {
		const clean = {};
		for (const key of Object.keys(value)) {
			if (FORBIDDEN_PROTO_KEYS.has(key)) continue;
			clean[key] = stripPrototypeKeys(value[key]);
		}
		return clean;
	}
	return value;
};

const isPrivateOrReservedIpv4 = (ip) => {
	const parts = ip.split(".").map((n) => Number(n));
	if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
		return true;
	}
	const [a, b] = parts;
	if (a === 0) return true; // 0.0.0.0/8
	if (a === 10) return true; // 10.0.0.0/8
	if (a === 127) return true; // 127.0.0.0/8 loopback
	if (a === 169 && b === 254) return true; // 169.254.0.0/16 link-local / cloud metadata
	if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12
	if (a === 192 && b === 168) return true; // 192.168.0.0/16
	if (a === 100 && b >= 64 && b <= 127) return true; // 100.64.0.0/10 CGNAT
	if (a >= 224) return true; // multicast / reserved
	return false;
};

const isPrivateOrReservedIp = (hostname) => {
	const stripped = hostname.replace(/^\[|\]$/g, "").toLowerCase();
	const family = net.isIP(stripped);
	if (family === 4) {
		return isPrivateOrReservedIpv4(stripped);
	}
	if (family === 6) {
		if (stripped === "::1" || stripped === "::") return true;
		// IPv4-mapped IPv6 (e.g. ::ffff:127.0.0.1 or ::ffff:7f00:1)
		if (stripped.startsWith("::ffff:")) {
			const tail = stripped.slice("::ffff:".length);
			if (net.isIP(tail) === 4) return isPrivateOrReservedIpv4(tail);
			return true;
		}
		// ULA fc00::/7 and link-local fe80::/10
		if (/^(fc|fd|fe[89ab])/i.test(stripped)) return true;
		return false;
	}
	return false;
};

const validateSafeWebhookUrl = (rawUrl) => {
	let parsed;
	try {
		parsed = new URL(String(rawUrl));
	} catch {
		throw new Error("webhookUrl must be a valid https:// URL");
	}
	if (parsed.protocol !== "https:") {
		throw new Error("webhookUrl must use https://");
	}
	if (parsed.username || parsed.password) {
		throw new Error("webhookUrl must not include credentials");
	}
	const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, "");
	if (
		!host ||
		host === "localhost" ||
		host.endsWith(".localhost") ||
		host.endsWith(".local") ||
		host.endsWith(".internal") ||
		host === "metadata" ||
		host === "metadata.google.internal" ||
		isPrivateOrReservedIp(host)
	) {
		throw new Error("webhookUrl must not target loopback, private, or internal hosts");
	}
};

const resolvePathAndPayload = (verifikPath, toolArguments = {}) => {
	if (!toolArguments || typeof toolArguments !== "object" || Array.isArray(toolArguments)) {
		throw new Error("Tool arguments must be a JSON object");
	}
	const remainingPayload = stripPrototypeKeys(toolArguments);
	const resolvedPath = String(verifikPath).replace(/\{([^}]+)\}/g, (_placeholderMatch, paramName) => {
		if (!Object.hasOwn(remainingPayload, paramName)) {
			throw new Error(`Missing required path parameter: ${paramName}`);
		}
		const encodedSegment = validatePathParameterValue(paramName, remainingPayload[paramName]);
		delete remainingPayload[paramName];
		return encodedSegment;
	});
	return { resolvedPath, payload: remainingPayload };
};

const validateToolPayloadBounds = (toolName, payload) => {
	if (payload.webhookUrl !== undefined && payload.webhookUrl !== null && payload.webhookUrl !== "") {
		validateSafeWebhookUrl(payload.webhookUrl);
	}
	if (toolName === "smart_report_run") {
		if (Array.isArray(payload.inputs) && payload.inputs.length > MAX_BATCH_INPUT_ROWS) {
			throw new Error(`inputs cannot exceed ${MAX_BATCH_INPUT_ROWS} rows`);
		}
		if (Array.isArray(payload.emailTo) && payload.emailTo.length > MAX_EMAIL_RECIPIENTS) {
			throw new Error(`emailTo cannot exceed ${MAX_EMAIL_RECIPIENTS} recipients`);
		}
	}
	if (toolName === "smart_report_send_email") {
		if (Array.isArray(payload.recipients) && payload.recipients.length > MAX_EMAIL_RECIPIENTS) {
			throw new Error(`recipients cannot exceed ${MAX_EMAIL_RECIPIENTS} addresses`);
		}
	}
};

const jsonRpcResult = (requestId, result) => ({
	jsonrpc: "2.0",
	id: requestId ?? null,
	result,
});

const jsonRpcError = (requestId, code, message, data) => ({
	jsonrpc: "2.0",
	id: requestId ?? null,
	error: {
		code,
		message,
		...(data !== undefined ? { data } : {}),
	},
});

const formatMcpToolResult = (requestId, outputValue, isError = false) =>
	jsonRpcResult(requestId, {
		content: [
			{
				type: "text",
				text: typeof outputValue === "string" ? outputValue : JSON.stringify(outputValue, null, 2),
			},
		],
		isError,
	});

const getMcpInfo = async (ctx) => {
	const acceptHeader = String(ctx.get("accept") || "").toLowerCase();
	if (acceptHeader.includes("text/event-stream") && !acceptHeader.includes("application/json")) {
		ctx.status = 405;
		ctx.set("Allow", "POST");
		ctx.body = { error: "Server-initiated SSE stream is not enabled; send JSON-RPC POST requests to /mcp." };
		return;
	}

	ctx.status = 200;
	ctx.type = "application/json; charset=utf-8";
	ctx.body = {
		name: SERVER_INFO.name,
		version: SERVER_INFO.version,
		protocolVersion: PROTOCOL_VERSION,
		transport: "streamable-http",
		authentication: "Authorization: Bearer <VERIFIK_JWT>",
		tools: Array.from(CACHED_TOOL_REGISTRY.values()).map((tool) => ({
			name: tool.name,
			description: tool.description,
			method: tool.method,
			path: tool.verifikPath,
		})),
	};
};

const buildPdfDownloadSummary = ({ response, reportId, upstreamBase, resolvedPath, payload, includeBase64 }) => {
	const rawBytes = Buffer.isBuffer(response.data) ? response.data : Buffer.from(response.data || "");
	const queryString =
		payload && Object.keys(payload).length > 0
			? `?${new URLSearchParams(
					Object.entries(payload).map(([paramKey, paramValue]) => [paramKey, String(paramValue)])
				).toString()}`
			: "";

	return {
		reportId,
		contentType: response.headers?.["content-type"] || "application/pdf",
		byteLength: rawBytes.length,
		downloadUrl: `${upstreamBase}${resolvedPath}${queryString}`,
		...(includeBase64 ? { base64: rawBytes.toString("base64") } : {}),
	};
};

const formatUpstreamErrorPayload = (upstreamError) => {
	const status = upstreamError.response?.status || 502;
	const errorBody = upstreamError.response?.data;

	if (Buffer.isBuffer(errorBody)) {
		return { status, error: errorBody.toString("utf8") };
	}
	if (errorBody instanceof ArrayBuffer || ArrayBuffer.isView(errorBody)) {
		return { status, error: Buffer.from(errorBody).toString("utf8") };
	}
	if (errorBody !== undefined) {
		return { status, error: errorBody };
	}
	return { status, error: { message: "Upstream Verifik API request failed" } };
};

const buildMcpUpstreamRequest = ({ ctx, tool, upstreamUrl, clientBearerToken, payload, isPdfDownload }) => {
	const headers = {
		Authorization: `Bearer ${clientBearerToken}`,
		"Content-Type": "application/json",
	};
	// Never copy raw visitor x-forwarded-for; use the verified client IP.
	const clientIp = getClientIp(ctx);
	if (clientIp && clientIp !== "unknown") headers["x-forwarded-for"] = clientIp;
	if (ctx.get("user-agent")) headers["user-agent"] = ctx.get("user-agent");
	const costCenterHeader = payload?.costCenter || ctx.get("x-cost-center");
	if (costCenterHeader) headers["x-cost-center"] = String(costCenterHeader);

	return {
		method: tool.method,
		url: upstreamUrl,
		headers,
		timeout: 60000,
		maxRedirects: 0,
		maxContentLength: MAX_RESPONSE_BYTES,
		maxBodyLength: MAX_RESPONSE_BYTES,
		...(isPdfDownload ? { responseType: "arraybuffer" } : {}),
		...(tool.method === "GET" || tool.method === "DELETE" ? { params: payload } : { data: payload }),
	};
};

const handleToolCall = async ({ ctx, requestId, params, registry, httpClient }) => {
	const tool = registry.get(params?.name);
	if (!tool) {
		ctx.status = 200;
		ctx.body = jsonRpcError(requestId, -32602, `Unknown MCP tool: ${params?.name}`);
		return;
	}

	const verified = await verifyPerClientCredential(
		ctx.get("authorization"),
		config.verifik?.serviceToken,
	);
	const clientBearerToken = verified.authenticated ? verified.token : null;
	if (!clientBearerToken) {
		ctx.status = 401;
		ctx.body = jsonRpcError(
			requestId,
			-32001,
			"Per-client Authorization: Bearer <VERIFIK_JWT> header is required to invoke Verifik MCP tools."
		);
		return;
	}

	const rawArguments = params?.arguments === undefined ? {} : params.arguments;
	let resolvedPath;
	let payload;
	try {
		({ resolvedPath, payload } = resolvePathAndPayload(tool.verifikPath, rawArguments));
		validateToolPayloadBounds(tool.name, payload);
	} catch (validationError) {
		ctx.status = 200;
		ctx.body = formatMcpToolResult(requestId, { error: validationError.message }, true);
		return;
	}

	const isPdfDownload = tool.name === "smart_report_download_pdf";
	const includeBase64 = Boolean(payload.includeBase64);
	if (isPdfDownload) delete payload.includeBase64;
	if (tool.name === "smart_report_run" || tool.name === "vehicle_report_generate") {
		payload.createdByChannel = "mcp";
	}

	const upstreamBase = (config.verifik?.apiUrl || "https://api.verifik.co").replace(/\/$/, "");
	const upstreamUrl = `${upstreamBase}${resolvedPath}`;
	const client = httpClient || axios;

	try {
		const requestConfig = buildMcpUpstreamRequest({
			ctx,
			tool,
			upstreamUrl,
			clientBearerToken,
			payload,
			isPdfDownload,
		});
		const response = await client.request(requestConfig);
		const outputValue = isPdfDownload
			? buildPdfDownloadSummary({
					response,
					reportId: rawArguments.id,
					upstreamBase,
					resolvedPath,
					payload,
					includeBase64,
				})
			: response.data;

		ctx.status = 200;
		ctx.body = formatMcpToolResult(requestId, outputValue, false);
	} catch (upstreamError) {
		ctx.status = 200;
		ctx.body = formatMcpToolResult(requestId, formatUpstreamErrorPayload(upstreamError), true);
	}
};

const handleMcpRequest = async (ctx, options = {}) => {
	const requestBody = ctx.request.body;
	const parsedRpc = parseInput(mcpJsonRpcRequestSchema, requestBody);
	if (!parsedRpc.ok) {
		ctx.status = 400;
		ctx.body = jsonRpcError(requestBody?.id, -32600, "Invalid JSON-RPC 2.0 request");
		return;
	}

	const { id: requestId, method, params } = parsedRpc.data;
	ctx.type = "application/json; charset=utf-8";

	if (method === "initialize") {
		ctx.status = 200;
		ctx.body = jsonRpcResult(requestId, {
			protocolVersion: PROTOCOL_VERSION,
			capabilities: { tools: { listChanged: false } },
			serverInfo: SERVER_INFO,
		});
		return;
	}

	if (method === "notifications/initialized" || method === "ping") {
		ctx.status = requestId === undefined ? 202 : 200;
		ctx.body = requestId === undefined ? undefined : jsonRpcResult(requestId, {});
		return;
	}

	if (method === "tools/list") {
		ctx.status = 200;
		ctx.body = jsonRpcResult(requestId, {
			tools: Array.from(CACHED_TOOL_REGISTRY.values()).map(({ name, description, inputSchema }) => ({
				name,
				description,
				inputSchema,
			})),
		});
		return;
	}

	if (method === "tools/call") {
		const parsedParams = parseInput(mcpToolCallParamsSchema, params || {});
		if (!parsedParams.ok) {
			ctx.status = 200;
			ctx.body = jsonRpcError(requestId, -32602, "Invalid params");
			return;
		}
		await handleToolCall({
			ctx,
			requestId,
			params: parsedParams.data,
			registry: CACHED_TOOL_REGISTRY,
			httpClient: options.httpClient,
		});
		return;
	}

	ctx.status = 200;
	ctx.body = jsonRpcError(requestId, -32601, `Method not found: ${method}`);
};

module.exports = {
	PROTOCOL_VERSION,
	SERVER_INFO,
	buildToolRegistry,
	resolvePathAndPayload,
	getMcpInfo,
	handleMcpRequest,
};
