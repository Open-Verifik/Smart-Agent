const axios = require("axios");
const path = require("path");
const fs = require("fs");
const jwt = require("jsonwebtoken");
const config = require("../config");

// Configuration
const MODELS = {
	FLASH: "gemini-3.5-flash-lite",
	PRO: "gemini-pro-latest",
};

// GEMINI_MODEL overrides the default model when set, so a retired model
// can be swapped without a code change.
const getDefaultModel = () => {
	const override = typeof process.env.GEMINI_MODEL === "string" ? process.env.GEMINI_MODEL.trim() : "";
	return override || MODELS.FLASH;
};
const API_VERSION = "v1beta";

// Cache for access token (valid for 1 hour)
let tokenCache = {
	token: null,
	expiresAt: 0,
};

const summarizeAxiosError = (error) => {
	const status = error?.response?.status;
	if (status) return `HTTP ${status}`;
	if (error?.code) return String(error.code);
	return "request failed";
};

/**
 * Get access token using service account credentials.
 * Sends `grant_type` and `assertion` in an `application/x-www-form-urlencoded`
 * POST body (never in URL query params) and redacts raw axios errors from logs.
 */
const getServiceAccountToken = async () => {
	try {
		const now = Date.now();
		if (tokenCache.token && tokenCache.expiresAt > now + 5 * 60 * 1000) {
			return tokenCache.token;
		}

		let keyFile;
		if (config.google.keyFilePath) {
			const pathsToTry = [
				config.google.keyFilePath,
				path.resolve(__dirname, "../../", config.google.keyFilePath),
				path.resolve(process.cwd(), config.google.keyFilePath),
				path.resolve(config.google.keyFilePath),
			];

			let foundPath = null;
			for (const tryPath of pathsToTry) {
				if (fs.existsSync(tryPath)) {
					foundPath = tryPath;
					break;
				}
			}

			if (foundPath) {
				keyFile = JSON.parse(fs.readFileSync(foundPath, "utf8"));
			} else {
				try {
					keyFile = JSON.parse(config.google.keyFilePath);
				} catch {
					throw new Error("Google service account credentials could not be loaded.");
				}
			}
		} else {
			throw new Error("Google service account credentials are not configured.");
		}

		const nowSeconds = Math.floor(now / 1000);
		const jwtPayload = {
			iss: keyFile.client_email,
			sub: keyFile.client_email,
			aud: "https://oauth2.googleapis.com/token",
			iat: nowSeconds,
			exp: nowSeconds + 3600,
			scope: "https://www.googleapis.com/auth/generative-language",
		};

		const signedJWT = jwt.sign(jwtPayload, keyFile.private_key, { algorithm: "RS256" });

		const formBody = new URLSearchParams({
			grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
			assertion: signedJWT,
		}).toString();

		const tokenResponse = await axios.post("https://oauth2.googleapis.com/token", formBody, {
			headers: {
				"Content-Type": "application/x-www-form-urlencoded",
			},
			timeout: 15000,
			maxRedirects: 0,
		});

		const accessToken = tokenResponse.data.access_token;
		const expiresIn = tokenResponse.data.expires_in || 3600;

		tokenCache = {
			token: accessToken,
			expiresAt: now + expiresIn * 1000,
		};

		return accessToken;
	} catch (error) {
		console.error("[Gemini] Service account authentication failed:", summarizeAxiosError(error));
		throw new Error("Failed to authenticate with Google service account");
	}
};

const createGeminiHeaders = (accessToken) => ({
	"Content-Type": "application/json",
	Authorization: `Bearer ${accessToken}`,
});

/**
 * Auth headers for generativelanguage calls.
 * An API key is sent as x-goog-api-key. Otherwise a service-account bearer is used.
 * The key is never placed in the URL.
 * @returns {Promise<Record<string, string>>}
 */
const getGeminiAuthHeaders = async () => {
	const key = String(config.google?.apiKey || "").trim();
	if (key) {
		return {
			"Content-Type": "application/json",
			"x-goog-api-key": key,
		};
	}
	return createGeminiHeaders(await getServiceAccountToken());
};

const listAvailableModels = async () => {
	try {
		const headers = await getGeminiAuthHeaders();
		const listUrl = `https://generativelanguage.googleapis.com/${API_VERSION}/models`;
		const response = await axios.get(listUrl, {
			headers,
			timeout: 15000,
			maxRedirects: 0,
		});
		return response.data?.models || [];
	} catch (error) {
		console.error("[Gemini] Failed to list models:", summarizeAxiosError(error));
		throw new Error("Failed to list available Gemini models");
	}
};

const clearTokenCacheForTests = () => {
	tokenCache = { token: null, expiresAt: 0 };
};

module.exports = {
	listAvailableModels,
	getServiceAccountToken,
	getGeminiAuthHeaders,
	getDefaultModel,
	clearTokenCacheForTests,
	MODELS,
};
