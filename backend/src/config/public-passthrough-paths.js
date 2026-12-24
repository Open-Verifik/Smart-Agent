/**
 * Unauthenticated SPA / login routes that must keep working after `/v2`, `/v3`,
 * and `/api` traffic is forced through the Smart-Agent gateway.
 *
 * Paid identity lookups stay on the tools manifest and x402. These paths are
 * bootstrap, session, catalog, and enrollment endpoints only.
 */

const { canonicalizePath } = require("../utils/canonical-path");
const { toVerifikPath } = require("./smart-link-x402-policy");

const PUBLIC_PREFIXES = [
	"/v2/auth/",
	"/v2/email-validations",
	"/v2/phone-validations",
	"/v2/app-registrations",
	"/v2/projects/email-login",
	"/v2/projects/kyc",
	"/v2/app-features",
	"/v2/pricing-tables",
	"/api/auth/",
];

const PUBLIC_EXACT = new Set([
	"/v2/auth",
	"/v2/projects/kyc",
	"/v2/app-features",
	"/v2/pricing-tables/display",
	"/v2/onboarding",
]);

const PUBLIC_GET_EXACT = new Set([
	"/v2/public/api-status-records",
	"/v2/public/app-features",
	"/v2/public/pricing-tables/display",
]);

const normalizePublicPath = (pathname) => {
	const canonical = canonicalizePath(pathname, { lowercase: true });
	if (!canonical.ok) return "";
	let path = canonical.path;
	if (path.startsWith("/api/v2/")) path = `/v2/${path.slice("/api/v2/".length)}`;
	else if (path.startsWith("/api/v3/")) path = `/v3/${path.slice("/api/v3/".length)}`;
	else if (
		path.startsWith("/api/") &&
		!path.startsWith("/api/auth/") &&
		!path.startsWith("/api/agent/") &&
		path !== "/api/mcp" &&
		path !== "/api/proxy" &&
		!path.startsWith("/api/uploads/")
	) {
		path = `/v2/${path.slice("/api/".length)}`;
	}
	path = toVerifikPath(path) || path;
	return path;
};

/**
 * @param {string} pathname
 * @param {string} [method]
 * @returns {boolean}
 */
const isPublicPassthroughPath = (pathname, method) => {
	const path = normalizePublicPath(pathname);
	if (!path) return false;
	if (PUBLIC_EXACT.has(path)) return true;
	if (
		PUBLIC_GET_EXACT.has(path) &&
		typeof method === "string" &&
		method.toUpperCase() === "GET"
	) {
		return true;
	}
	return PUBLIC_PREFIXES.some((prefix) => path === prefix.replace(/\/$/, "") || path.startsWith(prefix.endsWith("/") ? prefix : `${prefix}/`) || path === prefix);
};

module.exports = {
	PUBLIC_EXACT,
	PUBLIC_GET_EXACT,
	PUBLIC_PREFIXES,
	isPublicPassthroughPath,
	normalizePublicPath,
};
