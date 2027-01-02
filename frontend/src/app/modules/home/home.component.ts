import { CommonModule, NgTemplateOutlet } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';
import { StaffPermissionService } from 'app/core/permissions';
import { environment } from 'environments/environment';
import { AppNotificationsService } from 'app/core/notifications/app-notifications.service';
import { Onboarding, OnboardingService, QuestRewards } from 'app/core/services/onboarding.service';
import { catchError, of } from 'rxjs';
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
import type { UsageTotals } from './home.service';
import { HomeOffersComponent } from './offers/home-offers.component';
import { HomeOverviewComponent } from './overview/home-overview.component';
import { OnboardingQuestsComponent } from './onboarding-quests/onboarding-quests.component';
import {
    type OnboardingExplanationData,
    OnboardingExplanationModalComponent,
} from './onboarding-explanation-modal/onboarding-explanation-modal.component';
import { HomeChartsBase } from './usage-charts/home-charts.base';
import { VerifikNewYearGreetingComponent } from 'app/shared/components/new-year-greeting/new-year-greeting.component';
import { SeasonalThemeService } from 'app/core/appearance/seasonal-theme.service';

type ShortcutAccent = 'blue' | 'sky' | 'emerald' | 'indigo' | 'zinc' | 'rose';
type ShortcutTier = 'featured' | 'build' | 'observe' | 'billing';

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
        NgTemplateOutlet,
        HomeOffersComponent,
        HomeOverviewComponent,
        RouterLink,
        TranslocoModule,
        HomeNotificationBannersComponent,
        HomeGetStartedComponent,
        OnboardingQuestsComponent,
        HumanIdSpotlightComponent,
        SmartAccessPromoComponent,
        VerifikNewYearGreetingComponent,
    ],
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss'],
})
export class HomeComponent extends HomeChartsBase implements OnInit {
    private _sessionService = inject(SessionService);
    private _matDialog = inject(MatDialog);

    private _route = inject(ActivatedRoute);
    private _userService = inject(UserService);
    private _quickChatService = inject(QuickChatService);
    private _appNotificationsService = inject(AppNotificationsService);
    readonly seasonalTheme = inject(SeasonalThemeService);

    private _onboardingService = inject(OnboardingService);
    readonly accountEnv = inject(AccountEnvironmentService);

    isAuthenticated = signal(false);
    userCredits = signal<number | null>(null);
    accountCreatedAt = signal<string | null>(null);
    openTicketsCount = signal(0);
    protected readonly _homeHttp = inject(HttpClient);
    protected readonly _staffPerms = inject(StaffPermissionService);
    userFirstName = signal('');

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
            // The strip on top already shows the same steps.
            !this.accountEnv.showAccessStrip() &&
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

    /** `undefined` while it loads, `null` when it can't be loaded. */
    onboarding = signal<Onboarding | null | undefined>(undefined);
    readonly openQuests = computed(() =>
        (this.onboarding()?.tasks ?? [])
            .filter((task) => task.status !== 'COMPLETED')
            .map((task) => task.taskId)
    );
    /** Whether the demos that store faces run on this account. */
    faceStorage = signal(true);
    questRewards = signal<QuestRewards | undefined>(undefined);

    /** This month's figures: `undefined` while they load, `null` when they can't be loaded. */
    stats = computed<UsageTotals | null | undefined>(() => {
        if (this._homeService.countData()) return this._homeService.getAggregatedTotals();
        return this.loading() ? undefined : null;
    });

    /** Session-driven first-week promotion (server-calculated eligibility). */
    weekOneUsd50Promotion = signal<SmartAgentWeekOneUsd50Promotion | undefined>(undefined);

    /** Session-driven bring-back win-back offer. */
    bringBackOffer = signal<BringBackOffer | undefined>(undefined);

    showBringBackPromoBanner = computed(() => !this.accountEnv.purchasesOnHold() && Boolean(this.bringBackOffer()?.eligible));

    showWeekOneUsd50PromoBanner = computed(
        () => !this.accountEnv.purchasesOnHold() && Boolean(this.weekOneUsd50Promotion()?.eligible) && !this.showBringBackPromoBanner()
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
            id: 'smart-check-analytics',
            titleKey: 'nav.smart_check_analytics',
            subtitleKey: 'nav.smart_check_analytics_subtitle',
            link: '/smart-check/analytics',
            icon: 'bar_chart',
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

    ngOnInit(): void {
        this.isAuthenticated.set(this._sessionService.hasValidAuthentication());
        this.showWhatsNewBillingCard.set(!this._isWhatsNewDismissed());
        this.showHumanIdSpotlight.set(!this._isHumanIdSpotlightDismissed());
        this.showSmartAccessPromo.set(!this._isDismissed(SMART_ACCESS_PROMO_DISMISSED_KEY));

        if (this.isAuthenticated()) {
            this._handleOpenNotificationsQueryParam();

            this._onboardingService
                .verifyAllTasks()
                .pipe(
                    catchError((err) => {
                        console.error('Failed to auto-verify onboarding tasks:', err);
                        return this._onboardingService.getOnboarding();
                    })
                )
                .subscribe({
                    next: ({ data, faceStorage, rewards }) => {
                        this.faceStorage.set(faceStorage ?? true);
                        this.questRewards.set(rewards);
                        this.onboarding.set(data ?? null);
                    },
                    error: (err) => {
                        console.error('Failed to load onboarding progress:', err);
                        this.onboarding.set(null);
                    },
                });

            this._loadUserData();
            this._loadOpenTickets();
        }

        this._homeService.fetchStats();
    }

    private _loadOpenTickets(): void {
        const token = typeof localStorage !== 'undefined' ? localStorage.getItem('accessToken') : null;
        if (!token) return;
        const headers = { Authorization: `Bearer ${token}` };
        const apiUrl = environment.apiUrl;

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

    startKycVerification(): void {
        this.accountEnv.startCompanyVerification();
    }

    openSignIn(): void {
        this._sessionService.openSignIn();
    }

    openWallet(): void {
        this._matDialog.open(AuthModalComponent, {
            data: { startWithWallet: true },
            maxWidth: '100vw',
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

    openTaskExplanation(data: OnboardingExplanationData): void {
        this._matDialog.open(OnboardingExplanationModalComponent, {
            panelClass: 'onboarding-explanation-dialog',
            width: '100%',
            maxWidth: '512px',
            data,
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
