const { ethers } = require("ethers");
const config = require("../config");
const { isUsedAsync, claimAsync } = require("./txTracker");
const { isMongoEnabled } = require("../db/mongo");
const pricing = require("./pricing");
const { getChain, resolveChainFromHeaders } = require("../config/chains");

/**
 * On-chain x402 payment checks shared by the proxy middleware and the
 * agent chat path. Token payments are accepted only for the configured
 * USDC and VKA contracts. The receipt is the source of truth.
 */

const TRANSFER_EVENT = "event Transfer(address indexed from, address indexed to, uint256 value)";
const transferInterface = new ethers.Interface([TRANSFER_EVENT]);
const TX_HASH_RE = /^0x[0-9a-f]{64}$/;

/** @type {Map<number, ethers.JsonRpcProvider>} */
const providerCache = new Map();

let agentAddress = null;
if (config.x402.walletPrivateKey) {
    try {
        const key = config.x402.walletPrivateKey.trim();
        if (key.includes(" ")) {
            agentAddress = ethers.HDNodeWallet.fromPhrase(key).address;
        } else {
            agentAddress = new ethers.Wallet(key).address;
        }
        console.log(`[x402] Agent Payment Address: ${agentAddress}`);
    } catch {
        console.error("[x402] Failed to derive agent address");
    }
}

const getAgentAddress = () => agentAddress;

/**
 * @param {{ chainId: number, rpcUrl: string }} chain
 * @returns {ethers.JsonRpcProvider}
 */
const getProviderForChain = (chain) => {
    let provider = providerCache.get(chain.chainId);
    if (!provider) {
        provider = new ethers.JsonRpcProvider(chain.rpcUrl);
        providerCache.set(chain.chainId, provider);
    }
    return provider;
};

/**
 * Test hook. Production code never calls this.
 * @param {number|string} chainId
 * @param {object} provider
 */
const setProviderForTests = (chainId, provider) => {
    providerCache.set(Number(chainId), provider);
};

const resetProvidersForTests = () => {
    providerCache.clear();
};

const reject = (status, body) => ({ ok: false, status, body });

const normalizeChainId = (value) => {
    if (value === undefined || value === null || value === "") return null;
    if (typeof value === "bigint") return Number(value);
    if (typeof value === "number") return Number.isFinite(value) ? value : null;
    const text = String(value).trim();
    if (!text) return null;
    const parsed = text.startsWith("0x") || text.startsWith("0X") ? parseInt(text, 16) : Number(text);
    return Number.isFinite(parsed) ? parsed : null;
};

const sameAddress = (left, right) => {
    if (!left || !right) return false;
    try {
        return ethers.getAddress(String(left)) === ethers.getAddress(String(right));
    } catch {
        return String(left).toLowerCase() === String(right).toLowerCase();
    }
};

/**
 * Pay-to address advertised to clients for this chain.
 * @param {{ paymentContract?: string|null, chainId?: number }} chain
 * @returns {string|null}
 */
const getPaymentTarget = (chain) => {
    if (chain && chain.paymentContract) return chain.paymentContract;
    return getAgentAddress();
};

/**
 * Configured ERC-20 contracts that may settle an x402 payment on this chain.
 * @param {{ chainId: number, usdcAddress?: string|null, usdcDecimals?: number, vkaTokenAddress?: string|null, vkaDecimals?: number }} chain
 * @returns {Array<{ symbol: string, address: string, decimals: number }>}
 */
const acceptedPaymentTokens = (chain) => {
    /** @type {Array<{ symbol: string, address: string, decimals: number }>} */
    const tokens = [];
    const push = (symbol, address, decimals) => {
        if (!address) return;
        if (tokens.some((token) => sameAddress(token.address, address))) return;
        tokens.push({ symbol, address, decimals });
    };
    push("USDC", chain.usdcAddress, chain.usdcDecimals || 6);
    push("VKA", chain.vkaTokenAddress, chain.vkaDecimals || 18);
    if (Number(chain.chainId) === Number(config.x402.defaultChainId)) {
        push("VKA", config.x402.vkaContractAddress, chain.vkaDecimals || 18);
    }
    return tokens;
};

const matchAcceptedToken = (chain, contractAddress) =>
    acceptedPaymentTokens(chain).find((token) => sameAddress(token.address, contractAddress)) || null;

/**
 * @param {number} priceUsd
 * @param {{ priceTicker: string, priceFallbackUsd: number }} chain
 * @returns {Promise<{ amountWei: bigint, amountStr: string }>}
 */
const computeNativeAmount = async (priceUsd, chain) => {
    const tickerUsd = await pricing.getNativePrice(chain.priceTicker);
    const safe = tickerUsd > 0 ? tickerUsd : chain.priceFallbackUsd;
    const precision = 100000;
    const float = Math.ceil((priceUsd / safe) * precision) / precision;
    const amountStr = float.toFixed(5);
    return { amountWei: ethers.parseEther(amountStr), amountStr };
};

/**
 * @param {number} priceUsd
 * @param {{ usdcDecimals?: number }} chain
 * @returns {{ amountUnits: bigint, amountStr: string }}
 */
const computeUsdcAmount = (priceUsd, chain) => {
    const decimals = chain.usdcDecimals || 6;
    return priceToUnits(priceUsd, decimals);
};

/**
 * USD price → token base units.
 * Uses at most 8 decimal places so a price like 0.05 becomes exactly
 * 0.05 of the token, not an 18-decimal float artifact.
 * @param {number} priceUsd
 * @param {number} decimals
 */
const priceToUnits = (priceUsd, decimals) => {
    const scale = Math.min(decimals, 8);
    const fixed = Number(priceUsd).toFixed(scale);
    const [whole, fraction = ""] = fixed.split(".");
    const trimmedFraction = fraction.replace(/0+$/, "");
    const amountStr = trimmedFraction ? `${whole}.${trimmedFraction}` : whole || "0";
    const amountUnits = ethers.parseUnits(amountStr, decimals);
    return { amountUnits, amountStr: ethers.formatUnits(amountUnits, decimals) };
};

/**
 * Minimum confirmations, when the deployment configured one.
 * A mined receipt (status 1) is required either way.
 * @param {{ minConfirmations?: number, confirmations?: number }} chain
 * @returns {number|null}
 */
const resolveMinConfirmations = (chain) => {
    const candidates = [
        chain && chain.minConfirmations,
        chain && chain.confirmations,
        config.x402 && config.x402.minConfirmations,
        process.env.X402_MIN_CONFIRMATIONS,
    ];
    for (const raw of candidates) {
        if (raw === undefined || raw === null || raw === "") continue;
        const parsed = Number(raw);
        if (Number.isFinite(parsed) && parsed > 0) return Math.floor(parsed);
    }
    return null;
};

const readConfirmationCount = async (receipt, provider) => {
    if (!receipt) return null;
    try {
        if (typeof receipt.confirmations === "function") {
            const count = Number(await receipt.confirmations());
            if (Number.isFinite(count)) return count;
        } else if (receipt.confirmations != null && typeof receipt.confirmations !== "object") {
            const count = Number(receipt.confirmations);
            if (Number.isFinite(count)) return count;
        }
    } catch {
        // Fall through to the block-height calculation.
    }
    if (receipt.blockNumber != null && provider && typeof provider.getBlockNumber === "function") {
        try {
            const latest = Number(await provider.getBlockNumber());
            const mined = Number(receipt.blockNumber);
            if (Number.isFinite(latest) && Number.isFinite(mined)) return latest - mined + 1;
        } catch {
            return null;
        }
    }
    return null;
};

/**
 * Sum ERC-20 Transfer logs from `tokenAddress` that pay `payTo`.
 * @param {{ logs?: Array<{ address?: string, topics?: string[], data?: string }> }} receipt
 * @param {string} tokenAddress
 * @param {string} payTo
 */
const collectTransferTotal = (receipt, tokenAddress, payTo) => {
    let total = 0n;
    let sawTransfer = false;
    let sawOtherRecipient = false;
    const logs = receipt && Array.isArray(receipt.logs) ? receipt.logs : [];
    for (const log of logs) {
        if (!sameAddress(log && log.address, tokenAddress)) continue;
        let parsed;
        try {
            parsed = transferInterface.parseLog({ topics: log.topics, data: log.data });
        } catch {
            continue;
        }
        if (!parsed || parsed.name !== "Transfer") continue;
        sawTransfer = true;
        const to = parsed.args.to ?? parsed.args[1];
        const value = parsed.args.value ?? parsed.args[2];
        if (sameAddress(to, payTo)) {
            total += BigInt(value);
        } else {
            sawOtherRecipient = true;
        }
    }
    return { total, sawTransfer, sawOtherRecipient };
};

const normalizePriceUsd = (requiredPriceUsd) => {
    const price = Number(requiredPriceUsd);
    if (!Number.isFinite(price)) return 0.05;
    return price;
};

/**
 * Verify a submitted payment transaction.
 * Does not forward the caller anywhere. `claim: true` spends the tx hash.
 *
 * @param {object} opts
 * @param {string} opts.txHash
 * @param {number|string} [opts.chainId]
 * @param {number} [opts.requiredPriceUsd]
 * @param {boolean} [opts.claim]
 * @returns {Promise<{ ok: true, payment: object } | { ok: false, status: number, body: object }>}
 */
/**
 * Maximum age of a payment, from the block timestamp. Bounds how long a
 * payment hash stays usable, which keeps replay protection meaningful even if
 * a tracker record expires. `X402_MAX_TX_AGE_SECONDS=0` disables the check.
 * Default: 30 minutes when the shared Mongo store is enabled, otherwise off,
 * so nothing changes until Mongo is switched on.
 */
const resolveMaxTxAgeSeconds = () => {
    const raw = process.env.X402_MAX_TX_AGE_SECONDS;
    if (raw !== undefined && raw !== "") {
        const parsed = Number(raw);
        return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    }
    return isMongoEnabled() ? 1800 : 0;
};

const readBlockTimestamp = async (provider, receipt) => {
    if (!provider || typeof provider.getBlock !== "function" || receipt.blockNumber == null) return null;
    const block = await provider.getBlock(receipt.blockNumber);
    const ts = block && block.timestamp != null ? Number(block.timestamp) : null;
    return Number.isFinite(ts) ? ts : null;
};

const verifyPayment = async ({
    txHash,
    chainId,
    requiredPriceUsd,
    claim: shouldClaim = true,
    expectedPayer = null,
    toolPath = null,
}) => {
    const normalizedHash = String(txHash || "").trim().toLowerCase();
    if (!TX_HASH_RE.test(normalizedHash)) {
        return reject(402, { error: "Payment transaction hash is invalid." });
    }

    const chain = resolveChainFromHeaders(
        chainId !== undefined && chainId !== null && chainId !== ""
            ? { "x-payment-chain-id": String(chainId) }
            : {},
    );
    if (!chain) {
        return reject(402, { error: "Chain is not accepted.", chainId: normalizeChainId(chainId) });
    }

    const knownChain = getChain(chain.chainId);
    if (!knownChain) {
        return reject(402, { error: "Chain is not accepted.", chainId: chain.chainId });
    }

    try {
        if (await isUsedAsync(normalizedHash, chain.chainId)) {
            return reject(402, {
                error: "Payment transaction already used.",
                chainId: chain.chainId,
            });
        }
    } catch (storeError) {
        console.error("[x402] Replay store unavailable:", storeError && storeError.message ? storeError.message : "unknown");
        return reject(503, { error: "Payment verification unavailable", chainId: chain.chainId });
    }

    const paymentTarget = getPaymentTarget(chain);
    if (!paymentTarget) {
        return reject(503, { error: "Payment target not configured.", chainId: chain.chainId });
    }

    const provider = getProviderForChain(chain);
    const priceUsd = normalizePriceUsd(requiredPriceUsd);

    let network;
    let tx;
    let receipt;
    try {
        network = typeof provider.getNetwork === "function" ? await provider.getNetwork() : null;
        tx = await provider.getTransaction(normalizedHash);
        receipt = await provider.getTransactionReceipt(normalizedHash);
    } catch (err) {
        console.error("[x402] Payment RPC error:", err && err.message ? err.message : "unknown");
        return reject(503, { error: "Payment verification unavailable", chainId: chain.chainId });
    }

    const networkChainId = normalizeChainId(network && network.chainId);
    if (networkChainId === null || networkChainId !== chain.chainId) {
        console.error(`[x402] Verifier connected to chain ${networkChainId}, expected ${chain.chainId}`);
        return reject(503, { error: "Payment verification unavailable", chainId: chain.chainId });
    }

    if (!tx || !receipt) {
        return reject(402, {
            error: "Transaction not found or not yet confirmed.",
            chainId: chain.chainId,
        });
    }

    const txChainId = normalizeChainId(tx.chainId);
    if (txChainId === null || txChainId !== chain.chainId) {
        return reject(402, {
            error: "Transaction was sent on a different chain than declared.",
            expectedChainId: chain.chainId,
            actualChainId: txChainId,
        });
    }

    if (Number(receipt.status) !== 1) {
        return reject(402, { error: "Transaction failed.", chainId: chain.chainId });
    }

    // Bind the payment to the requester when we know who is asking (a verified
    // wallet session). Without this anyone could present someone else's
    // on-chain payment first.
    if (expectedPayer && !sameAddress(tx.from, expectedPayer)) {
        return reject(402, {
            error: "Payment was sent from a different wallet.",
            chainId: chain.chainId,
        });
    }

    const maxAgeSeconds = resolveMaxTxAgeSeconds();
    let blockTimestamp = null;
    if (maxAgeSeconds > 0) {
        try {
            blockTimestamp = await readBlockTimestamp(provider, receipt);
        } catch (err) {
            console.error("[x402] Block lookup failed:", err && err.message ? err.message : "unknown");
            return reject(503, { error: "Payment verification unavailable", chainId: chain.chainId });
        }
        if (blockTimestamp === null) {
            return reject(503, { error: "Payment verification unavailable", chainId: chain.chainId });
        }
        if (Math.floor(Date.now() / 1000) - blockTimestamp > maxAgeSeconds) {
            return reject(402, { error: "Payment is too old. Send a new payment.", chainId: chain.chainId });
        }
    }

    const minConfirmations = resolveMinConfirmations(chain);
    if (minConfirmations) {
        let confirmations = await readConfirmationCount(receipt, provider);
        if (confirmations === null || confirmations < minConfirmations) {
            if (typeof provider.waitForTransaction === "function") {
                try {
                    const waited = await provider.waitForTransaction(normalizedHash, minConfirmations, 12000);
                    if (!waited) {
                        return reject(402, {
                            error: "Transaction not found or not yet confirmed.",
                            chainId: chain.chainId,
                        });
                    }
                    receipt = waited;
                    if (Number(receipt.status) !== 1) {
                        return reject(402, { error: "Transaction failed.", chainId: chain.chainId });
                    }
                    confirmations = await readConfirmationCount(receipt, provider);
                } catch (err) {
                    console.error("[x402] Confirmation wait failed:", err && err.message ? err.message : "unknown");
                    return reject(503, { error: "Payment verification unavailable", chainId: chain.chainId });
                }
            }
            if (confirmations === null || confirmations < minConfirmations) {
                return reject(402, {
                    error: "Transaction does not have the required confirmations.",
                    chainId: chain.chainId,
                    requiredConfirmations: minConfirmations,
                });
            }
        }
    }

    const token = matchAcceptedToken(chain, tx.to);
    let paymentAmount = 0n;
    let paymentToken = chain.nativeSymbol;
    let paymentDecimals = chain.nativeDecimals || 18;
    let requiredStr = "";

    if (token) {
        const { total, sawTransfer, sawOtherRecipient } = collectTransferTotal(receipt, token.address, paymentTarget);
        const required = priceToUnits(priceUsd, token.decimals);
        paymentAmount = total;
        paymentToken = token.symbol;
        paymentDecimals = token.decimals;
        requiredStr = `${required.amountStr} ${token.symbol}`;

        if (total < required.amountUnits) {
            if (sawOtherRecipient && total === 0n) {
                return reject(402, {
                    error: `Transaction recipient mismatch. Expected ${paymentTarget}.`,
                    chainId: chain.chainId,
                });
            }
            if (!sawTransfer) {
                return reject(402, {
                    error: "Payment transfer not found in the transaction receipt.",
                    chainId: chain.chainId,
                });
            }
            const receivedStr = ethers.formatUnits(total, token.decimals);
            return reject(402, {
                error: "Insufficient payment",
                received: `${receivedStr} ${token.symbol}`,
                required: requiredStr,
                chainId: chain.chainId,
            });
        }
    } else {
        let nativeValue = 0n;
        try {
            nativeValue = BigInt(tx.value || 0);
        } catch {
            nativeValue = 0n;
        }

        if (nativeValue > 0n && !sameAddress(tx.to, paymentTarget)) {
            return reject(402, {
                error: `Transaction recipient mismatch. Expected ${paymentTarget}.`,
                chainId: chain.chainId,
            });
        }

        // A zero-value call to any other contract is not a USDC or VKA payment.
        if (nativeValue <= 0n) {
            return reject(402, {
                error: "Unsupported payment token.",
                chainId: chain.chainId,
            });
        }

        const { amountWei, amountStr } = await computeNativeAmount(priceUsd, chain);
        paymentAmount = nativeValue;
        requiredStr = `${amountStr} ${chain.nativeSymbol}`;
        if (nativeValue < amountWei) {
            const receivedStr = ethers.formatUnits(nativeValue, paymentDecimals);
            return reject(402, {
                error: "Insufficient payment",
                received: `${receivedStr} ${chain.nativeSymbol}`,
                required: requiredStr,
                chainId: chain.chainId,
            });
        }
    }

    let claimId = null;
    if (shouldClaim) {
        let claimed;
        try {
            claimed = await claimAsync(normalizedHash, chain.chainId, {
                payer: tx.from,
                priceUsd,
                toolPath,
                blockTimestamp,
            });
        } catch (storeError) {
            console.error("[x402] Replay store claim failed:", storeError && storeError.message ? storeError.message : "unknown");
            return reject(503, { error: "Payment verification unavailable", chainId: chain.chainId });
        }
        if (!claimed.ok) {
            return reject(402, {
                error: "Payment transaction already used.",
                chainId: chain.chainId,
            });
        }
        claimId = claimed.claimId || null;
    }

    return {
        ok: true,
        claimId,
        payment: {
            txHash: normalizedHash,
            amount: paymentAmount.toString(),
            currency: paymentToken,
            decimals: paymentDecimals,
            sender: tx.from,
            priceUsd,
            chainId: chain.chainId,
            chainName: chain.name,
        },
    };
};

module.exports = {
    getAgentAddress,
    getPaymentTarget,
    getProviderForChain,
    setProviderForTests,
    resetProvidersForTests,
    acceptedPaymentTokens,
    computeNativeAmount,
    computeUsdcAmount,
    verifyPayment,
};
