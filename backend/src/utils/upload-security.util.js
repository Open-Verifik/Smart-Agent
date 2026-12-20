const crypto = require("crypto");

/**
 * Upload validation (strict MIME + magic bytes) and short-lived HMAC URL signing
 * for private KYC image uploads served at `/api/uploads/:filename`.
 */

const ALLOWED_IMAGE_MIMES = new Set(["image/jpeg", "image/png", "image/webp"]);
const SAFE_UPLOAD_FILENAME_RE = /^[0-9]{10,16}_[0-9a-f]{8,64}\.(?:png|jpe?g|webp)$/i;
const DEFAULT_UPLOAD_TTL_SECONDS = Number(process.env.UPLOAD_URL_TTL_SECONDS) || 300;
const MAX_UPLOAD_TTL_SECONDS = 86400;

// Ephemeral fallback key when UPLOAD_SIGNING_SECRET is not configured in env.
// Never uses a static hardcoded secret.
const EPHEMERAL_FALLBACK_KEY = crypto.randomBytes(32).toString("hex");

const getSigningSecret = () => {
	const configured = typeof process.env.UPLOAD_SIGNING_SECRET === "string"
		? process.env.UPLOAD_SIGNING_SECRET.trim()
		: "";
	return configured || EPHEMERAL_FALLBACK_KEY;
};

/**
 * Inspect magic bytes of a decoded buffer to verify it is a real PNG, JPEG, or WebP.
 *
 * @param {Buffer} buffer
 * @returns {{ mimeType: "image/png"|"image/jpeg"|"image/webp", ext: "png"|"jpg"|"webp" } | null}
 */
const detectImageMagicBytes = (buffer) => {
	if (!Buffer.isBuffer(buffer) || buffer.length < 12) {
		// Allow minimal valid JPEG (>= 3 bytes) or PNG (>= 8 bytes) if tiny
		if (Buffer.isBuffer(buffer)) {
			if (
				buffer.length >= 8 &&
				buffer[0] === 0x89 &&
				buffer[1] === 0x50 &&
				buffer[2] === 0x4e &&
				buffer[3] === 0x47 &&
				buffer[4] === 0x0d &&
				buffer[5] === 0x0a &&
				buffer[6] === 0x1a &&
				buffer[7] === 0x0a
			) {
				return { mimeType: "image/png", ext: "png" };
			}
			if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
				return { mimeType: "image/jpeg", ext: "jpg" };
			}
		}
		return null;
	}

	// PNG: 89 50 4E 47 0D 0A 1A 0A
	if (
		buffer[0] === 0x89 &&
		buffer[1] === 0x50 &&
		buffer[2] === 0x4e &&
		buffer[3] === 0x47 &&
		buffer[4] === 0x0d &&
		buffer[5] === 0x0a &&
		buffer[6] === 0x1a &&
		buffer[7] === 0x0a
	) {
		return { mimeType: "image/png", ext: "png" };
	}

	// JPEG: FF D8 FF
	if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
		return { mimeType: "image/jpeg", ext: "jpg" };
	}

	// WebP: RIFF....WEBP
	if (
		buffer[0] === 0x52 &&
		buffer[1] === 0x49 &&
		buffer[2] === 0x46 &&
		buffer[3] === 0x46 &&
		buffer[8] === 0x57 &&
		buffer[9] === 0x45 &&
		buffer[10] === 0x42 &&
		buffer[11] === 0x50
	) {
		return { mimeType: "image/webp", ext: "webp" };
	}

	return null;
};

/**
 * Validate a base64 image data URL against the strict MIME allowlist AND magic bytes.
 *
 * @param {string} dataUrl
 * @returns {{ ok: true, mimeType: string, ext: string, base64: string, buffer: Buffer } | { ok: false, error: string }}
 */
const validateUploadedImageDataUrl = (dataUrl) => {
	if (typeof dataUrl !== "string") {
		return { ok: false, error: "Invalid image payload." };
	}

	const match = /^data:([A-Za-z0-9.+\/-]+);base64,([A-Za-z0-9+/=\s]+)$/.exec(dataUrl);
	if (!match) {
		return { ok: false, error: "Invalid image data URL." };
	}

	const declaredMime = match[1].toLowerCase() === "image/jpg" ? "image/jpeg" : match[1].toLowerCase();
	if (!ALLOWED_IMAGE_MIMES.has(declaredMime)) {
		return { ok: false, error: "Unsupported image type. Allowed: image/jpeg, image/png, image/webp." };
	}

	const cleanBase64 = match[2].replace(/\s+/g, "");
	const buffer = Buffer.from(cleanBase64, "base64");
	if (buffer.length === 0) {
		return { ok: false, error: "Empty image payload." };
	}

	const detected = detectImageMagicBytes(buffer);
	if (!detected || detected.mimeType !== declaredMime) {
		return { ok: false, error: "Image content does not match declared MIME type." };
	}

	return {
		ok: true,
		mimeType: detected.mimeType,
		ext: detected.ext,
		base64: cleanBase64,
		buffer,
	};
};

const isSafeUploadFilename = (filename) =>
	typeof filename === "string" && SAFE_UPLOAD_FILENAME_RE.test(filename);

const computeUploadSignature = (filename, expSeconds) =>
	crypto
		.createHmac("sha256", getSigningSecret())
		.update(`${filename}:${expSeconds}`, "utf8")
		.digest("hex");

/**
 * Build a short-lived HMAC-signed URL path for an uploaded image.
 *
 * @param {string} filename
 * @param {number} [ttlSeconds]
 * @returns {string}
 */
const signUploadUrl = (filename, ttlSeconds = DEFAULT_UPLOAD_TTL_SECONDS) => {
	const ttl = Math.max(1, Math.min(Number(ttlSeconds) || DEFAULT_UPLOAD_TTL_SECONDS, MAX_UPLOAD_TTL_SECONDS));
	const exp = Math.floor(Date.now() / 1000) + ttl;
	const sig = computeUploadSignature(filename, exp);
	return `/api/uploads/${filename}?exp=${exp}&sig=${sig}`;
};

/**
 * Verify `?exp=&sig=` parameters on `GET /api/uploads/:filename`.
 *
 * @param {string} filename
 * @param {string | number | undefined} expRaw
 * @param {string | undefined} sigRaw
 * @returns {boolean}
 */
const verifyUploadSignature = (filename, expRaw, sigRaw) => {
	if (!isSafeUploadFilename(filename)) return false;
	if (!expRaw || !sigRaw || typeof sigRaw !== "string") return false;
	if (!/^[0-9]+$/.test(String(expRaw))) return false;
	if (!/^[0-9a-f]{64}$/i.test(sigRaw)) return false;

	const exp = Number.parseInt(String(expRaw), 10);
	const now = Math.floor(Date.now() / 1000);
	if (!Number.isFinite(exp) || exp < now || exp > now + MAX_UPLOAD_TTL_SECONDS + 60) {
		return false;
	}

	const expected = computeUploadSignature(filename, exp);
	const providedBuf = Buffer.from(sigRaw.toLowerCase(), "hex");
	const expectedBuf = Buffer.from(expected, "hex");
	if (providedBuf.length !== expectedBuf.length) return false;
	return crypto.timingSafeEqual(providedBuf, expectedBuf);
};

module.exports = {
	ALLOWED_IMAGE_MIMES,
	SAFE_UPLOAD_FILENAME_RE,
	detectImageMagicBytes,
	validateUploadedImageDataUrl,
	isSafeUploadFilename,
	signUploadUrl,
	verifyUploadSignature,
};
