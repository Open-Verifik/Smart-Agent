const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const manifest = require("../src/config/tools-manifest.json");
const {
	normalizeSearchText,
	createToolIndex,
	formatToolsForPrompt,
} = require("../src/utils/tool-rag.util");

describe("tool-rag.util", () => {
	const index = createToolIndex(manifest.endpoints);

	it("indexes all 193 manifest endpoints and compresses prompt size drastically", () => {
		assert.equal(index.size, manifest.endpoints.length);
		assert.ok(index.size >= 190);

		const { tools, ragContext } = index.retrieve("Verify Colombian cédula CC 1012345678");
		assert.ok(tools.length >= 6 && tools.length <= 12);
		assert.equal(ragContext.catalogSize, manifest.endpoints.length);
		assert.equal(ragContext.selectedCount, tools.length);
		assert.ok(Array.isArray(ragContext.candidates) && ragContext.candidates.length === tools.length);

		const compactJson = formatToolsForPrompt(tools);
		assert.ok(compactJson.length < 15000, `Expected compact prompt < 15KB, got ${compactJson.length} bytes`);
	});

	it("normalizes accents and punctuation consistently", () => {
		assert.equal(normalizeSearchText("Cédula de Ciudadanía — Policía"), "cedula de ciudadania policia");
	});

	it("ranks colombia_api_identity_lookup high for Colombian cédula queries in EN and ES", () => {
		const resEs = index.retrieve("Necesito verificar cédula colombiana CC 12345678");
		assert.ok(resEs.ragContext.detectedCountries.includes("Colombia"));
		assert.ok(
			resEs.tools.slice(0, 4).some((t) => t.id === "colombia_api_identity_lookup"),
			`Top IDs were: ${resEs.tools.slice(0, 4).map((t) => t.id).join(", ")}`
		);

		const resEn = index.retrieve("Check Colombian citizen identity vigencia 1020304050");
		assert.ok(
			resEn.tools.slice(0, 5).some((t) => t.id === "colombia_api_identity_lookup_vigencia" || t.id === "colombia_api_identity_lookup"),
			`Top IDs were: ${resEn.tools.slice(0, 5).map((t) => t.id).join(", ")}`
		);
	});

	it("detects Mexican CURP via regex pattern even without naming Mexico", () => {
		const { tools, ragContext } = index.retrieve("Lookup GODE561231HDFRRL09");
		assert.ok(ragContext.detectedCountries.includes("Mexico"));
		assert.ok(
			tools.slice(0, 4).some((t) => t.id === "mexico_identity_lookup" || t.id === "mexico_api_rfc_lookup"),
			`Top IDs were: ${tools.slice(0, 4).map((t) => t.id).join(", ")}`
		);
	});

	it("ranks global AML watchlists (OFAC/INTERPOL/ONU) for sanctions queries", () => {
		const { tools } = index.retrieve("Screen John Doe against OFAC sanctions and INTERPOL watchlists");
		const topIds = tools.slice(0, 6).map((t) => t.id);
		assert.ok(topIds.includes("world_api_ofac"), `Expected world_api_ofac in ${topIds.join(", ")}`);
		assert.ok(topIds.includes("world_api_interpol"), `Expected world_api_interpol in ${topIds.join(", ")}`);
		assert.ok(topIds.includes("world_api_onu"), `Expected world_api_onu in ${topIds.join(", ")}`);
	});

	it("routes uploaded document images to OCR / barcode / INE / face tools appropriately", () => {
		const generalOcr = index.retrieve("Extract all fields from this ID card", { hasImages: true });
		assert.ok(generalOcr.tools.some((t) => t.id === "ocr_scan_studio" || t.id === "ocr_scan_gpt"));

		const barcode = index.retrieve("Scan the PDF417 barcode on the back of this cedula", { hasImages: true });
		assert.ok(
			barcode.tools.slice(0, 3).some((t) => t.id === "colombia_api_cedula_barcode"),
			`Top barcode IDs: ${barcode.tools.slice(0, 3).map((t) => t.id).join(", ")}`
		);

		const face = index.retrieve("Check liveness on this selfie", { hasImages: true });
		assert.ok(
			face.tools.slice(0, 4).some((t) => t.id.startsWith("face_recognition_")),
			`Top face IDs: ${face.tools.slice(0, 4).map((t) => t.id).join(", ")}`
		);
	});

	it("preserves sticky country context across follow-up turns", () => {
		const history = [
			{ role: "user", content: "Check Colombian ID CC 1019001234" },
			{
				role: "assistant",
				tool_call: { tool: "colombia_api_identity_lookup", args: { documentType: "CC", documentNumber: "1019001234" } },
				data: { fullName: "JUAN PEREZ" },
			},
		];
		const { tools, ragContext } = index.retrieve("Also check his police background record", { history });
		assert.ok(ragContext.detectedCountries.includes("Colombia"));
		assert.ok(
			tools.slice(0, 6).some((t) => t.id === "colombia_api_criminal_history" || t.id === "colombia_api_identity_lookup_procuraduria"),
			`Top follow-up IDs: ${tools.slice(0, 6).map((t) => t.id).join(", ")}`
		);
	});
});
