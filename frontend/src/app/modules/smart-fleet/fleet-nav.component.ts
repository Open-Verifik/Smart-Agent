import { CommonModule } from '@angular/common';
import {
    afterNextRender,
    Component,
    computed,
    effect,
    ElementRef,
    EventEmitter,
    inject,
    Input,
    OnInit,
    Output,
    signal,
    viewChild,
    ViewEncapsulation,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterModule } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { AccountEnvironmentService } from 'app/core/account/account-environment.service';
import { UnifiedCreditChipComponent } from 'app/modules/smart-enroll/projects/unified-credit-chip.component';
import { catchError, firstValueFrom, forkJoin, of } from 'rxjs';
import { FleetAssetFilters, SmartFleetService } from './smart-fleet.service';

interface FleetNavItem {
    link: string;
    exact: boolean;
    icon: string;
    label: string;
    showAlertBadge?: boolean;
}

@Component({
    selector: 'fleet-nav',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        TranslocoModule,
        MatIconModule,
        MatProgressSpinnerModule,
        UnifiedCreditChipComponent,
    ],
    encapsulation: ViewEncapsulation.None,
    styles: [
        `
            fleet-nav {
                display: block;
            }

            fleet-nav .fleet-nav {
                display: flex;
                flex-wrap: nowrap;
                align-items: center;
                gap: 0.25rem;
                width: 100%;
                overflow-x: auto;
                overflow-y: hidden;
                scroll-snap-type: inline proximity;
                overscroll-behavior-x: contain;
                scrollbar-width: none;
                -webkit-overflow-scrolling: touch;
            }

            fleet-nav .fleet-nav::-webkit-scrollbar {
                display: none;
            }

            fleet-nav .fleet-nav__link {
                position: relative;
                display: inline-flex;
                flex: 0 0 auto;
                align-items: center;
                justify-content: center;
                gap: 0.45rem;
                min-height: 2.75rem;
                padding: 0.7rem 0.875rem;
                font-size: 0.8125rem;
                font-weight: 500;
                line-height: 1.25;
                white-space: nowrap;
                scroll-snap-align: start;
                text-decoration: none;
                color: rgb(113 113 122);
                transition: color 150ms ease;
                -webkit-tap-highlight-color: transparent;
            }

            fleet-nav .fleet-nav__link::after {
                content: "";
                position: absolute;
                inset-inline: 0.5rem;
                inset-block-end: 0;
                block-size: 2px;
                border-radius: 9999px;
                background-color: transparent;
                transition: background-color 150ms ease;
            }

            fleet-nav .fleet-nav__link:hover {
                color: rgb(24 24 27);
            }

            fleet-nav .fleet-nav__link:focus-visible {
                outline: 2px solid var(--fleet-focus, #2563eb);
                outline-offset: -2px;
                border-radius: 0.375rem;
            }

            fleet-nav .fleet-nav__link[aria-current="page"] {
                color: rgb(24 24 27);
                font-weight: 600;
            }

            fleet-nav .fleet-nav__link[aria-current="page"]::after {
                background-color: #18181b;
                border-block-end: 2px solid currentColor;
            }

            .dark fleet-nav .fleet-nav__link {
                color: rgb(161 161 170);
            }

            .dark fleet-nav .fleet-nav__link:hover {
                color: rgb(250 250 250);
            }

            .dark fleet-nav .fleet-nav__link[aria-current="page"] {
                color: rgb(255 255 255);
            }

            .dark fleet-nav .fleet-nav__link[aria-current="page"]::after {
                background-color: #fafafa;
            }

            fleet-nav .fleet-nav__link mat-icon {
                flex-shrink: 0;
                width: 1rem;
                height: 1rem;
                font-size: 1rem;
                line-height: 1rem;
            }

            fleet-nav .fleet-nav__label {
                font-size: 0.8125rem;
                line-height: 1.25;
            }

            fleet-nav .mat-mdc-progress-spinner {
                --mdc-circular-progress-active-indicator-color: currentColor;
            }
        `,
    ],
    template: `
        <div class="flex flex-col gap-3">
            <nav
                #navStrip
                class="fleet-nav fleet-scroll-fade -mx-1 border-b border-zinc-200/80 bg-white px-1 dark:border-zinc-800 dark:bg-zinc-950"
                [attr.aria-label]="'smartFleet.title' | transloco"
            >
                @for (item of items; track item.link) {
                    <a
                        [routerLink]="item.link"
                        class="fleet-nav__link"
                        [attr.aria-current]="isActive(item) ? 'page' : null"
                    >
                        <mat-icon class="shrink-0" aria-hidden="true">{{ item.icon }}</mat-icon>
                        <span class="fleet-nav__label">{{ item.label | transloco }}</span>
                        @if (item.showAlertBadge && openAlertsCount() > 0) {
                            <span
                                class="inline-flex min-w-[1.25rem] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold leading-none tabular-nums"
                                [ngClass]="
                                    criticalAlertsCount() > 0
                                        ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                                        : isActive(item)
                                          ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                          : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                                "
                                [attr.aria-label]="
                                    'smartFleet.nav.openAlertsCount'
                                        | transloco: { count: openAlertsCount() }
                                "
                            >
                                {{ openAlertsCount() > 99 ? '99+' : openAlertsCount() }}
                            </span>
                        }
                    </a>
                }
            </nav>

            @if (env.isSandboxModeActive()) {
                <div
                    class="fleet-demo-banner flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-4 py-2.5 text-sm dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900"
                    role="region"
                    [attr.aria-label]="'smartFleet.sandbox.labTitle' | transloco"
                >
                    <div class="flex min-w-0 flex-wrap items-center gap-2.5">
                        <span
                            class="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/80 bg-white/90 px-2.5 py-0.5 text-xs font-semibold text-indigo-800 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-200"
                        >
                            <span
                                class="h-1.5 w-1.5 rounded-full bg-emerald-500"
                                aria-hidden="true"
                            ></span>
                            {{ 'smartFleet.sandbox.labTitle' | transloco }}
                        </span>
                        <span class="text-xs text-zinc-600 dark:text-zinc-300 max-sm:sr-only sm:text-sm">
                            {{ 'smartFleet.sandbox.instantIndicator' | transloco }}
                        </span>
                    </div>

                    <div class="fleet-phone-actions flex flex-wrap items-center gap-2">
                        <button
                            type="button"
                            class="fleet-tactile-btn inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                            [disabled]="sandboxWorking()"
                            (click)="seedDemo()"
                        >
                            @if (sandboxAction() === 'seed') {
                                <mat-spinner diameter="14"></mat-spinner>
                                <span>{{ 'smartFleet.sandbox.loadingDemo' | transloco }}</span>
                            } @else {
                                <mat-icon class="!h-4 !w-4 !text-[16px] leading-4 !text-white dark:!text-zinc-900" aria-hidden="true">bolt</mat-icon>
                                <span>{{ 'smartFleet.sandbox.loadDemo' | transloco }}</span>
                            }
                        </button>

                        <button
                            type="button"
                            class="fleet-tactile-btn inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                            [disabled]="sandboxWorking()"
                            (click)="resetDemo()"
                        >
                            @if (sandboxAction() === 'reset') {
                                <mat-spinner diameter="14"></mat-spinner>
                                <span>{{ 'smartFleet.sandbox.resettingDemo' | transloco }}</span>
                            } @else {
                                <mat-icon class="!h-4 !w-4 !text-[16px] leading-4" aria-hidden="true">restart_alt</mat-icon>
                                <span>{{ 'smartFleet.sandbox.resetDemo' | transloco }}</span>
                            }
                        </button>
                    </div>
                </div>
            } @else if (showCreditsChip) {
                <unified-credit-chip product="smartFleet" class="block [&>div]:!mb-0" />
            }
        </div>
    `,
})
export class FleetNavComponent implements OnInit {
    private _router = inject(Router);
    private _fleet = inject(SmartFleetService);
    private _snackBar = inject(MatSnackBar);
    private _transloco = inject(TranslocoService);
    readonly env = inject(AccountEnvironmentService);

    /**
     * Option A: Hide the 68px Unified Credits banner on operational & demo routes by default;
     * opt-in only when explicitly requested.
     */
    @Input() showCreditsChip = false;

    @Output() sandboxDemoAction = new EventEmitter<'seeded' | 'reset'>();

    private readonly _navStrip = viewChild<ElementRef<HTMLElement>>('navStrip');

    readonly sandboxAction = signal<'seed' | 'reset' | null>(null);
    readonly sandboxWorking = computed(() => this.sandboxAction() !== null);

    readonly openAlertsCount = computed(() => this._fleet.dashboard()?.alerts?.openTotal ?? 0);
    readonly criticalAlertsCount = computed(
        () => this._fleet.dashboard()?.alerts?.severity?.open?.critical ?? 0
    );

    readonly items: FleetNavItem[] = [
        {
            link: '/smart-fleet',
            exact: true,
            icon: 'space_dashboard',
            label: 'smartFleet.nav.overview',
        },
        {
            link: '/smart-fleet/assets',
            exact: false,
            icon: 'directions_car',
            label: 'smartFleet.nav.assets',
        },
        {
            link: '/smart-fleet/watch-rules',
            exact: false,
            icon: 'rule',
            label: 'smartFleet.nav.watchRules',
        },
        {
            link: '/smart-fleet/alerts',
            exact: false,
            icon: 'notifications_active',
            label: 'smartFleet.nav.alerts',
            showAlertBadge: true,
        },
        {
            link: '/smart-fleet/live-demo',
            exact: false,
            icon: 'view_in_ar',
            label: 'smartFleet.nav.liveDemo',
        },
    ];

    constructor() {
        afterNextRender(() => this._revealActiveTab());

        effect(() => {
            if (this.env.isAuthenticated()) {
                this._fleet.ensureDashboard();
            }
        });
    }

    ngOnInit(): void {
        if (this.env.isAuthenticated()) {
            this._fleet.ensureDashboard();
        }
    }

    isActive(item: FleetNavItem): boolean {
        return this._router.isActive(item.link, {
            paths: item.exact ? 'exact' : 'subset',
            queryParams: 'ignored',
            fragment: 'ignored',
            matrixParams: 'ignored',
        });
    }

    /** On a phone the strip scrolls sideways, so bring the current page's tab into sight. */
    private _revealActiveTab(): void {
        const strip = this._navStrip()?.nativeElement;
        const active = strip?.querySelector<HTMLElement>('[aria-current="page"]');

        if (!strip || !active) return;

        const offset = active.getBoundingClientRect().left - strip.getBoundingClientRect().left;

        strip.scrollLeft += offset - (strip.clientWidth - active.offsetWidth) / 2;
    }

    async seedDemo(): Promise<void> {
        if (this.sandboxWorking()) return;

        this.sandboxAction.set('seed');

        try {
            await firstValueFrom(this._fleet.seedSandboxDemo());
            await this._refreshFleetData();
            this.sandboxDemoAction.emit('seeded');
            this._snackBar.open(
                this._transloco.translate('smartFleet.sandbox.seedSuccess'),
                undefined,
                { duration: 3500 }
            );
        } catch (err) {
            console.error('[SmartFleet] seedSandboxDemo error', err);
            this._snackBar.open(
                this._transloco.translate('smartFleet.sandbox.seedError'),
                undefined,
                { duration: 4000 }
            );
        } finally {
            this.sandboxAction.set(null);
        }
    }

    async resetDemo(): Promise<void> {
        if (this.sandboxWorking()) return;

        this.sandboxAction.set('reset');

        try {
            await firstValueFrom(this._fleet.resetSandboxDemo());
            await this._refreshFleetData();
            this.sandboxDemoAction.emit('reset');
            this._snackBar.open(
                this._transloco.translate('smartFleet.sandbox.resetSuccess'),
                undefined,
                { duration: 3500 }
            );
        } catch (err) {
            console.error('[SmartFleet] resetSandboxDemo error', err);
            this._snackBar.open(
                this._transloco.translate('smartFleet.sandbox.resetError'),
                undefined,
                { duration: 4000 }
            );
        } finally {
            this.sandboxAction.set(null);
        }
    }

    private _currentAssetFilters(): FleetAssetFilters {
        const tree = this._router.parseUrl(this._router.url);
        const type = tree.queryParams['type'];

        return type === 'driver' || type === 'vehicle' ? { type } : {};
    }

    private async _refreshFleetData(): Promise<void> {
        await firstValueFrom(
            forkJoin([
                this._fleet.getDashboard().pipe(catchError(() => of(null))),
                this._fleet.getAssets(this._currentAssetFilters()).pipe(catchError(() => of(null))),
                this._fleet.getWatchRules().pipe(catchError(() => of(null))),
                this._fleet.getAlerts().pipe(catchError(() => of(null))),
            ])
        );
    }
}
