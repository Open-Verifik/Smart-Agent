import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { AccountEnvironmentService } from 'app/core/account/account-environment.service';
import { AuthService } from 'app/core/auth/auth.service';
import { AuthUtils } from 'app/core/auth/auth.utils';
import { isTrustedApiUrl } from 'app/core/security/safe-url.util';
import { SessionService } from 'app/core/services/session.service';
import { UserService } from 'app/core/user/user.service';
import { AgentWalletService } from 'app/modules/chat/services/agent-wallet.service';
import {
    defaultValueForDependency,
    paramValueForDependency,
    resolveHumanAuthnDependencies,
    shouldListHumanAuthnParams,
} from './human-authn-postman.catalog';
import { attachColombiaCedulaPremiumPricing, COLOMBIA_CEDULA_PREMIUM_CODE } from './postman-billing.util';
import {
    isUnlistedPostmanFeature,
    joinPostmanFeatureUrl,
    staysListedWhenCatalogHidden,
    resolvePostmanFeatureCategory,
    resolvePostmanFeatureCountry,
    resolvePostmanHttpMethod,
} from './postman-feature-shape.util';
import {
    CatalogCountryRow,
    DEFAULT_POSTMAN_COUNTRY,
    WORLD_CATALOG_COUNTRY,
    catalogCountryScope,
    catalogNeedsDetailHydration,
    countryCacheKey,
    endpointMatchesCountryFilter,
    extractCountryRows,
    extractFeatureRows,
    isCatalogTransportFailure,
} from './postman-catalog.util';
import {
    PostmanExplorerMode,
    endpointMatchesExplorerMode,
    explorerEndpointRank,
    explorerSectionSortOrder,
    resolveExplorerSection,
} from './postman-explorer-scope.util';
import {
    canonicalPostmanCountryName,
    expandPostmanCountryQueryVariants,
    inferPostmanCountryFromCodeAndUrl,
} from './postman-country.util';
import {
    POSTMAN_INCLUDE_COST_KEY,
    ensurePostmanIncludeCostParam,
    removePostmanIncludeCostParam,
    resolvePostmanIncludeCostForSend,
} from './postman-include-cost.util';
import {
    mergeStaticDateMetadata,
} from './postman-date-format.util';
import {
    applyMexicoLicenseTripleInputToEndpoint,
    prepareMexicoLicenseEndpoint,
} from './postman-mexico-license-input.util';
import {
    getPostmanRequestValidationIssues,
    getPostmanXorGroupMetadata,
} from './postman-request-validation';
import { normalizePostmanSexoValue } from './postman-sexo.util';
import { buildPostmanEffectiveUrl, getPostmanPathParamKeysForEndpoint } from './postman-url.util';
import {
    API_ENDPOINTS,
    ApiEndpoint,
    PostmanDependencyMeta,
    PostmanEndpointRowDto,
    PostmanFolderDto,
    PostmanLayoutData,
    PostmanLayoutResponse,
} from './postman.types';
import { applyPostmanSandboxParamDefaults } from './sandbox';

/** Stored folder name for pinned endpoints. The sidebar never shows this label. */
export const PINNED_FOLDER_NAME = '__pinned';

/** Court snapshot rows that must appear even when the live slim catalog has not listed them yet. */
const COURT_POSTMAN_SNAPSHOT_CODES = new Set([
    'colombia_api_judicial_process_details',
    'colombia_api_judicial_processes',
    'colombia_api_judicial_radicado',
    'court_monitoring_case_month',
    'court_monitoring_portfolios_list',
    'court_monitoring_portfolio_show',
    'court_monitoring_portfolio_items',
    'court_monitoring_portfolio_changes',
    'court_monitoring_portfolio_sweep',
    'colombia_api_samai_corporaciones',
    'colombia_api_samai_procesos',
    'colombia_api_judicial_publicaciones',
    'colombia_api_judicial_audiencias',
    'colombia_api_judicial_audiencias_agenda',
    'colombia_api_fiscalia_caso',
    'colombia_api_tyba_procesos',
]);

import { TranslocoService } from '@jsverse/transloco';
import { isBiometricsEndpoint } from 'app/modules/smart-enroll/biometrics/biometrics.constants';
import { environment } from 'environments/environment';
import {
    Observable,
    catchError,
    distinctUntilChanged,
    finalize,
    forkJoin,
    map,
    of,
    skip,
    switchMap,
    tap,
    throwError,
} from 'rxjs';
import {
    enrichAppFeatureRecord,
    inferRegistryBaseCategory,
} from './postman-catalog-enrichment.util';
import { mergeParamsFromDocs } from './postman-docs-params.util';
import {
    afterPostmanEndpointsIo,
    loadPostmanEndpointsIo,
    postmanEndpointsIo,
} from './postman-endpoints-io.store';
import { postmanEndpointDetailCache } from './postman-endpoint-detail.cache';
import { endpointNeedsSubscriptionUpgrade } from './postman-subscription-access.util';
import { isClientVisibleBatchDependencyField } from '../smart-batch/smart-batch-dependency.constants';

@Injectable({
    providedIn: 'root',
})
export class PostmanService {
    private _sessionService = inject(SessionService);
    private _userService = inject(UserService);
    private _authService = inject(AuthService);
    private _agentWalletService = inject(AgentWalletService);
    private _accountEnv = inject(AccountEnvironmentService);
    private _transloco = inject(TranslocoService);

    endpoints = signal<ApiEndpoint[]>(API_ENDPOINTS);

    /** Product explorer scope: smartcheck (default country catalog), smartenroll (world biometrics/OCR/HumanID/OTP), or human-id. */
    explorerMode = signal<PostmanExplorerMode>('smartcheck');

    /** When set, sidebar and explorer only show endpoints in these categories (or face_recognition codes). */
    categoryFilter = signal<string[] | null>(null);

    visibleEndpoints = computed(() => {
        const all = this.endpoints();
        const mode = this.explorerMode();
        if (mode !== 'smartcheck') {
            return all
                .filter((ep) => endpointMatchesExplorerMode(ep, mode))
                .map((ep) => {
                    const sec = resolveExplorerSection(ep, mode);
                    return sec ? { ...ep, category: sec.label } : ep;
                })
                .sort(
                    (a, b) =>
                        explorerSectionSortOrder(a.category || '') - explorerSectionSortOrder(b.category || '') ||
                        explorerEndpointRank(a) - explorerEndpointRank(b) ||
                        (a.label || '').localeCompare(b.label || '')
                );
        }
        const categories = this.categoryFilter();
        if (!categories?.length) return all;
        return all.filter((ep) => isBiometricsEndpoint(ep.category, ep.code));
    });

    setExplorerMode(mode: PostmanExplorerMode): void {
        const prev = this.explorerMode();
        this.explorerMode.set(mode);

        if (mode !== 'smartcheck') {
            const currentSelected = this.selectedEndpoint();
            if (currentSelected && !endpointMatchesExplorerMode(currentSelected, mode)) {
                this.selectedEndpoint.set(null);
            }
            this.selectedCountry.set(WORLD_CATALOG_COUNTRY);
            this.loadFeaturesForCountries([WORLD_CATALOG_COUNTRY]);
            return;
        }

        if (prev !== 'smartcheck' && this.selectedCountry() === WORLD_CATALOG_COUNTRY) {
            this.selectedCountry.set(DEFAULT_POSTMAN_COUNTRY);
            this.loadFeaturesForCountries(catalogCountryScope(DEFAULT_POSTMAN_COUNTRY));
        }
    }

    setCategoryFilter(categories: readonly string[] | null): void {
        this.categoryFilter.set(categories?.length ? [...categories] : null);
    }

    clearCategoryFilter(): void {
        this.categoryFilter.set(null);
    }

    layoutFolders = signal<PostmanFolderDto[]>([]);
    readonly pinnedFolderId = computed(
        () => this.layoutFolders().find((folder) => folder.isSystem && folder.name === PINNED_FOLDER_NAME)?._id ?? null
    );
    layoutEndpointsRaw = signal<PostmanEndpointRowDto[]>([]);
    layoutLoaded = signal(false);
    layoutLoading = signal(false);
    /** Transloco key for layout GET failure (optional toast copy) */
    layoutError = signal<string | null>(null);

    /** When true, sidebar uses folder tree + Library; catalog-only grouping for guests & product-scoped explorers. */
    useLayoutSidebar = computed(() => {
        if (this.explorerMode() !== 'smartcheck') {
            return false;
        }
        if (!this.layoutLoaded()) {
            return false;
        }
        return this._canUseWorkspacePostmanApis();
    });

    selectedEndpoint = signal<ApiEndpoint | null>(null);
    selectedCountry = signal<string | null>(DEFAULT_POSTMAN_COUNTRY);
    catalogCountries = signal<CatalogCountryRow[]>([]);
    detailLoading = signal(false);
    response = signal<any>(null);
    responseTime = signal<number | null>(null);
    isLoading = signal<boolean>(false);
    error = signal<any>(null);
    paymentMethod = signal<'credits' | 'x402'>('credits');
    private _featureCache = new Map<string, ApiEndpoint[]>();
    private _loadedScopeKey = '';
    private _requestedScopeKey = '';
    /** code → access flags from my-list or one batched GET /v2/app-features/by-codes. */
    private _clientAccessByCode = new Map<
        string,
        { requiresClientFeature: boolean; clientHasAccess: boolean }
    >();
    private _accessLookupInflight = new Set<string>();

    constructor(private _httpClient: HttpClient) {
        this.loadExplorerData();
        // Only reload when identity or JWT workspace claims change (login, logout,
        // linking a Verifik client). Credit-only tweaks keep the same keys → no reload.
        this._userService.user$
            .pipe(
                skip(1),
                map((user) => ({
                    identityKey: (user as any)?._id || (user as any)?.id || null,
                    workspacePostman: this._canUseWorkspacePostmanApis(),
                })),
                distinctUntilChanged(
                    (a, b) =>
                        a.identityKey === b.identityKey && a.workspacePostman === b.workspacePostman
                )
            )
            .subscribe(() => {
                this.loadExplorerData();
            });
    }

    private _authHeaders(): Record<string, string> {
        const token = localStorage.getItem('accessToken');
        return token ? { Authorization: `Bearer ${token}` } : {};
    }

    private _apiUrl(): string {
        return environment.apiUrl;
    }

    /**
     * Workspace-only Postman APIs (`/v2/app-features/my-list`, `/v2/postman/layout`, folder CRUD)
     * require JWT claims `clientId`, `staffId`, or `superAdminId`. Smart Agent tokens that are only
     * “logged in” to a project often omit those claims; catalog + explorer must use `/v2/public/app-features`.
     */
    private _canUseWorkspacePostmanApis(): boolean {
        if (!this._sessionService.isTokenValid()) {
            return false;
        }
        const token = localStorage.getItem('accessToken');
        if (!token?.trim()) {
            return false;
        }
        const payload = AuthUtils.getJwtPayload(token);
        if (!payload) {
            return false;
        }
        const clientId = payload['clientId'];
        const staffId = payload['staffId'];
        const superAdminId = payload['superAdminId'];
        return Boolean(clientId ?? staffId ?? superAdminId);
    }

    /** Same as `_canUseWorkspacePostmanApis` — exposed for UI (e.g. request editor) that must not call workspace-only APIs as guests. */
    canUseWorkspacePostmanApis(): boolean {
        return this._canUseWorkspacePostmanApis();
    }

    /**
     * Loads the country index, a slim country-scoped catalog, and Postman layout.
     */
    loadExplorerData(countries?: string[]): void {
        this.layoutLoading.set(true);
        this.layoutError.set(null);
        this._featureCache.clear();
        this._clientAccessByCode.clear();
        this._accessLookupInflight.clear();
        const scope = countries?.length ? countries : catalogCountryScope(this.selectedCountry());
        this._requestedScopeKey = countryCacheKey(scope);

        forkJoin({
            countries: this._fetchCatalogCountries(),
            features: this._fetchSlimFeatures(scope),
            layout: this._fetchLayout(),
        })
            .pipe(
                tap(({ countries: countryRows, features, layout }) => {
                    this.catalogCountries.set(countryRows);
                    this._applyLayoutPayload(layout);
                    this._commitFeaturePayload(scope, features);
                }),
                finalize(() => {
                    this.layoutLoading.set(false);
                    this.layoutLoaded.set(true);
                })
            )
            .subscribe();
    }

    /**
     * Fetches slim features for the given countries (plus cache). Used when switching pills.
     */
    loadFeaturesForCountries(countries: string[]): void {
        const scope = countries.length ? countries : catalogCountryScope(this.selectedCountry());
        const cacheKey = countryCacheKey(scope);
        this._requestedScopeKey = cacheKey;
        const cached = this._featureCache.get(cacheKey);
        if (cached && cacheKey === this._loadedScopeKey) {
            return;
        }
        if (cached) {
            this._loadedScopeKey = cacheKey;
            this._setEndpointsFromCatalog(cached);
            return;
        }

        this.layoutLoading.set(true);
        this._fetchSlimFeatures(scope)
            .pipe(
                tap((features) => this._commitFeaturePayload(scope, features)),
                finalize(() => this.layoutLoading.set(false))
            )
            .subscribe();
    }

    /**
     * Opens an endpoint by feature code, loading its country scope when needed.
     */
    openEndpointByCode(code: string): void {
        if (code === COLOMBIA_CEDULA_PREMIUM_CODE) return;
        const existing = this.endpoints().find((endpoint) => endpoint.code === code);
        if (existing) {
            this.selectEndpoint(existing);
            return;
        }

        this._fetchFeatureDetail(code).subscribe((feature) => {
            if (!feature) return;
            let country = canonicalPostmanCountryName(feature.country) || feature.country || null;
            if (!country || country.trim().toLowerCase() === 'undefined') {
                country = this._inferCountryFromFeature(feature);
            }
            if (country && this.selectedCountry() !== country) {
                this.selectedCountry.set(country);
            }
            this.loadFeaturesForCountries(catalogCountryScope(country));
            this.selectEndpoint(this._createEndpointFromFeature(feature, this._apiUrl()));
        });
    }

    /**
     * Resolves and hydrates an ApiEndpoint by feature code.
     */
    getOrHydrateEndpointByCode(code: string): Observable<ApiEndpoint | null> {
        if (code === COLOMBIA_CEDULA_PREMIUM_CODE) return of(null);
        const existing = this.endpoints().find((endpoint) => endpoint.code === code);
        if (existing && !catalogNeedsDetailHydration(existing)) {
            return of(existing);
        }

        return this._fetchFeatureDetail(code).pipe(
            map((feature) => {
                if (!feature) return existing || null;
                return this._createEndpointFromFeature(feature, this._apiUrl());
            }),
            catchError(() => of(existing || null))
        );
    }

    private _fetchCatalogCountries() {
        const apiUrl = this._apiUrl();
        const workspaceUrl = `${apiUrl}/v2/app-features/countries`;
        const publicUrl = `${apiUrl}/v2/public/app-features/countries`;
        const source$ = this._canUseWorkspacePostmanApis()
            ? this._httpClient.get<any>(workspaceUrl).pipe(
                  catchError((err) => {
                      console.error('Failed to fetch catalog countries', err);
                      return this._httpClient.get<any>(publicUrl);
                  })
              )
            : this._httpClient.get<any>(publicUrl);

        return source$.pipe(
            map((payload) => extractCountryRows(payload)),
            catchError((err) => {
                console.error('Failed to fetch catalog countries', err);
                return of([] as CatalogCountryRow[]);
            })
        );
    }

    private _catalogListParams(countries: string[]): HttpParams {
        return expandPostmanCountryQueryVariants(countries)
            .filter(Boolean)
            .reduce((params, country) => params.append('in_country', country), new HttpParams());
    }

    private _fetchSlimFeatures(countries: string[]) {
        // Rows are enriched from the static catalog; start its download alongside the request.
        void loadPostmanEndpointsIo();
        const apiUrl = this._apiUrl();
        const params = this._catalogListParams(countries);
        const workspaceUrl = `${apiUrl}/v2/app-features/my-list`;
        const publicUrl = `${apiUrl}/v2/public/app-features`;
        const public$ = this._httpClient.get<any>(publicUrl, { params });
        const source$ = this._canUseWorkspacePostmanApis()
            ? this._httpClient.get<any>(workspaceUrl, { params }).pipe(
                  catchError((err) => {
                      if (isCatalogTransportFailure(err)) {
                          console.error(
                              'Catalog list transport failed; retrying public slim list',
                              err
                          );
                      } else {
                          console.error('Failed to fetch features', err);
                      }
                      return public$;
                  })
              )
            : public$;

        return source$.pipe(
            catchError((err) => {
                console.error('Failed to fetch features', err);
                return of({ data: [] });
            }),
            afterPostmanEndpointsIo()
        );
    }

    private _fetchLayout() {
        if (!this._canUseWorkspacePostmanApis()) {
            return of(null);
        }
        return this._httpClient
            .get<PostmanLayoutResponse>(`${this._apiUrl()}/v2/postman/layout`, {
                headers: this._authHeaders(),
            })
            .pipe(
                catchError((err) => {
                    console.error('Failed to fetch postman layout', err);
                    this.layoutError.set('postman.sidebar.layoutLoadError');
                    return of(null);
                })
            );
    }

    private _applyLayoutPayload(layout: PostmanLayoutResponse | null): void {
        const layoutData = layout?.data ?? null;
        this.layoutFolders.set((layoutData?.folders ?? []).map((f) => this._normalizeFolderDto(f)));
        this.layoutEndpointsRaw.set(
            (layoutData?.endpoints ?? []).map((e) => this._normalizeEndpointDto(e))
        );
    }

    private _commitFeaturePayload(countries: string[], features: unknown): void {
        const apiUrl = this._apiUrl();
        const allFeatures = extractFeatureRows(features).filter(
            (feature: { isAvailable?: boolean; deleted?: boolean }) =>
                feature?.isAvailable !== false && feature?.deleted !== true
        );
        const catalogFeatures = allFeatures.filter(
            (feature: { catalogHidden?: boolean; code?: string; url?: string }) =>
                (feature?.catalogHidden !== true || staysListedWhenCatalogHidden(feature)) &&
                !isUnlistedPostmanFeature(feature)
        );
        const dynamicEndpoints = catalogFeatures.map((feature: any) =>
            this._createEndpointFromFeature(feature, apiUrl)
        );
        const liveCodes = new Set(
            dynamicEndpoints.map((endpoint) => endpoint.code).filter((code): code is string => !!code)
        );
        for (const staticEntry of postmanEndpointsIo().endpoints as Array<{ code?: string }>) {
            const code = typeof staticEntry?.code === 'string' ? staticEntry.code : '';
            if (!code || liveCodes.has(code) || !COURT_POSTMAN_SNAPSHOT_CODES.has(code)) {
                continue;
            }
            dynamicEndpoints.push(this._createEndpointFromFeature(staticEntry, apiUrl));
            liveCodes.add(code);
        }
        const mergedCatalog = attachColombiaCedulaPremiumPricing(
            this._mergeEndpoints(API_ENDPOINTS, dynamicEndpoints),
            allFeatures
        );
        const withLayout = this._applyPostmanLayout(mergedCatalog, {
            folders: this.layoutFolders(),
            endpoints: this.layoutEndpointsRaw(),
        });
        const scoped = this._withRememberedAccess(
            withLayout.filter((endpoint) =>
                countries.some((country) => endpointMatchesCountryFilter(endpoint.country, country))
            )
        );
        const cacheKey = countryCacheKey(countries);
        this._rememberAccessFromFeatures(catalogFeatures);
        const annotated = this._withRememberedAccess(scoped);
        this._featureCache.set(cacheKey, annotated);
        this._lookupMissingClientAccess(annotated);
        if (cacheKey !== this._requestedScopeKey) {
            return;
        }
        this._loadedScopeKey = cacheKey;
        this._setEndpointsFromCatalog(annotated);
    }

    /**
     * Copies requiresClientFeature / clientHasAccess off catalog rows so a later
     * by-codes call is skipped when my-list already included them.
     */
    private _rememberAccessFromFeatures(
        features: Array<{ code?: string; requiresClientFeature?: boolean; clientHasAccess?: boolean }>
    ): void {
        for (const row of features) {
            if (typeof row?.code !== 'string' || !row.code) continue;
            if (typeof row.clientHasAccess === 'boolean') {
                this._clientAccessByCode.set(row.code, {
                    requiresClientFeature: row.requiresClientFeature === true,
                    clientHasAccess: row.clientHasAccess,
                });
                continue;
            }
            // Gated, but this payload did not say whether the client has the grant.
            // Leave it unknown so one by-codes batch can fill clientHasAccess.
            if (row.requiresClientFeature === true) continue;
            if (row.requiresClientFeature === false) {
                this._clientAccessByCode.set(row.code, {
                    requiresClientFeature: false,
                    clientHasAccess: true,
                });
            }
        }
    }

    private _withRememberedAccess(endpoints: ApiEndpoint[]): ApiEndpoint[] {
        if (!this._clientAccessByCode.size) return endpoints;
        return endpoints.map((endpoint) => {
            if (!endpoint.code) return endpoint;
            const access = this._clientAccessByCode.get(endpoint.code);
            if (!access) return endpoint;
            return { ...endpoint, ...access };
        });
    }

    /**
     * One batched lookup (chunks of 80, the by-codes cap) for codes the catalog
     * list did not already annotate. Never one request per endpoint.
     */
    private _lookupMissingClientAccess(endpoints: ApiEndpoint[]): void {
        if (!this._canUseWorkspacePostmanApis()) return;

        const missing = [
            ...new Set(
                endpoints
                    .map((endpoint) => endpoint.code)
                    .filter((code): code is string => !!code && !this._clientAccessByCode.has(code) && !this._accessLookupInflight.has(code))
            ),
        ];
        if (!missing.length) return;

        for (const code of missing) {
            this._accessLookupInflight.add(code);
        }

        const chunks: string[][] = [];
        for (let index = 0; index < missing.length; index += 80) {
            chunks.push(missing.slice(index, index + 80));
        }

        forkJoin(
            chunks.map((chunk) =>
                this._httpClient
                    .get<unknown>(`${this._apiUrl()}/v2/app-features/by-codes`, {
                        headers: this._authHeaders(),
                        params: { codes: chunk.join(',') },
                    })
                    .pipe(
                        map((payload) => ({ ok: true as const, codes: chunk, rows: extractFeatureRows(payload) })),
                        catchError((err) => {
                            console.error('Failed to resolve app-feature access by codes', err);
                            return of({ ok: false as const, codes: chunk, rows: [] as any[] });
                        })
                    )
            )
        ).subscribe((results) => {
            for (const result of results) {
                for (const code of result.codes) {
                    this._accessLookupInflight.delete(code);
                }
                if (!result.ok) continue;

                const byCode = new Map<string, any>();
                for (const row of result.rows) {
                    if (typeof row?.code === 'string' && row.code) {
                        byCode.set(row.code, row);
                    }
                }
                for (const code of result.codes) {
                    const row = byCode.get(code);
                    this._clientAccessByCode.set(code, {
                        requiresClientFeature: row?.requiresClientFeature === true,
                        clientHasAccess: row ? row.clientHasAccess === true : true,
                    });
                }
            }

            if (!results.some((result) => result.ok)) return;

            for (const [key, list] of this._featureCache) {
                this._featureCache.set(key, this._withRememberedAccess(list));
            }
            const liveKey = this._loadedScopeKey;
            const live = liveKey ? this._featureCache.get(liveKey) : undefined;
            if (live) {
                this._setEndpointsFromCatalog(live);
            } else {
                this.endpoints.update((list) => this._withRememberedAccess(list));
                this.selectedEndpoint.update((current) =>
                    current ? this._withRememberedAccess([current])[0] : current
                );
            }
        });
    }

    private _subscriptionAccessFields(
        primary: ApiEndpoint,
        fallback?: ApiEndpoint | null
    ): Pick<ApiEndpoint, 'requiresClientFeature' | 'clientHasAccess'> {
        const requires = primary.requiresClientFeature ?? fallback?.requiresClientFeature;
        const access = primary.clientHasAccess ?? fallback?.clientHasAccess;
        return {
            ...(typeof requires === 'boolean' ? { requiresClientFeature: requires } : {}),
            ...(typeof access === 'boolean' ? { clientHasAccess: access } : {}),
        };
    }

    private _setEndpointsFromCatalog(withLayout: ApiEndpoint[]): void {
        this.endpoints.set(withLayout);
        this.selectedEndpoint.update((current) => {
            if (!current) return current;
            const match = withLayout.find((endpoint) => this._isSameEndpoint(endpoint, current));
            if (!match) return current;
            return {
                ...match,
                headers: current.headers?.length ? current.headers : match.headers,
                params: this._mergeEndpointParams(current.params, match.params),
                body: current.body ?? match.body,
                docs: current.docs ?? match.docs,
                dependencies: current.dependencies?.length
                    ? current.dependencies
                    : match.dependencies,
                ...this._subscriptionAccessFields(match, current),
            };
        });
    }

    private _rememberFeatureDetail(feature: unknown): void {
        const row =
            feature && typeof feature === 'object'
                ? (feature as { code?: string; _id?: string })
                : null;
        const key = row?.code || row?._id;

        if (!key) return;

        postmanEndpointDetailCache.set(String(key), feature);
    }

    private _fetchFeatureDetail(codeOrId: string) {
        const cached = postmanEndpointDetailCache.get(codeOrId);

        if (cached) return of(cached).pipe(afterPostmanEndpointsIo());

        void loadPostmanEndpointsIo();
        const apiUrl = this._apiUrl();
        const public$ = this._httpClient.get<any>(
            `${apiUrl}/v2/public/app-features/${encodeURIComponent(codeOrId)}`
        );
        const workspace$ =
            this._canUseWorkspacePostmanApis() && /^[a-fA-F0-9]{24}$/.test(codeOrId)
                ? this._httpClient
                      .get<any>(`${apiUrl}/v2/app-features/${codeOrId}`)
                      .pipe(catchError(() => public$))
                : public$;

        return workspace$.pipe(
            map((payload) => payload?.data ?? null),
            tap((feature) => this._rememberFeatureDetail(feature)),
            catchError((err) => {
                console.error('Failed to fetch feature detail', err);
                return of(null);
            }),
            afterPostmanEndpointsIo()
        );
    }

    /**
     * Loads docs and extra params for one slim catalog row.
     */
    hydrateEndpointDetails(endpoint: ApiEndpoint): Observable<ApiEndpoint> {
        if (!catalogNeedsDetailHydration(endpoint)) {
            return of(endpoint);
        }
        const codeOrId = endpoint.code || endpoint.id;
        if (!codeOrId) {
            return of(endpoint);
        }

        const cached = postmanEndpointDetailCache.get(codeOrId);
        if (cached && !catalogNeedsDetailHydration(cached as any)) {
            return of(cached).pipe(
                afterPostmanEndpointsIo(),
                map((feature) => this._mergeHydratedFeature(endpoint, feature))
            );
        }

        this.detailLoading.set(true);
        return this._fetchFeatureDetail(codeOrId).pipe(
            map((feature) => (feature ? this._mergeHydratedFeature(endpoint, feature) : endpoint)),
            finalize(() => this.detailLoading.set(false))
        );
    }

    private _mergeHydratedFeature(endpoint: ApiEndpoint, feature: unknown): ApiEndpoint {
        const hydrated = this._createEndpointFromFeature(feature, this._apiUrl());
        return {
            ...endpoint,
            ...hydrated,
            headers: endpoint.headers?.length ? endpoint.headers : hydrated.headers,
            params: this._mergeEndpointParams(endpoint.params, hydrated.params),
            body: endpoint.body ?? hydrated.body,
            docs: hydrated.docs ?? endpoint.docs,
            dependencies: hydrated.dependencies?.length
                ? hydrated.dependencies
                : endpoint.dependencies,
        };
    }

    private _pinnedFolder(): PostmanFolderDto | undefined {
        return this.layoutFolders().find((folder) => folder.isSystem && folder.name === PINNED_FOLDER_NAME);
    }

    /**
     * @param {string} folderId
     */
    private _nextPinnedSortOrder(folderId: string): number {
        return (
            this.layoutEndpointsRaw()
                .filter((row) => row.folder === folderId)
                .reduce((max, row) => Math.max(max, row.sortOrder ?? 0), 0) + 1
        );
    }

    private _normalizeFolderDto(f: PostmanFolderDto): PostmanFolderDto {
        return {
            ...f,
            _id: String(f._id),
            parentFolder: f.parentFolder != null ? String(f.parentFolder) : null,
        };
    }

    private _normalizeEndpointDto(e: PostmanEndpointRowDto): PostmanEndpointRowDto {
        return {
            ...e,
            _id: String(e._id),
            folder: e.folder != null ? String(e.folder) : null,
        };
    }

    private _applyPostmanLayout(
        catalog: ApiEndpoint[],
        layoutData: Pick<PostmanLayoutData, 'folders' | 'endpoints'> | null | undefined
    ): ApiEndpoint[] {
        if (!layoutData || (!layoutData.endpoints?.length && !layoutData.folders?.length)) {
            return catalog.map((ep) => ({ ...ep }));
        }

        const folderIds = new Set(
            (layoutData.folders || []).map((f) => String((f as PostmanFolderDto)._id))
        );
        const byCode = new Map<string, PostmanEndpointRowDto>();
        for (const row of layoutData.endpoints || []) {
            if (row.appFeatureCode) {
                byCode.set(
                    row.appFeatureCode,
                    this._normalizeEndpointDto(row as PostmanEndpointRowDto)
                );
            }
        }

        return catalog.map((ep) => {
            if (!ep.code) {
                return { ...ep };
            }
            const row = byCode.get(ep.code);
            if (!row) {
                return { ...ep };
            }
            let folderId: string | null = null;
            if (row.folder) {
                const fid = String(row.folder);
                folderId = folderIds.has(fid) ? fid : null;
            }
            return {
                ...ep,
                postmanEndpointId: row._id,
                postmanFolderId: folderId,
                layoutSortOrder: typeof row.sortOrder === 'number' ? row.sortOrder : 0,
                layoutDisplayName: row.displayName?.trim() ? row.displayName : undefined,
                isFavorite: !!row.isFavorite,
            };
        });
    }

    private _inferCountryFromFeature(feature: any): string {
        return (
            inferPostmanCountryFromCodeAndUrl(feature?.code, feature?.url) ||
            DEFAULT_POSTMAN_COUNTRY
        );
    }

    private _createEndpointFromFeature(feature: any, apiUrl: string): ApiEndpoint {
        feature = enrichAppFeatureRecord(feature);
        const method = resolvePostmanHttpMethod(feature);
        const rawCatalogDeps = feature.dependencies ?? feature.input?.dependencies ?? [];
        const normalizedDeps = Array.isArray(rawCatalogDeps)
            ? rawCatalogDeps
            : typeof rawCatalogDeps === 'object' && rawCatalogDeps !== null
                ? Object.entries(rawCatalogDeps).map(([field, meta]: [string, any]) => ({
                      field,
                      type: meta?.type || 'String',
                      required: meta?.required ?? false,
                      description: meta?.description || '',
                      enum: meta?.enum,
                      default: meta?.default,
                      dependencyGroup: meta?.dependencyGroup,
                      requiredWhen: meta?.requiredWhen,
                      dateFormat: meta?.dateFormat,
                      allowFutureDate: meta?.allowFutureDate,
                      maxDate: meta?.maxDate,
                  }))
                : [];
        const staticEntry = this._findStaticCatalogEntry(feature?.code);
        const rawDeps = mergeStaticDateMetadata(
            resolveHumanAuthnDependencies(feature.code, normalizedDeps),
            staticEntry
        );
        const dependencies = this._toPostmanDependencyMeta(rawDeps);
        const xorMeta = dependencies.length ? getPostmanXorGroupMetadata(dependencies) : null;
        const listParams = method === 'GET' || shouldListHumanAuthnParams(feature.code);

        let resolvedCountry =
            resolvePostmanFeatureCountry(feature.country) || feature.country;
        if (!resolvedCountry || resolvedCountry.trim().toLowerCase() === 'undefined') {
            resolvedCountry = this._inferCountryFromFeature(feature);
        }
        resolvedCountry = resolvePostmanFeatureCountry(resolvedCountry) || resolvedCountry;

        const created: ApiEndpoint = {
            id: feature._id || feature.code,
            label: feature.name,
            ...(typeof feature.nameES === 'string' && feature.nameES.trim()
                ? { nameES: feature.nameES.trim() }
                : {}),
            code: feature.code,
            category: resolvePostmanFeatureCategory({
                ...feature,
                baseCategory: feature.baseCategory || inferRegistryBaseCategory(feature),
            }),
            country: resolvedCountry,
            ...(Array.isArray(feature.checkListDomains) && feature.checkListDomains.length
                ? { checkListDomains: feature.checkListDomains }
                : {}),
            method,
            url: joinPostmanFeatureUrl(apiUrl, feature.url),
            description: feature.description,
            estimatedCost: feature.price ?? 0,
            ...(typeof feature.requiresClientFeature === 'boolean'
                ? { requiresClientFeature: feature.requiresClientFeature }
                : {}),
            ...(typeof feature.clientHasAccess === 'boolean'
                ? { clientHasAccess: feature.clientHasAccess }
                : {}),
            headers: [
                { key: 'Content-Type', value: 'application/json' },
                {
                    key: 'Authorization',
                    value: 'Bearer <token>',
                },
            ],
            ...(dependencies.length ? { dependencies } : {}),
            params: listParams ? this._paramsFromDependencies(rawDeps, xorMeta) : [],
            body: method !== 'GET' && rawDeps.length ? this._bodyFromDependencies(rawDeps) : null,
            ...(feature.docs && typeof feature.docs === 'object' ? { docs: feature.docs } : {}),
        };
        if (!created.docs && created.code) {
            const cached = postmanEndpointDetailCache.get(created.code);
            const cachedDocs =
                cached && typeof cached === 'object'
                    ? (cached as { docs?: ApiEndpoint['docs'] }).docs
                    : undefined;
            if (cachedDocs && typeof cachedDocs === 'object') {
                created.docs = cachedDocs;
            } else if (staticEntry?.docs && typeof staticEntry.docs === 'object') {
                created.docs = staticEntry.docs;
            }
        }
        const bodyIsEmpty =
            created.body == null ||
            (typeof created.body === 'object' && !Object.keys(created.body as object).length);
        const needsBody = method !== 'GET' && method !== 'DELETE' && bodyIsEmpty;
        if (
            created.code &&
            (!created.dependencies?.length || (listParams && !created.params?.length) || needsBody)
        ) {
            const staticRawDeps = staticEntry?.input?.dependencies?.length
                ? staticEntry.input.dependencies
                : staticEntry?.dependencies;
            if (Array.isArray(staticRawDeps) && staticRawDeps.length) {
                const visibleDeps = mergeStaticDateMetadata(
                    staticRawDeps.filter((dep: { field?: string }) =>
                        isClientVisibleBatchDependencyField(String(dep?.field || ''))
                    ),
                    staticEntry
                );
                const staticDeps = this._toPostmanDependencyMeta(visibleDeps);
                const staticXor = getPostmanXorGroupMetadata(staticDeps);
                if (!created.dependencies?.length) {
                    created.dependencies = staticDeps;
                }
                if (listParams && !created.params?.length) {
                    created.params = this._paramsFromDependencies(visibleDeps, staticXor);
                }
                if (needsBody) {
                    created.body = this._bodyFromDependencies(visibleDeps);
                }
            }
        }
        const withDocsParams = listParams ? mergeParamsFromDocs(created) : created;
        if (withDocsParams.params?.length) {
            withDocsParams.params = mergeStaticDateMetadata(withDocsParams.params, staticEntry);
        }
        if (!withDocsParams.dependencies?.length && withDocsParams.params?.length) {
            withDocsParams.dependencies = withDocsParams.params.map((p) => ({
                field: p.key,
                type: p.type,
                required: p.required,
                enum: p.enum,
                description: p.description,
                dependencyGroup: p.dependencyGroup,
                requiredWhen: p.requiredWhen,
                dateFormat: p.dateFormat,
                allowFutureDate: p.allowFutureDate,
                maxDate: p.maxDate,
            }));
        } else if (withDocsParams.dependencies?.length) {
            withDocsParams.dependencies = mergeStaticDateMetadata(
                withDocsParams.dependencies,
                staticEntry
            );
        }
        return applyMexicoLicenseTripleInputToEndpoint(withDocsParams);
    }

    private _findStaticCatalogEntry(code: unknown): any | undefined {
        if (typeof code !== 'string' || !code.trim()) return undefined;
        return postmanEndpointsIo().endpoints.find((entry: any) => entry?.code === code.trim());
    }

    private _toPostmanDependencyMeta(rawDeps: any[]): PostmanDependencyMeta[] {
        return rawDeps.map((dependency) => ({
            field: dependency.field,
            type: dependency.type,
            required: dependency.required,
            enum: dependency.enum ?? undefined,
            description: dependency.description,
            dependencyGroup: dependency.dependencyGroup,
            requiredWhen: dependency.requiredWhen,
            dateFormat: dependency.dateFormat,
            allowFutureDate: dependency.allowFutureDate,
            maxDate: dependency.maxDate,
        }));
    }

    private _paramsFromDependencies(
        rawDeps: any[],
        xorMeta: ReturnType<typeof getPostmanXorGroupMetadata>
    ) {
        return rawDeps
            .filter((dependency) => isClientVisibleBatchDependencyField(dependency.field))
            .map((dependency) => {
            const groupId =
                dependency.dependencyGroup != null ? String(dependency.dependencyGroup).trim() : '';
            const isXorSelectableWithPlaceholder =
                !!xorMeta &&
                ((dependency.field === 'documentType' &&
                    groupId.length > 0 &&
                    xorMeta.docGroupIds.has(groupId)) ||
                    dependency.field === 'sexo');
            const defaultVal = isXorSelectableWithPlaceholder
                ? (dependency.default ?? '')
                : paramValueForDependency(dependency);
            let desc = dependency.description;
            if (!desc && dependency.enum && dependency.enum.length) {
                desc = this._transloco.translate('postman.requestEditor.params.pickValue', {
                    values: dependency.enum.join(', '),
                });
            }
            const enumList =
                Array.isArray(dependency.enum) && dependency.enum.length
                    ? [...dependency.enum]
                    : undefined;

            return {
                key: dependency.field,
                value: typeof defaultVal === 'string' ? defaultVal : String(defaultVal ?? ''),
                type: dependency.type,
                required: dependency.required,
                description: desc,
                ...(enumList ? { enum: enumList } : {}),
                ...(groupId ? { dependencyGroup: groupId } : {}),
                ...(dependency.requiredWhen ? { requiredWhen: dependency.requiredWhen } : {}),
                ...(dependency.dateFormat ? { dateFormat: dependency.dateFormat } : {}),
                ...(dependency.allowFutureDate !== undefined
                    ? { allowFutureDate: dependency.allowFutureDate }
                    : {}),
                ...(dependency.maxDate ? { maxDate: dependency.maxDate } : {}),
            };
        });
    }

    private _bodyFromDependencies(rawDeps: any[]): Record<string, unknown> {
        return rawDeps.reduce((acc: Record<string, unknown>, dep) => {
            acc[dep.field] = defaultValueForDependency(dep);
            return acc;
        }, {});
    }

    /**
     * Merges static catalog params with API-derived params by `key` so metadata such as `enum`
     * from the feature list is preserved while keeping user-facing `value` from the catalog.
     */
    private _mergeEndpointParams(
        existing: ApiEndpoint['params'],
        match: ApiEndpoint['params']
    ): ApiEndpoint['params'] {
        if (!match?.length) {
            return existing?.length ? existing : match;
        }
        if (!existing?.length) {
            return match;
        }

        type ParamRow = NonNullable<ApiEndpoint['params']>[number];
        const matchByKey = new Map<string, ParamRow>(match.map((p) => [p.key, p]));
        const merged: ParamRow[] = [];
        const consumedKeys = new Set<string>();

        for (const ex of existing) {
            const m = matchByKey.get(ex.key);
            if (m) {
                consumedKeys.add(ex.key);
                merged.push(this._mergeParamRow(ex, m));
            } else {
                merged.push({ ...ex });
            }
        }

        for (const m of match) {
            if (!consumedKeys.has(m.key)) {
                merged.push({ ...m });
            }
        }

        return merged;
    }

    private _mergeParamRow(
        existing: NonNullable<ApiEndpoint['params']>[number],
        match: NonNullable<ApiEndpoint['params']>[number]
    ): NonNullable<ApiEndpoint['params']>[number] {
        const enumMerged = existing.enum && existing.enum.length ? existing.enum : match.enum;
        const description = existing.description?.trim() ? existing.description : match.description;

        return {
            ...match,
            ...existing,
            enum: enumMerged,
            description,
            dependencyGroup: existing.dependencyGroup ?? match.dependencyGroup,
            requiredWhen: existing.requiredWhen ?? match.requiredWhen,
            dateFormat: existing.dateFormat ?? match.dateFormat,
            allowFutureDate: existing.allowFutureDate ?? match.allowFutureDate,
            maxDate: existing.maxDate ?? match.maxDate,
        };
    }

    private _mergeEndpoints(
        current: ApiEndpoint[],
        dynamicEndpoints: ApiEndpoint[]
    ): ApiEndpoint[] {
        const matchedDynamicIds = new Set<string>();

        const mergedCurrent = current.map((existing) => {
            const match = dynamicEndpoints.find((dynamic) =>
                this._isSameEndpoint(existing, dynamic)
            );
            if (!match) {
                return existing;
            }

            matchedDynamicIds.add(match.id);

            return {
                ...match,
                id: existing.id,
                label: existing.label || match.label,
                method: existing.method || match.method,
                url: existing.url || match.url,
                headers: existing.headers?.length ? existing.headers : match.headers,
                params: this._mergeEndpointParams(existing.params, match.params),
                body: existing.body ?? match.body,
                documentationUrl: existing.documentationUrl || match.documentationUrl,
                dependencies: match.dependencies?.length
                    ? match.dependencies
                    : existing.dependencies,
            };
        });

        const newEndpoints = dynamicEndpoints.filter(
            (endpoint) => !matchedDynamicIds.has(endpoint.id)
        );

        return [...mergedCurrent, ...newEndpoints];
    }

    private _isSameEndpoint(left: ApiEndpoint, right: ApiEndpoint): boolean {
        if (left.code && right.code && left.code === right.code) {
            return true;
        }

        return this._normalizeUrl(left.url) === this._normalizeUrl(right.url);
    }

    private _normalizeUrl(url: string): string {
        return url.replace(environment.apiUrl, '').replace(/^\/+/, '');
    }

    /** Flatten folders depth-first for “Move to” menus (label with indent). */
    flattenFoldersForMenu(): { id: string; label: string }[] {
        const folders = this.layoutFolders().filter((folder) => !folder.isSystem);
        const roots = folders
            .filter((f) => f.parentFolder == null || f.parentFolder === '')
            .sort(
                (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0) || a.name.localeCompare(b.name)
            );

        const result: { id: string; label: string }[] = [];

        const walk = (list: PostmanFolderDto[], depth: number) => {
            for (const f of list) {
                const pad = depth > 0 ? `${'— '.repeat(depth)}` : '';
                result.push({ id: f._id, label: `${pad}${f.name}` });
                const kids = folders
                    .filter((x) => x.parentFolder === f._id)
                    .sort(
                        (a, b) =>
                            (a.sortOrder ?? 0) - (b.sortOrder ?? 0) || a.name.localeCompare(b.name)
                    );
                walk(kids, depth + 1);
            }
        };

        walk(roots, 0);
        return result;
    }

    createFolder(
        name: string,
        parentFolder?: string | null,
        options?: { isSystem?: boolean }
    ): Observable<{ data: PostmanFolderDto }> {
        const body: Record<string, unknown> = { name: name.trim() };
        if (parentFolder) {
            body['parentFolder'] = parentFolder;
        }
        if (options?.isSystem) {
            body['isSystem'] = true;
        }
        return this._httpClient.post<{ data: PostmanFolderDto }>(`${this._apiUrl()}/v2/postman/folders`, body, {
            headers: this._authHeaders(),
        });
    }

    /**
     * Finds the hidden pin folder, or creates it and reloads the layout.
     */
    ensurePinnedFolder(): Observable<PostmanFolderDto> {
        const existing = this._pinnedFolder();
        if (existing) {
            return of(existing);
        }
        return this.createFolder(PINNED_FOLDER_NAME, null, { isSystem: true }).pipe(
            switchMap((response) => {
                const created = this._normalizeFolderDto(response.data);
                this.layoutFolders.set([...this.layoutFolders(), created]);
                return this._fetchLayout().pipe(
                    tap((layout) => {
                        if (layout) {
                            this._applyLayoutPayload(layout);
                        }
                    }),
                    map(() => this._pinnedFolder() ?? created)
                );
            })
        );
    }

    /**
     * Moves an endpoint into the hidden pin folder, or back to the Library.
     * @param {ApiEndpoint} endpoint
     */
    toggleEndpointPin(endpoint: ApiEndpoint): Observable<unknown> {
        const folder = this._pinnedFolder();
        if (folder && endpoint.postmanFolderId === folder._id) {
            return this.upsertEndpointLayout(endpoint, { folder: null });
        }
        return this.ensurePinnedFolder().pipe(
            switchMap((pinned) =>
                this.upsertEndpointLayout(endpoint, {
                    folder: pinned._id,
                    sortOrder: this._nextPinnedSortOrder(pinned._id),
                })
            )
        );
    }

    /**
     * @param {ApiEndpoint} endpoint
     */
    isEndpointPinned(endpoint: ApiEndpoint): boolean {
        const folderId = this.pinnedFolderId();
        return Boolean(folderId && endpoint.postmanFolderId === folderId);
    }

    updateFolder(
        folderId: string,
        patch: {
            name?: string;
            description?: string;
            sortOrder?: number;
            parentFolder?: string | null;
        }
    ): Observable<unknown> {
        return this._httpClient.put(`${this._apiUrl()}/v2/postman/folders/${folderId}`, patch, {
            headers: this._authHeaders(),
        });
    }

    deleteFolder(
        folderId: string,
        options?: { deleteEndpointLayouts?: boolean }
    ): Observable<unknown> {
        let params = new HttpParams();
        if (options?.deleteEndpointLayouts) {
            params = params.set('deleteEndpointLayouts', 'true');
        }
        return this._httpClient.delete(`${this._apiUrl()}/v2/postman/folders/${folderId}`, {
            headers: this._authHeaders(),
            params,
        });
    }

    /**
     * Creates or updates a PostmanEndpoint row to assign folder / metadata.
     */
    upsertEndpointLayout(
        endpoint: ApiEndpoint,
        patch: {
            folder?: string | null;
            displayName?: string;
            sortOrder?: number;
            isFavorite?: boolean;
        }
    ): Observable<unknown> {
        if (!endpoint.code) {
            return throwError(() => new Error('Endpoint has no app feature code'));
        }
        const headers = this._authHeaders();
        const base = `${this._apiUrl()}/v2/postman/endpoints`;

        if (endpoint.postmanEndpointId) {
            return this._httpClient.put(`${base}/${endpoint.postmanEndpointId}`, patch, {
                headers,
            });
        }

        return this._httpClient.post(
            base,
            {
                appFeatureCode: endpoint.code,
                folder: patch.folder ?? null,
                displayName: patch.displayName ?? endpoint.layoutDisplayName ?? '',
                sortOrder: patch.sortOrder ?? endpoint.layoutSortOrder ?? 0,
                isFavorite: patch.isFavorite ?? endpoint.isFavorite ?? false,
            },
            { headers }
        );
    }

    selectEndpoint(endpoint: ApiEndpoint) {
        const endpointCopy = JSON.parse(JSON.stringify(endpoint));

        if (endpointCopy.headers && isTrustedApiUrl(endpointCopy.url)) {
            endpointCopy.headers.forEach((h: any) => {
                if (h.key === 'Authorization' && h.value.includes('<token>')) {
                    const token = localStorage.getItem('accessToken');
                    if (token) {
                        h.value = h.value.replace('<token>', token);
                    }
                }
            });
        }

        if (this._accountEnv.showSandboxStrip()) {
            applyPostmanSandboxParamDefaults(endpointCopy);
        }

        const withCost = applyMexicoLicenseTripleInputToEndpoint(
            this.paymentMethod() === 'credits'
                ? ensurePostmanIncludeCostParam(endpointCopy)
                : removePostmanIncludeCostParam(endpointCopy)
        );

        this.selectedEndpoint.set(withCost);
        this.response.set(null);
        this.error.set(null);
        this.hydrateEndpointDetails(withCost).subscribe((hydrated) => {
            this.selectedEndpoint.update((current) => {
                if (!current || !this._isSameEndpoint(current, hydrated)) return current;
                return applyMexicoLicenseTripleInputToEndpoint({
                    ...current,
                    ...hydrated,
                    headers: current.headers?.length ? current.headers : hydrated.headers,
                    params: this._mergeEndpointParams(current.params, hydrated.params),
                    body: current.body ?? hydrated.body,
                    ...this._subscriptionAccessFields(hydrated, current),
                });
            });
            if (!hydrated.docs) return;
            this.endpoints.update((list) =>
                list.map((endpoint) =>
                    this._isSameEndpoint(endpoint, hydrated)
                        ? { ...endpoint, docs: hydrated.docs }
                        : endpoint
                )
            );
        });
    }

    sendRequest(endpoint: ApiEndpoint) {
        const prepared = prepareMexicoLicenseEndpoint(
            applyMexicoLicenseTripleInputToEndpoint(endpoint)
        );
        const postDraft =
            prepared.method === 'GET' || prepared.method === 'DELETE'
                ? undefined
                : JSON.stringify(
                      prepared.body && typeof prepared.body === 'object' ? prepared.body : {},
                      null,
                      2
                  );
        if (endpointNeedsSubscriptionUpgrade(prepared)) {
            return;
        }
        if (getPostmanRequestValidationIssues(prepared, postDraft).length > 0) {
            return;
        }

        const isX402 = this.paymentMethod() === 'x402';
        if (!isX402 && !this._sessionService.isTokenValid()) {
            this._sessionService.openSignIn();
            return;
        }

        this.isLoading.set(true);
        this.response.set(null);
        this.error.set(null);

        const effectiveUrl = buildPostmanEffectiveUrl(prepared);
        const pathParamKeys = getPostmanPathParamKeysForEndpoint(prepared);

        let url = effectiveUrl;
        const options: any = {
            headers: {},
            params: {},
        };

        if (isX402) {
            url = `${environment.smartAgentUrl}/api/proxy`;

            const paymentTxHeader = prepared.headers?.find((h) => h.key === 'x-payment-tx');
            const walletAddressHeader = prepared.headers?.find((h) => h.key === 'x-wallet-address');

            options.headers['x-payment-tx'] = paymentTxHeader?.value || '';
            options.headers['x-wallet-address'] = walletAddressHeader?.value || '';
            options.headers['x-target-url'] = effectiveUrl;
            options.headers['Content-Type'] = 'application/json';
        } else {
            const trustedDestination = isTrustedApiUrl(effectiveUrl);
            const sessionToken = localStorage.getItem('accessToken') || '';
            if (prepared.headers) {
                prepared.headers.forEach((h) => {
                    let value = h.value;
                    if (value && value.includes('<token>')) {
                        if (trustedDestination) {
                            value = value.replace('<token>', sessionToken);
                        }
                    }
                    if (
                        !trustedDestination &&
                        h.key.toLowerCase() === 'authorization' &&
                        sessionToken &&
                        typeof value === 'string' &&
                        value.includes(sessionToken)
                    ) {
                        return;
                    }
                    options.headers[h.key] = value;
                });
            }
        }

        if (prepared.params) {
            prepared.params.forEach((p) => {
                if (!p.value) {
                    return;
                }
                if (pathParamKeys?.includes(p.key)) {
                    return;
                }
                // The includeCost row is handled separately by resolvePostmanIncludeCostForSend.
                // A blank key is an unfinished row. A key the user typed, including force, is sent.
                if (!p.key || p.key === POSTMAN_INCLUDE_COST_KEY) {
                    return;
                }
                options.params[p.key] =
                    p.key === 'sexo' ? normalizePostmanSexoValue(p.value) : p.value;
            });
        }

        let body = null;
        if (prepared.method !== 'GET' && prepared.method !== 'DELETE') {
            body = prepared.body && typeof prepared.body === 'object' ? { ...prepared.body } : {};
            if (body && typeof body.sexo === 'string') {
                body.sexo = normalizePostmanSexoValue(body.sexo);
            }
        }

        if (!isX402) {
            const costSend = resolvePostmanIncludeCostForSend(prepared, prepared.method);
            if (costSend.query) {
                options.params.includeCost = costSend.query;
            }
            if (costSend.body && body !== null) {
                body = { ...body, includeCost: true };
            }
        }

        const startTime = Date.now();
        const req$ = this._httpClient.request(prepared.method, url, {
            ...options,
            body: body,
            observe: 'response',
        });

        req$.pipe(
            tap((res) => {
                const anyRes = res as any;
                const proof = anyRes.headers ? anyRes.headers.get('x-validation-proof') : null;

                if (anyRes.body && typeof anyRes.body === 'object') {
                    anyRes.body._proof = proof || anyRes.body._proof;
                }

                this.isLoading.set(false);
                this.response.set(res);
                this.responseTime.set(Date.now() - startTime);

                this._refreshCredits(anyRes?.status);
            }),
            catchError((err) => {
                this.isLoading.set(false);
                if (!isX402 && err?.status === 401) {
                    this._sessionService.openSignIn();
                    return of(null);
                }
                this.error.set(err);
                this._refreshCredits(err?.status);
                return of(null);
            }),
            finalize(() => {
                this._refreshWalletForX402();
            })
        ).subscribe();
    }

    /**
     * Refreshes session credits after a Postman call in `credits` mode whenever the
     * backend produced a real HTTP response (any status > 0, including 4xx like 404 and
     * 5xx). Network errors (status === 0) are skipped because no credit was consumed.
     */
    private _refreshCredits(status: number | undefined): void {
        if (this.paymentMethod() !== 'credits') return;
        if (!status || status <= 0) return;
        if (!this._sessionService.isTokenValid()) return;

        this._authService.refreshSession().subscribe({
            error: () => {
                /* swallow: keep current cached user if refresh fails */
            },
        });
    }

    /**
     * Refreshes wallet balances after every Postman call in `x402` mode (success, error,
     * or 402 retry) so AVAX/VKA in the header stay aligned with the on-chain state.
     */
    private _refreshWalletForX402(): void {
        if (this.paymentMethod() !== 'x402') return;

        void this._agentWalletService.refreshBalance();
    }
}
