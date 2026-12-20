const fs = require("fs");
const path = require("path");
const { getStorageDir } = require("../utils/storageDir");
const { verifyCallerSession } = require("../utils/session-auth.util");
const {
	isSafeUploadFilename,
	verifyUploadSignature,
} = require("../utils/upload-security.util");

const EXTENSION_MIME_MAP = {
	".png": "image/png",
	".jpg": "image/jpeg",
	".jpeg": "image/jpeg",
	".webp": "image/webp",
};

const resolveSafeUploadFile = (baseDir, filename) => {
	const resolvedBase = path.resolve(baseDir);
	const candidate = path.resolve(resolvedBase, filename);
	if (!candidate.startsWith(resolvedBase + path.sep)) return null;
	try {
		if (!fs.existsSync(candidate)) return null;
		const stat = fs.lstatSync(candidate);
		if (stat.isSymbolicLink() || !stat.isFile()) return null;
		return candidate;
	} catch {
		return null;
	}
};

/**
 * Registers public, discovery, agent, and upload routes on a Router instance.
 *
 * @param {import("@koa/router").Router} router
 * @returns {import("@koa/router").Router}
 */
const registerUnprotectedRoutes = (router) => {
	// Public route test
	router.get("/public", (ctx) => {
		ctx.body = { message: "This is a public endpoint" };
	});

	require("./unprotected-routes")(router);

	// Serve Uploads — private KYC images gated by HMAC signed token (?exp=&sig=) or verified session
	router.get("/api/uploads/:filename", async (ctx) => {
		const { filename } = ctx.params;

		if (!isSafeUploadFilename(filename)) {
			ctx.status = 403;
			ctx.body = { error: "Invalid filename" };
			return;
		}

		const hasValidSig = verifyUploadSignature(filename, ctx.query.exp, ctx.query.sig);
		if (!hasValidSig) {
			const session = await verifyCallerSession(ctx);
			if (!session.authenticated) {
				ctx.status = 401;
				ctx.body = { error: "Authentication or valid signed token required" };
				return;
			}
		}

		const primaryDir = getStorageDir("uploads");
		const legacyDir = path.join(__dirname, "../../data/uploads");
		const filePath =
			resolveSafeUploadFile(primaryDir, filename) || resolveSafeUploadFile(legacyDir, filename);

		if (!filePath) {
			ctx.status = 404;
			ctx.body = { error: "File not found" };
			return;
		}

		const ext = path.extname(filename).toLowerCase();
		const contentType = EXTENSION_MIME_MAP[ext];
		if (!contentType) {
			ctx.status = 403;
			ctx.body = { error: "Unsupported file type" };
			return;
		}

		ctx.set("X-Content-Type-Options", "nosniff");
		ctx.set("Content-Security-Policy", "default-src 'none'; sandbox");
		ctx.set("Cache-Control", "private, no-store");
		ctx.type = contentType;
		ctx.body = fs.createReadStream(filePath);
	});

	return router;
};

module.exports = { registerUnprotectedRoutes };
