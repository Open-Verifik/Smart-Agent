import { environment } from 'environments/environment';

const TRUSTED_PROD_ACCESS_HOSTS = new Set([
    'access.verifik.co',
    'staging-access.verifik.co',
    'sandbox-access.verifik.co',
    'testing-access.verifik.co',
    'sandbox-auth.verifik.co',
]);

const LOCAL_DEV_ACCESS_HOSTS = new Set(['localhost', '127.0.0.1', 'access.app']);

const PROJECT_ID_RE = /^[a-zA-Z0-9_-]{1,64}$/;

export function isTrustedAccessClearOrigin(
    rawOrigin: string | null | undefined,
    isProduction: boolean = environment.production
): string | null {
    if (!rawOrigin || typeof rawOrigin !== 'string') return null;

    let parsed: URL;
    try {
        parsed = new URL(rawOrigin.trim());
    } catch {
        return null;
    }

    const host = parsed.hostname.toLowerCase();
    if (parsed.protocol === 'https:' && TRUSTED_PROD_ACCESS_HOSTS.has(host)) {
        return parsed.origin;
    }

    if (
        !isProduction &&
        (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
        LOCAL_DEV_ACCESS_HOSTS.has(host)
    ) {
        return parsed.origin;
    }

    return null;
}

export function isValidOnboardingProjectId(projectId: string | null | undefined): string | null {
    if (!projectId || typeof projectId !== 'string') return null;
    const trimmed = projectId.trim();
    return PROJECT_ID_RE.test(trimmed) ? trimmed : null;
}

/**
 * Confirms back to the same-site Verifik Access origin after /bridge has verified
 * the dashboard session, so the persisted sign-up registration token is deleted
 * only after redirect + login actually succeeded.
 */
export function confirmOnboardingClearOnAccessOrigin(
    accessOrigin: string | null | undefined,
    projectId: string | null | undefined,
    timeoutMs: number = 1500
): Promise<boolean> {
    if (typeof window === 'undefined' || typeof document === 'undefined' || !document.body) {
        return Promise.resolve(false);
    }

    const trustedOrigin = isTrustedAccessClearOrigin(accessOrigin);
    const validProjectId = isValidOnboardingProjectId(projectId);
    if (!trustedOrigin || !validProjectId) {
        return Promise.resolve(false);
    }

    return new Promise<boolean>((resolve) => {
        let settled = false;
        let sent = false;
        const iframe = document.createElement('iframe');

        const cleanup = (result: boolean): void => {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            window.removeEventListener('message', onMessage);
            try {
                iframe.remove();
            } catch {
                // ignore DOM cleanup errors
            }
            resolve(result);
        };

        const sendClear = (): void => {
            if (sent || settled) return;
            try {
                if (iframe.contentWindow) {
                    sent = true;
                    iframe.contentWindow.postMessage(
                        {
                            type: 'verifik:clear-onboarding-session',
                            projectId: validProjectId,
                        },
                        trustedOrigin
                    );
                }
            } catch {
                cleanup(false);
            }
        };

        const onMessage = (event: MessageEvent): void => {
            if (event.origin !== trustedOrigin) return;
            const data = event.data as { type?: unknown; cleared?: unknown } | null;
            if (!data || typeof data !== 'object') return;

            if (data.type === 'verifik:clear-onboarding-ready') {
                sendClear();
                return;
            }

            if (data.type === 'verifik:clear-onboarding-done') {
                cleanup(Boolean(data.cleared));
            }
        };

        const timer = setTimeout(() => cleanup(false), timeoutMs);
        window.addEventListener('message', onMessage);

        iframe.style.display = 'none';
        iframe.setAttribute('aria-hidden', 'true');
        iframe.tabIndex = -1;
        iframe.onload = () => sendClear();
        iframe.onerror = () => cleanup(false);
        iframe.src = trustedOrigin + '/assets/clear-onboarding-session.html';

        document.body.appendChild(iframe);
    });
}
