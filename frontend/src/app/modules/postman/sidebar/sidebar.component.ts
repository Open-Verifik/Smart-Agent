import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    computed,
    effect,
    EventEmitter,
    inject,
    input,
    Input,
    Output,
    signal,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { filter } from 'rxjs';
import { PostmanCountryEntry } from '../country-atlas/country-atlas-popover.component';
import { PostmanService } from '../postman.service';
import { endpointMatchesCountryFilter, WORLD_CATALOG_COUNTRY } from '../postman-catalog.util';
import {
    areSamePostmanCountry,
    countryNameToIso,
    formatPostmanCountryDisplayName,
    postmanCountryFlagUi,
    PostmanCountryFlagUi,
} from '../postman-country.util';
import {
    POSTMAN_REGIONS,
    resolvePostmanCategoryIcon,
    resolvePostmanCountryRegion,
} from '../postman-region.util';
import { ApiEndpoint, PostmanFolderDto, SidebarFolderNode } from '../postman.types';
import { PostmanSidebarFolderComponent } from './sidebar-folder.component';
import {
    PostmanDeleteFolderDialogComponent,
    PostmanDeleteFolderDialogData,
} from '../postman-delete-folder-dialog.component';
import {
    PostmanRenameFolderDialogComponent,
    PostmanRenameFolderDialogData,
} from '../postman-rename-folder-dialog.component';
import {
    PostmanTextPromptDialogComponent,
    PostmanTextPromptData,
} from '../postman-text-prompt-dialog.component';
import {
    PostmanRenameEndpointDialogComponent,
    PostmanRenameEndpointDialogData,
} from '../postman-rename-endpoint-dialog.component';
import { PostmanEndpointLabelComponent } from '../postman-endpoint-label.component';
import { formatPostmanCategoryLabel } from '../postman-category.util';
import { explorerSectionSortOrder } from '../postman-explorer-scope.util';
import { StaffPermissionService } from 'app/core/permissions';
import { SavedListsComponent } from '../../check-list/saved-lists.component';
import { PostmanEndpointActionsComponent } from './postman-endpoint-actions.component';
import {
    getAppFeatureCatalogCopy,
    localizedCatalogFallbackTitle,
    postmanEndpointMatchesSearch,
    resolvePostmanEndpointCopy,
} from '../postman-endpoint-copy.util';
import { endpointNeedsSubscriptionUpgrade } from '../postman-subscription-access.util';

const DEFAULT_QUICK_DOCK_COUNTRIES = ['world', 'Colombia', 'Mexico', 'Brazil', 'United States'];

function buildFolderTree(
    folders: PostmanFolderDto[],
    endpointsByFolder: Map<string, ApiEndpoint[]>,
    parentKey: string
): SidebarFolderNode[] {
    const level = folders
        .filter((f) => String(f.parentFolder ?? '') === parentKey)
        .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0) || a.name.localeCompare(b.name));
    return level.map((folder) => ({
        folder,
        children: buildFolderTree(folders, endpointsByFolder, folder._id),
        endpoints: (endpointsByFolder.get(folder._id) || []).sort((a, b) => {
            const d = (a.layoutSortOrder ?? 0) - (b.layoutSortOrder ?? 0);
            if (d !== 0) {
                return d;
            }
            return (a.label || '').localeCompare(b.label || '');
        }),
    }));
}

function pruneFolderTree(nodes: SidebarFolderNode[]): SidebarFolderNode[] {
    const out: SidebarFolderNode[] = [];
    for (const n of nodes) {
        const children = pruneFolderTree(n.children);
        if (n.endpoints.length > 0 || children.length > 0) {
            out.push({ ...n, children });
        }
    }
    return out;
}

@Component({
    selector: 'postman-sidebar',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        RouterLink,
        MatButtonModule,
        MatDividerModule,
        MatIconModule,
        MatMenuModule,
        MatProgressSpinnerModule,
        MatTooltipModule,
        DragDropModule,
        TranslocoPipe,
        PostmanSidebarFolderComponent,
        PostmanEndpointLabelComponent,
        PostmanEndpointActionsComponent,
        SavedListsComponent,
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <div
            class="flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#fbfcfd] dark:bg-slate-950/70"
        >
            <!-- Compact 44px Explorer Header -->
            <div
                class="flex h-11 flex-shrink-0 items-center justify-between gap-1 border-b border-slate-200 px-2 dark:border-slate-800"
            >
                @if (!collapsed) {
                    <div class="flex min-w-0 items-center gap-1.5 pl-1.5">
                        <span
                            class="truncate text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                        >
                            {{ 'postman.sidebar.title' | transloco }}
                        </span>
                        @if (filteredEndpoints().length) {
                            <span
                                class="inline-flex flex-shrink-0 items-center justify-center rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                            >
                                {{ filteredEndpoints().length }}
                            </span>
                        }
                    </div>
                }

                <div class="ml-auto flex items-center gap-0.5">
                    @if (!collapsed && postman.useLayoutSidebar()) {
                        <button
                            type="button"
                            class="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                            [matMenuTriggerFor]="layoutMenu"
                            [matTooltip]="'postman.sidebar.layoutActions' | transloco"
                            [attr.aria-label]="'postman.sidebar.layoutActions' | transloco"
                        >
                            <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true"
                                >create_new_folder</mat-icon
                            >
                        </button>
                        <mat-menu #layoutMenu="matMenu">
                            <button mat-menu-item (click)="openNewRootFolder()">
                                <mat-icon class="!mr-2 !h-4 !w-4">create_new_folder</mat-icon>
                                {{ 'postman.sidebar.newFolder' | transloco }}
                            </button>
                        </mat-menu>
                    }

                    <button
                        type="button"
                        (click)="toggleCollapsed.emit()"
                        [attr.aria-label]="collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
                        [attr.aria-expanded]="!collapsed"
                        [matTooltip]="
                            (collapsed ? 'postman.sidebar.expand' : 'postman.sidebar.collapse')
                                | transloco
                        "
                        class="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                    >
                        <mat-icon class="!h-[18px] !w-[18px] !text-[18px]" aria-hidden="true">
                            {{ collapsed ? 'menu_open' : 'chevron_left' }}
                        </mat-icon>
                    </button>
                </div>
            </div>

            <!-- Product Explorer Scope Header (when Country Picker is hidden, e.g. SmartEnroll / HumanID) -->
            @if (!collapsed && hideCountryPicker()) {
                <div
                    class="flex-shrink-0 border-b border-slate-200 px-3 py-2.5 dark:border-slate-800"
                >
                    <div
                        class="flex items-center gap-2 rounded-lg border border-indigo-200/80 bg-gradient-to-r from-indigo-50 via-blue-50/70 to-sky-50 px-2.5 py-2 dark:border-indigo-800/60 dark:from-indigo-950/60 dark:via-blue-950/50 dark:to-sky-950/50"
                    >
                        <mat-icon
                            class="!h-[18px] !w-[18px] !text-[18px] text-indigo-600 dark:text-sky-400"
                            aria-hidden="true"
                            >{{ postman.explorerMode() === 'human-id' ? 'fingerprint' : 'verified_user' }}</mat-icon
                        >
                        <div class="min-w-0">
                            <div class="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                                {{
                                    postman.explorerMode() === 'human-id'
                                        ? 'HumanID APIs'
                                        : 'SmartEnroll & Biometrics'
                                }}
                            </div>
                            <div class="truncate text-[11px] text-slate-500 dark:text-slate-400">
                                Global · {{ filteredEndpoints().length }} endpoints
                            </div>
                        </div>
                    </div>
                </div>
            }

            <!-- Country Context Trigger + Compact Pinned Quick-Dock -->
            @if (!collapsed && !hideCountryPicker() && countries().length > 0) {
                <div
                    data-tour-target="country"
                    class="flex-shrink-0 space-y-2 border-b border-slate-200 p-2.5 dark:border-slate-800"
                >
                    <button
                        #atlasTrigger
                        type="button"
                        [attr.popovertarget]="countryAtlasPopoverId()"
                        (click)="onAtlasTriggerClick($event, atlasTrigger)"
                        [attr.aria-expanded]="countryAtlasOpen()"
                        class="flex w-full items-center justify-between gap-2 rounded-lg border bg-white px-2.5 py-2 text-left transition-colors active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:bg-slate-900"
                        [ngClass]="
                            countryAtlasOpen()
                                ? 'border-blue-500 ring-2 ring-blue-500/15 dark:border-blue-400'
                                : 'border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
                        "
                    >
                        <div class="flex min-w-0 items-center gap-2.5">
                            @let activeUi = countryFlagUi(selectedCountry() || '');
                            <span
                                class="inline-flex h-5 w-5 shrink-0 items-center justify-center"
                                aria-hidden="true"
                            >
                                @switch (activeUi.k) {
                                    @case ('img') {
                                        <img
                                            [src]="activeUi.src"
                                            alt=""
                                            width="20"
                                            height="20"
                                            class="h-5 w-5 rounded-full object-cover ring-1 ring-black/10 dark:ring-white/15"
                                        />
                                    }
                                    @case ('globe') {
                                        <mat-icon
                                            class="!h-[18px] !w-[18px] !text-[18px] text-slate-500 dark:text-slate-400"
                                            >public</mat-icon
                                        >
                                    }
                                    @case ('initials') {
                                        <span
                                            class="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-200 text-[9px] font-bold text-slate-700 dark:bg-slate-700 dark:text-slate-200"
                                            >{{ activeUi.text }}</span
                                        >
                                    }
                                }
                            </span>
                            <div class="min-w-0">
                                <div
                                    class="truncate text-xs font-semibold text-slate-900 dark:text-slate-100"
                                >
                                    {{ formattedSelectedCountry() }}
                                </div>
                                <div
                                    class="truncate text-[11px] text-slate-500 dark:text-slate-400"
                                >
                                    {{ activeCountryRegionLabel() }} ·
                                    <span class="tabular-nums">{{ activeCountryCount() }}</span>
                                    APIs
                                </div>
                            </div>
                        </div>
                        <div class="flex shrink-0 items-center gap-1 text-slate-400">
                            <kbd
                                class="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
                                >⌘K</kbd
                            >
                            <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true"
                                >expand_more</mat-icon
                            >
                        </div>
                    </button>

                    <!-- Compact Quick-Dock (Pinned markets, or curated top 5 defaults) -->
                    @if (quickDockCountries().length > 1) {
                        <div
                            class="postman-quick-dock flex items-center gap-1"
                            role="group"
                            [attr.aria-label]="'postman.flags.pinnedSection' | transloco"
                        >
                            @for (c of quickDockCountries(); track c.name) {
                                @let isSelected = isCountrySelected(c.name);
                                @let cUi = countryFlagUi(c.name);
                                <button
                                    type="button"
                                    (click)="selectCountry.emit(c.name)"
                                    [attr.aria-pressed]="isSelected"
                                    [matTooltip]="countryDisplayName(c.name) + ' (' + c.count + ')'"
                                    class="flex h-7 min-w-[2.9rem] flex-1 shrink-0 items-center justify-center gap-1 rounded-md border px-1.5 text-[10px] font-semibold transition-colors active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                                    [ngClass]="
                                        isSelected
                                            ? 'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/40 dark:bg-blue-500/15 dark:text-blue-300'
                                            : 'border-transparent bg-white text-slate-500 hover:border-slate-200 hover:text-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-200'
                                    "
                                >
                                    @if (cUi.k === 'img') {
                                        <img
                                            [src]="cUi.src"
                                            alt=""
                                            width="14"
                                            height="14"
                                            class="h-3.5 w-3.5 rounded-full object-cover ring-1 ring-black/10 dark:ring-white/15"
                                        />
                                    } @else if (cUi.k === 'globe') {
                                        <mat-icon
                                            class="!h-3.5 !w-3.5 !text-[14px]"
                                            aria-hidden="true"
                                            >public</mat-icon
                                        >
                                    }
                                    <span class="font-mono uppercase">{{ countryShortCode(c.name) }}</span>
                                </button>
                            }
                        </div>
                    }
                </div>
            }

            <!-- Collapsed Quick Atlas Trigger -->
            @if (collapsed && countries().length > 0) {
                <div
                    class="flex flex-shrink-0 flex-col items-center gap-1.5 border-b border-slate-200 py-2 dark:border-slate-800"
                >
                    <button
                        #collapsedAtlasTrigger
                        type="button"
                        [attr.popovertarget]="countryAtlasPopoverId()"
                        (click)="onAtlasTriggerClick($event, collapsedAtlasTrigger)"
                        [matTooltip]="formattedSelectedCountry() + ' (⌘K)'"
                        matTooltipPosition="right"
                        [matTooltipHideDelay]="0"
                        matTooltipTouchGestures="off"
                        matTooltipClass="postman-endpoint-tooltip"
                        class="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white transition-colors hover:border-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900"
                    >
                        @let activeUi = countryFlagUi(selectedCountry() || '');
                        @if (activeUi.k === 'img') {
                            <img
                                [src]="activeUi.src"
                                alt=""
                                width="18"
                                height="18"
                                class="h-[18px] w-[18px] rounded-full object-cover ring-1 ring-black/10"
                            />
                        } @else {
                            <mat-icon class="!h-4 !w-4 !text-[16px] text-slate-500"
                                >public</mat-icon
                            >
                        }
                    </button>
                </div>
            }

            @if (postman.layoutError() && !collapsed) {
                <div
                    class="flex-shrink-0 border-b border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300"
                >
                    {{ postman.layoutError()! | transloco }}
                </div>
            }

            @if (postman.layoutLoading() && !collapsed) {
                <div
                    class="flex flex-shrink-0 justify-center border-b border-slate-200 py-2 dark:border-slate-800"
                >
                    <mat-spinner diameter="20"></mat-spinner>
                </div>
            }

            <!-- Search + Categories/Folders Switch + Typographic Category Filter Pills -->
            @if (!collapsed) {
                <div
                    data-tour-target="categories"
                    class="flex-shrink-0 space-y-2 border-b border-slate-200 p-2.5 dark:border-slate-800"
                >
                    <div class="relative flex items-center">
                        <mat-icon
                            class="pointer-events-none absolute left-2.5 top-1/2 !h-4 !w-4 -translate-y-1/2 !text-[16px] text-slate-400"
                            aria-hidden="true"
                        >
                            search
                        </mat-icon>
                        <input
                            type="text"
                            [ngModel]="searchQuery()"
                            (ngModelChange)="searchQuery.set($event)"
                            [placeholder]="'postman.sidebar.search' | transloco"
                            [attr.aria-label]="'postman.sidebar.search' | transloco"
                            class="w-full rounded-lg border border-slate-200 bg-white py-1.5 pl-8 pr-7 text-xs text-slate-800 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:focus:border-blue-400"
                        />
                        @if (searchQuery()) {
                            <button
                                type="button"
                                (click)="searchQuery.set('')"
                                aria-label="Clear search"
                                class="absolute right-1.5 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 hover:bg-slate-200 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                            >
                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">close</mat-icon>
                            </button>
                        }
                    </div>

                    <!-- Categories | My Folders Switch (authenticated workspace mode) -->
                    @if (postman.useLayoutSidebar()) {
                        <div
                            [class.grid-cols-3]="canUseLists()"
                            class="grid grid-cols-2 rounded-md border border-slate-200 bg-slate-100/80 p-0.5 text-[11px] dark:border-slate-800 dark:bg-slate-900"
                            role="group"
                            aria-label="Sidebar browse mode"
                        >
                            <button
                                type="button"
                                (click)="sidebarViewMode.set('categories')"
                                [attr.aria-pressed]="sidebarViewMode() === 'categories'"
                                class="rounded py-1 font-medium transition-all"
                                [ngClass]="
                                    sidebarViewMode() === 'categories'
                                        ? 'bg-white font-semibold text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                                "
                            >
                                {{ 'postman.sidebar.tabCategories' | transloco }}
                            </button>
                            <button
                                type="button"
                                (click)="sidebarViewMode.set('folders')"
                                [attr.aria-pressed]="sidebarViewMode() === 'folders'"
                                class="rounded py-1 font-medium transition-all"
                                [ngClass]="
                                    sidebarViewMode() === 'folders'
                                        ? 'bg-white font-semibold text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                                "
                            >
                                {{ 'postman.sidebar.tabFolders' | transloco }}
                            </button>
                            @if (canUseLists()) {
                                <button
                                    type="button"
                                    (click)="sidebarViewMode.set('lists')"
                                    [attr.aria-pressed]="sidebarViewMode() === 'lists'"
                                    class="rounded py-1 font-medium transition-all"
                                    [ngClass]="
                                        sidebarViewMode() === 'lists'
                                            ? 'bg-white font-semibold text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                                            : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                                    "
                                >
                                    {{ 'postman.lists.tab' | transloco }}
                                </button>
                            }
                        </div>
                    }

                    <!-- Clean Typographic Category Filter Pills (zero emojis) -->
                    @if (showCategoryPills()) {
                        <div class="flex items-center gap-1">
                            <div
                                class="postman-cat-pills flex min-w-0 flex-1 items-center gap-1"
                                role="group"
                                [attr.aria-label]="'postman.sidebar.filterByCategory' | transloco"
                            >
                                <button
                                    type="button"
                                    (click)="selectedCategoryFilter.set(null)"
                                    [attr.aria-pressed]="selectedCategoryFilter() === null"
                                    class="shrink-0 rounded-md border px-2 py-1 text-[11px] font-medium transition-colors"
                                    [ngClass]="
                                        selectedCategoryFilter() === null
                                            ? 'border-blue-200 bg-blue-50 font-semibold text-blue-700 dark:border-blue-500/40 dark:bg-blue-500/15 dark:text-blue-300'
                                            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                                    "
                                >
                                    {{ 'postman.sidebar.allCategories' | transloco }}
                                </button>
                                @for (cat of allAvailableCategories(); track cat.name) {
                                    <button
                                        type="button"
                                        (click)="toggleCategoryFilter(cat.name)"
                                        [attr.aria-pressed]="selectedCategoryFilter() === cat.name"
                                        class="shrink-0 rounded-md border px-2 py-1 text-[11px] font-medium transition-colors"
                                        [ngClass]="
                                            selectedCategoryFilter() === cat.name
                                                ? 'border-blue-200 bg-blue-50 font-semibold text-blue-700 dark:border-blue-500/40 dark:bg-blue-500/15 dark:text-blue-300'
                                                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                                        "
                                    >
                                        {{ categoryDisplayTitle(cat.name) }}
                                    </button>
                                }
                            </div>

                            @if (visibleCategoryGroups().length > 1) {
                                <button
                                    type="button"
                                    (click)="toggleExpandCollapseAllCategories()"
                                    [attr.aria-expanded]="allCategoriesExpanded()"
                                    [matTooltip]="
                                        (allCategoriesExpanded()
                                            ? 'postman.sidebar.collapseAll'
                                            : 'postman.sidebar.expandAll'
                                        ) | transloco
                                    "
                                    class="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                                >
                                    <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">
                                        {{
                                            allCategoriesExpanded() ? 'unfold_less' : 'unfold_more'
                                        }}
                                    </mat-icon>
                                </button>
                            }
                        </div>
                    }
                </div>
            }

            <!-- Scrollable Endpoint Tree (scroll-state shadows) -->
            <div class="postman-sidebar-scroll space-y-1.5 p-2">
                <!-- Collapsed Rail (both layout & catalog modes) -->
                @if (collapsed) {
                    @for (endpoint of flatLayoutEndpoints(); track endpoint.id) {
                        <a
                            [routerLink]="['/postman']"
                            [queryParams]="endpoint.code ? { code: endpoint.code } : {}"
                            queryParamsHandling="merge"
                            (click)="select(endpoint)"
                            class="flex w-full items-center justify-center rounded-md py-1.5 no-underline transition-colors hover:bg-slate-200/70 dark:hover:bg-slate-800"
                            [ngClass]="
                                selectedEndpoint()?.id === endpoint.id
                                    ? 'bg-blue-50 dark:bg-blue-500/15'
                                    : ''
                            "
                            [matTooltip]="endpointDisplayTitle(endpoint)"
                            matTooltipPosition="right"
                            [matTooltipShowDelay]="300"
                            [matTooltipHideDelay]="0"
                            matTooltipTouchGestures="off"
                            matTooltipClass="postman-endpoint-tooltip"
                        >
                            <span class="relative">
                                <span
                                    class="postman-method-badge postman-method-badge--compact"
                                    [ngClass]="methodBadgeClass(endpoint.method)"
                                >
                                    {{ endpoint.method.substring(0, 1) }}
                                </span>
                                @if (needsSubscriptionUpgrade(endpoint)) {
                                    <span
                                        class="absolute -right-1.5 -top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm"
                                        aria-hidden="true"
                                    >
                                        <mat-icon class="!h-2.5 !w-2.5 !text-[10px] !leading-none">lock</mat-icon>
                                    </span>
                                }
                            </span>
                        </a>
                    }
                } @else if (showLists()) {
                    <saved-lists [wanted]="wantedList()" [search]="searchQuery()" />
                } @else if (postman.useLayoutSidebar() && sidebarViewMode() === 'folders') {
                    <!-- WORKSPACE FOLDERS MODE -->
                    @if (pinnedEndpoints().length) {
                        <div
                            class="mb-2 border-b border-slate-200 pb-2 dark:border-slate-800"
                        >
                            <div
                                class="flex items-center justify-between px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                            >
                                <span>{{ 'postman.sidebar.pinned' | transloco }}</span>
                                <span class="font-mono text-[10px] tabular-nums">{{
                                    pinnedEndpoints().length
                                }}</span>
                            </div>
                            <div class="space-y-0.5">
                                @for (endpoint of pinnedEndpoints(); track endpoint.id) {
                                    <ng-container
                                        *ngTemplateOutlet="
                                            endpointRow;
                                            context: {
                                                $implicit: endpoint,
                                                isPinned: true,
                                                showActions: true,
                                            }
                                        "
                                    />
                                }
                            </div>
                        </div>
                    }

                    @if (layoutTreeRoots().length > 0) {
                        <div cdkDropListGroup>
                            <postman-sidebar-folder
                                [nodes]="layoutTreeRoots()"
                                [sidebarCollapsed]="collapsed"
                                [collapsedFolderIds]="collapsedFolderIds()"
                                [folderMenuOptions]="folderMenuOptions()"
                                [selectedEndpoint]="selectedEndpoint()"
                                [searchQuery]="searchQuery()"
                                (toggleFolderCollapse)="toggleFolderCollapse($event)"
                                (addSubfolder)="openNewSubfolder($event)"
                                (renameFolder)="openRenameFolder($event)"
                                (deleteFolder)="confirmDeleteFolder($event)"
                                (selectEndpoint)="select($event)"
                                (moveEndpoint)="onMoveEndpoint($event)"
                                (renameEndpoint)="openRenameEndpoint($event)"
                                (pinEndpoint)="onToggleEndpointPin($event)"
                            />
                        </div>

                        @if (libraryCategories().length) {
                            <div class="mt-3 border-t border-slate-200 pt-2 dark:border-slate-800">
                                <details
                                    class="postman-cat-details"
                                    [open]="!!searchQuery().trim()"
                                >
                                    <summary
                                        class="postman-cat-summary rounded-md px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 transition-colors hover:bg-slate-200/60 hover:text-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-200"
                                    >
                                        <svg
                                            class="postman-cat-chevron h-3.5 w-3.5 shrink-0 text-slate-400"
                                            viewBox="0 0 20 20"
                                            fill="currentColor"
                                            aria-hidden="true"
                                        >
                                            <path
                                                fill-rule="evenodd"
                                                d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06z"
                                                clip-rule="evenodd"
                                            />
                                        </svg>
                                        <svg
                                            class="h-3.5 w-3.5 shrink-0 opacity-75"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            stroke-width="1.9"
                                            aria-hidden="true"
                                        >
                                            <path
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10"
                                            />
                                        </svg>
                                        <span class="min-w-0 flex-1 truncate">{{
                                            'postman.sidebar.library' | transloco
                                        }}</span>
                                        <span
                                            class="ml-auto shrink-0 font-mono text-[10px] font-medium tabular-nums text-slate-400 dark:text-slate-500"
                                        >
                                            {{ libraryEndpointCount() }}
                                        </span>
                                    </summary>
                                    <div class="mt-1 space-y-1 pl-1">
                                        @for (category of libraryCategories(); track category.name) {
                                            <ng-container
                                                *ngTemplateOutlet="
                                                    categoryAccordion;
                                                    context: {
                                                        $implicit: category,
                                                        showActions: true,
                                                    }
                                                "
                                            />
                                        }
                                    </div>
                                </details>
                            </div>
                        }
                    } @else if (!postman.layoutLoading()) {
                        @if (searchQuery().trim()) {
                            @if (!pinnedEndpoints().length) {
                                <div
                                    class="px-4 py-8 text-center text-xs text-slate-500 dark:text-slate-400"
                                >
                                    {{ 'postman.sidebar.noFolderResults' | transloco }}
                                </div>
                            }
                        } @else {
                            <div
                                class="mx-1 mt-2 flex flex-col items-center rounded-xl border border-dashed border-slate-200 bg-white/80 px-4 py-7 text-center dark:border-slate-800 dark:bg-slate-900/50"
                            >
                                <div
                                    class="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
                                >
                                    <mat-icon
                                        class="!h-5 !w-5 !text-[20px]"
                                        aria-hidden="true"
                                        >folder_open</mat-icon
                                    >
                                </div>
                                <div
                                    class="text-xs font-semibold text-slate-900 dark:text-slate-100"
                                >
                                    {{ 'postman.sidebar.emptyFoldersTitle' | transloco }}
                                </div>
                                <p
                                    class="mt-1 max-w-[220px] text-[11px] leading-relaxed text-slate-500 dark:text-slate-400"
                                >
                                    {{ 'postman.sidebar.emptyFoldersBody' | transloco }}
                                </p>
                                <div class="mt-4 flex flex-wrap items-center justify-center gap-2">
                                    <button
                                        type="button"
                                        (click)="openNewRootFolder()"
                                        class="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-all hover:bg-blue-700 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:bg-blue-500 dark:hover:bg-blue-600"
                                    >
                                        <mat-icon
                                            class="!h-3.5 !w-3.5 !text-[15px]"
                                            aria-hidden="true"
                                            >create_new_folder</mat-icon
                                        >
                                        <span>{{ 'postman.sidebar.newFolder' | transloco }}</span>
                                    </button>
                                    <button
                                        type="button"
                                        (click)="sidebarViewMode.set('categories')"
                                        class="inline-flex items-center rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white"
                                    >
                                        {{ 'postman.sidebar.browseCategories' | transloco }}
                                    </button>
                                </div>
                            </div>
                        }
                    }
                } @else {
                    <!-- CATEGORIES MODE (default clean view for both guests and authenticated users) -->
                    @if (postman.useLayoutSidebar() && pinnedEndpoints().length && !selectedCategoryFilter()) {
                        <div
                            class="mb-2 border-b border-slate-200 pb-2 dark:border-slate-800"
                        >
                            <div
                                class="flex items-center justify-between px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                            >
                                <span>{{ 'postman.sidebar.pinned' | transloco }}</span>
                                <span class="font-mono text-[10px] tabular-nums">{{
                                    pinnedEndpoints().length
                                }}</span>
                            </div>
                            <div class="space-y-0.5">
                                @for (endpoint of pinnedEndpoints(); track endpoint.id) {
                                    <ng-container
                                        *ngTemplateOutlet="
                                            endpointRow;
                                            context: {
                                                $implicit: endpoint,
                                                isPinned: true,
                                                showActions: true,
                                            }
                                        "
                                    />
                                }
                            </div>
                        </div>
                    }

                    @for (category of visibleCategoryGroups(); track category.name) {
                        <ng-container
                            *ngTemplateOutlet="
                                categoryAccordion;
                                context: {
                                    $implicit: category,
                                    showActions: postman.useLayoutSidebar(),
                                }
                            "
                        />
                    }
                }

                @if (isEmptySidebar()) {
                    <div class="p-6 text-center text-xs text-slate-500 dark:text-slate-400">
                        @if (searchQuery()) {
                            <span>{{ 'postman.sidebar.noResults' | transloco }}</span>
                        } @else if (selectedCountry()) {
                            <span>{{
                                'postman.sidebar.noCountry'
                                    | transloco: { country: formattedSelectedCountry() }
                            }}</span>
                        }
                    </div>
                }
            </div>
        </div>

        <!-- Native <details> Animated Category Accordion Template -->
        <ng-template #categoryAccordion let-category let-showActions="showActions">
            <details
                class="postman-cat-details"
                [open]="isCategoryOpen(category.name)"
                (toggle)="onCategoryDetailsToggle(category.name, $event)"
            >
                <summary
                    class="postman-cat-summary rounded-md px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 transition-colors hover:bg-slate-200/60 hover:text-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-200"
                >
                    <svg
                        class="postman-cat-chevron h-3.5 w-3.5 shrink-0 text-slate-400"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                    >
                        <path
                            fill-rule="evenodd"
                            d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06z"
                            clip-rule="evenodd"
                        />
                    </svg>
                    <mat-icon
                        class="!h-4 !w-4 !min-h-0 !min-w-0 !text-[16px] !leading-none shrink-0 opacity-75"
                        aria-hidden="true"
                        >{{ categoryIcon(category.name) }}</mat-icon
                    >
                    <span class="min-w-0 flex-1 truncate">{{
                        categoryDisplayTitle(category.name)
                    }}</span>
                    <span
                        class="ml-auto shrink-0 font-mono text-[10px] font-medium tabular-nums text-slate-400 dark:text-slate-500"
                    >
                        {{ category.endpoints.length }}
                    </span>
                </summary>
                <div class="mt-0.5 space-y-0.5 pl-1">
                    @for (endpoint of category.endpoints; track endpoint.id) {
                        <ng-container
                            *ngTemplateOutlet="
                                endpointRow;
                                context: {
                                    $implicit: endpoint,
                                    isPinned: postman.isEndpointPinned(endpoint),
                                    showActions: showActions,
                                }
                            "
                        />
                    }
                </div>
            </details>
        </ng-template>

        <!-- Clean Endpoint Row Template -->
        <ng-template #endpointRow let-endpoint let-isPinned="isPinned" let-showActions="showActions">
            @let isSelected = selectedEndpoint()?.id === endpoint.id;
            <div
                class="group/row relative flex items-center rounded-md transition-colors"
                [ngClass]="
                    isSelected
                        ? 'bg-blue-50/90 shadow-[inset_2px_0_0_rgb(37,99,235)] dark:bg-blue-500/15 dark:shadow-[inset_2px_0_0_rgb(96,165,250)]'
                        : 'hover:bg-slate-200/60 dark:hover:bg-slate-800/70'
                "
            >
                <a
                    [routerLink]="['/postman']"
                    [queryParams]="endpoint.code ? { code: endpoint.code } : {}"
                    queryParamsHandling="merge"
                    (click)="select(endpoint)"
                    class="flex min-w-0 flex-1 items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs no-underline transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600"
                    [class.pr-14]="showActions && endpoint.code"
                    [class.font-semibold]="isSelected"
                    [class.text-slate-900]="isSelected"
                    [class.dark:text-white]="isSelected"
                    [class.text-slate-700]="!isSelected"
                    [class.dark:text-slate-300]="!isSelected"
                >
                    <span class="postman-method-badge" [ngClass]="methodBadgeClass(endpoint.method)">
                        {{ endpoint.method }}
                    </span>
                    <postman-endpoint-label
                        class="min-w-0 flex-1 select-text"
                        [country]="endpoint.country"
                        [showFlag]="isGlobalCountrySelected()"
                        [title]="endpointDisplayCopy(endpoint).title"
                        [tooltipTitle]="endpointDisplayCopy(endpoint).fullTitle"
                        [preformatted]="true"
                        size="sm"
                        [maxLines]="2"
                    />
                    @if (needsSubscriptionUpgrade(endpoint)) {
                        <span
                            class="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-1.5 py-px text-[9px] font-bold uppercase tracking-wide text-white"
                            [matTooltip]="'postman.subscriptionLock.badgeTooltip' | transloco"
                        >
                            <mat-icon class="!h-2.5 !w-2.5 !text-[10px] !leading-none" aria-hidden="true"
                                >lock</mat-icon
                            >
                            {{ 'postman.subscriptionLock.badge' | transloco }}
                        </span>
                    }
                </a>
                @if (showActions && endpoint.code) {
                    <postman-endpoint-actions
                        [endpoint]="endpoint"
                        [isSelected]="isSelected"
                        [pinned]="isPinned"
                        [pinTitle]="endpointDisplayCopy(endpoint).title"
                        [showMoveSection]="hasMoveTargets(endpoint)"
                        [moveOptions]="folderMenuOptionsFiltered(endpoint)"
                        (moveEndpoint)="onMoveEndpoint($event)"
                        (renameEndpoint)="openRenameEndpoint($event)"
                        (pinEndpoint)="onToggleEndpointPin($event)"
                    />
                }
            </div>
        </ng-template>
    `,
    styles: [
        `
            @property --cat-fade-start {
                syntax: '<length>';
                inherits: false;
                initial-value: 0px;
            }
            @property --cat-fade-end {
                syntax: '<length>';
                inherits: false;
                initial-value: 0px;
            }

            :host {
                display: flex;
                flex-direction: column;
                flex: 1 1 auto;
                height: 100%;
                max-height: 100%;
                min-height: 0;
                overflow: hidden;
            }

            .postman-quick-dock {
                overflow-x: auto;
                scrollbar-width: none;
            }
            .postman-quick-dock::-webkit-scrollbar {
                display: none;
            }

            /* Scroll-driven fade mask on horizontal category filter pills */
            .postman-cat-pills {
                overflow-x: auto;
                scrollbar-width: none;
                --fade-size: 1.5rem;
                mask:
                    linear-gradient(black, black) no-clip subtract,
                    linear-gradient(to right, black, transparent) 0 0 / var(--cat-fade-start) 100%
                        no-repeat no-clip,
                    linear-gradient(to left, black, transparent) 100% 0 / var(--cat-fade-end) 100%
                        no-repeat no-clip;
                animation:
                    cat-fade-start linear both,
                    cat-fade-end linear both;
                animation-timeline: scroll(self inline);
                animation-range:
                    0 var(--fade-size),
                    calc(100% - var(--fade-size)) 100%;
            }
            .postman-cat-pills::-webkit-scrollbar {
                display: none;
            }
            @keyframes cat-fade-start {
                to {
                    --cat-fade-start: var(--fade-size);
                }
            }
            @keyframes cat-fade-end {
                from {
                    --cat-fade-end: var(--fade-size);
                }
            }

            /* Native <details> animated accordion with ::details-content */
            details.postman-cat-details summary.postman-cat-summary {
                list-style: none;
                display: flex;
                align-items: center;
                gap: 0.4rem;
                cursor: pointer;
                user-select: none;
            }
            details.postman-cat-details summary.postman-cat-summary::-webkit-details-marker {
                display: none;
            }
            details.postman-cat-details .postman-cat-chevron {
                rotate: -90deg;
            }
            details.postman-cat-details[open] > summary .postman-cat-chevron {
                rotate: 0deg;
            }
            @media (prefers-reduced-motion: no-preference) {
                details.postman-cat-details .postman-cat-chevron {
                    transition: rotate 0.16s ease;
                }
            }
            details.postman-cat-details::details-content {
                interpolate-size: allow-keywords;
                overflow: clip;
                contain: layout;
            }
            details.postman-cat-details:not([open])::details-content {
                block-size: 0;
            }
            @media (prefers-reduced-motion: no-preference) {
                details.postman-cat-details::details-content {
                    transition:
                        block-size 0.22s ease-in-out,
                        content-visibility 0.22s ease-in-out;
                    transition-behavior: allow-discrete;
                }
            }

            /* Crisp semantic method badges */
            .postman-method-badge {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
                min-width: 2.6rem;
                padding: 0.12rem 0.35rem;
                border-radius: 0.28rem;
                border: 1px solid transparent;
                font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
                font-size: 0.625rem;
                font-weight: 700;
                letter-spacing: 0.02em;
                line-height: 1.25;
            }
            .postman-method-badge--compact {
                min-width: 1.75rem;
                padding: 0.15rem 0.25rem;
            }

            /* Independent vertical scroller with scroll-state radial shadows */
            .postman-sidebar-scroll {
                flex: 1 1 0%;
                min-height: 0;
                overflow-x: hidden;
                overflow-y: auto;
                overscroll-behavior-y: contain;
                -webkit-overflow-scrolling: touch;
                container-type: scroll-state;
                scrollbar-width: thin;
            }

            .postman-sidebar-scroll::before,
            .postman-sidebar-scroll::after {
                content: '';
                display: block;
                position: sticky;
                block-size: 0.75rem;
                z-index: 2;
                pointer-events: none;
                opacity: 0;
                transition: opacity 0.2s;
            }
            .postman-sidebar-scroll::before {
                inset-block-start: -0.5rem;
                margin-block-end: -0.75rem;
                background: radial-gradient(
                    farthest-side at 50% 0,
                    rgb(15 23 42 / 0.12),
                    transparent
                );
            }
            .postman-sidebar-scroll::after {
                inset-block-end: -0.5rem;
                margin-block-start: -0.75rem;
                background: radial-gradient(
                    farthest-side at 50% 100%,
                    rgb(15 23 42 / 0.12),
                    transparent
                );
            }
            @container scroll-state(scrollable: block-start) {
                .postman-sidebar-scroll::before {
                    opacity: 1;
                }
            }
            @container scroll-state(scrollable: block-end) {
                .postman-sidebar-scroll::after {
                    opacity: 1;
                }
            }
        `,
    ],
})
export class SidebarComponent {
    @Input() collapsed: boolean = false;
    @Output() toggleCollapsed = new EventEmitter<void>();

    readonly countries = input<PostmanCountryEntry[]>([]);
    readonly pinnedCountries = input<string[]>([]);
    readonly countryAtlasPopoverId = input<string>('postman-country-picker');
    readonly hideCountryPicker = input<boolean>(false);
    readonly countryAtlasOpen = input<boolean>(false);

    @Output() selectCountry = new EventEmitter<string>();
    @Output() countryAtlasTriggerClick = new EventEmitter<{
        event: MouseEvent;
        anchorEl: HTMLElement | null;
    }>();

    postman = inject(PostmanService);
    private _dialog = inject(MatDialog);
    private _cdr = inject(ChangeDetectorRef);
    private _transloco = inject(TranslocoService);
    private _activeLang = toSignal(this._transloco.langChanges$, {
        initialValue: this._transloco.getActiveLang(),
    });
    private _translationTick = signal(0);

    searchQuery = signal('');
    selectedCategoryFilter = signal<string | null>(null);
    sidebarViewMode = signal<'categories' | 'folders' | 'lists'>('categories');

    selectedEndpoint = this.postman.selectedEndpoint;
    collapsedCategories = signal<Set<string>>(new Set());
    collapsedFolderIds = signal<Set<string>>(new Set());
    selectedCountry = this.postman.selectedCountry;

    formattedSelectedCountry = computed(() => {
        this._activeLang();
        const country = this.selectedCountry();
        if (!country) {
            return '';
        }
        return this.countryDisplayName(country);
    });

    isGlobalCountrySelected = computed(() => {
        const c = (this.selectedCountry() || '').trim().toLowerCase();
        return c === WORLD_CATALOG_COUNTRY || c === 'global';
    });

    activeCountryCount = computed(() => {
        const selected = this.selectedCountry();
        const match = this.countries().find((c) => areSamePostmanCountry(c.name, selected));
        return match?.count ?? this.filteredEndpoints().length;
    });

    activeCountryRegionLabel = computed(() => {
        this._activeLang();
        const selected = this.selectedCountry();
        const regionId = resolvePostmanCountryRegion(selected);
        const meta = POSTMAN_REGIONS.find((r) => r.id === regionId);
        if (!meta) return '';
        const translated = this._transloco.translate(meta.i18nKey);
        return translated && translated !== meta.i18nKey ? translated : meta.fallbackLabel;
    });

    quickDockCountries = computed(() => {
        const catalog = this.countries();
        if (!catalog.length) return [];
        const byName = new Map(catalog.map((c) => [c.name, c]));
        const pins = this.pinnedCountries();
        if (pins.length > 0) {
            return pins.flatMap((name) => {
                const match = byName.get(name);
                return match ? [match] : [];
            });
        }
        const defaults = DEFAULT_QUICK_DOCK_COUNTRIES.flatMap((name) => {
            const match = catalog.find((c) => areSamePostmanCountry(c.name, name));
            return match ? [match] : [];
        });
        return defaults.length ? defaults : catalog.slice(0, 5);
    });

    private _permissions = inject(StaffPermissionService);
    readonly canUseLists = computed(() => this._permissions.canAccessResource('smartCheckLists'));
    readonly showLists = computed(
        () => this.postman.useLayoutSidebar() && this.canUseLists() && this.sidebarViewMode() === 'lists'
    );
    /** `?list=` opens the saved lists: the ones of the Check List page come here with it. */
    private _listParam = inject(ActivatedRoute).snapshot.queryParamMap.get('list');
    readonly wantedList = signal(this._listParam && this._listParam !== 'all' ? this._listParam : null);

    constructor() {
        if (this._listParam) this.sidebarViewMode.set('lists');

        this._transloco.events$
            .pipe(
                filter((event) => event.type === 'translationLoadSuccess' || event.type === 'langChanged'),
                takeUntilDestroyed()
            )
            .subscribe(() => {
                this._translationTick.update((n) => n + 1);
                this._cdr.markForCheck();
            });

        effect(() => {
            this.selectedCountry();
            this.collapsedCategories.set(new Set());
            this.selectedCategoryFilter.set(null);
        });
    }

    folderMenuOptions = computed(() => this.postman.flattenFoldersForMenu());

    folderMenuOptionsFiltered(endpoint: ApiEndpoint): { id: string; label: string }[] {
        const cur = endpoint.postmanFolderId ?? null;
        return this.folderMenuOptions().filter((o) => o.id !== cur);
    }

    hasMoveTargets(endpoint: ApiEndpoint): boolean {
        if (endpoint.postmanFolderId) {
            return true;
        }
        return this.folderMenuOptionsFiltered(endpoint).length > 0;
    }

    private endpointSearchTextMatches(endpoint: ApiEndpoint, query: string): boolean {
        const catalog = endpoint.code
            ? getAppFeatureCatalogCopy(this._transloco, endpoint.code)
            : {};

        return postmanEndpointMatchesSearch(
            endpoint,
            query,
            catalog,
            this._transloco.getActiveLang()
        );
    }

    private folderChainMatchesQuery(
        folderId: string | null | undefined,
        query: string,
        folderById: Map<string, PostmanFolderDto>
    ): boolean {
        if (!folderId) {
            return false;
        }
        let id: string | null = String(folderId);
        while (id) {
            const folder = folderById.get(id);
            if (!folder) {
                break;
            }
            if (!folder.isSystem && folder.name?.toLowerCase().includes(query)) {
                return true;
            }
            const parent = folder.parentFolder;
            id = parent != null && parent !== '' ? String(parent) : null;
        }
        return false;
    }

    filteredEndpoints = computed(() => {
        const endpoints = this.postman.visibleEndpoints();
        const query = this.searchQuery().toLowerCase();
        const country = this.selectedCountry();
        const folderById = new Map(this.postman.layoutFolders().map((f) => [f._id, f]));

        return endpoints.filter((endpoint) => {
            if (!endpointMatchesCountryFilter(endpoint.country, country)) {
                return false;
            }
            if (!query) {
                return true;
            }
            return (
                this.endpointSearchTextMatches(endpoint, query) ||
                this.folderChainMatchesQuery(endpoint.postmanFolderId, query, folderById)
            );
        });
    });

    allAvailableCategories = computed(() => {
        const groups = this.filteredEndpoints().reduce(
            (acc, endpoint) => {
                const category = endpoint.category || 'OTHER';
                if (!acc[category]) {
                    acc[category] = [];
                }
                acc[category].push(endpoint);
                return acc;
            },
            {} as Record<string, ApiEndpoint[]>
        );
        const isScoped = this.postman.explorerMode() !== 'smartcheck';
        return Object.entries(groups)
            .map(([name, endpoints]) => ({ name, endpoints }))
            .filter((g) => g.endpoints.length > 0)
            .sort((a, b) =>
                isScoped
                    ? explorerSectionSortOrder(a.name) - explorerSectionSortOrder(b.name) ||
                      a.name.localeCompare(b.name)
                    : a.name.localeCompare(b.name)
            );
    });

    visibleCategoryGroups = computed(() => {
        const activeCat = this.selectedCategoryFilter();
        const all = this.allAvailableCategories();
        if (!activeCat) return all;
        return all.filter((g) => g.name === activeCat);
    });

    showCategoryPills = computed(() => {
        if (this.postman.useLayoutSidebar() && this.sidebarViewMode() !== 'categories') {
            return false;
        }
        return this.allAvailableCategories().length > 1;
    });

    allCategoriesExpanded = computed(() => {
        const collapsed = this.collapsedCategories();
        return this.visibleCategoryGroups().every((c) => !collapsed.has(c.name));
    });

    layoutTreeRoots = computed(() => {
        const filtered = this.filteredEndpoints();
        const inFolder = filtered.filter((ep) => ep.postmanFolderId);
        const map = new Map<string, ApiEndpoint[]>();
        for (const ep of inFolder) {
            const fid = ep.postmanFolderId as string;
            if (!map.has(fid)) {
                map.set(fid, []);
            }
            map.get(fid)!.push(ep);
        }
        const folders = this.postman.layoutFolders().filter((folder) => !folder.isSystem);
        const roots = buildFolderTree(folders, map, '');
        const searching = Boolean(this.searchQuery().trim());
        return searching ? pruneFolderTree(roots) : roots;
    });

    pinnedEndpoints = computed(() => {
        const folderId = this.postman.pinnedFolderId();
        if (!folderId) {
            return [];
        }
        return this.filteredEndpoints()
            .filter((endpoint) => endpoint.postmanFolderId === folderId)
            .sort(
                (a, b) =>
                    (a.layoutSortOrder ?? 0) - (b.layoutSortOrder ?? 0) ||
                    (a.label || '').localeCompare(b.label || '')
            );
    });

    libraryCategories = computed(() => {
        const validFolderIds = new Set<string>(
            this.postman
                .layoutFolders()
                .filter((folder) => !folder.isSystem)
                .map((folder) => folder._id)
        );
        const pinnedId = this.postman.pinnedFolderId();
        if (pinnedId) {
            validFolderIds.add(pinnedId);
        }
        const filtered = this.filteredEndpoints().filter(
            (ep) => !ep.postmanFolderId || !validFolderIds.has(ep.postmanFolderId)
        );
        const groups = filtered.reduce(
            (acc, endpoint) => {
                const category = endpoint.category || 'OTHER';
                if (!acc[category]) {
                    acc[category] = [];
                }
                acc[category].push(endpoint);
                return acc;
            },
            {} as Record<string, ApiEndpoint[]>
        );
        const isScoped = this.postman.explorerMode() !== 'smartcheck';
        return Object.entries(groups)
            .map(([name, endpoints]) => ({ name, endpoints }))
            .filter((g) => g.endpoints.length > 0)
            .sort((a, b) =>
                isScoped
                    ? explorerSectionSortOrder(a.name) - explorerSectionSortOrder(b.name) ||
                      a.name.localeCompare(b.name)
                    : a.name.localeCompare(b.name)
            );
    });

    libraryEndpointCount = computed(() =>
        this.libraryCategories().reduce((sum, cat) => sum + cat.endpoints.length, 0)
    );

    flatLayoutEndpoints = computed(() => {
        const list = this.filteredEndpoints();
        return [...list].sort((a, b) => {
            const fa = a.postmanFolderId || '';
            const fb = b.postmanFolderId || '';
            if (fa !== fb) {
                return fa.localeCompare(fb);
            }
            return (
                (a.layoutSortOrder ?? 0) - (b.layoutSortOrder ?? 0) ||
                a.label.localeCompare(b.label)
            );
        });
    });

    onAtlasTriggerClick(event: MouseEvent, anchorEl: HTMLElement | null): void {
        this.countryAtlasTriggerClick.emit({ event, anchorEl });
    }

    isCountrySelected(country: string): boolean {
        return areSamePostmanCountry(this.selectedCountry(), country);
    }

    countryFlagUi(country: string): PostmanCountryFlagUi {
        return postmanCountryFlagUi(country);
    }

    countryShortCode(country: string): string {
        const iso = countryNameToIso(country);
        if (!iso || iso === 'world') return 'ALL';
        return iso.toUpperCase();
    }

    countryDisplayName(country: string): string {
        if (!country) return '';
        const worldKey = 'postman.flags.world';
        const translatedWorld = this._transloco.translate(worldKey);
        const worldLabel =
            translatedWorld && translatedWorld !== worldKey ? translatedWorld : 'Global';
        return formatPostmanCountryDisplayName(
            country,
            this._transloco.getActiveLang(),
            worldLabel
        );
    }

    categoryIcon(categoryName: string): string {
        return resolvePostmanCategoryIcon(categoryName);
    }

    readonly needsSubscriptionUpgrade = endpointNeedsSubscriptionUpgrade;

    methodBadgeClass(method: string): string {
        switch (method) {
            case 'GET':
                return 'bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-500/12 dark:text-emerald-400 dark:border-emerald-500/25';
            case 'POST':
                return 'bg-amber-50 text-amber-700 border-amber-200/80 dark:bg-amber-500/12 dark:text-amber-400 dark:border-amber-500/25';
            case 'PUT':
            case 'PATCH':
                return 'bg-blue-50 text-blue-700 border-blue-200/80 dark:bg-blue-500/12 dark:text-blue-400 dark:border-blue-500/25';
            case 'DELETE':
                return 'bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-500/12 dark:text-rose-400 dark:border-rose-500/25';
            default:
                return 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';
        }
    }

    isEmptySidebar(): boolean {
        if (this.postman.layoutLoading()) {
            return false;
        }
        return this.filteredEndpoints().length === 0;
    }

    toggleCategoryFilter(categoryName: string): void {
        this.selectedCategoryFilter.update((cur) => (cur === categoryName ? null : categoryName));
    }

    isCategoryOpen(categoryName: string): boolean {
        if (this.searchQuery().trim() || this.selectedCategoryFilter() === categoryName) {
            return true;
        }
        return !this.collapsedCategories().has(categoryName);
    }

    onCategoryDetailsToggle(categoryName: string, event: Event): void {
        if (this.searchQuery().trim()) return;
        const details = event.target as HTMLDetailsElement;
        this.collapsedCategories.update((set) => {
            const next = new Set(set);
            if (details.open) {
                next.delete(categoryName);
            } else {
                next.add(categoryName);
            }
            return next;
        });
    }

    toggleExpandCollapseAllCategories(): void {
        const shouldCollapse = this.allCategoriesExpanded();
        if (shouldCollapse) {
            this.collapsedCategories.set(
                new Set(this.visibleCategoryGroups().map((c) => c.name))
            );
        } else {
            this.collapsedCategories.set(new Set());
        }
    }

    toggleFolderCollapse(folderId: string): void {
        this.collapsedFolderIds.update((set) => {
            const newSet = new Set(set);
            if (newSet.has(folderId)) {
                newSet.delete(folderId);
            } else {
                newSet.add(folderId);
            }
            return newSet;
        });
    }

    select(endpoint: ApiEndpoint): void {
        this.postman.selectEndpoint(endpoint);
    }

    openNewRootFolder(): void {
        this._promptFolderName(
            'postman.sidebar.newFolderTitle',
            'postman.sidebar.folderName'
        ).subscribe((name) => {
            if (!name) return;
            this.postman.createFolder(name).subscribe({
                next: () => {
                    this.sidebarViewMode.set('folders');
                    this.postman.loadExplorerData();
                },
                error: (e) => console.error(e),
            });
        });
    }

    openNewSubfolder(parentId: string): void {
        this._promptFolderName(
            'postman.sidebar.newSubfolderTitle',
            'postman.sidebar.folderName'
        ).subscribe((name) => {
            if (!name) return;
            this.postman.createFolder(name, parentId).subscribe({
                next: () => this.postman.loadExplorerData(),
                error: (e) => console.error(e),
            });
        });
    }

    openRenameFolder(folder: PostmanFolderDto): void {
        const data: PostmanRenameFolderDialogData = { folder };
        this._dialog
            .open(PostmanRenameFolderDialogComponent, {
                data,
                width: '640px',
                maxWidth: '94vw',
                autoFocus: 'dialog',
                panelClass: 'postman-folder-dialog-shell',
            })
            .afterClosed()
            .subscribe((name) => {
                if (name === undefined) return;
                const trimmed = name.trim();
                if (!trimmed || trimmed === folder.name) return;
                this.postman.updateFolder(folder._id, { name: trimmed }).subscribe({
                    next: () => this.postman.loadExplorerData(),
                    error: (e) => console.error(e),
                });
            });
    }

    confirmDeleteFolder(payload: {
        folder: PostmanFolderDto;
        subtreeEndpointCount: number;
        directChildFolderCount: number;
    }): void {
        const data: PostmanDeleteFolderDialogData = {
            folderName: payload.folder.name,
            subtreeEndpointCount: payload.subtreeEndpointCount,
            directChildFolderCount: payload.directChildFolderCount,
        };
        this._dialog
            .open(PostmanDeleteFolderDialogComponent, {
                data,
                width: '640px',
                maxWidth: '94vw',
                autoFocus: 'dialog',
                panelClass: 'postman-folder-dialog-shell',
            })
            .afterClosed()
            .pipe(
                filter(
                    (r): r is { deleteEndpointLayouts: boolean } =>
                        r !== undefined && r !== null
                )
            )
            .subscribe((result) => {
                this.postman
                    .deleteFolder(payload.folder._id, {
                        deleteEndpointLayouts: result.deleteEndpointLayouts,
                    })
                    .subscribe({
                        next: () => this.postman.loadExplorerData(),
                        error: (e) => console.error(e),
                    });
            });
    }

    onToggleEndpointPin(endpoint: ApiEndpoint): void {
        this.postman.toggleEndpointPin(endpoint).subscribe({
            next: () => this.postman.loadExplorerData(),
            error: (error) => console.error(error),
        });
    }

    onMoveEndpoint(payload: { endpoint: ApiEndpoint; folderId: string | null }): void {
        const { endpoint, folderId } = payload;
        this.postman.upsertEndpointLayout(endpoint, { folder: folderId }).subscribe({
            next: () => this.postman.loadExplorerData(),
            error: (e) => console.error(e),
        });
    }

    openRenameEndpoint(endpoint: ApiEndpoint): void {
        const defaultTitle = this._defaultEndpointCatalogTitle(endpoint);
        const currentLabel = this._resolvedSidebarLabel(endpoint, defaultTitle);
        const data: PostmanRenameEndpointDialogData = {
            endpoint,
            defaultTitle,
            currentLabel,
        };
        this._dialog
            .open(PostmanRenameEndpointDialogComponent, {
                data,
                width: '640px',
                maxWidth: '94vw',
                autoFocus: 'dialog',
                panelClass: 'postman-rename-endpoint-dialog-shell',
            })
            .afterClosed()
            .subscribe((result) => {
                if (result === undefined) return;
                const trimmed = result;
                if (trimmed === (endpoint.layoutDisplayName ?? '').trim()) return;
                this.postman
                    .upsertEndpointLayout(endpoint, {
                        displayName: trimmed,
                        folder: endpoint.postmanFolderId ?? null,
                    })
                    .subscribe({
                        next: () => this.postman.loadExplorerData(),
                        error: (e) => console.error(e),
                    });
            });
    }

    endpointDisplayCopy(endpoint: ApiEndpoint) {
        return resolvePostmanEndpointCopy({
            endpoint,
            catalogTitle: this._defaultEndpointCatalogTitle(endpoint),
            catalogDescription: this._defaultEndpointCatalogDescription(endpoint),
            locale: this._transloco.getActiveLang(),
        });
    }

    endpointDisplayTitle(endpoint: ApiEndpoint): string {
        return this.endpointDisplayCopy(endpoint).title;
    }

    categoryDisplayTitle(categoryName: string): string {
        if (this.postman.explorerMode() !== 'smartcheck') {
            return categoryName;
        }
        this._activeLang();
        this._translationTick();
        return formatPostmanCategoryLabel(this._transloco, categoryName, this._activeLang());
    }

    private _defaultEndpointCatalogTitle(endpoint: ApiEndpoint): string {
        if (endpoint.code) {
            const copy = getAppFeatureCatalogCopy(this._transloco, endpoint.code);
            if (copy.title) return copy.title;
        }
        return localizedCatalogFallbackTitle(endpoint, this._transloco.getActiveLang());
    }

    private _resolvedSidebarLabel(endpoint: ApiEndpoint, defaultTitle: string): string {
        if (endpoint.layoutDisplayName?.trim()) {
            return endpoint.layoutDisplayName.trim();
        }
        return defaultTitle;
    }

    private _promptFolderName(titleKey: string, labelKey: string, initial = '') {
        const data: PostmanTextPromptData = {
            titleKey,
            labelKey,
            initialValue: initial,
            cancelKey: 'postman.sidebar.cancel',
            confirmKey: 'postman.sidebar.save',
        };
        return this._dialog
            .open(PostmanTextPromptDialogComponent, { data, width: '360px' })
            .afterClosed();
    }

    private _defaultEndpointCatalogDescription(endpoint: ApiEndpoint): string {
        if (endpoint.code) {
            const copy = getAppFeatureCatalogCopy(this._transloco, endpoint.code);
            if (copy.description) return copy.description;
        }
        return endpoint.description ?? '';
    }
}
