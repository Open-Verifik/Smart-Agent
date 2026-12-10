const Koa = require("koa");
const cors = require("@koa/cors");
const { koaBody } = require("koa-body");
const RouterMod = require("@koa/router");
const Router = RouterMod.Router || RouterMod.default || RouterMod;
const config = require("./config");
const { LIMITS } = require("./utils/chat-limits.util");

const app = new Koa();

// Logger first
app.use(async (ctx, next) => {
	console.log(`[${new Date().toISOString()}] Incoming: ${ctx.method} ${ctx.url}`);
	await next();
});

// Global error handler
app.use(async (ctx, next) => {
	try {
		await next();
	} catch (err) {
		console.error("Error middleware caught:", err && err.message ? err.message : "unknown");
		ctx.status = err.status || 500;
		ctx.body = { error: ctx.status === 413 ? "Request is too large." : err.message };
		ctx.app.emit("error", err, ctx);
	}
});

app.use(cors());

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

module.exports = app;
