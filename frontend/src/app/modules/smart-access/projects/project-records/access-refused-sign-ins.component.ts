import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';

import type { AuthRiskEventRow } from '../smart-access-projects.types';

const REASONS = ['not_in_whitelist', 'auth_user_blocked'];
const METHODS = ['email', 'phone', 'magicLink'];
const SHOWN = 10;

export interface RefusedSignIn {
    id: string;
    ip: string;
    method: string;
    reason: string;
    when?: string;
}

/** Attempts the project's own rules refused, newest first. */
export const refusedSignIns = (events: AuthRiskEventRow[]): RefusedSignIn[] =>
    events
        .flatMap((event) => {
            const reason = event.triggeredPolicies?.find((policy) => REASONS.includes(policy.reason))?.reason;

            if (event.decision !== 'block' || !reason) return [];

            return [
                {
                    id: event._id,
                    ip: event.ipAddress || '',
                    method: METHODS.includes(event.method ?? '') ? (event.method as string) : 'other',
                    reason,
                    when: event.createdAt,
                },
            ];
        })
        .sort((a, b) => `${b.when ?? ''}`.localeCompare(`${a.when ?? ''}`))
        .slice(0, SHOWN);

/** The page a person sees doesn't say why it refused them. The project's team reads the reason here. */
@Component({
    selector: 'access-refused-sign-ins',
    standalone: true,
    imports: [DatePipe, TranslocoModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        @if (rows().length) {
            <section
                *transloco="let t"
                aria-labelledby="refused-sign-ins-title"
                class="mt-6 rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
            >
                <h2 id="refused-sign-ins-title" class="text-base font-semibold text-zinc-900 dark:text-white">{{ t('smartAccessSignIn.refused.title') }}</h2>
                <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{{ t('smartAccessSignIn.refused.detail') }}</p>
                <ul class="mt-3 divide-y divide-zinc-200/85 dark:divide-zinc-800">
                    @for (row of rows(); track row.id) {
                        <li class="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3 text-sm text-zinc-700 dark:text-zinc-300">
                            <span class="font-medium text-zinc-900 dark:text-white">{{ t('smartAccessSignIn.refused.' + row.reason) }}</span>
                            <span class="flex flex-wrap gap-x-4 text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                                <span>{{ t('smartAccessSignIn.refused.method_' + row.method) }}</span>
                                @if (row.ip) {
                                    <span>{{ row.ip }}</span>
                                }
                                <time [attr.datetime]="row.when">{{ row.when | date: 'MMM dd, yyyy HH:mm' }}</time>
                            </span>
                        </li>
                    }
                </ul>
            </section>
        }
    `,
})
export class AccessRefusedSignInsComponent {
    events = input<AuthRiskEventRow[]>([]);

    readonly rows = computed(() => refusedSignIns(this.events()));
}
