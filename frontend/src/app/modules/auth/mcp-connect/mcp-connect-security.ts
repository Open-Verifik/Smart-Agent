/**
 * Strict origin allowlist & OAuth 2.1 POST form handoff utilities for `/auth/mcp-connect`.
 *
 * Security invariants:
 * - Only explicitly allowlisted Verifik MCP server origins may receive the active session JWT
 *   via standard POST form submission to `${mcpOrigin}/oauth/authorize`.
 * - In production, only `https://mcp.verifik.co` is allowed.
 * - Staging MCP hosts are allowed on staging/sandbox Smart-Agent hosts.
 * - Loopback `http://127.0.0.1:<port>` / `http://localhost:<port>` origins are
 *   allowed only when the build-time `allowLoopbackConnectOrigins` flag is true.
 * - Signed transaction nonce (`vkt_...`) is strictly validated before rendering consent.
 */

import { environment } from 'environments/environment';

export const PRODUCTION_MCP_CONNECT_ORIGINS: ReadonlySet<string> = new Set([
    'https://mcp.verifik.co',
]);

export const STAGING_MCP_CONNECT_ORIGINS: ReadonlySet<string> = new Set([
    'https://staging-mcp.verifik.co',
    'https://sandbox-mcp.verifik.co',
]);

const NON_PROD_SMART_AGENT_HOSTNAMES: ReadonlySet<string> = new Set([
    'localhost',
    '127.0.0.1',
    'verifik.app',
    'staging.verifik.co',
    'sandbox.verifik.co',
]);

const LOOPBACK_HOSTS: ReadonlySet<string> = new Set(['localhost', '127.0.0.1']);

export const SUPPORTED_MCP_SCOPES = ['mcp:read', 'mcp:verify', 'mcp:sandbox'] as const;
export type McpScope = (typeof SUPPORTED_MCP_SCOPES)[number];

export function isNonProdHost(hostHostname?: string | null): boolean {
    const host =
        typeof hostHostname === 'string'
            ? hostHostname.trim().toLowerCase()
            : typeof window !== 'undefined'
              ? window.location.hostname.toLowerCase()
              : '';
    return Boolean(host && NON_PROD_SMART_AGENT_HOSTNAMES.has(host));
}

export function isAllowedMcpOrigin(rawOrigin: string, hostHostname?: string | null): boolean {
    let parsed: URL;
    try {
        parsed = new URL(rawOrigin);
    } catch {
        return false;
    }

    // Reject origins carrying paths, query strings, credentials, or fragments
    if (
        parsed.origin !== rawOrigin.replace(/\/+$/, '') ||
        parsed.pathname !== '/' ||
        parsed.search !== '' ||
        parsed.hash !== '' ||
        parsed.username !== '' ||
        parsed.password !== ''
    ) {
        return false;
    }

    if (PRODUCTION_MCP_CONNECT_ORIGINS.has(parsed.origin)) {
        return true;
    }

    if (!isNonProdHost(hostHostname)) {
        return false;
    }

    if (STAGING_MCP_CONNECT_ORIGINS.has(parsed.origin)) {
        return true;
    }

    const smartAgentHost =
        typeof hostHostname === 'string'
            ? hostHostname.trim().toLowerCase()
            : typeof window !== 'undefined'
              ? window.location.hostname.toLowerCase()
              : '';
    if (
        environment.allowLoopbackConnectOrigins === true &&
        LOOPBACK_HOSTS.has(smartAgentHost) &&
        parsed.protocol === 'http:' &&
        LOOPBACK_HOSTS.has(parsed.hostname.toLowerCase())
    ) {
        return true;
    }

    return false;
}

export type McpConnectValidationErrorReason =
    | 'missing_origin'
    | 'untrusted_origin'
    | 'missing_txn'
    | 'invalid_txn';

export type McpConnectValidationResult =
    | {
          ok: true;
          mcpOrigin: string;
          txn: string;
          clientName: string;
          scopes: McpScope[];
          incomingError: string;
      }
    | {
          ok: false;
          reason: McpConnectValidationErrorReason;
      };

export function parseRequestedMcpScopes(rawScope: string | null | undefined): McpScope[] {
    if (!rawScope || !rawScope.trim()) {
        return ['mcp:read', 'mcp:verify'];
    }
    const allowed = new Set<string>(SUPPORTED_MCP_SCOPES);
    const parsed = rawScope
        .trim()
        .split(/\s+/)
        .filter((s): s is McpScope => allowed.has(s));
    return parsed.length ? Array.from(new Set(parsed)) : ['mcp:read', 'mcp:verify'];
}

export function validateMcpConnectParams(input: {
    rawMcpOrigin: string | null | undefined;
    rawTxn: string | null | undefined;
    rawClientName?: string | null;
    rawScope?: string | null;
    rawError?: string | null;
    hostHostname?: string | null;
}): McpConnectValidationResult {
    const trimmedOrigin = typeof input.rawMcpOrigin === 'string' ? input.rawMcpOrigin.trim() : '';
    if (!trimmedOrigin) {
        return { ok: false, reason: 'missing_origin' };
    }

    if (!isAllowedMcpOrigin(trimmedOrigin, input.hostHostname)) {
        return { ok: false, reason: 'untrusted_origin' };
    }

    const trimmedTxn = typeof input.rawTxn === 'string' ? input.rawTxn.trim() : '';
    if (!trimmedTxn) {
        return { ok: false, reason: 'missing_txn' };
    }

    if (!/^vkt_[A-Za-z0-9_-]{20,4096}$/.test(trimmedTxn)) {
        return { ok: false, reason: 'invalid_txn' };
    }

    const clientName =
        typeof input.rawClientName === 'string' && input.rawClientName.trim()
            ? input.rawClientName.trim().slice(0, 120)
            : 'MCP Client';

    const incomingError = typeof input.rawError === 'string' ? input.rawError.trim().slice(0, 64) : '';

    return {
        ok: true,
        mcpOrigin: trimmedOrigin.replace(/\/+$/, ''),
        txn: trimmedTxn,
        clientName,
        scopes: parseRequestedMcpScopes(input.rawScope),
        incomingError,
    };
}

export function buildMcpAuthorizeEndpoint(mcpOrigin: string): string {
    return `${mcpOrigin.replace(/\/+$/, '')}/oauth/authorize`;
}

/**
 * Submit a top-level POST form to `${mcpOrigin}/oauth/authorize` so the browser
 * follows the OAuth 2.1 `302 Found` PKCE redirect cleanly without exposing the
 * session token in any query string or localStorage.
 */
export function submitMcpConsentForm(
    doc: Document,
    params: {
        mcpOrigin: string;
        txn: string;
        apiToken?: string;
        handoffCode?: string;
        scopes?: McpScope[];
        action?: 'approve' | 'deny';
    }
): HTMLFormElement {
    const form = doc.createElement('form');
    form.method = 'POST';
    form.action = buildMcpAuthorizeEndpoint(params.mcpOrigin);
    form.style.display = 'none';

    const appendField = (name: string, value: string): void => {
        const input = doc.createElement('input');
        input.type = 'hidden';
        input.name = name;
        input.value = value;
        form.appendChild(input);
    };

    appendField('txn', params.txn);
    if (params.action === 'deny') {
        appendField('action', 'deny');
    } else {
        if (params.handoffCode) {
            appendField('handoff_code', params.handoffCode);
        }
        if (params.apiToken) {
            appendField('api_token', params.apiToken);
        } else if (!params.handoffCode) {
            appendField('api_token', '');
        }
        if (params.scopes?.length) {
            appendField('scope', params.scopes.join(' '));
        }
    }

    doc.body.appendChild(form);
    form.submit();
    return form;
}
