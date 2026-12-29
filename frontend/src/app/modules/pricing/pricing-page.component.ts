import { CommonModule, DOCUMENT } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import {
    ChangeDetectionStrategy,
    Component,
    OnDestroy,
    OnInit,
    computed,
    inject,
    signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { Meta, Title } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { FuseConfigService } from '@fuse/services/config';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { SessionService } from 'app/core/services/session.service';
import type { UnifiedPlanTier } from '../smart-enroll/projects/unified-billing.util';
import { environment } from 'environments/environment';
import { Subject, catchError, of, take, takeUntil } from 'rxjs';
import {
    resolveUnifiedPlanTierHighlights,
    type UnifiedPlanTierHighlights,
} from '../subscription-plans/subscription-plans.component';
import type {
    AppFeature,
    ClientSubscription,
    SubscriptionPlan,
} from '../subscription-plans/subscription-plan.types';
import { UnifiedPricingMatrixComponent } from '../subscription-plans/unified-pricing-matrix/unified-pricing-matrix.component';
import {
    DEFAULT_BASE_REQUEST_PRICE,
    KYC_STACK_MODULES,
    type NormalizedPublicPlan,
    type TierPriceKey,
    buildPricingCsv,
    computeCatalogPriceForPlan,
    computeMonthlyTotalForVolume,
    computeSavingsPercent,
    computeStackUnitTotal,
    countryCodeToFlag,
    formatDiscountPill,
    formatUsdUnit,
    getBestPlanIdForVolume,
    getBlendedRateWhenOverIncluded,
    getFeatureBasePrice,
    getPlanEffectiveUnitRate,
    getPlanIncludedRequests,
    getPlanMonthlyBase,
    normalizePlanList,
    resolveTierPriceKey,
} from './pricing-page.util';

type SortKey = 'name' | 'payg' | 'enterprise';
type SortDir = 'asc' | 'desc';
type EstimatorMode = 'volume' | 'stack';

interface FeatureGroup {
    category: string;
    label: string;
    features: AppFeature[];
}

interface FaqItem {
    q: string;
    a: string;
}

const VOLUME_PRESETS = [500, 2000, 5000, 15000, 50000];
const INITIAL_VISIBLE_ROWS = 90;
const NATURAL_COLLATOR = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

import { HumanIdSpotlightComponent } from 'app/shared/components/humanid-spotlight/humanid-spotlight.component';
import { SmartAccessPromoComponent } from 'app/modules/subscription-plans/smart-access-promo/smart-access-promo.component';

@Component({
    selector: 'app-pricing-page',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        MatIconModule,
        RouterModule,
        TranslocoPipe,
        UnifiedPricingMatrixComponent,
        HumanIdSpotlightComponent,
        SmartAccessPromoComponent,
    ],
    templateUrl: './pricing-page.component.html',
    styleUrl: './pricing-page.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PricingPageComponent implements OnInit, OnDestroy {
    private readonly _http = inject(HttpClient);
    private readonly _session = inject(SessionService);
    private readonly _transloco = inject(TranslocoService);
    private readonly _fuseConfig = inject(FuseConfigService);
    private readonly _document = inject(DOCUMENT);
    private readonly _title = inject(Title);
    private readonly _meta = inject(Meta);
    private readonly _destroy$ = new Subject<void>();

    readonly volumePresets = VOLUME_PRESETS;
    readonly stackModules = KYC_STACK_MODULES;
    readonly baseRequestPrice = DEFAULT_BASE_REQUEST_PRICE;
    readonly supportedLangs = ['en', 'es', 'fr', 'pt', 'ja', 'ko', 'zh'];
    readonly langLabels: Record<string, string> = {
        en: 'EN',
        es: 'ES',
        fr: 'FR',
        pt: 'PT',
        ja: 'JA',
        ko: 'KO',
        zh: 'ZH',
    };

    readonly isAuthenticated = signal(false);
    readonly isDark = signal(false);
    readonly activeLang = signal('en');
    readonly loadingPlans = signal(true);
    readonly loadingFeatures = signal(true);
    readonly plansError = signal(false);
    readonly featuresError = signal(false);
    readonly usingCustomTable = signal(false);

    readonly rawPlans = signal<SubscriptionPlan[]>([]);
    readonly currentSubscription = signal<ClientSubscription | null>(null);
    readonly appFeatures = signal<AppFeature[]>([]);
    /** Every public product, also the ones that aren't API requests (HumanID, document scans, codes). */
    readonly catalogFeatures = signal<AppFeature[]>([]);

    readonly selectedInterval = signal<'month' | 'year'>('month');
    readonly estimatorMode = signal<EstimatorMode>('volume');
    readonly requestsPerMonth = signal(2000);
    readonly enabledStackIds = signal<string[]>(
        KYC_STACK_MODULES.filter((m) => m.defaultEnabled).map((m) => m.id)
    );

    readonly searchQuery = signal('');
    readonly countryFilter = signal('');
    readonly categoryFilter = signal('');
    readonly sortKey = signal<SortKey>('name');
    readonly sortDir = signal<SortDir>('asc');
    readonly sortAnnouncement = signal('');
    readonly showAllRows = signal(false);
    readonly copiedPath = signal<string | null>(null);
    readonly jsonFeedCopied = signal(false);
    readonly productRatesTab = signal<string | null>(null);
    readonly highlightedSection = signal<'plans' | 'product-rates' | null>(null);
    private _scrollToken = 0;

    readonly activePlans = computed<NormalizedPublicPlan[]>(() =>
        normalizePlanList(this.rawPlans(), this.selectedInterval())
    );

    /** Columns shown in the live API rate matrix (Smart tiers only so non-Smart plans stay out). */
    readonly comparePlans = computed<NormalizedPublicPlan[]>(() => {
        const smart = this.activePlans().filter((p) => /smart/i.test(p.name) || /smart/i.test(p.code));
        return smart.length ? smart : this.activePlans();
    });

    /** Live monthly fees passed into SmartAccessPromo so its table stays synced with backend plans. */
    readonly promoPlanMonthlyFees = computed<Partial<Record<UnifiedPlanTier, number>>>(() => {
        const map: Partial<Record<UnifiedPlanTier, number>> = { payg: 0 };
        for (const plan of this.activePlans()) {
            const key = resolveTierPriceKey(plan);
            if (key !== 'payg') {
                map[key] = getPlanMonthlyBase(plan);
            }
        }
        return map;
    });

    readonly currentPlanCode = computed<string | null>(
        () => this.currentSubscription()?.subscriptionPlan?.code || null
    );

    readonly bestPlanId = computed<string | null>(() =>
        getBestPlanIdForVolume(this.activePlans(), this.requestsPerMonth(), this.baseRequestPrice)
    );

    readonly bestPlan = computed<NormalizedPublicPlan | null>(() => {
        const id = this.bestPlanId();
        return id ? this.activePlans().find((p) => p._id === id) ?? null : null;
    });

    readonly enterprisePlan = computed<NormalizedPublicPlan | null>(() => {
        const list = this.comparePlans();
        return list.length ? list[list.length - 1] : null;
    });

    readonly paygEstimatedMonthly = computed<number>(
        () => this.requestsPerMonth() * this.baseRequestPrice
    );

    readonly stackEnabledSet = computed<Set<string>>(() => new Set(this.enabledStackIds()));

    readonly stackSummaryColumns = computed<
        Array<{ key: TierPriceKey; label: string; total: number; isCurrent: boolean }>
    >(() => {
        const enabled = this.stackEnabledSet();
        const currentKey = this.currentPlanCode()
            ? resolveTierPriceKey(this.currentSubscription()?.subscriptionPlan)
            : null;
        return [
            {
                key: 'payg',
                label: this._transloco.translate('pricingPage.payg'),
                total: computeStackUnitTotal(enabled, 'payg'),
                isCurrent: !currentKey && this.isAuthenticated(),
            },
            {
                key: 'basic',
                label: 'Smart Basic',
                total: computeStackUnitTotal(enabled, 'basic'),
                isCurrent: currentKey === 'basic',
            },
            {
                key: 'plus',
                label: 'Smart Plus',
                total: computeStackUnitTotal(enabled, 'plus'),
                isCurrent: currentKey === 'plus',
            },
            {
                key: 'business',
                label: 'Smart Business',
                total: computeStackUnitTotal(enabled, 'business'),
                isCurrent: currentKey === 'business',
            },
            {
                key: 'enterprise',
                label: 'Smart Enterprise',
                total: computeStackUnitTotal(enabled, 'enterprise'),
                isCurrent: currentKey === 'enterprise',
            },
        ];
    });

    readonly faqItems = computed<FaqItem[]>(() => {
        // Track activeLang so items update immediately when switching language
        this.activeLang();
        const raw = this._transloco.translateObject('pricingPage.faq.items');
        return Array.isArray(raw) ? (raw as FaqItem[]) : [];
    });

    readonly countries = computed<string[]>(() => {
        const set = new Set<string>();
        for (const f of this.appFeatures()) {
            const c = f.country?.trim();
            if (c) set.add(c);
        }
        return Array.from(set).sort((a, b) => NATURAL_COLLATOR.compare(a, b));
    });

    readonly categories = computed<string[]>(() => {
        const set = new Set<string>();
        for (const f of this.appFeatures()) {
            const cat = f.baseCategory?.trim();
            if (cat) set.add(cat);
        }
        return Array.from(set).sort((a, b) => NATURAL_COLLATOR.compare(a, b));
    });

    readonly filteredFeatures = computed<AppFeature[]>(() => {
        const q = this.searchQuery().trim().toLowerCase();
        const country = this.countryFilter().trim();
        const category = this.categoryFilter().trim();
        const sortKey = this.sortKey();
        const sortDir = this.sortDir();
        const entPlan = this.enterprisePlan();
        const lang = this.activeLang();

        let list = this.appFeatures().filter((f) => {
            if (country && (f.country || '').trim() !== country) return false;
            if (category && (f.baseCategory || '').trim() !== category) return false;
            if (!q) return true;
            const localized = this.getFeatureDisplayName(f, lang).toLowerCase();
            return (
                localized.includes(q) ||
                (f.name || '').toLowerCase().includes(q) ||
                (f.code || '').toLowerCase().includes(q) ||
                (f.url || '').toLowerCase().includes(q) ||
                (f.country || '').toLowerCase().includes(q) ||
                (f.baseCategory || '').toLowerCase().includes(q)
            );
        });

        const dir = sortDir === 'asc' ? 1 : -1;
        list = [...list].sort((a, b) => {
            if (sortKey === 'payg') {
                return (getFeatureBasePrice(a, null) - getFeatureBasePrice(b, null)) * dir;
            }
            if (sortKey === 'enterprise') {
                return (
                    (computeCatalogPriceForPlan(a, entPlan) -
                        computeCatalogPriceForPlan(b, entPlan)) *
                    dir
                );
            }
            return (
                NATURAL_COLLATOR.compare(
                    this.getFeatureDisplayName(a, lang),
                    this.getFeatureDisplayName(b, lang)
                ) * dir
            );
        });

        return list;
    });

    readonly hasActiveFilters = computed<boolean>(() =>
        Boolean(
            this.searchQuery().trim() ||
                this.countryFilter().trim() ||
                this.categoryFilter().trim()
        )
    );

    readonly visibleFeatures = computed<AppFeature[]>(() => {
        const list = this.filteredFeatures();
        if (this.showAllRows() || this.hasActiveFilters() || list.length <= INITIAL_VISIBLE_ROWS) {
            return list;
        }
        return list.slice(0, INITIAL_VISIBLE_ROWS);
    });

    readonly groupedVisibleFeatures = computed<FeatureGroup[]>(() => {
        const map = new Map<string, AppFeature[]>();
        for (const f of this.visibleFeatures()) {
            const cat = (f.baseCategory || '').trim() || '_other';
            if (!map.has(cat)) map.set(cat, []);
            map.get(cat)!.push(f);
        }
        return Array.from(map.entries())
            .sort(([a], [b]) => {
                if (a === '_other') return 1;
                if (b === '_other') return -1;
                return NATURAL_COLLATOR.compare(a, b);
            })
            .map(([category, features]) => ({
                category: category === '_other' ? '' : category,
                label:
                    category === '_other'
                        ? this._transloco.translate('pricingPage.otherCategory')
                        : this.getCategoryLabel(category),
                features,
            }));
    });

    readonly hiddenCount = computed<number>(() =>
        Math.max(0, this.filteredFeatures().length - this.visibleFeatures().length)
    );

    readonly totalCountryCount = computed<number>(() =>
        Math.max(
            0,
            this.countries().filter((c) => !['world', 'global'].includes(c.toLowerCase())).length
        )
    );

    ngOnInit(): void {
        this.activeLang.set(this._transloco.getActiveLang() || 'en');
        this.isAuthenticated.set(this._session.hasValidAuthentication());

        this._title.setTitle('Pricing — Verifik');
        this._meta.updateTag({
            name: 'description',
            content:
                'Transparent pay-as-you-go and Smart subscription pricing across every Verifik identity, KYB, AML, OCR, biometric, and fleet endpoint.',
        });

        this._fuseConfig.config$.pipe(takeUntil(this._destroy$)).subscribe((cfg) => {
            const scheme = cfg?.scheme === 'dark' ? 'dark' : 'light';
            this.isDark.set(scheme === 'dark');
            this._document.body.classList.remove('light', 'dark');
            this._document.body.classList.add(scheme);
        });

        this._loadPublicData();
        if (this.isAuthenticated()) {
            this._loadAuthenticatedOverlay();
        }
    }

    ngOnDestroy(): void {
        this._destroy$.next();
        this._destroy$.complete();
    }

    setIntervalMode(interval: 'month' | 'year'): void {
        this.selectedInterval.set(interval);
    }

    setEstimatorMode(mode: EstimatorMode): void {
        this.estimatorMode.set(mode);
    }

    toggleStackModule(id: string): void {
        const current = new Set(this.enabledStackIds());
        if (current.has(id)) {
            current.delete(id);
        } else {
            current.add(id);
        }
        this.enabledStackIds.set(Array.from(current));
    }

    isStackModuleEnabled(id: string): boolean {
        return this.stackEnabledSet().has(id);
    }

    setVolume(value: number): void {
        const clamped = Math.max(0, Math.min(100000, Math.round(Number(value) || 0)));
        this.requestsPerMonth.set(clamped);
    }

    setLanguage(lang: string): void {
        if (!this.supportedLangs.includes(lang)) return;
        this._transloco.setActiveLang(lang);
        this.activeLang.set(lang);
        try {
            localStorage.setItem('language', lang);
        } catch {
            // ignore storage errors
        }
        this._loadPublicPlans(lang);
    }

    toggleTheme(): void {
        this._fuseConfig.config$.pipe(take(1)).subscribe((cfg) => {
            const next = cfg?.scheme === 'dark' ? 'light' : 'dark';
            this._fuseConfig.config = { scheme: next };
        });
    }

    toggleSort(key: SortKey, columnLabelKeyOrText: string): void {
        let nextDir: SortDir = 'asc';
        if (this.sortKey() === key) {
            nextDir = this.sortDir() === 'asc' ? 'desc' : 'asc';
        }
        this.sortKey.set(key);
        this.sortDir.set(nextDir);

        const label = columnLabelKeyOrText.includes('.')
            ? this._transloco.translate(columnLabelKeyOrText)
            : columnLabelKeyOrText;
        const dirLabel = this._transloco.translate(
            nextDir === 'asc' ? 'pricingPage.ascending' : 'pricingPage.descending'
        );
        const prefix = this._transloco.translate('pricingPage.sortedAnnouncement');
        this.sortAnnouncement.set(
            `${prefix} ${label}, ${dirLabel}, ${this.filteredFeatures().length}`
        );
    }

    getAriaSort(key: SortKey): 'ascending' | 'descending' | null {
        if (this.sortKey() !== key) return null;
        return this.sortDir() === 'asc' ? 'ascending' : 'descending';
    }

    resetFilters(): void {
        this.searchQuery.set('');
        this.countryFilter.set('');
        this.categoryFilter.set('');
    }

    scrollTo(event: Event | null, id: string, highlight?: 'plans' | 'product-rates'): void {
        event?.preventDefault();
        if (typeof document === 'undefined') return;
        const el = document.getElementById(id);
        if (!el) return;

        const token = ++this._scrollToken;
        const reduceMotion =
            typeof window !== 'undefined' &&
            window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        const scrollBehavior: ScrollBehavior = reduceMotion ? 'auto' : 'smooth';

        void this._scrollIntoViewAsync(el, scrollBehavior).then(() => {
            if (token !== this._scrollToken) return;
            if (highlight) {
                this.highlightedSection.set(highlight);
                setTimeout(() => {
                    if (token === this._scrollToken && this.highlightedSection() === highlight) {
                        this.highlightedSection.set(null);
                    }
                }, 1400);
            }
            const heading = el.querySelector<HTMLElement>('[tabindex="-1"], h2, h3');
            if (heading) {
                if (!heading.hasAttribute('tabindex')) {
                    heading.setAttribute('tabindex', '-1');
                }
                heading.focus({ preventScroll: true });
            }
        });
    }

    focusSmartAccessComparison(): void {
        this.productRatesTab.set('access');
        this.scrollTo(null, 'plans', 'plans');
    }

    focusProductRates(tab: 'access' | 'human'): void {
        this.productRatesTab.set(tab);
        this.scrollTo(null, 'product-rates', 'product-rates');
    }

    openAuthForAction(event?: Event): void {
        event?.preventDefault();
        this._session.openAuthModal();
    }

    private _scrollIntoViewAsync(element: HTMLElement, behavior: ScrollBehavior): Promise<void> {
        const result = element.scrollIntoView({ behavior, block: 'start' }) as unknown;
        if (result instanceof Promise) {
            return result;
        }

        if (typeof window === 'undefined' || behavior === 'auto') {
            return Promise.resolve();
        }

        return new Promise((resolve) => {
            let timeoutId: ReturnType<typeof setTimeout>;
            const finish = () => {
                clearTimeout(timeoutId);
                window.removeEventListener('scrollend', finish);
                window.removeEventListener('scroll', onScroll);
                resolve();
            };
            const onScroll = () => {
                clearTimeout(timeoutId);
                timeoutId = setTimeout(finish, 120);
            };
            window.addEventListener('scrollend', finish, { once: true });
            window.addEventListener('scroll', onScroll, { passive: true });
            timeoutId = setTimeout(finish, 120);
        });
    }

    copyEndpointPath(path: string): void {
        if (!path || typeof navigator === 'undefined' || !navigator.clipboard) return;
        void navigator.clipboard.writeText(path).then(() => {
            this.copiedPath.set(path);
            setTimeout(() => {
                if (this.copiedPath() === path) this.copiedPath.set(null);
            }, 1400);
        });
    }

    copyJsonFeedUrl(): void {
        const origin = typeof window !== 'undefined' ? window.location.origin : 'https://verifik.app';
        const url = `${origin}/v2/public/pricing-tables/display?lang=${this.activeLang()}`;
        if (typeof navigator !== 'undefined' && navigator.clipboard) {
            void navigator.clipboard.writeText(url).then(() => {
                this.jsonFeedCopied.set(true);
                setTimeout(() => this.jsonFeedCopied.set(false), 1800);
            });
        }
    }

    exportCsv(): void {
        const csv = buildPricingCsv(this.filteredFeatures(), this.comparePlans());
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = `verifik-pricing-${this.selectedInterval()}.csv`;
        anchor.rel = 'noopener';
        anchor.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    printPage(): void {
        this.showAllRows.set(true);
        setTimeout(() => {
            if (typeof window !== 'undefined') window.print();
        }, 50);
    }

    isCurrentPlan(plan: NormalizedPublicPlan): boolean {
        const currentCode = this.currentPlanCode();
        return Boolean(currentCode && plan.code && plan.code === currentCode);
    }

    isBestPlan(plan: NormalizedPublicPlan): boolean {
        return this.requestsPerMonth() > 0 && this.bestPlanId() === plan._id;
    }

    getMonthlyPrice(plan: NormalizedPublicPlan): number {
        return getPlanMonthlyBase(plan);
    }

    getIncluded(plan: NormalizedPublicPlan): number | null {
        const n = getPlanIncludedRequests(plan, this.baseRequestPrice);
        return Number.isFinite(n) && n > 0 ? n : null;
    }

    getEffectiveRate(plan: NormalizedPublicPlan): number {
        return getPlanEffectiveUnitRate(plan, this.baseRequestPrice);
    }

    getEstimatedMonthly(plan: NormalizedPublicPlan): number {
        return computeMonthlyTotalForVolume(plan, this.requestsPerMonth(), this.baseRequestPrice);
    }

    getSavingsVsPayg(plan: NormalizedPublicPlan): number {
        const delta = this.paygEstimatedMonthly() - this.getEstimatedMonthly(plan);
        return delta >= 1 ? Math.round(delta) : 0;
    }

    getBlendedRate(plan: NormalizedPublicPlan): number | null {
        return getBlendedRateWhenOverIncluded(plan, this.requestsPerMonth(), this.baseRequestPrice);
    }

    getDiscountLabel(plan: NormalizedPublicPlan): string | null {
        return formatDiscountPill(plan.apiDiscount);
    }

    /** Pay-as-you-go unit prices for the card that has no plan behind it. */
    readonly paygHighlights: UnifiedPlanTierHighlights = resolveUnifiedPlanTierHighlights(null);

    getHighlights(plan: NormalizedPublicPlan): UnifiedPlanTierHighlights {
        return resolveUnifiedPlanTierHighlights(plan);
    }

    getPaygPrice(feature: AppFeature): string {
        return formatUsdUnit(getFeatureBasePrice(feature, null));
    }

    getPlanPrice(feature: AppFeature, plan: NormalizedPublicPlan): string {
        return formatUsdUnit(computeCatalogPriceForPlan(feature, plan));
    }

    getFeatureSavingsPercent(feature: AppFeature, plan: NormalizedPublicPlan): number {
        const payg = getFeatureBasePrice(feature, null);
        const discounted = computeCatalogPriceForPlan(feature, plan);
        return computeSavingsPercent(payg, discounted);
    }

    hasDiscount(feature: AppFeature, plan: NormalizedPublicPlan): boolean {
        const payg = getFeatureBasePrice(feature, null);
        const discounted = computeCatalogPriceForPlan(feature, plan);
        return discounted < payg - 0.0005;
    }

    formatUsd(value: number): string {
        return formatUsdUnit(value);
    }

    getFeatureDisplayName(feature: AppFeature, lang = this.activeLang()): string {
        const withEs = feature as AppFeature & { nameES?: string };
        if (lang === 'es' && withEs.nameES) return withEs.nameES;
        return feature.name || feature.code || '';
    }

    getCountryFlag(country?: string | null): string {
        return countryCodeToFlag(country);
    }

    getCountryLabel(country?: string | null): string {
        const raw = (country || '').trim();
        if (!raw) return 'Global';
        if (['world', 'global'].includes(raw.toLowerCase())) return 'Global';
        return raw.charAt(0).toUpperCase() + raw.slice(1);
    }

    getCategoryLabel(category: string): string {
        const clean = category.replace(/[_-]+/g, ' ').trim();
        return clean.replace(/\b\w/g, (ch) => ch.toUpperCase());
    }

    formatCount(n: number): string {
        if (n >= 1000) {
            return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k`;
        }
        return n.toLocaleString();
    }

    trackByPlan(_index: number, plan: NormalizedPublicPlan): string {
        return plan._id || plan.code;
    }

    trackByFeature(_index: number, feature: AppFeature): string {
        return feature._id || feature.code;
    }

    trackByGroup(_index: number, group: FeatureGroup): string {
        return group.category || '_other';
    }

    private _loadPublicData(): void {
        this._loadPublicPlans(this.activeLang());

        this.loadingFeatures.set(true);
        this.featuresError.set(false);
        this._http
            .get<{ data?: AppFeature[] | { docs?: AppFeature[] } }>(
                `${environment.apiUrl}/v2/public/app-features`
            )
            .pipe(
                catchError(() => {
                    this.featuresError.set(true);
                    return of(null);
                }),
                takeUntil(this._destroy$)
            )
            .subscribe((res) => {
                const raw = res?.data;
                const list = Array.isArray(raw) ? raw : raw?.docs ?? [];
                this.catalogFeatures.set(list);
                const apiItems = list.filter((f) => f && f.group === 'apiRequest');
                this.appFeatures.set(apiItems.length ? apiItems : list);
                this.loadingFeatures.set(false);
            });
    }

    private _loadPublicPlans(lang: string): void {
        if (this.usingCustomTable()) return;
        this.loadingPlans.set(true);
        this.plansError.set(false);
        this._http
            .get<{ data?: { plans?: SubscriptionPlan[] } | null }>(
                `${environment.apiUrl}/v2/public/pricing-tables/display`,
                { params: { lang } }
            )
            .pipe(
                catchError(() => {
                    this.plansError.set(true);
                    return of(null);
                }),
                takeUntil(this._destroy$)
            )
            .subscribe((res) => {
                const plans = res?.data?.plans ?? [];
                if (plans.length) {
                    this.rawPlans.set(plans);
                }
                this.loadingPlans.set(false);
            });
    }

    private _loadAuthenticatedOverlay(): void {
        const token = typeof localStorage !== 'undefined' ? localStorage.getItem('accessToken') : null;
        if (!token) return;
        const headers = { Authorization: `Bearer ${token}` };

        this._http
            .get<{ data?: { plans?: SubscriptionPlan[] } | null }>(
                `${environment.apiUrl}/v2/pricing-tables/display`,
                { headers, params: { lang: this.activeLang() } }
            )
            .pipe(
                catchError(() => of(null)),
                takeUntil(this._destroy$)
            )
            .subscribe((res) => {
                const customPlans = res?.data?.plans ?? [];
                if (customPlans.length) {
                    this.rawPlans.set(customPlans);
                    this.usingCustomTable.set(true);
                }
            });

        this._http
            .get<{ data?: ClientSubscription | null }>(
                `${environment.apiUrl}/v2/client-subscription-plans`,
                { headers, params: { where_active: 'true', findOne: '1' } }
            )
            .pipe(
                catchError(() => of(null)),
                takeUntil(this._destroy$)
            )
            .subscribe((res) => {
                if (res?.data?.subscriptionPlan) {
                    this.currentSubscription.set(res.data);
                    const iv = res.data.subscriptionPlan.interval;
                    if (iv === 'month' || iv === 'year') {
                        this.selectedInterval.set(iv);
                    }
                }
            });
    }
}
