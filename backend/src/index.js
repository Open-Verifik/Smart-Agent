const Koa = require("koa");
const cors = require("@koa/cors");
const { koaBody } = require("koa-body");
const RouterMod = require("@koa/router");
const Router = RouterMod.Router || RouterMod.default || RouterMod;
const config = require("./config");
const { LIMITS } = require("./utils/chat-limits.util");

const app = new Koa();
app.proxy = true;

const PUBLIC_DISCOVERY_PATHS = new Set(["/openapi.json", "/.well-known/x402", "/public"]);

const parseAllowedOriginsEnv = () => {
	const raw = process.env.ALLOWED_ORIGINS || "";
	return new Set(
		raw
			.split(",")
			.map((item) => item.trim().replace(/\/$/, ""))
			.filter(Boolean)
	);
};

/**
 * verifik.app, *.verifik.app, and access.app are unregistered local-dev hosts.
 * Trust them only when NODE_ENV is explicitly "development" — never by default,
 * and never in production or staging.
 */
const isLocalDevAppHost = (host) => {
	if (process.env.NODE_ENV !== "development") return false;
	return host === "verifik.app" || host.endsWith(".verifik.app") || host === "access.app";
};

const isAllowedCorsOrigin = (origin) => {
	if (!origin || typeof origin !== "string") return false;
	const normalized = origin.trim().replace(/\/$/, "");
	const explicitAllowlist = parseAllowedOriginsEnv();
	if (explicitAllowlist.has(normalized)) return true;

	let parsed;
	try {
		parsed = new URL(normalized);
	} catch {
		return false;
	}
	if (parsed.username || parsed.password) return false;

	const host = parsed.hostname.toLowerCase();
	const isVerifikHost = host === "verifik.co" || host.endsWith(".verifik.co") || isLocalDevAppHost(host);
	if (parsed.protocol === "https:" && isVerifikHost) {
		return true;
	}

	const isProd = process.env.NODE_ENV === "production";
	if (!isProd && (parsed.protocol === "http:" || parsed.protocol === "https:")) {
		if (host === "localhost" || host === "127.0.0.1") {
			return true;
		}
	}

	return false;
};

// Logger first — log path only (never raw query string containing PII or signed tokens)
app.use(async (ctx, next) => {
	console.log(`[${new Date().toISOString()}] Incoming: ${ctx.method} ${ctx.path}`);
	await next();
});

// Global security headers
app.use(async (ctx, next) => {
	ctx.set("X-Content-Type-Options", "nosniff");
	ctx.set("X-Frame-Options", "DENY");
	ctx.set("Referrer-Policy", "no-referrer");
	if (
		ctx.path.startsWith("/api/") ||
		ctx.path.startsWith("/v2/") ||
		ctx.path.startsWith("/v3/") ||
		ctx.path === "/mcp"
	) {
		ctx.set("Cache-Control", "no-store");
	}
	await next();
});

// Global error handler — mask raw 500 error messages
app.use(async (ctx, next) => {
	try {
		await next();
	} catch (err) {
		console.error("Error middleware caught:", err && err.message ? err.message : "unknown");
		const status = err && Number.isInteger(err.status) ? err.status : 500;
		ctx.status = status;
		if (status === 413) {
			ctx.body = { error: "Request is too large." };
		} else if (status >= 500) {
			ctx.body = { error: "Internal Server Error" };
		} else {
			ctx.body = { error: err && err.expose ? err.message : "Bad Request" };
		}
		ctx.app.emit("error", err, ctx);
	}
});

// Strict origin allowlist CORS (wildcard only for public discovery routes)
app.use(
	cors({
		origin: (ctx) => {
			if (PUBLIC_DISCOVERY_PATHS.has(ctx.path)) {
				return "*";
			}
			const requestOrigin = ctx.get("origin");
			if (!requestOrigin) return "";
			return isAllowedCorsOrigin(requestOrigin) ? requestOrigin : "";
		},
		allowMethods: ["GET", "HEAD", "PUT", "POST", "DELETE", "PATCH", "OPTIONS"],
		allowHeaders: [
			"Content-Type",
			"Authorization",
			"x-payment-tx",
			"x-payment-chain-id",
			"x-wallet-address",
			"x-payment-amount",
			"x-target-url",
			"x-cost-center",
			"x-smartlink-status-token",
		],
	})
);

// The chat route calls a paid model, so it gets a smaller body limit than the rest.
const defaultBody = koaBody({ jsonLimit: "2mb", formLimit: "2mb" });
const chatBody = koaBody({ jsonLimit: LIMITS.jsonBodyLimit, formLimit: "100kb" });
app.use((ctx, next) => (ctx.path === "/api/agent/chat" ? chatBody(ctx, next) : defaultBody(ctx, next)));

// Import & register routes using local Router instances (preserves prototype across CJS bundles)
const { registerUnprotectedRoutes } = require("./routes/unprotected");
const { registerProxyRoutes } = require("./routes/proxy");

const unprotectedRoutes = registerUnprotectedRoutes(new Router());
const proxyRoutes = registerProxyRoutes(new Router());

// Register Routes
app.use(unprotectedRoutes.routes());
app.use(unprotectedRoutes.allowedMethods());

app.use(proxyRoutes.routes());
app.use(proxyRoutes.allowedMethods());

const port = config.port;

/**
 * Local `node src/index.js` listens. Vercel imports the app and serves it.
 */
if (require.main === module) {
	app.listen(port, () => {
		console.log(`Smart Agent Backend running on port ${port}`);
		console.log(`Environment: ${config.env}`);
		console.log(
			"Registered Routes:",
			unprotectedRoutes.stack.map((i) => i.path)
		);
		console.log(
			"Proxy Routes:",
			proxyRoutes.stack.map((i) => i.path)
		);

		const ConversationRepository = require("./repositories/conversation.repository");
		ConversationRepository.cleanup(30);
	});
}

app.isAllowedCorsOrigin = isAllowedCorsOrigin;
module.exports = app;
