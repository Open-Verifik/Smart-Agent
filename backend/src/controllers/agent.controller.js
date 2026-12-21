const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const AgentModule = require("../modules/agent.module");
const ConversationRepository = require("../repositories/conversation.repository");
const { redactMessageForPersistence } = require("../utils/chat-response-redact.util");
const { validateChatRequest, trimHistory } = require("../utils/chat-limits.util");
const { ensureStorageDir } = require("../utils/storageDir");
const { verifyCallerSession } = require("../utils/session-auth.util");
const {
	validateUploadedImageDataUrl,
	signUploadUrl,
} = require("../utils/upload-security.util");
const {
	parseInput,
	chatRequestSchema,
	updateConversationSchema,
	createConversationSchema,
	proofRequestSchema,
	conversationIdParamSchema,
} = require("../validation");

const timingSafeSecretEqual = (provided, expected) => {
	if (typeof provided !== "string" || typeof expected !== "string" || !provided || !expected) {
		return false;
	}
	const providedDigest = crypto.createHash("sha256").update(provided, "utf8").digest();
	const expectedDigest = crypto.createHash("sha256").update(expected, "utf8").digest();
	return crypto.timingSafeEqual(providedDigest, expectedDigest) && provided.length === expected.length;
};

const isOwnerMatch = (conversation, ownerId) =>
	Boolean(
		conversation &&
			conversation.owner_address &&
			ownerId &&
			String(conversation.owner_address).toLowerCase() === String(ownerId).toLowerCase()
	);

/**
 * Handle chat request
 * POST /api/agent/chat
 */
const chat = async (ctx) => {
	try {
		const limits = validateChatRequest(ctx.request.body);
		if (!limits.ok) {
			ctx.status = limits.status;
			ctx.body = { error: limits.error };
			return;
		}

		const parsedChat = parseInput(chatRequestSchema, ctx.request.body);
		if (!parsedChat.ok) {
			ctx.status = parsedChat.status;
			ctx.body = { error: parsedChat.error };
			return;
		}

		const {
			message,
			conversationId,
			paymentTx,
			paymentWallet,
			paymentAmount,
			paymentChainId,
			mode,
			userToken,
			images,
			pendingToolCall,
		} = parsedChat.data;

		if (!message && (!images || images.length === 0) && !paymentTx) {
			ctx.status = 400;
			ctx.body = { error: "Message or image is required" };
			return;
		}

		const headerToken = ctx.headers?.authorization
			? String(ctx.headers.authorization).replace(/^Bearer\s+/i, "").trim()
			: null;
		const effectiveToken = userToken || headerToken || null;
		const session = await verifyCallerSession(ctx, { bodyToken: userToken });

		let conversation = null;
		let history = [];

		if (conversationId) {
			if (!session.authenticated) {
				ctx.status = 401;
				ctx.body = { error: "Authentication required to access saved conversations" };
				return;
			}
			conversation = ConversationRepository.get(conversationId);
			if (!conversation) {
				ctx.status = 404;
				ctx.body = { error: "Conversation not found" };
				return;
			}
			if (!isOwnerMatch(conversation, session.ownerId)) {
				ctx.status = 403;
				ctx.body = { error: "Unauthorized access to this conversation" };
				return;
			}
			history = trimHistory(conversation.messages);
		}

		// Validate uploaded images with strict MIME allowlist + magic-byte inspection
		const processedImages = [];
		if (images && Array.isArray(images)) {
			for (const imgBase64 of images) {
				const validated = validateUploadedImageDataUrl(imgBase64);
				if (!validated.ok) {
					ctx.status = 400;
					ctx.body = { error: validated.error };
					return;
				}

				let signedUrl = null;
				// Only persist uploaded KYC images when tied to an authenticated conversation
				if (session.authenticated) {
					const filename = `${Date.now()}_${crypto.randomBytes(16).toString("hex")}.${validated.ext}`;
					const uploadDir = ensureStorageDir("uploads");
					if (uploadDir) {
						try {
							fs.writeFileSync(path.join(uploadDir, filename), validated.buffer, { mode: 0o600 });
							signedUrl = signUploadUrl(filename);
						} catch (writeErr) {
							console.warn("[AgentController] Failed to persist upload:", writeErr.message);
						}
					}
				}

				processedImages.push({
					mimeType: validated.mimeType,
					data: validated.base64,
					url: signedUrl,
				});
			}
		}

		const response = await AgentModule.chatWithAgent(
			message || "Analyze this image",
			history,
			paymentTx,
			paymentWallet,
			paymentAmount,
			mode,
			effectiveToken,
			processedImages,
			pendingToolCall,
			paymentChainId
		);

		if (response && response.paymentRejected) {
			ctx.status = response.httpStatus || 402;
			ctx.body = { error: response.error || "Payment rejected" };
			return;
		}

		// Stateless anonymous chat: do not persist conversation state on disk
		if (!session.authenticated) {
			ctx.body = { ...response };
			return;
		}

		const messagesToSave = [];
		if (paymentTx) {
			messagesToSave.push({
				role: "system",
				content: `Payment sent! TX: ${paymentTx}. Confirmed.`,
			});
		}

		const userMsg = {
			role: "user",
			content: message || "",
			images: processedImages.map((img) => img.url).filter(Boolean),
		};
		messagesToSave.push(userMsg);

		const assistantMsg = redactMessageForPersistence(response);
		messagesToSave.push(assistantMsg);

		if (conversation) {
			ConversationRepository.appendMessages(conversationId, messagesToSave);
			ctx.body = { ...response, conversationId };
		} else {
			conversation = ConversationRepository.create(session.ownerId, message || "Image Analysis");
			ConversationRepository.appendMessages(conversation.id, messagesToSave);
			ctx.body = { ...response, conversationId: conversation.id };
		}
	} catch (error) {
		console.error("Agent Controller Error:", error?.message || "unknown");
		if (error && error.status === 503) {
			ctx.status = 503;
			ctx.body = { error: "Assistant temporarily unavailable" };
			return;
		}
		ctx.status = 500;
		ctx.body = { error: "Chat request failed. Please try again." };
	}
};

const getInfo = async (ctx) => {
	try {
		const agentInfo = await AgentModule.getAgentInfo();
		if (!agentInfo) {
			ctx.status = 404;
			ctx.body = { error: "Agent not registered or ERC8004 not configured" };
			return;
		}
		ctx.body = agentInfo;
	} catch (error) {
		console.error("Agent Info Controller Error:", error?.message || "unknown");
		ctx.status = 500;
		ctx.body = { error: "Failed to load agent info" };
	}
};

/**
 * Get Agent Card (ERC8004 format)
 * GET /api/agent/agent-card.json
 */
const getAgentCard = async (ctx) => {
	try {
		const agentCard = await AgentModule.getAgentCard();
		if (!agentCard) {
			ctx.status = 404;
			ctx.body = { error: "Agent card not available" };
			return;
		}
		ctx.body = agentCard;
	} catch (error) {
		console.error("Agent Card Controller Error:", error?.message || "unknown");
		ctx.status = 500;
		ctx.body = { error: "Failed to load agent card" };
	}
};

/**
 * GET /api/agent/conversations
 * Requires verified Verifik session token; ignores raw walletAddress query param.
 */
const listConversations = async (ctx) => {
	try {
		const session = await verifyCallerSession(ctx);
		if (!session.authenticated) {
			ctx.status = 401;
			ctx.body = { error: "Authentication required" };
			return;
		}

		const list = ConversationRepository.list(session.ownerId);
		ctx.body = list;
	} catch (error) {
		console.error("List Conversations Error:", error?.message || "unknown");
		ctx.status = 500;
		ctx.body = { error: "Failed to list conversations" };
	}
};

/**
 * GET /api/agent/history/:conversationId
 */
const getHistory = async (ctx) => {
	try {
		const session = await verifyCallerSession(ctx);
		if (!session.authenticated) {
			ctx.status = 401;
			ctx.body = { error: "Authentication required" };
			return;
		}

		const parsedParams = parseInput(conversationIdParamSchema, ctx.params, "Invalid conversation id.");
		if (!parsedParams.ok) {
			ctx.status = 400;
			ctx.body = { error: "Invalid conversation id." };
			return;
		}

		const { conversationId } = parsedParams.data;
		const conversation = ConversationRepository.get(conversationId);
		if (!conversation) {
			ctx.status = 404;
			ctx.body = { error: "Conversation not found" };
			return;
		}

		if (!isOwnerMatch(conversation, session.ownerId)) {
			ctx.status = 403;
			ctx.body = { error: "Unauthorized access to this conversation" };
			return;
		}

		ctx.body = conversation;
	} catch (error) {
		console.error("Get History Error:", error?.message || "unknown");
		ctx.status = 500;
		ctx.body = { error: "Failed to retrieve conversation history" };
	}
};

/**
 * PATCH /api/agent/conversations/:conversationId
 * Body: { title }
 */
const updateConversation = async (ctx) => {
	try {
		const session = await verifyCallerSession(ctx);
		if (!session.authenticated) {
			ctx.status = 401;
			ctx.body = { error: "Authentication required" };
			return;
		}

		const parsedParams = parseInput(conversationIdParamSchema, ctx.params, "Invalid conversation id.");
		if (!parsedParams.ok) {
			ctx.status = 400;
			ctx.body = { error: "Invalid conversation id." };
			return;
		}

		const { conversationId } = parsedParams.data;
		const parsedBody = parseInput(updateConversationSchema, ctx.request.body || {});
		if (!parsedBody.ok) {
			ctx.status = 400;
			ctx.body = { error: "A valid title (1-200 characters) is required" };
			return;
		}

		const title = parsedBody.data.title;

		const conversation = ConversationRepository.get(conversationId);
		if (!conversation) {
			ctx.status = 404;
			ctx.body = { error: "Conversation not found" };
			return;
		}

		if (!isOwnerMatch(conversation, session.ownerId)) {
			ctx.status = 403;
			ctx.body = { error: "Unauthorized modification" };
			return;
		}

		const updated = ConversationRepository.updateTitle(conversationId, title.trim());
		ctx.body = updated;
	} catch (error) {
		console.error("Update Conversation Error:", error?.message || "unknown");
		ctx.status = 500;
		ctx.body = { error: "Failed to update conversation" };
	}
};

/**
 * DELETE /api/agent/conversations/:conversationId
 */
const deleteConversation = async (ctx) => {
	try {
		const session = await verifyCallerSession(ctx);
		if (!session.authenticated) {
			ctx.status = 401;
			ctx.body = { error: "Authentication required" };
			return;
		}

		const parsedParams = parseInput(conversationIdParamSchema, ctx.params, "Invalid conversation id.");
		if (!parsedParams.ok) {
			ctx.status = 400;
			ctx.body = { error: "Invalid conversation id." };
			return;
		}

		const { conversationId } = parsedParams.data;
		const conversation = ConversationRepository.get(conversationId);
		if (!conversation) {
			ctx.status = 404;
			ctx.body = { error: "Conversation not found" };
			return;
		}

		if (!isOwnerMatch(conversation, session.ownerId)) {
			ctx.status = 403;
			ctx.body = { error: "Unauthorized deletion" };
			return;
		}

		ConversationRepository.delete(conversationId);
		ctx.body = { success: true };
	} catch (error) {
		console.error("Delete Conversation Error:", error?.message || "unknown");
		ctx.status = 500;
		ctx.body = { error: "Failed to delete conversation" };
	}
};

/**
 * POST /api/agent/conversations
 * Requires verified Verifik session token; ignores raw walletAddress body param.
 */
const createConversation = async (ctx) => {
	try {
		const session = await verifyCallerSession(ctx);
		if (!session.authenticated) {
			ctx.status = 401;
			ctx.body = { error: "Authentication required" };
			return;
		}

		const parsedBody = parseInput(createConversationSchema, ctx.request.body || {});
		if (!parsedBody.ok) {
			ctx.status = 400;
			ctx.body = { error: parsedBody.error };
			return;
		}

		const conversation = ConversationRepository.create(session.ownerId, "");
		ctx.body = conversation;
	} catch (error) {
		console.error("Create Conversation Error:", error?.message || "unknown");
		ctx.status = 500;
		ctx.body = { error: "Failed to create conversation" };
	}
};

/**
 * Generate proof for a tool execution (internal-only, gated by INTERNAL_PROOF_SECRET)
 * POST /api/agent/proof
 * Header: x-internal-proof-secret
 * Body: { toolName, args, result, paymentTx }
 */
const generateProof = async (ctx) => {
	const configuredSecret =
		typeof process.env.INTERNAL_PROOF_SECRET === "string"
			? process.env.INTERNAL_PROOF_SECRET.trim()
			: "";
	const providedSecret =
		typeof ctx.get === "function"
			? ctx.get("x-internal-proof-secret")
			: ctx.headers?.["x-internal-proof-secret"] || "";

	// Fail closed whenever INTERNAL_PROOF_SECRET is unset or does not match
	if (!configuredSecret || !timingSafeSecretEqual(providedSecret, configuredSecret)) {
		ctx.status = 403;
		ctx.body = { error: "Forbidden" };
		return;
	}

	try {
		const parsedBody = parseInput(proofRequestSchema, ctx.request.body || {});
		if (!parsedBody.ok) {
			ctx.status = 400;
			ctx.body = { error: "toolName, result, and paymentTx are required" };
			return;
		}

		const { toolName, args, result, paymentTx } = parsedBody.data;

		const { recordValidationProof } = require("../modules/agent.module");
		const proof = await recordValidationProof(toolName, args, result, paymentTx);

		if (proof) {
			ctx.body = { proof };
		} else {
			ctx.status = 500;
			ctx.body = { error: "Failed to generate proof" };
		}
	} catch (error) {
		console.error("Proof Generation Error:", error?.message || "unknown");
		ctx.status = 500;
		ctx.body = { error: "Failed to generate proof" };
	}
};

module.exports = {
	chat,
	getInfo,
	getAgentCard,
	listConversations,
	getHistory,
	updateConversation,
	deleteConversation,
	createConversation,
	generateProof,
};
