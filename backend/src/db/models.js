const mongoose = require("mongoose");

const { Schema } = mongoose;

const TX_HASH_RE = /^0x[0-9a-f]{64}$/;
const WALLET_OWNER_RE = /^wallet:0x[0-9a-f]{40}$/;
const USER_OWNER_RE = /^user:[A-Za-z0-9_.:-]{1,128}$/;
const OWNER_ID_RE = (value) => WALLET_OWNER_RE.test(value) || USER_OWNER_RE.test(value);

const DAY_MS = 24 * 60 * 60 * 1000;
const MESSAGE_ROLES = ["user", "assistant", "system"];
const IMAGE_MIME = ["image/png", "image/jpeg", "image/webp", "image/gif"];

const MAX_MESSAGE_CONTENT = 20000;
const MAX_MESSAGES_PER_CONVERSATION = 400;
const MAX_TITLE = 80;

/**
 * Spent x402 payments. The unique {chainId, txHash} index makes the claim
 * atomic across every serverless instance: a duplicate-key error means replay.
 * `expiresAt` drives a TTL index and must stay well above the maximum payment
 * age so an expired record can never make an old payment valid again.
 */
const processedTxSchema = new Schema(
	{
		chainId: { type: Number, required: true, min: 1 },
		txHash: { type: String, required: true, lowercase: true, trim: true, match: TX_HASH_RE },
		claimId: { type: String, required: true },
		payer: { type: String, lowercase: true, trim: true, default: null },
		priceUsd: { type: Number, min: 0, default: null },
		toolPath: { type: String, maxlength: 200, default: null },
		blockTimestamp: { type: Date, default: null },
		claimedAt: { type: Date, required: true, default: Date.now },
		expiresAt: { type: Date, required: true, default: () => new Date(Date.now() + 14 * DAY_MS) },
	},
	{ collection: "x402_processed_txs", versionKey: false },
);
processedTxSchema.index({ chainId: 1, txHash: 1 }, { unique: true, name: "uniq_chain_tx" });
processedTxSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0, name: "ttl_expires" });

const messageSchema = new Schema(
	{
		role: { type: String, enum: MESSAGE_ROLES, required: true },
		content: { type: String, default: "", maxlength: MAX_MESSAGE_CONTENT },
		/** Upload ids only, never URLs; signed URLs are minted when a conversation is read. */
		images: { type: [{ type: Schema.Types.ObjectId, ref: "ChatUpload" }], default: [] },
		tool_call: { type: Schema.Types.Mixed, default: undefined },
		data: { type: Schema.Types.Mixed, default: undefined },
		payment_required: { type: Schema.Types.Mixed, default: undefined },
		rag_context: { type: Schema.Types.Mixed, default: undefined },
		createdAt: { type: Date, default: Date.now },
	},
	{ _id: false, minimize: false },
);

/**
 * Chat conversations. `ownerId` is always a verified identity
 * (`wallet:0x…` from a signed session or `user:<id>` from a validated
 * Verifik token); a conversation without a verified owner is never stored.
 */
const conversationSchema = new Schema(
	{
		ownerId: { type: String, required: true, validate: { validator: OWNER_ID_RE, message: "invalid ownerId" } },
		title: { type: String, trim: true, maxlength: MAX_TITLE, default: "New Chat" },
		messages: {
			type: [messageSchema],
			default: [],
			validate: { validator: (list) => list.length <= MAX_MESSAGES_PER_CONVERSATION, message: "too many messages" },
		},
		expiresAt: { type: Date, default: () => new Date(Date.now() + 90 * DAY_MS) },
	},
	{ collection: "chat_conversations", timestamps: true, versionKey: false, minimize: false },
);
conversationSchema.index({ ownerId: 1, updatedAt: -1 }, { name: "owner_updated" });
conversationSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0, name: "ttl_expires" });

/** Metadata for an uploaded chat image; the bytes live in GridFS (`gridFsId`). */
const uploadSchema = new Schema(
	{
		ownerId: { type: String, required: true, validate: { validator: OWNER_ID_RE, message: "invalid ownerId" } },
		conversationId: { type: Schema.Types.ObjectId, ref: "ChatConversation", default: null },
		mimeType: { type: String, enum: IMAGE_MIME, required: true },
		size: { type: Number, required: true, min: 1, max: 5 * 1024 * 1024 },
		sha256: { type: String, required: true, match: /^[0-9a-f]{64}$/ },
		gridFsId: { type: Schema.Types.ObjectId, required: true },
		expiresAt: { type: Date, required: true, default: () => new Date(Date.now() + 30 * DAY_MS) },
	},
	{ collection: "chat_uploads", timestamps: { createdAt: true, updatedAt: false }, versionKey: false },
);
uploadSchema.index({ ownerId: 1, createdAt: -1 }, { name: "owner_created" });
uploadSchema.index({ conversationId: 1 }, { name: "by_conversation" });
uploadSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0, name: "ttl_expires" });

/** One-time wallet sign-in challenges. Single use, short lived. */
const authNonceSchema = new Schema(
	{
		nonce: { type: String, required: true },
		address: { type: String, required: true, lowercase: true, match: /^0x[0-9a-f]{40}$/ },
		message: { type: String, required: true, maxlength: 1000 },
		usedAt: { type: Date, default: null },
		expiresAt: { type: Date, required: true },
	},
	{ collection: "agent_auth_nonces", timestamps: { createdAt: true, updatedAt: false }, versionKey: false },
);
authNonceSchema.index({ nonce: 1 }, { unique: true, name: "uniq_nonce" });
authNonceSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0, name: "ttl_expires" });

/**
 * @param {import("mongoose").Connection} connection
 */
const registerModels = (connection) => {
	const ProcessedTx = connection.model("X402ProcessedTx", processedTxSchema);
	const Conversation = connection.model("ChatConversation", conversationSchema);
	const Upload = connection.model("ChatUpload", uploadSchema);
	const AuthNonce = connection.model("AgentAuthNonce", authNonceSchema);
	const bucket = new mongoose.mongo.GridFSBucket(connection.db, { bucketName: "chat_uploads_files" });
	return { ProcessedTx, Conversation, Upload, AuthNonce, bucket, connection, byName: { ProcessedTx, Conversation, Upload, AuthNonce } };
};

module.exports = {
	registerModels,
	schemas: { processedTxSchema, conversationSchema, uploadSchema, authNonceSchema, messageSchema },
	LIMITS: { MAX_MESSAGE_CONTENT, MAX_MESSAGES_PER_CONVERSATION, MAX_TITLE },
	OWNER_ID_RE,
};
