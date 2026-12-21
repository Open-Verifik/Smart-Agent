const Controller = require("../controllers/agent.controller");
const WalletBalanceController = require("../controllers/wallet-balance.controller");
const AvalancheRpcController = require("../controllers/avalanche-rpc.controller");
const ConnectHandoffController = require("../controllers/connect-handoff.controller");
const { createRateLimiter } = require("../middleware/rateLimit");

module.exports = (router) => {
	const PATH = "/api/agent";

	const chatLimiter = createRateLimiter({
		bucket: "agent-chat",
		max: 30,
		maxEnv: "RATE_LIMIT_CHAT_MAX",
		windowMs: 60_000,
	});
	// Unauthenticated callers trigger upstream RPC work: wallet-balances performs
	// up to 3 reads (native balance, token balanceOf, decimals) and avalanche-rpc
	// performs 1 read. 30 requests/minute keeps that budget bounded per IP.
	const walletBalanceLimiter = createRateLimiter({
		bucket: "agent-wallet-balances",
		max: 30,
		maxEnv: "RATE_LIMIT_WALLET_MAX",
		windowMs: 60_000,
	});
	const agentGeneralLimiter = createRateLimiter({
		bucket: "agent-general",
		max: 120,
		maxEnv: "RATE_LIMIT_AGENT_MAX",
		windowMs: 60_000,
	});

	router.post(`${PATH}/chat`, chatLimiter, Controller.chat);
	router.post(`${PATH}/proof`, agentGeneralLimiter, Controller.generateProof);
	router.get(`${PATH}/info`, agentGeneralLimiter, Controller.getInfo);
	router.get(`${PATH}/agent-card.json`, agentGeneralLimiter, Controller.getAgentCard);
	router.get(`${PATH}/wallet-balances`, walletBalanceLimiter, WalletBalanceController.getWalletBalances);
	router.post(`${PATH}/avalanche-rpc`, walletBalanceLimiter, AvalancheRpcController.proxyAvalancheRpc);
	router.post(`${PATH}/connect-handoff`, agentGeneralLimiter, ConnectHandoffController.mintConnectHandoff);
	router.post(`${PATH}/connect-handoff/redeem`, agentGeneralLimiter, ConnectHandoffController.redeemConnectHandoff);

	// Conversation Management (authenticated)
	router.get(`${PATH}/conversations`, agentGeneralLimiter, Controller.listConversations);
	router.post(`${PATH}/conversations`, agentGeneralLimiter, Controller.createConversation);
	router.get(`${PATH}/history/:conversationId`, agentGeneralLimiter, Controller.getHistory);
	router.patch(`${PATH}/conversations/:conversationId`, agentGeneralLimiter, Controller.updateConversation);
	router.delete(`${PATH}/conversations/:conversationId`, agentGeneralLimiter, Controller.deleteConversation);
};
