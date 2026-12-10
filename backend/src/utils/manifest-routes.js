const defaultManifest = require("../config/tools-manifest.json");
const { canonicalizePath } = require("./canonical-path");

/**
 * The tools manifest is the allowlist for what the x402 gateway sells and what
 * may be called with the shared Verifik service token. A request path is
 * "listed" only when it exactly equals one of a tool's routes:
 *   - the public URL pathname            e.g. /api/co/cedula, /api/v3/...
 *   - the upstream verifikPath           e.g. /v2/co/cedula, /v3/...
 *   - the /api alias of the verifikPath  e.g. /api/v2/co/cedula
 * No suffix or prefix matching, so a shorter or dotted path cannot borrow a
 * listed tool's price.
 */

const normalizePath = (value) => {
	const result = canonicalizePath(value, { lowercase: false });
	return result.ok ? result.path : "";
};

const routesForTool = (tool) => {
	const routes = new Set();
	try {
		const publicRoute = normalizePath(new URL(tool.url).pathname);
		if (publicRoute) routes.add(publicRoute);
	} catch {
		// Skip malformed manifest urls.
	}
	if (typeof tool.verifikPath === "string" && tool.verifikPath.startsWith("/")) {
		const verifikPath = normalizePath(tool.verifikPath);
		if (verifikPath) {
			routes.add(verifikPath);
			routes.add(`/api${verifikPath}`);
		}
	}
	return routes;
};

const buildIndex = (endpoints) => {
	const index = new Map();
	for (const tool of endpoints || []) {
		for (const route of routesForTool(tool)) {
			if (!index.has(route)) index.set(route, []);
			index.get(route).push(tool);
		}
	}
	return index;
};

let defaultIndex = null;
const getIndex = (manifest) => {
	if (manifest && manifest !== defaultManifest) return buildIndex(manifest.endpoints);
	if (!defaultIndex) defaultIndex = buildIndex(defaultManifest.endpoints);
	return defaultIndex;
};

/**
 * @param {string} pathname Request path or upstream path (no query string needed)
 * @param {string} [method] HTTP method; when given, the tool's method must match
 * @param {{ endpoints: object[] }} [manifest]
 * @returns {object | null} the listed tool, or null when not on the allowlist
 */
const findListedTool = (pathname, method, manifest = defaultManifest) => {
	const normalized = normalizePath(pathname);
	if (!normalized) return null;
	const candidates = getIndex(manifest).get(normalized);
	if (!candidates || candidates.length === 0) return null;
	if (!method) return candidates[0];
	const wanted = String(method).toUpperCase();
	// HEAD is served like GET.
	const effective = wanted === "HEAD" ? "GET" : wanted;
	return candidates.find((tool) => String(tool.method || "GET").toUpperCase() === effective) || null;
};

module.exports = { findListedTool, normalizePath, routesForTool };
