import { CommonModule, DOCUMENT, NgTemplateOutlet } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, computed, DestroyRef, effect, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FuseConfigService } from '@fuse/services/config/config.service';
import type { FuseConfig } from '@fuse/services/config/config.types';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { StaffPermissionService } from 'app/core/permissions';
import { DesignSwitchComponent } from 'app/core/screen-design/design-switch.component';
import { ScreenDesignService } from 'app/core/screen-design/screen-design.service';
import { environment } from 'environments/environment';
import { AppNotificationsService } from 'app/core/notifications/app-notifications.service';
import { Onboarding, OnboardingService } from 'app/core/services/onboarding.service';
import { ApexOptions, NgApexchartsModule } from 'ng-apexcharts';
import { catchError, map, of, switchMap } from 'rxjs';
import { AccountEnvironmentService } from '../../core/account/account-environment.service';
import { shouldDeferCompanyVerificationDeepLink } from '../../core/account/company-verification-link';
import { SessionService } from '../../core/services/session.service';
import { UserService } from '../../core/user/user.service';
import type {
    BringBackOffer,
    PendingWelcomeCredits,
    SmartAgentWeekOneUsd50Promotion,
} from '../../core/user/user.types';
import { AuthModalComponent } from '../../layout/common/auth-modal/auth-modal.component';
import { QuickChatService } from '../../layout/common/quick-chat/quick-chat.service';
import { BringBackOfferModalComponent } from './bring-back-offer-modal/bring-back-offer-modal.component';
import {
    dismissBringBackModal,
    isBringBackModalDismissed,
} from './bring-back-offer-modal/bring-back-offer-storage';
import { HomeGetStartedComponent } from './get-started/get-started.component';
import { HomeNotificationBannersComponent } from './home-notification-banners/home-notification-banners.component';
import { DashboardData, HomeService } from './home.service';
import { HomeOverviewComponent, type HomeNews, type HomeOffer } from './overview/home-overview.component';
import { OnboardingQuestsComponent } from './onboarding-quests/onboarding-quests.component';
import { OnboardingExplanationModalComponent } from './onboarding-explanation-modal/onboarding-explanation-modal.component';
import { HomeTutorialModalComponent } from './tutorial-modal/tutorial-modal.component';
import { UsageGlobeComponent, UsageGlobeService } from './usage-globe/usage-globe.component';
import {
    aggregateWeeklyBuckets,
    buildTopEndpointsPodium,
    computeNiceIntegerYAxisMax,
    dropFutureDays,
    hasWeeklyActivity,
    humanizeServiceCode,
    PodiumEntry,
    resolveServiceDistributionItems,
    ServiceDistributionItem,
} from './home-dashboard.util';
import { SeasonalThemeService } from 'app/core/appearance/seasonal-theme.service';
import { VerifikSnowfallComponent } from 'app/shared/components/snowfall/snowfall.component';

type ShortcutAccent = 'blue' | 'sky' | 'emerald' | 'indigo' | 'zinc' | 'rose';
type ShortcutTier = 'featured' | 'build' | 'observe' | 'billing';

interface ChartTheme {
    isDark: boolean;
    tooltipTheme: 'light' | 'dark';
    chartForeColor: string;
    axisLabelColor: string;
    gridBorderColor: string;
    chartBg: string;
    surfaceBg: string;
    areaColors: string[];
    barColor: string;
    dataLabelColor: string;
}

interface ShortcutItem {
    id: string;
    titleKey: string;
    subtitleKey: string;
    icon: string;
    tier: ShortcutTier;
    accent: ShortcutAccent;
    link?: string;
    action?: 'support-tickets';
}

export interface HomeOnboardingProfileSnapshot {
    completedAt?: string | null;
    primaryGoal?: string | null;
    userStage?: string | null;
    primaryCountry?: string | null;
    targetCountries?: string[];
    targetEndpoints?: string[];
    expectedMonthlyVolume?: string | null;
    recommendedTier?: string | null;
}

export interface PersonalizedGoalAction {
    goalLabel: string;
    ctaLabel: string;
    icon: string;
    route?: string;
    queryParams?: Record<string, string>;
    externalUrl?: string;
}

const WHATS_NEW_BILLING_DISMISSED_KEY = 'verifik_whats_new_unified_billing_dismissed_v1';

export function resolvePersonalizedGoalAction(
    profile: HomeOnboardingProfileSnapshot | null | undefined
): PersonalizedGoalAction | null {
    if (!profile) return null;
    const goal = String(profile.primaryGoal || '').trim();
    const primaryCountry = String(profile.primaryCountry || profile.targetCountries?.[0] || '').trim();
    const countryParams = primaryCountry ? { country: primaryCountry } : undefined;

    switch (goal) {
        case 'full_kyc':
            return {
                goalLabel: 'Full KYC Onboarding (SmartEnroll)',
                ctaLabel: 'Open SmartEnroll Projects',
                icon: 'badge',
                route: '/smart-enroll/projects',
            };
        case 'full_kyb':
            return {
                goalLabel: 'Full KYB Verification (SmartBusiness)',
                ctaLabel: 'Open SmartBusiness Projects',
                icon: 'domain',
                route: '/smart-business/projects',
            };
        case 'smart_access_auth':
            return {
                goalLabel: 'Passwordless Auth (SmartAccess)',
                ctaLabel: 'Open SmartAccess Projects',
                icon: 'lock_open',
                route: '/smart-access/projects',
            };
        case 'vehicle_api':
            return {
                goalLabel: 'Vehicle Validation APIs',
                ctaLabel: 'Explore Vehicle Endpoints',
                icon: 'directions_car',
                route: '/postman',
                queryParams: countryParams,
            };
        case 'vehicle_report_b2c':
            return {
                goalLabel: 'Single Vehicle Reports',
                ctaLabel: 'Open Verifik Reports',
                icon: 'open_in_new',
                externalUrl: 'https://reports.verifik.co',
            };
        case 'smart_check_api':
            return {
                goalLabel: 'SmartCheck API',
                ctaLabel: 'Open API Explorer',
                icon: 'api',
                route: '/postman',
                queryParams: countryParams,
            };
        default:
            if (primaryCountry) {
                return {
                    goalLabel: 'API Explorer',
                    ctaLabel: 'Explore Endpoints',
                    icon: 'api',
                    route: '/postman',
                    queryParams: countryParams,
                };
            }
            return null;
    }
}

import { HumanIdSpotlightComponent } from 'app/shared/components/humanid-spotlight/humanid-spotlight.component';
import { SmartAccessPromoComponent } from 'app/modules/subscription-plans/smart-access-promo/smart-access-promo.component';

const HUMANID_SPOTLIGHT_DISMISSED_KEY = 'verifik_home_humanid_spotlight_dismissed_v1';
const SMART_ACCESS_PROMO_DISMISSED_KEY = 'verifik_home_smart_access_promo_dismissed_v1';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [
        CommonModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
        NgApexchartsModule,
        NgTemplateOutlet,
        DesignSwitchComponent,
        HomeOverviewComponent,
        RouterLink,
        TranslocoModule,
        HomeNotificationBannersComponent,
        HomeGetStartedComponent,
        OnboardingQuestsComponent,
        UsageGlobeComponent,
        VerifikSnowfallComponent,
        HumanIdSpotlightComponent,
        SmartAccessPromoComponent,
    ],
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
    private readonly _destroyRef = inject(DestroyRef);
    private _homeService = inject(HomeService);
    private _sessionService = inject(SessionService);
    private _matDialog = inject(MatDialog);
    private _transloco = inject(TranslocoService);

    /** Active language, emitted only after that language's catalog has loaded. */
    private readonly _lang = toSignal(
        this._transloco.langChanges$.pipe(
            switchMap((lang) => this._transloco.load(lang).pipe(map(() => lang), catchError(() => of(lang))))
        ),
        { initialValue: this._transloco.getActiveLang() }
    );
    private _router = inject(Router);
    private _route = inject(ActivatedRoute);
    private _userService = inject(UserService);
    private _document = inject(DOCUMENT);
    private _fuseConfig = inject(FuseConfigService);
    private _quickChatService = inject(QuickChatService);
    private _appNotificationsService = inject(AppNotificationsService);
    readonly seasonalTheme = inject(SeasonalThemeService);

    private _schemeAutoListenerCleanup: (() => void) | null = null;
    private _onboardingService = inject(OnboardingService);
    readonly accountEnv = inject(AccountEnvironmentService);

    isAuthenticated = signal(false);
    /** The new design is for signed-in accounts: it is about their people, work and use. */
    readonly newDesign = computed(() => this._screenDesign.isNew() && this.isAuthenticated());
    readonly designSwitch = inject(ScreenDesignService).available;
    userCredits = signal<number | null>(null);
    accountCreatedAt = signal<string | null>(null);
    pendingManualReviewsCount = signal(0);
    openTicketsCount = signal(0);
    lowCreditsBalance = signal<number | null>(null);
    private readonly _homeHttp = inject(HttpClient);
    private readonly _screenDesign = inject(ScreenDesignService);
    private readonly _staffPerms = inject(StaffPermissionService);
    userFirstName = signal('');
    loading = this._homeService.loading;
    dashboardData = this._homeService.dashboardData;

    canRecharge = signal<boolean | undefined>(undefined);
    approvalRequestStatus = signal<'requested' | 'approved' | 'rejected' | undefined>(undefined);
    pendingWelcomeCredits = signal<PendingWelcomeCredits | undefined>(undefined);

    // UX-8: Dismissible "What's New" billing card + onboardingProfile quick-launch strip
    showWhatsNewBillingCard = signal<boolean>(true);
    showHumanIdSpotlight = signal<boolean>(true);
    showSmartAccessPromo = signal<boolean>(true);
    onboardingProfile = signal<HomeOnboardingProfileSnapshot | null>(null);
    personalizedGoalAction = computed(() =>
        resolvePersonalizedGoalAction(this.onboardingProfile())
    );
    pinnedOnboardingCountries = computed(() =>
        (this.onboardingProfile()?.targetCountries ?? [])
            .map((c) => String(c || '').trim())
            .filter(Boolean)
            .slice(0, 6)
    );

    showCompanyVerificationCard = computed(
        () =>
            this.isAuthenticated() &&
            this.canRecharge() === false &&
            this.approvalRequestStatus() !== 'approved'
    );

    companyVerificationPending = computed(() => this.approvalRequestStatus() === 'requested');

    companyVerificationStep = computed(() => (this.companyVerificationPending() ? 2 : 1));

    /**
     * Keep the existing company-verification label until my-kyb settles.
     * KYB accounts then stay on that label; KYC-only accounts switch to identity verification.
     */
    kycLabelPending = computed(() =>
        shouldDeferCompanyVerificationDeepLink({
            kybOnboardingEnabled: this.accountEnv.kybOnboardingEnabled(),
            kybStatusKnown: this.accountEnv.kybStatus() !== null,
            kybStatusLoading: this.accountEnv.kybStatusLoading(),
            isAuthenticated: this.accountEnv.isAuthenticated(),
            sessionHydrated: this.accountEnv.sessionHydrated(),
        })
    );

    welcomeCreditsAmount = computed(() => this.pendingWelcomeCredits()?.amount ?? 0);

    onboarding = signal<Onboarding | null>(null);
    verifyingTaskId = signal<string | null>(null);
    verificationError = signal<string | null>(null);

    chartWeeklyExpenses: ApexOptions | null = null;
    chartMonthlyExpenses: ApexOptions | null = null;
    chartYearlyExpenses: ApexOptions | null = null;
    chartDistribution: ApexOptions | null = null;
    chartLastMonth: ApexOptions | null = null;
    chartUsageLine: ApexOptions | null = null;

    /** Session-driven first-week promotion (server-calculated eligibility). */
    weekOneUsd50Promotion = signal<SmartAgentWeekOneUsd50Promotion | undefined>(undefined);

    /** Session-driven bring-back win-back offer. */
    bringBackOffer = signal<BringBackOffer | undefined>(undefined);

    showBringBackPromoBanner = computed(() => Boolean(this.bringBackOffer()?.eligible));

    showWeekOneUsd50PromoBanner = computed(
        () => Boolean(this.weekOneUsd50Promotion()?.eligible) && !this.showBringBackPromoBanner()
    );

    /** The recharge offer of today's banners, as one line. */
    overviewOffer = computed<HomeOffer | null>(() => {
        const bringBack = this.bringBackOffer();
        if (bringBack && this.showBringBackPromoBanner()) {
            return {
                titleKey: 'addCredits.promo.bringBack.title',
                multiplier: bringBack.multiplier || 2,
                expiresAt: bringBack.expiresAt,
            };
        }
        const weekOne = this.weekOneUsd50Promotion();
        return weekOne && this.showWeekOneUsd50PromoBanner()
            ? { titleKey: 'addCredits.promo.weekOneUsd50.title', expiresAt: weekOne.expiresAt }
            : null;
    });

    /** One piece of news at a time: closing it brings the next one. */
    overviewNews = computed<HomeNews | null>(() => {
        if (this.showSmartAccessPromo()) return 'smartAccess';
        if (this.showHumanIdSpotlight()) return 'humanId';
        return this.showWhatsNewBillingCard() ? 'billing' : null;
    });

    bringBackExampleReceived = computed(() => {
        const multiplier = this.bringBackOffer()?.multiplier ?? 2;
        return 50 * multiplier;
    });

    /** Combined podium: dashboard.topCodes.overall enriched with `failed` and monthly `top-sales` fallback */
    podium = computed<PodiumEntry[]>(() => {
        this._lang();
        return buildTopEndpointsPodium(
            this.dashboardData()?.topCodes?.overall,
            this._homeService.topSalesData(),
            (code) => this.getApiDisplayName(code)
        );
    });

    /** Normalized Service Distribution rows shared by the Donut chart and progress breakdown */
    distributionItems = computed<ServiceDistributionItem[]>(() => {
        this._lang();
        return resolveServiceDistributionItems(
            this.dashboardData()?.distribution,
            (canonicalKey, rawCategory) => this.getServiceDisplayName(canonicalKey, rawCategory)
        );
    });

    hasDistributionTraffic = computed<boolean>(() =>
        this.distributionItems().some((item) => item.count > 0)
    );

    hasWeeklyUsageData = computed<boolean>(() =>
        hasWeeklyActivity(aggregateWeeklyBuckets(this.dashboardData()?.topCodes?.series))
    );

    /** Top services this month for the globe panel, from the existing top-sales call. */
    globeServices = computed<UsageGlobeService[]>(() =>
        [...(this._homeService.topSalesData() ?? [])]
            .sort((a, b) => (b.total ?? 0) - (a.total ?? 0))
            .slice(0, 3)
            .map((entry) => ({ code: entry._id, label: this.getApiDisplayName(entry._id), count: entry.total ?? 0 }))
    );

    shortcuts: ShortcutItem[] = [
        {
            id: 'chat',
            titleKey: 'home.shortcuts.chat',
            subtitleKey: 'home.shortcuts.chatSubtitle',
            link: '/chat',
            icon: 'chat_bubble',
            tier: 'featured',
            accent: 'blue',
        },
        {
            id: 'postman',
            titleKey: 'home.shortcuts.postman',
            subtitleKey: 'nav.api_testing',
            link: '/postman',
            icon: 'terminal',
            tier: 'featured',
            accent: 'sky',
        },
        {
            id: 'smart-reports',
            titleKey: 'nav.smart_reports',
            subtitleKey: 'nav.smart_reports_subtitle',
            link: '/smart-reports/builder',
            icon: 'description',
            tier: 'featured',
            accent: 'emerald',
        },
        {
            id: 'smart-access',
            titleKey: 'home.shortcuts.smartAccess',
            subtitleKey: 'nav.smart_access_projects_subtitle',
            link: '/smart-access/projects',
            icon: 'lock_open',
            tier: 'featured',
            accent: 'indigo',
        },
        {
            id: 'smart-batch',
            titleKey: 'home.shortcuts.smartBatch',
            subtitleKey: 'nav.smart_batch_run_subtitle',
            link: '/smart-reports/batch',
            icon: 'queue',
            tier: 'build',
            accent: 'sky',
        },
        {
            id: 'smart-scan',
            titleKey: 'home.shortcuts.smartScan',
            subtitleKey: 'nav.scan_documents',
            link: '/smart-enroll/smart-scan',
            icon: 'document_scanner',
            tier: 'build',
            accent: 'blue',
        },
        {
            id: 'smart-reduce',
            titleKey: 'home.shortcuts.smartReduce',
            subtitleKey: 'nav.resize_compress_images',
            link: '/smart-tools/smart-reduce',
            icon: 'image',
            tier: 'build',
            accent: 'emerald',
        },
        {
            id: 'check-list',
            titleKey: 'home.shortcuts.checkList',
            subtitleKey: 'nav.check_list_subtitle',
            link: '/check-list',
            icon: 'checklist',
            tier: 'build',
            accent: 'zinc',
        },
        {
            id: 'history',
            titleKey: 'home.shortcuts.history',
            subtitleKey: 'nav.history_subtitle',
            link: '/history',
            icon: 'history',
            tier: 'observe',
            accent: 'zinc',
        },
        {
            id: 'webhooks',
            titleKey: 'home.shortcuts.webhooks',
            subtitleKey: 'nav.webhooks_subtitle',
            link: '/smart-monitor/webhooks',
            icon: 'link',
            tier: 'observe',
            accent: 'indigo',
        },
        {
            id: 'status-check',
            titleKey: 'home.shortcuts.statusCheck',
            subtitleKey: 'nav.system_health',
            link: '/smart-monitor/status-check',
            icon: 'monitor_heart',
            tier: 'observe',
            accent: 'emerald',
        },
        {
            id: 'incidents',
            titleKey: 'home.shortcuts.incidents',
            subtitleKey: 'nav.active_incidents',
            link: '/smart-monitor/incidents',
            icon: 'warning',
            tier: 'observe',
            accent: 'rose',
        },
        {
            id: 'add-credits',
            titleKey: 'home.shortcuts.addCredits',
            subtitleKey: 'nav.purchase_credits',
            link: '/add-credits',
            icon: 'add_circle',
            tier: 'billing',
            accent: 'emerald',
        },
        {
            id: 'subscription-plans',
            titleKey: 'home.shortcuts.subscriptionPlans',
            subtitleKey: 'nav.manage_subscription',
            link: '/subscription-plans',
            icon: 'credit_card',
            tier: 'billing',
            accent: 'blue',
        },
        {
            id: 'support-tickets',
            titleKey: 'home.shortcuts.supportTickets',
            subtitleKey: 'home.shortcuts.supportTicketsSubtitle',
            icon: 'support_agent',
            action: 'support-tickets',
            tier: 'billing',
            accent: 'sky',
        },
    ];

    readonly featuredShortcuts = this.shortcuts.filter((item) => item.tier === 'featured');
    readonly shortcutGroups: { titleKey: string; items: ShortcutItem[] }[] = [
        {
            titleKey: 'home.shortcuts.groups.build',
            items: this.shortcuts.filter((item) => item.tier === 'build'),
        },
        {
            titleKey: 'home.shortcuts.groups.observe',
            items: this.shortcuts.filter((item) => item.tier === 'observe'),
        },
        {
            titleKey: 'home.shortcuts.groups.billing',
            items: this.shortcuts.filter((item) => item.tier === 'billing'),
        },
    ];

    constructor() {
        effect(() => {
            const data = this.dashboardData();
            if (!data) {
                this._resetCharts();
                return;
            }
            this._buildCharts(data);
        });

        this._destroyRef.onDestroy(() => this._detachSchemeAutoListener());

        this._fuseConfig.config$.pipe(takeUntilDestroyed()).subscribe((config: FuseConfig) => {
            if (config.scheme === 'auto') {
                this._attachSchemeAutoListener();
            } else {
                this._detachSchemeAutoListener();
            }
            this._scheduleRebuildCharts();
        });
    }

    ngOnInit(): void {
        this.isAuthenticated.set(this._sessionService.hasValidAuthentication());
        this.showWhatsNewBillingCard.set(!this._isWhatsNewDismissed());
        this.showHumanIdSpotlight.set(!this._isHumanIdSpotlightDismissed());
        this.showSmartAccessPromo.set(!this._isDismissed(SMART_ACCESS_PROMO_DISMISSED_KEY));

        if (this.isAuthenticated()) {
            this._handleOpenNotificationsQueryParam();

            this._onboardingService.verifyAllTasks().subscribe({
                next: (res) => this.onboarding.set(res.data),
                error: (err) => {
                    console.error('Failed to auto-verify onboarding tasks:', err);
                    this._onboardingService.getOnboarding().subscribe({
                        next: (res) => this.onboarding.set(res.data),
                        error: (e) => console.error('Failed to load onboarding progress:', e),
                    });
                },
            });

            this._loadUserData();
            this._loadAttentionSummary();
        }

        this._installApexSvgFix();

        this._homeService.fetchStats();
    }

    private _loadAttentionSummary(): void {
        const token = typeof localStorage !== 'undefined' ? localStorage.getItem('accessToken') : null;
        if (!token) return;
        const headers = { Authorization: `Bearer ${token}` };
        const apiUrl = environment.apiUrl;

        if (this._staffPerms.canAny([['smartEnrollRecords', 'read'], ['smartEnrollProjects', 'read'], ['humanAuthn', 'read']])) {
            this._homeHttp
                .get<{ total?: number; data?: unknown[] }>(`${apiUrl}/v2/app-registrations`, {
                    headers,
                    params: { where_status: 'NEEDS_MANUAL_VERIFICATION', perPage: '1', page: '1' },
                })
                .pipe(catchError(() => of(null)))
                .subscribe((res) => {
                    const count = typeof res?.total === 'number' ? res.total : res?.data?.length ?? 0;
                    this.pendingManualReviewsCount.set(Math.max(0, count));
                });
        }

        if (this._staffPerms.can('supportTickets', 'read')) {
            this._homeHttp
                .get<{ total?: number; counts?: { open?: number }; data?: unknown[] }>(`${apiUrl}/v2/support-tickets`, {
                    headers,
                    params: { in_status: ['pending', 'progress'], limit: '1', page: '1', countByStatus: 'true' },
                })
                .pipe(catchError(() => of(null)))
                .subscribe((res) => {
                    const count =
                        typeof res?.counts?.open === 'number'
                            ? res.counts.open
                            : typeof res?.total === 'number'
                              ? res.total
                              : res?.data?.length ?? 0;
                    this.openTicketsCount.set(Math.max(0, count));
                });
        }
    }

    private _loadUserData(): void {
        this._userService
            .get()
            .pipe(
                catchError((err) => {
                    console.error('Failed to load session for promotions:', err);
                    return of(null);
                })
            )
            .subscribe((user) => {
                const bringBack = user?.bringBackOffer;
                const activeBringBack =
                    bringBack?.kind === 'bring_back' && bringBack.eligible ? bringBack : undefined;

                this.bringBackOffer.set(activeBringBack);

                const promo = user?.promotion;

                this.weekOneUsd50Promotion.set(
                    promo?.kind === 'smart_agent_week1_usd50' ? promo : undefined
                );

                const clientId = user?._id || user?.id || '';

                const rawName = (user?.name || '').trim();

                this.userFirstName.set(rawName ? rawName.split(/\s+/)[0] : '');
                const totalCredits = typeof user?.credits === 'number' ? user.credits : null;
                this.userCredits.set(totalCredits);
                this.accountCreatedAt.set(user?.clientCreatedAt ?? user?.createdAt ?? null);
                this.lowCreditsBalance.set(
                    totalCredits !== null && totalCredits < 25 ? totalCredits : null
                );

                this.canRecharge.set(typeof user?.canRecharge === 'boolean' ? user.canRecharge : undefined);
                this.approvalRequestStatus.set(user?.approvalRequestStatus);
                this.pendingWelcomeCredits.set(
                    (user?.pendingWelcomeCredits?.lockedUntilPurchase ||
                        user?.pendingWelcomeCredits?.lockedUntilApproval) &&
                        (user.pendingWelcomeCredits.amount ?? 0) > 0
                        ? user.pendingWelcomeCredits
                        : undefined
                );

                const rawSettings = (user?.settings ?? user?.clientSettings) as
                    | (Record<string, unknown> & {
                          onboardingProfile?: HomeOnboardingProfileSnapshot | null;
                      })
                    | undefined;
                const profile = rawSettings?.onboardingProfile;
                if (profile && (profile.primaryGoal || profile.targetCountries?.length)) {
                    this.onboardingProfile.set(profile);
                }

                if (activeBringBack) {
                    this._maybeOpenBringBackOfferModal(clientId, activeBringBack);
                }
            });
    }

    dismissWhatsNewBillingCard(): void {
        this.showWhatsNewBillingCard.set(false);
        try {
            localStorage.setItem(WHATS_NEW_BILLING_DISMISSED_KEY, '1');
        } catch {
            // ignore storage errors
        }
    }

    dismissHumanIdSpotlight(): void {
        this.showHumanIdSpotlight.set(false);
        try {
            localStorage.setItem(HUMANID_SPOTLIGHT_DISMISSED_KEY, '1');
        } catch {
            // ignore storage errors
        }
    }

    dismissSmartAccessPromo(): void {
        this.showSmartAccessPromo.set(false);
        try {
            localStorage.setItem(SMART_ACCESS_PROMO_DISMISSED_KEY, '1');
        } catch {
            // ignore storage errors
        }
    }

    private _isDismissed(storageKey: string): boolean {
        try {
            return localStorage.getItem(storageKey) === '1';
        } catch {
            return false;
        }
    }

    private _isHumanIdSpotlightDismissed(): boolean {
        try {
            return localStorage.getItem(HUMANID_SPOTLIGHT_DISMISSED_KEY) === '1';
        } catch {
            return false;
        }
    }

    private _isWhatsNewDismissed(): boolean {
        try {
            return localStorage.getItem(WHATS_NEW_BILLING_DISMISSED_KEY) === '1';
        } catch {
            return false;
        }
    }

    getTotals(): { total: number; ok: number; failed: number; credits: number } {
        return this._homeService.getAggregatedTotals();
    }

    verifyTask(taskId: string): void {
        this.verifyingTaskId.set(taskId);
        this.verificationError.set(null);
        this._onboardingService.verifyTask(taskId).subscribe({
            next: (res) => {
                this.verifyingTaskId.set(null);
                if (res.data?.success) {
                    this.onboarding.set(res.data.onboarding);
                } else {
                    this.verificationError.set(taskId);
                    setTimeout(() => {
                        if (this.verificationError() === taskId) {
                            this.verificationError.set(null);
                        }
                    }, 5000);
                }
            },
            error: (err) => {
                this.verifyingTaskId.set(null);
                this.verificationError.set(taskId);
                setTimeout(() => {
                    if (this.verificationError() === taskId) {
                        this.verificationError.set(null);
                    }
                }, 5000);
                console.error('Failed to verify task:', err);
            },
        });
    }

    /** Passed by reference into the quest rail, so it must stay bound to the instance. */
    getTaskLink = (taskId: string): string => {
        switch (taskId) {
            case 'test_smartcheck':
                return '/postman';
            case 'test_collection_demo':
                return '/smart-enroll/demos/create-collection';
            case 'test_add_person_demo':
                return '/smart-enroll/demos/create-person';
            case 'test_search_person_demo':
                return '/smart-enroll/demos/search-person';
            case 'test_liveness_demo':
                return '/smart-enroll/demos/liveness';
            case 'test_humanauthn_creation':
                return '/smart-enroll/demos/humanid-create-qr';
            case 'test_humanauthn_decryption':
                return '/smart-enroll/demos/humanid-decrypt';
            case 'test_humanauthn_preview':
                return '/smart-enroll/demos/humanid-preview';
            case 'subscribe_smart_access':
                return '/smart-access/projects';
            case 'subscribe_smart_enroll':
                return '/smart-enroll/projects';
            case 'add_billing_details':
                return '/settings/billing-details';
            case 'complete_kyc':
                return '/home';
            default:
                return '/home';
        }
    };

    startKycVerification(): void {
        this.accountEnv.startCompanyVerification();
    }

    /**
     * Display name for an API or plan code.
     * Reads the active language so podium and globe labels recompute after a language change.
     */
    getApiDisplayName(code: string): string {
        this._lang();
        const key = `appFeatures.${code}.title`;
        const translated = this._transloco.translate(key);
        return translated !== key ? translated : code;
    }

    /**
     * Resolves clean localized display label for raw service distribution categories.
     */
    getServiceDisplayName(canonicalKey: string, rawCategory: string): string {
        this._lang();
        const key = `home.stats.services.${canonicalKey}`;
        const translated = this._transloco.translate(key);
        if (translated !== key) {
            return translated;
        }
        return humanizeServiceCode(rawCategory) || rawCategory;
    }

    /** Sum helper for KPIs above the last-30-days chart. */
    sumSeries(data: number[] | undefined | null): number {
        if (!Array.isArray(data)) return 0;
        return data.reduce((acc, val) => acc + (Number(val) || 0), 0);
    }

    /** Percentage helper, safe against div-by-zero. */
    percentOf(part: number, total: number): string {
        if (!total) return '0';
        return ((part * 100) / total).toFixed(1);
    }

    /** Format a credit amount for the expenses sparklines. */
    formatCredits(value: number | null | undefined): string {
        const n = Math.abs(Number(value) || 0);
        return n.toFixed(2);
    }

    openAuthModal(): void {
        this._matDialog.open(AuthModalComponent, {
            panelClass: 'auth-modal-dialog',
            width: '400px',
        });
    }

    /**
     * Blocking welcome-back modal once per offer until dismissed (localStorage).
     */
    private _maybeOpenBringBackOfferModal(clientId: string, offer: BringBackOffer): void {
        if (!clientId || !offer?.expiresAt) {
            return;
        }

        if (isBringBackModalDismissed(clientId, offer.expiresAt)) {
            return;
        }

        const dialogRef = this._matDialog.open(BringBackOfferModalComponent, {
            data: { offer },
            disableClose: true,
            panelClass: 'bring-back-offer-modal-dialog',
            width: '100%',
            maxWidth: '520px',
        });

        dialogRef.afterClosed().subscribe((reason) => {
            if (!reason) {
                return;
            }

            dismissBringBackModal(clientId, offer.expiresAt, reason);

            if (reason === 'accepted') {
                void this._router.navigate(['/add-credits']);
                return;
            }

            if (reason === 'view_plans') {
                void this._router.navigate(['/subscription-plans']);
            }
        });
    }

    openTutorial(): void {
        this._matDialog.open(HomeTutorialModalComponent, {
            panelClass: 'tutorial-modal-dialog',
            maxWidth: '500px',
        });
    }

    openTaskExplanation(taskId: string, status: string): void {
        this._matDialog.open(OnboardingExplanationModalComponent, {
            panelClass: 'onboarding-explanation-dialog',
            width: '100%',
            maxWidth: '512px',
            data: { taskId, status },
        });
    }

    onShortcutActivate(item: ShortcutItem): void {
        if (item.action === 'support-tickets') {
            this._quickChatService.requestOpenPanel();
        }
    }

    isShortcutLink(item: ShortcutItem): boolean {
        return Boolean(item.link) && !item.action;
    }

    private _resetCharts(): void {
        this.chartWeeklyExpenses = null;
        this.chartMonthlyExpenses = null;
        this.chartYearlyExpenses = null;
        this.chartDistribution = null;
        this.chartLastMonth = null;
        this.chartUsageLine = null;
    }

    private _chartTheme(): ChartTheme {
        const isDark = Boolean(this._document.body?.classList.contains('dark'));

        if (!isDark) {
            return {
                isDark: false,
                tooltipTheme: 'dark',
                chartForeColor: '#18181b',
                axisLabelColor: '#71717a',
                gridBorderColor: 'rgba(228, 228, 231, 0.9)',
                chartBg: 'transparent',
                surfaceBg: '#ffffff',
                areaColors: ['#2642FF', '#F43F5E'],
                barColor: '#2642FF',
                dataLabelColor: '#3f3f46',
            };
        }

        return {
            isDark: true,
            tooltipTheme: 'dark',
            chartForeColor: '#fafafa',
            axisLabelColor: '#a1a1aa',
            gridBorderColor: 'rgba(63, 63, 70, 0.5)',
            chartBg: 'transparent',
            surfaceBg: '#18181b',
            areaColors: ['#60A5FA', '#FB7185'],
            barColor: '#60A5FA',
            dataLabelColor: '#e4e4e7',
        };
    }

    private _attachSchemeAutoListener(): void {
        this._detachSchemeAutoListener();
        const win = this._document.defaultView;
        if (!win || typeof win.matchMedia !== 'function') return;

        const mql = win.matchMedia('(prefers-color-scheme: dark)');
        const onChange = (): void => this._scheduleRebuildCharts();

        mql.addEventListener('change', onChange);
        this._schemeAutoListenerCleanup = (): void => mql.removeEventListener('change', onChange);
    }

    private _detachSchemeAutoListener(): void {
        this._schemeAutoListenerCleanup?.();
        this._schemeAutoListenerCleanup = null;
    }

    /** Defer so `body.light` / `body.dark` matches Fuse layout after config changes. */
    private _scheduleRebuildCharts(): void {
        const win = this._document.defaultView;
        if (!win) return;
        win.setTimeout(() => this._rebuildChartsIfLoaded(), 0);
    }

    private _rebuildChartsIfLoaded(): void {
        const data = this.dashboardData();
        if (!data) {
            this._resetCharts();
            return;
        }
        this._buildCharts(data);
    }

    private _buildCharts(data: DashboardData): void {
        const theme = this._chartTheme();

        this.chartWeeklyExpenses = data.weeklyExpenses
            ? this._buildExpenseSparkline(data.weeklyExpenses, '#0EA5E9', theme)
            : null;
        this.chartMonthlyExpenses = data.monthlyExpenses
            ? this._buildExpenseSparkline(data.monthlyExpenses, '#10B981', theme)
            : null;
        this.chartYearlyExpenses = data.yearlyExpenses
            ? this._buildExpenseSparkline(data.yearlyExpenses, '#F43F5E', theme)
            : null;
        this.chartLastMonth = data.lastMonthRequests
            ? this._buildLastMonthArea(data.lastMonthRequests, theme)
            : null;
        this.chartDistribution = data.distribution
            ? this._buildDistributionDonut(data.distribution, theme)
            : null;
        this.chartUsageLine = data.topCodes ? this._buildUsageBars(dropFutureDays(data.topCodes), theme) : null;
    }

    private _buildExpenseSparkline(
        seriesData: { labels: string[]; series: any[] },
        color: string,
        theme: ChartTheme
    ): ApexOptions {
        const data = (seriesData.series ?? []).map((num: number) => Math.abs(Number(num) || 0));

        return {
            chart: {
                animations: { enabled: false },
                fontFamily: 'inherit',
                foreColor: theme.chartForeColor,
                background: theme.chartBg,
                height: '100%',
                type: 'line',
                sparkline: { enabled: true },
            },
            colors: [color],
            series: [{ name: 'Credits', data }],
            stroke: { curve: 'smooth', width: 2.5 },
            tooltip: { theme: theme.tooltipTheme },
            xaxis: {
                type: 'category',
                categories: seriesData.labels ?? [],
            },
            yaxis: {
                labels: {
                    formatter: (val: number): string => this.formatCredits(val),
                },
            },
        };
    }

    private _buildLastMonthArea(
        seriesData: { labels: string[]; series: any[] },
        theme: ChartTheme
    ): ApexOptions {
        const rawSeries = seriesData.series ?? [];
        const allValues = rawSeries.flatMap((entry: { data?: number[] }) =>
            Array.isArray(entry?.data) ? entry.data.map((n) => Number(n) || 0) : []
        );
        const yMax = computeNiceIntegerYAxisMax(allValues, 4);

        return {
            chart: {
                animations: { enabled: false },
                fontFamily: 'inherit',
                foreColor: theme.chartForeColor,
                background: theme.chartBg,
                height: '100%',
                type: 'area',
                toolbar: { show: false },
                zoom: { enabled: false },
            },
            colors: theme.areaColors,
            dataLabels: { enabled: false },
            fill: {
                type: 'gradient',
                gradient: {
                    shadeIntensity: 1,
                    opacityFrom: theme.isDark ? 0.34 : 0.24,
                    opacityTo: 0.02,
                    stops: [0, 92, 100],
                },
            },
            grid: {
                show: true,
                borderColor: theme.gridBorderColor,
                strokeDashArray: 4,
                xaxis: { lines: { show: false } },
                padding: { top: 8, right: 10, bottom: 2, left: 6 },
            },
            legend: { show: false },
            series: rawSeries,
            stroke: { curve: 'smooth', width: [2.5, 2], dashArray: [0, 4] },
            tooltip: {
                followCursor: true,
                shared: true,
                theme: theme.tooltipTheme,
                x: { format: 'MMM dd, yyyy' },
            },
            xaxis: {
                axisBorder: { show: false },
                axisTicks: { show: false },
                labels: {
                    rotate: 0,
                    style: { colors: theme.axisLabelColor, fontSize: '11px' },
                },
                tickAmount: 4,
                tooltip: { enabled: false },
                type: 'category',
                categories: seriesData.labels ?? [],
            },
            yaxis: {
                show: true,
                min: 0,
                max: yMax,
                tickAmount: 4,
                forceNiceScale: true,
                labels: {
                    style: { colors: theme.axisLabelColor, fontSize: '11px' },
                    formatter: (val: number): string => String(Math.round(val)),
                },
            },
        };
    }

    private _buildDistributionDonut(
        distribution: { categories: string[]; series: { name: string; data: number[] }[] },
        theme: ChartTheme
    ): ApexOptions {
        const items = resolveServiceDistributionItems(
            distribution,
            (canonicalKey, rawCategory) => this.getServiceDisplayName(canonicalKey, rawCategory)
        );

        return {
            chart: {
                animations: { enabled: false },
                fontFamily: 'inherit',
                foreColor: theme.chartForeColor,
                background: theme.chartBg,
                height: '100%',
                type: 'donut',
            },
            colors: items.map((item) => item.color),
            dataLabels: { enabled: false },
            labels: items.map((item) => item.label),
            legend: { show: false },
            plotOptions: {
                pie: {
                    expandOnClick: false,
                    donut: {
                        size: '70%',
                        labels: { show: false },
                    },
                },
            },
            series: items.map((item) => item.count),
            stroke: {
                width: 2,
                colors: [theme.surfaceBg],
            },
            tooltip: {
                theme: theme.tooltipTheme,
                y: {
                    formatter: (val: number): string => `${Math.round(Number(val) || 0)}`,
                },
            },
        };
    }

    private _buildUsageBars(
        topCodes: { labels: string[]; series: { date: string; count: number }[][] },
        theme: ChartTheme
    ): ApexOptions {
        const aggregated = aggregateWeeklyBuckets(topCodes.series);
        const yMax = computeNiceIntegerYAxisMax(aggregated, 4);

        return {
            chart: {
                animations: { enabled: false },
                fontFamily: 'inherit',
                foreColor: theme.chartForeColor,
                background: theme.chartBg,
                height: '100%',
                type: 'bar',
                toolbar: { show: false },
                zoom: { enabled: false },
            },
            colors: [theme.barColor],
            dataLabels: { enabled: false },
            fill: {
                type: 'gradient',
                gradient: {
                    shade: theme.isDark ? 'dark' : 'light',
                    type: 'vertical',
                    shadeIntensity: 0.2,
                    opacityFrom: 0.96,
                    opacityTo: 0.65,
                    stops: [0, 100],
                },
            },
            grid: {
                borderColor: theme.gridBorderColor,
                strokeDashArray: 4,
                xaxis: { lines: { show: false } },
                padding: { top: 8, right: 8, bottom: 2, left: 6 },
            },
            labels: topCodes.labels ?? [],
            legend: { show: false },
            plotOptions: {
                bar: {
                    borderRadius: 6,
                    borderRadiusApplication: 'end',
                    columnWidth: '46%',
                },
            },
            series: [
                {
                    name: 'Requests',
                    data: aggregated,
                },
            ],
            states: {
                hover: { filter: { type: 'darken', value: 0.85 } as any },
            },
            stroke: { width: 0 },
            tooltip: {
                followCursor: true,
                theme: theme.tooltipTheme,
                y: {
                    formatter: (val: number): string => `${Math.round(Number(val) || 0)}`,
                },
            },
            xaxis: {
                axisBorder: { show: false },
                axisTicks: { show: false },
                labels: {
                    style: { colors: theme.axisLabelColor, fontSize: '11px' },
                },
                tooltip: { enabled: false },
            },
            yaxis: {
                min: 0,
                max: yMax,
                tickAmount: 4,
                forceNiceScale: true,
                labels: {
                    style: { colors: theme.axisLabelColor, fontSize: '11px' },
                    formatter: (val: number): string => String(Math.round(val)),
                },
            },
        };
    }

    /**
     * Install ApexCharts global mounted/updated hook to fix `url(#id)` references on
     * SVG fills that get broken when a `<base>` tag is present (renders gradients as
     * black). Ported from verifik-client-panel dashboard.
     */
    private _installApexSvgFix(): void {
        const apexGlobal = (window as any)['Apex'] ?? {};
        (window as any)['Apex'] = {
            ...apexGlobal,
            chart: {
                ...(apexGlobal.chart ?? {}),
                events: {
                    ...((apexGlobal.chart && apexGlobal.chart.events) ?? {}),
                    mounted: (chart: any): void => this._fixSvgFill(chart.el),
                    updated: (chart: any): void => this._fixSvgFill(chart.el),
                },
            },
        };
    }

    private _fixSvgFill(element: Element | null): void {
        if (!element) return;

        const currentURL = this._router.url;

        Array.from(element.querySelectorAll('*[fill]'))
            .filter((el) => el.getAttribute('fill')?.indexOf('url(') !== -1)
            .forEach((el) => {
                const attrVal = el.getAttribute('fill') as string;
                el.setAttribute('fill', `url(${currentURL}${attrVal.slice(attrVal.indexOf('#'))}`);
            });
    }

    private _handleOpenNotificationsQueryParam(): void {
        const openNotifications = this._route.snapshot.queryParamMap.get('openNotifications');
        if (openNotifications !== '1') return;

        this._appNotificationsService.requestOpenBell();

        void this._router.navigate([], {
            relativeTo: this._route,
            queryParams: { openNotifications: null },
            queryParamsHandling: 'merge',
            replaceUrl: true,
        });
    }
}
