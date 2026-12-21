/**
 * Unauthenticated SPA / login routes that must keep working after `/v2`, `/v3`,
 * and `/api` traffic is forced through the Smart-Agent gateway.
 *
 * Paid identity lookups stay on the tools manifest and x402. These paths are
 * bootstrap, session, and enrollment endpoints only.
 */

const { canonicalizePath } = require("../utils/canonical-path");
const { toVerifikPath } = require("./smart-link-x402-policy");

const PUBLIC_PREFIXES = [
	"/v2/auth/",
	"/v2/email-validations",
	"/v2/phone-validations",
	"/v2/app-registrations",
	"/v2/projects/email-login",
	"/api/auth/",
];

const PUBLIC_EXACT = new Set([
	"/v2/auth",
	"/v2/projects/kyc",
	"/v2/app-features",
	"/v2/pricing-tables/display",
]);

const normalizePublicPath = (pathname) => {
	const canonical = canonicalizePath(pathname, { lowercase: true });
	if (!canonical.ok) return "";
	let path = canonical.path;
	if (path.startsWith("/api/v2/")) path = `/v2/${path.slice("/api/v2/".length)}`;
	else if (path.startsWith("/api/v3/")) path = `/v3/${path.slice("/api/v3/".length)}`;
	else if (path.startsWith("/api/") && !path.startsWith("/api/auth/")) {
		path = toVerifikPath(path);
	}
	return path;
};

/**
 * @param {string} pathname
 * @returns {boolean}
 */
const isPublicPassthroughPath = (pathname) => {
	const path = normalizePublicPath(pathname);
	if (!path) return false;
	if (PUBLIC_EXACT.has(path)) return true;
	return PUBLIC_PREFIXES.some((prefix) => path === prefix.replace(/\/$/, "") || path.startsWith(prefix));
};

module.exports = {
	PUBLIC_EXACT,
	PUBLIC_PREFIXES,
	isPublicPassthroughPath,
	normalizePublicPath,
};
