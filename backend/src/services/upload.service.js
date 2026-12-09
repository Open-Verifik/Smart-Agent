const crypto = require("crypto");
const { Readable } = require("stream");
const mongoose = require("mongoose");
const { getModels } = require("../db/mongo");

/**
 * Chat image storage in MongoDB GridFS. Files are never public: a URL is only
 * minted when an authenticated owner reads their conversation, and it is an
 * HMAC-signed link that expires in minutes.
 */

const DEFAULT_URL_TTL_SECONDS = 10 * 60;
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

const MAGIC = {
	"image/png": (b) => b.length > 8 && b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
	"image/jpeg": (b) => b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
	"image/gif": (b) => b.length > 6 && ["GIF87a", "GIF89a"].includes(b.subarray(0, 6).toString("latin1")),
	"image/webp": (b) => b.length > 12 && b.subarray(0, 4).toString("latin1") === "RIFF" && b.subarray(8, 12).toString("latin1") === "WEBP",
};

const getUrlKey = () => {
	const secret = String(process.env.AGENT_SESSION_SECRET || "");
	if (secret.length < 32) return null;
	return crypto.createHash("sha256").update(`upload-url:${secret}`).digest();
};

const urlTtlSeconds = () => {
	const value = Number(process.env.UPLOAD_URL_TTL_SECONDS);
	return Number.isFinite(value) && value >= 30 ? Math.min(value, 3600) : DEFAULT_URL_TTL_SECONDS;
};

const sign = (uploadId, expires) => {
	const key = getUrlKey();
	if (!key) return null;
	return crypto.createHmac("sha256", key).update(`${uploadId}.${expires}`).digest("base64url");
};

/** Relative signed link, or null when signing is not configured. */
const signedUrl = (uploadId, now = Date.now()) => {
	const expires = Math.floor(now / 1000) + urlTtlSeconds();
	const signature = sign(String(uploadId), expires);
	if (!signature) return null;
	return `/api/agent/uploads/${uploadId}?expires=${expires}&sig=${signature}`;
};

const verifySignature = (uploadId, expires, signature, now = Date.now()) => {
	const exp = Number(expires);
	if (!Number.isInteger(exp) || exp * 1000 < now) return false;
	const expected = sign(String(uploadId), exp);
	if (!expected || typeof signature !== "string") return false;
	const a = Buffer.from(expected);
	const b = Buffer.from(signature);
	return a.length === b.length && crypto.timingSafeEqual(a, b);
};

/**
 * @param {string} ownerId verified owner
 * @param {{ mimeType: string, data: string }[]} images base64 payloads (already size-checked)
 * @returns {Promise<string[]>} upload ids, same order, skipping rejects
 */
const saveImages = async (ownerId, images) => {
	const { Upload, bucket } = await getModels();
	const ids = [];
	for (const image of images || []) {
		const mimeType = String(image.mimeType || "").toLowerCase();
		if (!MAGIC[mimeType]) continue;
		const bytes = Buffer.from(String(image.data || ""), "base64");
		if (bytes.length === 0 || bytes.length > MAX_UPLOAD_BYTES || !MAGIC[mimeType](bytes)) continue;

		const gridFsId = new mongoose.Types.ObjectId();
		await new Promise((resolve, reject) => {
			const upload = bucket.openUploadStreamWithId(gridFsId, `${gridFsId}`, { contentType: mimeType });
			upload.once("error", reject);
			upload.once("finish", resolve);
			Readable.from([bytes]).pipe(upload);
		});
		const doc = await Upload.create({
			ownerId,
			mimeType,
			size: bytes.length,
			sha256: crypto.createHash("sha256").update(bytes).digest("hex"),
			gridFsId,
		});
		ids.push(String(doc._id));
	}
	return ids;
};

/** Open a stream for a signed link. Returns null for anything invalid. */
const openSigned = async ({ id, expires, sig }) => {
	if (!mongoose.isValidObjectId(id) || !verifySignature(id, expires, sig)) return null;
	const { Upload, bucket } = await getModels();
	const doc = await Upload.findById(id).lean();
	if (!doc) return null;
	return { mimeType: doc.mimeType, size: doc.size, stream: bucket.openDownloadStream(doc.gridFsId) };
};

/** Remove files that belong to a deleted conversation. */
const deleteForConversation = async (conversationId) => {
	const { Upload, bucket } = await getModels();
	const docs = await Upload.find({ conversationId }).lean();
	for (const doc of docs) {
		await bucket.delete(doc.gridFsId).catch(() => {});
	}
	await Upload.deleteMany({ conversationId });
};

const attachToConversation = async (uploadIds, conversationId, ownerId) => {
	if (!uploadIds.length) return;
	const { Upload } = await getModels();
	await Upload.updateMany({ _id: { $in: uploadIds }, ownerId }, { $set: { conversationId } });
};

module.exports = { saveImages, signedUrl, verifySignature, openSigned, deleteForConversation, attachToConversation, MAX_UPLOAD_BYTES };
