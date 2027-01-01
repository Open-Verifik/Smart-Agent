import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { isScreeningOn } from './screening-state.util';

describe('isScreeningOn', () => {
    it('is on when a check is on, even if the switch was saved as off', () => {
        expect(isScreeningOn({ screening: false, informationVerification: true })).toBe(true);
        expect(isScreeningOn({ screening: false, criminalHistoryVerification: true })).toBe(true);
        expect(isScreeningOn({ screening: true })).toBe(true);
    });

    it('is off when nothing is on or nothing is saved', () => {
        expect(isScreeningOn({ screening: false, informationVerification: false, criminalHistoryVerification: false })).toBe(false);
        expect(isScreeningOn({})).toBe(false);
        expect(isScreeningOn(undefined)).toBe(false);
    });

    it('fills the switch of the three document steps in the setup', () => {
        const setup = readFileSync(resolve(__dirname, 'setup-host.component.ts'), 'utf8');
        for (const group of ['business', 'documents', 'representatives?.documents']) {
            expect(setup).toContain(`screening: [isScreeningOn(currentData?.${group})]`);
        }
    });
});
