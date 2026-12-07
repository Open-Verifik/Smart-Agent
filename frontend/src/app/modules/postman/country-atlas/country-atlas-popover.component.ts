import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    computed,
    ElementRef,
    inject,
    input,
    output,
    signal,
    viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import {
    areSamePostmanCountry,
    canonicalPostmanCountryName,
    countryNameToIso,
    formatPostmanCountryDisplayName,
    normalizeCountryToken,
    postmanCountryFlagUi,
    PostmanCountryFlagUi,
} from '../postman-country.util';
import {
    POSTMAN_REGIONS,
    PostmanRegionId,
    resolvePostmanCountryRegion,
} from '../postman-region.util';

export interface PostmanCountryEntry {
    name: string;
    count: number;
}

@Component({
    selector: 'postman-country-atlas-popover',
    standalone: true,
    imports: [CommonModule, FormsModule, MatIconModule, MatTooltipModule, TranslocoPipe],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <div
            #popoverEl
            [id]="popoverId()"
            [attr.popover]="'auto'"
            class="postman-atlas"
            [class.postman-atlas--fallback-open]="fallbackOpen()"
            (beforetoggle)="onBeforeToggle($event)"
            (toggle)="onToggle($event)"
        >
            <!-- Search Input Header -->
            <div class="postman-atlas__search">
                <label [attr.for]="searchInputId()" class="sr-only">
                    {{ 'postman.flags.searchTrigger' | transloco }}
                </label>
                <mat-icon class="postman-atlas__search-icon" aria-hidden="true">search</mat-icon>
                <input
                    #searchInput
                    [id]="searchInputId()"
                    type="text"
                    autocomplete="off"
                    [ngModel]="searchQuery()"
                    (ngModelChange)="onSearchChange($event)"
                    (keydown)="onSearchKeydown($event)"
                    [placeholder]="'postman.flags.searchPlaceholder' | transloco"
                    class="postman-atlas__input"
                />
                @if (searchQuery()) {
                    <button
                        type="button"
                        class="postman-atlas__clear"
                        (click)="clearSearch()"
                        aria-label="Clear search"
                    >
                        <mat-icon aria-hidden="true">close</mat-icon>
                    </button>
                } @else {
                    <kbd class="postman-atlas__kbd" aria-hidden="true">ESC</kbd>
                }
            </div>

            <!-- Region Filter Tabs -->
            @if (availableRegions().length > 2) {
                <div
                    class="postman-atlas__regions"
                    role="group"
                    [attr.aria-label]="'postman.regions.filterAria' | transloco"
                >
                    @for (region of availableRegions(); track region.id) {
                        <button
                            type="button"
                            class="postman-atlas__region-btn"
                            [class.postman-atlas__region-btn--active]="activeRegion() === region.id"
                            [attr.aria-pressed]="activeRegion() === region.id"
                            (click)="selectRegion(region.id)"
                        >
                            <span>{{ regionLabel(region) }}</span>
                        </button>
                    }
                </div>
            }

            <!-- Scrollable Country Grid -->
            <div #listEl class="postman-atlas__body">
                @if (filteredCountries().length === 0) {
                    <div class="postman-atlas__empty">
                        {{
                            'postman.flags.noCountriesFound'
                                | transloco: { query: searchQuery() }
                        }}
                    </div>
                } @else {
                    @if (!searchQuery().trim() && activeRegion() === 'all' && pinnedCountries().length) {
                        <div class="postman-atlas__section-label">
                            {{ 'postman.flags.pinnedSection' | transloco }}
                        </div>
                        <div class="postman-atlas__grid">
                            @for (country of pinnedCountries(); track country.name) {
                                <ng-container
                                    *ngTemplateOutlet="
                                        atlasRow;
                                        context: {
                                            $implicit: country,
                                            pinned: true,
                                            active: activeItemName() === country.name,
                                        }
                                    "
                                />
                            }
                        </div>
                        <div class="postman-atlas__divider" aria-hidden="true"></div>
                        <div class="postman-atlas__section-label">
                            {{ 'postman.flags.allCountriesSection' | transloco }}
                            <span class="tabular-nums opacity-75">({{ unpinnedCountries().length }})</span>
                        </div>
                        <div class="postman-atlas__grid">
                            @for (country of unpinnedCountries(); track country.name) {
                                <ng-container
                                    *ngTemplateOutlet="
                                        atlasRow;
                                        context: {
                                            $implicit: country,
                                            pinned: false,
                                            active: activeItemName() === country.name,
                                        }
                                    "
                                />
                            }
                        </div>
                    } @else {
                        <div class="postman-atlas__grid">
                            @for (country of filteredCountries(); track country.name) {
                                <ng-container
                                    *ngTemplateOutlet="
                                        atlasRow;
                                        context: {
                                            $implicit: country,
                                            pinned: isPinned(country.name),
                                            active: activeItemName() === country.name,
                                        }
                                    "
                                />
                            }
                        </div>
                    }
                }
            </div>

            <!-- Quiet Status Footer -->
            <div class="postman-atlas__footer">
                <span>{{ 'postman.atlas.pinHint' | transloco }}</span>
                <span class="font-mono tabular-nums">
                    {{ filteredCountries().length }} / {{ countries().length }}
                </span>
            </div>
        </div>

        <ng-template #atlasRow let-country let-pinned="pinned" let-active="active">
            @let ui = flagUi(country.name);
            @let selected = isSelected(country.name);
            @let displayName = countryDisplayName(country.name);
            @let isoBadge = countryIsoBadge(country.name);
            @let regLabel = countryRegionLabel(country.name);
            <div
                class="postman-atlas__row"
                [class.postman-atlas__row--selected]="selected"
                [class.postman-atlas__row--active]="active"
                [attr.data-atlas-country]="country.name"
                (mouseenter)="activeItemName.set(country.name)"
            >
                <button
                    type="button"
                    class="postman-atlas__select"
                    [attr.aria-pressed]="selected"
                    (click)="onSelectCountry(country.name)"
                >
                    <span class="postman-atlas__flag">
                        @switch (ui.k) {
                            @case ('img') {
                                <img
                                    [src]="ui.src"
                                    alt=""
                                    width="20"
                                    height="20"
                                    decoding="async"
                                    loading="lazy"
                                />
                            }
                            @case ('globe') {
                                <mat-icon aria-hidden="true">public</mat-icon>
                            }
                            @case ('initials') {
                                <span class="postman-atlas__initials">{{ ui.text }}</span>
                            }
                        }
                    </span>
                    <span class="postman-atlas__meta">
                        <span class="postman-atlas__name">{{ displayName }}</span>
                        <span class="postman-atlas__sub">
                            {{ regLabel }}@if (isoBadge) { · <span class="font-mono">{{ isoBadge }}</span>}
                        </span>
                    </span>
                    <span class="postman-atlas__count">{{ country.count }}</span>
                </button>
                <button
                    type="button"
                    class="postman-atlas__pin"
                    [class.postman-atlas__pin--on]="pinned"
                    (click)="onTogglePin(country.name, $event)"
                    [attr.aria-label]="
                        (pinned ? 'postman.flags.unpin' : 'postman.flags.pin')
                            | transloco: { country: displayName }
                    "
                    [attr.aria-pressed]="pinned"
                    [matTooltip]="
                        (pinned ? 'postman.flags.unpin' : 'postman.flags.pin')
                            | transloco: { country: displayName }
                    "
                >
                    <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true">
                        <path
                            fill="currentColor"
                            d="M4 1.25h4a.75.75 0 0 1 .75.75v1.1c0 .85-.55 1.55-1.3 1.8l-.15.05v.45h.9L6.75 7.1v2.15L6 10.1l-.75-.85V7.1L3.8 5.4h.9v-.45l-.15-.05c-.75-.25-1.3-.95-1.3-1.8V2A.75.75 0 0 1 4 1.25z"
                        />
                    </svg>
                </button>
            </div>
        </ng-template>
    `,
    styles: [
        `
            @property --atlas-fade-start {
                syntax: '<length>';
                inherits: false;
                initial-value: 0px;
            }
            @property --atlas-fade-end {
                syntax: '<length>';
                inherits: false;
                initial-value: 0px;
            }

            :host {
                display: contents;
            }

            [popover].postman-atlas {
                width: min(34rem, calc(100vw - 1.5rem));
                max-height: min(30rem, calc(100dvh - 5rem));
                padding: 0;
                border: 1px solid rgb(226 232 240);
                border-radius: 0.75rem;
                background: #ffffff;
                color: rgb(15 23 42);
                box-shadow:
                    0 20px 40px -12px rgb(15 23 42 / 0.18),
                    0 4px 12px -2px rgb(15 23 42 / 0.08);
                overflow: hidden;
                transform-origin: top left;
            }

            @supports (position-area: block-end) {
                [popover].postman-atlas {
                    inset: auto;
                    margin: 0.35rem 0 0 0;
                    position-area: block-end span-inline-end;
                    position-try-fallbacks:
                        flip-block,
                        flip-inline,
                        flip-block flip-inline;
                }
            }

            [popover].postman-atlas:is(:popover-open, .\\:popover-open),
            .postman-atlas.postman-atlas--fallback-open {
                display: flex;
                flex-direction: column;
                animation: postman-atlas-fade 130ms ease-out both;
            }

            @media (prefers-reduced-motion: no-preference) {
                [popover].postman-atlas:is(:popover-open, .\\:popover-open),
                .postman-atlas.postman-atlas--fallback-open {
                    animation:
                        postman-atlas-grow 210ms linear(0, 0.5 18%, 1.03 42%, 1) both,
                        postman-atlas-fade 130ms ease-out both;
                }
            }

            @keyframes postman-atlas-grow {
                from {
                    scale: 0.96;
                }
            }

            @keyframes postman-atlas-fade {
                from {
                    opacity: 0;
                }
            }

            :host-context(.dark) [popover].postman-atlas {
                border-color: rgb(30 41 59);
                background: rgb(15 23 42);
                color: rgb(248 250 252);
                box-shadow:
                    0 20px 44px -8px rgb(0 0 0 / 0.55),
                    0 4px 12px -2px rgb(0 0 0 / 0.35);
            }

            .postman-atlas__search {
                display: flex;
                align-items: center;
                gap: 0.5rem;
                padding: 0.625rem 0.75rem;
                border-bottom: 1px solid rgb(226 232 240);
                background: rgb(248 250 252);
                flex-shrink: 0;
            }

            :host-context(.dark) .postman-atlas__search {
                border-bottom-color: rgb(30 41 59);
                background: rgb(15 23 42);
            }

            .postman-atlas__search-icon {
                width: 1rem;
                height: 1rem;
                font-size: 1rem;
                color: rgb(148 163 184);
                flex-shrink: 0;
            }

            .postman-atlas__input {
                flex: 1 1 auto;
                min-width: 0;
                border: none;
                background: transparent;
                padding: 0.1rem 0;
                font-size: 0.8125rem;
                color: inherit;
                outline: none;

                &::placeholder {
                    color: rgb(148 163 184);
                }
            }

            .postman-atlas__clear {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 1.35rem;
                height: 1.35rem;
                border: none;
                border-radius: 999px;
                background: rgb(226 232 240 / 0.75);
                color: rgb(71 85 105);
                cursor: pointer;
                flex-shrink: 0;

                &:hover {
                    background: rgb(203 213 225);
                    color: rgb(15 23 42);
                }

                &:focus-visible {
                    outline: 2px solid rgb(37 99 235);
                    outline-offset: 1px;
                }

                mat-icon {
                    width: 0.85rem;
                    height: 0.85rem;
                    font-size: 0.85rem;
                }
            }

            :host-context(.dark) .postman-atlas__clear {
                background: rgb(51 65 85);
                color: rgb(203 213 225);

                &:hover {
                    background: rgb(71 85 105);
                    color: white;
                }
            }

            .postman-atlas__kbd {
                flex-shrink: 0;
                padding: 0.125rem 0.375rem;
                border: 1px solid rgb(203 213 225);
                border-radius: 0.25rem;
                background: white;
                color: rgb(100 116 139);
                font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
                font-size: 0.625rem;
                font-weight: 600;
                line-height: 1.2;
            }

            :host-context(.dark) .postman-atlas__kbd {
                border-color: rgb(51 65 85);
                background: rgb(30 41 59);
                color: rgb(148 163 184);
            }

            .postman-atlas__regions {
                display: flex;
                align-items: center;
                gap: 0.25rem;
                padding: 0.45rem 0.75rem;
                border-bottom: 1px solid rgb(226 232 240);
                overflow-x: auto;
                scrollbar-width: none;
                flex-shrink: 0;
                --fade-size: 1.5rem;
                mask:
                    linear-gradient(black, black) no-clip subtract,
                    linear-gradient(to right, black, transparent) 0 0 / var(--atlas-fade-start) 100%
                        no-repeat no-clip,
                    linear-gradient(to left, black, transparent) 100% 0 / var(--atlas-fade-end) 100%
                        no-repeat no-clip;
                animation:
                    atlas-fade-start linear both,
                    atlas-fade-end linear both;
                animation-timeline: scroll(self inline);
                animation-range:
                    0 var(--fade-size),
                    calc(100% - var(--fade-size)) 100%;
            }

            .postman-atlas__regions::-webkit-scrollbar {
                display: none;
            }

            @keyframes atlas-fade-start {
                to {
                    --atlas-fade-start: var(--fade-size);
                }
            }

            @keyframes atlas-fade-end {
                from {
                    --atlas-fade-end: var(--fade-size);
                }
            }

            :host-context(.dark) .postman-atlas__regions {
                border-bottom-color: rgb(30 41 59);
            }

            .postman-atlas__region-btn {
                flex-shrink: 0;
                padding: 0.25rem 0.55rem;
                border: 1px solid transparent;
                border-radius: 0.375rem;
                background: transparent;
                color: rgb(100 116 139);
                font-size: 0.75rem;
                font-weight: 500;
                cursor: pointer;
                transition:
                    background-color 0.12s ease,
                    color 0.12s ease,
                    border-color 0.12s ease;

                &:hover {
                    color: rgb(15 23 42);
                    background: rgb(241 245 249);
                }

                &:focus-visible {
                    outline: 2px solid rgb(37 99 235);
                    outline-offset: 1px;
                }
            }

            .postman-atlas__region-btn--active {
                background: rgb(239 246 255);
                border-color: rgb(191 219 254);
                color: rgb(37 99 235);
                font-weight: 600;

                &:hover {
                    background: rgb(219 234 254 / 0.8);
                    color: rgb(29 78 216);
                }
            }

            :host-context(.dark) .postman-atlas__region-btn {
                color: rgb(148 163 184);

                &:hover {
                    color: rgb(248 250 252);
                    background: rgb(30 41 59);
                }
            }

            :host-context(.dark) .postman-atlas__region-btn--active {
                background: rgb(59 130 246 / 0.16);
                border-color: rgb(59 130 246 / 0.38);
                color: rgb(147 197 253);
            }

            .postman-atlas__body {
                flex: 1 1 auto;
                min-height: 0;
                overflow-y: auto;
                overscroll-behavior: contain;
                padding: 0.5rem 0.625rem;
                scrollbar-width: thin;
            }

            .postman-atlas__section-label {
                padding: 0.25rem 0.35rem 0.3rem;
                font-size: 0.65rem;
                font-weight: 700;
                letter-spacing: 0.05em;
                text-transform: uppercase;
                color: rgb(100 116 139);
            }

            :host-context(.dark) .postman-atlas__section-label {
                color: rgb(148 163 184);
            }

            .postman-atlas__grid {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 0.25rem;
            }

            @media (max-width: 520px) {
                .postman-atlas__grid {
                    grid-template-columns: 1fr;
                }
            }

            .postman-atlas__divider {
                height: 1px;
                margin: 0.5rem 0.25rem;
                background: rgb(226 232 240);
            }

            :host-context(.dark) .postman-atlas__divider {
                background: rgb(30 41 59);
            }

            .postman-atlas__empty {
                padding: 2rem 0.75rem;
                text-align: center;
                font-size: 0.8125rem;
                color: rgb(100 116 139);
            }

            .postman-atlas__row {
                display: flex;
                align-items: center;
                gap: 0.15rem;
                border: 1px solid transparent;
                border-radius: 0.5rem;
                padding-right: 0.25rem;
                transition:
                    background-color 0.1s ease,
                    border-color 0.1s ease;

                &:hover,
                &.postman-atlas__row--active {
                    background: rgb(241 245 249);
                }
            }

            .postman-atlas__row--selected {
                background: rgb(239 246 255);
                border-color: rgb(191 219 254);

                &:hover,
                &.postman-atlas__row--active {
                    background: rgb(219 234 254 / 0.75);
                }
            }

            :host-context(.dark) .postman-atlas__row {
                &:hover,
                &.postman-atlas__row--active {
                    background: rgb(30 41 59);
                }
            }

            :host-context(.dark) .postman-atlas__row--selected {
                background: rgb(59 130 246 / 0.14);
                border-color: rgb(59 130 246 / 0.36);

                &:hover,
                &.postman-atlas__row--active {
                    background: rgb(59 130 246 / 0.22);
                }
            }

            .postman-atlas__select {
                display: flex;
                flex: 1 1 auto;
                min-width: 0;
                align-items: center;
                gap: 0.55rem;
                padding: 0.425rem 0.5rem;
                border: none;
                background: transparent;
                color: inherit;
                text-align: left;
                cursor: pointer;
                border-radius: 0.45rem;

                &:focus-visible {
                    outline: 2px solid rgb(37 99 235);
                    outline-offset: -2px;
                }
            }

            .postman-atlas__flag {
                display: inline-flex;
                width: 1.25rem;
                height: 1.25rem;
                flex-shrink: 0;
                align-items: center;
                justify-content: center;

                img {
                    width: 1.25rem;
                    height: 1.25rem;
                    border-radius: 999px;
                    object-fit: cover;
                    box-shadow: inset 0 0 0 1px rgb(15 23 42 / 0.12);
                }

                mat-icon {
                    width: 1.125rem;
                    height: 1.125rem;
                    font-size: 1.125rem;
                    color: rgb(100 116 139);
                }
            }

            :host-context(.dark) .postman-atlas__flag mat-icon {
                color: rgb(148 163 184);
            }

            .postman-atlas__initials {
                font-size: 0.625rem;
                font-weight: 700;
                color: rgb(71 85 105);
            }

            :host-context(.dark) .postman-atlas__initials {
                color: rgb(203 213 225);
            }

            .postman-atlas__meta {
                display: flex;
                flex: 1 1 auto;
                min-width: 0;
                flex-direction: column;
                gap: 0.05rem;
            }

            .postman-atlas__name {
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
                font-size: 0.78rem;
                font-weight: 600;
                line-height: 1.25;
            }

            .postman-atlas__row--selected .postman-atlas__name {
                color: rgb(29 78 216);
            }

            :host-context(.dark) .postman-atlas__row--selected .postman-atlas__name {
                color: rgb(147 197 253);
            }

            .postman-atlas__sub {
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
                font-size: 0.675rem;
                color: rgb(100 116 139);
                line-height: 1.2;
            }

            :host-context(.dark) .postman-atlas__sub {
                color: rgb(148 163 184);
            }

            .postman-atlas__count {
                display: inline-flex;
                flex-shrink: 0;
                align-items: center;
                justify-content: center;
                min-width: 1.4rem;
                height: 1.2rem;
                padding: 0 0.35rem;
                border-radius: 0.3rem;
                background: rgb(241 245 249);
                color: rgb(71 85 105);
                font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
                font-size: 0.675rem;
                font-weight: 600;
                font-variant-numeric: tabular-nums;
            }

            :host-context(.dark) .postman-atlas__count {
                background: rgb(30 41 59);
                color: rgb(203 213 225);
            }

            .postman-atlas__pin {
                display: inline-flex;
                width: 1.55rem;
                height: 1.55rem;
                flex-shrink: 0;
                align-items: center;
                justify-content: center;
                border: 1px solid transparent;
                border-radius: 0.375rem;
                background: transparent;
                color: rgb(148 163 184);
                cursor: pointer;
                transition:
                    color 0.12s ease,
                    background-color 0.12s ease,
                    border-color 0.12s ease,
                    scale 0.12s ease-out;

                &:hover {
                    background: white;
                    border-color: rgb(226 232 240);
                    color: rgb(51 65 85);
                }

                &:active {
                    scale: 0.94;
                }

                &:focus-visible {
                    outline: 2px solid rgb(37 99 235);
                    outline-offset: 1px;
                }
            }

            .postman-atlas__pin--on {
                color: rgb(37 99 235);
            }

            :host-context(.dark) .postman-atlas__pin {
                &:hover {
                    background: rgb(15 23 42);
                    border-color: rgb(51 65 85);
                    color: rgb(226 232 240);
                }
            }

            :host-context(.dark) .postman-atlas__pin--on {
                color: rgb(96 165 250);
            }

            .postman-atlas__footer {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 0.5rem;
                padding: 0.45rem 0.75rem;
                border-top: 1px solid rgb(226 232 240);
                background: rgb(248 250 252);
                font-size: 0.7rem;
                color: rgb(100 116 139);
                flex-shrink: 0;
            }

            :host-context(.dark) .postman-atlas__footer {
                border-top-color: rgb(30 41 59);
                background: rgb(15 23 42);
                color: rgb(148 163 184);
            }
        `,
    ],
})
export class CountryAtlasPopoverComponent {
    private _transloco = inject(TranslocoService);
    private _activeLang = toSignal(this._transloco.langChanges$, {
        initialValue: this._transloco.getActiveLang(),
    });

    readonly countries = input<PostmanCountryEntry[]>([]);
    readonly selectedCountry = input<string | null>(null);
    readonly pinnedNames = input<string[]>([]);
    readonly popoverId = input<string>('postman-country-picker');
    readonly searchInputId = input<string>('postman-country-search-input');

    readonly selectCountry = output<string>();
    readonly togglePin = output<string>();
    readonly openStateChange = output<boolean>();

    readonly popoverEl = viewChild<ElementRef<HTMLElement>>('popoverEl');
    readonly searchInput = viewChild<ElementRef<HTMLInputElement>>('searchInput');
    readonly listEl = viewChild<ElementRef<HTMLElement>>('listEl');

    readonly searchQuery = signal('');
    readonly activeRegion = signal<PostmanRegionId>('all');
    readonly activeItemName = signal<string | null>(null);
    readonly isOpen = signal(false);
    readonly fallbackOpen = signal(false);

    private _lastAnchorEl: HTMLElement | null = null;

    readonly pinnedCountries = computed(() => {
        const byName = new Map(this.countries().map((c) => [c.name, c]));
        return this.pinnedNames().flatMap((name) => {
            const match = byName.get(name);
            return match ? [match] : [];
        });
    });

    readonly unpinnedCountries = computed(() => {
        const pinnedSet = new Set(this.pinnedNames());
        return this.countries().filter((c) => !pinnedSet.has(c.name));
    });

    readonly availableRegions = computed(() => {
        const present = new Set(this.countries().map((c) => resolvePostmanCountryRegion(c.name)));
        return POSTMAN_REGIONS.filter((r) => r.id === 'all' || present.has(r.id));
    });

    readonly filteredCountries = computed(() => {
        this._activeLang();
        const region = this.activeRegion();
        const rawQuery = this.searchQuery().trim();

        const regionFiltered =
            region === 'all'
                ? this.countries()
                : this.countries().filter((c) => resolvePostmanCountryRegion(c.name) === region);

        if (!rawQuery) {
            if (region === 'all') {
                return [...this.pinnedCountries(), ...this.unpinnedCountries()];
            }
            return regionFiltered;
        }

        const qToken = normalizeCountryToken(rawQuery);
        const qLower = rawQuery.toLowerCase();
        const scored: Array<{ country: PostmanCountryEntry; score: number }> = [];

        for (const country of regionFiltered) {
            const iso = (countryNameToIso(country.name) || '').toLowerCase();
            const displayName = this.countryDisplayName(country.name);
            const displayToken = normalizeCountryToken(displayName);
            const canonicalToken = normalizeCountryToken(country.name);
            const regionText = normalizeCountryToken(this.countryRegionLabel(country.name));

            let score = 0;
            if (iso === qLower || displayToken === qToken || canonicalToken === qToken) {
                score = 100;
            } else if (
                displayToken.startsWith(qToken) ||
                canonicalToken.startsWith(qToken) ||
                displayName.toLowerCase().startsWith(qLower)
            ) {
                score = 80;
            } else if (iso.startsWith(qLower) && qLower.length <= 2) {
                score = 70;
            } else if (
                displayToken.includes(qToken) ||
                canonicalToken.includes(qToken) ||
                iso.includes(qLower) ||
                regionText.includes(qToken)
            ) {
                score = 50;
            }

            if (score > 0) {
                scored.push({ country, score });
            }
        }

        return scored
            .sort((a, b) => {
                if (b.score !== a.score) return b.score - a.score;
                return this.countryDisplayName(a.country.name).localeCompare(
                    this.countryDisplayName(b.country.name),
                    this._transloco.getActiveLang() || 'en',
                    { sensitivity: 'base' }
                );
            })
            .map((entry) => entry.country);
    });

    toggle(anchorEl?: HTMLElement | null): void {
        if (anchorEl) {
            this._lastAnchorEl = anchorEl;
        }
        const el = this.popoverEl()?.nativeElement as
            | (HTMLElement & { togglePopover?: () => void })
            | undefined;
        if (el && typeof el.togglePopover === 'function') {
            el.togglePopover();
            return;
        }
        const nextOpen = !this.fallbackOpen();
        this.fallbackOpen.set(nextOpen);
        this.isOpen.set(nextOpen);
        this.openStateChange.emit(nextOpen);
        if (nextOpen) {
            this._positionFallback();
            this._initializeOnOpen();
        }
    }

    handleTriggerClick(event: MouseEvent, anchorEl: HTMLElement | null): void {
        this._lastAnchorEl = anchorEl;
        const el = this.popoverEl()?.nativeElement as
            | (HTMLElement & { showPopover?: () => void })
            | undefined;
        if (!el || typeof el.showPopover === 'function') {
            return;
        }
        event.preventDefault();
        event.stopPropagation();
        this.toggle(anchorEl);
    }

    close(): void {
        const el = this.popoverEl()?.nativeElement as
            | (HTMLElement & { hidePopover?: () => void })
            | undefined;
        if (el && typeof el.hidePopover === 'function') {
            try {
                if (el.matches(':popover-open')) {
                    el.hidePopover();
                }
            } catch {
                // Ignore if already closed
            }
        }
        this.fallbackOpen.set(false);
        this.isOpen.set(false);
        this.openStateChange.emit(false);
    }

    onBeforeToggle(event: Event): void {
        const toggleEvent = event as Event & { newState?: string };
        if (toggleEvent.newState !== 'open') return;
        this._positionFallback();
    }

    onToggle(event: Event): void {
        const toggleEvent = event as Event & { newState?: string };
        const open = toggleEvent.newState === 'open';
        this.isOpen.set(open);
        this.openStateChange.emit(open);
        if (!open) {
            this.fallbackOpen.set(false);
            return;
        }
        this._initializeOnOpen();
    }

    selectRegion(region: PostmanRegionId): void {
        this.activeRegion.set(region);
        this.activeItemName.set(this.filteredCountries()[0]?.name ?? null);
    }

    onSearchChange(query: string): void {
        this.searchQuery.set(query);
        this.activeItemName.set(this.filteredCountries()[0]?.name ?? null);
    }

    clearSearch(): void {
        this.searchQuery.set('');
        const selected = this.selectedCountry();
        const match =
            this.filteredCountries().find((c) => areSamePostmanCountry(c.name, selected))?.name ??
            this.filteredCountries()[0]?.name ??
            null;
        this.activeItemName.set(match);
        this.searchInput()?.nativeElement.focus();
    }

    onSelectCountry(name: string): void {
        this.selectCountry.emit(name);
        this.close();
    }

    onTogglePin(name: string, event: Event): void {
        event.stopPropagation();
        event.preventDefault();
        this.togglePin.emit(name);
    }

    onSearchKeydown(event: KeyboardEvent): void {
        const list = this.filteredCountries();
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            if (!list.length) return;
            const current = this.activeItemName();
            const currentIdx = list.findIndex((c) => c.name === current);
            const delta = event.key === 'ArrowDown' ? 1 : -1;
            const nextIdx =
                currentIdx < 0
                    ? delta > 0
                        ? 0
                        : list.length - 1
                    : (currentIdx + delta + list.length) % list.length;
            const nextName = list[nextIdx].name;
            this.activeItemName.set(nextName);
            this._scrollRowIntoView(nextName);
            return;
        }
        if (event.key === 'Enter') {
            event.preventDefault();
            const active =
                list.find((c) => c.name === this.activeItemName()) ?? list[0] ?? null;
            if (active) {
                this.onSelectCountry(active.name);
            }
            return;
        }
        if (event.key === 'Escape') {
            this.close();
        }
    }

    isSelected(country: string): boolean {
        return areSamePostmanCountry(this.selectedCountry(), country);
    }

    isPinned(country: string): boolean {
        const canonical = canonicalPostmanCountryName(country) || country;
        return this.pinnedNames().includes(canonical);
    }

    flagUi(country: string): PostmanCountryFlagUi {
        return postmanCountryFlagUi(country);
    }

    countryIsoBadge(country: string): string {
        const iso = countryNameToIso(country);
        if (!iso || iso === 'world') return '';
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

    regionLabel(region: (typeof POSTMAN_REGIONS)[number]): string {
        const translated = this._transloco.translate(region.i18nKey);
        return translated && translated !== region.i18nKey ? translated : region.fallbackLabel;
    }

    countryRegionLabel(country: string): string {
        const regionId = resolvePostmanCountryRegion(country);
        const meta = POSTMAN_REGIONS.find((r) => r.id === regionId);
        return meta ? this.regionLabel(meta) : '';
    }

    private _initializeOnOpen(): void {
        this.searchQuery.set('');
        this.activeRegion.set('all');
        const selected = this.selectedCountry();
        const list = this.filteredCountries();
        const match =
            list.find((c) => areSamePostmanCountry(c.name, selected))?.name ??
            list[0]?.name ??
            null;
        this.activeItemName.set(match);
        queueMicrotask(() => {
            requestAnimationFrame(() => {
                this.searchInput()?.nativeElement.focus();
                if (match) {
                    this._scrollRowIntoView(match);
                }
            });
        });
    }

    private _scrollRowIntoView(name: string): void {
        const container = this.listEl()?.nativeElement;
        if (!container) return;
        const row = Array.from(
            container.querySelectorAll<HTMLElement>('[data-atlas-country]')
        ).find((el) => el.dataset.atlasCountry === name);
        if (!row || typeof row.scrollIntoView !== 'function') return;
        row.scrollIntoView({
            block: 'nearest',
            inline: 'nearest',
            container: 'nearest',
        } as ScrollIntoViewOptions);
    }

    private _positionFallback(): void {
        if (typeof window === 'undefined' || typeof CSS === 'undefined') return;
        if (CSS.supports('position-area: block-end')) return;
        const popover = this.popoverEl()?.nativeElement;
        const trigger =
            this._lastAnchorEl ??
            document.querySelector<HTMLElement>(`[popovertarget="${this.popoverId()}"]`);
        if (!trigger || !popover) return;
        const rect = trigger.getBoundingClientRect();
        const popoverWidth = Math.min(544, window.innerWidth - 24);
        const maxLeft = Math.max(8, window.innerWidth - popoverWidth - 8);
        const left = Math.max(8, Math.min(Math.round(rect.left), maxLeft));
        const top = Math.round(rect.bottom + 6);
        popover.style.position = 'fixed';
        popover.style.inset = 'auto';
        popover.style.margin = '0';
        popover.style.top = `${top}px`;
        popover.style.left = `${left}px`;
        popover.style.zIndex = '70';
    }
}
