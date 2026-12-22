const { describe, it, afterEach, mock } = require("node:test");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const path = require("path");
const fs = require("fs");
const jwt = require("jsonwebtoken");
const axios = require("axios");

const config = require("../src/config");
const { listAvailableModels, getGeminiAuthHeaders, clearTokenCacheForTests } = require("../src/modules/gemini.module");
const AgentModule = require("../src/modules/agent.module");
const { chatWithAgent } = AgentModule;
const Controller = require("../src/controllers/agent.controller");

const API_KEY = "AQ.Aunit-test-key-do-not-log";
const SA_FILE = "fake-sa.json";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const backendRoot = path.join(__dirname, "..");

const originalApiKey = config.google.apiKey;
const originalKeyFile = config.google.keyFilePath;

const geminiOk = {
	data: {
		candidates: [{ content: { parts: [{ text: '{"documentType":"test"}' }] } }],
	},
};

const chatOk = {
	data: {
		candidates: [{ content: { parts: [{ text: '{"type":"message","content":"ok"}' }] } }],
	},
};

const assertNoKeyInUrl = (url) => {
	const value = String(url);
	assert.equal(value.includes("?"), false);
	assert.doesNotMatch(value, /[?&]key=/);
};

/** Exact origin + path. A URL that merely contains the token endpoint string is not a match. */
const isOAuthTokenEndpoint = (url) => {
	try {
		const parsed = new URL(String(url));
		const expected = new URL(TOKEN_URL);
		return parsed.origin === expected.origin && parsed.pathname === expected.pathname;
	} catch {
		return false;
	}
};

describe("Gemini API key auth", { concurrency: false }, () => {
	afterEach(() => {
		mock.restoreAll();
		clearTokenCacheForTests();
		config.google.apiKey = originalApiKey;
		config.google.keyFilePath = originalKeyFile;
	});

	it("logs api-key, service-account, or none without the secret", () => {
		const secretPath = "/tmp/unit-sa.json";
		const withKey = runConfig({
			GEMINI_API_KEY: API_KEY,
			GOOGLE_APPLICATION_CREDENTIALS: secretPath,
		});
		assert.match(withKey, /\[Config\] AI auth: api-key/);
		assert.doesNotMatch(withKey, /WARNING/);
		assert.equal(withKey.includes(API_KEY), false);
		assert.equal(withKey.includes(secretPath), false);

		const withServiceAccount = runConfig({ GOOGLE_APPLICATION_CREDENTIALS: secretPath });
		assert.match(withServiceAccount, /\[Config\] AI auth: service-account/);
		assert.doesNotMatch(withServiceAccount, /WARNING/);
		assert.equal(withServiceAccount.includes(secretPath), false);

		const withNeither = runConfig({});
		assert.match(withNeither, /\[Config\] AI auth: none/);
		assert.match(withNeither, /WARNING/);
	});

	it("sends x-goog-api-key and does not call the token endpoint", async () => {
		config.google.apiKey = API_KEY;
		const calls = [];
		mock.method(axios, "post", async (url, _body, opts = {}) => {
			calls.push({ url: String(url), headers: opts.headers || {} });
			assertNoKeyInUrl(url);
			assert.equal(String(url).includes("oauth2"), false);
			return geminiOk;
		});
		mock.method(axios, "get", async (url, opts = {}) => {
			calls.push({ url: String(url), headers: opts.headers || {} });
			assertNoKeyInUrl(url);
			assert.equal(String(url).includes("oauth2"), false);
			return { data: { models: [{ name: "models/gemini-3.5-flash-lite" }] } };
		});

		const headers = await getGeminiAuthHeaders();
		assert.equal(headers["x-goog-api-key"], API_KEY);
		assert.equal(headers.Authorization, undefined);
		assert.equal(headers["Content-Type"], "application/json");

		const models = await listAvailableModels();
		assert.equal(models.length, 1);

		assert.equal(calls.length, 1);
		for (const call of calls) {
			assert.equal(call.headers["x-goog-api-key"], API_KEY);
			assert.equal(call.headers.Authorization, undefined);
			assert.equal(isOAuthTokenEndpoint(call.url), false);
		}
	});

	it("uses the API key for chat and never calls the token endpoint", async () => {
		config.google.apiKey = API_KEY;
		let seen = null;
		mock.method(axios, "post", async () => {
			throw new Error("token endpoint should not be called");
		});

		const result = await chatWithAgent("hello", [], null, null, null, "x402", null, [], null, null, {
			axiosPostFn: async (url, _body, opts) => {
				seen = { url: String(url), headers: opts.headers };
				assertNoKeyInUrl(url);
				return chatOk;
			},
		});

		assert.equal(result.content, "ok");
		assert.equal(seen.headers["x-goog-api-key"], API_KEY);
		assert.equal(seen.headers.Authorization, undefined);
		assert.equal(seen.headers["Content-Type"], "application/json");
	});

	it("keeps an injected access token on the bearer path", async () => {
		config.google.apiKey = API_KEY;
		let seen = null;
		mock.method(axios, "post", async () => {
			throw new Error("token endpoint should not be called");
		});

		await chatWithAgent("hello", [], null, null, null, "x402", null, [], null, null, {
			getAccessTokenFn: async () => "fake-google-token",
			axiosPostFn: async (url, _body, opts) => {
				seen = opts.headers;
				assertNoKeyInUrl(url);
				return chatOk;
			},
		});

		assert.equal(seen.Authorization, "Bearer fake-google-token");
		assert.equal(seen["x-goog-api-key"], undefined);
	});

	it("uses the service account when no API key is set", async () => {
		config.google.apiKey = "";
		config.google.keyFilePath = SA_FILE;
		installServiceAccountMocks();

		const calls = [];
		mock.method(axios, "post", async (url, body, opts = {}) => {
			const target = String(url);
			calls.push({ url: target, body, headers: opts.headers || {}, params: opts.params });
			assertNoKeyInUrl(target);
			if (target === TOKEN_URL) {
				assert.equal(opts.params, undefined, "OAuth params must be sent in POST body, not URL query params");
				assert.equal(opts.headers["Content-Type"], "application/x-www-form-urlencoded");
				assert.match(String(body), /grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer/);
				assert.match(String(body), /assertion=signed-jwt/);
				return { data: { access_token: "ya29.test", expires_in: 3600 } };
			}
			assert.equal(opts.headers.Authorization, "Bearer ya29.test");
			assert.equal(opts.headers["x-goog-api-key"], undefined);
			return geminiOk;
		});

		const authHeaders = await getGeminiAuthHeaders();
		assert.equal(authHeaders.Authorization, "Bearer ya29.test");
		assert.equal(authHeaders["x-goog-api-key"], undefined);
		assert.equal(calls.some((call) => call.url === TOKEN_URL), true);

		let chatHeaders = null;
		await chatWithAgent("hello", [], null, null, null, "x402", null, [], null, null, {
			axiosPostFn: async (url, _body, opts) => {
				chatHeaders = opts.headers;
				assertNoKeyInUrl(url);
				return chatOk;
			},
		});
		assert.equal(chatHeaders.Authorization, "Bearer ya29.test");
		assert.equal(chatHeaders["x-goog-api-key"], undefined);
	});

	it("returns 503 and does not expose the provider or the key", async () => {
		config.google.apiKey = API_KEY;
		let seen = null;
		const logged = [];
		const originalError = console.error;
		console.error = (...args) => {
			logged.push(args);
		};

		mock.method(axios, "post", async (url, _body, opts = {}) => {
			seen = { url: String(url), headers: opts.headers || {} };
			assertNoKeyInUrl(url);
			const err = new Error("Request failed with status code 500");
			err.response = { data: { error: { message: "gemini-3.5-flash-lite overloaded" } } };
			err.config = { headers: { "x-goog-api-key": API_KEY, Authorization: "Bearer hidden" } };
			throw err;
		});

		const ctx = { request: { body: { message: "hello" } }, headers: {} };
		try {
			await Controller.chat(ctx);
		} finally {
			console.error = originalError;
		}

		assert.equal(seen.headers["x-goog-api-key"], API_KEY);
		assert.equal(seen.headers.Authorization, undefined);
		assert.equal(isOAuthTokenEndpoint(seen.url), false);
		assert.equal(ctx.status, 503);
		assert.deepEqual(ctx.body, { error: "Assistant temporarily unavailable" });
		assert.doesNotMatch(JSON.stringify(ctx.body), /gemini|google|generativelanguage|flash|model|AQ\./i);

		const flat = JSON.stringify(logged);
		assert.equal(flat.includes(API_KEY), false);
		assert.equal(flat.includes("x-goog-api-key"), false);
		assert.equal(flat.includes("Bearer hidden"), false);
	});
});

function installServiceAccountMocks() {
	const originalExists = fs.existsSync.bind(fs);
	const originalRead = fs.readFileSync.bind(fs);
	mock.method(fs, "existsSync", (filePath) => {
		if (String(filePath).endsWith(SA_FILE)) return true;
		return originalExists(filePath);
	});
	mock.method(fs, "readFileSync", (filePath, encoding) => {
		if (String(filePath).endsWith(SA_FILE)) {
			return JSON.stringify({ client_email: "sa@example.com", private_key: "unused" });
		}
		return originalRead(filePath, encoding);
	});
	mock.method(jwt, "sign", () => "signed-jwt");
}

function runConfig(extra) {
	const env = { ...process.env };
	delete env.GEMINI_API_KEY;
	delete env.GOOGLE_API_KEY;
	delete env.GOOGLE_APPLICATION_CREDENTIALS;
	Object.assign(env, extra);
	const result = spawnSync(process.execPath, ["-e", "require('./src/config/index.js')"], {
		cwd: backendRoot,
		env,
		encoding: "utf8",
	});
	assert.equal(result.status, 0, result.stderr || result.stdout);
	return `${result.stdout}\n${result.stderr}`;
}
