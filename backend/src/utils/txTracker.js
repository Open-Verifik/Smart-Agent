const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { getStorageDir, ensureStorageDir } = require("./storageDir");

const getDataDir = () => getStorageDir();
const getFilePath = () => path.join(getDataDir(), "processed_txs.json");
const memoryFallbackTxs = new Set();

const atomicWriteJson = (filePath, data) => {
	const tmpPath = `${filePath}.${process.pid}.${Date.now()}.${crypto.randomBytes(4).toString("hex")}.tmp`;
	fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), { mode: 0o600 });
	fs.renameSync(tmpPath, filePath);
};

const ensureTxFile = () => {
	const dir = ensureStorageDir();
	if (!dir) return null;
	const filePath = path.join(dir, "processed_txs.json");
	try {
		if (!fs.existsSync(filePath)) {
			atomicWriteJson(filePath, []);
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

/**
 * Read processed transaction entries from disk.
 * Fails closed (throws) on corrupted JSON or non-array content rather than
 * silently returning `[]` which would allow replay of previously spent hashes.
 */
const readEntries = (filePathOverride = null) => {
	const filePath = filePathOverride || getFilePath();
	if (!fs.existsSync(filePath)) return [];
	const content = fs.readFileSync(filePath, "utf8");
	const parsed = JSON.parse(content);
	if (!Array.isArray(parsed)) {
		const err = new Error("Corrupted processed_txs store: expected JSON array");
		err.code = "TX_TRACKER_CORRUPTED";
		throw err;
	}
	return parsed;
};

/**
 * Check whether a tx hash has already been spent.
 * Fails closed (`true`) if the backing store is unreadable or corrupted.
 *
 * @param {string} txHash
 * @param {number|string} [chainId]
 * @returns {boolean}
 */
const isUsed = (txHash, chainId) => {
	const keys = candidateKeys(txHash, chainId);
	if (keys.some((key) => memoryFallbackTxs.has(key))) return true;
	try {
		const data = readEntries();
		return keys.some((key) => data.includes(key));
	} catch (err) {
		console.error("[TxTracker] Failing closed on corrupted tx store:", err.message || err);
		return true;
	}
};

/**
 * Record a tx hash as spent using atomic write-then-rename.
 * Returns false when it was already used OR when the backing store is corrupted.
 *
 * @param {string} txHash
 * @param {number|string} [chainId]
 * @returns {boolean}
 */
const claim = (txHash, chainId) => {
	const key = buildKey(normalizeHash(txHash), chainId);
	if (!key) return false;
	if (isUsed(txHash, chainId)) return false;

	const filePath = ensureTxFile();
	if (filePath) {
		try {
			const data = readEntries(filePath);
			const keys = candidateKeys(txHash, chainId);
			if (keys.some((candidate) => data.includes(candidate))) {
				memoryFallbackTxs.add(key);
				return false;
			}
			data.push(key);
			atomicWriteJson(filePath, data);
		} catch (err) {
			console.error("[TxTracker] Failed to persist claimed tx (failing closed):", err.message || err);
			return false;
		}
	}

	memoryFallbackTxs.add(key);
	return true;
};

/**
 * @param {string} txHash
 * @param {number|string} [chainId]
 */
const markUsed = (txHash, chainId) => {
	claim(txHash, chainId);
};

module.exports = { isUsed, markUsed, claim, readEntries, getFilePath };
