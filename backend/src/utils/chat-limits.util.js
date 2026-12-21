/**
 * Server-side caps for POST /api/agent/chat. The endpoint calls a paid model,
 * so every client-controlled size is bounded here. Messages are generic on
 * purpose: they say what limit applies, never why or how it is enforced.
 */

const toInt = (value, fallback) => {
	const parsed = Number.parseInt(value, 10);
	return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

const LIMITS = {
	/** Route-level JSON body limit (koa-body syntax). Client compresses all images to < 1 MB total. */
	jsonBodyLimit: process.env.CHAT_JSON_BODY_LIMIT || "1500kb",
	maxMessageChars: toInt(process.env.CHAT_MAX_MESSAGE_CHARS, 4000),
	maxImages: toInt(process.env.CHAT_MAX_IMAGES, 3),
	maxImageBytes: toInt(process.env.CHAT_MAX_IMAGE_BYTES, 5 * 1024 * 1024),
	/** Entries sent to the model: 20 user and assistant turns. */
	maxHistoryMessages: toInt(process.env.CHAT_MAX_HISTORY_MESSAGES, 40),
	maxPendingToolCallChars: 20000,
	maxShortFieldChars: 200,
};

const ALLOWED_IMAGE_MIME = /^image\/(png|jpe?g|webp|gif)$/i;
const DATA_URL = /^data:([A-Za-z0-9.+\/-]+);base64,/;

const fail = (status, error) => ({ ok: false, status, error });

/** Decoded size of a base64 string without decoding it. */
const decodedBase64Bytes = (base64) => {
	const len = base64.length;
	let padding = 0;
	if (base64.endsWith("==")) padding = 2;
	else if (base64.endsWith("=")) padding = 1;
	return Math.max(0, Math.floor((len * 3) / 4) - padding);
};

const isOptionalShortString = (value, max) => value === undefined || value === null || (typeof value === "string" && value.length <= max);

const isOptionalPaymentAmount = (value, max) => {
	if (value === undefined || value === null) return true;
	if (typeof value === "number") return Number.isFinite(value) && String(value).length <= max;
	if (typeof value !== "string" || value.length > max) return false;
	const trimmed = value.trim();
	if (!trimmed) return false;
	return Number.isFinite(Number(trimmed));
};

/**
 * @param {unknown} body Parsed request body
 * @returns {{ ok: true } | { ok: false, status: number, error: string }}
 */
const validateChatRequest = (body) => {
	if (!body || typeof body !== "object" || Array.isArray(body)) {
		return fail(400, "Invalid request.");
	}
	const { message, images, pendingToolCall, conversationId, paymentTx, paymentWallet, paymentAmount, mode, userToken } = body;

	if (message !== undefined && message !== null) {
		if (typeof message !== "string") return fail(400, "Invalid message.");
		if (message.length > LIMITS.maxMessageChars) {
			return fail(413, `Message is too long (maximum ${LIMITS.maxMessageChars} characters).`);
		}
	}

	if (images !== undefined && images !== null) {
		if (!Array.isArray(images)) return fail(400, "Invalid images.");
		if (images.length > LIMITS.maxImages) {
			return fail(400, `Too many images (maximum ${LIMITS.maxImages}).`);
		}
		for (const image of images) {
			if (typeof image !== "string") return fail(400, "Invalid image.");
			const match = DATA_URL.exec(image.slice(0, 120));
			if (!match || !ALLOWED_IMAGE_MIME.test(match[1])) {
				return fail(400, "Unsupported image type.");
			}
			const payload = image.slice(match[0].length);
			if (decodedBase64Bytes(payload) > LIMITS.maxImageBytes) {
				return fail(413, "Image is too large.");
			}
		}
	}

	if (pendingToolCall !== undefined && pendingToolCall !== null) {
		if (typeof pendingToolCall !== "object" || Array.isArray(pendingToolCall)) {
			return fail(400, "Invalid request.");
		}
		let size = 0;
		try {
			size = JSON.stringify(pendingToolCall).length;
		} catch {
			return fail(400, "Invalid request.");
		}
		if (size > LIMITS.maxPendingToolCallChars) return fail(413, "Request is too large.");
	}

	for (const value of [conversationId, paymentTx, paymentWallet, mode]) {
		if (!isOptionalShortString(value, LIMITS.maxShortFieldChars)) return fail(400, "Invalid request.");
	}
	if (!isOptionalPaymentAmount(paymentAmount, LIMITS.maxShortFieldChars)) return fail(400, "Invalid request.");
	// Bearer tokens can be long; still bounded.
	if (!isOptionalShortString(userToken, 8192)) return fail(400, "Invalid request.");

	return { ok: true };
};

/**
 * Keep only the most recent entries so a long conversation cannot grow the prompt.
 * @param {unknown} messages
 * @param {number} [max]
 * @returns {Array}
 */
const trimHistory = (messages, max = LIMITS.maxHistoryMessages) => {
	if (!Array.isArray(messages)) return [];
	return messages.length > max ? messages.slice(-max) : messages;
};

module.exports = { LIMITS, validateChatRequest, trimHistory, decodedBase64Bytes };
