const axios = require("axios");

const defaultHttpClient = axios.create({ timeout: 5000, maxRedirects: 0 });
let activeHttpClient = defaultHttpClient;
const CACHE_TTL_MS = 60_000;
const TICKER_RE = /^[A-Z0-9]{2,10}$/;

/** @type {Map<string, { price: number, fetchedAt: number }>} */
const priceCache = new Map();

/**
 * Conservative (lower-bound) fallback USD prices used only when the public
 * oracle is unreachable and no fresh cached quote exists. Keeping these
 * conservatively low avoids under-charging (`priceUsd / fallbackUsd`) during
 * oracle outages.
 */
const FALLBACK_USD = {
	AVAX: 5.0,
	ETH: 1200.0,
	OKB: 15.0,
	MATIC: 0.15,
	BNB: 200.0,
};

/**
 * Get real-time USD price from Binance for a given ticker, cached for 60s.
 * @param {string} symbol Native asset ticker (e.g. AVAX, ETH, OKB).
 * @returns {Promise<number>} USD price, or 0 when both the live request and fallback are missing.
 */
const getTickerPrice = async (symbol) => {
	const upper = String(symbol || "").trim().toUpperCase();
	if (!TICKER_RE.test(upper)) return 0;

	const now = Date.now();
	const cached = priceCache.get(upper);
	if (cached && now - cached.fetchedAt < CACHE_TTL_MS) {
		return cached.price;
	}

	try {
		const url = `https://api.binance.us/api/v3/ticker/price?symbol=${encodeURIComponent(upper)}USDT`;
		const { data } = await activeHttpClient.get(url);
		const n = parseFloat(data?.price);
		if (Number.isFinite(n) && n > 0) {
			priceCache.set(upper, { price: n, fetchedAt: now });
			return n;
		}
		throw new Error("invalid_price");
	} catch (error) {
		console.error(`[Pricing] Failed to fetch price for ${upper}:`, error?.message || "unknown");
		const fallback = FALLBACK_USD[upper] || 0;
		if (cached && cached.price > 0 && fallback > 0) {
			return Math.min(cached.price, fallback);
		}
		return fallback;
	}
};

const clearCacheForTests = () => {
	priceCache.clear();
};

const setHttpClientForTests = (client) => {
	activeHttpClient = client || defaultHttpClient;
};

module.exports = {
	FALLBACK_USD,
	CACHE_TTL_MS,
	getTickerPrice,
	getNativePrice: getTickerPrice,
	getAvaxPrice: () => getTickerPrice("AVAX"),
	clearCacheForTests,
	setHttpClientForTests,
};
