import { DateTime } from 'luxon';
import type { AuthUserRow } from '../smart-access-projects.types';

export interface SignInMethod {
    id: string;
    icon: string;
    /** Product names stay the same in every language. */
    name?: string;
    labelKey?: string;
}

const METHOD_LABELS = 'smartAccessPeople.list.methods.';

const METHODS: Record<string, Omit<SignInMethod, 'id'>> = {
    email: { icon: 'mail', labelKey: `${METHOD_LABELS}email` },
    phone: { icon: 'smartphone', labelKey: `${METHOD_LABELS}phone` },
    faceLiveness: { icon: 'face', labelKey: `${METHOD_LABELS}face` },
    magicLink: { icon: 'link', labelKey: `${METHOD_LABELS}magic_link` },
    humanId: { icon: 'verified_user', name: 'HumanID' },
    passkey: { icon: 'key', name: 'Passkey' },
    google: { icon: 'login', name: 'Google' },
    apple: { icon: 'login', name: 'Apple' },
    microsoft: { icon: 'login', name: 'Microsoft' },
    github: { icon: 'login', name: 'GitHub' },
};

export function signInMethod(id: string): SignInMethod {
    return { id, ...(METHODS[id] ?? { icon: 'login', name: id }) };
}

/**
 * Each way of signing in once. The API keeps one identity per passkey, and keeps it after the
 * passkey is revoked, so how often one repeats is not how many passkeys the person has.
 */
export function signInMethods(user: AuthUserRow): SignInMethod[] {
    return [...new Set((user.identities ?? []).map((identity) => identity.provider))].map(signInMethod);
}

export function personLabel(user?: AuthUserRow | string | null): string {
    if (!user) return '—';
    if (typeof user === 'string') return user;
    return user.fullName?.trim() || user.email || user.phone || user.externalUserId || user._id;
}

/** Email and phone, without the one that already stands in for the name. */
export function personContacts(user: AuthUserRow): string[] {
    const label = personLabel(user);
    return [user.email, user.phone].filter((value): value is string => !!value && value !== label);
}

/** Up to two letters. Empty when there is nothing to take them from, such as a phone number. */
export function personInitials(user?: AuthUserRow | string | null): string {
    if (!user || typeof user === 'string') return '';
    const words = (user.fullName?.trim() || user.email?.split('@')[0] || '')
        .split(/[\s._-]+/)
        .map((word) => [...word].find((letter) => /\p{L}/u.test(letter)))
        .filter((letter): letter is string => !!letter);
    return (words.length > 1 ? words[0] + words[1] : (words[0] ?? '')).toUpperCase();
}

/** "2 hours ago" for the last week, then the date. */
export function relativeTime(iso: string | null | undefined, lang: string, now: DateTime = DateTime.now()): string {
    const at = iso ? DateTime.fromISO(iso, { locale: lang }) : null;
    if (!at?.isValid) return '—';
    if (now.diff(at, 'days').days >= 7) return at.toLocaleString(DateTime.DATE_MED);
    if (now.diff(at, 'minutes').minutes < 1) return new Intl.RelativeTimeFormat(lang, { numeric: 'auto' }).format(0, 'second');
    return at.toRelative({ base: now }) ?? '—';
}

export function exactTime(iso: string | null | undefined, lang: string): string {
    const at = iso ? DateTime.fromISO(iso, { locale: lang }) : null;
    return at?.isValid ? at.toLocaleString(DateTime.DATETIME_MED) : '';
}
