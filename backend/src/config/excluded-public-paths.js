const { canonicalizePath } = require("../utils/canonical-path");

/**
 * Public URL pathnames (`https://ai.verifik.co` + path) omitted from the agent
 * manifest, discovery (OpenAPI / x402), and blocked at the proxy layer.
 */
const EXCLUDED_PUBLIC_PATHS = new Set([
	"/api/credit-intents/kyc-passwordless",
	"/api/face-recognition/search-active-user",
	"/api/face-recognition/search-live-face",
	"/api/face-recognition/search/crops",
	"/api/face-recognition/verify",
	"/api/ocr/scan-pro",
	"/api/appointments",
	"/api/autodata/selection",
	"/api/co/cedula/premium",
	"/api/co/sisben",
]);

/**
 * Upstream Verifik `/v2/*` paths mapped 1:1 from ALL excluded public paths
 * so callers cannot bypass exclusions via `/v2/*` or `/api/v2/*`.
 */
const EXCLUDED_VERIFIK_PATHS = new Set(
	Array.from(EXCLUDED_PUBLIC_PATHS).map((publicPath) =>
		publicPath.startsWith("/api/") ? `/v2/${publicPath.slice("/api/".length)}` : publicPath
	)
);

const canonicalLowerPath = (pathname) => {
	const result = canonicalizePath(pathname, { lowercase: true });
	return result.ok ? result.path : null;
};

/**
 * @param {string} pathname
 * @returns {boolean}
 */
const isExcludedPublicPath = (pathname) => {
	const clean = canonicalLowerPath(pathname);
	if (!clean) return false;
	return EXCLUDED_PUBLIC_PATHS.has(clean);
};

/**
 * @param {string} pathname
 * @returns {boolean}
 */
const isExcludedVerifikPath = (pathname) => {
	const clean = canonicalLowerPath(pathname);
	if (!clean) return false;
	if (EXCLUDED_VERIFIK_PATHS.has(clean)) return true;
	if (clean.startsWith("/api/v2/")) {
		return EXCLUDED_VERIFIK_PATHS.has(clean.slice("/api".length));
	}
	return false;
};

/**
 * @param {{ url?: string } | null | undefined} tool
 * @returns {boolean}
 */
const isExcludedTool = (tool) => {
	if (!tool || !tool.url) return false;
	try {
		const pathname = new URL(tool.url).pathname;
		return isExcludedPublicPath(pathname);
	} catch {
		return false;
	}
};

/**
 * Resolve whether a request path (public `/api/*`, `/api/v2/*`, or upstream `/v2/*`) is disabled.
 * @param {string} pathname
 * @returns {boolean}
 */
const isDisabledPath = (pathname) => isExcludedPublicPath(pathname) || isExcludedVerifikPath(pathname);

module.exports = {
	EXCLUDED_PUBLIC_PATHS,
	EXCLUDED_VERIFIK_PATHS,
	isExcludedPublicPath,
	isExcludedVerifikPath,
	isExcludedTool,
	isDisabledPath,
};
