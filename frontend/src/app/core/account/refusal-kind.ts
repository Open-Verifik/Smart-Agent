import type { AccountAccessRefusal } from './account-access';

/** The same refusal inside a report or a list, where only its message is kept. */
export function refusalKind(message: string | undefined): AccountAccessRefusal['kind'] | null {
    const [, kind] = /identity_verification_(limit|required)/.exec(message ?? '') ?? [];
    if (!kind) return null;

    return kind === 'limit' ? 'limit' : 'verification_required';
}
