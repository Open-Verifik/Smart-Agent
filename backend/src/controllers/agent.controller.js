const AgentModule = require("../modules/agent.module");
const Conversations = require("../services/conversation.service");
const AgentAuth = require("../services/agent-auth");
const Uploads = require("../services/upload.service");
const { isMongoEnabled } = require("../db/mongo");
const { redactMessageForPersistence } = require("../utils/chat-response-redact.util");

/**
 * Handle chat request
 * POST /api/agent/chat
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { ensureStorageDir } = require("../utils/storageDir");

/**
 * Decodes the unverified payload claim from a Bearer JWT to derive a stable user owner ID
 * when explicit walletAddress/paymentWallet isn't supplied in Credits mode.
 * @param {string|null|undefined} token
 * @returns {string|null}
 */
const extractOwnerFromJwt = (token) => {
	if (!token || typeof token !== "string") return null;
	const raw = token.replace(/^Bearer\s+/i, "").trim();
	const parts = raw.split(".");
	if (parts.length < 2) return null;
	try {
		const payloadJson = Buffer.from(parts[1], "base64url").toString("utf8");
		const payload = JSON.parse(payloadJson);
		const candidate = payload?.sub || payload?._id || payload?.clientId || payload?.id || null;
		return candidate ? String(candidate) : null;
	} catch {
		return null;
	}
};

/**
 * Who is calling, in the shape the conversation service expects.
 * - Mongo mode: a verified identity (wallet session or validated Verifik token)
 *   or null. The walletAddress sent by the client is ignored.
 * - File mode (default): the legacy client-supplied wallet address.
 * @returns {Promise<{ caller: object|null, identity: object|null }>}
 */
const resolveCaller = async (ctx, legacyAddress) => {
	if (isMongoEnabled()) {
		const bodyToken = ctx.request && ctx.request.body && typeof ctx.request.body.userToken === "string" ? ctx.request.body.userToken : null;
		const identity = await AgentAuth.resolveIdentity(ctx, { fallbackBearer: bodyToken });
		return { identity, caller: identity ? { ownerId: identity.ownerId } : null };
	}
	return { identity: null, caller: { legacyAddress: legacyAddress || null } };
};

const sendUnauthenticated = (ctx) => {
	ctx.status = 401;
	ctx.body = { error: "Sign in required" };
};

const conversationErrorStatus = { not_found: 404, forbidden: 403 };

/**
 * Handle chat request
 * POST /api/agent/chat
 */
const chat = async (ctx) => {
	try {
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
		} = ctx.request.body;

		if (!message && (!images || images.length === 0) && !paymentTx) {
			ctx.status = 400;
			ctx.body = { error: "Message or image is required" };
			return;
		}

		// Mongo mode needs proof of who is asking; file mode keeps the legacy behaviour.
		const { caller, identity } = await resolveCaller(ctx, paymentWallet);
		if (isMongoEnabled() && !caller) {
			sendUnauthenticated(ctx);
			return;
		}

		let conversation = null;
		let history = [];

		if (conversationId) {
			const found = await Conversations.getForCaller(conversationId, caller);
			if (found.error === "forbidden") {
				ctx.status = 403;
				ctx.body = { error: "Unauthorized access to this conversation" };
				return;
			}
			if (found.conversation) {
				conversation = found.conversation;
				history = conversation.messages;
			} else if (isMongoEnabled()) {
				// Unknown id or someone else's conversation: indistinguishable on purpose.
				ctx.status = 404;
				ctx.body = { error: "Conversation not found" };
				return;
			}
		}

		// Process Images if any
		let processedImages = [];
		if (images && Array.isArray(images)) {
			processedImages = images
				.map((imgBase64) => {
					// imgBase64 might be "data:image/png;base64,..."
					// We want to extract the base64 part for saving, but might keep full string for Gemini?
					// Gemini expects base64 string without header in 'inlineData'.
					const matches = imgBase64.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);

					if (matches && matches.length === 3) {
						const mimeType = matches[1];
						const data = matches[2];

						if (isMongoEnabled()) {
							// Stored in GridFS after the loop; no public file path exists.
							return { mimeType, data, url: null };
						}

						// Save to disk for persistence (file mode)
						const filename = `${Date.now()}_${crypto.randomBytes(4).toString("hex")}.${mimeType.split("/")[1]}`;
						const uploadDir = ensureStorageDir("uploads");
						if (uploadDir) {
							try {
								fs.writeFileSync(path.join(uploadDir, filename), Buffer.from(data, "base64"));
							} catch (writeErr) {
								console.warn("[AgentController] Failed to persist upload:", writeErr.message);
							}
						}

						return {
							mimeType,
							data, // Base64 for Gemini
							url: `/api/uploads/${filename}`, // For frontend/history
						};
					}
					return null;
				})
				.filter((i) => i !== null);
		}

		const headerToken = ctx.headers?.authorization ? String(ctx.headers.authorization).replace(/^Bearer\s+/i, "").trim() : null;
		const effectiveToken = userToken || headerToken || null;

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
			paymentChainId,
			{
				agentContext: {
					agentSession: identity && identity.source === "wallet-session" ? String(ctx.headers["x-agent-session"]) : null,
					expectedPayer: identity && identity.wallet ? identity.wallet : null,
				},
			},
		);

		if (response && response.paymentRejected) {
			ctx.status = response.httpStatus || 402;
			ctx.body = { error: response.error || "Payment rejected" };
			return;
		}

		// Now we persist
		// 1. System Message (Payment Confirmation) - if paymentTx exists
		let messagesToSave = [];

		if (paymentTx) {
			messagesToSave.push({
				role: "system",
				content: `Payment sent! TX: ${paymentTx}. Confirmed.`,
			});
		}

		// 2. User Message
		let storedImageRefs = processedImages.map((img) => img.url); // Store URLs in history, not base64
		if (isMongoEnabled() && processedImages.length) {
			storedImageRefs = await Uploads.saveImages(caller.ownerId, processedImages);
		}
		const userMsg = {
			role: "user",
			content: message || "", // Ensure content is never undefined
			images: storedImageRefs,
		};
		messagesToSave.push(userMsg);

		// 3. Assistant Message (response) — persist without large base64 blobs
		const assistantMsg = redactMessageForPersistence(response);
		messagesToSave.push(assistantMsg);

		if (conversation) {
			await Conversations.appendMessages(conversationId, caller, messagesToSave);
			if (isMongoEnabled()) await Uploads.attachToConversation(storedImageRefs, conversationId, caller.ownerId);
			ctx.body = { ...response, conversationId: conversationId };
		} else {
			const owner = isMongoEnabled() ? caller : { legacyAddress: paymentWallet || extractOwnerFromJwt(effectiveToken) || null };
			conversation = await Conversations.create(owner, message || "Image Analysis");
			await Conversations.appendMessages(conversation.id, caller || { legacyAddress: null }, messagesToSave);
			if (isMongoEnabled()) await Uploads.attachToConversation(storedImageRefs, conversation.id, caller.ownerId);
			ctx.body = { ...response, conversationId: conversation.id };
		}
	} catch (error) {
		console.error("Agent Controller Error:", error.message);
		if (error.status === 503) {
			ctx.status = 503;
			ctx.body = { error: "Assistant temporarily unavailable" };
			return;
		}
		ctx.status = 500;
		ctx.body = { error: error.message };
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
		console.error("Agent Info Controller Error:", error);
		ctx.status = 500;
		ctx.body = { error: error.message };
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
		console.error("Agent Card Controller Error:", error);
		ctx.status = 500;
		ctx.body = { error: error.message };
	}
};

/**
 * GET /api/agent/conversations
 * File mode: ?walletAddress=0x... (legacy). Mongo mode: identity from the session / token.
 */
const listConversations = async (ctx) => {
	try {
		const { caller } = await resolveCaller(ctx, ctx.query.walletAddress);
		if (!caller) return sendUnauthenticated(ctx);
		ctx.body = await Conversations.list(caller);
	} catch (error) {
		console.error("List conversations error:", error && error.message ? error.message : "unknown");
		ctx.status = 500;
		ctx.body = { error: "Failed to load conversations" };
	}
};

/**
 * GET /api/agent/history/:conversationId
 */
const getHistory = async (ctx) => {
	try {
		const { caller } = await resolveCaller(ctx, ctx.query.walletAddress);
		if (!caller) return sendUnauthenticated(ctx);
		const found = await Conversations.getForCaller(ctx.params.conversationId, caller);
		if (found.error) {
			ctx.status = conversationErrorStatus[found.error] || 404;
			ctx.body = { error: found.error === "forbidden" ? "Unauthorized access to this conversation" : "Conversation not found" };
			return;
		}
		ctx.body = found.conversation;
	} catch (error) {
		console.error("Get history error:", error && error.message ? error.message : "unknown");
		ctx.status = 500;
		ctx.body = { error: "Failed to load conversation" };
	}
};

/**
 * PATCH /api/agent/conversations/:conversationId
 * Body: { title }
 */
const updateConversation = async (ctx) => {
	try {
		const { conversationId } = ctx.params;
		const { title, walletAddress } = ctx.request.body || {};

		if (!title || typeof title !== "string") {
			ctx.status = 400;
			ctx.body = { error: "Title is required" };
			return;
		}

		const { caller } = await resolveCaller(ctx, walletAddress);
		if (!caller) return sendUnauthenticated(ctx);

		const found = await Conversations.getForCaller(conversationId, caller);
		if (found.error) {
			ctx.status = conversationErrorStatus[found.error] || 404;
			ctx.body = { error: found.error === "forbidden" ? "Unauthorized modification" : "Conversation not found" };
			return;
		}

		ctx.body = await Conversations.updateTitle(conversationId, caller, title);
	} catch (error) {
		console.error("Update conversation error:", error && error.message ? error.message : "unknown");
		ctx.status = error && error.status === 404 ? 404 : 500;
		ctx.body = { error: ctx.status === 404 ? "Conversation not found" : "Failed to update conversation" };
	}
};

/**
 * DELETE /api/agent/conversations/:conversationId
 */
const deleteConversation = async (ctx) => {
	try {
		const { conversationId } = ctx.params;
		const { caller } = await resolveCaller(ctx, ctx.query.walletAddress);
		if (!caller) return sendUnauthenticated(ctx);

		const found = await Conversations.getForCaller(conversationId, caller);
		if (found.error === "forbidden") {
			ctx.status = 403;
			ctx.body = { error: "Unauthorized deletion" };
			return;
		}
		if (found.error && isMongoEnabled()) {
			ctx.status = 404;
			ctx.body = { error: "Conversation not found" };
			return;
		}

		await Conversations.remove(conversationId, caller);
		ctx.body = { success: true };
	} catch (error) {
		console.error("Delete conversation error:", error && error.message ? error.message : "unknown");
		ctx.status = 500;
		ctx.body = { error: "Failed to delete conversation" };
	}
};

/**
 * POST /api/agent/conversations
 * File mode: owner from body walletAddress or JWT (legacy). Mongo mode: verified identity only.
 */
const createConversation = async (ctx) => {
	try {
		const { walletAddress, mode } = ctx.request.body || {};
		let legacyOwner = null;
		if (!isMongoEnabled()) {
			const headerToken = ctx.headers?.authorization ? String(ctx.headers.authorization).replace(/^Bearer\s+/i, "").trim() : null;
			if ((mode === "x402" || mode === "credits" || !mode) && walletAddress) legacyOwner = walletAddress;
			if (!legacyOwner) legacyOwner = extractOwnerFromJwt(headerToken);
		}
		const { caller } = await resolveCaller(ctx, legacyOwner);
		if (!caller) return sendUnauthenticated(ctx);
		ctx.body = await Conversations.create(caller, "");
	} catch (error) {
		console.error("Create conversation error:", error && error.message ? error.message : "unknown");
		ctx.status = 500;
		ctx.body = { error: "Failed to create conversation" };
	}
};

/**
 * POST /api/agent/auth/challenge  Body: { address }
 * Returns a message for the wallet to sign (Mongo mode only).
 */
const authChallenge = async (ctx) => {
	if (!isMongoEnabled() || !AgentAuth.isAuthConfigured()) {
		ctx.status = 404;
		ctx.body = { error: "Not found" };
		return;
	}
	try {
		ctx.body = await AgentAuth.createChallenge((ctx.request.body || {}).address);
	} catch (error) {
		ctx.status = error && error.status === 400 ? 400 : 500;
		ctx.body = { error: ctx.status === 400 ? "Invalid wallet address" : "Could not create challenge" };
	}
};

/**
 * POST /api/agent/auth/verify  Body: { nonce, signature }
 * Exchanges a signed challenge for a short-lived session token.
 */
const authVerify = async (ctx) => {
	if (!isMongoEnabled() || !AgentAuth.isAuthConfigured()) {
		ctx.status = 404;
		ctx.body = { error: "Not found" };
		return;
	}
	try {
		const { nonce, signature } = ctx.request.body || {};
		const session = await AgentAuth.verifyChallenge({ nonce, signature });
		ctx.body = { token: session.token, expiresIn: session.expiresIn, wallet: session.ownerId.slice("wallet:".length) };
	} catch (error) {
		ctx.status = error && error.status ? error.status : 500;
		ctx.body = { error: ctx.status === 401 ? "Invalid or expired signature" : "Sign-in failed" };
	}
};

/**
 * GET /api/agent/uploads/:id?expires=&sig=
 * Serves a chat image only for a valid, unexpired signed link.
 */
const getUpload = async (ctx) => {
	if (!isMongoEnabled()) {
		ctx.status = 404;
		return;
	}
	try {
		const file = await Uploads.openSigned({ id: ctx.params.id, expires: ctx.query.expires, sig: ctx.query.sig });
		if (!file) {
			ctx.status = 404;
			return;
		}
		ctx.type = file.mimeType;
		ctx.set("Content-Length", String(file.size));
		ctx.set("X-Content-Type-Options", "nosniff");
		ctx.set("Cache-Control", "private, max-age=300");
		ctx.body = file.stream;
	} catch (error) {
		console.error("Upload read error:", error && error.message ? error.message : "unknown");
		ctx.status = 404;
	}
};

/**
 * Generate proof for a tool execution
 * POST /api/agent/proof
 * Body: { toolName, args, result, paymentTx }
 */
const generateProof = async (ctx) => {
	try {
		const { toolName, args, result, paymentTx } = ctx.request.body;

		if (!toolName || !result || !paymentTx) {
			ctx.status = 400;
			ctx.body = { error: "toolName, result, and paymentTx are required" };
			return;
		}

		// Use the recordValidationProof function from agent module
		const { recordValidationProof } = require("../modules/agent.module");

		const proof = await recordValidationProof(toolName, args, result, paymentTx);

		if (proof) {
			ctx.body = { proof };
		} else {
			ctx.status = 500;
			ctx.body = { error: "Failed to generate proof" };
		}
	} catch (error) {
		console.error("Proof Generation Error:", error);
		ctx.status = 500;
		ctx.body = { error: error.message };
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
	authChallenge,
	authVerify,
	getUpload,
	generateProof,
};
