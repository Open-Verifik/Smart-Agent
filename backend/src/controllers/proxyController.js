const querystring = require("node:querystring");
const axios = require("axios");
const { findListedTool } = require("../utils/manifest-routes");
const { canonicalizePath } = require("../utils/canonical-path");
const config = require("../config");
const { getClientIp } = require("../utils/client-ip.util");

const MAX_PROXY_BYTES = 20 * 1024 * 1024;
const {
	isSmartLinkPublicStatusPoll,
	isSmartLinkSessionCreate,
	isSmartLinkSessionManagement,
	scopeCreatedSessionBody,
} = require("../config/smart-link-x402-policy");
const {
	isSmartReportProtectedPath,
	validateProxyTargetSafety,
} = require("../config/smart-report-auth-policy");

const { isSmartReportsCatalogPath } = require("../config/public-passthrough-paths");

/** Signature the SMART Reports app puts on each guest catalog request. */
const CATALOG_SIGNATURE_HEADERS = ["x-app-time", "x-app-nonce", "x-app-signature"];

const BINARY_CONTENT = /^(application\/(pdf|zip|octet-stream)|image\/)/i;

/** Files stay as bytes: read as text, a PDF arrives broken. The rest is parsed as axios does by default. */
const decodeBody = (data, contentType) => {
	if (!Buffer.isBuffer(data)) return data;
	if (BINARY_CONTENT.test(String(contentType || ""))) return data;
	const text = data.toString("utf8").replace(/^\uFEFF/, "");
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
};

const VERIFIK_BASE_URL = (config.verifik.apiUrl || "https://api.verifik.co").replace(/\/$/, "");

let _manifest = null;
const getManifest = () => {
	if (!_manifest) {
		_manifest = require("../config/tools-manifest.json");
	}
	return _manifest;
};

const resolveVerifikPath = (ctxPath) => {
	const manifest = getManifest();
	for (const manifestTool of manifest.endpoints || []) {
		try {
			if (new URL(manifestTool.url).pathname === ctxPath) {
				return manifestTool.verifikPath || null;
			}
		} catch {
			// Skip malformed manifest entries.
		}
	}
	return null;
};

const resolveUpstreamTarget = (ctx) => {
	const targetUrlHeader = ctx.get("x-target-url");
	const safety = validateProxyTargetSafety(ctx.path, targetUrlHeader, VERIFIK_BASE_URL);
	if (!safety.valid) {
		return { ok: false, status: 400, message: safety.reason };
	}

	if (safety.resolvedUrl) {
		return { ok: true, targetUrl: safety.resolvedUrl, upstreamPath: safety.resolvedPath };
	}

	const canonical = canonicalizePath(ctx.path, { lowercase: false });
	if (!canonical.ok) {
		return { ok: false, status: 400, message: canonical.reason };
	}
	const cleanPath = canonical.path;

	if (cleanPath.startsWith("/api/")) {
		const mappedPath = resolveVerifikPath(cleanPath);
		const fallbackUpstreamPath =
			cleanPath.startsWith("/api/v2/") || cleanPath.startsWith("/api/v3/")
				? cleanPath.replace(/^\/api/, "")
				: `/v2/${cleanPath.replace(/^\/api\//, "")}`;
		const upstreamPath = mappedPath || fallbackUpstreamPath;
		return { ok: true, targetUrl: `${VERIFIK_BASE_URL}${upstreamPath}`, upstreamPath };
	}

	const upstreamPath = cleanPath.startsWith("/") ? cleanPath : `/${cleanPath}`;
	return { ok: true, targetUrl: `${VERIFIK_BASE_URL}${upstreamPath}`, upstreamPath };
};

const canAttachSharedServiceToken = (ctx, upstreamPath) => {
	if (!config.verifik?.serviceToken) return false;
	if (!ctx.get("x-payment-tx")) return false;
	// Defense in depth: the shared account only ever runs manifest tools.
	if (!findListedTool(upstreamPath, ctx.method)) return false;
	if (isSmartLinkPublicStatusPoll(ctx.method, upstreamPath)) return false;
	if (isSmartLinkSessionManagement(ctx.method, upstreamPath)) return false;
	if (isSmartReportProtectedPath(upstreamPath)) return false;
	return true;
};

const buildUpstreamHeaders = (ctx, upstreamPath) => {
	let authHeader = ctx.header.authorization;
	if (!authHeader && canAttachSharedServiceToken(ctx, upstreamPath)) {
		authHeader = `Bearer ${config.verifik.serviceToken}`;
	}

	const headers = {
		"Content-Type": "application/json",
		Accept: "application/json",
	};
	if (authHeader) headers.Authorization = authHeader;
	const edgeSecret = process.env.TRUSTED_EDGE_PROXY_SECRET;
	if (typeof edgeSecret === "string" && edgeSecret.length > 0 && edgeSecret.length <= 4096 && !/[\u0000-\u001F\u007F]/.test(edgeSecret)) {
		headers["x-verifik-edge-secret"] = edgeSecret;
	}
	if (ctx.get("x-smartlink-status-token")) {
		headers["x-smartlink-status-token"] = ctx.get("x-smartlink-status-token");
	}
	if (ctx.get("x-payment-tx")) headers["x-payment-tx"] = ctx.get("x-payment-tx");
	if (ctx.get("x-wallet-address")) headers["x-wallet-address"] = ctx.get("x-wallet-address");
	if (ctx.get("x-payment-amount")) headers["x-payment-amount"] = ctx.get("x-payment-amount");
	if (isSmartReportsCatalogPath(upstreamPath, ctx.method)) {
		for (const name of CATALOG_SIGNATURE_HEADERS) if (ctx.get(name)) headers[name] = ctx.get(name);
	}
	// Never forward raw visitor forwarding headers; use the verified platform client IP.
	const clientIp = getClientIp(ctx);
	if (clientIp && clientIp !== "unknown") {
		headers["x-verifik-client-ip"] = clientIp;
		headers["x-forwarded-for"] = clientIp;
	}
	if (ctx.get("user-agent")) headers["user-agent"] = ctx.get("user-agent");
	return headers;
};

const maybeRecordPaymentProof = async (ctx, targetUrl, responseBody, responseStatus) => {
	if (!ctx.state.payment || responseStatus >= 400 || !config.erc8004.validationRegistry) return;

	try {
		const { recordValidationProof } = require("../modules/agent.module");
		const toolName = targetUrl.split("/").pop() || "unknown-api";
		const requestArguments = { ...ctx.query, ...ctx.request.body };
		const proofHash = await recordValidationProof(
			toolName,
			requestArguments,
			responseBody,
			ctx.state.payment.txHash
		);

		if (proofHash) {
			ctx.set("x-validation-proof", proofHash);
			if (typeof ctx.body === "object" && ctx.body !== null) {
				ctx.body._proof = proofHash;
			}
		}
	} catch (proofError) {
		console.error("[Proxy] Proof recording failed:", proofError.message);
	}
};

/**
 * Proxies requests to the Verifik API after x402 / tenant auth guards complete.
 */
const handleRequest = async (ctx) => {
	const resolved = resolveUpstreamTarget(ctx);
	if (!resolved.ok) {
		ctx.status = resolved.status;
		ctx.body = { code: "BadRequest", message: resolved.message };
		return;
	}

	const { targetUrl, upstreamPath } = resolved;
	const headers = buildUpstreamHeaders(ctx, upstreamPath);

	try {
		const response = await axios({
			method: ctx.method,
			url: targetUrl,
			params: ctx.query,
			// Left to itself, axios renames a repeated key to `key[]`, which the API reads as another field.
			paramsSerializer: { serialize: (query) => querystring.stringify(query) },
			data: ctx.request.body,
			headers,
			timeout: 60000,
			responseType: "arraybuffer",
			maxRedirects: 0,
			maxContentLength: MAX_PROXY_BYTES,
			maxBodyLength: MAX_PROXY_BYTES,
			validateStatus: () => true,
		});

		let responseBody = decodeBody(response.data, response.headers["content-type"]);
		if (response.status < 400 && isSmartLinkSessionCreate(ctx.method, upstreamPath)) {
			const scoped = scopeCreatedSessionBody(responseBody, ctx.request.body);
			if (!scoped.ok) {
				console.error("[Proxy] SmartLink create response was not a single session; dropping upstream body");
				ctx.status = 502;
				ctx.body = {
					code: "BadGateway",
					message: "The session create response could not be limited to the new session.",
				};
				return;
			}
			responseBody = scoped.body;
		}

		ctx.status = response.status;
		if (response.headers["content-type"]) {
			ctx.set("Content-Type", response.headers["content-type"]);
		}
		ctx.body = responseBody;

		await maybeRecordPaymentProof(ctx, targetUrl, responseBody, response.status);
		console.log(`[Proxy] Upstream responded with ${response.status}`);
	} catch (proxyError) {
		console.error("[Proxy] Forwarding Failed:", proxyError.message);
		if (proxyError.code === "ECONNREFUSED" || proxyError.code === "ENOTFOUND") {
			ctx.status = 502;
			ctx.body = { error: "Upstream Service Unavailable" };
		} else {
			ctx.status = 500;
			ctx.body = { error: "Internal Proxy Error" };
		}
	}
};

module.exports = {
	decodeBody,
	handleRequest,
	buildUpstreamHeaders,
};
