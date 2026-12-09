const crypto = require("crypto");
const { getModels } = require("../db/mongo");

/**
 * MongoDB replay store for x402 payments. Shared by every serverless
 * instance, unlike the file tracker. The claim is a single atomic insert
 * guarded by a unique {chainId, txHash} index.
 */

const DUPLICATE_KEY = 11000;
const DEFAULT_TTL_DAYS = 14;

const normalize = (txHash) => String(txHash || "").trim().toLowerCase();
const toChainId = (chainId) => Number(chainId);

const isUsed = async (txHash, chainId) => {
	const { ProcessedTx } = await getModels();
	const found = await ProcessedTx.exists({ chainId: toChainId(chainId), txHash: normalize(txHash) });
	return Boolean(found);
};

/**
 * @returns {Promise<{ ok: boolean, claimId?: string }>} `ok:false` means replay.
 */
const claim = async (txHash, chainId, meta = {}) => {
	const { ProcessedTx } = await getModels();
	const claimId = crypto.randomUUID();
	const ttlDays = Number(process.env.X402_TX_RECORD_TTL_DAYS) > 0 ? Number(process.env.X402_TX_RECORD_TTL_DAYS) : DEFAULT_TTL_DAYS;
	try {
		await ProcessedTx.create({
			chainId: toChainId(chainId),
			txHash: normalize(txHash),
			claimId,
			payer: meta.payer || null,
			priceUsd: typeof meta.priceUsd === "number" ? meta.priceUsd : null,
			toolPath: meta.toolPath ? String(meta.toolPath).slice(0, 200) : null,
			blockTimestamp: meta.blockTimestamp ? new Date(meta.blockTimestamp * 1000) : null,
			claimedAt: new Date(),
			expiresAt: new Date(Date.now() + ttlDays * 24 * 60 * 60 * 1000),
		});
		return { ok: true, claimId };
	} catch (error) {
		if (error && error.code === DUPLICATE_KEY) return { ok: false };
		throw error;
	}
};

/**
 * Give a payment back after the upstream failed. Only the holder of the
 * claimId can release it, so a replayer cannot free someone else's payment.
 */
const release = async (txHash, chainId, claimId) => {
	if (!claimId) return false;
	const { ProcessedTx } = await getModels();
	const result = await ProcessedTx.deleteOne({ chainId: toChainId(chainId), txHash: normalize(txHash), claimId });
	return result.deletedCount === 1;
};

module.exports = { isUsed, claim, release };
