import '@angular/compiler';
import { describe, expect, it } from 'vitest';
import { FleetWatchRule } from '../smart-fleet.service';
import { BlueprintRuleSpec, describeBlueprint } from './fleet-blueprint.util';

const specs: BlueprintRuleSpec[] = [
    { checkType: 'soat', frequency: 'weekly', thresholdDays: 30, kind: 'threshold' },
    { checkType: 'comparendos', frequency: 'weekly', kind: 'delta' },
];

const rule = (checkType: string, extra: Partial<FleetWatchRule> = {}) =>
    ({ checkType, frequency: 'weekly', thresholdDays: 30, ...extra }) as FleetWatchRule;

describe('describeBlueprint', () => {
    it('shows the settings of the set while nothing watches those checks', () => {
        expect(describeBlueprint(specs, [])).toMatchObject([
            { frequency: 'weekly', thresholdDays: 30, isCovered: false, isCustom: false },
            { frequency: 'weekly', isCovered: false, isCustom: false },
        ]);
    });

    it('shows the frequency the rules really have', () => {
        const [soat, fines] = describeBlueprint(specs, [
            rule('soat', { frequency: 'daily' }),
            rule('comparendos'),
        ]);

        expect(soat).toMatchObject({ frequency: 'daily', isCovered: true, isCustom: true });
        expect(fines).toMatchObject({ frequency: 'weekly', isCovered: true, isCustom: false });
        expect(fines.thresholdDays).toBeUndefined();
    });

    it('shows different days of notice', () => {
        const [soat] = describeBlueprint(specs, [rule('soat', { thresholdDays: 15 })]);

        expect(soat).toMatchObject({ thresholdDays: 15, isCustom: true });
    });

    it('uses the most frequent rule when a check has several', () => {
        const [soat] = describeBlueprint(specs, [
            rule('soat', { frequency: 'monthly' }),
            rule('soat', { frequency: 'custom', intervalDays: 3 }),
            rule('soat'),
        ]);

        expect(soat).toMatchObject({ frequency: 'custom', intervalDays: 3, isCustom: true });
    });

    it('treats every 7 days as weekly', () => {
        const [soat] = describeBlueprint(specs, [
            rule('soat', { frequency: 'custom', intervalDays: 7 }),
        ]);

        expect(soat.isCustom).toBe(false);
    });
});
