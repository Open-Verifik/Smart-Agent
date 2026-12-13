import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { SeasonalThemeService } from 'app/core/appearance/seasonal-theme.service';
import {
    formatPostmanCountryDisplayName,
    postmanCountryFlagUi,
    PostmanCountryFlagUi,
} from '../postman-country.util';
import {
    getAppFeatureCatalogCopy,
    localizedCatalogFallbackTitle,
    resolvePostmanEndpointCopy,
} from '../postman-endpoint-copy.util';
import type { PostmanExplorerMode } from '../postman-explorer-scope.util';
import { ApiEndpoint } from '../postman.types';

@Component({
    selector: 'postman-workbench-bar',
    standalone: true,
    imports: [CommonModule, MatButtonModule, MatIconModule, MatTooltipModule, TranslocoPipe],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <header
            class="postman-workbench-bar relative flex h-11 min-w-0 flex-shrink-0 items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/90 px-2 dark:border-slate-800 dark:bg-slate-950/70 sm:px-3"
            [class.postman-workbench-bar--seasonal]="seasonalTheme.isHolidaySeason()"
        >
            <!-- Left: Mobile menu + Open Endpoint Tabs (or quiet country breadcrumb) -->
            <div class="flex min-w-0 flex-1 items-center gap-1.5 h-full">
                @if (isMobile()) {
                    <button
                        type="button"
                        class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                        (click)="openMobileSidebar.emit()"
                        [matTooltip]="'postman.sidebar.title' | transloco"
                        [attr.aria-label]="'postman.sidebar.title' | transloco"
                        [attr.aria-expanded]="mobileSidebarOpen()"
                    >
                        <mat-icon class="!h-[18px] !w-[18px] !text-[18px]" aria-hidden="true"
                            >menu</mat-icon
                        >
                    </button>
                }

                @if (openTabs().length > 0) {
                    <nav
                        class="postman-tabs-strip flex h-full min-w-0 flex-1 items-end gap-0.5"
                        [attr.aria-label]="'postman.workbench.openTabs' | transloco"
                    >
                        @for (tab of openTabs(); track tab.code || tab.id) {
                            @let isActive = isActiveTab(tab);
                            <div
                                class="group relative flex h-full max-w-[215px] shrink-0 items-center border-b-2 transition-colors"
                                [ngClass]="
                                    isActive
                                        ? 'border-blue-600 bg-white dark:border-blue-400 dark:bg-slate-900'
                                        : 'border-transparent hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
                                "
                            >
                                <button
                                    type="button"
                                    class="flex h-full min-w-0 flex-1 items-center gap-1.5 px-2.5 text-left text-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600"
                                    [class.pr-7]="openTabs().length > 1"
                                    [class.font-semibold]="isActive"
                                    [class.text-slate-900]="isActive"
                                    [class.dark:text-slate-100]="isActive"
                                    [class.font-medium]="!isActive"
                                    [class.text-slate-500]="!isActive"
                                    [class.dark:text-slate-400]="!isActive"
                                    [attr.aria-current]="isActive ? 'page' : null"
                                    [matTooltip]="tabTitle(tab)"
                                    (click)="selectTab.emit(tab)"
                                >
                                    <span
                                        class="shrink-0 font-mono text-[10px] font-bold tracking-tight"
                                        [ngClass]="{
                                            'text-emerald-600 dark:text-emerald-400':
                                                tab.method === 'GET',
                                            'text-amber-600 dark:text-amber-400':
                                                tab.method === 'POST',
                                            'text-blue-600 dark:text-blue-400':
                                                tab.method === 'PUT' || tab.method === 'PATCH',
                                            'text-rose-600 dark:text-rose-400':
                                                tab.method === 'DELETE',
                                        }"
                                    >
                                        {{ tab.method }}
                                    </span>
                                    <span class="min-w-0 truncate">{{ tabTitle(tab) }}</span>
                                </button>
                                @if (openTabs().length > 1) {
                                    <button
                                        type="button"
                                        class="postman-tab-close absolute right-1 inline-flex h-5 w-5 items-center justify-center rounded text-slate-400 transition-opacity hover:bg-slate-200 hover:text-slate-700 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:hover:bg-slate-700 dark:hover:text-slate-200"
                                        [class.opacity-100]="isActive"
                                        [class.opacity-0]="!isActive"
                                        [class.group-hover:opacity-100]="!isActive"
                                        [attr.aria-label]="
                                            ('postman.workbench.closeTab' | transloco) +
                                            ' ' +
                                            tabTitle(tab)
                                        "
                                        (click)="onCloseTab(tab, $event)"
                                    >
                                        <mat-icon
                                            class="!h-3.5 !w-3.5 !text-[14px]"
                                            aria-hidden="true"
                                            >close</mat-icon
                                        >
                                    </button>
                                }
                            </div>
                        }
                    </nav>
                } @else if (explorerMode() !== 'smartcheck') {
                    <div class="flex min-w-0 items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                        <mat-icon
                            class="!h-4 !w-4 !text-[16px] text-indigo-600 dark:text-sky-400"
                            aria-hidden="true"
                            >{{ explorerMode() === 'human-id' ? 'fingerprint' : 'verified_user' }}</mat-icon
                        >
                        <span class="truncate font-semibold text-slate-800 dark:text-slate-100">
                            {{
                                explorerMode() === 'human-id'
                                    ? 'HumanID API Explorer'
                                    : 'SmartEnroll & Biometrics API Explorer'
                            }}
                        </span>
                    </div>
                } @else if (selectedCountry()) {
                    @let flag = countryFlag(selectedCountry()!);
                    <div class="flex min-w-0 items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        @if (flag.k === 'img') {
                            <img
                                [src]="flag.src"
                                alt=""
                                width="16"
                                height="16"
                                class="h-4 w-4 rounded-full object-cover ring-1 ring-black/10 dark:ring-white/15"
                            />
                        } @else if (flag.k === 'globe') {
                            <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">public</mat-icon>
                        }
                        <span class="truncate font-medium text-slate-700 dark:text-slate-200">
                            {{ countryDisplayName(selectedCountry()!) }}
                        </span>
                    </div>
                }
            </div>

            <!-- Right: Holiday snow + Guide + Environment pill + CREDITS|x402 (+?) + Split layout toggle -->
            <div class="flex flex-shrink-0 items-center gap-1.5 sm:gap-2">
                @if (seasonalTheme.isHolidaySeason()) {
                    <button
                        type="button"
                        (click)="seasonalTheme.toggleSnow()"
                        [matTooltip]="'seasonal.snowToggle' | transloco"
                        [attr.aria-label]="'seasonal.snowToggle' | transloco"
                        [attr.aria-pressed]="seasonalTheme.snowEnabled()"
                        class="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 transition-colors hover:border-sky-300 hover:text-slate-900 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-700 dark:hover:text-white"
                    >
                        <mat-icon
                            class="!h-3.5 !w-3.5 !text-[14px] text-sky-500 dark:text-sky-400"
                            aria-hidden="true"
                            >ac_unit</mat-icon
                        >
                        <span class="hidden lg:inline">{{
                            'seasonal.snowToggle' | transloco
                        }}</span>
                        <span
                            class="rounded bg-sky-500/15 px-1 text-[9.5px] font-bold text-sky-600 dark:text-sky-400"
                            aria-hidden="true"
                        >
                            {{
                                (seasonalTheme.snowEnabled()
                                    ? 'seasonal.snowOn'
                                    : 'seasonal.snowOff'
                                ) | transloco
                            }}
                        </span>
                    </button>
                }

                <!-- Interactive ? Guide Tour Trigger -->
                <button
                    type="button"
                    (click)="startTour.emit()"
                    [matTooltip]="'postman.tour.triggerTooltip' | transloco"
                    class="relative inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:text-white"
                >
                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" aria-hidden="true"
                        >help_outline</mat-icon
                    >
                    <span class="hidden sm:inline">{{ 'postman.tour.guideButton' | transloco }}</span>
                    @if (!tourSeen()) {
                        <span
                            class="postman-guide-dot h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400"
                            aria-hidden="true"
                        ></span>
                    }
                </button>

                @if (isAuthenticated()) {
                    <button
                        type="button"
                        [attr.popovertarget]="sandboxPopoverId"
                        class="hidden cursor-pointer items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-medium transition-colors active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 sm:inline-flex"
                        [ngClass]="
                            isSandbox()
                                ? 'border-amber-200 bg-amber-50 text-amber-700 hover:border-amber-300 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300'
                                : 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:border-emerald-300 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300'
                        "
                        [attr.aria-label]="
                            (isSandbox()
                                ? 'postman.workbench.sandboxTooltip'
                                : 'postman.workbench.productionTooltip'
                            ) | transloco
                        "
                    >
                        <span
                            class="h-1.5 w-1.5 rounded-full"
                            [ngClass]="
                                isSandbox()
                                    ? 'bg-amber-500 dark:bg-amber-400'
                                    : 'bg-emerald-500 dark:bg-emerald-400'
                            "
                            aria-hidden="true"
                        ></span>
                        <span>
                            {{
                                (isSandbox()
                                    ? 'postman.workbench.sandbox'
                                    : 'postman.workbench.production'
                                ) | transloco
                            }}
                        </span>
                    </button>

                    <!-- Plain-English Sandbox / Production Toggletip -->
                    <div
                        [id]="sandboxPopoverId"
                        [attr.popover]="'auto'"
                        class="postman-help-popover"
                    >
                        <div
                            class="border-b border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-900 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-100"
                        >
                            {{
                                (isSandbox()
                                    ? 'postman.help.sandboxTitle'
                                    : 'postman.help.productionTitle'
                                ) | transloco
                            }}
                        </div>
                        <div
                            class="space-y-1.5 p-3.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300"
                        >
                            <p>
                                {{
                                    (isSandbox()
                                        ? 'postman.help.sandboxBody'
                                        : 'postman.help.productionBody'
                                    ) | transloco
                                }}
                            </p>
                        </div>
                    </div>
                }

                <!-- Payment Method Toggle (CREDITS | x402) + Plain-English ? Toggletip -->
                <div class="flex items-center gap-0.5">
                    <div
                        class="flex items-center rounded-md border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-900"
                        role="group"
                        aria-label="Payment method"
                    >
                        <button
                            type="button"
                            class="rounded px-2 py-1 text-[11px] font-semibold tracking-wide transition-all active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                            [ngClass]="
                                paymentMethod() === 'credits'
                                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                            "
                            [attr.aria-pressed]="paymentMethod() === 'credits'"
                            (click)="paymentMethodChange.emit('credits')"
                            [matTooltip]="'postman.help.creditsShortTooltip' | transloco"
                        >
                            CREDITS
                        </button>
                        <button
                            type="button"
                            class="rounded px-2 py-1 text-[11px] font-semibold tracking-wide transition-all active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                            [ngClass]="
                                paymentMethod() === 'x402'
                                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                            "
                            [attr.aria-pressed]="paymentMethod() === 'x402'"
                            (click)="paymentMethodChange.emit('x402')"
                            [matTooltip]="'postman.help.x402ShortTooltip' | transloco"
                        >
                            x402
                        </button>
                    </div>

                    <button
                        type="button"
                        [attr.popovertarget]="billingPopoverId"
                        [attr.aria-label]="'postman.help.billingTitle' | transloco"
                        [matTooltip]="'postman.help.billingTitle' | transloco"
                        class="hidden h-6 w-6 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:hover:bg-slate-800 dark:hover:text-slate-200 sm:inline-flex"
                    >
                        <mat-icon class="!h-3.5 !w-3.5 !text-[15px]" aria-hidden="true"
                            >help_outline</mat-icon
                        >
                    </button>

                    <!-- Plain-English Billing Toggletip -->
                    <div
                        [id]="billingPopoverId"
                        [attr.popover]="'auto'"
                        class="postman-help-popover"
                    >
                        <div
                            class="border-b border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-900 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-100"
                        >
                            {{ 'postman.help.billingTitle' | transloco }}
                        </div>
                        <div class="space-y-2.5 p-3.5 text-xs leading-relaxed">
                            <div>
                                <div class="flex items-center gap-1.5 font-semibold text-slate-900 dark:text-slate-100">
                                    <span>CREDITS</span>
                                    <span
                                        class="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300"
                                    >
                                        {{ 'postman.help.recommended' | transloco }}
                                    </span>
                                </div>
                                <p class="mt-0.5 text-slate-600 dark:text-slate-300">
                                    {{ 'postman.help.creditsBody' | transloco }}
                                </p>
                            </div>
                            <div class="border-t border-slate-200 pt-2.5 dark:border-slate-800">
                                <div class="font-semibold text-slate-900 dark:text-slate-100">
                                    x402
                                </div>
                                <p class="mt-0.5 text-slate-600 dark:text-slate-300">
                                    {{ 'postman.help.x402Body' | transloco }}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Layout Toggles (desktop only) -->
                @if (!isMobile()) {
                    <div
                        class="flex items-center rounded-md border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-900"
                        role="group"
                        aria-label="Split layout"
                    >
                        <button
                            type="button"
                            class="inline-flex h-6 w-7 items-center justify-center rounded transition-all active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                            [class.bg-slate-100]="layout() === 'horizontal'"
                            [class.text-slate-900]="layout() === 'horizontal'"
                            [class.dark:bg-slate-800]="layout() === 'horizontal'"
                            [class.dark:text-white]="layout() === 'horizontal'"
                            [class.text-slate-400]="layout() !== 'horizontal'"
                            [class.hover:text-slate-700]="layout() !== 'horizontal'"
                            [class.dark:hover:text-slate-200]="layout() !== 'horizontal'"
                            [attr.aria-pressed]="layout() === 'horizontal'"
                            [attr.aria-label]="'postman.layout.splitVertical' | transloco"
                            (click)="layoutChange.emit('horizontal')"
                            [matTooltip]="'postman.layout.splitVertical' | transloco"
                        >
                            <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true"
                                >view_column</mat-icon
                            >
                        </button>
                        <button
                            type="button"
                            class="inline-flex h-6 w-7 items-center justify-center rounded transition-all active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                            [class.bg-slate-100]="layout() === 'vertical'"
                            [class.text-slate-900]="layout() === 'vertical'"
                            [class.dark:bg-slate-800]="layout() === 'vertical'"
                            [class.dark:text-white]="layout() === 'vertical'"
                            [class.text-slate-400]="layout() !== 'vertical'"
                            [class.hover:text-slate-700]="layout() !== 'vertical'"
                            [class.dark:hover:text-slate-200]="layout() !== 'vertical'"
                            [attr.aria-pressed]="layout() === 'vertical'"
                            [attr.aria-label]="'postman.layout.splitHorizontal' | transloco"
                            (click)="layoutChange.emit('vertical')"
                            [matTooltip]="'postman.layout.splitHorizontal' | transloco"
                        >
                            <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true"
                                >view_stream</mat-icon
                            >
                        </button>
                    </div>
                }
            </div>
        </header>
    `,
    styles: [
        `
            @property --tab-fade-start {
                syntax: '<length>';
                inherits: false;
                initial-value: 0px;
            }
            @property --tab-fade-end {
                syntax: '<length>';
                inherits: false;
                initial-value: 0px;
            }

            :host {
                display: block;
                flex-shrink: 0;
            }

            .postman-workbench-bar--seasonal::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                height: 2px;
                pointer-events: none;
                background: linear-gradient(
                    90deg,
                    rgba(38, 66, 255, 0.25) 0%,
                    rgba(56, 189, 248, 0.62) 50%,
                    rgba(38, 66, 255, 0.22) 100%
                );
            }

            :host-context(.dark) .postman-workbench-bar--seasonal::before {
                background: linear-gradient(
                    90deg,
                    rgba(59, 130, 246, 0.28) 0%,
                    rgba(186, 230, 253, 0.65) 50%,
                    rgba(56, 189, 248, 0.35) 100%
                );
            }

            .postman-tabs-strip {
                overflow-x: auto;
                scrollbar-width: none;
                --fade-size: 1.5rem;
                mask:
                    linear-gradient(black, black) no-clip subtract,
                    linear-gradient(to right, black, transparent) 0 0 / var(--tab-fade-start) 100%
                        no-repeat no-clip,
                    linear-gradient(to left, black, transparent) 100% 0 / var(--tab-fade-end) 100%
                        no-repeat no-clip;
                animation:
                    wb-tab-fade-start linear both,
                    wb-tab-fade-end linear both;
                animation-timeline: scroll(self inline);
                animation-range:
                    0 var(--fade-size),
                    calc(100% - var(--fade-size)) 100%;
            }

            .postman-tabs-strip::-webkit-scrollbar {
                display: none;
            }

            @keyframes wb-tab-fade-start {
                to {
                    --tab-fade-start: var(--fade-size);
                }
            }

            @keyframes wb-tab-fade-end {
                from {
                    --tab-fade-end: var(--fade-size);
                }
            }

            @media (hover: none) {
                .postman-tab-close {
                    opacity: 1 !important;
                }
            }

            [popover].postman-help-popover {
                width: min(21rem, calc(100vw - 1.5rem));
                padding: 0;
                border: 1px solid rgb(226 232 240);
                border-radius: 0.75rem;
                background: #ffffff;
                color: rgb(15 23 42);
                box-shadow:
                    0 16px 36px -8px rgb(15 23 42 / 0.18),
                    0 4px 12px -2px rgb(15 23 42 / 0.08);
                overflow: hidden;
            }

            :host-context(.dark) [popover].postman-help-popover {
                border-color: rgb(30 41 59);
                background: rgb(15 23 42);
                color: rgb(248 250 252);
                box-shadow:
                    0 20px 44px -8px rgb(0 0 0 / 0.5),
                    0 4px 12px -2px rgb(0 0 0 / 0.35);
            }

            @supports (position-area: block-end) {
                [popover].postman-help-popover {
                    inset: auto;
                    margin: 0.35rem 0 0 0;
                    position-area: block-end span-inline-start;
                    position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline;
                }
            }

            [popover].postman-help-popover:is(:popover-open, .\\:popover-open) {
                display: block;
                animation: postman-help-in 140ms ease-out both;
            }

            @keyframes postman-help-in {
                from {
                    opacity: 0;
                    scale: 0.96;
                }
            }

            @media (prefers-reduced-motion: no-preference) {
                .postman-guide-dot {
                    animation: postman-guide-pulse 2.2s ease-in-out infinite;
                }
            }

            @keyframes postman-guide-pulse {
                0%,
                100% {
                    opacity: 1;
                    transform: scale(1);
                }
                50% {
                    opacity: 0.4;
                    transform: scale(0.85);
                }
            }
        `,
    ],
})
export class PostmanWorkbenchBarComponent {
    private _transloco = inject(TranslocoService);
    readonly seasonalTheme = inject(SeasonalThemeService);
    private _activeLang = toSignal(this._transloco.langChanges$, {
        initialValue: this._transloco.getActiveLang(),
    });

    readonly isMobile = input(false);
    readonly mobileSidebarOpen = input(false);
    readonly openTabs = input<ApiEndpoint[]>([]);
    readonly activeEndpoint = input<ApiEndpoint | null>(null);
    readonly paymentMethod = input<'credits' | 'x402'>('credits');
    readonly layout = input<'horizontal' | 'vertical'>('horizontal');
    readonly isSandbox = input(false);
    readonly isAuthenticated = input(false);
    readonly selectedCountry = input<string | null>(null);
    readonly explorerMode = input<PostmanExplorerMode>('smartcheck');
    readonly tourSeen = input(false);

    readonly openMobileSidebar = output<void>();
    readonly selectTab = output<ApiEndpoint>();
    readonly closeTab = output<ApiEndpoint>();
    readonly paymentMethodChange = output<'credits' | 'x402'>();
    readonly layoutChange = output<'horizontal' | 'vertical'>();
    readonly startTour = output<void>();

    readonly billingPopoverId = 'postman-billing-help-popover';
    readonly sandboxPopoverId = 'postman-sandbox-help-popover';

    isActiveTab(tab: ApiEndpoint): boolean {
        const active = this.activeEndpoint();
        if (!active) return false;
        if (tab.code && active.code) return tab.code === active.code;
        return tab.id === active.id;
    }

    onCloseTab(tab: ApiEndpoint, event: Event): void {
        event.stopPropagation();
        this.closeTab.emit(tab);
    }

    tabTitle(endpoint: ApiEndpoint): string {
        this._activeLang();
        const catalogCopy = endpoint.code
            ? getAppFeatureCatalogCopy(this._transloco, endpoint.code)
            : {};
        return resolvePostmanEndpointCopy({
            endpoint,
            catalogTitle:
                catalogCopy.title ??
                localizedCatalogFallbackTitle(endpoint, this._transloco.getActiveLang()),
            catalogDescription: catalogCopy.description ?? endpoint.description ?? '',
            locale: this._transloco.getActiveLang(),
        }).title;
    }

    countryFlag(country: string): PostmanCountryFlagUi {
        return postmanCountryFlagUi(country);
    }

    countryDisplayName(country: string): string {
        this._activeLang();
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
}
