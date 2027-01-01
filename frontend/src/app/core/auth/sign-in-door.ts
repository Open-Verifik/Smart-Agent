import { isSafeInternalPath } from 'app/core/security/safe-url.util';

const RETURN_KEY = 'verifik_sign_in_return';
/** Someone who comes back later than this starts at home, as on any other visit. */
const RETURN_MAX_AGE_MS = 60 * 60 * 1000;

/** SmartAccess's page for signing in to Verifik's own project. It comes back to `/bridge`. */
export const signInDoorUrl = (accessBaseUrl: string, projectId: string): string =>
    `${accessBaseUrl.replace(/\/+$/, '')}/sign-in/${encodeURIComponent(projectId)}?style=door`;

/** The page the person was on, kept in this tab while they are away signing in. */
export const keepReturnPath = (path: string, now = Date.now()): void => {
    try {
        sessionStorage.setItem(RETURN_KEY, JSON.stringify({ at: now, path }));
    } catch {
        // Without storage they come back to home.
    }
};

/** Reads it once. Null when there is none, it is old, or it leads outside the app. */
export const takeReturnPath = (now = Date.now()): string | null => {
    try {
        const { at, path } = JSON.parse(sessionStorage.getItem(RETURN_KEY) || '{}') as { at?: number; path?: string };

        sessionStorage.removeItem(RETURN_KEY);

        return path && isSafeInternalPath(path) && now - Number(at) < RETURN_MAX_AGE_MS ? path : null;
    } catch {
        return null;
    }
};
