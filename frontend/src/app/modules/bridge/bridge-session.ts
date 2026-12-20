/** Shown when /bridge cannot confirm the handoff with the session API. */
export const BRIDGE_LINK_INVALID_MESSAGE = 'This sign-in link is invalid or expired';

/** Shown when the session API rejects the handoff as staff_session_revoked. */
export const BRIDGE_SESSION_REVOKED_MESSAGE =
    'This staff session is no longer valid. Sign in again.';

/**
 * User object from a confirmed `/v2/auth/session` payload.
 * The raw response is never treated as a profile.
 */
export function confirmedSessionUser(response: unknown): Record<string, unknown> | null {
    if (!response || typeof response !== 'object') {
        return null;
    }

    const record = response as { user?: unknown; data?: unknown };
    const data =
        record.data && typeof record.data === 'object'
            ? (record.data as { user?: unknown })
            : undefined;
    const candidate = data?.user ?? record.user;

    if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) {
        return null;
    }

    const user = candidate as Record<string, unknown>;
    const id = user['_id'] ?? user['id'];
    const email = user['email'];
    const hasId =
        (typeof id === 'string' && id.trim() !== '') ||
        (typeof id === 'number' && Number.isFinite(id));
    const hasEmail = typeof email === 'string' && email.trim() !== '';

    if (!hasId && !hasEmail) {
        return null;
    }

    return user;
}

/**
 * Access token issued inside a confirmed session payload, when the API rotates it.
 */
export function issuedAccessToken(response: unknown): string | null {
    if (!response || typeof response !== 'object') {
        return null;
    }

    const record = response as { accessToken?: unknown; data?: unknown };
    const data =
        record.data && typeof record.data === 'object'
            ? (record.data as { accessToken?: unknown })
            : undefined;
    const token = data?.accessToken ?? record.accessToken;

    if (typeof token !== 'string') {
        return null;
    }

    const trimmed = token.trim();
    return trimmed ? trimmed : null;
}
