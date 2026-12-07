/** Shown on /bridge instead of "Auth Failed" when project-login returns 409 kyc_incomplete. */
export const KYC_INCOMPLETE_BRIDGE_MESSAGE =
    'Completa la verificación de tu documento para continuar';

const KYC_INCOMPLETE = 'kyc_incomplete';

/**
 * True when project-login (or another bridge exchange) rejects with HTTP 409
 * and a `kyc_incomplete` code. HttpErrorResponse's own status-line message is ignored.
 */
export function isKycIncompleteError(error: unknown): boolean {
    if (!error || typeof error !== 'object') {
        return false;
    }

    const status = (error as { status?: unknown }).status;
    if (status !== 409) {
        return false;
    }

    return collectErrorText(error).toLowerCase().includes(KYC_INCOMPLETE);
}

function collectErrorText(error: object): string {
    const parts: string[] = [];
    const record = error as { error?: unknown; code?: unknown; message?: unknown };

    if (typeof record.code === 'string') {
        parts.push(record.code);
    }

    // Angular sets Error.message to "Http failure response for ... 409".
    // Only keep it when the code is actually in that string.
    if (typeof record.message === 'string' && record.message.toLowerCase().includes(KYC_INCOMPLETE)) {
        parts.push(record.message);
    }

    pushValue(record.error, parts, 0);
    return parts.join(' ');
}

function pushValue(value: unknown, parts: string[], depth: number): void {
    if (value == null || depth > 4) {
        return;
    }
    if (typeof value === 'string') {
        parts.push(value);
        return;
    }
    if (typeof value !== 'object') {
        return;
    }

    const record = value as Record<string, unknown>;
    for (const key of ['code', 'message', 'error', 'reason', 'name']) {
        if (key in record) {
            pushValue(record[key], parts, depth + 1);
        }
    }
}
