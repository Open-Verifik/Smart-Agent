const fs = require("fs");
const path = require("path");
const { getStorageDir, ensureStorageDir } = require("./storageDir");

const getDataDir = () => getStorageDir();
const getFilePath = () => path.join(getDataDir(), "processed_txs.json");
const memoryFallbackTxs = new Set();

const ensureTxFile = () => {
	const dir = ensureStorageDir();
	if (!dir) return null;
	const filePath = path.join(dir, "processed_txs.json");
	try {
		if (!fs.existsSync(filePath)) {
			fs.writeFileSync(filePath, JSON.stringify([]));
		}
		return filePath;
	} catch (err) {
		console.warn("[TxTracker] Failed to initialize tx file:", err.message);
		return null;
	}
};

/**
 * Compose a chain-scoped replay key so the same tx hash on two chains
 * cannot be confused. Backwards-compatible: when chainId is missing, the
 * raw hash is used (matches pre-multichain entries already on disk).
 *
 * @param {string} txHash
 * @param {number|string} [chainId]
 * @returns {string}
 */
const normalizeHash = (txHash) => String(txHash || "").trim().toLowerCase();

const buildKey = (txHash, chainId) => {
	if (!txHash) return "";
	if (chainId === undefined || chainId === null || chainId === "") return txHash;
	return `${chainId}:${txHash}`;
};

/**
 * Keys that should count as "already used" for this hash, including legacy
 * entries stored before hashes were normalized or chain-scoped.
 * @param {string} txHash
 * @param {number|string} [chainId]
 * @returns {string[]}
 */
const candidateKeys = (txHash, chainId) => {
	const raw = String(txHash || "").trim();
	const normalized = normalizeHash(raw);
	const keys = new Set();
	if (normalized) keys.add(buildKey(normalized, chainId));
	if (raw) keys.add(buildKey(raw, chainId));
	if (chainId !== undefined && chainId !== null && chainId !== "") {
		if (normalized) keys.add(normalized);
		if (raw) keys.add(raw);
	}
	keys.delete("");
	return [...keys];
};

const readEntries = () => {
	const filePath = getFilePath();
	if (!fs.existsSync(filePath)) return [];
	try {
		const content = fs.readFileSync(filePath, "utf8");
		return JSON.parse(content || "[]");
	} catch (e) {
		console.error("Error reading processed_txs:", e);
		return [];
	}
};

/**
 * @param {string} txHash
 * @param {number|string} [chainId]
 */
const isUsed = (txHash, chainId) => {
	const keys = candidateKeys(txHash, chainId);
	if (keys.some((key) => memoryFallbackTxs.has(key))) return true;
	const data = readEntries();
	return keys.some((key) => data.includes(key));
};

/**
 * Record a tx hash as spent. Returns false when it was already used.
 * The in-memory add happens before any other work so two checks in the
 * same process cannot both succeed.
 *
 * @param {string} txHash
 * @param {number|string} [chainId]
 * @returns {boolean}
 */
const claim = (txHash, chainId) => {
	const key = buildKey(normalizeHash(txHash), chainId);
	if (!key) return false;
	if (isUsed(txHash, chainId)) return false;
	memoryFallbackTxs.add(key);
	try {
		const filePath = ensureTxFile();
		if (!filePath) return true;
		const data = readEntries();
		if (!data.includes(key)) {
			data.push(key);
			fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
		}
	} catch (e) {
		console.error("Failed to mark tx used:", e.message || e);
	}
	return true;
};

/**
 * @param {string} txHash
 * @param {number|string} [chainId]
 */
const markUsed = (txHash, chainId) => {
	claim(txHash, chainId);
};

module.exports = { isUsed, markUsed, claim };
