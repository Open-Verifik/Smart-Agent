import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoModule } from '@jsverse/transloco';
import { FleetAvailableCheck } from '../smart-fleet.service';

/** Of the checks these rules use, the ones this account can't use until Verifik approves them. */
export function lockedCheckTypes(
    checks: FleetAvailableCheck[],
    rules: readonly { checkType?: string }[]
): FleetAvailableCheck['checkType'][] {
    const used = new Set(rules.map((rule) => rule.checkType));

    return checks
        .filter((check) => check.requiresApproval && used.has(check.checkType))
        .map((check) => check.checkType);
}

/** Says, before a rule is saved, that a check gives no results yet. Shows nothing otherwise. */
@Component({
    selector: 'fleet-access-notice',
    standalone: true,
    imports: [MatIconModule, TranslocoModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        @for (checkType of locked(); track checkType) {
            <div
                role="status"
                class="mt-3 flex items-start gap-2.5 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/95 via-blue-50/85 to-violet-50/90 p-3 text-xs text-indigo-950 dark:border-indigo-800/60 dark:from-indigo-950/60 dark:via-blue-950/40 dark:to-violet-950/45 dark:text-indigo-100"
            >
                <mat-icon
                    class="shrink-0 text-indigo-600 icon-size-4 dark:text-indigo-300"
                    aria-hidden="true"
                    >lock</mat-icon
                >
                <p>
                    <span class="font-semibold"
                        >{{ 'smartFleet.checkType.' + checkType | transloco }}:</span
                    >
                    {{ 'smartFleet.rules.requiresApproval' | transloco }}
                </p>
            </div>
        }
    `,
})
export class FleetAccessNoticeComponent {
    checks = input.required<FleetAvailableCheck[]>();
    rules = input.required<readonly { checkType?: string }[]>();
    locked = computed(() => lockedCheckTypes(this.checks(), this.rules()));
}
