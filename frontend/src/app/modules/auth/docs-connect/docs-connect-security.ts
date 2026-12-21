/**
 * Strict origin allowlist & postMessage handoff utilities for `/auth/docs-connect`.
 *
 * Security invariants:
 * - Only explicitly allowlisted Verifik Docs origins may receive a connect handoff.
 * - Loopback origins are allowed only when the build-time flag is true (local `ng serve`).
 * - `postMessage` ALWAYS specifies the exact validated `allowedOrigin` — NEVER `'*'`.
 * - Non-empty cryptographic `state` nonce is required to prevent CSRF / cross-window injection.
 */

import { environment } from 'environments/environment';

export const PRODUCTION_DOCS_CONNECT_ORIGINS: ReadonlySet<string> = new Set([
    'https://docs.verifik.co',
]);

export const LOCAL_DEV_DOCS_CONNECT_ORIGINS: ReadonlySet<string> = new Set([
    'http://localhost:3000',
    'http://localhost:3001',
    'http://127.0.0.1:3000',
    'http://127.0.0.1:3001',
]);

export const ALLOWED_DOCS_CONNECT_ORIGINS: ReadonlySet<string> = new Set([
    ...PRODUCTION_DOCS_CONNECT_ORIGINS,
    ...LOCAL_DEV_DOCS_CONNECT_ORIGINS,
]);

const LOCAL_SMART_AGENT_HOSTNAMES: ReadonlySet<string> = new Set(['localhost', '127.0.0.1']);

export function allowLoopbackConnectOrigins(): boolean {
    return environment.allowLoopbackConnectOrigins === true;
}

export function getAllowedDocsConnectOrigins(hostHostname?: string | null): ReadonlySet<string> {
    const host =
        typeof hostHostname === 'string'
            ? hostHostname.trim().toLowerCase()
            : typeof window !== 'undefined'
              ? window.location.hostname.toLowerCase()
              : '';
    if (allowLoopbackConnectOrigins() && host && LOCAL_SMART_AGENT_HOSTNAMES.has(host)) {
        return ALLOWED_DOCS_CONNECT_ORIGINS;
    }
    return PRODUCTION_DOCS_CONNECT_ORIGINS;
}

export type DocsConnectValidationResult =
    | {
          ok: true;
          origin: string;
          state: string;
      }
    | {
          ok: false;
          reason: 'missing_origin' | 'untrusted_origin' | 'missing_state' | 'invalid_state';
      };

export interface DocsAuthMessagePayload {
    type: 'VERIFIK_DOCS_AUTH';
    state: string;
    token?: string;
    code?: string;
    email: string | null;
}

export function validateDocsConnectParams(
    rawOrigin: string | null | undefined,
    rawState: string | null | undefined,
    hostHostname?: string | null
): DocsConnectValidationResult {
    const trimmedOrigin = typeof rawOrigin === 'string' ? rawOrigin.trim() : '';
    if (!trimmedOrigin) {
        return { ok: false, reason: 'missing_origin' };
    }

    let parsed: URL;
    try {
        parsed = new URL(trimmedOrigin);
    } catch {
        return { ok: false, reason: 'untrusted_origin' };
    }

    // Reject origins carrying paths, query strings, credentials, or fragments
    if (
        parsed.origin !== trimmedOrigin.replace(/\/+$/, '') ||
        parsed.pathname !== '/' ||
        parsed.search !== '' ||
        parsed.hash !== '' ||
        parsed.username !== '' ||
        parsed.password !== ''
    ) {
        return { ok: false, reason: 'untrusted_origin' };
    }

    const allowedOrigins = getAllowedDocsConnectOrigins(hostHostname);
    if (!allowedOrigins.has(parsed.origin)) {
        return { ok: false, reason: 'untrusted_origin' };
    }

    const trimmedState = typeof rawState === 'string' ? rawState.trim() : '';
    if (!trimmedState) {
        return { ok: false, reason: 'missing_state' };
    }
    if (trimmedState.length < 8 || trimmedState.length > 256 || !/^[A-Za-z0-9._-]+$/.test(trimmedState)) {
        return { ok: false, reason: 'invalid_state' };
    }

    return {
        ok: true,
        origin: parsed.origin,
        state: trimmedState,
    };
}

export function buildDocsAuthPayload(params: {
    state: string;
    token?: string;
    code?: string;
    email?: string | null;
}): DocsAuthMessagePayload {
    const payload: DocsAuthMessagePayload = {
        type: 'VERIFIK_DOCS_AUTH',
        state: params.state,
        email: params.email && params.email.trim() ? params.email.trim() : null,
    };
    if (params.code && params.code.trim()) {
        payload.code = params.code.trim();
    } else if (params.token && params.token.trim()) {
        payload.token = params.token.trim();
    }
    return payload;
}

export function deliverDocsAuthMessage(
    opener: Pick<Window, 'postMessage'> | null | undefined,
    allowedOrigin: string,
    payload: DocsAuthMessagePayload,
    hostHostname?: string | null
): boolean {
    if (!opener || typeof opener.postMessage !== 'function') {
        return false;
    }
    if (!getAllowedDocsConnectOrigins(hostHostname).has(allowedOrigin)) {
        return false;
    }
    if ((!payload.token && !payload.code) || !payload.state) {
        return false;
    }
    opener.postMessage(payload, allowedOrigin);
    return true;
}

export function extractAccountEmail(
    rawAccountJson: string | null | undefined,
    rawUserJson: string | null | undefined,
    jwtToken: string | null | undefined
): string | null {
    for (const raw of [rawAccountJson, rawUserJson]) {
        if (!raw || raw === 'undefined' || raw === 'null') continue;
        try {
            const parsed = JSON.parse(raw);
            const candidate = parsed?.email || parsed?.user?.email;
            if (typeof candidate === 'string' && candidate.trim()) {
                return candidate.trim();
            }
        } catch {
            // Ignore malformed JSON
        }
    }

    if (jwtToken && typeof jwtToken === 'string') {
        const parts = jwtToken.split('.');
        if (parts.length === 3) {
            try {
                const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
                const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
                const decoded = JSON.parse(atob(padded));
                const claimEmail = decoded?.email || decoded?.user?.email;
                if (typeof claimEmail === 'string' && claimEmail.trim()) {
                    return claimEmail.trim();
                }
            } catch {
                // Ignore non-JSON JWT payloads
            }
        }
    }

    return null;
}
