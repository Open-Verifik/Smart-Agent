const axios = require("axios");
const config = require("../config");
const { parseInput, avalancheRpcRequestSchema } = require("../validation");

const READ_METHODS = new Set([
	"eth_chainId",
	"eth_blockNumber",
	"eth_getBalance",
	"eth_call",
	"eth_getTransactionReceipt",
	"eth_getTransactionByHash",
	"eth_getTransactionCount",
	"eth_gasPrice",
	"eth_estimateGas",
	"eth_getCode",
	"eth_getBlockByNumber",
	"net_version",
]);

const MAX_RPC_BODY_BYTES = 32_768;

/**
 * Read-only Avalanche JSON-RPC proxy. Paid provider credentials stay server-side.
 * POST /api/agent/avalanche-rpc
 */
const proxyAvalancheRpc = async (ctx) => {
	const body = ctx.request.body;
	if (!body || typeof body !== "object" || Array.isArray(body)) {
		ctx.status = 400;
		ctx.body = { error: "JSON-RPC object required", code: "BadRequest" };
		return;
	}
	const parsedBody = parseInput(avalancheRpcRequestSchema, body, "JSON-RPC object required");
	if (!parsedBody.ok) {
		ctx.status = 400;
		ctx.body = { error: "JSON-RPC object required", code: "BadRequest" };
		return;
	}
	const method = typeof parsedBody.data.method === "string" ? parsedBody.data.method : "";
	if (!READ_METHODS.has(method)) {
		ctx.status = 403;
		ctx.body = { error: "RPC method is not allowed", code: "Forbidden" };
		return;
	}

	const rpcUrl = config.chainReadRpcUrl || "https://api.avax.network/ext/bc/C/rpc";
	try {
		const response = await axios.post(
			rpcUrl,
			{
				jsonrpc: "2.0",
				id: parsedBody.data.id ?? 1,
				method,
				params: Array.isArray(parsedBody.data.params) ? parsedBody.data.params : [],
			},
			{
				timeout: 10_000,
				maxRedirects: 0,
				maxContentLength: MAX_RPC_BODY_BYTES,
				maxBodyLength: MAX_RPC_BODY_BYTES,
				validateStatus: () => true,
				headers: { "Content-Type": "application/json", Accept: "application/json" },
			},
		);
		ctx.status = response.status >= 400 ? 502 : 200;
		ctx.body = response.data;
	} catch (err) {
		console.error("[avalanche-rpc]", err && err.message ? err.message : "unknown");
		ctx.status = 502;
		ctx.body = { error: "RPC upstream unavailable", code: "RpcError" };
	}
};

module.exports = {
	READ_METHODS,
	proxyAvalancheRpc,
};
