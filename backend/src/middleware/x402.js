const config = require("../config");
const { findListedTool } = require("../utils/manifest-routes");
const {
    getChain,
    resolveChainFromHeaders,
    listAcceptedChains,
} = require("../config/chains");
const {
    getAgentAddress,
    getPaymentTarget,
    computeNativeAmount,
    computeUsdcAmount,
    verifyPayment,
} = require("../utils/x402-payment");
const {
    isSmartLinkCreateTool,
    isSmartLinkPublicStatusPoll,
    resolveProxyPath,
    SMART_LINK_CREATE_PRICE_USD,
} = require("../config/smart-link-x402-policy");
const { isPublicPassthroughPath } = require("../config/public-passthrough-paths");
const { canonicalizePath } = require("../utils/canonical-path");
const { verifyPerClientCredential } = require("../utils/client-credential.util");
const { resolveRequestOrigin } = require("../controllers/discovery.controller");

/**
 * x402 native payment middleware.
 *
 * This middleware only governs payments that hit Smart Agent directly —
 * Sponge Gateway purchases use Sponge's own facilitator and arrive here
 * already-paid via the upstream proxy chain (see [proxy.js](../routes/proxy.js)).
 *
 * Multi-chain rules (see [config/chains.js](../config/chains.js)):
 *   - Clients pick a chain via `x-payment-chain-id` (decimal or hex).
 *   - Default chain is `config.x402.defaultChainId` (Avalanche).
 *   - Each chain has its own RPC, oracle ticker, optional payment contract,
 *     and (optionally) a VKA-equivalent ERC-20.
 *   - Solana is not validated here; it must use Sponge until we ship a
 *     dedicated verifier.
 *   - ERC-20 settlement is accepted only for the configured USDC and VKA
 *     contracts. The transaction receipt, not the calldata, is authoritative.
 *
 * Payment challenges use **x402 v2** JSON (`x402Version: 2`, CAIP-2 `eip155:*`
 * networks in `accepts[]`, `amount`, `extensions.bazaar.schema`) so
 * AgentCash / x402scan can index resources. Top-level `price`, `amount`,
 * `receiver_address`, etc. remain for the Smart Agent web wallet.
 */

/**
 * x402 v1 (legacy): `accepts[0].outputSchema.input` / `.output`.
 * x402 v2 + AgentCash / x402scan indexing: `extensions.bazaar.schema` with nested
 * `input.properties.queryParams` or `.body` and `output.properties.example`.
 *
 * @param {{ parameters?: object } | null | undefined} tool Manifest endpoint or null
 * @returns {{ input: object, output: object }}
 */
const buildAcceptOutputSchema = (tool) => {
    const fallbackInput = {
        type: "object",
        properties: {},
        additionalProperties: true,
        description: "Request parameters; see /openapi.json for this path and method.",
    };
    const input =
        tool &&
            tool.parameters &&
            typeof tool.parameters === "object" &&
            tool.parameters.type === "object"
            ? tool.parameters
            : fallbackInput;
    const output = {
        type: "object",
        description: "Verifik API JSON response (typically data and signature).",
        additionalProperties: true,
    };
    return { input, output };
};

/**
 * @param {string} httpMethod
 * @param {{ input: object, output: object }} acceptOutputSchema
 * @returns {object}
 */
const buildBazaarExtensionsSchema = (httpMethod, acceptOutputSchema) => {
    const m = (httpMethod || "GET").toUpperCase();
    const usesQuery = m === "GET" || m === "DELETE" || m === "HEAD";
    const inputBranch = usesQuery
        ? { queryParams: acceptOutputSchema.input }
        : { body: acceptOutputSchema.input };
    return {
        type: "object",
        properties: {
            input: {
                type: "object",
                properties: inputBranch,
            },
            output: {
                type: "object",
                properties: {
                    example: acceptOutputSchema.output,
                },
            },
        },
    };
};

/**
 * @param {object} opts
 * @param {number} opts.requiredPriceUsd
 * @param {() => Array<object>} opts.listChainsFn
 * @param {(id: number) => object | null} opts.getChainFn
 * @param {string | null} opts.agentAddress
 * @returns {Promise<object[]>}
 */
const buildV2Accepts = async (opts) => {
    const { requiredPriceUsd, listChainsFn, getChainFn, agentAddress } = opts;
    /** @type {object[]} */
    const accepts = [];
    for (const c of listChainsFn()) {
        const full = getChainFn(c.chainId);
        if (!full) continue;
        const target = c.paymentContract || agentAddress;
        if (!target) continue;
        const { amountWei } = await computeNativeAmount(requiredPriceUsd, full);
        accepts.push({
            scheme: "exact",
            network: `eip155:${c.chainId}`,
            amount: amountWei.toString(),
            asset: c.nativeSymbol,
            payTo: target,
            maxTimeoutSeconds: 300,
        });
        if (c.usdcAddress) {
            const { amountUnits } = computeUsdcAmount(requiredPriceUsd, {
                usdcDecimals: c.usdcDecimals || 6,
            });
            accepts.push({
                scheme: "exact",
                network: `eip155:${c.chainId}`,
                amount: amountUnits.toString(),
                asset: c.usdcAddress,
                payTo: target,
                maxTimeoutSeconds: 300,
                extra: { name: "USDC", decimals: c.usdcDecimals || 6 },
            });
        }
    }
    return accepts;
};

module.exports = async (ctx, next) => {
    if (ctx.method === "OPTIONS") return next();

    // 1. Determine Required Price
    let requiredPriceUsd = 0.05; // only used for a listed tool with no priceUsd

    // Resolve the path to match against manifest tools.
    // Postman /api/proxy passes the real Verifik path via x-target-url;
    // public /api/* routes and legacy /v2/* and /v3/* match a tool's public
    // pathname or verifikPath exactly (see utils/manifest-routes.js).
    const rawTarget = ctx.header["x-target-url"];
    const pathToMatch = resolveProxyPath(ctx.path, rawTarget);
    if (pathToMatch === "__INVALID_TARGET_URL__") {
        ctx.status = 400;
        ctx.body = { code: "BadRequest", message: "Invalid or unsafe x-target-url header." };
        return;
    }
    const canonicalCheck = canonicalizePath(pathToMatch, { lowercase: false });
    if (!canonicalCheck.ok) {
        ctx.status = 400;
        ctx.body = { code: "BadRequest", message: canonicalCheck.reason };
        return;
    }

    if (isSmartLinkPublicStatusPoll(ctx.method, canonicalCheck.path)) {
        return next();
    }

    // Allowlist: only manifest tools are sold or run with the shared service
    // token. Exact route and method match; unlisted paths get no price.
    const httpMethod = String(ctx.method || "GET").toUpperCase();
    const matchedTool = findListedTool(canonicalCheck.path, httpMethod);
    if (!matchedTool) {
        // Manifest allowlist is evaluated before any credential-shaped bypass.
        // Public bootstrap routes stay reachable without a token. Unlisted paths
        // otherwise require a verified per-client credential (SPA / explorer).
        if (isPublicPassthroughPath(canonicalCheck.path, httpMethod) || isPublicPassthroughPath(pathToMatch, httpMethod)) {
            return next();
        }
        const verifiedUnlisted = await verifyPerClientCredential(
            ctx.header["authorization"],
            config.verifik?.serviceToken,
        );
        if (verifiedUnlisted.authenticated) {
            if (!ctx.state) ctx.state = {};
            ctx.state.clientCredential = verifiedUnlisted;
            return next();
        }
        console.warn(`[x402] Unlisted endpoint blocked: ${ctx.method} ${String(canonicalCheck.path).slice(0, 120)}`);
        ctx.status = 404;
        ctx.body = {
            code: "NotFound",
            message: "This endpoint is not available through this gateway.",
        };
        return;
    }
    if (typeof matchedTool.priceUsd === "number") {
        requiredPriceUsd = matchedTool.priceUsd;
    }
    // Session creation stays on x402 only when it has a real price. A $0
    // listing would let every shared-account caller mint links for free.
    if (isSmartLinkCreateTool(matchedTool) && !(requiredPriceUsd > 0)) {
        requiredPriceUsd = SMART_LINK_CREATE_PRICE_USD;
    }

    // 2. Resolve which chain the caller wants to pay on
    const chain = resolveChainFromHeaders(ctx.header);

    // 3. Convert USD → native using the chain's own oracle/fallback
    const { amountStr: requiredNativeStr } = await computeNativeAmount(
        requiredPriceUsd,
        chain,
    );

    // 4. Read payment proof header
    let paymentTx = ctx.header["x-payment-tx"];
    if (!paymentTx && ctx.header["authorization"] && ctx.header["authorization"].startsWith("L402 ")) {
        paymentTx = ctx.header["authorization"].replace("L402 ", "").trim();
    }

    // 5. Determine payment target — chain-specific contract, falling back to agent EOA
    const paymentTarget = getPaymentTarget(chain);

    // 6. CREDITS MODE BYPASS — User Bearer token (not the service token and not
    //    literal "undefined"/"null") means the request pays via Verifik credits.
    console.log(`[x402] Checking Request: ${ctx.path} on chain ${chain.chainId} (${chain.key})`);
    const verifiedListed = await verifyPerClientCredential(
        ctx.header["authorization"],
        config.verifik?.serviceToken,
    );
    if (verifiedListed.authenticated) {
        if (!ctx.state) ctx.state = {};
        ctx.state.clientCredential = verifiedListed;
        console.log(`[x402] Bypassing payment check for verified user credential (Credits Mode)`);
        return next();
    }

    if (!paymentTx) {
        ctx.status = 402;
        console.log(
            `[x402] 402 Payment Required for ${ctx.path}. Price: $${requiredPriceUsd} (~${requiredNativeStr} ${chain.nativeSymbol}) on ${chain.name}`,
        );

        ctx.set(
            "WWW-Authenticate",
            `L402 invoice="${paymentTarget}", price="${requiredNativeStr} ${chain.nativeSymbol}", chain="${chain.chainId}"`,
        );

        // Compute USDC amount for clients that prefer paying in stablecoin.
        const usdcDetails = chain.usdcAddress
            ? {
                usdcAddress: chain.usdcAddress,
                usdcDecimals: chain.usdcDecimals,
                priceUsdc: requiredPriceUsd.toFixed(chain.usdcDecimals || 6),
            }
            : null;

        // x402 v2 (CAIP-2 networks + `amount`) — required for AgentCash / x402scan resource indexing.
        // Legacy wallet UI still uses the top-level `price`, `amount`, `receiver_address`, etc.
        const requestOrigin =
            typeof ctx.get === "function" ? resolveRequestOrigin(ctx) : config.publicOrigin;
        const publicResourceOrigin = /^(https?:\/\/)?(127\.0\.0\.1|localhost)(:\d+)?$/i.test(
            String(requestOrigin).replace(/\/$/, ""),
        )
            ? ""
            : requestOrigin;
        const resourceUrl = `${publicResourceOrigin}${ctx.path}`;
        const acceptOutputSchema = buildAcceptOutputSchema(matchedTool);
        const v2Accepts = await buildV2Accepts({
            requiredPriceUsd,
            listChainsFn: listAcceptedChains,
            getChainFn: getChain,
            agentAddress: getAgentAddress(),
        });

        /** Coinbase / AgentCash v2 core (no legacy wallet fields). */
        const v2Core = {
            x402Version: 2,
            error: "X-PAYMENT-TX header is required",
            resource: {
                url: resourceUrl,
                description:
                    matchedTool?.description ||
                    `Verifik x402-gated proxy for ${ctx.method} ${ctx.path}`,
                mimeType: "application/json",
            },
            accepts: v2Accepts,
            extensions: {
                bazaar: {
                    schema: buildBazaarExtensionsSchema(ctx.method, acceptOutputSchema),
                },
            },
        };

        // Probers (x402scan / @agentcash/discovery) read `Payment-Required` as base64 UTF-8
        // JSON for x402 v2. The JSON-body fallback only accepts x402Version 1, so without
        // this header a valid v2 body is ignored and reported as "no valid x402 response".
        ctx.set(
            "Payment-Required",
            Buffer.from(JSON.stringify(v2Core), "utf8").toString("base64"),
        );

        ctx.body = {
            ...v2Core,
            // ── legacy / frontend convenience fields ──
            price: `${requiredNativeStr} ${chain.nativeSymbol}`,
            priceUsd: requiredPriceUsd,
            wallet: paymentTarget || "Server Configuration Error: No Payment Target",
            details:
                "Send payment on the indicated chain and pass the tx hash in 'x-payment-tx'. Use 'x-payment-chain-id' to switch chains (decimal or hex). Accepted assets: native, VKA (where deployed), USDC.",
            amount: requiredNativeStr,
            receiver_address: paymentTarget,
            chainId: chain.chainId,
            chainHex: chain.hex,
            chainName: chain.name,
            nativeSymbol: chain.nativeSymbol,
            isTestnet: chain.isTestnet,
            acceptedChains: listAcceptedChains(),
            ...(usdcDetails || {}),
        };
        return;
    }

    try {
        const verification = await verifyPayment({
            txHash: paymentTx,
            chainId: chain.chainId,
            requiredPriceUsd,
            claim: true,
        });
        if (!verification.ok) {
            console.warn(
                `[x402] Payment rejected (${verification.status}) on ${chain.key}: ${verification.body?.error || "rejected"}`,
            );
            ctx.status = verification.status || 402;
            ctx.body = verification.body;
            return;
        }

        ctx.state.payment = verification.payment;
        console.log(
            `[x402] Payment validated on ${chain.key}: ${verification.payment.amount} ${verification.payment.currency} from ${verification.payment.sender} for ${ctx.path}`,
        );
        await next();
    } catch (err) {
        console.error("[x402] Validation Error:", err && err.message ? err.message : "unknown");
        ctx.status = 503;
        ctx.body = { error: "Payment verification unavailable" };
    }
};
