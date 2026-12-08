const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const manifest = require("../src/config/tools-manifest.json");
const {
	parseAgentDecisionFromText,
	redactMessageForPersistence,
} = require("../src/utils/chat-response-redact.util");
const {
	chatWithAgent,
	constructSystemPrompt,
	prepareToolArguments,
	summarizeToolExecution,
} = require("../src/modules/agent.module");

describe("agent chat logic & dual-mode orchestration", () => {
	const fakeB64 = "A".repeat(120);

	it("parses dual-mode JSON decisions, code fences, legacy payloads, and plain prose", () => {
		assert.deepEqual(
			parseAgentDecisionFromText('{"type":"tool_call","tool":"colombia_api_identity_lookup","args":{"documentType":"CC","documentNumber":"123"}}'),
			{ type: "tool_call", tool: "colombia_api_identity_lookup", args: { documentType: "CC", documentNumber: "123" } }
		);

		assert.deepEqual(
			parseAgentDecisionFromText('```json\n{"type":"message","content":"Please provide the document number."}\n```'),
			{ type: "message", content: "Please provide the document number." }
		);

		assert.deepEqual(
			parseAgentDecisionFromText('{"tool":"world_api_ofac","args":{"fullName":"Jane Doe"}}'),
			{ type: "tool_call", tool: "world_api_ofac", args: { fullName: "Jane Doe" } }
		);

		assert.deepEqual(
			parseAgentDecisionFromText("Hello! Which document would you like to verify?"),
			{ type: "message", content: "Hello! Which document would you like to verify?" }
		);
	});

	it("normalizes enum documentType casing, sexo, and injects uploaded images by schema field", () => {
		const coDef = manifest.endpoints.find((e) => e.id === "colombia_api_identity_lookup");
		const coArgs = prepareToolArguments(coDef, { documentType: "cc", documentNumber: " 102030 ", sexo: "masculino" }, []);
		assert.equal(coArgs.documentType, "CC");
		assert.equal(coArgs.documentNumber, "102030");
		assert.equal(coArgs.sexo, "MASCULINO");

		const barcodeDef = manifest.endpoints.find((e) => e.id === "colombia_api_cedula_barcode");
		const barcodeArgs = prepareToolArguments(barcodeDef, { backImage: "base64..." }, [{ data: fakeB64, mimeType: "image/jpeg" }]);
		assert.equal(barcodeArgs.backImage, fakeB64);

		const ineDef = manifest.endpoints.find((e) => e.id === "mexico_api_ine_ocr");
		const ineArgs = prepareToolArguments(ineDef, {}, [
			{ data: `${fakeB64}1`, mimeType: "image/jpeg" },
			{ data: `${fakeB64}2`, mimeType: "image/jpeg" },
		]);
		assert.equal(ineArgs.front, `${fakeB64}1`);
		assert.equal(ineArgs.back, `${fakeB64}2`);
	});

	it("preserves tool_call, data, elapsedMs, and rag_context on post-payment confirmation path", async () => {
		let txChecked = null;
		let toolCalled = null;

		const result = await chatWithAgent(
			"Execute payment confirmation",
			[],
			"0xabc123",
			"0xwallet",
			"0.01",
			"x402",
			null,
			[],
			{ tool: "colombia_api_identity_lookup", args: { documentType: "cc", documentNumber: "102030" } },
			43114,
			{
				waitForTransactionFn: async (tx) => { txChecked = tx; },
				executeToolFn: async (tool, args) => {
					toolCalled = { tool, args };
					return { status: "success", data: { fullName: "MARIA LOPEZ", documentNumber: "102030", documentType: "CC" } };
				},
				recordProofFn: async () => ({ success: true, requestHash: "0xreq" }),
			}
		);

		assert.equal(txChecked, "0xabc123");
		assert.equal(toolCalled.tool, "colombia_api_identity_lookup");
		assert.equal(toolCalled.args.documentType, "CC");
		assert.deepEqual(result.tool_call, { tool: "colombia_api_identity_lookup", args: { documentType: "CC", documentNumber: "102030" } });
		assert.ok(result.rag_context && result.rag_context.catalogSize >= 190);
		assert.equal(typeof result.elapsedMs, "number");
		assert.match(result.content, /MARIA LOPEZ/);
		assert.equal(result.proof.requestHash, "0xreq");
	});

	it("runs Gemini Mini-RAG turn -> executes tool -> returns structured response & rag_context", async () => {
		let capturedPrompt = "";
		let capturedGenConfig = null;

		const result = await chatWithAgent(
			"Extract fields from my ID image",
			[{ role: "user", content: "Hi" }],
			null,
			null,
			null,
			"credits",
			"jwt-token",
			[{ data: fakeB64, mimeType: "image/png" }],
			null,
			null,
			{
				getAccessTokenFn: async () => "fake-google-token",
				axiosPostFn: async (_url, body) => {
					capturedPrompt = body.contents[0].parts[0].text;
					capturedGenConfig = body.generationConfig;
					return {
						data: {
							candidates: [{ content: { parts: [{ text: JSON.stringify({ type: "tool_call", tool: "ocr_scan_studio", args: { country: "Colombia", documentType: "CC" } }) }] } }],
						},
					};
				},
				executeToolFn: async (tool, args) => {
					assert.equal(tool, "ocr_scan_studio");
					assert.equal(args.image, fakeB64);
					return { status: "success", data: { fullName: "CARLOS RUIZ", status: "VALID" } };
				},
				recordProofFn: async () => null,
			}
		);

		assert.equal(capturedGenConfig.responseMimeType, "application/json");
		assert.ok(capturedPrompt.length < 25000, `Prompt size should be Mini-RAG bounded, got ${capturedPrompt.length}`);
		assert.equal(result.tool_call.tool, "ocr_scan_studio");
		assert.equal(result.tool_call.args.country, "Colombia");
		assert.ok(result.rag_context.candidates.some((c) => c.id === "ocr_scan_studio"));
		assert.match(result.content, /CARLOS RUIZ/);
	});

	it("returns conversational message decision cleanly when clarifying parameters", async () => {
		const res = await chatWithAgent(
			"Verify my friend's identity",
			[],
			null,
			null,
			null,
			"x402",
			null,
			[],
			null,
			null,
			{
				getAccessTokenFn: async () => "fake-token",
				axiosPostFn: async () => ({
					data: {
						candidates: [{ content: { parts: [{ text: '{"type":"message","content":"Which country and document number would you like to verify?"}' }] } }],
					},
				}),
			}
		);

		assert.equal(res.content, "Which country and document number would you like to verify?");
		assert.equal(res.tool_call, undefined);
		assert.ok(res.rag_context && res.rag_context.selectedCount >= 6);
	});

	it("serializes prior redacted data results into follow-up prompts and preserves rag_context on persistence", () => {
		const prompt = constructSystemPrompt(
			manifest.endpoints.slice(0, 4),
			[
				{ role: "user", content: "Lookup CC 123" },
				{
					role: "assistant",
					tool_call: { tool: "colombia_api_identity_lookup", args: { documentType: "CC", documentNumber: "123" } },
					data: { fullName: "ANA GOMEZ", photo: "A".repeat(400) },
				},
			],
			"What was her name?"
		);
		assert.match(prompt, /ANA GOMEZ/);
		assert.doesNotMatch(prompt, /A{100,}/);

		const persisted = redactMessageForPersistence({
			role: "assistant",
			content: summarizeToolExecution("colombia_api_identity_lookup", { documentType: "CC", documentNumber: "123" }, { fullName: "ANA GOMEZ" }, 42),
			rag_context: { catalogSize: 193, selectedCount: 8, candidates: [{ id: "colombia_api_identity_lookup" }] },
			data: { fullName: "ANA GOMEZ" },
		});
		assert.equal(persisted.rag_context.catalogSize, 193);
		assert.equal(persisted.data.fullName, "ANA GOMEZ");
	});
});
