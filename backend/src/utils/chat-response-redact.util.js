/** JSON / object keys that usually hold uploaded document or image payloads. */
const IMAGE_FIELD_KEYS = new Set([
	"image",
	"images",
	"imagebase64",
	"base64",
	"file",
	"document",
	"imagedata",
	"image_data",
	"front",
	"back",
	"backimage",
	"facebase64",
	"referencefacebase64",
	"gallery",
	"probe",
	"photo",
	"selfie",
	"portrait",
	"avatar",
]);

const BASE64_MIN_LENGTH = 200;
const BASE64_PLACEHOLDER = "[Image attachment]";
const DATA_URL_PREFIX = /^data:image\/[a-z0-9+.-]+;base64,/i;
const RAW_BASE64_PATTERN = /^[A-Za-z0-9+/=\s]+$/;

/**
 * True when a property name commonly stores an image (e.g. `image`, `document`).
 * @param {string} fieldName - Object key from tool args or API response.
 */
const isImageFieldKey = (fieldName) => IMAGE_FIELD_KEYS.has(String(fieldName).toLowerCase());

/**
 * True when a string is long enough and charset-valid to be embedded image base64
 * (raw or `data:image/...;base64,...`). Short strings are ignored to avoid false positives.
 * @param {unknown} candidateString - Usually a tool arg or JSON field value.
 */
const isLikelyBase64 = (candidateString) => {
	if (typeof candidateString !== "string" || candidateString.length < BASE64_MIN_LENGTH) {
		return false;
	}
	const trimmed = candidateString.trim();
	if (DATA_URL_PREFIX.test(trimmed)) {
		return true;
	}
	const base64Payload = trimmed.replace(/\s/g, "");
	return (
		base64Payload.length >= BASE64_MIN_LENGTH && RAW_BASE64_PATTERN.test(base64Payload)
	);
};

/**
 * Deep-clones objects/arrays and replaces image base64 fields with a short placeholder
 * so conversation files and logs stay small. Does not extract images (persistence only).
 * @param {unknown} sourceValue - `tool_call.args`, OCR `data`, or nested API payload.
 * @returns {unknown} Same shape as input, with base64 image fields redacted.
 */
const redactBase64InObject = (sourceValue) => {
	if (sourceValue === null || sourceValue === undefined) {
		return sourceValue;
	}
	if (Array.isArray(sourceValue)) {
		return sourceValue.map((arrayItem) => redactBase64InObject(arrayItem));
	}
	if (typeof sourceValue !== "object") {
		return sourceValue;
	}
	const redactedObject = {};
	for (const [fieldName, fieldValue] of Object.entries(sourceValue)) {
		if (
			Array.isArray(fieldValue) &&
			isImageFieldKey(fieldName)
		) {
			redactedObject[fieldName] = fieldValue.map((item) =>
				typeof item === "string" && isLikelyBase64(item)
					? BASE64_PLACEHOLDER
					: redactBase64InObject(item),
			);
			continue;
		}
		if (
			typeof fieldValue === "string" &&
			(isImageFieldKey(fieldName) || DATA_URL_PREFIX.test(fieldValue.trim())) &&
			isLikelyBase64(fieldValue)
		) {
			redactedObject[fieldName] = BASE64_PLACEHOLDER;
			continue;
		}
		redactedObject[fieldName] = redactBase64InObject(fieldValue);
	}
	return redactedObject;
};

/**
 * Strips inline base64 from plain assistant text (data URLs and JSON `"image":"..."` blobs)
 * when the model returned raw JSON as `content` instead of a structured tool_call.
 * @param {string} messageText - Assistant `content` string before save or display fallback.
 * @returns {string} Same message with large base64 segments replaced by placeholder.
 */
const redactInlineBase64InText = (messageText) => {
	if (typeof messageText !== "string" || !messageText) {
		return messageText;
	}
	let redactedText = messageText.replace(
		/data:image\/[a-z0-9+.-]+;base64,[A-Za-z0-9+/=\s]{200,}/gi,
		BASE64_PLACEHOLDER,
	);
	redactedText = redactedText.replace(
		/("(?:image|imageBase64|base64|file|document)"\s*:\s*")([A-Za-z0-9+/=\s]{200,})(")/gi,
		`$1${BASE64_PLACEHOLDER}$3`,
	);
	return redactedText;
};

/**
 * One-line human summary for a detected tool call (args redacted, no raw JSON dump).
 * @param {string} toolName - Manifest tool id, e.g. `ocr_scan_gpt`.
 * @param {object} toolArguments - Gemini `args` object before execution.
 */
const formatToolCallSummary = (toolName, toolArguments) => {
	const redactedArguments = redactBase64InObject(toolArguments);
	const argumentSummaries = Object.entries(redactedArguments || {})
		.filter(
			([, argumentValue]) =>
				argumentValue !== BASE64_PLACEHOLDER && argumentValue !== "" && argumentValue != null,
		)
		.map(([argumentName, argumentValue]) => {
			const rendered =
				typeof argumentValue === "object"
					? JSON.stringify(argumentValue)
					: String(argumentValue);
			return `${argumentName} ${rendered}`;
		});
	const argumentDetail =
		argumentSummaries.length > 0 ? ` (${argumentSummaries.join(", ")})` : "";
	return `Calling ${toolName}${argumentDetail}.`;
};

/**
 * Unwraps optional markdown JSON code fences and locates a JSON object candidate.
 * @param {string} responseText
 * @returns {object | null}
 */
const tryParseJsonEnvelope = (responseText) => {
	if (typeof responseText !== "string") {
		return null;
	}
	let trimmed = responseText.trim();
	const fenceMatch = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
	if (fenceMatch) {
		trimmed = fenceMatch[1].trim();
	}
	if (!trimmed.startsWith("{")) {
		const blockMatch = trimmed.match(/\{[\s\S]*\}/);
		if (!blockMatch) return null;
		try {
			return JSON.parse(blockMatch[0]);
		} catch {
			return null;
		}
	}
	try {
		return JSON.parse(trimmed);
	} catch {
		const blockMatch = trimmed.match(/\{[\s\S]*\}/);
		if (!blockMatch) return null;
		try {
			return JSON.parse(blockMatch[0]);
		} catch {
			return null;
		}
	}
};

/**
 * Parses Gemini output into a normalized agent decision (`tool_call` vs `message`).
 * Accepts `{"type":"tool_call","tool":"...","args":{...}}`, `{"type":"message","content":"..."}`,
 * legacy `{"tool":"...","args":{...}}`, or falls back to a plain-text message.
 * @param {string} responseText
 * @returns {{ type: "tool_call", tool: string, args: object } | { type: "message", content: string } | null}
 */
const parseAgentDecisionFromText = (responseText) => {
	if (typeof responseText !== "string") {
		return null;
	}
	const parsed = tryParseJsonEnvelope(responseText);
	if (parsed && typeof parsed === "object") {
		if (parsed.type === "tool_call" && typeof parsed.tool === "string" && parsed.tool.trim()) {
			return {
				type: "tool_call",
				tool: parsed.tool.trim(),
				args: parsed.args && typeof parsed.args === "object" && !Array.isArray(parsed.args) ? parsed.args : {},
			};
		}
		if (parsed.type === "message" && typeof parsed.content === "string") {
			return {
				type: "message",
				content: parsed.content,
			};
		}
		if (typeof parsed.tool === "string" && parsed.tool.trim() && parsed.args && typeof parsed.args === "object") {
			return {
				type: "tool_call",
				tool: parsed.tool.trim(),
				args: parsed.args,
			};
		}
		if (typeof parsed.content === "string" && !parsed.tool) {
			return {
				type: "message",
				content: parsed.content,
			};
		}
	}
	return {
		type: "message",
		content: responseText.trim(),
	};
};

/**
 * Parses Gemini output when it returns a JSON tool call as plain text
 * (`{"tool":"...","args":{...}}` or `{"type":"tool_call","tool":"...","args":{...}}`).
 * @param {string} responseText - Raw model text from Gemini.
 * @returns {{ tool: string, args: object } | null} Structured tool call, or null if not a tool call.
 */
const parseToolCallFromText = (responseText) => {
	if (typeof responseText !== "string") {
		return null;
	}
	const trimmedResponse = responseText.trim();
	if (!trimmedResponse.startsWith("{") && !trimmedResponse.startsWith("```")) {
		return null;
	}
	const parsed = tryParseJsonEnvelope(trimmedResponse);
	if (
		parsed?.tool &&
		parsed?.args &&
		typeof parsed.args === "object" &&
		!Array.isArray(parsed.args)
	) {
		return { tool: parsed.tool, args: parsed.args };
	}
	return null;
};

/**
 * Builds a chat message safe to write to conversation history: no multi‑MB base64 in
 * `content`, `tool_call.args`, or `data`. Live HTTP responses may still include full
 * `tool_call` for the x402 payment step in the same session.
 * @param {object} chatMessage - Assistant (or other) message object from the agent handler.
 * @returns {object} Shallow copy with redacted / summarized fields.
 */
const redactMessageForPersistence = (chatMessage) => {
	if (!chatMessage || typeof chatMessage !== "object") {
		return chatMessage;
	}
	const persistedMessage = { ...chatMessage };

	if (typeof persistedMessage.content === "string") {
		const toolCallInContent = parseToolCallFromText(persistedMessage.content);
		persistedMessage.content = toolCallInContent
			? formatToolCallSummary(toolCallInContent.tool, toolCallInContent.args)
			: redactInlineBase64InText(persistedMessage.content);
	}

	if (persistedMessage.tool_call?.tool) {
		persistedMessage.tool_call = {
			tool: persistedMessage.tool_call.tool,
			args: redactBase64InObject(persistedMessage.tool_call.args),
		};
	}

	if (persistedMessage.data !== undefined) {
		persistedMessage.data = redactBase64InObject(persistedMessage.data);
	}

	return persistedMessage;
};

module.exports = {
	parseAgentDecisionFromText,
	parseToolCallFromText,
	formatToolCallSummary,
	redactMessageForPersistence,
	redactBase64InObject,
	redactInlineBase64InText,
};
