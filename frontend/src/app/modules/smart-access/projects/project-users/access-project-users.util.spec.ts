import { DateTime } from 'luxon';
import { describe, expect, it } from 'vitest';

import en from '../../../../../../public/i18n/patches/smart-access-people-en.json';
import type { AuthUserRow } from '../smart-access-projects.types';
import { personContacts, personInitials, personLabel, relativeTime, signInMethod, signInMethods } from './access-project-users.util';

const user = (fields: Partial<AuthUserRow>): AuthUserRow => ({ _id: 'u1', status: 'active', ...fields });

describe('people in the SmartAccess list', () => {
    it('names each way of signing in once, however many passkeys were saved', () => {
        const identities = ['humanId', 'passkey', 'passkey'].map((provider, i) => ({ provider, providerId: String(i) }));
        expect(signInMethods(user({ identities })).map((way) => way.name)).toEqual(['HumanID', 'Passkey']);
        expect(signInMethods(user({}))).toEqual([]);
    });

    it('has a text for every translated way, and shows an unknown one as it comes', () => {
        const texts = en.smartAccessPeople.list.methods as Record<string, string>;
        for (const id of ['email', 'phone', 'faceLiveness', 'magicLink']) {
            expect(texts[signInMethod(id).labelKey!.split('.').pop()!]).toBeTruthy();
        }
        expect(signInMethod('okta').name).toBe('okta');
    });

    it('does not repeat the email or phone that stands in for the name', () => {
        const nameless = user({ fullName: ' ', email: 'ana@example.com', phone: '+573001112233' });
        expect(personLabel(nameless)).toBe('ana@example.com');
        expect(personContacts(nameless)).toEqual(['+573001112233']);
    });

    it('takes initials from the name or the email, never from a phone number', () => {
        expect(personInitials(user({ fullName: 'Ángela de Ruiz' }))).toBe('ÁD');
        expect(personInitials(user({ email: 'leo.paz@example.com' }))).toBe('LP');
        expect(personInitials(user({ phone: '+573001112233' }))).toBe('');
        expect(personInitials('66aa00000000000000000001')).toBe('');
    });

    it('says how long ago for a week, then gives the date', () => {
        const now = DateTime.fromISO('2026-12-30T12:00:00');
        const at = (days: number) => now.minus({ days }).toISO()!;
        expect(relativeTime(at(0), 'en', now)).toBe('now');
        expect(relativeTime(at(2), 'es', now)).toBe('hace 2 días');
        expect(relativeTime(at(8), 'en', now)).toBe('Dec 22, 2026');
        expect(relativeTime(null, 'en', now)).toBe('—');
    });
});
