const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { getStorageDir, ensureStorageDir } = require("../utils/storageDir");

const DATA_DIR = getStorageDir("conversations");
const UUID_V4_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const isValidConversationId = (id) => typeof id === "string" && UUID_V4_RE.test(id);

const resolveSafePath = (id, baseDir = DATA_DIR) => {
	if (!isValidConversationId(id)) return null;
	const resolvedBase = path.resolve(baseDir);
	const resolvedTarget = path.resolve(resolvedBase, `${id}.json`);
	if (!resolvedTarget.startsWith(resolvedBase + path.sep)) {
		return null;
	}
	return resolvedTarget;
};

class ConversationRepository {
	static isValidId(id) {
		return isValidConversationId(id);
	}

	/**
	 * Create a new conversation
	 * @param {string} ownerAddress - Verified owner identifier of the user
	 * @param {string} initialMessage - First message content to generate title
	 * @returns {Object} The new conversation object
	 */
	static create(ownerAddress = null, initialMessage = "") {
		const id = crypto.randomUUID();
		const now = new Date().toISOString();

		let title = "New Chat";
		if (initialMessage) {
			title = String(initialMessage).substring(0, 30);
			if (String(initialMessage).length > 30) title += "...";
		}

		const conversation = {
			id,
			title,
			created_at: now,
			updated_at: now,
			owner_address: ownerAddress,
			messages: [],
		};

		this.save(conversation);
		return conversation;
	}

	/**
	 * Get a conversation by ID
	 * @param {string} id
	 * @returns {Object|null}
	 */
	static get(id) {
		const filePath = resolveSafePath(id, DATA_DIR);
		if (!filePath || !fs.existsSync(filePath)) return null;

		try {
			const stat = fs.lstatSync(filePath);
			if (stat.isSymbolicLink() || !stat.isFile()) return null;
			const data = fs.readFileSync(filePath, "utf8");
			return JSON.parse(data);
		} catch (error) {
			console.error(`Error reading conversation ${id}:`, error.message);
			return null;
		}
	}

	/**
	 * Save/Update a conversation
	 * @param {Object} conversation
	 */
	static save(conversation) {
		if (!conversation || !isValidConversationId(conversation.id)) {
			throw new Error("Invalid conversation ID");
		}
		const dir = ensureStorageDir("conversations") || DATA_DIR;
		const filePath = resolveSafePath(conversation.id, dir);
		if (!filePath) {
			throw new Error("Invalid conversation path");
		}
		const tmpPath = `${filePath}.${process.pid}.${crypto.randomBytes(4).toString("hex")}.tmp`;
		fs.writeFileSync(tmpPath, JSON.stringify(conversation, null, 2), { mode: 0o600 });
		fs.renameSync(tmpPath, filePath);
	}

	/**
	 * List conversations strictly filtered by verified owner
	 * @param {string} ownerAddress
	 * @returns {Array} List of summaries {id, title, updated_at}
	 */
	static list(ownerAddress = null) {
		// SECURITY: Do not list conversations if no owner is provided.
		if (!ownerAddress || typeof ownerAddress !== "string") return [];
		if (!fs.existsSync(DATA_DIR)) return [];
		const resolvedBase = path.resolve(DATA_DIR);
		const files = fs.readdirSync(resolvedBase);
		const conversations = [];

		for (const file of files) {
			if (!file.endsWith(".json")) continue;
			const id = file.slice(0, -5);
			const filePath = resolveSafePath(id, resolvedBase);
			if (!filePath) continue;

			try {
				const stat = fs.lstatSync(filePath);
				if (stat.isSymbolicLink() || !stat.isFile()) continue;
				const content = fs.readFileSync(filePath, "utf8");
				const data = JSON.parse(content);

				if (data.owner_address && data.owner_address.toLowerCase() === ownerAddress.toLowerCase()) {
					conversations.push({
						id: data.id,
						title: data.title,
						updated_at: data.updated_at,
					});
				}
			} catch {
				console.warn(`Skipping corrupt conversation file ${file}`);
			}
		}

		return conversations.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
	}

	/**
	 * Append messages to a conversation
	 * @param {string} id
	 * @param {Array} newMessages
	 * @returns {Object} Updated conversation
	 */
	static appendMessages(id, newMessages) {
		if (!resolveSafePath(id, DATA_DIR)) {
			throw new Error("Conversation not found");
		}
		const conversation = this.get(id);
		if (!conversation) throw new Error("Conversation not found");

		conversation.messages.push(...newMessages);
		conversation.updated_at = new Date().toISOString();

		this.save(conversation);
		return conversation;
	}

	/**
	 * Update conversation title
	 * @param {string} id
	 * @param {string} title
	 */
	static updateTitle(id, title) {
		if (!resolveSafePath(id, DATA_DIR)) {
			throw new Error("Conversation not found");
		}
		const conversation = this.get(id);
		if (!conversation) throw new Error("Conversation not found");

		conversation.title = title;
		conversation.updated_at = new Date().toISOString();
		this.save(conversation);
		return conversation;
	}

	/**
	 * Delete a conversation
	 * @param {string} id
	 * @returns {boolean}
	 */
	static delete(id) {
		const filePath = resolveSafePath(id, DATA_DIR);
		if (!filePath || !fs.existsSync(filePath)) return false;

		const stat = fs.lstatSync(filePath);
		if (stat.isSymbolicLink() || !stat.isFile()) return false;

		fs.unlinkSync(filePath);
		return true;
	}

	/**
	 * Cleanup old conversations
	 * @param {number} daysOld
	 */
	static cleanup(daysOld = 30) {
		if (!fs.existsSync(DATA_DIR)) return;
		const resolvedBase = path.resolve(DATA_DIR);
		const files = fs.readdirSync(resolvedBase);
		const threshold = new Date();
		threshold.setDate(threshold.getDate() - daysOld);

		for (const file of files) {
			if (!file.endsWith(".json")) continue;
			const id = file.slice(0, -5);
			const filePath = resolveSafePath(id, resolvedBase);
			if (!filePath) continue;

			try {
				const stat = fs.lstatSync(filePath);
				if (stat.isSymbolicLink() || !stat.isFile()) continue;
				const content = fs.readFileSync(filePath, "utf8");
				const data = JSON.parse(content);

				const lastUpdated = new Date(data.updated_at);
				if (lastUpdated < threshold) {
					fs.unlinkSync(filePath);
				}
			} catch (err) {
				console.warn(`[Cleanup] Error processing ${file}:`, err.message);
			}
		}
	}
}

module.exports = ConversationRepository;
