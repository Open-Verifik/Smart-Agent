const path = require("path");

/**
 * Shared path canonicalizer for proxy guards, excluded-path checks, and
 * manifest allowlist matching.
 *
 * - Strips query (`?`) and fragment (`#`)
 * - Rejects null bytes, backslashes in raw input (or normalizes after rejection),
 *   and malformed or double percent-encoding (`%25`, invalid `%XX`, `%00`)
 * - Collapses consecutive slashes (`//` -> `/`)
 * - Resolves `.` and `..` dot-segments via `path.posix.normalize`
 * - Trims trailing slashes (preserving root `/`)
 * - Lowercases by default (`lowercase: true`)
 */

const hasMalformedOrDoubleEncoding = (rawPath) => {
	if (!rawPath || typeof rawPath !== "string") return false;
	if (/[\0\r\n]/.test(rawPath)) return true;
	if (/%25/i.test(rawPath) || /%00/i.test(rawPath)) return true;
	try {
		const decoded = decodeURIComponent(rawPath);
		if (/[\0\r\n]/.test(decoded)) return true;
		// Detect double-encoding where decoding once leaves another valid percent-escape
		if (/%[0-9a-f]{2}/i.test(decoded)) {
			try {
				if (decodeURIComponent(decoded) !== decoded) return true;
			} catch {
				return true;
			}
		}
		return false;
	} catch {
		return true;
	}
};

/**
 * Canonicalize a request or target URL pathname.
 *
 * @param {string} rawPath
 * @param {{ lowercase?: boolean }} [options]
 * @returns {{ ok: true, path: string } | { ok: false, reason: string }}
 */
const canonicalizePath = (rawPath, options = {}) => {
	const { lowercase = true } = options;
	if (typeof rawPath !== "string" || !rawPath.trim()) {
		return { ok: false, reason: "Empty or invalid path." };
	}

	const withoutQuery = rawPath.split("?")[0].split("#")[0];
	if (hasMalformedOrDoubleEncoding(withoutQuery)) {
		return { ok: false, reason: "Malformed URL encoding in request path." };
	}

	let decoded;
	try {
		decoded = decodeURIComponent(withoutQuery);
	} catch {
		return { ok: false, reason: "Malformed URL encoding in request path." };
	}

	let normalized = decoded.replace(/\\/g, "/").replace(/\/+/g, "/");
	normalized = path.posix.normalize(normalized.startsWith("/") ? normalized : `/${normalized}`);
	if (normalized.length > 1 && normalized.endsWith("/")) {
		normalized = normalized.replace(/\/+$/, "") || "/";
	}
	if (lowercase) {
		normalized = normalized.toLowerCase();
	}

	return { ok: true, path: normalized };
};

module.exports = {
	hasMalformedOrDoubleEncoding,
	canonicalizePath,
};
