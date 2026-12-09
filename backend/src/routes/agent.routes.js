const Controller = require("../controllers/agent.controller");
const WalletBalanceController = require("../controllers/wallet-balance.controller");

module.exports = (router) => {
	const PATH = "/api/agent";

	router.post(`${PATH}/chat`, Controller.chat);
	router.post(`${PATH}/auth/challenge`, Controller.authChallenge);
	router.post(`${PATH}/auth/verify`, Controller.authVerify);
	router.get(`${PATH}/uploads/:id`, Controller.getUpload);
	router.post(`${PATH}/proof`, Controller.generateProof);
	router.get(`${PATH}/info`, Controller.getInfo);
	router.get(`${PATH}/agent-card.json`, Controller.getAgentCard);
	router.get(`${PATH}/wallet-balances`, WalletBalanceController.getWalletBalances);

	// Conversation Management
	router.get(`${PATH}/conversations`, Controller.listConversations);
	router.post(`${PATH}/conversations`, Controller.createConversation);
	router.get(`${PATH}/history/:conversationId`, Controller.getHistory);
	router.patch(`${PATH}/conversations/:conversationId`, Controller.updateConversation);
	router.delete(`${PATH}/conversations/:conversationId`, Controller.deleteConversation);
};
