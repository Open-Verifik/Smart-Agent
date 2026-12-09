const { describe, it, afterEach, mock } = require("node:test");
const assert = require("node:assert/strict");
const axios = require("axios");

const config = require("../src/config");
const { scanDocument, getDefaultModel, MODELS } = require("../src/modules/gemini.module");
const { chatWithAgent } = require("../src/modules/agent.module");

const originalApiKey = config.google.apiKey;
const originalModel = process.env.GEMINI_MODEL;

const chatOk = {
	data: { candidates: [{ content: { parts: [{ text: '{"type":"message","content":"ok"}' }] } }] },
};
const scanOk = {
	data: { candidates: [{ content: { parts: [{ text: '{"documentType":"test"}' }] } }] },
};

const restoreModel = () => {
	if (originalModel === undefined) delete process.env.GEMINI_MODEL;
	else process.env.GEMINI_MODEL = originalModel;
};

const chatUrl = async () => {
	let seen = null;
	await chatWithAgent("hello", [], null, null, null, "x402", null, [], null, null, {
		axiosPostFn: async (url) => {
			seen = String(url);
			return chatOk;
		},
	});
	return seen;
};

describe("Gemini model selection", { concurrency: false }, () => {
	afterEach(() => {
		mock.restoreAll();
		config.google.apiKey = originalApiKey;
		restoreModel();
	});

	it("defaults to gemini-3.5-flash-lite", async () => {
		delete process.env.GEMINI_MODEL;
		config.google.apiKey = "AQ.Aunit-test-key";
		assert.equal(MODELS.FLASH, "gemini-3.5-flash-lite");
		assert.equal(getDefaultModel(), "gemini-3.5-flash-lite");
		assert.match(await chatUrl(), /\/models\/gemini-3\.5-flash-lite:generateContent$/);
	});

	it("uses GEMINI_MODEL for chat and scan when set, ignoring blanks", async () => {
		config.google.apiKey = "AQ.Aunit-test-key";
		process.env.GEMINI_MODEL = "   ";
		assert.equal(getDefaultModel(), "gemini-3.5-flash-lite");

		process.env.GEMINI_MODEL = " custom-model ";
		assert.equal(getDefaultModel(), "custom-model");
		assert.match(await chatUrl(), /\/models\/custom-model:generateContent$/);

		const urls = [];
		mock.method(axios, "post", async (url) => {
			urls.push(String(url));
			return scanOk;
		});
		await scanDocument("data:image/jpeg;base64,AAAA", "extract", { useFallback: false });
		assert.match(urls[0], /\/models\/custom-model:generateContent$/);
	});
});
