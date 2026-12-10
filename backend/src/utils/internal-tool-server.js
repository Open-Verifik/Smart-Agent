const http = require("http");
const config = require("../config");
const { isServerlessRuntime } = require("./storageDir");

/**
 * Chat tool calls must pass through this process's own x402 middleware so a
 * payment is checked before anything reaches Verifik.
 *
 * Local dev: the app already listens on `config.port`, so use loopback.
 * Serverless (Vercel): nothing listens on the loopback port, and the public
 * origin would be rewritten straight to api.verifik.co (skipping the x402
 * gate). So serve the same Koa app on a private, loopback-only ephemeral port
 * inside the function, started lazily and reused for the instance lifetime.
 *
 * `INTERNAL_TOOL_BASE_URL` overrides everything (tests, custom setups).
 */

let serverPromise = null;

const trimSlash = (value) => String(value).replace(/\/+$/, "");

const defaultLoadApp = () => require("../index");

const startInternalServer = (loadApp) =>
	new Promise((resolve, reject) => {
		let app;
		try {
			app = loadApp();
		} catch (error) {
			reject(error);
			return;
		}
		const server = http.createServer(app.callback());
		server.once("error", reject);
		server.listen(0, "127.0.0.1", () => {
			// Never keep the function alive just for this listener.
			if (typeof server.unref === "function") server.unref();
			resolve(`http://127.0.0.1:${server.address().port}`);
		});
	});

/**
 * @param {{ loadApp?: () => import("koa") , serverless?: boolean }} [opts]
 * @returns {Promise<string>} base URL without a trailing slash
 */
const getInternalToolBaseUrl = async ({ loadApp = defaultLoadApp, serverless = isServerlessRuntime() } = {}) => {
	if (process.env.INTERNAL_TOOL_BASE_URL) return trimSlash(process.env.INTERNAL_TOOL_BASE_URL);
	if (!serverless) return `http://127.0.0.1:${config.port}`;
	if (!serverPromise) {
		serverPromise = startInternalServer(loadApp).catch((error) => {
			serverPromise = null;
			throw error;
		});
	}
	return serverPromise;
};

const resetInternalToolServerForTests = () => {
	serverPromise = null;
};

module.exports = { getInternalToolBaseUrl, resetInternalToolServerForTests };
