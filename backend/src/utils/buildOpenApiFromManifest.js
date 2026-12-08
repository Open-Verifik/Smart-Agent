/**
 * Build OpenAPI 3.0 discovery from tools-manifest.json (same source as x402 pricing).
 *
 * Env for servers URL: {@link ../config/index.js} sets `config.publicOrigin` from
 * `PUBLIC_ORIGIN` or `AGENT_BASE_URL` (origin only), else `http://127.0.0.1:<PORT>`.
 */

let packageJson = { version: "1.0.0" };
try {
	packageJson = require("../../package.json");
} catch {
	// fallback when bundled without package.json
}

const BASE_DISCOVERY_TAGS = ["KYC", "KYB", "Data"];

const DISCOVERY_ROOT_TAGS = ["KYC", "KYB", "Data", "LATAM", "Global", "USA"];

const DISCOVERY_TAG_DEFINITIONS = [
	{ name: "KYC", description: "Identity verification, sanctions, and watchlists" },
	{ name: "KYB", description: "Business, registry, and company lookups" },
	{ name: "Data", description: "Government and proprietary datasets via API" },
	{ name: "LATAM", description: "Strong coverage in Latin America and regional registries" },
	{ name: "Global", description: "International sanctions, watchlists, and cross-border checks" },
	{ name: "USA", description: "United States identity, company, and vehicle lookups" },
];

const GLOBAL_PATH_SEGMENTS = new Set(["dea", "fbi", "onu", "ofac", "europol", "interpol", "ip-lookup"]);

const USA_PATH_PREFIXES = ["usa", "passport/us"];

/** Country codes outside LATAM/USA that map to Global for pay-skills discovery. */
const GLOBAL_REGION_CODES = new Set(["es", "ca"]);

/** Cross-region utilities (OCR, comms, scheduling) — not tied to a single country code. */
const GLOBAL_UTILITY_SEGMENTS = new Set(["ocr", "communication", "appointments", "credit-intents", "autodata"]);

const LATAM_COUNTRY_CODES = new Set([
	"ar",
	"bo",
	"br",
	"cl",
	"co",
	"cr",
	"do",
	"ec",
	"gt",
	"hn",
	"mx",
	"pa",
	"pe",
	"py",
	"sv",
	"ve",
]);

/**
 * @param {string[]} segments
 * @returns {string|undefined}
 */
const resolveRegionSegment = (segments) => {
	if (!segments.length) return undefined;
	if (segments[0] === "v2" || segments[0] === "v3") return segments[1];
	if (segments[0] === "api") {
		if (segments[1] === "v3") return segments[2];
		return segments[1];
	}
	return segments[0];
};

/**
 * Region-aware OpenAPI tags for discovery (pay.skills, x402scan, AgentCash).
 *
 * @param {string} pathname
 * @param {string} [summary]
 * @returns {string[]}
 */
const deriveOperationTags = (pathname, summary = "") => {
	const normalized = String(pathname || "").replace(/\/$/, "");
	const segments = normalized.split("/").filter(Boolean);
	const summaryText = String(summary || "").trim();
	const regionSegment = resolveRegionSegment(segments);

	if (/^global\s*-/i.test(summaryText)) {
		return [...BASE_DISCOVERY_TAGS, "Global"];
	}

	if (/^(usa|united states)\s*-/i.test(summaryText)) {
		return [...BASE_DISCOVERY_TAGS, "USA"];
	}

	if (regionSegment && GLOBAL_PATH_SEGMENTS.has(regionSegment)) {
		return [...BASE_DISCOVERY_TAGS, "Global"];
	}

	if (
		regionSegment &&
		USA_PATH_PREFIXES.some(
			(prefix) =>
				regionSegment === prefix ||
				normalized.includes(`/v2/${prefix}`) ||
				normalized.includes(`/v3/${prefix}`) ||
				normalized.includes(`/api/${prefix}`) ||
				normalized.includes(`/api/v3/${prefix}`)
		)
	) {
		return [...BASE_DISCOVERY_TAGS, "USA"];
	}

	if (regionSegment && GLOBAL_REGION_CODES.has(regionSegment)) {
		return [...BASE_DISCOVERY_TAGS, "Global"];
	}

	if (regionSegment && GLOBAL_UTILITY_SEGMENTS.has(regionSegment)) {
		return [...BASE_DISCOVERY_TAGS, "Global"];
	}

	if (regionSegment && LATAM_COUNTRY_CODES.has(regionSegment)) {
		return [...BASE_DISCOVERY_TAGS, "LATAM"];
	}

	return [...BASE_DISCOVERY_TAGS, "Global"];
};

/**
 * USD amount string aligned with runtime `priceUsd` (up to 6 decimals, no float noise).
 *
 * @param {number} priceUsd
 * @returns {string}
 */
const formatUsdAmount = (priceUsd) => {
	const n = Number(priceUsd);
	if (!Number.isFinite(n)) return "0";
	return (Math.round(n * 1_000_000) / 1_000_000).toString();
};

/**
 * @param {Record<string, unknown>} obj
 * @returns {Record<string, unknown>}
 */
const deepClone = (obj) => JSON.parse(JSON.stringify(obj));

/**
 * @param {string} publicOrigin
 * @returns {string}
 */
const buildXGuidance = (publicOrigin) =>
	[
		`Verifik Smart Agent proxy API — base URL: ${publicOrigin}`,
		"",
		"PAYMENT (x402): Most clients call concrete paths under /v2 or /v3. Without a valid Verifik **user** Bearer JWT, the API responds **402 Payment Required** until you pay.",
		"- Submit on-chain payment, then retry with header **x-payment-tx** set to the transaction hash (or **Authorization: L402 <txHash>**).",
		"- Optional **x-payment-chain-id** (decimal or 0x hex) selects the settlement chain; default is Avalanche C-Chain. Assets: native gas token, USDC, or VKA where configured — see runtime 402 JSON for chain-specific fields.",
		"",
		"CREDITS BYPASS: **Authorization: Bearer <user JWT>** (a normal Verifik client token, not the server service token) skips on-chain payment for the same routes.",
		"",
		"ALTERNATE ENTRY: **GET/POST /api/proxy** with required header **x-target-url** pointing at the same /v2 or /v3 path (absolute or relative). Price is resolved from that target path. Prefer documented /v2 and /v3 operations when possible.",
		"",
		"OpenAPI is canonical for listing; **/.well-known/x402** lists payable resource strings (METHOD + path).",
	].join("\n");

/**
 * Build `/.well-known/x402` v1 document.
 *
 * @param {{ endpoints: object[] }} manifest
 * @returns {{ version: number, resources: string[] }}
 */
const buildWellKnownX402 = (manifest) => {
	const resources = [];
	for (const tool of manifest.endpoints || []) {
		let pathname;
		try {
			pathname = new URL(tool.url).pathname;
		} catch {
			continue;
		}
		const method = String(tool.method || "GET").toUpperCase();
		resources.push(`${method} ${pathname}`);
	}
	resources.push("GET /api/proxy");
	resources.push("POST /api/proxy");
	return { version: 1, resources };
};

/**
 * Map manifest `parameters` to OpenAPI query `parameters` for GET/DELETE.
 *
 * @param {object} paramSchema
 * @returns {object[]}
 */
const manifestParamsToQueryOpenApi = (paramSchema) => {
	if (!paramSchema || paramSchema.type !== "object" || !paramSchema.properties) return [];
	const required = Array.isArray(paramSchema.required) ? paramSchema.required : [];
	/** @type {object[]} */
	const out = [];
	for (const [name, prop] of Object.entries(paramSchema.properties)) {
		if (!prop || typeof prop !== "object") continue;
		const { description, ...rest } = prop;
		const schema = { ...rest };
		/** @type {object} */
		const entry = {
			name,
			in: "query",
			required: required.includes(name),
			schema,
		};
		if (description) entry.description = description;
		out.push(entry);
	}
	return out;
};

/** Discovery `@agentcash/discovery` expects `price` as a fixed/dynamic object (not nested under `fixed`/`dynamic`). MPP entries must use non-empty method/intent/currency strings. */
const PAYMENT_PROTOCOLS = [
	{ x402: {} },
	{ mpp: { method: "POST", intent: "charge", currency: "USD" } },
];

/**
 * @param {object} tool
 * @returns {object}
 */
const xPaymentInfoForTool = (tool) => ({
	price: {
		mode: "fixed",
		currency: "USD",
		amount: formatUsdAmount(tool.priceUsd),
	},
	protocols: PAYMENT_PROTOCOLS,
});

const xPaymentInfoForProxy = (manifest) => {
	const nums = (manifest.endpoints || []).map((t) => Number(t.priceUsd)).filter(Number.isFinite);
	const maxUsd = nums.length ? Math.max(...nums) : 1;
	const minUsd = nums.length ? Math.min(...nums) : 0.01;
	return {
		price: {
			mode: "dynamic",
			currency: "USD",
			min: formatUsdAmount(minUsd),
			max: formatUsdAmount(maxUsd),
		},
		protocols: PAYMENT_PROTOCOLS,
	};
};

/**
 * @param {object} tool
 * @param {string} pathname
 * @returns {object}
 */
const buildOperationFromTool = (tool, pathname) => {
	const method = String(tool.method || "GET").toUpperCase();
	const paramSchema = tool.parameters && typeof tool.parameters === "object" ? tool.parameters : { type: "object", properties: {} };
	const summary = tool.name || tool.id;

	/** @type {object} */
	const op = {
		tags: deriveOperationTags(pathname, summary),
		operationId: String(tool.id || tool.code || "op"),
		summary,
		description: tool.description || undefined,
		"x-payment-info": xPaymentInfoForTool(tool),
		responses: {
			200: { description: "Success — proxied Verifik response" },
			402: { description: "Payment Required" },
		},
	};

	if (tool.deprecated) {
		op.deprecated = true;
	}

	if (tool.id === "smart_link_create_session") {
		op.responses["200"] = {
			description: "Only the SmartLink session created by this call.",
			content: {
				"application/json": {
					schema: {
						type: "object",
						required: ["data"],
						properties: {
							data: {
								type: "object",
								description: "The session minted by this request. Other sessions are not included.",
								properties: {
									sessionId: { type: "string" },
									shortCode: { type: "string" },
									url: { type: "string" },
									qrDataUrl: { type: "string" },
									expiresAt: { type: "string" },
									state: { type: "string" },
									requireDocument: { type: "boolean" },
									maxUses: { type: "number" },
									useCount: { type: "number" },
									isMultiUseTemplate: { type: "boolean" },
									statusToken: { type: "string" },
									statusUrl: { type: "string" },
									requestedMode: { type: "string" },
									completionMode: { type: "string" },
									externalRefId: { type: "string" },
									prefill: {
										type: "object",
										properties: {
											email: { type: "string" },
											phone: { type: "string" },
											countryCode: { type: "string" },
											fullName: { type: "string" },
										},
									},
								},
							},
						},
					},
				},
			},
		};
	}

	if (method === "GET" || method === "DELETE") {
		let queryParams = manifestParamsToQueryOpenApi(paramSchema);
		if (!queryParams.length) {
			queryParams = [
				{
					name: "_noQueryParams",
					in: "query",
					required: false,
					description:
						"This route has no query parameters in the manifest; send requests without query keys (this entry exists for discovery tooling only).",
					schema: { type: "string" },
				},
			];
		}
		op.parameters = queryParams;
	} else {
		op.requestBody = {
			required: true,
			content: {
				"application/json": {
					schema: deepClone(paramSchema),
				},
			},
		};
	}

	return op;
};

let smartReportsTools = { tools: [] };
try {
	smartReportsTools = require("../config/smart-reports-mcp-tools.json");
} catch {
	// optional in isolated bundles
}

let teamRbacTools = { tools: [] };
try {
	teamRbacTools = require("../config/team-rbac-mcp-tools.json");
} catch {
	// optional in isolated bundles
}

let vehicleReportsTools = { tools: [] };
try {
	vehicleReportsTools = require("../config/vehicle-reports-mcp-tools.json");
} catch {
	// optional in isolated bundles
}

let smartAccessTools = { tools: [] };
try {
	smartAccessTools = require("../config/smart-access-mcp-tools.json");
} catch {
	// optional in isolated bundles
}

const BEARER_CATEGORY_TO_OPENAPI_TAG = {
	TeamRBAC: "Team & RBAC",
	VehicleReports: "VehicleReports",
	SmartAccess: "SmartAccess",
};

const extractSmartReportPathParams = (openApiPath, schema) => {
	const pathParams = [];
	const remainingProperties = { ...(schema.properties || {}) };
	const requiredSet = new Set(Array.isArray(schema.required) ? schema.required : []);

	for (const match of String(openApiPath).matchAll(/\{([^}]+)\}/g)) {
		const paramName = match[1];
		const propertySchema = remainingProperties[paramName] || { type: "string" };
		pathParams.push({
			name: paramName,
			in: "path",
			required: true,
			description: propertySchema.description || `Path parameter ${paramName}`,
			schema: { type: propertySchema.type || "string" },
		});
		delete remainingProperties[paramName];
		requiredSet.delete(paramName);
	}

	return { pathParams, remainingProperties, requiredSet };
};

const buildSmartReportOperation = (tool) => {
	const method = String(tool.method || "GET").toUpperCase();
	const schema =
		tool.inputSchema && typeof tool.inputSchema === "object"
			? deepClone(tool.inputSchema)
			: { type: "object", properties: {} };
	const openApiPath = tool.openApiPath || tool.verifikPath;
	const { pathParams, remainingProperties, requiredSet } = extractSmartReportPathParams(openApiPath, schema);

	const tag = BEARER_CATEGORY_TO_OPENAPI_TAG[tool.category] || "SmartReports";
	const operation = {
		tags: [tag, "Data"],
		operationId: tool.name,
		summary: tool.name,
		description: `${tool.description} Requires your own Verifik Bearer JWT.`,
		security: [{ bearerAuth: [] }],
		responses: {
			200: { description: "Success" },
			401: { description: "Unauthorized — Verifik Bearer JWT required" },
			403: { description: "Forbidden — per-client Bearer JWT required" },
		},
	};

	if (method === "GET" || method === "DELETE") {
		const queryParams = manifestParamsToQueryOpenApi({
			type: "object",
			properties: remainingProperties,
			required: Array.from(requiredSet),
		});
		const combinedParameters = [...pathParams, ...queryParams];
		if (combinedParameters.length) operation.parameters = combinedParameters;
		return operation;
	}

	if (pathParams.length) operation.parameters = pathParams;
	if (Object.keys(remainingProperties).length > 0) {
		operation.requestBody = {
			required: requiredSet.size > 0,
			content: {
				"application/json": {
					schema: {
						type: "object",
						properties: remainingProperties,
						...(requiredSet.size ? { required: Array.from(requiredSet) } : {}),
					},
				},
			},
		};
	}

	return operation;
};

const buildProxyOperations = (manifest) => {
	const proxyParameters = [
		{
			name: "x-target-url",
			in: "header",
			required: true,
			schema: { type: "string" },
			description:
				"Target Verifik path or full URL (e.g. https://api.verifik.co/v2/co/cedula or /v2/co/cedula). Price is derived from this path.",
		},
	];

	const proxyGetOperation = {
		tags: deriveOperationTags("/api/proxy", "Proxy to Verifik (GET)"),
		operationId: "api_proxy_get",
		summary: "Proxy to Verifik (GET)",
		description:
			"Generic proxy entry for GET; **x-target-url** must reference a manifest route. Prefer explicit /v2 or /v3 operations when possible.",
		parameters: [...proxyParameters],
		"x-payment-info": xPaymentInfoForProxy(manifest),
		responses: {
			200: { description: "Success — proxied Verifik response" },
			402: { description: "Payment Required" },
		},
	};

	const proxyPostOperation = {
		tags: deriveOperationTags("/api/proxy", "Proxy to Verifik (POST)"),
		operationId: "api_proxy_post",
		summary: "Proxy to Verifik (POST)",
		description:
			"Generic proxy entry for POST; **x-target-url** must reference a manifest route. JSON body is forwarded upstream.",
		parameters: [...proxyParameters],
		requestBody: {
			required: false,
			content: {
				"application/json": {
					schema: { type: "object", additionalProperties: true },
				},
			},
		},
		"x-payment-info": xPaymentInfoForProxy(manifest),
		responses: {
			200: { description: "Success — proxied Verifik response" },
			402: { description: "Payment Required" },
		},
	};

	return { get: proxyGetOperation, post: proxyPostOperation };
};

/**
 * @param {{ endpoints: object[] }} manifest
 * @param {{ publicOrigin?: string }} [options]
 * @returns {object}
 */
const buildOpenApiFromManifest = (manifest, options = {}) => {
	const publicOrigin = (options.publicOrigin || "http://127.0.0.1:3060").replace(/\/$/, "");
	const paths = {};

	for (const manifestEndpoint of manifest.endpoints || []) {
		let pathname;
		try {
			pathname = new URL(manifestEndpoint.url).pathname;
		} catch {
			continue;
		}
		const method = String(manifestEndpoint.method || "GET").toLowerCase();
		if (!paths[pathname]) paths[pathname] = {};
		paths[pathname][method] = buildOperationFromTool(manifestEndpoint, pathname);
	}

	for (const bearerTool of [
		...(smartReportsTools.tools || []),
		...(teamRbacTools.tools || []),
		...(vehicleReportsTools.tools || []),
		...(smartAccessTools.tools || []),
	]) {
		const bearerPath = bearerTool.openApiPath || bearerTool.verifikPath;
		if (!bearerPath) continue;
		const method = String(bearerTool.method || "GET").toLowerCase();
		if (!paths[bearerPath]) paths[bearerPath] = {};
		paths[bearerPath][method] = buildSmartReportOperation(bearerTool);
	}

	paths["/api/proxy"] = { ...(paths["/api/proxy"] || {}), ...buildProxyOperations(manifest) };

	return {
		openapi: "3.0.3",
		info: {
			title: "Verifik AI — x402 KYC & Verifik proxy",
			version: packageJson.version || "1.0.0",
			description:
				"x402-native KYC, KYB, and public-record APIs with strong Latin American coverage. Paid proxy to Verifik; pricing matches tools-manifest.json and runtime x402 middleware. SmartReports endpoints require your own Bearer JWT.",
			"x-guidance": buildXGuidance(publicOrigin),
		},
		servers: [{ url: publicOrigin }],
		components: {
			securitySchemes: {
				bearerAuth: {
					type: "http",
					scheme: "bearer",
					bearerFormat: "JWT",
					description:
						"Your Verifik client JWT (Authorization: Bearer <VERIFIK_JWT>). Required for all SmartReports endpoints.",
				},
			},
		},
		tags: [
			...DISCOVERY_TAG_DEFINITIONS,
			{
				name: "SmartReports",
				description: "Headless SmartReports, templates, batches, and PDF generation (Bearer JWT required)",
			},
			{
				name: "Team & RBAC",
				description: "Sub-teams, custom roles, staff assignments, access requests, and cost centers (Bearer JWT required)",
			},
			{
				name: "VehicleReports",
				description: "Colombian 13-source vehicle history & inspection reports with hosted CDN PDF export and Sandbox simulator (Bearer JWT required)",
			},
			{
				name: "SmartAccess",
				description: "Passwordless authentication projects, AppLogin records, AuthUsers, server sessions, signed auth.* webhooks, OIDC clients, and Step-Up challenges (Bearer JWT required)",
			},
		],
		"x-discovery": {
			tags: [...DISCOVERY_ROOT_TAGS],
		},
		paths,
	};
};

module.exports = buildOpenApiFromManifest;
module.exports.buildWellKnownX402 = buildWellKnownX402;
module.exports.formatUsdAmount = formatUsdAmount;
module.exports.deriveOperationTags = deriveOperationTags;
module.exports.DISCOVERY_ROOT_TAGS = DISCOVERY_ROOT_TAGS;
