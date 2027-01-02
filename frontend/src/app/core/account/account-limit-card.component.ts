import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoModule } from '@jsverse/transloco';
import { StaffPermissionService } from '../permissions';
import { readAccountAccessRefusal, RequestShortage } from './account-access';
import { AccountEnvironmentService } from './account-environment.service';

/**
 * What an account without identity verification sees when its limit stops something: a request the
 * server refused, or a report that needs more requests than are left. Other buttons go inside the tag.
 */
@Component({
    selector: 'account-limit-card',
    standalone: true,
    imports: [MatIconModule, TranslocoModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    styles: [':host { display: block } :host(:empty) { display: none }'],
    template: `
        @if (message(); as said) {
            <section
                role="alert"
                data-testid="account-limit"
                class="flex items-start gap-3.5 rounded-2xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/95 via-blue-50/85 to-violet-50/90 p-4 text-left dark:border-indigo-800/60 dark:from-indigo-950/60 dark:via-blue-950/40 dark:to-violet-950/45 sm:p-5"
                *transloco="let t; read: 'accountEnv'"
            >
                <span
                    class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white max-sm:hidden"
                    aria-hidden="true"
                >
                    <mat-icon class="icon-size-5 !text-current">{{ said.icon }}</mat-icon>
                </span>
                <div class="min-w-0 flex-1">
                    @if (said.title) {
                        <h3 class="mb-1 text-base font-semibold text-indigo-950 dark:text-indigo-50">
                            {{ t('access.' + said.title, said.params) }}
                        </h3>
                    }
                    <p class="text-sm leading-relaxed text-indigo-950/80 dark:text-indigo-100/85">
                        {{ t('access.' + said.text, said.params) }}
                    </p>
                    <div class="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 empty:hidden">
                        @if (canVerify()) {
                            <button
                                type="button"
                                class="inline-flex min-h-11 items-center justify-center rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                                [disabled]="env.verifyCompanyLoading() || env.verifyStripPendingReview()"
                                (click)="env.startCompanyVerification()"
                            >
                                {{ t(env.verifyStripPendingReview() ? 'verifyStrip.pendingCta' : said.cta) }}
                            </button>
                        }
                        <ng-content />
                    </div>
                </div>
            </section>
        }
    `,
})
export class AccountLimitCardComponent {
    readonly error = input<unknown>(null);
    readonly shortage = input<RequestShortage | null>(null);
    readonly env = inject(AccountEnvironmentService);
    private readonly _permissions = inject(StaffPermissionService);

    readonly message = computed(() => {
        const short = this.shortage();
        if (short) {
            return {
                icon: 'schedule',
                title: `shortage.${short.window}Title`,
                text: short.fitsLater ? 'shortage.later' : 'shortage.text',
                params: { needed: short.needed, left: short.left, time: this.env.timeOf(short.resetAt) },
                cta: 'access.verifyCta',
            };
        }

        const refused = readAccountAccessRefusal(this.error());
        if (!refused) return null;
        if (refused.kind === 'verification_required') {
            return { icon: 'verified_user', title: 'required.title', text: 'required.text', params: {}, cta: 'access.verifyCta' };
        }

        const { window, limits, resetAt } = refused;
        const cta = 'access.refused.cta';
        // A server that only sends the message.
        if (!window || !limits || !resetAt) return { icon: 'schedule', title: '', text: 'refused.limit', params: {}, cta };

        return {
            icon: 'schedule',
            title: `refused.${window}Title`,
            text: 'refused.text',
            params: {
                limit: window === 'day' ? limits.perDay : limits.perHour,
                hour: limits.perHour,
                day: limits.perDay,
                time: this.env.timeOf(resetAt),
            },
            cta,
        };
    });

    constructor() {
        effect(() => {
            if (this.message()) this.env.dismissRefusalNotice();
        });
    }

    canVerify(): boolean {
        return !this._permissions.isStaff() || this._permissions.can('billingCredits', 'update');
    }
}
