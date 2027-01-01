import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    computed,
    DestroyRef,
    effect,
    ElementRef,
    HostBinding,
    HostListener,
    inject,
    signal,
    untracked,
    viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { FuseConfigService } from '@fuse/services/config';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { ResolvedSchemeService } from 'app/core/appearance/resolved-scheme.service';
import {
    APP_LANG_STORAGE_KEY,
    normalizeToSupportedLang,
    SupportedAppLang,
} from 'app/core/transloco/initial-language.util';
import { UserService } from 'app/core/user/user.service';
import { environment } from 'environments/environment';
import {
    ONBOARDING_CATEGORIES,
    ONBOARDING_COUNTRIES,
    ONBOARDING_ENDPOINT_CATALOG,
    ONBOARDING_GOALS,
    ONBOARDING_STAGES,
    ONBOARDING_VOLUME_PRESETS,
} from './onboarding-wizard.catalog';
import {
    formatOnboardingCopy,
    getOnboardingCopy,
    ONBOARDING_LANG_OPTIONS,
} from './onboarding-wizard.i18n';
import {
    buildOnboardingSavePayload,
    buildReportsHandoffPayload,
    buildReportsRedirectUrl,
    buildSmartEnrollSignupUrl,
    defaultCategoryForGoal,
    estimateMonthlyVolumeCost,
    filterOnboardingCountries,
    formatUsdWholeOrCents,
    getCategoryCounts,
    getCategoryEndpoints,
    getCountryEndpoints,
    getRequiredEndpointMin,
    getVisibleEndpoints,
    isLowVolumePersonalCandidate,
    resolveSmartLandingRoute,
} from './onboarding-wizard.logic';
import { OnboardingWizardService } from './onboarding-wizard.service';
import {
    OnboardingCatalogCategory,
    OnboardingCatalogEndpoint,
    OnboardingEndpointCategory,
    OnboardingPrimaryGoal,
    OnboardingUserStage,
    OnboardingWizardStep,
} from './onboarding-wizard.types';

const LOGO_LIGHT_SRC = '/images/logo/logo_verifik_brand.svg';
const LOGO_DARK_SRC = '/images/logo/logo_verifik_brand_on_dark.svg';
const REPORTS_VERIFIK_ORIGIN = 'https://reports.verifik.co';

/**
 * True only for the real reports host. `https://reports.verifik.co.evil.example` does not match.
 */
export const isReportsVerifikHref = (href: string): boolean => {
    const trimmed = href.trim();
    if (!trimmed) return false;
    try {
        const parsed = new URL(trimmed);
        return parsed.protocol === 'https:' && parsed.origin === REPORTS_VERIFIK_ORIGIN;
    } catch {
        return false;
    }
};

@Component({
    selector: 'verifik-onboarding-wizard',
    standalone: true,
    imports: [CommonModule, TranslocoModule],
    templateUrl: './onboarding-wizard.component.html',
    styleUrls: ['./onboarding-wizard.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OnboardingWizardComponent {
    private readonly _wizardService = inject(OnboardingWizardService);
    private readonly _resolvedScheme = inject(ResolvedSchemeService);
    private readonly _fuseConfig = inject(FuseConfigService);
    private readonly _transloco = inject(TranslocoService);
    private readonly _userService = inject(UserService);
    private readonly _router = inject(Router);
    private readonly _destroyRef = inject(DestroyRef);

    private readonly _activeTimers = new Set<ReturnType<typeof setTimeout>>();
    readonly langSwitcherRef = viewChild<ElementRef<HTMLElement>>('langSwitcher');

    readonly goals = ONBOARDING_GOALS;
    readonly stages = ONBOARDING_STAGES;
    readonly volumePresets = ONBOARDING_VOLUME_PRESETS;
    readonly langOptions = ONBOARDING_LANG_OPTIONS;
    readonly totalCountries = ONBOARDING_COUNTRIES.length;

    readonly visible = this._wizardService.shouldShowWizard;
    readonly isGuest = this._wizardService.isGuest;
    readonly scheme = toSignal(this._resolvedScheme.resolved$, { initialValue: 'light' as const });
    readonly isDark = computed(() => this.scheme() === 'dark');
    readonly logoSrc = computed(() => (this.isDark() ? LOGO_DARK_SRC : LOGO_LIGHT_SRC));

    // Reactive language signal synced to TranslocoService.langChanges$
    private readonly _rawLang = toSignal(this._transloco.langChanges$, {
        initialValue: this._transloco.getActiveLang() || 'en',
    });
    readonly activeLang = computed<SupportedAppLang>(
        () => (normalizeToSupportedLang(this._rawLang()) as SupportedAppLang | null) ?? 'en'
    );
    readonly activeLangCode = computed(() => this.activeLang().toUpperCase());
    readonly copy = computed(() => getOnboardingCopy(this.activeLang()));
    readonly langMenuOpen = signal<boolean>(false);

    @HostBinding('class.dark')
    get hostDarkClass(): boolean {
        return this.isDark();
    }

    // Wizard state (100% signals for zero-flash updates on slider, search & language switch)
    readonly step = signal<OnboardingWizardStep>(1);
    readonly goal = signal<OnboardingPrimaryGoal | null>(null);
    readonly stage = signal<OnboardingUserStage | null>(null);
    readonly countries = signal<string[]>([]);
    readonly endpoints = signal<string[]>([]);
    readonly volume = signal<number>(1500);
    readonly countryFilter = signal<string>('');
    readonly showAllCountries = signal<boolean>(false);
    readonly activeEndpointCat = signal<OnboardingEndpointCategory>('all');
    readonly endpointSearch = signal<string>('');
    readonly enableSandboxMode = signal<boolean>(false);
    readonly buildingStage = signal<number>(0);
    readonly reportsSource = signal<'step1_goal' | 'step5_b2b_guardrail'>('step1_goal');
    readonly isSaving = signal<boolean>(false);
    readonly saveError = signal<string | null>(null);

    readonly progressPct = computed<number>(() => {
        const s = this.step();
        if (s === 1) return 18;
        if (s === 2) return 36;
        if (s === 3) return 56;
        if (s === 4) return 76;
        if (s === 5) return 92;
        return 100;
    });

    readonly showBackButton = computed<boolean>(() => {
        const s = this.step();
        return s !== 1 && s !== 'building';
    });

    readonly stepCounterLabel = computed<string>(() => {
        const s = this.step();
        const nav = this.copy().nav;
        if (typeof s === 'number') return `${s} / 5`;
        if (s === 'reports_handoff') return nav.stepReports;
        if (s === 'building') return nav.stepBuilding;
        if (s === 'create_account') return nav.stepAccount;
        return nav.stepReady;
    });

    readonly smartEnrollSignupUrl = computed<string>(() =>
        buildSmartEnrollSignupUrl(environment.kycBaseUrl, environment.projectId)
    );

    readonly visibleCountries = computed(() =>
        filterOnboardingCountries(this.countryFilter(), this.showAllCountries())
    );

    readonly canToggleShowAllCountries = computed(
        () => !this.countryFilter().trim() && ONBOARDING_COUNTRIES.length > 9
    );

    readonly selectedCountryNamesLabel = computed(() => {
        const list = this.countries();
        if (!list.length) return 'Global';
        return list.join(', ');
    });

    readonly categoryCounts = computed(() =>
        getCategoryCounts(this.countries(), this.goal())
    );

    readonly visibleCategories = computed(() => {
        const counts = this.categoryCounts();
        return ONBOARDING_CATEGORIES.filter((m) => m.id === 'all' || counts[m.id] > 0);
    });

    readonly countryEndpointPoolCount = computed(
        () => getCountryEndpoints(this.countries(), this.goal(), this.activeEndpointCat()).length
    );

    readonly categoryEndpoints = computed(() =>
        getCategoryEndpoints(this.countries(), this.goal(), this.activeEndpointCat())
    );

    readonly visibleEndpoints = computed(() =>
        getVisibleEndpoints(
            this.countries(),
            this.goal(),
            this.activeEndpointCat(),
            this.endpointSearch()
        )
    );

    readonly requiredEndpointMin = computed(() =>
        getRequiredEndpointMin(this.categoryEndpoints().length)
    );

    readonly meetsEndpointMin = computed(
        () => this.endpoints().length >= this.requiredEndpointMin()
    );

    readonly remainingEndpointsNeeded = computed(() =>
        Math.max(0, this.requiredEndpointMin() - this.endpoints().length)
    );

    readonly volumeCostEstimate = computed(() =>
        estimateMonthlyVolumeCost(this.volume(), this.goal())
    );

    readonly recommendedTier = computed(() => this.volumeCostEstimate().tier);

    readonly volumeSliderProgressPct = computed(() => {
        const clamped = Math.min(20000, Math.max(10, this.volume()));
        return ((clamped - 10) / (20000 - 10)) * 100;
    });

    readonly volumeUnitName = computed(() => {
        const s5 = this.copy().step5;
        const kind = this.volumeCostEstimate().unitKind;
        if (kind === 'kyc') return s5.unitKyc;
        if (kind === 'auth') return s5.unitAuth;
        return s5.unitCheck;
    });

    readonly formattedBestTotal = computed(() =>
        formatUsdWholeOrCents(this.volumeCostEstimate().bestTotal)
    );

    readonly formattedPaygTotal = computed(() =>
        formatUsdWholeOrCents(this.volumeCostEstimate().paygTotal)
    );

    readonly formattedMonthlySavings = computed(() =>
        formatUsdWholeOrCents(this.volumeCostEstimate().monthlySavings)
    );

    readonly estimatedCostHeadline = computed(() =>
        formatOnboardingCopy(this.copy().step5.estCostPerMonth, {
            amount: this.formattedBestTotal(),
        })
    );

    readonly unitRateBadgeText = computed(() =>
        formatOnboardingCopy(this.copy().step5.unitRateSuffix, {
            rate: this.volumeCostEstimate().unitRateLabel,
            unit: this.volumeUnitName(),
        })
    );

    readonly creditBreakdownText = computed(() => {
        const est = this.volumeCostEstimate();
        const s5 = this.copy().step5;
        if (est.includedCredits <= 0) {
            return s5.paygNote;
        }
        const planPrice = formatUsdWholeOrCents(est.includedCredits);
        if (est.extraTopUpNeeded > 0) {
            return formatOnboardingCopy(s5.breakdownWithExtra, {
                tier: est.tier.name,
                planPrice,
                extra: formatUsdWholeOrCents(est.extraTopUpNeeded),
            });
        }
        return formatOnboardingCopy(s5.breakdownFullyCovered, {
            tier: est.tier.name,
            planPrice,
            includedChecks: est.checksIncludedInPlan.toLocaleString('en-US'),
        });
    });

    readonly volumeAriaValueText = computed(
        () =>
            `${this.formattedVolume()} ${this.copy().step5.checksPerMonth}, ${this.estimatedCostHeadline()}, ${this.recommendedTier().name}`
    );

    readonly localizedTierSub = computed(
        () => this.copy().reveal.tierSub[this.recommendedTier().key] ?? this.recommendedTier().sub
    );

    readonly localizedTierMau = computed(
        () => this.copy().reveal.tierMau[this.recommendedTier().key] ?? this.recommendedTier().mau
    );

    readonly formattedVolume = computed(() => this.volume().toLocaleString('en-US'));

    readonly isLowVolume = computed(() => isLowVolumePersonalCandidate(this.volume()));

    readonly reportsUrl = computed(() =>
        buildReportsRedirectUrl(this.reportsSource(), this.countries()[0] ?? null)
    );

    readonly selectedGoalTitle = computed(() => {
        const current = this.goal() ?? 'smart_check_api';
        return this.copy().step1.goals[current]?.title ?? this.copy().step1.goals.smart_check_api.title;
    });

    readonly selectedEndpointObjects = computed<OnboardingCatalogEndpoint[]>(() => {
        const selectedIds = new Set(this.endpoints());
        return ONBOARDING_ENDPOINT_CATALOG.filter((ep) => selectedIds.has(ep.id));
    });

    readonly landingTarget = computed(() =>
        resolveSmartLandingRoute(this.goal(), this.countries()[0] ?? 'Colombia')
    );

    constructor() {
        this._destroyRef.onDestroy(() => this._clearTimers());

        effect(() => {
            if (this.visible()) {
                this._wizardService.trackWizardStartedOnce(untracked(() => this.activeLang()));
            }
        });
    }

    /**
     * Unavoidable gate: block Escape key dismissal while the wizard is active.
     * If the language menu dropdown is open, Escape closes ONLY the dropdown.
     */
    @HostListener('document:keydown.escape', ['$event'])
    onEscapeKey(event: KeyboardEvent): void {
        if (!this.visible()) {
            return;
        }
        event.preventDefault();
        event.stopPropagation();
        if (this.langMenuOpen()) {
            this.langMenuOpen.set(false);
        }
    }

    /**
     * Close the language switcher dropdown cleanly on outside click without affecting the gate.
     */
    @HostListener('document:click', ['$event'])
    onDocumentClick(event: MouseEvent): void {
        if (!this.langMenuOpen()) {
            return;
        }
        const hostEl = this.langSwitcherRef()?.nativeElement;
        const target = event.target as Node | null;
        if (hostEl && target && hostEl.contains(target)) {
            return;
        }
        this.langMenuOpen.set(false);
    }

    /**
     * Track clicks on the external "Continue to reports.verifik.co ↗" CTA
     * inside the reports_handoff branch without interfering with navigation.
     */
    @HostListener('click', ['$event'])
    onHostClick(event: MouseEvent): void {
        if (!this.visible() || this.step() !== 'reports_handoff') {
            return;
        }
        const target = event.target as Element | null;
        const anchor = target?.closest?.('a[href]');
        const href =
            anchor?.getAttribute('href') ||
            (anchor as HTMLAnchorElement | null)?.href ||
            '';
        if (isReportsVerifikHref(href)) {
            this.trackReportsB2cClick();
        }
    }

    trackReportsB2cClick(): void {
        const fromStep5 = this.reportsSource() === 'step5_b2b_guardrail';
        this._wizardService.trackFunnelEvent({
            event: 'clicked_reports_b2c',
            step: fromStep5 ? 5 : 1,
            primaryGoal: 'vehicle_report_b2c',
            primaryCountry: this.countries()[0] ?? null,
            recommendedTier: fromStep5 ? this.recommendedTier().key : null,
            isGuest: this.isGuest(),
            lang: this.activeLang(),
        });
    }

    toggleLangMenu(event: MouseEvent): void {
        event.stopPropagation();
        this.langMenuOpen.update((v) => !v);
    }

    selectLanguage(lang: SupportedAppLang): void {
        this.langMenuOpen.set(false);

        try {
            localStorage.setItem(APP_LANG_STORAGE_KEY, lang);
        } catch {
            // ignore storage errors
        }

        if (typeof document !== 'undefined' && document.documentElement) {
            document.documentElement.lang = lang;
        }

        if (this._transloco.getActiveLang() !== lang) {
            this._transloco.setActiveLang(lang);
        }

        if (!this.isGuest()) {
            this._userService.updateClient({ language: lang }).subscribe({
                error: () => {
                    // non-blocking best-effort sync for authenticated users
                },
            });
        }
    }

    fmt(template: string, vars: Record<string, string | number>): string {
        return formatOnboardingCopy(template, vars);
    }

    endpointUnit(count: number): string {
        const s4 = this.copy().step4;
        return count === 1 ? s4.endpointSingular : s4.endpointPlural;
    }

    toggleTheme(): void {
        const nextScheme = this.isDark() ? 'light' : 'dark';
        this._fuseConfig.config = { scheme: nextScheme };
    }

    goBack(): void {
        const current = this.step();
        if (current === 'reports_handoff') {
            this.step.set(this.reportsSource() === 'step5_b2b_guardrail' ? 5 : 1);
            return;
        }
        if (current === 'create_account') {
            this.step.set('reveal');
            return;
        }
        if (current === 'reveal') {
            this.saveError.set(null);
            this.step.set(5);
            return;
        }
        if (typeof current === 'number' && current > 1) {
            this.step.set((current - 1) as OnboardingWizardStep);
        }
    }

    openSignInFromHeader(): void {
        this.langMenuOpen.set(false);
        this._wizardService.openSignIn();
    }

    openWallet(): void {
        this._wizardService.openWallet();
    }

    proceedToCreateAccount(): void {
        const payload = this._buildCurrentPayload();
        this._wizardService.saveGuestDraft(payload);
        this.step.set('create_account');
    }

    saveGuestDraftForSignup(): void {
        const payload = this._buildCurrentPayload();
        this._wizardService.saveGuestDraft(payload);
        this._wizardService.trackFunnelEvent({
            event: 'clicked_smart_enroll',
            step: 5,
            primaryGoal: payload.primaryGoal,
            primaryCountry: payload.primaryCountry ?? null,
            recommendedTier: payload.recommendedTier ?? this.recommendedTier().key,
            isGuest: this.isGuest(),
            lang: this.activeLang(),
        });
    }

    signInWithSavedDraft(): void {
        const payload = this._buildCurrentPayload();
        this._wizardService.openSignIn(payload);
    }

    chooseGoal(id: OnboardingPrimaryGoal): void {
        this.goal.set(id);
        this._clearTimers();

        this._wizardService.trackFunnelEvent({
            event: 'step_completed',
            step: 1,
            primaryGoal: id,
            primaryCountry: this.countries()[0] ?? null,
            recommendedTier: null,
            isGuest: this.isGuest(),
            lang: this.activeLang(),
        });

        if (id === 'vehicle_report_b2c') {
            this.reportsSource.set('step1_goal');
            const payload = buildReportsHandoffPayload({ source: 'step1_goal' });
            this._wizardService.recordReportsHandoff(payload).subscribe();
            this._schedule(() => this.step.set('reports_handoff'), 170);
            return;
        }

        this._schedule(() => this.step.set(2), 170);
    }

    switchToCompanyVehicleApis(): void {
        this.goal.set('vehicle_api');
        this.step.set(2);
    }

    chooseStage(id: OnboardingUserStage): void {
        this.stage.set(id);
        this.enableSandboxMode.set(id === 'exploring_sandbox');
        this._clearTimers();
        this._schedule(() => this.step.set(3), 170);
    }

    onCountryFilterInput(event: Event): void {
        const target = event.target as HTMLInputElement | null;
        this.countryFilter.set(target?.value ?? '');
    }

    isCountrySelected(countryId: string): boolean {
        return this.countries().includes(countryId);
    }

    toggleCountry(countryId: string): void {
        const current = this.countries();
        this.countries.set(
            current.includes(countryId)
                ? current.filter((c) => c !== countryId)
                : [...current, countryId]
        );
    }

    toggleShowAllCountries(): void {
        this.showAllCountries.update((v) => !v);
    }

    goToEndpointStep(): void {
        if (!this.countries().length) {
            return;
        }
        this._wizardService.trackFunnelEvent({
            event: 'step_completed',
            step: 3,
            primaryGoal: this.goal(),
            primaryCountry: this.countries()[0] ?? null,
            recommendedTier: null,
            isGuest: this.isGuest(),
            lang: this.activeLang(),
        });
        const preferred = defaultCategoryForGoal(this.goal());
        const preferredPool = getCategoryEndpoints(this.countries(), this.goal(), preferred);
        this.activeEndpointCat.set(preferredPool.length > 0 ? preferred : 'all');

        const selectedCountriesSet = new Set(this.countries());
        const allowedIds = new Set(
            ONBOARDING_ENDPOINT_CATALOG.filter(
                (ep) =>
                    selectedCountriesSet.has(ep.country) ||
                    (ep.country === 'Global' && ep.cat === 'biometrics')
            ).map((ep) => ep.id)
        );
        this.endpoints.update((list) => list.filter((id) => allowedIds.has(id)));
        this.endpointSearch.set('');
        this.step.set(4);
    }

    setEndpointCat(cat: OnboardingEndpointCategory): void {
        this.activeEndpointCat.set(cat);
    }

    onEndpointSearchInput(event: Event): void {
        const target = event.target as HTMLInputElement | null;
        this.endpointSearch.set(target?.value ?? '');
    }

    isEndpointSelected(id: string): boolean {
        return this.endpoints().includes(id);
    }

    toggleEndpoint(id: string): void {
        const current = this.endpoints();
        this.endpoints.set(
            current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
        );
    }

    categoryLabel(cat: OnboardingCatalogCategory | OnboardingEndpointCategory): string {
        return this.copy().step4.categories[cat] ?? cat;
    }

    goToVolumeStep(): void {
        if (!this.meetsEndpointMin()) {
            return;
        }
        this._wizardService.trackFunnelEvent({
            event: 'step_completed',
            step: 4,
            primaryGoal: this.goal(),
            primaryCountry: this.countries()[0] ?? null,
            recommendedTier: null,
            isGuest: this.isGuest(),
            lang: this.activeLang(),
        });
        this.step.set(5);
    }

    onVolumeInput(event: Event): void {
        const target = event.target as HTMLInputElement | null;
        const parsed = Number(target?.value);
        if (Number.isFinite(parsed) && parsed >= 10) {
            this.volume.set(parsed);
        }
    }

    setVolumePreset(val: number): void {
        this.volume.set(val);
    }

    formatPreset(val: number): string {
        return val >= 1000 ? `${val / 1000}k` : String(val);
    }

    openPersonalReportsHandoffFromStep5(): void {
        this.reportsSource.set('step5_b2b_guardrail');
        const payload = buildReportsHandoffPayload({
            source: 'step5_b2b_guardrail',
            priorGoal: this.goal(),
        });
        this._wizardService.recordReportsHandoff(payload).subscribe();
        this.step.set('reports_handoff');
    }

    startPersonalizing(): void {
        this._wizardService.trackFunnelEvent({
            event: 'step_completed',
            step: 5,
            primaryGoal: this.goal(),
            primaryCountry: this.countries()[0] ?? null,
            recommendedTier: this.recommendedTier().key,
            isGuest: this.isGuest(),
            lang: this.activeLang(),
        });
        this._clearTimers();
        this.buildingStage.set(0);
        this.step.set('building');
        this._schedule(() => this.buildingStage.set(1), 260);
        this._schedule(() => this.buildingStage.set(2), 700);
        this._schedule(() => this.buildingStage.set(3), 1150);
        this._schedule(() => this.step.set('reveal'), 1650);
    }

    toggleSandboxMode(): void {
        this.enableSandboxMode.update((v) => !v);
    }

    completeAndEnterWorkspace(): void {
        if (this.isSaving()) {
            return;
        }
        this.isSaving.set(true);
        this.saveError.set(null);

        const payload = this._buildCurrentPayload();
        const target = this.landingTarget();

        this._wizardService.saveOnboardingProfile(payload).subscribe({
            next: () => {
                this.isSaving.set(false);
                void this._router.navigate(target.commands, {
                    queryParams: target.queryParams,
                });
            },
            error: (err) => {
                console.error('[OnboardingWizardComponent] Failed to save onboarding profile:', err);
                this.isSaving.set(false);
                this.saveError.set(this.copy().reveal.saveError);
            },
        });
    }

    private _buildCurrentPayload() {
        const activeGoal: OnboardingPrimaryGoal =
            this.goal() && this.goal() !== 'vehicle_report_b2c'
                ? this.goal()!
                : 'smart_check_api';

        return buildOnboardingSavePayload({
            goal: activeGoal,
            stage: this.stage(),
            countries: this.countries(),
            endpointIds: this.endpoints(),
            volume: this.volume(),
            enableSandbox: this.enableSandboxMode(),
        });
    }

    private _schedule(fn: () => void, ms: number): void {
        const id = setTimeout(() => {
            this._activeTimers.delete(id);
            fn();
        }, ms);
        this._activeTimers.add(id);
    }

    private _clearTimers(): void {
        for (const id of this._activeTimers) {
            clearTimeout(id);
        }
        this._activeTimers.clear();
    }
}
