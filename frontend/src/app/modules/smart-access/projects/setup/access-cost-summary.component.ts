import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    DestroyRef,
    Input,
    OnChanges,
    OnDestroy,
    computed,
    inject,
    signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';
import { UserService } from 'app/core/user/user.service';
import {
    formatUsd,
    resolveUnifiedPlanTier,
    type UnifiedPlanInfo,
    type UnifiedPlanTier,
} from 'app/modules/smart-enroll/projects/unified-billing.util';
import { Subscription, startWith } from 'rxjs';
import {
    ACTIVE_USER_INCLUDED_CHECKS,
    DEFAULT_ESTIMATE_PEOPLE,
    DEFAULT_ESTIMATE_SIGN_INS,
    SMART_ACCESS_PRICES,
    estimateSmartAccessCost,
    normalizeHumanIdBilling,
    type HumanIdBillingMode,
    type SmartAccessCostEstimate,
    type SmartAccessOptionCost,
} from '../smart-access-billing.util';

const PLAN_NAMES: Record<Exclude<UnifiedPlanTier, 'payg'>, string> = {
    basic: 'SmartBasic',
    plus: 'SmartPlus',
    business: 'SmartBusiness',
    enterprise: 'SmartEnterprise',
};

const MAX_PEOPLE = 100_000_000;
const MAX_SIGN_INS = 10_000;

interface LoginSettingsSnapshot {
    allowDirectHumanIdInput?: boolean | null;
    humanIdBilling?: string | null;
    email?: boolean | null;
    phone?: boolean | null;
}

/**
 * Live monthly cost card for the SmartAccess setup wizard: passkeys free up to 50,000 people,
 * HumanID at the account's plan price, and both HumanID billing options side by side for the
 * number of people and sign-ins the customer expects.
 */
@Component({
    selector: 'access-cost-summary',
    standalone: true,
    imports: [CommonModule, RouterModule, MatIconModule, TranslocoModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    styles: [
        `
            :host {
                display: block;
            }
            .cost-num {
                font-variant-numeric: tabular-nums;
            }
            .cost-glow {
                animation: access-cost-glow 6s ease-in-out infinite alternate;
            }
            .cost-option {
                transition:
                    border-color 160ms ease,
                    box-shadow 160ms ease,
                    background-color 160ms ease;
            }
            @keyframes access-cost-glow {
                from {
                    transform: translate3d(0, 0, 0) scale(1);
                    opacity: 0.55;
                }
                to {
                    transform: translate3d(-12px, 10px, 0) scale(1.15);
                    opacity: 0.9;
                }
            }
            @media (prefers-reduced-motion: reduce) {
                .cost-glow {
                    animation: none;
                }
                .cost-option {
                    transition: none;
                }
            }
        `,
    ],
    template: `
        <ng-container *transloco="let t; read: 'smartAccessBilling.cost'">
            <section
                class="relative overflow-hidden rounded-2xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/95 via-blue-50/85 to-violet-50/90 p-5 shadow-sm dark:border-indigo-800/60 dark:from-indigo-950/60 dark:via-blue-950/40 dark:to-violet-950/45"
                aria-labelledby="access-cost-heading"
                data-testid="access-cost-summary"
            >
                <span
                    class="cost-glow pointer-events-none absolute -top-12 -right-10 h-36 w-36 rounded-full bg-indigo-400/25 blur-2xl dark:bg-indigo-500/20"
                    aria-hidden="true"
                ></span>

                <div class="relative flex flex-wrap items-start justify-between gap-4">
                    <div class="flex min-w-0 items-start gap-3">
                        <span
                            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-500/20 bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm"
                            aria-hidden="true"
                        >
                            <mat-icon class="!h-5 !w-5 !text-[20px] !text-current">payments</mat-icon>
                        </span>
                        <div class="min-w-0">
                            <h3 id="access-cost-heading" class="m-0 text-sm font-semibold text-indigo-950 dark:text-white">
                                {{ t('title') }}
                            </h3>
                            <p class="m-0 mt-0.5 text-xs text-indigo-900/80 dark:text-indigo-100/80">
                                {{ t('subtitle', { plan: planLabel() }) }}
                            </p>
                        </div>
                    </div>

                    <div class="text-right" aria-live="polite">
                        <div
                            class="cost-num text-3xl font-semibold tracking-tight text-indigo-950 dark:text-white"
                            data-testid="access-cost-total"
                        >
                            {{ money(sandboxMode() ? 0 : estimate().total) }}
                        </div>
                        <div class="text-[11px] font-medium text-indigo-900/75 dark:text-indigo-100/75">
                            {{ sandboxMode() ? t('sandbox') : t('total_label') }}
                        </div>
                    </div>
                </div>

                <!-- Estimate inputs -->
                <div class="relative mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <label class="flex flex-col gap-1 text-xs font-medium text-indigo-950 dark:text-indigo-50">
                        <span>{{ t('people_label') }}</span>
                        <input
                            type="number"
                            inputmode="numeric"
                            min="0"
                            step="100"
                            class="cost-num w-full rounded-xl border border-indigo-200 bg-white/85 px-3 py-2 text-sm font-semibold text-indigo-950 shadow-xs outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25 dark:border-indigo-700 dark:bg-indigo-950/50 dark:text-white"
                            data-testid="access-cost-people"
                            [value]="people()"
                            (input)="setPeople($event)"
                        />
                    </label>
                    <label class="flex flex-col gap-1 text-xs font-medium text-indigo-950 dark:text-indigo-50">
                        <span>{{ t('sign_ins_label') }}</span>
                        <input
                            type="number"
                            inputmode="numeric"
                            min="1"
                            step="1"
                            class="cost-num w-full rounded-xl border border-indigo-200 bg-white/85 px-3 py-2 text-sm font-semibold text-indigo-950 shadow-xs outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25 dark:border-indigo-700 dark:bg-indigo-950/50 dark:text-white"
                            data-testid="access-cost-sign-ins"
                            [value]="signIns()"
                            (input)="setSignIns($event)"
                        />
                    </label>
                </div>

                <!-- Passkeys -->
                <div
                    class="relative mt-4 flex items-start justify-between gap-3 border-b border-indigo-200/60 pb-3 text-xs dark:border-indigo-800/40"
                    data-testid="access-cost-passkeys"
                >
                    <span class="flex min-w-0 items-start gap-2 text-indigo-950 dark:text-indigo-50">
                        <mat-icon class="!h-4 !w-4 shrink-0 !text-[16px] text-indigo-600 dark:text-indigo-300">key</mat-icon>
                        <span class="min-w-0">
                            <span class="block font-semibold">{{ t('passkeys_title') }}</span>
                            <span class="block opacity-80">{{ t('free_people', { free: count(estimate().freePeople) }) }}</span>
                            @if (estimate().extraPeople > 0) {
                                <span class="mt-0.5 block opacity-80" data-testid="access-cost-extra-people">
                                    @if (!estimate().humanIdOn) {
                                        {{
                                            t('extra_people', {
                                                count: count(estimate().extraPeople),
                                                free: count(estimate().freePeople),
                                                price: price(extraPersonPrice()),
                                            })
                                        }}
                                    } @else {
                                        {{ t('extra_people_waived', { free: count(estimate().freePeople) }) }}
                                    }
                                </span>
                            }
                        </span>
                    </span>
                    <span class="cost-num shrink-0 font-semibold text-indigo-950 dark:text-white">
                        {{ money(peopleAmount()) }}
                    </span>
                </div>

                <!-- HumanID -->
                @if (estimate().humanIdOn) {
                    <div class="relative mt-3" data-testid="access-cost-humanid">
                        <div class="flex items-center gap-2 text-xs font-semibold text-indigo-950 dark:text-indigo-50">
                            <mat-icon class="!h-4 !w-4 !text-[16px] text-indigo-600 dark:text-indigo-300">fingerprint</mat-icon>
                            {{ t('humanid_title') }}
                        </div>

                        <div class="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            @for (option of options(); track option.mode) {
                                <div
                                    class="cost-option rounded-xl border bg-white/80 p-3 dark:bg-indigo-950/40"
                                    [ngClass]="
                                        option.mode === estimate().selected
                                            ? 'border-indigo-500 shadow-sm ring-1 ring-indigo-500/40 dark:border-indigo-400'
                                            : 'border-indigo-200/80 dark:border-indigo-800/60'
                                    "
                                    [attr.data-testid]="'access-cost-option-' + option.mode"
                                >
                                    <div class="flex flex-wrap items-center gap-1.5">
                                        <span class="text-xs font-semibold text-indigo-950 dark:text-white">
                                            {{ option.mode === 'active_user' ? t('active_user') : t('per_check') }}
                                        </span>
                                        @if (option.mode === estimate().selected) {
                                            <span
                                                class="rounded-full bg-indigo-600 px-1.5 py-px text-[10px] font-semibold text-white"
                                            >
                                                {{ t('your_choice') }}
                                            </span>
                                        }
                                        @if (option.mode === estimate().cheaper) {
                                            <span
                                                class="rounded-full border border-emerald-300 bg-emerald-50 px-1.5 py-px text-[10px] font-semibold text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200"
                                                data-testid="access-cost-cheaper"
                                            >
                                                {{ t('costs_less') }}
                                            </span>
                                        }
                                    </div>
                                    <div class="cost-num mt-1.5 text-xl font-semibold tracking-tight text-indigo-950 dark:text-white">
                                        {{ money(option.humanIdAmount) }}
                                        <span class="text-[11px] font-medium opacity-70">{{ t('per_month') }}</span>
                                    </div>
                                    <div class="cost-num mt-0.5 text-[11px] text-indigo-900/80 dark:text-indigo-100/80">
                                        @if (option.mode === 'active_user') {
                                            {{
                                                t('active_user_line', {
                                                    people: count(estimate().people),
                                                    price: price(option.unitPrice),
                                                })
                                            }}
                                        } @else {
                                            {{
                                                t('per_check_line', {
                                                    people: count(estimate().people),
                                                    signIns: count(estimate().signInsPerPerson),
                                                    price: price(option.unitPrice),
                                                })
                                            }}
                                        }
                                    </div>
                                    @if (option.mode === 'active_user') {
                                        <div class="mt-0.5 text-[11px] text-indigo-900/80 dark:text-indigo-100/80">
                                            {{
                                                includedChecks === null
                                                    ? t('active_user_unlimited')
                                                    : t('active_user_capped', { checks: count(includedChecks) })
                                            }}
                                        </div>
                                    }
                                </div>
                            }
                        </div>

                        <div
                            class="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-indigo-950 dark:text-indigo-50"
                            aria-live="polite"
                        >
                            <span class="inline-flex min-w-0 items-start gap-1.5 font-medium">
                                <mat-icon
                                    class="!h-4 !w-4 shrink-0 !text-[16px] text-emerald-600 dark:text-emerald-400"
                                    aria-hidden="true"
                                >
                                    {{ estimate().cheaper ? 'savings' : 'balance' }}
                                </mat-icon>
                                <span data-testid="access-cost-verdict">{{ verdict(t) }}</span>
                            </span>
                            @if (switchTarget(); as target) {
                                <button
                                    type="button"
                                    class="inline-flex shrink-0 items-center gap-1 rounded-full border border-indigo-300 bg-white/85 px-3 py-1 text-[11px] font-semibold text-indigo-800 shadow-xs transition hover:border-indigo-500 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50 dark:border-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-100"
                                    data-testid="access-cost-switch"
                                    [disabled]="disabled"
                                    (click)="choose(target)"
                                >
                                    {{ target === 'active_user' ? t('switch_to_active_user') : t('switch_to_per_check') }}
                                </button>
                            }
                        </div>
                    </div>
                } @else {
                    <p
                        class="relative m-0 mt-3 flex items-start gap-2 text-xs text-indigo-900/85 dark:text-indigo-100/85"
                        data-testid="access-cost-humanid-off"
                    >
                        <mat-icon class="!h-4 !w-4 shrink-0 !text-[16px] text-indigo-600 dark:text-indigo-300">fingerprint</mat-icon>
                        <span>{{ t('humanid_off', { price: price(estimate().activeUser.unitPrice) }) }}</span>
                    </p>
                }

                <!-- Plan discounts -->
                <div class="relative mt-4 border-t border-indigo-200/60 pt-3 dark:border-indigo-800/40">
                    <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span class="font-semibold text-indigo-950 dark:text-indigo-50">{{ t('plans_title') }}</span>
                        <a
                            routerLink="/subscription-plans"
                            [queryParams]="{ focus: 'smart-access' }"
                            class="inline-flex items-center gap-1 font-semibold text-indigo-700 underline-offset-4 hover:underline dark:text-indigo-200"
                        >
                            {{ t('plans_link') }}
                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px] !text-current">arrow_forward</mat-icon>
                        </a>
                    </div>
                    <ul class="m-0 mt-2 flex list-none flex-wrap gap-1.5 p-0" data-testid="access-cost-plans">
                        @for (plan of estimate().plans; track plan.tier) {
                            <li
                                class="cost-num inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px]"
                                [ngClass]="
                                    plan.tier === estimate().tier
                                        ? 'border-indigo-500 bg-indigo-600 font-semibold text-white'
                                        : 'border-indigo-200 bg-white/70 text-indigo-900 dark:border-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-100'
                                "
                                [attr.aria-current]="plan.tier === estimate().tier ? 'true' : null"
                                [attr.data-testid]="'access-cost-plan-' + plan.tier"
                            >
                                <span>{{ planName(plan.tier, t) }}</span>
                                <span class="font-semibold">{{ price(plan.activeUser) }}</span>
                                @if (plan.discountPct > 0) {
                                    <span class="opacity-85">{{ t('plan_off', { pct: plan.discountPct }) }}</span>
                                }
                            </li>
                        }
                    </ul>
                    <p class="m-0 mt-1.5 text-[11px] text-indigo-900/75 dark:text-indigo-100/75">
                        {{ t('plans_note') }}
                    </p>
                </div>

                @if (otherMethodsOn()) {
                    <p class="relative m-0 mt-3 text-[11px] text-indigo-900/75 dark:text-indigo-100/75">
                        {{ t('other_methods_note') }}
                    </p>
                }
            </section>
        </ng-container>
    `,
})
export class AccessCostSummaryComponent implements OnChanges, OnDestroy {
    private _userService = inject(UserService);
    private _destroyRef = inject(DestroyRef);
    private _formSub?: Subscription;

    @Input({ required: true }) form!: FormGroup;
    /** True while the wizard is loading or saving: the switch button is off. */
    @Input() disabled = false;

    readonly includedChecks = ACTIVE_USER_INCLUDED_CHECKS;

    readonly planInfo = signal<UnifiedPlanInfo>(resolveUnifiedPlanTier(null));
    readonly sandboxMode = signal(false);
    readonly people = signal(DEFAULT_ESTIMATE_PEOPLE);
    readonly signIns = signal(DEFAULT_ESTIMATE_SIGN_INS);

    private readonly _settings = signal<LoginSettingsSnapshot>({});

    readonly estimate = computed<SmartAccessCostEstimate>(() =>
        estimateSmartAccessCost({
            tier: this.planInfo().tier,
            people: this.people(),
            signInsPerPerson: this.signIns(),
            humanIdOn: Boolean(this._settings().allowDirectHumanIdInput),
            mode: this._settings().humanIdBilling,
        })
    );

    readonly options = computed<SmartAccessOptionCost[]>(() => [this.estimate().activeUser, this.estimate().perCheck]);

    /** Charge for people above the free amount with the current settings. */
    readonly peopleAmount = computed(() => {
        const e = this.estimate();
        if (this.sandboxMode()) return 0;
        // With HumanID on, the estimate assumes everyone signs in with it, and those people are not counted.
        return e.humanIdOn ? 0 : e.passkeysAmount;
    });

    readonly extraPersonPrice = computed(() => SMART_ACCESS_PRICES.extraPerson[this.estimate().tier]);

    /** The option to offer a switch to: the cheaper one, when it is not the chosen one. */
    readonly switchTarget = computed<HumanIdBillingMode | null>(() => {
        const e = this.estimate();
        return e.humanIdOn && e.cheaper && e.cheaper !== e.selected ? e.cheaper : null;
    });

    readonly otherMethodsOn = computed(() => Boolean(this._settings().email || this._settings().phone));

    readonly planLabel = computed(() => this.planInfo().label);

    constructor() {
        this._userService.user$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((user) => {
            if (!user) return;
            this.planInfo.set(resolveUnifiedPlanTier(user));
            this.sandboxMode.set(Boolean(user.clientSettings?.sandboxMode ?? user.settings?.sandboxMode ?? false));
        });
    }

    ngOnChanges(): void {
        this._formSub?.unsubscribe();
        const group = this._loginSettings;
        if (!group) return;
        this._formSub = group.valueChanges.pipe(startWith(null)).subscribe(() => {
            this._settings.set(group.getRawValue() as LoginSettingsSnapshot);
        });
    }

    ngOnDestroy(): void {
        this._formSub?.unsubscribe();
    }

    setPeople(event: Event): void {
        this.people.set(this._readCount(event, 0, MAX_PEOPLE));
    }

    setSignIns(event: Event): void {
        this.signIns.set(this._readCount(event, 1, MAX_SIGN_INS));
    }

    /** Saves the billing option on the wizard form, as the choice tiles do. */
    choose(mode: HumanIdBillingMode): void {
        const control = this._loginSettings?.get('humanIdBilling');
        if (this.disabled || !control || normalizeHumanIdBilling(control.value) === mode) return;
        control.setValue(mode);
        control.markAsDirty();
    }

    verdict(t: (key: string, params?: Record<string, unknown>) => string): string {
        const e = this.estimate();
        const params = {
            amount: this.money(e.savings),
            signIns: this.count(e.signInsPerPerson),
            breakEven: this.count(e.breakEvenSignIns),
        };
        if (e.cheaper === 'active_user') return t('verdict_active_user', params);
        if (e.cheaper === 'per_check') return t('verdict_per_check', params);
        return t('verdict_equal', params);
    }

    planName(tier: UnifiedPlanTier, t: (key: string) => string): string {
        return tier === 'payg' ? t('plan_payg') : PLAN_NAMES[tier];
    }

    /** Monthly amounts: always two decimals. */
    money(value: number): string {
        return formatUsd(value, 2);
    }

    /** Unit prices: two decimals, or three when the price needs them ($0.095). */
    price(value: number): string {
        return formatUsd(value, Math.round(value * 1000) % 10 === 0 ? 2 : 3);
    }

    count(value: number): string {
        return (Number.isFinite(value) ? value : 0).toLocaleString('en-US');
    }

    private get _loginSettings(): FormGroup | null {
        return (this.form?.get('projectFlow.loginSettings') as FormGroup | null) ?? null;
    }

    private _readCount(event: Event, minimum: number, maximum: number): number {
        const raw = Number((event.target as HTMLInputElement | null)?.value);
        if (!Number.isFinite(raw)) return minimum;
        return Math.min(maximum, Math.max(minimum, Math.floor(raw)));
    }
}
