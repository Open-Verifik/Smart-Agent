/**
 * Zod schemas for inbound Smart-Agent API payloads.
 * Optional fields accept null because the SPA posts null for unused keys.
 * Unknown keys are kept so existing clients are not rejected.
 */

const { z } = require("zod");
const { LIMITS } = require("../utils/chat-limits.util");

const CONVERSATION_ID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const optionalShortString = z.union([z.string().max(LIMITS.maxShortFieldChars), z.null()]).optional();

const optionalPaymentAmount = z
	.union([
		z.number().finite(),
		z
			.string()
			.max(LIMITS.maxShortFieldChars)
			.refine((value) => {
				const trimmed = value.trim();
				return trimmed.length > 0 && Number.isFinite(Number(trimmed));
			}),
		z.null(),
	])
	.optional()
	.transform((value) => (typeof value === "number" ? String(value) : value));

const conversationIdSchema = z.string().regex(CONVERSATION_ID_RE);

const conversationIdParamSchema = z
	.object({
		conversationId: conversationIdSchema,
	})
	.passthrough();

const pendingToolCallSchema = z
	.union([z.record(z.string(), z.unknown()), z.null()])
	.optional()
	.refine((value) => value === undefined || value === null || (!Array.isArray(value) && typeof value === "object"), {
		message: "Invalid pendingToolCall.",
	});

const chatRequestSchema = z
	.object({
		message: z.union([z.string(), z.null()]).optional(),
		conversationId: z.union([conversationIdSchema, z.literal(""), z.null()]).optional(),
		paymentTx: optionalShortString,
		paymentWallet: optionalShortString,
		paymentAmount: optionalPaymentAmount,
		paymentChainId: z.union([z.number(), z.string().max(LIMITS.maxShortFieldChars), z.null()]).optional(),
		mode: optionalShortString,
		userToken: z.union([z.string().max(8192), z.null()]).optional(),
		images: z.union([z.array(z.string()), z.null()]).optional(),
		pendingToolCall: pendingToolCallSchema,
	})
	.passthrough();

const updateConversationSchema = z
	.object({
		title: z.string().max(200).refine((title) => title.trim().length > 0),
	})
	.passthrough();

const createConversationSchema = z.object({}).passthrough();

const proofRequestSchema = z
	.object({
		toolName: z.string().min(1),
		args: z.unknown().optional(),
		result: z.unknown().refine((value) => value !== undefined && value !== null),
		paymentTx: z.string().min(1),
	})
	.passthrough();

const connectHandoffMintSchema = z
	.object({
		audience: z.string(),
		origin: z.string(),
		state: z.string(),
	})
	.passthrough();

const connectHandoffRedeemSchema = z
	.object({
		code: z.string(),
		audience: z.string(),
		origin: z.string(),
		state: z.string(),
	})
	.passthrough();

const avalancheRpcRequestSchema = z
	.object({
		jsonrpc: z.string().optional(),
		id: z.union([z.string(), z.number(), z.null()]).optional(),
		method: z.string().optional(),
		params: z.array(z.unknown()).optional(),
	})
	.passthrough();

const walletBalancesQuerySchema = z
	.object({
		walletAddress: z.string().min(1),
		tokenAddress: z.string().optional(),
		chainId: z.union([z.string(), z.number()]).optional(),
	})
	.passthrough();

const mcpJsonRpcRequestSchema = z
	.object({
		jsonrpc: z.literal("2.0"),
		method: z.string().min(1),
		id: z.union([z.string(), z.number(), z.null()]).optional(),
		params: z.unknown().optional(),
	})
	.passthrough();

const mcpToolCallParamsSchema = z
	.object({
		name: z.string().min(1),
		arguments: z.union([z.record(z.string(), z.unknown()), z.null()]).optional(),
	})
	.passthrough();

module.exports = {
	CONVERSATION_ID_RE,
	conversationIdSchema,
	conversationIdParamSchema,
	chatRequestSchema,
	updateConversationSchema,
	createConversationSchema,
	proofRequestSchema,
	connectHandoffMintSchema,
	connectHandoffRedeemSchema,
	avalancheRpcRequestSchema,
	walletBalancesQuerySchema,
	mcpJsonRpcRequestSchema,
	mcpToolCallParamsSchema,
};
