const path = require("path");
const dotenv = require("dotenv");

// Load .env from backend directory (where this config file is)
const envPath = path.resolve(__dirname, "../../.env");
dotenv.config({ path: envPath });

// Prefer an API key. Fall back to a service-account file. Never print either secret.
const geminiApiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "";
const hasServiceAccountCredentials = Boolean(process.env.GOOGLE_APPLICATION_CREDENTIALS);
const aiAuthMode = geminiApiKey ? "api-key" : hasServiceAccountCredentials ? "service-account" : "none";

if (aiAuthMode === "none") {
    console.warn(
        `[Config] WARNING: Neither GEMINI_API_KEY nor GOOGLE_APPLICATION_CREDENTIALS is set. ` +
            `Tried loading from: ${envPath}. ` +
            `Current working directory: ${process.cwd()}`,
    );
}

console.log(`[Config] AI auth: ${aiAuthMode}`);

const { CHAINS, DEFAULT_CHAIN_ID, ACTIVE_CHAIN_IDS, getChain } = require("./chains");

const defaultChain = getChain(DEFAULT_CHAIN_ID) || CHAINS[43114];
const defaultX402Rpc = process.env.X402_RPC_URL || defaultChain.rpcUrl;

/** Origin for OpenAPI `servers` and discovery (no trailing path). Use PUBLIC_ORIGIN or AGENT_BASE_URL in production. */
const publicOrigin = (() => {
    const raw = process.env.PUBLIC_ORIGIN || process.env.AGENT_BASE_URL || `http://127.0.0.1:${process.env.PORT || 3060}`;
    try {
        return new URL(raw).origin;
    } catch {
        return String(raw).replace(/\/$/, "");
    }
})();

const config = {
    env: process.env.NODE_ENV || "development",
    port: process.env.PORT || 3060,
    publicOrigin,
    /** RPC for read-only balance proxy on the default chain; falls back to X402_RPC_URL */
    chainReadRpcUrl:
        process.env.AVALANCHE_C_CHAIN_RPC_URL || process.env.X402_RPC_URL || defaultChain.rpcUrl,
    verifik: {
        apiUrl: process.env.VERIFIK_API_URL,
        serviceToken: process.env.VERIFIK_SERVICE_TOKEN,
    },
    google: {
        // API key is preferred (x-goog-api-key). Service-account JSON is the fallback.
        apiKey: process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "",
        keyFilePath: process.env.GOOGLE_APPLICATION_CREDENTIALS,
    },
    x402: {
        /** Default chain — kept for backwards compatibility with single-chain consumers. */
        rpcUrl: defaultX402Rpc,
        chainId: defaultChain.chainId,
        networkName: process.env.X402_NETWORK_NAME || defaultChain.networkName,
        walletPrivateKey: process.env.X402_WALLET_PRIVATE_KEY,
        contractAddress: process.env.X402_CONTRACT_ADDRESS || defaultChain.paymentContract,
        vkaContractAddress: process.env.VKA_CONTRACT_ADDRESS || defaultChain.vkaTokenAddress,
        /** Multi-chain registry — see config/chains.js */
        chains: CHAINS,
        activeChainIds: ACTIVE_CHAIN_IDS,
        defaultChainId: defaultChain.chainId,
    },
    erc8004: {
        identityRegistry: process.env.ERC8004_IDENTITY_REGISTRY,
        reputationRegistry: process.env.ERC8004_REPUTATION_REGISTRY,
        validationRegistry: process.env.ERC8004_VALIDATION_REGISTRY,
        agentTokenId: process.env.ERC8004_AGENT_TOKEN_ID,
    },
};

module.exports = config;
