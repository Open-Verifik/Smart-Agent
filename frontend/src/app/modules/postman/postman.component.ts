import { CommonModule } from '@angular/common';
import {
    Component,
    computed,
    DestroyRef,
    effect,
    HostListener,
    inject,
    input,
    NgZone,
    signal,
    untracked,
    viewChild,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { FuseMediaWatcherService } from '@fuse/services/media-watcher';
import { TranslocoPipe } from '@jsverse/transloco';
import { AccountEnvironmentService } from 'app/core/account/account-environment.service';
import {
    CountryAtlasPopoverComponent,
    PostmanCountryEntry,
} from './country-atlas/country-atlas-popover.component';
import {
    catalogCountryScope,
    DEFAULT_POSTMAN_COUNTRY,
    endpointMatchesCountryFilter,
    mergeCatalogCountryRows,
} from './postman-catalog.util';
import {
    areSamePostmanCountry,
    canonicalPostmanCountryName,
    countryNameToIso,
    resolveCountryNameFromIso,
} from './postman-country.util';
import {
    POSTMAN_HISTORY_PREFILL_STORAGE_KEY,
    PostmanHistoryPrefillPayload,
} from './postman-history-prefill';
import { PostmanService } from './postman.service';
import { PostmanExplorerMode } from './postman-explorer-scope.util';
import { ApiEndpoint } from './postman.types';
import { RequestEditorComponent } from './request-editor/request-editor.component';
import { ResponseViewerComponent } from './response-viewer/response-viewer.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { PostmanTourComponent, PostmanTourStep } from './postman-tour/postman-tour.component';
import { PostmanWorkbenchBarComponent } from './workbench-bar/postman-workbench-bar.component';
import {
    matchOnboardingEndpointToPostman,
    readCachedOnboardingProfile,
    readPinnedOnboardingEndpoints,
} from 'app/modules/onboarding-wizard/onboarding-wizard.logic';
import { OnboardingProfileRecord } from 'app/modules/onboarding-wizard/onboarding-wizard.types';

const PINNED_COUNTRIES_KEY = 'postman.pinnedCountries';
const MAX_OPEN_TABS = 6;

const _readPinnedCountries = (): string[] => {
    try {
        const parsed = JSON.parse(localStorage.getItem(PINNED_COUNTRIES_KEY) || '[]');
        if (!Array.isArray(parsed)) return [];
        const normalized = parsed
            .filter((name): name is string => typeof name === 'string' && Boolean(name.trim()))
            .map((name) => canonicalPostmanCountryName(name) || name.trim());
        return [...new Set(normalized)];
    } catch {
        return [];
    }
};

@Component({
    selector: 'app-postman',
    standalone: true,
    imports: [
        CommonModule,
        SidebarComponent,
        RequestEditorComponent,
        ResponseViewerComponent,
        CountryAtlasPopoverComponent,
        PostmanTourComponent,
        PostmanWorkbenchBarComponent,
        TranslocoPipe,
    ],
    template: `
        <div
            data-postman-root
            class="relative flex h-full min-h-0 flex-1 w-full min-w-0 overflow-hidden bg-white font-sans text-slate-900 dark:bg-slate-900 dark:text-slate-100"
            [class.select-none]="isDragging"
        >
            @if (isDragging) {
                <div
                    class="fixed inset-0 z-[9999] select-none"
                    [class.cursor-col-resize]="
                        dragMode === 'sidebar' ||
                        (dragMode === 'horizontal' && layout === 'horizontal')
                    "
                    [class.cursor-row-resize]="
                        dragMode === 'vertical' ||
                        (dragMode === 'horizontal' && layout === 'vertical')
                    "
                ></div>
            }

            <!-- Regional Country Atlas (Native Top-Layer Popover shared by desktop & mobile triggers) -->
            <postman-country-atlas-popover
                #countryAtlas
                [countries]="countries()"
                [selectedCountry]="selectedCountry()"
                [pinnedNames]="pinnedNames()"
                [popoverId]="countryPickerPopoverId"
                [searchInputId]="countrySearchInputId"
                (selectCountry)="toggleCountry($event)"
                (togglePin)="togglePinByName($event)"
                (openStateChange)="countryPickerOpen.set($event)"
            />

            <!-- Non-blocking 5-Step Interactive Guided Tour -->
            <postman-tour
                #postmanTour
                (ensureEndpoint)="ensureEndpointForTour()"
                (stepPrepare)="onTourStepPrepare($event)"
                (tourSeenChange)="tourSeen.set($event)"
            />

            <!-- Sidebar (desktop column; main area flex-shrinks as this grows) -->
            @if (!isMobile()) {
                <div
                    class="z-20 flex h-full max-h-full min-h-0 flex-col self-stretch overflow-hidden bg-slate-50/70 dark:bg-slate-950/60"
                    [class.transition-[flex-basis,width]]="dragMode !== 'sidebar'"
                    [class.duration-200]="dragMode !== 'sidebar'"
                    [class.ease-out]="dragMode !== 'sidebar'"
                    [style.flex]="'0 0 ' + sidebarWidth + 'px'"
                    [style.width.px]="sidebarWidth"
                    [style.max-width.px]="sidebarWidth"
                >
                    <postman-sidebar
                        class="min-h-0 flex-1"
                        [collapsed]="sidebarCollapsed"
                        [countries]="countries()"
                        [pinnedCountries]="pinnedNames()"
                        [countryAtlasPopoverId]="countryPickerPopoverId"
                        [countryAtlasOpen]="countryPickerOpen()"
                        [hideCountryPicker]="explorerMode() !== 'smartcheck'"
                        (toggleCollapsed)="toggleSidebar()"
                        (selectCountry)="toggleCountry($event)"
                        (countryAtlasTriggerClick)="onAtlasTriggerClick($event)"
                    />
                </div>

                @if (!sidebarCollapsed) {
                    <div
                        role="separator"
                        aria-orientation="vertical"
                        aria-label="Resize sidebar"
                        tabindex="0"
                        class="postman-sash postman-sash--vertical"
                        (mousedown)="startSidebarDrag($event)"
                        (keydown)="onSidebarResizerKeydown($event)"
                    ></div>
                } @else {
                    <div
                        class="w-px shrink-0 bg-slate-200 dark:bg-slate-800"
                        aria-hidden="true"
                    ></div>
                }
            }

            <!-- Sidebar (slide-in drawer on mobile) -->
            @if (isMobile()) {
                <div
                    class="fixed inset-0 z-[55] bg-slate-950/45 backdrop-blur-[1px] transition-opacity duration-200"
                    [class.opacity-0]="!mobileSidebarOpen()"
                    [class.pointer-events-none]="!mobileSidebarOpen()"
                    [class.opacity-100]="mobileSidebarOpen()"
                    (click)="mobileSidebarOpen.set(false)"
                    aria-hidden="true"
                ></div>
                <div
                    role="dialog"
                    aria-modal="true"
                    [attr.aria-label]="'postman.sidebar.title' | transloco"
                    [attr.inert]="!mobileSidebarOpen() ? '' : null"
                    class="fixed inset-y-0 left-0 z-[60] flex h-dvh w-[86%] max-w-[330px] min-h-0 flex-col overflow-hidden border-r border-slate-200 bg-white shadow-2xl transition-transform duration-200 ease-out dark:border-slate-800 dark:bg-slate-900"
                    [class.-translate-x-full]="!mobileSidebarOpen()"
                    [class.translate-x-0]="mobileSidebarOpen()"
                >
                    <postman-sidebar
                        class="min-h-0 flex-1"
                        [collapsed]="false"
                        [countries]="countries()"
                        [pinnedCountries]="pinnedNames()"
                        [countryAtlasPopoverId]="countryPickerPopoverId"
                        [countryAtlasOpen]="countryPickerOpen()"
                        (toggleCollapsed)="mobileSidebarOpen.set(false)"
                        (selectCountry)="toggleCountry($event)"
                        (countryAtlasTriggerClick)="onAtlasTriggerClick($event)"
                    />
                </div>
            }

            <!-- Main IDE Workbench Column -->
            <div
                class="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-white dark:bg-slate-900"
            >
                <!-- Compact 44px Workbench Bar (Tabs + Guide + Env + CREDITS|x402 + Split Toggle) -->
                <postman-workbench-bar
                    [isMobile]="isMobile()"
                    [mobileSidebarOpen]="mobileSidebarOpen()"
                    [openTabs]="openTabs()"
                    [activeEndpoint]="selectedEndpoint()"
                    [paymentMethod]="paymentMethod()"
                    [layout]="layout"
                    [isSandbox]="isSandboxModeActive()"
                    [isAuthenticated]="isAuthenticated()"
                    [selectedCountry]="selectedCountry()"
                    [explorerMode]="explorerMode()"
                    [tourSeen]="tourSeen()"
                    (openMobileSidebar)="mobileSidebarOpen.set(true)"
                    (selectTab)="activateTab($event)"
                    (closeTab)="closeTab($event)"
                    (paymentMethodChange)="setPaymentMethod($event)"
                    (layoutChange)="setLayout($event)"
                    (startTour)="startGuidedTour()"
                />

                <!-- Desktop Flush Split Content Area -->
                @if (!isMobile()) {
                    <div
                        class="flex min-h-0 min-w-0 flex-1 overflow-hidden"
                        [class.flex-row]="layout === 'horizontal'"
                        [class.flex-col]="layout === 'vertical'"
                    >
                        <!-- Request Editor Pane -->
                        <div
                            [class.h-full]="layout === 'horizontal'"
                            [class.w-full]="layout === 'vertical'"
                            [style.flex]="'1 1 ' + requestPanelSize + '%'"
                            class="relative flex min-h-0 min-w-0 flex-col overflow-hidden bg-white dark:bg-slate-900"
                        >
                            <postman-request-editor (startTour)="startGuidedTour()" />
                        </div>

                        <!-- Flush Hairline Resizer Sash -->
                        <div
                            role="separator"
                            [attr.aria-orientation]="
                                layout === 'horizontal' ? 'vertical' : 'horizontal'
                            "
                            aria-label="Resize request and response panels"
                            tabindex="0"
                            class="postman-sash"
                            [class.postman-sash--vertical]="layout === 'horizontal'"
                            [class.postman-sash--horizontal]="layout === 'vertical'"
                            (mousedown)="
                                startDrag(
                                    $event,
                                    layout === 'horizontal' ? 'horizontal' : 'vertical'
                                )
                            "
                            (keydown)="onSplitResizerKeydown($event)"
                        ></div>

                        <!-- Response Viewer Pane -->
                        <div
                            [style.flex]="'1 1 ' + (100 - requestPanelSize) + '%'"
                            class="relative flex min-h-0 min-w-0 flex-col overflow-hidden bg-white dark:bg-slate-900"
                        >
                            <postman-response-viewer />
                        </div>
                    </div>
                }

                <!-- Mobile Content Area (segmented Request | Response switch) -->
                @if (isMobile()) {
                    <div class="flex min-h-0 min-w-0 flex-1 flex-col">
                        <div
                            class="flex shrink-0 items-center border-b border-slate-200 bg-slate-50/80 p-1.5 dark:border-slate-800 dark:bg-slate-950/60"
                        >
                            <div
                                class="grid w-full grid-cols-2 rounded-md border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-900"
                            >
                                <button
                                    type="button"
                                    class="rounded py-1.5 text-xs font-semibold transition-all"
                                    [class.bg-slate-900]="mobilePanel() === 'request'"
                                    [class.text-white]="mobilePanel() === 'request'"
                                    [class.dark:bg-slate-100]="mobilePanel() === 'request'"
                                    [class.dark:text-slate-900]="mobilePanel() === 'request'"
                                    [class.text-slate-500]="mobilePanel() !== 'request'"
                                    (click)="mobilePanel.set('request')"
                                >
                                    {{ 'postman.requestEditor.title' | transloco }}
                                </button>
                                <button
                                    type="button"
                                    class="rounded py-1.5 text-xs font-semibold transition-all"
                                    [class.bg-slate-900]="mobilePanel() === 'response'"
                                    [class.text-white]="mobilePanel() === 'response'"
                                    [class.dark:bg-slate-100]="mobilePanel() === 'response'"
                                    [class.dark:text-slate-900]="mobilePanel() === 'response'"
                                    [class.text-slate-500]="mobilePanel() !== 'response'"
                                    (click)="mobilePanel.set('response')"
                                >
                                    {{ 'postman.responseViewer.title' | transloco }}
                                </button>
                            </div>
                        </div>

                        <div class="relative min-h-0 min-w-0 flex-1">
                            <div
                                class="absolute inset-0 flex flex-col overflow-hidden bg-white dark:bg-slate-900"
                                [class.hidden]="mobilePanel() !== 'request'"
                            >
                                <postman-request-editor (startTour)="startGuidedTour()" />
                            </div>
                            <div
                                class="absolute inset-0 flex flex-col overflow-hidden bg-white dark:bg-slate-900"
                                [class.hidden]="mobilePanel() !== 'response'"
                            >
                                <postman-response-viewer />
                            </div>
                        </div>
                    </div>
                }
            </div>
        </div>
    `,
    styles: [
        `
            :host {
                position: absolute;
                inset: 0;
                display: flex;
                flex-direction: column;
                min-width: 0;
                min-height: 0;
                overflow: hidden;
            }

            /* Crisp 1px hairline IDE sash with expanded 5px hit target */
            .postman-sash {
                position: relative;
                flex-shrink: 0;
                z-index: 25;
                background: rgb(226 232 240);
                transition: background-color 0.14s ease;

                &::after {
                    content: '';
                    position: absolute;
                }

                &:hover,
                &:active,
                &:focus-visible {
                    background: rgb(37 99 235);
                    outline: none;
                }
            }

            :host-context(.dark) .postman-sash {
                background: rgb(30 41 59);

                &:hover,
                &:active,
                &:focus-visible {
                    background: rgb(59 130 246);
                }
            }

            .postman-sash--vertical {
                width: 1px;
                height: 100%;
                cursor: col-resize;

                &::after {
                    inset: 0 -3px;
                }
            }

            .postman-sash--horizontal {
                height: 1px;
                width: 100%;
                cursor: row-resize;

                &::after {
                    inset: -3px 0;
                }
            }
        `,
    ],
})
export class PostmanComponent {
    readonly explorerMode = input<PostmanExplorerMode>('smartcheck');

    private static readonly SIDEBAR_COLLAPSED_WIDTH = 56;
    private static readonly SIDEBAR_MIN_WIDTH = 240;
    private static readonly SIDEBAR_DEFAULT_WIDTH = 310;
    private static readonly MAIN_MIN_WIDTH = 360;
    private static readonly SIDEBAR_RESIZER_WIDTH = 1;

    private _postmanService = inject(PostmanService);
    private _accountEnv = inject(AccountEnvironmentService);
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _fuseMediaWatcherService = inject(FuseMediaWatcherService);
    private _ngZone = inject(NgZone);
    private _destroyRef = inject(DestroyRef);

    readonly countryAtlas = viewChild<CountryAtlasPopoverComponent>('countryAtlas');
    readonly postmanTour = viewChild<PostmanTourComponent>('postmanTour');
    readonly tourSeen = signal(false);

    readonly countryPickerPopoverId = 'postman-country-picker';
    readonly countrySearchInputId = 'postman-country-search-input';
    readonly countryPickerOpen = signal(false);

    sidebarCollapsed = false;
    sidebarExpandedWidth = PostmanComponent.SIDEBAR_DEFAULT_WIDTH;
    sidebarWidth = PostmanComponent.SIDEBAR_DEFAULT_WIDTH;
    private _sidebarDragRootLeft = 0;
    private _sidebarDragRootWidth = 0;

    // Responsive state (below `md` breakpoint)
    isMobile = signal(false);
    mobileSidebarOpen = signal(false);
    mobilePanel = signal<'request' | 'response'>('request');

    // Split layout state
    layout: 'horizontal' | 'vertical' = 'horizontal';
    requestPanelSize = 50;
    isDragging = false;
    dragMode: 'sidebar' | 'horizontal' | 'vertical' | null = null;

    private _openedCodeFromUrl: string | null = null;
    private _onboardingCountryApplied = false;
    private _onboardingEndpointApplied = false;
    private _onboardingPinsSeededKey: string | null = null;
    private _wasLoading = false;
    private _lastSelectedCodeForMobile: string | null = null;
    private _activeDrag: 'sidebar' | 'horizontal' | 'vertical' | null = null;
    private _splitRect: DOMRect | null = null;

    selectedCountry = this._postmanService.selectedCountry;
    selectedEndpoint = this._postmanService.selectedEndpoint;
    paymentMethod = this._postmanService.paymentMethod;
    isSandboxModeActive = this._accountEnv.isSandboxModeActive;
    isAuthenticated = this._accountEnv.isAuthenticated;

    readonly pinnedNames = signal<string[]>(_readPinnedCountries());
    readonly openTabs = signal<ApiEndpoint[]>([]);

    readonly countries = computed<PostmanCountryEntry[]>(() =>
        mergeCatalogCountryRows(
            this._postmanService.catalogCountries(),
            this._postmanService.visibleEndpoints().map((endpoint) => endpoint.country)
        )
            .map(({ country, count }) => ({ name: country, count }))
            .sort((a, b) => {
                const aWorld = countryNameToIso(a.name) === 'world';
                const bWorld = countryNameToIso(b.name) === 'world';
                if (aWorld !== bWorld) {
                    return aWorld ? -1 : 1;
                }
                return a.name.localeCompare(b.name, 'en', { sensitivity: 'base' });
            })
    );

    private _queryParamMap = toSignal(this._route.queryParamMap, {
        initialValue: this._route.snapshot.queryParamMap,
    });

    constructor() {
        this._destroyRef.onDestroy(() => this.stopDrag());
        effect(() => {
            const tour = this.postmanTour();
            if (tour) {
                this.tourSeen.set(tour.tourSeen());
            }
        });

        // Seed initial Postman country, pinned countries, and pinned endpoint from onboardingProfile
        effect(() => {
            if (this.explorerMode() !== 'smartcheck') {
                return;
            }
            const user = this._accountEnv.accountSnapshot() as
                | {
                      settings?: { onboardingProfile?: OnboardingProfileRecord | null };
                      clientSettings?: { onboardingProfile?: OnboardingProfileRecord | null };
                  }
                | null;
            const profile =
                user?.settings?.onboardingProfile ??
                user?.clientSettings?.onboardingProfile ??
                readCachedOnboardingProfile();

            if (!profile) {
                return;
            }

            const targetCountries = (profile.targetCountries ?? [])
                .map((name) => canonicalPostmanCountryName(name) || name.trim())
                .filter(Boolean);

            if (targetCountries.length > 0) {
                const seedKey = targetCountries.join('|');
                if (this._onboardingPinsSeededKey !== seedKey) {
                    this._onboardingPinsSeededKey = seedKey;
                    untracked(() => {
                        const existing = this.pinnedNames();
                        const merged = [...new Set([...targetCountries, ...existing])];
                        if (merged.length !== existing.length || merged.some((v, i) => v !== existing[i])) {
                            this._storePins(merged);
                        }
                    });
                }
            }

            const params = this._queryParamMap();
            const hasUrlCountry = Boolean(params?.get('country')?.trim());
            const hasUrlCode = Boolean(params?.get('code')?.trim());
            const primaryRaw = profile.primaryCountry || targetCountries[0] || null;

            if (!this._onboardingCountryApplied && !hasUrlCountry && !hasUrlCode && primaryRaw) {
                const resolvedPrimary = canonicalPostmanCountryName(primaryRaw) || primaryRaw.trim();
                this._onboardingCountryApplied = true;
                untracked(() => {
                    const current = this._postmanService.selectedCountry();
                    if (resolvedPrimary && !areSamePostmanCountry(current, resolvedPrimary)) {
                        this._postmanService.selectedCountry.set(resolvedPrimary);
                        this._postmanService.loadFeaturesForCountries(
                            catalogCountryScope(resolvedPrimary)
                        );
                    }
                });
            }
        });

        // Pre-select the first matching onboarding target endpoint when catalog loads and no code is set
        effect(() => {
            if (this.explorerMode() !== 'smartcheck' || this._onboardingEndpointApplied) {
                return;
            }
            const params = this._queryParamMap();
            if (params?.get('code')?.trim()) {
                this._onboardingEndpointApplied = true;
                return;
            }
            const user = this._accountEnv.accountSnapshot() as
                | {
                      settings?: { onboardingProfile?: OnboardingProfileRecord | null };
                      clientSettings?: { onboardingProfile?: OnboardingProfileRecord | null };
                  }
                | null;
            const profile =
                user?.settings?.onboardingProfile ??
                user?.clientSettings?.onboardingProfile ??
                readCachedOnboardingProfile();
            const targetEndpoints =
                profile?.targetEndpoints && profile.targetEndpoints.length > 0
                    ? profile.targetEndpoints
                    : readPinnedOnboardingEndpoints();
            if (!targetEndpoints.length) {
                return;
            }

            const endpoints = this._postmanService.visibleEndpoints();
            if (!endpoints.length) {
                return;
            }

            const selectedCountry = this._postmanService.selectedCountry();
            const match = endpoints.find(
                (ep) =>
                    (!selectedCountry || endpointMatchesCountryFilter(ep.country, selectedCountry)) &&
                    matchOnboardingEndpointToPostman(targetEndpoints, ep)
            );
            if (match) {
                this._onboardingEndpointApplied = true;
                untracked(() => {
                    if (!this._postmanService.selectedEndpoint()) {
                        this._postmanService.selectEndpoint(match);
                    }
                });
            }
        });

        // Drop stale pinned names no longer present in catalog
        effect(() => {
            const known = new Set(this.countries().map((c) => c.name));
            if (!known.size) return;
            const next = this.pinnedNames().filter((name) => known.has(name));
            if (next.length === this.pinnedNames().length) return;
            this._storePins(next);
        });

        // Keep open tabs in sync with selectedEndpoint (deduplicated by code/id, capped at MAX_OPEN_TABS)
        effect(() => {
            const ep = this._postmanService.selectedEndpoint();
            if (!ep) return;
            const key = ep.code || ep.id;
            untracked(() => {
                const current = this.openTabs();
                const idx = current.findIndex((t) => (t.code || t.id) === key);
                if (idx >= 0) {
                    const updated = [...current];
                    updated[idx] = ep;
                    this.openTabs.set(updated);
                } else {
                    const next = [...current, ep];
                    this.openTabs.set(
                        next.length > MAX_OPEN_TABS ? next.slice(next.length - MAX_OPEN_TABS) : next
                    );
                }
            });
        });

        // Track viewport breakpoint (`md`)
        this._fuseMediaWatcherService.onMediaChange$
            .pipe(takeUntilDestroyed())
            .subscribe(({ matchingAliases }) => {
                const mobile = !matchingAliases.includes('md');
                this.isMobile.set(mobile);
                if (mobile && this._route.snapshot.queryParamMap.has('list')) {
                    this.mobileSidebarOpen.set(true);
                }
                if (!mobile) {
                    this.mobileSidebarOpen.set(false);
                }
            });

        // Effect: Sync URL `code` param -> Selected Endpoint
        effect(() => {
            const params = this._queryParamMap();
            const codeParam = params?.get('code')?.trim();
            if (!codeParam) {
                this._openedCodeFromUrl = null;
                return;
            }
            const isoParam = params?.get('country')?.trim().toLowerCase() || null;
            const selectedCountry = this._postmanService.selectedCountry();
            const selectedIso = countryNameToIso(selectedCountry)?.toLowerCase() || null;
            if (isoParam && selectedIso && isoParam !== selectedIso) {
                return;
            }
            const endpoints = this._postmanService.visibleEndpoints();
            const found = endpoints.find((ep) => ep.code === codeParam);
            if (found) {
                if (
                    selectedCountry &&
                    !endpointMatchesCountryFilter(found.country, selectedCountry)
                ) {
                    return;
                }
                this._openedCodeFromUrl = codeParam;
                if (this._postmanService.selectedEndpoint()?.code !== found.code) {
                    this._postmanService.selectEndpoint(found);
                }
                return;
            }
            if (this._openedCodeFromUrl !== codeParam) {
                this._openedCodeFromUrl = codeParam;
                this._postmanService.openEndpointByCode(codeParam);
            }
        });

        // Effect: Sync product explorer mode (`smartcheck` | `smartenroll` | `human-id`) -> PostmanService
        effect(() => {
            const mode = this.explorerMode();
            untracked(() => {
                this._postmanService.setExplorerMode(mode);
            });
        });

        this._destroyRef.onDestroy(() => {
            if (this.explorerMode() !== 'smartcheck') {
                this._postmanService.setExplorerMode('smartcheck');
            }
        });

        // Effect: Sync URL `country` param -> selectedCountry + load slim catalog
        effect(() => {
            if (this.explorerMode() !== 'smartcheck') {
                return;
            }
            const params = this._queryParamMap();
            const isoParam = params?.get('country')?.trim().toLowerCase() || null;
            const countryRows = this._postmanService.catalogCountries();
            const catalogEndpoints = countryRows.map(
                (row) => ({ country: row.country }) as ApiEndpoint
            );

            if (!isoParam) {
                if (params?.get('code')) {
                    return;
                }
                const current = untracked(() => this._postmanService.selectedCountry());
                if (!current) {
                    this._postmanService.selectedCountry.set(DEFAULT_POSTMAN_COUNTRY);
                    this._postmanService.loadFeaturesForCountries(
                        catalogCountryScope(DEFAULT_POSTMAN_COUNTRY)
                    );
                }
                return;
            }

            const resolved =
                resolveCountryNameFromIso(isoParam, catalogEndpoints) ||
                resolveCountryNameFromIso(isoParam, this._postmanService.visibleEndpoints()) ||
                canonicalPostmanCountryName(isoParam);
            const currentSelected = untracked(() => this._postmanService.selectedCountry());
            if (resolved && !areSamePostmanCountry(currentSelected, resolved)) {
                this._postmanService.selectedCountry.set(resolved);
                this._postmanService.loadFeaturesForCountries(catalogCountryScope(resolved));
            }
        });

        // Effect: Selected Endpoint -> Sync URL (`code` + `country`)
        effect(() => {
            const selected = this._postmanService.selectedEndpoint();
            if (!selected?.code) return;

            const selectedCountry = this._postmanService.selectedCountry();
            if (
                selectedCountry &&
                !endpointMatchesCountryFilter(selected.country, selectedCountry)
            ) {
                return;
            }

            const currentParams = this._queryParamMap();
            const desiredCountryIso =
                countryNameToIso(selected.country)?.toLowerCase() ||
                selected.country?.trim().toLowerCase() ||
                null;
            const currentCode = currentParams?.get('code')?.trim() ?? null;
            const currentCountry = currentParams?.get('country')?.trim().toLowerCase() ?? null;

            if (currentCode === selected.code && currentCountry === desiredCountryIso) {
                return;
            }

            const urlTree = this._router.createUrlTree([], {
                relativeTo: this._route,
                queryParams: { code: selected.code, country: desiredCountryIso },
                queryParamsHandling: 'merge',
            });
            const urlString = this._router.serializeUrl(urlTree);
            void this._router.navigateByUrl(urlString, { replaceUrl: true });
        });

        // Effect: Apply history prefill from sessionStorage
        effect(() => {
            const selected = this._postmanService.selectedEndpoint();
            if (!selected?.code) return;
            queueMicrotask(() => this.applyHistoryPrefill(selected));
        });

        // Effect: Mobile auto-jump to Response panel when request completes
        effect(() => {
            const loading = this._postmanService.isLoading();
            const hasResult =
                this._postmanService.response() != null || this._postmanService.error() != null;
            const wasLoading = this._wasLoading;
            this._wasLoading = loading;

            if (wasLoading && !loading && hasResult && this.isMobile()) {
                this.mobilePanel.set('response');
            }
        });

        // Effect: Mobile drawer & panel sync from selected endpoint
        effect(() => {
            const code = this._postmanService.selectedEndpoint()?.code ?? null;
            const mobile = this.isMobile();

            if (!mobile) {
                this._lastSelectedCodeForMobile = code;
                return;
            }

            const changed = code !== this._lastSelectedCodeForMobile;
            const first = !this._lastSelectedCodeForMobile;
            this._lastSelectedCodeForMobile = code;

            if (!code) {
                this.mobileSidebarOpen.set(true);
                return;
            }

            // The first one opens by itself: it must not close the lists the person came for.
            const cameForLists =
                first && this._route.snapshot.queryParamMap.has('list');
            if (changed && !cameForLists) {
                this.mobileSidebarOpen.set(false);
                this.mobilePanel.set('request');
            }
        });
    }

    @HostListener('document:keydown', ['$event'])
    onGlobalCountryPickerKeydown(event: KeyboardEvent): void {
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
            const target = event.target as HTMLElement | null;
            const isEditable =
                target &&
                (target.tagName === 'INPUT' ||
                    target.tagName === 'TEXTAREA' ||
                    target.isContentEditable) &&
                target.id !== this.countrySearchInputId;
            if (isEditable) return;

            event.preventDefault();
            this.countryAtlas()?.toggle();
        } else if (event.key === 'Escape' && this.countryPickerOpen()) {
            this.countryAtlas()?.close();
        }
    }

    onAtlasTriggerClick(payload: { event: MouseEvent; anchorEl: HTMLElement | null }): void {
        this.countryAtlas()?.handleTriggerClick(payload.event, payload.anchorEl);
    }

    startGuidedTour(): void {
        this.postmanTour()?.start(0);
    }

    ensureEndpointForTour(): void {
        if (this._postmanService.selectedEndpoint()) return;
        const country = this.selectedCountry();
        const match =
            this._postmanService
                .visibleEndpoints()
                .find((ep) => endpointMatchesCountryFilter(ep.country, country)) ??
            this._postmanService.visibleEndpoints()[0];
        if (match) {
            this._postmanService.selectEndpoint(match);
        }
    }

    onTourStepPrepare(step: PostmanTourStep): void {
        const isSidebarStep = step.targetId === 'country' || step.targetId === 'categories';
        if (this.isMobile()) {
            if (isSidebarStep) {
                this.mobileSidebarOpen.set(true);
            } else {
                this.mobileSidebarOpen.set(false);
                this.mobilePanel.set(step.targetId === 'response' ? 'response' : 'request');
            }
        } else if (isSidebarStep && this.sidebarCollapsed) {
            this.toggleSidebar();
        }
    }

    togglePinByName(name: string): void {
        const canonical = canonicalPostmanCountryName(name) || name;
        const current = this.pinnedNames();
        const next = current.includes(canonical)
            ? current.filter((item) => item !== canonical)
            : [...current, canonical];
        this._storePins(next);
    }

    toggleCountry(country: string): void {
        const canonical = canonicalPostmanCountryName(country) || country;
        if (areSamePostmanCountry(this.selectedCountry(), canonical)) {
            if (this.isMobile()) {
                this.mobileSidebarOpen.set(true);
            }
            return;
        }
        this.selectedCountry.set(canonical);
        this._postmanService.loadFeaturesForCountries(catalogCountryScope(canonical));

        if (this.isMobile()) {
            this.mobileSidebarOpen.set(true);
        }
        const iso = countryNameToIso(canonical) || canonical.toLowerCase();
        const queryParams: Record<string, string | null> = { country: iso };

        const currentEp = this._postmanService.selectedEndpoint();
        if (currentEp && !endpointMatchesCountryFilter(currentEp.country, canonical)) {
            queryParams['code'] = null;
            this._openedCodeFromUrl = null;
            this._postmanService.selectedEndpoint.set(null);
        }

        void this._router.navigate([], {
            relativeTo: this._route,
            queryParams,
            queryParamsHandling: 'merge',
            replaceUrl: true,
        });
    }

    activateTab(tab: ApiEndpoint): void {
        if (tab.country && !endpointMatchesCountryFilter(tab.country, this.selectedCountry())) {
            const canonical = canonicalPostmanCountryName(tab.country) || tab.country;
            this.selectedCountry.set(canonical);
            this._postmanService.loadFeaturesForCountries(catalogCountryScope(canonical));
        }
        this._postmanService.selectEndpoint(tab);
    }

    closeTab(tab: ApiEndpoint): void {
        const key = tab.code || tab.id;
        const remaining = this.openTabs().filter((t) => (t.code || t.id) !== key);
        this.openTabs.set(remaining);

        const active = this.selectedEndpoint();
        const isClosingActive = active && (active.code || active.id) === key;
        if (isClosingActive && remaining.length > 0) {
            this.activateTab(remaining[remaining.length - 1]);
        }
    }

    setPaymentMethod(method: 'credits' | 'x402'): void {
        this._postmanService.paymentMethod.set(method);
    }

    setLayout(mode: 'horizontal' | 'vertical'): void {
        this.layout = mode;
    }

    toggleSidebar(): void {
        this.sidebarCollapsed = !this.sidebarCollapsed;
        this.sidebarWidth = this.sidebarCollapsed
            ? PostmanComponent.SIDEBAR_COLLAPSED_WIDTH
            : this.sidebarExpandedWidth;
    }

    onSidebarResizerKeydown(event: KeyboardEvent): void {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        const delta = event.key === 'ArrowRight' ? 24 : -24;
        const maxW = Math.max(
            PostmanComponent.SIDEBAR_MIN_WIDTH,
            window.innerWidth -
                PostmanComponent.SIDEBAR_RESIZER_WIDTH -
                PostmanComponent.MAIN_MIN_WIDTH
        );
        const nextWidth = Math.max(
            PostmanComponent.SIDEBAR_MIN_WIDTH,
            Math.min(maxW, this.sidebarWidth + delta)
        );
        this.sidebarExpandedWidth = nextWidth;
        this.sidebarWidth = nextWidth;
    }

    onSplitResizerKeydown(event: KeyboardEvent): void {
        const isHorizontal = this.layout === 'horizontal';
        const decreaseKey = isHorizontal ? 'ArrowLeft' : 'ArrowUp';
        const increaseKey = isHorizontal ? 'ArrowRight' : 'ArrowDown';
        if (event.key !== decreaseKey && event.key !== increaseKey) return;
        event.preventDefault();
        const delta = event.key === increaseKey ? 5 : -5;
        this.requestPanelSize = Math.max(15, Math.min(85, this.requestPanelSize + delta));
    }

    startSidebarDrag(event: MouseEvent): void {
        event.preventDefault();
        event.stopPropagation();
        const root = (event.currentTarget as HTMLElement).closest(
            '[data-postman-root]'
        ) as HTMLElement | null;
        const rootRect = root?.getBoundingClientRect();
        this._sidebarDragRootLeft = rootRect?.left ?? 0;
        this._sidebarDragRootWidth = rootRect?.width ?? window.innerWidth;
        this.isDragging = true;
        this.dragMode = 'sidebar';
        this._activeDrag = 'sidebar';
        this._listenGlobalDrag();
    }

    startDrag(event: MouseEvent, mode: 'horizontal' | 'vertical'): void {
        event.preventDefault();
        event.stopPropagation();
        const container = (event.currentTarget as HTMLElement).parentElement;
        this._splitRect = container?.getBoundingClientRect() ?? null;
        this.isDragging = true;
        this.dragMode = mode;
        this._activeDrag = mode;
        this._listenGlobalDrag();
    }

    stopDrag(): void {
        this._activeDrag = null;
        this._splitRect = null;
        document.removeEventListener('mousemove', this._onGlobalPointerMove);
        document.removeEventListener('mouseup', this._onGlobalPointerUp);
        this.isDragging = false;
        this.dragMode = null;
    }

    private _storePins(names: string[]): void {
        this.pinnedNames.set(names);
        localStorage.setItem(PINNED_COUNTRIES_KEY, JSON.stringify(names));
    }

    private _listenGlobalDrag(): void {
        this._ngZone.runOutsideAngular(() => {
            document.addEventListener('mousemove', this._onGlobalPointerMove);
            document.addEventListener('mouseup', this._onGlobalPointerUp);
        });
    }

    private _onGlobalPointerMove = (event: MouseEvent) => {
        if (!this._activeDrag) return;

        if (this._activeDrag === 'sidebar') {
            const rootWidth = this._sidebarDragRootWidth || window.innerWidth;
            const available =
                rootWidth -
                PostmanComponent.SIDEBAR_RESIZER_WIDTH -
                PostmanComponent.MAIN_MIN_WIDTH;
            const maxW = Math.max(PostmanComponent.SIDEBAR_MIN_WIDTH, available);
            let width = event.clientX - this._sidebarDragRootLeft;
            width = Math.max(PostmanComponent.SIDEBAR_MIN_WIDTH, Math.min(maxW, width));

            this._ngZone.run(() => {
                this.sidebarExpandedWidth = width;
                this.sidebarWidth = width;
            });
        } else if (this._splitRect) {
            const mode = this._activeDrag;
            let newSizePercent =
                mode === 'horizontal'
                    ? ((event.clientX - this._splitRect.left) / this._splitRect.width) * 100
                    : ((event.clientY - this._splitRect.top) / this._splitRect.height) * 100;

            if (newSizePercent < 15) newSizePercent = 15;
            if (newSizePercent > 85) newSizePercent = 85;

            this._ngZone.run(() => {
                this.requestPanelSize = newSizePercent;
            });
        }
    };

    private _onGlobalPointerUp = () => {
        if (!this._activeDrag) return;
        this._ngZone.run(() => this.stopDrag());
    };

    private applyHistoryPrefill(endpoint: ApiEndpoint): void {
        const raw = sessionStorage.getItem(POSTMAN_HISTORY_PREFILL_STORAGE_KEY);
        if (!raw) return;

        let payload: PostmanHistoryPrefillPayload;
        try {
            payload = JSON.parse(raw);
        } catch {
            sessionStorage.removeItem(POSTMAN_HISTORY_PREFILL_STORAGE_KEY);
            return;
        }

        if (payload.source !== 'history' || payload.v !== 1) {
            sessionStorage.removeItem(POSTMAN_HISTORY_PREFILL_STORAGE_KEY);
            return;
        }

        if (payload.code !== endpoint.code) return;

        const endpointCopy = this.applyPrefillToEndpoint(endpoint, payload.paramValues || {});
        this._postmanService.paymentMethod.set(payload.paymentMode || 'credits');
        this._postmanService.selectedEndpoint.set(endpointCopy);
        sessionStorage.removeItem(POSTMAN_HISTORY_PREFILL_STORAGE_KEY);
    }

    private applyPrefillToEndpoint(
        endpoint: ApiEndpoint,
        paramValues: Record<string, unknown>
    ): ApiEndpoint {
        const endpointCopy: ApiEndpoint = JSON.parse(JSON.stringify(endpoint));
        const remaining = { ...paramValues };

        endpointCopy.params?.forEach((param) => {
            if (!Object.prototype.hasOwnProperty.call(paramValues, param.key)) return;
            param.value = this.prefillValueToString(paramValues[param.key]);
            delete remaining[param.key];
        });

        const remainingEntries = Object.entries(remaining);
        if (!remainingEntries.length) return endpointCopy;

        if (endpointCopy.method === 'GET' || endpointCopy.method === 'DELETE') {
            endpointCopy.params = endpointCopy.params || [];
            remainingEntries.forEach(([key, value]) => {
                endpointCopy.params?.push({
                    key,
                    value: this.prefillValueToString(value),
                    type: 'string',
                    required: false,
                    description: '',
                });
            });
            return endpointCopy;
        }

        endpointCopy.body = {
            ...this.bodyToObject(endpointCopy.body),
            ...remaining,
        };
        return endpointCopy;
    }

    private bodyToObject(body: unknown): Record<string, unknown> {
        if (!body) return {};
        if (typeof body === 'object' && !Array.isArray(body)) {
            return { ...(body as Record<string, unknown>) };
        }
        if (typeof body === 'string') {
            try {
                const parsed = JSON.parse(body);
                return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
            } catch {
                return {};
            }
        }
        return {};
    }

    private prefillValueToString(value: unknown): string {
        if (value == null) return '';
        if (typeof value === 'string') return value;
        if (typeof value === 'number' || typeof value === 'boolean') return String(value);
        try {
            return JSON.stringify(value);
        } catch {
            return String(value);
        }
    }
}
