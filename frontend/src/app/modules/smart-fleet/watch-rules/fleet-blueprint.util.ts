import { FleetFrequency, FleetWatchRule } from '../smart-fleet.service';

export interface BlueprintRuleSpec {
    checkType: FleetWatchRule['checkType'];
    frequency: FleetFrequency;
    thresholdDays?: number;
    kind: 'threshold' | 'delta';
}

/** One check of a ready-made set, as it runs today or as the set would create it. */
export interface BlueprintCheck {
    checkType: FleetWatchRule['checkType'];
    frequency: FleetFrequency;
    intervalDays?: number | null;
    thresholdDays?: number | null;
    /** An active fleet-wide rule already watches this check. */
    isCovered: boolean;
    /** That rule runs at another pace, or warns with other notice, than the set says. */
    isCustom: boolean;
}

export const FREQUENCY_DAYS: Record<Exclude<FleetFrequency, 'custom'>, number> = {
    daily: 1,
    weekly: 7,
    biweekly: 14,
    monthly: 30,
};

function daysBetweenChecks(rule: { frequency?: FleetFrequency; intervalDays?: number | null }): number {
    const frequency = rule.frequency || 'weekly';

    return frequency === 'custom' ? Number(rule.intervalDays) || 7 : FREQUENCY_DAYS[frequency];
}

/**
 * What a ready-made set really does for this fleet. Applying a set never changes the rules that
 * exist, so the card must show their settings. With several rules for a check, the most frequent
 * one sets the pace.
 */
export function describeBlueprint(
    specs: readonly BlueprintRuleSpec[],
    fleetRules: readonly FleetWatchRule[]
): BlueprintCheck[] {
    return specs.map((spec) => {
        const [rule] = fleetRules
            .filter((entry) => entry.checkType === spec.checkType)
            .sort((left, right) => daysBetweenChecks(left) - daysBetweenChecks(right));

        if (!rule) return { ...spec, isCovered: false, isCustom: false };

        const thresholdDays = spec.thresholdDays && (rule.thresholdDays ?? spec.thresholdDays);

        return {
            checkType: spec.checkType,
            frequency: rule.frequency || 'weekly',
            intervalDays: rule.intervalDays,
            thresholdDays,
            isCovered: true,
            isCustom:
                daysBetweenChecks(rule) !== daysBetweenChecks(spec) ||
                thresholdDays !== spec.thresholdDays,
        };
    });
}
