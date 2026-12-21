/**
 * Shared Zod parse helper. Controllers map failures to HTTP 400 with a
 * generic message so validation details never leak internals.
 */

const firstIssueMessage = (error, fallback = "Invalid request.") => {
	const issue = error && Array.isArray(error.issues) ? error.issues[0] : null;
	if (!issue) return fallback;
	const path = Array.isArray(issue.path) && issue.path.length > 0 ? issue.path.join(".") : "";
	if (!path) return fallback;
	return `Invalid ${path}.`;
};

/**
 * @param {import("zod").ZodType} schema
 * @param {unknown} value
 * @param {string} [fallback]
 * @returns {{ ok: true, data: unknown } | { ok: false, status: 400, error: string }}
 */
const parseInput = (schema, value, fallback = "Invalid request.") => {
	const result = schema.safeParse(value);
	if (result.success) {
		return { ok: true, data: result.data };
	}
	return { ok: false, status: 400, error: firstIssueMessage(result.error, fallback) };
};

module.exports = {
	parseInput,
	firstIssueMessage,
};
