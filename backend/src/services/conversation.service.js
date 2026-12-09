const mongoose = require("mongoose");
const FileRepository = require("../repositories/conversation.repository");
const { getModels, isMongoEnabled } = require("../db/mongo");
const { LIMITS } = require("../db/models");
const Uploads = require("./upload.service");

/**
 * Conversation storage facade used by the agent controller.
 *
 * - Mongo mode (`SMART_AGENT_MONGODB_URI` set): documents in `chat_conversations`,
 *   scoped by a verified `ownerId`; every read and write filters on it.
 * - File mode (default): the previous JSON-file behaviour, plus id validation.
 *
 * `caller` is `{ ownerId }` in Mongo mode and `{ legacyAddress }` in file mode.
 * Results use one shape in both modes: `{ id, title, created_at, updated_at,
 * owner_address, messages }`.
 */

const ALLOWED_MESSAGE_KEYS = ["role", "content", "tool_call", "data", "payment_required", "rag_context"];

const toStoredMessage = (message) => {
	const stored = {};
	for (const key of ALLOWED_MESSAGE_KEYS) {
		if (message[key] !== undefined) stored[key] = message[key];
	}
	if (typeof stored.content !== "string") stored.content = stored.content == null ? "" : String(stored.content);
	stored.content = stored.content.slice(0, LIMITS.MAX_MESSAGE_CONTENT);
	stored.images = Array.isArray(message.images)
		? message.images.filter((id) => mongoose.isValidObjectId(id)).map((id) => new mongoose.Types.ObjectId(String(id)))
		: [];
	stored.createdAt = new Date();
	return stored;
};

const toApiMessage = (message) => {
	const { createdAt, images, ...rest } = message;
	const urls = (images || []).map((id) => Uploads.signedUrl(id)).filter(Boolean);
	return { ...rest, ...(urls.length ? { images: urls } : { images: [] }), created_at: createdAt ? new Date(createdAt).toISOString() : undefined };
};

const toApiConversation = (doc, { withMessages = true } = {}) => ({
	id: String(doc._id),
	title: doc.title,
	created_at: doc.createdAt ? new Date(doc.createdAt).toISOString() : undefined,
	updated_at: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : undefined,
	owner_address: doc.ownerId,
	...(withMessages ? { messages: (doc.messages || []).map(toApiMessage) } : {}),
});

const makeTitle = (initialMessage) => {
	let title = "New Chat";
	if (initialMessage) {
		title = String(initialMessage).substring(0, 30);
		if (String(initialMessage).length > 30) title += "...";
	}
	return title;
};

const sameLegacyOwner = (conversation, caller) =>
	!conversation.owner_address ||
	(Boolean(caller && caller.legacyAddress) && conversation.owner_address.toLowerCase() === String(caller.legacyAddress).toLowerCase());

/**
 * @returns {Promise<{ conversation?: object, error?: "not_found"|"forbidden" }>}
 */
const getForCaller = async (id, caller) => {
	if (isMongoEnabled()) {
		if (!caller || !caller.ownerId || !mongoose.isValidObjectId(id)) return { error: "not_found" };
		const { Conversation } = await getModels();
		const doc = await Conversation.findOne({ _id: id, ownerId: caller.ownerId }).lean();
		// Someone else's id looks exactly like a missing one.
		return doc ? { conversation: toApiConversation(doc) } : { error: "not_found" };
	}
	const conversation = FileRepository.get(id);
	if (!conversation) return { error: "not_found" };
	if (!sameLegacyOwner(conversation, caller)) return { error: "forbidden" };
	return { conversation };
};

const create = async (caller, initialMessage = "") => {
	if (isMongoEnabled()) {
		if (!caller || !caller.ownerId) throw Object.assign(new Error("Authentication required"), { status: 401 });
		const { Conversation } = await getModels();
		const doc = await Conversation.create({ ownerId: caller.ownerId, title: makeTitle(initialMessage), messages: [] });
		return toApiConversation(doc.toObject());
	}
	return FileRepository.create((caller && caller.legacyAddress) || null, initialMessage);
};

const list = async (caller) => {
	if (isMongoEnabled()) {
		if (!caller || !caller.ownerId) return [];
		const { Conversation } = await getModels();
		const docs = await Conversation.find({ ownerId: caller.ownerId }, { title: 1, updatedAt: 1 }).sort({ updatedAt: -1 }).limit(200).lean();
		return docs.map((doc) => ({ id: String(doc._id), title: doc.title, updated_at: new Date(doc.updatedAt).toISOString() }));
	}
	return FileRepository.list((caller && caller.legacyAddress) || null);
};

/** Append after the caller's ownership was checked; Mongo also re-checks it atomically. */
const appendMessages = async (id, caller, messages) => {
	if (isMongoEnabled()) {
		const { Conversation } = await getModels();
		const result = await Conversation.updateOne(
			{ _id: id, ownerId: caller.ownerId },
			{
				$push: { messages: { $each: messages.map(toStoredMessage), $slice: -LIMITS.MAX_MESSAGES_PER_CONVERSATION } },
				$set: { updatedAt: new Date(), expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000) },
			},
		);
		if (!result.matchedCount) throw Object.assign(new Error("Conversation not found"), { status: 404 });
		return;
	}
	FileRepository.appendMessages(id, messages);
};

const updateTitle = async (id, caller, title) => {
	if (isMongoEnabled()) {
		const { Conversation } = await getModels();
		const doc = await Conversation.findOneAndUpdate(
			{ _id: id, ownerId: caller.ownerId },
			{ $set: { title: String(title).trim().slice(0, LIMITS.MAX_TITLE) } },
			{ new: true, runValidators: true },
		).lean();
		if (!doc) throw Object.assign(new Error("Conversation not found"), { status: 404 });
		return toApiConversation(doc, { withMessages: false });
	}
	return FileRepository.updateTitle(id, title);
};

const remove = async (id, caller) => {
	if (isMongoEnabled()) {
		const { Conversation } = await getModels();
		const doc = await Conversation.findOneAndDelete({ _id: id, ownerId: caller.ownerId }).lean();
		if (doc) await Uploads.deleteForConversation(doc._id);
		return;
	}
	FileRepository.delete(id);
};

module.exports = { getForCaller, create, list, appendMessages, updateTitle, remove, toStoredMessage, toApiMessage };
