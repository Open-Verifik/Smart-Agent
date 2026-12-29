import '@angular/compiler';
import { describe, expect, it } from 'vitest';

import type { AuthRiskEventRow } from '../smart-access-projects.types';
import { refusedSignIns } from './access-refused-sign-ins.component';

const event = (id: string, reason: string, more: Partial<AuthRiskEventRow> = {}): AuthRiskEventRow => ({
    _id: id,
    createdAt: `2026-12-29T10:0${id}:00.000Z`,
    decision: 'block',
    ipAddress: '203.0.113.7',
    method: 'email',
    triggeredPolicies: [{ policy: 'access_list', action: 'block', reason }],
    ...more,
});

describe('refusedSignIns', () => {
    it('keeps only the attempts refused by the access rules, newest first', () => {
        const rows = refusedSignIns([
            event('1', 'not_in_whitelist'),
            event('2', 'bot_score_exceeded'),
            event('3', 'auth_user_blocked', { method: 'magicLink' }),
            event('4', 'not_in_whitelist', { decision: 'log' }),
            event('5', 'not_in_whitelist', { triggeredPolicies: undefined }),
        ]);

        expect(rows.map((row) => row.id)).toEqual(['3', '1']);
        expect(rows[0]).toMatchObject({ method: 'magicLink', reason: 'auth_user_blocked' });
    });

    it('names a method it does not know as other, and shows ten at most', () => {
        const many = Array.from({ length: 14 }, (_, i) => event(`${i}`, 'not_in_whitelist', { method: 'new_way' }));

        expect(refusedSignIns(many)).toHaveLength(10);
        expect(refusedSignIns(many)[0].method).toBe('other');
    });
});
