/**
 * Resolve the real visitor IP without trusting visitor-supplied forwarding
 * headers or Koa `ctx.ip` (`app.proxy = true` makes `ctx.ip` follow
 * `X-Forwarded-For`).
 *
 * Trust order:
 * 1. When `TRUSTED_EDGE_PROXY_SECRET` matches `x-verifik-edge-secret`, use
 *    `x-verifik-client-ip` or `x-real-ip` set by the Verifik edge proxy.
 * 2. On Vercel, use platform `x-real-ip` (the edge overwrites visitor values).
 * 3. Otherwise use the socket address.
 */

const crypto = require("crypto");
const net = require("net");

const EDGE_SECRET_HEADER = "x-verifik-edge-secret";
const CLIENT_IP_HEADER = "x-verifik-client-ip";

const readHeader = (ctx, name) => {
	if (!ctx) return "";
	if (typeof ctx.get === "function") {
		const value = ctx.get(name);
		if (typeof value === "string" && value) return value;
	}
	const bag = ctx.header || ctx.headers || ctx.request?.headers || {};
	const raw = bag[name] || bag[name.toLowerCase()];
	return typeof raw === "string" ? raw : "";
};

const singleIp = (value) => {
	if (typeof value !== "string") return null;
	let ip = value.trim();
	if (!ip || ip.length > 45 || /[\s,]/.test(ip) || ip.includes("%")) return null;
	if (ip.startsWith("::ffff:")) ip = ip.slice(7);
	if (net.isIP(ip) === 0) return null;
	return ip;
};

const secretsEqual = (provided, expected) => {
	if (typeof provided !== "string" || typeof expected !== "string" || !provided || !expected) {
		return false;
	}
	const left = crypto.createHash("sha256").update(provided, "utf8").digest();
	const right = crypto.createHash("sha256").update(expected, "utf8").digest();
	return crypto.timingSafeEqual(left, right) && provided.length === expected.length;
};

const readEdgeSecret = () => {
	const raw = process.env.TRUSTED_EDGE_PROXY_SECRET;
	if (typeof raw !== "string") return "";
	const value = raw.trim();
	if (!value || value.length > 4096 || /[\u0000-\u001F\u007F]/.test(value)) return "";
	return value;
};

const socketIp = (ctx) =>
	singleIp(ctx?.req?.socket?.remoteAddress) ||
	singleIp(ctx?.request?.socket?.remoteAddress) ||
	singleIp(ctx?.socket?.remoteAddress);

/**
 * @param {object} ctx Koa context or test double
 * @returns {string}
 */
const getClientIp = (ctx) => {
	const edgeSecret = readEdgeSecret();
	if (edgeSecret && secretsEqual(readHeader(ctx, EDGE_SECRET_HEADER), edgeSecret)) {
		const fromEdge =
			singleIp(readHeader(ctx, CLIENT_IP_HEADER)) || singleIp(readHeader(ctx, "x-real-ip"));
		if (fromEdge) return fromEdge;
	}

	if (process.env.VERCEL) {
		const platformIp = singleIp(readHeader(ctx, "x-real-ip"));
		if (platformIp) return platformIp;
	}

	const fromSocket = socketIp(ctx);
	if (fromSocket) return fromSocket;

	// Unit-test doubles often set ctx.ip without a socket. Never use ctx.ip
	// when the caller also supplied forwarding headers a visitor could spoof.
	const spoofable =
		readHeader(ctx, "x-forwarded-for") ||
		readHeader(ctx, "x-vercel-forwarded-for") ||
		readHeader(ctx, "forwarded");
	if (!spoofable && ctx?.ip) {
		const mockIp = singleIp(String(ctx.ip));
		if (mockIp) return mockIp;
	}

	return "unknown";
};

module.exports = {
	getClientIp,
	singleIp,
};
