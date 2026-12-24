const WalletBalanceModule = require("../modules/wallet-balance.module");
const { parseInput, walletBalancesQuerySchema } = require("../validation");

/**
 * GET /api/agent/wallet-balances?walletAddress=0x...&tokenAddress=0x... (token optional)
 */
const getWalletBalances = async (ctx) => {
	if (!ctx.query.walletAddress) {
		ctx.status = 400;
		ctx.body = { error: "walletAddress is required", code: "MissingParameter" };
		return;
	}

	const parsedQuery = parseInput(walletBalancesQuerySchema, ctx.query);
	if (!parsedQuery.ok) {
		ctx.status = 400;
		ctx.body = { error: parsedQuery.error, code: "InvalidParameter" };
		return;
	}

	const { walletAddress, tokenAddress, chainId } = parsedQuery.data;

	try {
		ctx.body = await WalletBalanceModule.getBalances(walletAddress, tokenAddress, chainId);
	} catch (err) {
		if (err.code === "InvalidAddress" || err.code === "UnsupportedToken" || err.code === "InvalidChainId") {
			ctx.status = 400;
			ctx.body = { error: err.message, code: err.code };
			return;
		}
		console.error("[wallet-balances]", err.message);
		ctx.status = 502;
		ctx.body = { error: "Failed to read on-chain balances", code: "RpcError" };
	}
};

module.exports = {
	getWalletBalances,
};
