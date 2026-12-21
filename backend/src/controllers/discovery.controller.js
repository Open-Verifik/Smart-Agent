const config = require("../config");
const toolsManifest = require("../config/tools-manifest.json");
const buildOpenApiFromManifest = require("../utils/buildOpenApiFromManifest");
const { buildWellKnownX402 } = require("../utils/buildOpenApiFromManifest");

const isLocalhostHost = (hostname) => hostname === "localhost" || hostname === "127.0.0.1";

/**
 * verifik.app, *.verifik.app, and access.app are unregistered local-dev hosts.
 * Trust them only when NODE_ENV is explicitly "development".
 */
const isLocalDevAppHost = (host) => {
	if (process.env.NODE_ENV !== "development") return false;
	return host === "verifik.app" || host.endsWith(".verifik.app") || host === "access.app";
};

const getAllowedExtraHosts = () => {
	const raw = process.env.ALLOWED_ORIGINS || "";
	const hosts = new Set();
	for (const entry of raw.split(",")) {
		const trimmed = entry.trim();
		if (!trimmed) continue;
		try {
			hosts.add(new URL(trimmed).hostname.toLowerCase());
		} catch {
			// Skip invalid entries
		}
	}
	return hosts;
};

const isAllowedDiscoveryHost = (hostname) => {
	const host = String(hostname || "").toLowerCase();
	if (!host) return false;
	if (isLocalhostHost(host)) return true;
	if (host === "verifik.co" || host.endsWith(".verifik.co") || isLocalDevAppHost(host)) {
		return true;
	}
	return getAllowedExtraHosts().has(host);
};

/**
 * Derive public origin from explicit env config if provided, otherwise infer
 * from forwarded request headers ONLY when the host is allowlisted and the
 * protocol is `https` (`http` is permitted solely for localhost/127.0.0.1).
 *
 * @param {import("koa").Context} ctx
 * @returns {string}
 */
const resolveRequestOrigin = (ctx) => {
	if (process.env.PUBLIC_ORIGIN || process.env.AGENT_BASE_URL) {
		return config.publicOrigin;
	}
	const rawHost = ctx.get("x-forwarded-host") || ctx.host;
	const rawProto = ctx.get("x-forwarded-proto") || ctx.protocol || "https";
	if (rawHost) {
		const host = String(rawHost).split(",")[0].trim();
		const proto = String(rawProto).split(",")[0].trim().toLowerCase();
		if (host && !/[@\s/\\]/.test(host) && (proto === "https" || proto === "http")) {
			try {
				const parsed = new URL(`${proto}://${host}`);
				if (parsed.username || parsed.password) {
					return config.publicOrigin;
				}
				const hostname = parsed.hostname.toLowerCase();
				if (!isAllowedDiscoveryHost(hostname)) {
					return config.publicOrigin;
				}
				// Only localhost / 127.0.0.1 may use http; all other hosts must use https
				if (parsed.protocol === "http:" && !isLocalhostHost(hostname)) {
					return config.publicOrigin;
				}
				return parsed.origin;
			} catch {
				// Fall back to config origin if headers are malformed
			}
		}
	}
	return config.publicOrigin;
};

/**
 * GET /openapi.json — OpenAPI 3 discovery for x402 agents.
 */
const getOpenApi = async (ctx) => {
	ctx.type = "application/json; charset=utf-8";
	ctx.body = buildOpenApiFromManifest(toolsManifest, { publicOrigin: resolveRequestOrigin(ctx) });
};

/**
 * GET /.well-known/x402 — v1 resource list fallback.
 */
const getWellKnownX402 = async (ctx) => {
	ctx.type = "application/json; charset=utf-8";
	ctx.body = buildWellKnownX402(toolsManifest);
};

module.exports = { getOpenApi, getWellKnownX402, resolveRequestOrigin };
