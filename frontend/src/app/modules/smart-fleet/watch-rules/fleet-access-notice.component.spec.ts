import '@angular/compiler';
import { describe, expect, it } from 'vitest';
import { FleetAvailableCheck } from '../smart-fleet.service';
import { lockedCheckTypes } from './fleet-access-notice.component';

const check = (checkType: string, requiresApproval?: boolean) =>
    ({ checkType, requiresApproval }) as FleetAvailableCheck;

describe('lockedCheckTypes', () => {
    const checks = [check('soat', false), check('ownership', true), check('claims')];

    it('finds the checks of a set that need approval', () => {
        expect(
            lockedCheckTypes(checks, [{ checkType: 'soat' }, { checkType: 'ownership' }])
        ).toEqual(['ownership']);
    });

    it('stays quiet when no rule uses them, or no check is chosen yet', () => {
        expect(lockedCheckTypes(checks, [{ checkType: 'soat' }, { checkType: 'claims' }])).toEqual(
            []
        );
        expect(lockedCheckTypes(checks, [{}])).toEqual([]);
    });
});
