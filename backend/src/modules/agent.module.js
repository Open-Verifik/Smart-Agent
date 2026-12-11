const GeminiModule = require("./gemini.module");
const ERC8004Module = require("./erc8004.module");
const { ethers } = require("ethers");
const fs = require("fs");
const path = require("path");
const axios = require("axios");
const config = require("../config");
const {
	parseAgentDecisionFromText,
	parseToolCallFromText,
	formatToolCallSummary,
	redactBase64InObject,
	redactInlineBase64InText,
} = require("../utils/chat-response-redact.util");
const { createToolIndex, formatToolsForPrompt } = require("../utils/tool-rag.util");
const { verifyPayment } = require("../utils/x402-payment");

// Model selection lives in gemini.module (default model, GEMINI_MODEL override).
const API_VERSION = "v1beta";

// Load tool definitions via static require so serverless bundlers trace the JSON asset
const toolsDef = require("../config/tools-manifest.json");
const toolIndex = createToolIndex(toolsDef.endpoints);

const FORBIDDEN_PROTO_KEYS = new Set(["__proto__", "constructor", "prototype"]);

const stripPrototypeKeys = (value) => {
	if (Array.isArray(value)) {
		return value.map(stripPrototypeKeys);
	}
	if (value && typeof value === "object") {
		const clean = {};
		for (const key of Object.keys(value)) {
			if (FORBIDDEN_PROTO_KEYS.has(key)) continue;
			clean[key] = stripPrototypeKeys(value[key]);
		}
		return clean;
	}
	return value;
};

const redactLogText = (value) => {
	if (value === undefined || value === null) return "";
	let text = typeof value === "string" ? value : String(value);
	// Redact Bearer/L402 tokens, API keys, and query strings
	text = text.replace(/\b(Bearer|L402)\s+[A-Za-z0-9._~+/=-]+/gi, "$1 [REDACTED]");
	text = text.replace(/\bAQ\.[A-Za-z0-9._~+/=-]+/g, "[REDACTED_KEY]");
	text = text.replace(/\?[^\s"']+/g, "?[REDACTED_QUERY]");
	return text.slice(0, 300);
};

const isPlaceholderValue = (val) => {
	if (val === undefined || val === null) return true;
	if (Array.isArray(val)) return val.length === 0 || val.every((item) => isPlaceholderValue(item));
	if (typeof val !== "string") return false;
	const trimmed = val.trim();
	if (!trimmed || trimmed === "null" || trimmed === "undefined") return true;
	if (/^(base64|placeholder|<.*>|\[.*\]|data:image\/[^;]+;base64,\.\.\.)$/i.test(trimmed)) return true;
	if (!/^https?:\/\//i.test(trimmed) && !/^data:image\//i.test(trimmed) && trimmed.length < 64) {
		return /base64|image|photo|selfie|front|back|url|path/i.test(trimmed);
	}
	return false;
};

/**
 * Injects uploaded session image payloads into matching manifest image parameters
 * when omitted or replaced by a model placeholder.
 * @param {object|undefined} toolDef
 * @param {object} args
 * @param {Array<{data?: string, url?: string, mimeType?: string}>} images
 * @returns {object}
 */
const injectUploadedImagesIntoArgs = (toolDef, args, images = []) => {
	if (!Array.isArray(images) || images.length === 0) return args;
	const nextArgs = { ...args };
	const props = toolDef?.parameters?.properties || {};
	const resolvePayload = (img) => img?.data || img?.url || "";
	const primaryImage = resolvePayload(images[0]);
	const secondaryImage = resolvePayload(images[1]);

	if (!primaryImage) return nextArgs;

	if (props.backImage && isPlaceholderValue(nextArgs.backImage)) {
		nextArgs.backImage = primaryImage;
	}
	if (props.front && isPlaceholderValue(nextArgs.front)) {
		nextArgs.front = primaryImage;
	}
	if (props.back && secondaryImage && isPlaceholderValue(nextArgs.back)) {
		nextArgs.back = secondaryImage;
	}
	if (props.image && isPlaceholderValue(nextArgs.image)) {
		nextArgs.image = primaryImage;
	}
	if (props.faceBase64 && isPlaceholderValue(nextArgs.faceBase64)) {
		nextArgs.faceBase64 = primaryImage;
	}
	if (props.referenceFaceBase64 && secondaryImage && isPlaceholderValue(nextArgs.referenceFaceBase64)) {
		nextArgs.referenceFaceBase64 = secondaryImage;
	}
	if (props.images && isPlaceholderValue(nextArgs.images)) {
		nextArgs.images = images.map(resolvePayload).filter(Boolean);
	}
	if (props.gallery && isPlaceholderValue(nextArgs.gallery)) {
		nextArgs.gallery = [primaryImage];
	}
	if (props.probe && isPlaceholderValue(nextArgs.probe)) {
		const probePayload = secondaryImage || primaryImage;
		nextArgs.probe = props.probe.type === "array" ? [probePayload] : probePayload;
	}
	return nextArgs;
};

/**
 * Cleans model-supplied arguments, normalizes enum/gender values against tool schema,
 * and injects uploaded images before required-field validation.
 * @param {object|undefined} toolDef
 * @param {object} rawArgs
 * @param {Array} images
 * @returns {object}
 */
const prepareToolArguments = (toolDef, rawArgs = {}, images = []) => {
	const cleaned = {};
	const props = toolDef?.parameters?.properties || {};
	const safeRaw = stripPrototypeKeys(rawArgs || {});

	for (const [key, val] of Object.entries(safeRaw)) {
		if (FORBIDDEN_PROTO_KEYS.has(key)) continue;
		if (val === undefined || val === null) continue;
		if (typeof val === "string") {
			const trimmed = val.trim();
			if (!trimmed || trimmed === "null" || trimmed === "undefined") continue;
			cleaned[key] = trimmed;
		} else {
			cleaned[key] = val;
		}
	}

	const withImages = injectUploadedImagesIntoArgs(toolDef, cleaned, images);

	for (const [key, propSchema] of Object.entries(props)) {
		if (FORBIDDEN_PROTO_KEYS.has(key)) continue;
		if (typeof withImages[key] === "string" && Array.isArray(propSchema?.enum)) {
			const upperVal = withImages[key].toUpperCase();
			const canonical = propSchema.enum.find((e) => String(e).toUpperCase() === upperVal);
			if (canonical !== undefined) {
				withImages[key] = canonical;
			}
		}
	}

	return normalizeToolArgsSexo(withImages);
};

/**
 * Produces a lightweight tool_call copy safe to keep on completed live HTTP responses
 * without streaming megabytes of duplicate base64 strings back to the client.
 * @param {{ tool: string, args: object }} toolCall
 */
const sanitizeToolCallForCompletedResponse = (toolCall) => {
	if (!toolCall || !toolCall.tool) return null;
	return {
		tool: toolCall.tool,
		args: redactBase64InObject(toolCall.args || {}),
	};
};

/**
 * Builds a concise, human-readable summary from structured Verifik API response data
 * without needing an extra LLM round-trip.
 * @param {string} toolName
 * @param {object} args
 * @param {any} resultData
 * @param {number|null} [elapsedMs]
 * @returns {string}
 */
const summarizeToolExecution = (toolName, args = {}, resultData = null, elapsedMs = null) => {
	const toolDef = toolsDef.endpoints.find((t) => t.id === toolName);
	const label = toolDef?.name || toolName;
	const payload = resultData?.data && typeof resultData.data === "object" ? resultData.data : resultData;
	const timingSuffix = typeof elapsedMs === "number" && elapsedMs >= 0 ? ` (${elapsedMs} ms)` : "";

	if (!payload || typeof payload !== "object") {
		return `${label} completed${timingSuffix}.`;
	}

	const highlights = [];
	const subjectName =
		payload.fullName ||
		payload.name ||
		payload.businessName ||
		payload.razonSocial ||
		[payload.firstName, payload.lastName].filter(Boolean).join(" ").trim();
	if (subjectName) highlights.push(String(subjectName));

	const docNum = payload.documentNumber || args?.documentNumber || payload.plate || args?.plate;
	const docType = payload.documentType || args?.documentType;
	if (docNum) highlights.push(docType ? `${docType} ${docNum}` : String(docNum));

	const statusVal = payload.status || payload.estado || payload.vigencia || payload.situation;
	if (statusVal && typeof statusVal === "string") highlights.push(statusVal);

	if (Array.isArray(payload.matches)) {
		highlights.push(`${payload.matches.length} watchlist match(es)`);
	} else if (Array.isArray(payload.records)) {
		highlights.push(`${payload.records.length} record(s)`);
	} else if (typeof payload.liveness === "boolean") {
		highlights.push(`liveness: ${payload.liveness ? "passed" : "failed"}`);
	}

	if (highlights.length === 0) {
		return `${label} returned structured verification data${timingSuffix}. Inspect the summary card below for extracted fields.`;
	}
	return `${label} completed${timingSuffix} — ${highlights.join(" · ")}.`;
};

const serializeHistoryEntry = (msg) => {
	let role = "Assistant";
	if (msg.role === "user") role = "User";
	if (msg.role === "system") role = "System";

	if (msg.payment_required) {
		const toolNote = msg.tool_call?.tool ? ` for ${msg.tool_call.tool}` : "";
		return `System: [PAYMENT_REQUIRED] Action${toolNote} requires ${msg.payment_required.amount || "x402"} AVAX.`;
	}

	if (msg.tool_call && msg.data !== undefined) {
		const safeArgs = JSON.stringify(redactBase64InObject(msg.tool_call.args || {}));
		const safeDataStr = JSON.stringify(redactBase64InObject(msg.data));
		const clippedData = safeDataStr && safeDataStr.length > 1200 ? `${safeDataStr.slice(0, 1197)}...` : safeDataStr;
		return `Assistant: [TOOL_EXECUTED] ${msg.tool_call.tool} args=${safeArgs}\nData: ${clippedData}`;
	}

	if (msg.tool_call) {
		const safeArgs = JSON.stringify(redactBase64InObject(msg.tool_call.args || {}));
		return `Assistant: [TOOL_CALL] ${msg.tool_call.tool} args=${safeArgs}`;
	}

	const text = redactInlineBase64InText(String(msg.content || ""));
	const clippedText = text.length > 800 ? `${text.slice(0, 797)}...` : text;
	return `${role}: ${clippedText}`;
};

/**
 * Execute a tool call via Verifik Backend
 * @param {string} toolName
 * @param {Object} args
 * @param {string} paymentTx - Optional payment transaction hash
 * @param {string} paymentWallet - Optional payment wallet address
 * @param {string} paymentAmount - Optional payment amount
 * @param {string} userToken - Optional user JWT token (for Credits mode)
 * @param {number|string} [paymentChainId] - Optional EVM chain id the tx was sent on. Forwarded as `x-payment-chain-id` so the x402 middleware can validate against the correct chain.
 */
const { normalizeToolArgsSexo } = require("../utils/normalize-sexo.util");
const { getInternalToolBaseUrl } = require("../utils/internal-tool-server");

// Shown to chat clients instead of raw exception or upstream text.
const TOOL_UNAVAILABLE_MESSAGE = "The verification service is temporarily unavailable. Please try again in a moment.";
const TOOL_REJECTED_MESSAGE = "The verification service could not complete this request. Please check the details and try again.";

const paymentRejectionResponse = (status, error) => ({
    paymentRejected: true,
    httpStatus: status || 402,
    error: error || "Payment rejected",
    role: "assistant",
    content: `Payment could not be verified: ${error || "Payment rejected"}`,
});

/**
 * Same receipt and replay checks as the proxy gate. Claim is left to the
 * proxy middleware so a verified chat call can still present the tx once.
 * @param {string} txHash
 * @param {number|string|null|undefined} chainId
 * @param {number|undefined} priceUsd
 */
const verifyChatPayment = async (txHash, chainId, priceUsd) => {
    const result = await verifyPayment({
        txHash,
        chainId,
        requiredPriceUsd: priceUsd,
        claim: false,
    });
    if (!result.ok) {
        const error = new Error(result.body?.error || "Payment rejected");
        error.status = result.status || 402;
        error.body = result.body;
        throw error;
    }
    return result.payment;
};

const executeTool = async (toolName, args, paymentTx, paymentWallet, paymentAmount, userToken, paymentChainId) => {
    const tool = toolsDef.endpoints.find((t) => t.id === toolName);
    if (!tool) throw new Error(`Tool ${toolName} not found`);

    // For the migration, we are calling the Verifik Backend (web2)
    // The URL in the manifest might be "https://x402-agent.verifik.co/..."
    // We will use the config to potentially override the base URL or just use as is if it's absolute
    // But the requirement says "The agent will connect to the source (verifik backend) via web2"

    args = normalizeToolArgsSexo(stripPrototypeKeys(args || {}));

    let url = tool.url;
    console.log(`[Agent] Executing Tool: ${toolName}`);

    // Force all tool URLs through this process's x402 middleware so payment is
    // validated before the request reaches Verifik. Rewrite any known public
    // host (including the production ai.verifik.co origin) to the internal
    // base URL: loopback locally, a private in-function listener on Vercel.
    const KNOWN_PUBLIC_ORIGINS = ["https://ai.verifik.co", "https://x402-agent.verifik.co"];
    // Local dev rewrites tool URLs that still point at the unregistered verifik.app host.
    if (process.env.NODE_ENV === "development") {
        KNOWN_PUBLIC_ORIGINS.push("https://verifik.app");
    }
    const publicOrigin = KNOWN_PUBLIC_ORIGINS.find((origin) => url.startsWith(origin));
    if (publicOrigin) {
        try {
            const proxyBaseUrl = await getInternalToolBaseUrl();
            url = url.replace(publicOrigin, proxyBaseUrl);
        } catch (baseError) {
            console.error("[Agent] Internal tool server unavailable:", baseError && baseError.message ? baseError.message : "unknown");
            return { status: "error", error: TOOL_UNAVAILABLE_MESSAGE };
        }
    }

    const headers = {
        "Content-Type": "application/json",
    };
    if (userToken) {
        headers.Authorization = `Bearer ${userToken}`;
    } else if (config.verifik?.serviceToken) {
        headers.Authorization = `Bearer ${config.verifik.serviceToken}`;
    }

    if (paymentTx) {
        headers["x-payment-tx"] = paymentTx;
    }

    if (paymentWallet) {
        headers["x-wallet-address"] = paymentWallet;
    }

    if (paymentAmount) {
        headers["x-payment-amount"] = paymentAmount;
    }

    if (paymentChainId !== undefined && paymentChainId !== null && paymentChainId !== "") {
        headers["x-payment-chain-id"] = String(paymentChainId);
    }

    // x402 mode attaches the shared service token only after the same on-chain
    // receipt check the proxy gate uses. Credits mode (caller bearer) is unchanged.
    if (paymentTx && !userToken) {
        try {
            const verification = await verifyPayment({
                txHash: paymentTx,
                chainId: paymentChainId,
                requiredPriceUsd: typeof tool.priceUsd === "number" ? tool.priceUsd : undefined,
                claim: false,
            });
            if (!verification.ok) {
                return {
                    status: "error",
                    paymentRejected: true,
                    httpStatus: verification.status || 402,
                    error: verification.body?.error || "Payment rejected",
                };
            }
        } catch (verifyError) {
            console.error("[Agent] Payment verification failed:", verifyError && verifyError.message ? verifyError.message : "unknown");
            return {
                status: "error",
                paymentRejected: true,
                httpStatus: 503,
                error: "Payment verification unavailable",
            };
        }
    }

    try {
        const axiosConfig = {
            method: tool.method,
            url: url,
            headers: headers,
            timeout: 60000,
            maxRedirects: 0,
            validateStatus: (status) => status < 500,
        };

        if (tool.method === "GET") {
            axiosConfig.params = args;
        } else {
            axiosConfig.data = args;
        }

        console.log(`[Agent] Executing tool ${toolName} (argKeys: ${Object.keys(args || {}).join(", ")})`);
        const response = await axios(axiosConfig);

        console.log(`[Agent] Tool execution response status: ${response.status}`);

        if (response.status === 402) {
            // CREDITS MODE: If using userToken, 402 means Insufficient Credits (or user has no access)
            if (userToken) {
                return {
                    status: "error",
                    error: "Insufficient Credits. Please top up your account or switch to x402 mode to pay with crypto.",
                };
            }

            // x402 MODE: Handle Blockchain Payment Request
            const details = typeof response.data === "object" && response.data !== null ? response.data : { message: response.data };

            // Trust the middleware's chain-specific values when present, but
            // backfill from default config so legacy clients still see a
            // contract + chain id even when the chain registry is unset.
            if (config.x402) {
                if (!details.receiver_address && config.x402.contractAddress) {
                    details.receiver_address = config.x402.contractAddress;
                }
                if (details.chainId === undefined && config.x402.chainId !== undefined) {
                    details.chainId = config.x402.chainId;
                }
                // Legacy alias used by some clients
                if (details.chain_id === undefined && details.chainId !== undefined) {
                    details.chain_id = details.chainId;
                }
            }

            // Inject VKA Price if missing (Assume parity with USD or use provided price)
            if (!details.priceVka && details.priceUsd) {
                details.priceVka = details.priceUsd; // 1 VKA = 1 USD (or whatever logic preferred)
            }
            if (!details.vkaContract && config.x402 && config.x402.vkaContractAddress) {
                details.vkaContract = config.x402.vkaContractAddress;
            }

            return {
                status: "payment_required",
                details: {
                    ...details,
                    // Use the original tool URL for display purposes so user sees the real endpoint
                    endpoint: tool.url,
                    toolName: toolName,
                },
            };
        }

        if (response.status >= 400) {
            const errorMsg = response.data?.error || response.data?.message || JSON.stringify(response.data) || "Unknown Backend Error";
            const friendlyOutOfService =
                String(errorMsg) === "Endpoint_out_of_service"
                    ? "The upstream registry is temporarily unavailable (often captcha or a short outage). Please retry shortly, or use Sandbox mode for demo profiles."
                    : null;

            // Upstream text stays in server logs (redacted); clients get a generic message.
            console.warn(`[Agent] Tool ${toolName} upstream rejected with ${response.status}: ${redactLogText(errorMsg)}`);
            return {
                status: "error",
                error: friendlyOutOfService || TOOL_REJECTED_MESSAGE,
            };
        }

        console.log(`[Agent] Tool ${toolName} completed with status: ${response.status}`);

        return {
            status: "success",
            data: response.data,
        };
    } catch (error) {
        console.error(`[Agent] Tool execution failed:`, redactLogText(error?.message || "unknown"));
        return {
            status: "error",
            error: TOOL_UNAVAILABLE_MESSAGE,
        };
    }
};

/**
 * Chat with the Agent
 * @param {string} userMessage
 * @param {Array} history
 * @param {string} paymentTx - Transaction hash if user just paid
 * @param {string} paymentWallet - Wallet address that paid
 * @param {string} paymentAmount - Amount paid
 * @param {string} mode - Chat mode: 'x402' | 'credits'
 * @param {string} userToken - User JWT token (optional)
 * @param {Array} [images]
 * @param {Object|null} [pendingToolCall]
 * @param {number|string} [paymentChainId] - EVM chain id the tx was sent on (for multi-chain x402).
 */
const chatWithAgent = async (
    userMessage,
    history = [],
    paymentTx = null,
    paymentWallet = null,
    paymentAmount = null,
    mode = "x402",
    userToken = null,
    images = [],
    pendingToolCall = null,
    paymentChainId = null,
    deps = {},
) => {
    const waitForTxFn = deps.waitForTransactionFn || verifyChatPayment;
    const execToolFn = deps.executeToolFn || executeTool;
    const recordProofFn = deps.recordProofFn || recordValidationProof;
    const getAuthHeadersFn =
        deps.getAuthHeadersFn ||
        (deps.getAccessTokenFn
            ? async () => ({
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${await deps.getAccessTokenFn()}`,
              })
            : GeminiModule.getGeminiAuthHeaders);
    const axiosPostFn = deps.axiosPostFn || axios.post;

    // 0. CHECK FOR PENDING TOOL EXECUTION (Payment Confirmation Flow)
    // If we have a paymentTx AND a pendingToolCall, skip the LLM and execute directly.
    if (paymentTx && pendingToolCall) {
        console.log(`[Agent] Checking submitted payment (${paymentTx}).`);
        const { ragContext } = toolIndex.retrieve(pendingToolCall.tool || userMessage || "", { history, images, topK: 6 });
        const toolDef = toolsDef.endpoints.find((t) => t.id === pendingToolCall.tool);
        const preparedArgs = prepareToolArguments(toolDef, pendingToolCall.args || {}, images);
        const confirmedToolCall = { tool: pendingToolCall.tool, args: preparedArgs };

        try {
            // 1. Verify Transaction on Backend
            await waitForTxFn(
                paymentTx,
                paymentChainId,
                toolDef && typeof toolDef.priceUsd === "number" ? toolDef.priceUsd : undefined,
            );
            console.log(`[Agent] Payment proof accepted. Executing pending tool: ${pendingToolCall.tool}`);

            // 2. Execute Tool directly
            const startedAt = Date.now();
            const toolResult = await execToolFn(
                pendingToolCall.tool,
                preparedArgs,
                paymentTx,
                paymentWallet,
                paymentAmount,
                userToken,
                paymentChainId,
            );
            const elapsedMs = Date.now() - startedAt;

            if (toolResult && toolResult.paymentRejected) {
                return paymentRejectionResponse(toolResult.httpStatus, toolResult.error);
            }

            // If it still requires payment (e.g. partial payment? unlikely but possible), handled same way
            if (toolResult.status === "payment_required") {
                return {
                    role: "assistant",
                    content: "I need to perform a paid action. Please confirm payment.",
                    tool_call: confirmedToolCall,
                    payment_required: toolResult.details,
                    rag_context: ragContext,
                };
            }

            if (toolResult.status === "error") {
                return {
                    role: "assistant",
                    content: `To process your request, I attempted to call ${toolDef?.name || pendingToolCall.tool} but encountered an error: ${toolResult.error}`,
                    tool_call: sanitizeToolCallForCompletedResponse(confirmedToolCall),
                    rag_context: ragContext,
                };
            }

            // Record Proof
            let validationProof = null;
            if (toolResult.status === "success" && toolResult.data) {
                try {
                    validationProof = await recordProofFn(pendingToolCall.tool, preparedArgs, toolResult.data, paymentTx);
                } catch (validationError) {
                    console.warn("[Agent] Failed to record validation proof:", validationError.message);
                }
            }

            // Return success with tool_call metadata (enables ERC-8004 proof fetch + Postman deep-link)
            return {
                role: "assistant",
                content: summarizeToolExecution(pendingToolCall.tool, preparedArgs, toolResult.data, elapsedMs),
                data: toolResult.data,
                proof: validationProof,
                tool_call: sanitizeToolCallForCompletedResponse(confirmedToolCall),
                rag_context: ragContext,
                elapsedMs,
            };
        } catch (execError) {
            if (execError && (execError.status === 402 || execError.status === 503)) {
                return paymentRejectionResponse(execError.status, execError.message);
            }
            console.error("[Agent] Payment Verification or Execution Failed:", redactLogText(execError?.message || "unknown"));
            return {
                role: "assistant",
                content: "Processing failed. If you paid, the transaction might not be confirmed yet or failed. Please try again in a moment.",
                rag_context: ragContext,
            };
        }
    }

    // 1. Retrieve relevant Top-K endpoints via Mini-RAG (instead of all 193 endpoints)
    const { tools: candidateTools, ragContext } = toolIndex.retrieve(userMessage, { history, images });
    console.log(
        `[Agent] Mini-RAG selected ${candidateTools.length}/${ragContext.catalogSize} tools` +
        (ragContext.detectedCountries.length ? ` [countries=${ragContext.detectedCountries.join(",")}]` : ""),
    );

    // 2. Construct System Prompt
    const fullPrompt = constructSystemPrompt(candidateTools, history, userMessage, paymentTx, images);

    if (images && images.length > 0) {
        console.log(`[Agent] Processing ${images.length} images`);
    }

    // 3. Call Gemini
    try {
        const headers = await getAuthHeadersFn();
        const model = GeminiModule.getDefaultModel();
        const url = `https://generativelanguage.googleapis.com/${API_VERSION}/models/${model}:generateContent`;

        // Construct Parts
        const parts = [{ text: fullPrompt }];

        // Append images
        if (images && Array.isArray(images)) {
            images.forEach((img) => {
                if (img?.data && img?.mimeType) {
                    parts.push({
                        inlineData: {
                            mimeType: img.mimeType,
                            data: img.data,
                        },
                    });
                }
            });
        }

        const response = await axiosPostFn(
            url,
            {
                contents: [{ parts }],
                generationConfig: {
                    temperature: 0.1,
                    maxOutputTokens: 1200,
                    responseMimeType: "application/json",
                },
            },
            {
                headers,
                timeout: 60000,
                maxRedirects: 0,
            },
        );

        const responseText = response?.data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

        // 4. Parse Dual-Mode Decision (tool_call vs conversational message)
        const decision = parseAgentDecisionFromText(responseText);
        console.log(`[Agent] Decision type: ${decision?.type || "fallback"}`);

        if (decision && decision.type === "tool_call") {
            try {
                const toolName = decision.tool;
                // Restrict execution strictly to Mini-RAG candidateTools to defend against prompt injection
                const toolDef = candidateTools.find((t) => t.id === toolName);
                if (!toolDef) {
                    console.warn(`[Agent] Gemini proposed tool outside candidateTools: "${String(toolName || "").slice(0, 80)}"`);
                    return {
                        role: "assistant",
                        content: `The requested tool "${toolName}" is not available for this request. Could you clarify the country or validation check you want to run?`,
                        rag_context: ragContext,
                    };
                }

                const preparedArgs = prepareToolArguments(toolDef, decision.args, images);
                const resolvedToolCall = { tool: toolName, args: preparedArgs };
                console.log("[Agent] Resolved Tool Call:", { tool: toolName, argKeys: Object.keys(preparedArgs) });

                // Validate required parameters after image injection & normalization
                if (toolDef.parameters && Array.isArray(toolDef.parameters.required)) {
                    const missingArgs = toolDef.parameters.required.filter((key) => isPlaceholderValue(preparedArgs[key]));
                    if (missingArgs.length > 0) {
                        console.warn(`[Agent] Tool call ${toolName} missing required args: ${missingArgs.join(", ")}. Aborting execution.`);
                        return {
                            role: "assistant",
                            content: `I'm missing some required information to run ${toolDef.name || toolName}. Please provide: ${missingArgs.join(", ")}.`,
                            rag_context: ragContext,
                        };
                    }
                }

                // Execute Tool
                const startedAt = Date.now();
                const toolResult = await execToolFn(
                    toolName,
                    preparedArgs,
                    paymentTx,
                    paymentWallet,
                    paymentAmount,
                    userToken,
                    paymentChainId,
                );
                const elapsedMs = Date.now() - startedAt;

                if (toolResult && toolResult.paymentRejected) {
                    return paymentRejectionResponse(toolResult.httpStatus, toolResult.error);
                }

                // If payment required, return special status to frontend with full args so confirmation turn succeeds
                if (toolResult.status === "payment_required") {
                    return {
                        role: "assistant",
                        content: "I need to perform a paid action. Please confirm payment.",
                        tool_call: resolvedToolCall,
                        payment_required: toolResult.details,
                        rag_context: ragContext,
                    };
                }

                // If tool execution failed
                if (toolResult.status === "error") {
                    return {
                        role: "assistant",
                        content: `To process your request, I attempted to call ${toolDef.name || toolName} but encountered an error: ${toolResult.error}`,
                        tool_call: sanitizeToolCallForCompletedResponse(resolvedToolCall),
                        rag_context: ragContext,
                    };
                }

                // If success, record validation proof on-chain (ERC8004)
                let validationProof = null;
                if (toolResult.status === "success" && toolResult.data) {
                    try {
                        validationProof = await recordProofFn(toolName, preparedArgs, toolResult.data, paymentTx);
                    } catch (validationError) {
                        console.warn("[Agent] Failed to record validation proof:", validationError.message);
                    }
                }

                // Return structured payload + sanitized tool_call + Mini-RAG provenance
                return {
                    role: "assistant",
                    content: summarizeToolExecution(toolName, preparedArgs, toolResult.data, elapsedMs),
                    data: toolResult.data,
                    proof: validationProof,
                    tool_call: sanitizeToolCallForCompletedResponse(resolvedToolCall),
                    rag_context: ragContext,
                    elapsedMs,
                };
            } catch (e) {
                console.warn("[Agent] Failed to handle tool call from response:", e);
            }
        }

        if (decision && decision.type === "message" && decision.content) {
            return {
                role: "assistant",
                content: redactInlineBase64InText(decision.content),
                rag_context: ragContext,
            };
        }

        const fallbackTool = parseToolCallFromText(responseText);
        if (fallbackTool) {
            return {
                role: "assistant",
                content: formatToolCallSummary(fallbackTool.tool, fallbackTool.args),
                tool_call: sanitizeToolCallForCompletedResponse(fallbackTool),
                rag_context: ragContext,
            };
        }

        return {
            role: "assistant",
            content: redactInlineBase64InText(responseText || "How can I help with your identity or compliance verification today?"),
            rag_context: ragContext,
        };
    } catch (error) {
        // Log redacted upstream status/message only. Never log API keys, headers, or PII.
        const rawMsg = error?.response?.data?.error?.message || error?.message || "unknown";
        console.error("[Agent] Chat Error:", redactLogText(rawMsg));
        const unavailable = new Error("Assistant temporarily unavailable");
        unavailable.status = 503;
        throw unavailable;
    }
};

/**
 * Record validation proof on ERC8004 Validation Registry
 * @param {string} toolName - Name of the tool executed
 * @param {Object} args - Tool arguments
 * @param {Object} result - Tool execution result
 * @param {string} paymentTx - Payment transaction hash (if any)
 */
const recordValidationProof = async (toolName, args, result, paymentTx = null) => {
    try {
        // Delegate to ERC8004 Module
        // We need to re-implement the logic here or in ERC8004 module to handle the wallet connection
        // The ERC8004 module in verifik-backend handled this.
        // We'll trust the ERC8004Module we are about to create to have a helper for this
        // or we reimplement it here using the exported functions.

        // This function logic was largely inside agent.module.js in the source.
        // I'll assume we move the low-level logic to erc8004.module.js or keep it here.
        // For cleaner separation, let's keep the high level here but use ERC8004Module methods.

        if (!config.erc8004?.agentTokenId) {
            console.log("[Agent] ERC8004 not configured, skipping validation recording");
            return;
        }

        // ... (Similar logic to original, adapted for new config)
        const agentTokenId = parseInt(config.erc8004.agentTokenId);
        const taskId = `${toolName}_${Date.now()}_${Math.random().toString(36).substring(7)}`;

        const outputData = {
            tool: toolName,
            args: args,
            result: result,
            timestamp: new Date().toISOString(),
            paymentTx: paymentTx,
        };
        const output = JSON.stringify(outputData);

        // Hash the output
        const outputHash = ERC8004Module.hashOutput(output);

        const proofHash = paymentTx ? ethers.keccak256(ethers.toUtf8Bytes(paymentTx)) : outputHash || ethers.ZeroHash;

        // Get signer
        const signer = ERC8004Module.getAgentWallet();
        if (!signer) {
            console.warn("[Agent] No agent wallet available");
            return;
        }

        // Record validation
        const validationHash = await ERC8004Module.recordValidation(
            signer,
            agentTokenId,
            taskId,
            output,
            proofHash,
            ethers.ZeroAddress, // Self-validation
            0, // ValidationType.NONE
            true, // isValid
            "", // metadataURI
        );

        return validationHash;
    } catch (error) {
        console.error("[Agent] Error recording validation proof:", error.message);
        return null;
    }
};

/**
 * Get agent identity and reputation info
 */
const getAgentInfo = async () => {
    // ... Implement using ERC8004Module
    const agentTokenId = config.erc8004?.agentTokenId;
    if (!agentTokenId) return null;

    const identity = await ERC8004Module.getAgentIdentity(agentTokenId);
    const reputation = await ERC8004Module.getReputation(agentTokenId);
    const feedbacks = await ERC8004Module.getAgentFeedbacks(agentTokenId);

    return {
        agentTokenId: Number(agentTokenId),
        identity,
        reputation,
        feedbacks,
    };
};

/**
 * Get agent card in ERC8004 format
 * This returns the agent card JSON that can be referenced in the NFT metadata
 */
const getAgentCard = async () => {
    const agentTokenId = config.erc8004?.agentTokenId;
    if (!agentTokenId) {
        return null;
    }

    try {
        const identity = await ERC8004Module.getAgentIdentity(agentTokenId);

        if (!identity) {
            return null;
        }

        // Return ERC8004-compliant agent card format
        return {
            name: identity.name || "Verifik AI Agent",
            description:
                identity.description || "AI-powered agent for identity validation and document processing using x402 payment protocol on Avalanche",
            image: "https://ai.verifik.co/images/logo/logo.svg",
            external_url: "https://ai.verifik.co",
            attributes: [
                {
                    trait_type: "Agent Type",
                    value: "Identity Verification",
                },
                {
                    trait_type: "Protocol",
                    value: "x402",
                },
                {
                    trait_type: "Network",
                    value: "Avalanche C-Chain",
                },
                {
                    trait_type: "Status",
                    value: identity.active ? "Active" : "Inactive",
                },
            ],
            capabilities: identity.capabilities || [
                "identity-validation",
                "document-ocr",
                "biometric-verification",
                "cedula-validation",
                "x402-payment-processing",
            ],
            agentAddress: identity.agentAddress,
            tokenId: agentTokenId,
            registryContract: config.erc8004?.identityRegistry || "0x7c6a168455C94092f8d51aBC515B73f4Ed9813a6",
            network: config.x402?.networkName || "avalanche-fuji-testnet",
            chainId: Number(config.x402?.chainId) || 43113,
        };
    } catch (error) {
        console.error("[Agent] Error getting agent card:", error.message);
        return null;
    }
};

/**
 * Construct the bounded system prompt from Mini-RAG candidate tools and serialized history.
 */
const constructSystemPrompt = (tools, history, userMessage, paymentTx, images = []) => {
    const formattedTools = formatToolsForPrompt(tools);
    const systemPrompt = `You are the Verifik AI Validation Agent. You route user requests to the exact Verifik API tool or answer follow-up questions from prior verification results.

OUTPUT CONTRACT (STRICT):
Always return ONLY a single valid JSON object matching ONE of these two schemas:
1) Run a verification tool (use when parameters are available, or when attached images supply the visual input):
{"type": "tool_call", "tool": "<exact_tool_id>", "args": { "<param>": "<value>" }}
2) Respond conversationally (ask for missing required parameters, clarify ambiguity, summarize prior Data from history, or greet the user):
{"type": "message", "content": "<clear, concise response in the user's language>"}

Candidate Tools (selected via Mini-RAG from the full Verifik catalog):
${formattedTools}

RULES:
1. Match the country, document type (CC, CE, CURP, RFC, CPF, CNPJ, RUT, DNI, etc.), or watchlist intent to the best tool ID above.
2. Only use parameter names defined in that tool's parameters.properties and respect exact enum casing.
3. For uploaded images, you may omit or leave empty the image/front/backImage/faceBase64 field — the backend injects the attached image automatically — and supply any known metadata like documentType or country.
4. Never invent document numbers, plates, or names. If a required non-image field is missing, return a {"type": "message", "content": "..."} asking for it.
5. Never discuss payment setup unless asked directly; payment collection is handled automatically by the runtime.

Runtime Status:
- x402 Multi-Chain & Credits Protocol: ACTIVE
- Payment Transaction: ${paymentTx ? paymentTx : "None"}`;

    let fullPrompt = `${systemPrompt}\n\nConversation History:\n`;

    const recentHistory = Array.isArray(history) ? history.slice(-10) : [];
    for (const msg of recentHistory) {
        if (!msg) continue;
        fullPrompt += `${serializeHistoryEntry(msg)}\n`;
    }

    fullPrompt += `User: ${userMessage || ""}\n`;

    if (images && images.length > 0) {
        fullPrompt += `System: [User attached ${images.length} image(s) for analysis]\n`;
    }

    if (paymentTx) {
        fullPrompt += `System: User completed payment with TX ${paymentTx}. Retry the last tool call.\n`;
    }

    return fullPrompt;
};

module.exports = {
    chatWithAgent,
    executeTool,
    recordValidationProof,
    getAgentInfo,
    getAgentCard,
    constructSystemPrompt,
    prepareToolArguments,
    injectUploadedImagesIntoArgs,
    summarizeToolExecution,
    sanitizeToolCallForCompletedResponse,
    toolIndex,
};
