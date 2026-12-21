import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import {
    ChangeDetectorRef,
    Component,
    ElementRef,
    HostListener,
    computed,
    effect,
    inject,
    output,
    signal,
    untracked,
    viewChild,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { RouterLink } from '@angular/router';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslocoService } from '@jsverse/transloco';
import { AccountEnvironmentService } from 'app/core/account/account-environment.service';
import { UserService } from 'app/core/user/user.service';
import { AgentWalletService } from '../../chat/services/agent-wallet.service';
import {
    ClientSubscription,
    SubscriptionPlan,
} from '../../subscription-plans/subscription-plan.types';
import { SubscriptionService } from '../../subscription-plans/subscription.service';
import { PostmanService } from '../postman.service';
import {
    EXPLORER_QUICK_STARTS,
    QuickStartCard,
    findQuickStartEndpoint,
} from '../postman-explorer-scope.util';
import { ApiEndpoint } from '../postman.types';
import {
    clearMexicoLicenseInputMode,
    MexicoLicenseInputMode,
    mexicoLicenseGroupIsInactive as isMexicoLicenseGroupInactiveUtil,
    prepareMexicoLicenseEndpoint,
    resolveMexicoLicenseUi,
    setMexicoLicenseCedulaNumber,
    setMexicoLicenseCurpNumber,
} from '../postman-mexico-license-input.util';
import {
    canDeletePostmanParamRow,
    endpointShowsGroupedRequestGuidance,
    getPostmanDependencyGuidanceKind,
    filterVisibleXorDocumentRows,
    getPostmanRequestValidationIssues,
    getPostmanXorParamLayout,
    getRequiredFieldKeysForXorOption,
    isParamRequiredInPostmanUi,
    isPostmanRequestValid,
    PostmanParamRowRef,
    PostmanValidationIssue,
    PostmanXorOptionMode,
} from '../postman-request-validation';
import { buildPostmanEffectiveUrl } from '../postman-url.util';
import { endpointMatchesCountryFilter } from '../postman-catalog.util';
import {
    countryNameToIso,
    formatPostmanCountryDisplayName,
    postmanCountryFlagUi,
} from '../postman-country.util';
import { resolvePostmanCategoryIcon } from '../postman-region.util';
import { buildSafePostmanCurl } from '../postman-share.util';
import {
    applyPostmanSandboxParamDefaults,
    getPostmanSandboxConfig,
    getPostmanSandboxDefaultDocumentType,
    getPostmanSandboxI18nKey,
    getPostmanSandboxProfilePickerValue,
    getPostmanSandboxProfiles,
    getPostmanSandboxShowProfileMeta,
    isPostmanSandboxEndpoint,
} from '../sandbox';
import {
    formatPostmanSandboxProfileLabel,
    getPostmanSandboxProfileKey,
} from '../sandbox/sandbox-error-profiles';
import { distinctUntilChanged, filter, map, skip } from 'rxjs';
import { AboutEndpointComponent } from './about-endpoint.component';
import { PostmanSubscriptionLockCardComponent } from '../subscription-lock/postman-subscription-lock-card.component';
import {
    clientHasActivePaidSubscription,
    endpointNeedsSubscriptionUpgrade,
} from '../postman-subscription-access.util';
import { PostmanEndpointLabelComponent } from '../postman-endpoint-label.component';
import { formatPostmanCategoryLabel } from '../postman-category.util';
import {
    getAppFeatureCatalogCopy,
    localizedCatalogFallbackTitle,
    resolvePostmanEndpointCopy,
} from '../postman-endpoint-copy.util';
import {
    COLOMBIA_CEDULA_SLA_URL,
    hasDynamicQueryPriceRange,
    isSanctionsDocumentBilledEndpoint,
} from '../postman-billing.util';

import { TranslocoPipe } from '@jsverse/transloco';
import { isClientVisibleBatchDependencyField } from '../../smart-batch/smart-batch-dependency.constants';
import { getHumanAuthnDemoRoute } from '../human-authn-postman.catalog';
import { syncPostmanIncludeCostParam } from '../postman-include-cost.util';
import {
    filterPostmanSexoEnumOptions,
    getPostmanSexoLabelKey,
    normalizePostmanSexoValue,
} from '../postman-sexo.util';
import {
    isPostmanDateParam,
    isPostmanFutureDateRestricted,
    pickerValueToWireDate,
    sanitizePostmanDateTextInput,
    todayLocalIsoDate,
    wireDateToPickerValue,
} from '../postman-date-format.util';

export interface ParamDescriptionToken {
    kind: 'plain' | 'bold' | 'code';
    text: string;
}

/**
 * Safely splits simple inline markdown (`**bold**` and `` `code` ``) for template rendering.
 */
function parseInlineParamDescription(raw: string): ParamDescriptionToken[] {
    if (!raw) return [];
    const tokens: ParamDescriptionToken[] = [];
    const regex = /(\*\*[^*]+\*\*|`[^`]+`)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(raw)) !== null) {
        if (match.index > lastIndex) {
            tokens.push({ kind: 'plain', text: raw.slice(lastIndex, match.index) });
        }
        const segment = match[0];
        if (segment.startsWith('**') && segment.endsWith('**')) {
            tokens.push({ kind: 'bold', text: segment.slice(2, -2) });
        } else if (segment.startsWith('`') && segment.endsWith('`')) {
            tokens.push({ kind: 'code', text: segment.slice(1, -1) });
        }
        lastIndex = regex.lastIndex;
    }
    if (lastIndex < raw.length) {
        tokens.push({ kind: 'plain', text: raw.slice(lastIndex) });
    }
    return tokens;
}

/**
 * Stable UI string for numeric prices (avoids float artifacts like 0.3000000005).
 */
function formatPostmanPriceForDisplay(value: number, maxDecimals = 6): string {
    if (!Number.isFinite(value)) {
        return '0';
    }
    return parseFloat(value.toFixed(maxDecimals)).toString();
}

@Component({
    selector: 'postman-request-editor',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        MatInputModule,
        MatFormFieldModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
        MatSelectModule,
        MatTooltipModule,
        RouterLink,
        TranslocoPipe,
        AboutEndpointComponent,
        PostmanEndpointLabelComponent,
        PostmanSubscriptionLockCardComponent,
    ],
    styleUrls: ['./request-editor.component.scss'],
    host: {
        class: 'flex h-full min-h-0 w-full min-w-0 flex-col overflow-hidden',
    },
    template: `
        <div
            class="flex flex-col h-full min-h-0 overflow-hidden bg-white dark:bg-slate-900"
            *ngIf="endpoint(); else noSelection"
        >
            <!-- Compact Editorial Endpoint Header -->
            <div
                *ngIf="endpoint() as ep"
                class="flex-shrink-0 px-3.5 pt-3 pb-2 sm:px-4 sm:pt-3.5 select-text"
            >
                <div class="flex flex-wrap items-start justify-between gap-2.5">
                    <div class="min-w-0 flex-1">
                        <ng-container *ngIf="ep.code; else defaultHeader">
                            <div class="flex flex-wrap items-center gap-2">
                                <h2
                                    class="text-sm sm:text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100"
                                >
                                    <postman-endpoint-label
                                        [country]="ep.country"
                                        [title]="endpointHeaderCopy(ep).title"
                                        [tooltipTitle]="endpointHeaderCopy(ep).fullTitle"
                                        [preformatted]="true"
                                        size="sm"
                                        [truncate]="false"
                                    />
                                </h2>
                                @if (ep.category) {
                                    <span
                                        class="hidden rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400 sm:inline-flex"
                                    >
                                        {{ formatCategoryBadge(ep.category) }}
                                    </span>
                                }
                            </div>
                            @if (endpointHeaderCopy(ep).description) {
                                <p
                                    class="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400"
                                >
                                    {{ endpointHeaderCopy(ep).description }}
                                </p>
                            }
                        </ng-container>
                        <ng-template #defaultHeader>
                            <h2
                                class="text-sm sm:text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100"
                            >
                                {{ ep.label }}
                            </h2>
                            <p
                                class="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400"
                                *ngIf="ep.description"
                            >
                                {{ ep.description }}
                            </p>
                        </ng-template>
                    </div>

                    <!-- Inline Cost Pill (compact, keeps params above the fold) -->
                    @if (priceDisplay(); as pd) {
                        <div
                            class="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs dark:border-slate-700 dark:bg-slate-800/70"
                            [matTooltip]="
                                pd.type === 'creditsRange'
                                    ? dynamicQueryTooltip(ep)
                                    : ('postman.requestEditor.costPerRequest' | transloco)
                            "
                        >
                            <span class="text-slate-500 dark:text-slate-400">
                                {{ 'postman.requestEditor.costShort' | transloco }}
                            </span>
                            <span
                                class="font-mono font-semibold tabular-nums text-slate-800 dark:text-slate-100"
                            >
                                @switch (pd.type) {
                                    @case ('creditsRange') {
                                        {{
                                            'postman.dynamicQuery.priceRange'
                                                | transloco
                                                    : {
                                                          standard: pd.standard,
                                                          premium: pd.premium,
                                                      }
                                        }}
                                    }
                                    @case ('credits') {
                                        {{ pd.value }}
                                        {{ 'postman.requestEditor.credits' | transloco }}
                                    }
                                    @case ('avax') {
                                        {{ pd.value }} AVAX
                                    }
                                }
                            </span>
                            @if (pd.type === 'creditsRange') {
                                <a
                                    [href]="dynamicQuerySlaUrl"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="ml-0.5 font-medium text-blue-600 underline-offset-2 hover:underline dark:text-blue-400"
                                    [attr.aria-label]="'postman.dynamicQuery.slaLink' | transloco"
                                >
                                    SLA
                                </a>
                            }
                        </div>
                    }
                </div>

                @if (demoCtaLink(); as demoLink) {
                    <div
                        class="mt-2 flex items-center justify-between gap-2 rounded-lg border border-blue-200/80 bg-blue-50/70 px-3 py-1.5 text-xs text-slate-700 dark:border-blue-900/50 dark:bg-blue-950/30 dark:text-slate-200"
                    >
                        <div class="flex min-w-0 items-center gap-2">
                            <mat-icon
                                class="!h-4 !w-4 !text-[16px] shrink-0 text-blue-600 dark:text-blue-400"
                                aria-hidden="true"
                                >smart_display</mat-icon
                            >
                            <span class="truncate font-medium">
                                {{ 'postman.demoCta.title' | transloco }}
                            </span>
                        </div>
                        <a
                            [routerLink]="demoLink"
                            class="inline-flex shrink-0 items-center gap-1 font-semibold text-blue-700 underline-offset-2 hover:underline dark:text-blue-300"
                        >
                            {{ 'postman.demoCta.button' | transloco }}
                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" aria-hidden="true"
                                >arrow_forward</mat-icon
                            >
                        </a>
                    </div>
                }
            </div>

            <!-- Unified Postman Request Bar -->
            <div class="flex-shrink-0 px-3.5 pb-2.5 sm:px-4">
                <div
                    data-tour-target="send"
                    class="flex items-stretch overflow-hidden rounded-lg border border-slate-200 bg-slate-50/80 transition-colors focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/15 dark:border-slate-700 dark:bg-slate-950/60 dark:focus-within:border-blue-400"
                >
                    <span
                        class="flex shrink-0 items-center border-r border-slate-200 px-3 font-mono text-xs font-bold tracking-wide dark:border-slate-700"
                        [ngClass]="{
                            'text-emerald-600 dark:text-emerald-400': endpoint()?.method === 'GET',
                            'text-amber-600 dark:text-amber-400': endpoint()?.method === 'POST',
                            'text-blue-600 dark:text-blue-400':
                                endpoint()?.method === 'PUT' || endpoint()?.method === 'PATCH',
                            'text-rose-600 dark:text-rose-400': endpoint()?.method === 'DELETE',
                        }"
                    >
                        {{ endpoint()?.method }}
                    </span>
                    <input
                        type="text"
                        readonly
                        [value]="effectiveRequestUrl()"
                        [attr.aria-label]="'postman.responseViewer.url' | transloco"
                        class="min-w-0 flex-1 bg-transparent px-3 py-2 font-mono text-xs text-slate-800 outline-none dark:text-slate-200 sm:text-[13px]"
                    />
                    <button
                        type="button"
                        (click)="copyEffectiveUrl()"
                        [matTooltip]="
                            (copiedUrl()
                                ? 'postman.requestEditor.copiedUrl'
                                : 'postman.requestEditor.copyUrl'
                            ) | transloco
                        "
                        [attr.aria-label]="'postman.requestEditor.copyUrl' | transloco"
                        class="inline-flex shrink-0 items-center justify-center px-2 text-slate-400 transition-colors hover:text-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600 dark:hover:text-slate-200"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">
                            {{ copiedUrl() ? 'check' : 'content_copy' }}
                        </mat-icon>
                    </button>
                    <button
                        type="button"
                        [attr.popovertarget]="sharePopoverId"
                        [matTooltip]="'postman.share.tooltip' | transloco"
                        [attr.aria-label]="'postman.share.button' | transloco"
                        class="inline-flex shrink-0 items-center gap-1 border-l border-slate-200 px-2.5 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                    >
                        <mat-icon class="!h-3.5 !w-3.5 !text-[15px]" aria-hidden="true"
                            >share</mat-icon
                        >
                        <span class="hidden sm:inline">{{ 'postman.share.button' | transloco }}</span>
                    </button>
                    @if (subscriptionLocked()) {
                        <span
                            class="inline-flex shrink-0 items-center gap-1.5 bg-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                            role="group"
                            [attr.aria-label]="'postman.subscriptionLock.lockedSend' | transloco"
                        >
                            <mat-icon class="!h-3.5 !w-3.5 !text-[15px]" aria-hidden="true">lock</mat-icon>
                            <span>{{ 'postman.subscriptionLock.lockedSend' | transloco }}</span>
                        </span>
                    } @else {
                        <button
                            type="button"
                            (click)="sendRequest()"
                            [disabled]="isLoading()"
                            class="inline-flex shrink-0 items-center gap-1.5 bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-blue-700 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-60 dark:bg-blue-500 dark:hover:bg-blue-600"
                        >
                            @if (!isLoading()) {
                                <span>{{ 'postman.requestEditor.send' | transloco }}</span>
                                <kbd
                                    class="hidden rounded bg-white/15 px-1 py-0.5 font-mono text-[10px] font-normal sm:inline"
                                    aria-hidden="true"
                                    >⌘↵</kbd
                                >
                            } @else {
                                <span>{{ 'postman.requestEditor.sending' | transloco }}</span>
                            }
                        </button>
                    }
                </div>

                @if (subscriptionLocked()) {
                    <postman-subscription-lock-card
                        class="mt-2.5 block"
                        [endpoint]="endpoint()"
                        [paidSubscription]="hasPaidSubscription()"
                    />
                }

                <!-- Share with Developer Popover -->
                <div
                    #sharePopoverEl
                    [id]="sharePopoverId"
                    [attr.popover]="'auto'"
                    class="postman-share-popover"
                >
                    <div
                        class="border-b border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-900 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-100"
                    >
                        {{ 'postman.share.title' | transloco }}
                    </div>
                    <div class="space-y-1 p-1.5 text-xs">
                        <button
                            type="button"
                            (click)="copyShareLink()"
                            class="flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:hover:bg-slate-800"
                        >
                            <mat-icon
                                class="mt-0.5 !h-4 !w-4 !text-[16px] shrink-0 text-slate-500 dark:text-slate-400"
                                aria-hidden="true"
                                >{{ shareCopiedKind() === 'link' ? 'check' : 'link' }}</mat-icon
                            >
                            <div class="min-w-0">
                                <div class="font-semibold text-slate-900 dark:text-slate-100">
                                    {{
                                        (shareCopiedKind() === 'link'
                                            ? 'postman.share.copied'
                                            : 'postman.share.copyLink'
                                        ) | transloco
                                    }}
                                </div>
                                <div class="text-[11px] text-slate-500 dark:text-slate-400">
                                    {{ 'postman.share.copyLinkHint' | transloco }}
                                </div>
                            </div>
                        </button>
                        <button
                            type="button"
                            (click)="copySafeCurl()"
                            class="flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:hover:bg-slate-800"
                        >
                            <mat-icon
                                class="mt-0.5 !h-4 !w-4 !text-[16px] shrink-0 text-slate-500 dark:text-slate-400"
                                aria-hidden="true"
                                >{{
                                    shareCopiedKind() === 'curl' ? 'check' : 'terminal'
                                }}</mat-icon
                            >
                            <div class="min-w-0">
                                <div class="font-semibold text-slate-900 dark:text-slate-100">
                                    {{
                                        (shareCopiedKind() === 'curl'
                                            ? 'postman.share.copied'
                                            : 'postman.share.copyCurl'
                                        ) | transloco
                                    }}
                                </div>
                                <div class="text-[11px] text-slate-500 dark:text-slate-400">
                                    {{ 'postman.share.copyCurlHint' | transloco }}
                                </div>
                            </div>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Modern Accessible Tabs with Anchor-Positioned Sliding Underline -->
            <div class="flex min-h-0 flex-1 flex-col overflow-hidden">
                <div
                    class="postman-req-tablist"
                    role="tablist"
                    [attr.focusgroup]="'tablist nomemory'"
                    [attr.aria-label]="'postman.requestEditor.title' | transloco"
                    (keydown)="onRequestTabKeydown($event)"
                >
                    @if (showAboutTab()) {
                        <button
                            type="button"
                            id="postman-tab-about"
                            role="tab"
                            class="postman-req-tab"
                            [attr.aria-selected]="activeRequestTab() === 'about'"
                            [attr.tabindex]="activeRequestTab() === 'about' ? 0 : -1"
                            (click)="activeRequestTab.set('about')"
                        >
                            <span>{{ 'postman.requestEditor.tabs.about' | transloco }}</span>
                        </button>
                    }
                    <button
                        type="button"
                        id="postman-tab-params"
                        role="tab"
                        class="postman-req-tab"
                        [attr.aria-selected]="activeRequestTab() === 'params'"
                        [attr.tabindex]="activeRequestTab() === 'params' ? 0 : -1"
                        (click)="activeRequestTab.set('params')"
                    >
                        <span>{{ 'postman.requestEditor.tabs.params' | transloco }}</span>
                        @if (endpoint()?.params?.length) {
                            <span
                                class="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                            >
                                {{ endpoint()?.params?.length }}
                            </span>
                        }
                    </button>
                    <button
                        type="button"
                        id="postman-tab-headers"
                        role="tab"
                        class="postman-req-tab"
                        [attr.aria-selected]="activeRequestTab() === 'headers'"
                        [attr.tabindex]="activeRequestTab() === 'headers' ? 0 : -1"
                        (click)="activeRequestTab.set('headers')"
                    >
                        <span>{{ 'postman.requestEditor.tabs.headers' | transloco }}</span>
                        @if (endpoint()?.headers?.length) {
                            <span
                                class="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                            >
                                {{ endpoint()?.headers?.length }}
                            </span>
                        }
                    </button>
                    @if (endpoint()?.method !== 'GET') {
                        <button
                            type="button"
                            id="postman-tab-body"
                            role="tab"
                            class="postman-req-tab"
                            [attr.aria-selected]="activeRequestTab() === 'body'"
                            [attr.tabindex]="activeRequestTab() === 'body' ? 0 : -1"
                            (click)="activeRequestTab.set('body')"
                        >
                            <span>{{ 'postman.requestEditor.tabs.body' | transloco }}</span>
                        </button>
                    }
                </div>

                <div class="postman-req-panels">
                    <!-- About Panel -->
                    @if (showAboutTab()) {
                        <div
                            role="tabpanel"
                            aria-labelledby="postman-tab-about"
                            class="postman-req-panel"
                            [attr.hidden]="activeRequestTab() === 'about' ? null : 'until-found'"
                            (beforematch)="activeRequestTab.set('about')"
                        >
                            @if (detailLoading() && !endpoint()?.docs) {
                                <div
                                    class="postman-pane-scroll flex flex-1 items-center justify-center gap-3 p-6 text-sm text-slate-500 dark:text-slate-400"
                                >
                                    <mat-spinner diameter="24"></mat-spinner>
                                    <span>{{
                                        'postman.requestEditor.loadingDetails' | transloco
                                    }}</span>
                                </div>
                            } @else if (endpoint()?.docs) {
                                <div class="postman-pane-scroll">
                                    <postman-about-endpoint
                                        [docs]="endpoint()?.docs"
                                        [endpoint]="endpoint()"
                                    ></postman-about-endpoint>
                                </div>
                            } @else {
                                <div
                                    class="postman-pane-scroll bg-slate-50/50 p-5 dark:bg-slate-950/30"
                                >
                                    <div
                                        class="prose prose-sm dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-blue-600 prose-img:rounded-xl select-text"
                                        [innerHTML]="renderMarkdown(documentationContent() || '')"
                                    ></div>
                                </div>
                            }
                        </div>
                    }

                    <!-- Params Panel -->
                    <div
                        role="tabpanel"
                        aria-labelledby="postman-tab-params"
                        class="postman-req-panel"
                        [attr.hidden]="activeRequestTab() === 'params' ? null : 'until-found'"
                        (beforematch)="activeRequestTab.set('params')"
                    >
                        <div
                            data-tour-target="params"
                            class="postman-pane-scroll space-y-3.5 p-3.5 sm:p-4 select-text"
                        >
                            @if (showPostmanSandboxProfilePicker() && postmanSandboxProfiles().length) {
                                <!-- 1-Click Fill Sample Banner for Non-Technical Testers -->
                                <div
                                    class="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50/80 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-950/60"
                                >
                                    <div class="min-w-0">
                                        <span class="font-semibold text-slate-900 dark:text-slate-100">
                                            {{ 'postman.requestEditor.fillSamplePrompt' | transloco }}
                                        </span>
                                        <span class="ml-1 text-slate-500 dark:text-slate-400">
                                            {{ 'postman.requestEditor.fillSampleHint' | transloco }}
                                        </span>
                                    </div>
                                    <button
                                        type="button"
                                        (click)="fillFirstSandboxSample()"
                                        class="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-blue-500/40 dark:bg-blue-500/15 dark:text-blue-300 dark:hover:bg-blue-500/25"
                                    >
                                        <mat-icon
                                            class="!h-3.5 !w-3.5 !text-[15px]"
                                            aria-hidden="true"
                                            >auto_fix_high</mat-icon
                                        >
                                        <span>{{
                                            'postman.requestEditor.fillSampleButton' | transloco
                                        }}</span>
                                    </button>
                                </div>

                                <details
                                    class="postman-disclosure rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 dark:border-slate-800 dark:bg-slate-950/50"
                                >
                                    <summary
                                        class="text-xs font-medium text-slate-800 dark:text-slate-100"
                                    >
                                        <mat-icon
                                            class="postman-disclosure-chev !h-4 !w-4 !text-[16px] shrink-0 text-slate-400"
                                            aria-hidden="true"
                                            >expand_more</mat-icon
                                        >
                                        <mat-icon
                                            class="!h-4 !w-4 !text-[16px] shrink-0 text-slate-500 dark:text-slate-400"
                                            aria-hidden="true"
                                            >tune</mat-icon
                                        >
                                        <span class="truncate font-semibold">
                                            {{ postmanSandboxI18nKey('title') | transloco }}
                                        </span>
                                        <span
                                            class="ml-auto shrink-0 rounded border border-amber-200 bg-amber-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-amber-700 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-300"
                                        >
                                            Sandbox
                                        </span>
                                    </summary>

                                    <div
                                        class="mt-2.5 space-y-2.5 border-t border-slate-200 pt-2.5 dark:border-slate-800"
                                    >
                                        <p
                                            class="text-xs leading-relaxed text-slate-500 dark:text-slate-400"
                                        >
                                            {{ postmanSandboxI18nKey('description') | transloco }}
                                        </p>
                                        <div class="space-y-1">
                                            <label
                                                class="block text-[11px] font-medium text-slate-600 dark:text-slate-400"
                                                for="postman-sandbox-profile"
                                            >
                                                {{
                                                    postmanSandboxI18nKey('selectLabel') | transloco
                                                }}
                                            </label>
                                            <div class="relative flex h-9 w-full items-center">
                                                <select
                                                    id="postman-sandbox-profile"
                                                    class="postman-param-value-select h-full w-full min-w-0 cursor-pointer rounded-md border border-slate-200 bg-white px-2.5 pr-8 text-xs text-slate-700 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:focus:border-blue-400"
                                                    style="-webkit-appearance: none; -moz-appearance: none; appearance: none;"
                                                    [ngModel]="sandboxProfilePickerValue()"
                                                    (ngModelChange)="onSandboxProfileSelect($event)"
                                                >
                                                    <option value="" disabled hidden>
                                                        {{
                                                            postmanSandboxI18nKey('selectLabel')
                                                                | transloco
                                                        }}
                                                    </option>
                                                    @for (
                                                        profile of postmanSandboxProfiles();
                                                        track trackSandboxProfileKey(profile)
                                                    ) {
                                                        <option
                                                            [value]="
                                                                trackSandboxProfileKey(profile)
                                                            "
                                                        >
                                                            {{ formatSandboxProfileLabel(profile) }}
                                                        </option>
                                                    }
                                                </select>
                                                <span
                                                    class="pointer-events-none absolute inset-y-0 right-2 flex items-center text-slate-400 dark:text-slate-500"
                                                    aria-hidden="true"
                                                >
                                                    <svg
                                                        class="h-4 w-4"
                                                        viewBox="0 0 20 20"
                                                        fill="currentColor"
                                                    >
                                                        <path
                                                            fill-rule="evenodd"
                                                            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                                                            clip-rule="evenodd"
                                                        />
                                                    </svg>
                                                </span>
                                            </div>
                                        </div>
                                        @if (selectedSandboxProfile(); as profile) {
                                            <div
                                                class="flex flex-wrap items-center gap-x-2 gap-y-0.5 rounded-md border px-2.5 py-1.5 text-xs"
                                                [ngClass]="
                                                    profile.responseType === 'error'
                                                        ? 'border-rose-200 bg-rose-50/80 dark:border-rose-900/50 dark:bg-rose-950/30'
                                                        : 'border-slate-200 bg-white dark:border-slate-700/60 dark:bg-slate-900/60'
                                                "
                                            >
                                                @if (
                                                    profile.responseType === 'error' &&
                                                    profile.expectedStatus
                                                ) {
                                                    <span
                                                        class="rounded bg-rose-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-rose-700 dark:bg-rose-900/50 dark:text-rose-300"
                                                    >
                                                        HTTP {{ profile.expectedStatus }}
                                                    </span>
                                                }
                                                <span
                                                    class="font-mono font-medium tabular-nums text-slate-800 dark:text-slate-200"
                                                >
                                                    {{ profile.documentNumber }}
                                                </span>
                                                <span class="text-slate-300 dark:text-slate-600"
                                                    >·</span
                                                >
                                                @if (
                                                    showPostmanSandboxProfileMeta() &&
                                                    profile.responseType !== 'error'
                                                ) {
                                                    <span
                                                        class="text-slate-500 dark:text-slate-400"
                                                    >
                                                        {{
                                                            postmanSandboxI18nKey('profileMeta')
                                                                | transloco
                                                                    : {
                                                                          gender: profile.gender,
                                                                          birthDate:
                                                                              profile.birthDate,
                                                                      }
                                                        }}
                                                    </span>
                                                } @else {
                                                    <span
                                                        class="text-slate-500 dark:text-slate-400"
                                                        >{{ profile.fullName }}</span
                                                    >
                                                }
                                            </div>
                                        }
                                    </div>
                                </details>
                            }

                            @if (showDependencyGuidanceBanner()) {
                                <details
                                    class="postman-disclosure rounded-lg border border-blue-200/80 bg-blue-50/50 px-3 py-2 dark:border-blue-900/50 dark:bg-blue-950/25"
                                >
                                    <summary
                                        class="text-xs font-medium text-slate-800 dark:text-slate-200"
                                    >
                                        <mat-icon
                                            class="postman-disclosure-chev !h-4 !w-4 !text-[16px] shrink-0 text-blue-500 dark:text-blue-400"
                                            aria-hidden="true"
                                            >expand_more</mat-icon
                                        >
                                        <mat-icon
                                            class="!h-4 !w-4 !text-[16px] shrink-0 text-blue-600 dark:text-blue-400"
                                            aria-hidden="true"
                                            >info</mat-icon
                                        >
                                        <span class="truncate font-semibold">
                                            @if (dependencyGuidanceKind() === 'documentFields') {
                                                {{
                                                    'postman.requestEditor.validation.documentFieldsGuidanceTitle'
                                                        | transloco
                                                }}
                                            } @else {
                                                {{
                                                    'postman.requestEditor.validation.groupedModesTitle'
                                                        | transloco
                                                }}
                                            }
                                        </span>
                                    </summary>
                                    <div
                                        class="mt-2 space-y-1.5 border-t border-blue-200/60 pt-2 text-xs leading-relaxed text-slate-600 dark:border-blue-900/40 dark:text-slate-300"
                                    >
                                        <p>
                                            @if (dependencyGuidanceKind() === 'documentFields') {
                                                {{
                                                    'postman.requestEditor.validation.documentFieldsGuidanceBody'
                                                        | transloco
                                                }}
                                            } @else if (
                                                dependencyGuidanceKind() === 'mexicoLicenseTriple'
                                            ) {
                                                {{
                                                    'postman.requestEditor.validation.mexicoLicenseModesBody'
                                                        | transloco
                                                }}
                                            } @else if (xorGuidanceHasSerial()) {
                                                {{
                                                    'postman.requestEditor.validation.groupedModesBodyWithSerial'
                                                        | transloco
                                                }}
                                            } @else {
                                                {{
                                                    'postman.requestEditor.validation.groupedModesBody'
                                                        | transloco
                                                }}
                                            }
                                        </p>
                                        @if (endpointHasDateFormatDeps()) {
                                            <p
                                                class="font-medium text-blue-700 dark:text-blue-300"
                                            >
                                                {{
                                                    'postman.requestEditor.validation.groupedModesDateLine'
                                                        | transloco
                                                            : {
                                                                  format: primaryDependencyDateFormat(),
                                                              }
                                                }}
                                            </p>
                                        }
                                    </div>
                                </details>
                            }

                            @if (validationUiAfterSendAttempt() && displayedValidationIssues().length) {
                                <div
                                    #validationSummaryBanner
                                    role="region"
                                    aria-labelledby="postman-validation-summary-heading"
                                    tabindex="-1"
                                    class="select-text rounded-xl border border-rose-200 bg-rose-50/90 px-4 py-3 text-sm text-rose-950 shadow-sm outline-none dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-50"
                                >
                                    <div class="flex items-start gap-2">
                                        <mat-icon
                                            class="icon-size-5 flex-shrink-0 text-rose-600 dark:text-rose-300"
                                            aria-hidden="true"
                                            >error_outline</mat-icon
                                        >
                                        <div class="min-w-0 flex-1">
                                            <div
                                                id="postman-validation-summary-heading"
                                                class="font-semibold mb-1.5"
                                            >
                                                {{
                                                    'postman.requestEditor.validation.fixIssuesBeforeSend'
                                                        | transloco
                                                }}
                                            </div>
                                            <ul class="list-disc space-y-1 pl-4">
                                                @for (
                                                    issue of displayedValidationIssues();
                                                    track issue.translationKey + (issue.field || '')
                                                ) {
                                                    <li>
                                                        {{
                                                            issue.translationKey
                                                                | transloco: (issue.translationParams || {})
                                                        }}
                                                    </li>
                                                }
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            }

                            @if (postmanXorParamLayout(); as L) {
                                <p
                                    class="text-xs font-medium leading-relaxed text-slate-600 dark:text-slate-400"
                                >
                                    <span class="font-bold text-rose-500 dark:text-rose-400" aria-hidden="true">*</span>
                                    {{ requiredFieldLegendText() }}
                                </p>
                                @switch (L.kind) {
                                    @case ('mexicoLicenseTriple') {
                                        <p
                                            class="text-sm leading-relaxed text-slate-600 dark:text-slate-400"
                                        >
                                            {{
                                                'createBatch.searchModesIntroMexicoLicense'
                                                    | transloco
                                            }}
                                        </p>
                                        <div class="flex flex-col gap-4">
                                            <div
                                                class="rounded-2xl border border-slate-200/90 bg-slate-50/50 p-4 dark:border-slate-700 dark:bg-slate-900/40"
                                            >
                                                <h5
                                                    class="mb-1 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                                                >
                                                    {{
                                                        'createBatch.searchModeOptionCurp'
                                                            | transloco
                                                    }}
                                                </h5>
                                                <p
                                                    class="mb-3 text-xs font-medium text-rose-700 dark:text-rose-300"
                                                >
                                                    {{
                                                        'postman.requestEditor.params.xorOptionRequiredSummary'
                                                            | transloco
                                                                : {
                                                                      fields: 'documentType, documentNumber',
                                                                  }
                                                    }}
                                                </p>
                                                <ng-container
                                                    *ngTemplateOutlet="
                                                        mexicoLicenseParamGroupHeader
                                                    "
                                                ></ng-container>
                                                <div
                                                    class="space-y-2"
                                                    [class.pointer-events-none]="
                                                        isMexicoLicenseGroupInactive('curp')
                                                    "
                                                    [class.opacity-50]="
                                                        isMexicoLicenseGroupInactive('curp')
                                                    "
                                                >
                                                    <ng-container
                                                        *ngTemplateOutlet="
                                                            mexicoLicenseFixedTypeRow;
                                                            context: {
                                                                typeValue: 'CURP',
                                                                descriptionKey:
                                                                    'postman.requestEditor.params.mexicoLicenseDocumentTypeCurpDescription',
                                                            }
                                                        "
                                                    ></ng-container>
                                                    <ng-container
                                                        *ngTemplateOutlet="
                                                            mexicoLicenseNumberRow;
                                                            context: {
                                                                mode: 'curp',
                                                                value: mexicoLicenseCurpNumber(),
                                                                descriptionKey:
                                                                    'postman.requestEditor.params.mexicoLicenseCurpNumberDescription',
                                                            }
                                                        "
                                                    ></ng-container>
                                                </div>
                                            </div>
                                            <div
                                                class="rounded-2xl border border-slate-200/90 bg-slate-50/50 p-4 dark:border-slate-700 dark:bg-slate-900/40"
                                            >
                                                <h5
                                                    class="mb-1 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                                                >
                                                    {{
                                                        'createBatch.searchModeOptionLicenseNumber'
                                                            | transloco
                                                    }}
                                                </h5>
                                                <p
                                                    class="mb-3 text-xs font-medium text-rose-700 dark:text-rose-300"
                                                >
                                                    {{
                                                        'postman.requestEditor.params.xorOptionRequiredSummary'
                                                            | transloco
                                                                : {
                                                                      fields: 'documentType, documentNumber',
                                                                  }
                                                    }}
                                                </p>
                                                <ng-container
                                                    *ngTemplateOutlet="
                                                        mexicoLicenseParamGroupHeader
                                                    "
                                                ></ng-container>
                                                <div
                                                    class="space-y-2"
                                                    [class.pointer-events-none]="
                                                        isMexicoLicenseGroupInactive('cedula')
                                                    "
                                                    [class.opacity-50]="
                                                        isMexicoLicenseGroupInactive('cedula')
                                                    "
                                                >
                                                    <ng-container
                                                        *ngTemplateOutlet="
                                                            mexicoLicenseFixedTypeRow;
                                                            context: {
                                                                typeValue: 'CEDULA',
                                                                descriptionKey:
                                                                    'postman.requestEditor.params.mexicoLicenseDocumentTypeCedulaDescription',
                                                            }
                                                        "
                                                    ></ng-container>
                                                    <ng-container
                                                        *ngTemplateOutlet="
                                                            mexicoLicenseNumberRow;
                                                            context: {
                                                                mode: 'cedula',
                                                                value: mexicoLicenseCedulaNumber(),
                                                                descriptionKey:
                                                                    'postman.requestEditor.params.mexicoLicenseCedulaNumberDescription',
                                                            }
                                                        "
                                                    ></ng-container>
                                                </div>
                                            </div>
                                            <div
                                                class="rounded-2xl border border-slate-200/90 bg-slate-50/50 p-4 dark:border-slate-700 dark:bg-slate-900/40"
                                            >
                                                <h5
                                                    class="mb-1 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                                                >
                                                    {{
                                                        'createBatch.searchModeOptionNameMexico'
                                                            | transloco
                                                    }}
                                                </h5>
                                                @if (xorOptionRequiredSummary(L.nameRows, 'name'); as requiredFields) {
                                                    <p
                                                        class="mb-3 text-xs font-medium text-rose-700 dark:text-rose-300"
                                                    >
                                                        {{
                                                            'postman.requestEditor.params.xorOptionRequiredSummary'
                                                                | transloco
                                                                    : { fields: requiredFields }
                                                        }}
                                                    </p>
                                                }
                                                <ng-container
                                                    *ngTemplateOutlet="
                                                        mexicoLicenseParamGroupHeader
                                                    "
                                                ></ng-container>
                                                <div
                                                    class="space-y-2"
                                                    [class.pointer-events-none]="
                                                        isMexicoLicenseGroupInactive('name')
                                                    "
                                                    [class.opacity-50]="
                                                        isMexicoLicenseGroupInactive('name')
                                                    "
                                                >
                                                    @for (item of L.nameRows; track item.index) {
                                                        <ng-container
                                                            *ngTemplateOutlet="
                                                                postmanParamRow;
                                                                context: {
                                                                    $implicit: item,
                                                                    xOrOptionRow: true,
                                                                    xOrOptionMode: 'name',
                                                                    mexicoLicenseMode: 'name',
                                                                }
                                                            "
                                                        ></ng-container>
                                                    }
                                                </div>
                                            </div>
                                        </div>
                                        @if (L.otherRows.length) {
                                            <div class="space-y-2 pt-2">
                                                <h4
                                                    class="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400"
                                                >
                                                    {{
                                                        'postman.requestEditor.params.otherParameters'
                                                            | transloco
                                                    }}
                                                </h4>
                                                <ng-container
                                                    *ngTemplateOutlet="
                                                        mexicoLicenseParamGroupHeader
                                                    "
                                                ></ng-container>
                                                <div class="space-y-2">
                                                    @for (item of L.otherRows; track item.index) {
                                                        <ng-container
                                                            *ngTemplateOutlet="
                                                                postmanParamRow;
                                                                context: { $implicit: item }
                                                            "
                                                        ></ng-container>
                                                    }
                                                </div>
                                            </div>
                                        }
                                    }
                                    @case ('xor') {
                                        <p
                                            class="text-sm leading-relaxed text-slate-600 dark:text-slate-400"
                                        >
                                            {{
                                                (L.serialRows.length
                                                    ? 'createBatch.searchModesIntroWithSerial'
                                                    : 'createBatch.searchModesIntro'
                                                ) | transloco
                                            }}
                                        </p>
                                        <div class="flex flex-col gap-4">
                                            <div
                                                class="rounded-2xl border border-slate-200/90 bg-slate-50/50 p-4 dark:border-slate-700 dark:bg-slate-900/40"
                                            >
                                                <h5
                                                    class="mb-1 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                                                >
                                                    {{
                                                        'createBatch.searchModeOptionFullName'
                                                            | transloco
                                                    }}
                                                </h5>
                                                @if (xorOptionRequiredSummary(L.nameRows, 'name'); as requiredFields) {
                                                    <p
                                                        class="mb-3 text-xs font-medium text-rose-700 dark:text-rose-300"
                                                    >
                                                        {{
                                                            'postman.requestEditor.params.xorOptionRequiredSummary'
                                                                | transloco
                                                                    : { fields: requiredFields }
                                                        }}
                                                    </p>
                                                }
                                                <div
                                                    class="postman-param-grid-header mb-2 font-semibold text-xs uppercase text-slate-500 dark:text-slate-400"
                                                >
                                                    <div class="flex-1">
                                                        {{
                                                            'postman.requestEditor.params.key'
                                                                | transloco
                                                        }}
                                                    </div>
                                                    <div class="flex-1">
                                                        {{
                                                            'postman.requestEditor.params.value'
                                                                | transloco
                                                        }}
                                                    </div>
                                                    <div class="flex-1">
                                                        {{
                                                            'postman.requestEditor.params.description'
                                                                | transloco
                                                        }}
                                                    </div>
                                                    <div class="w-8"></div>
                                                </div>
                                                <div class="space-y-2">
                                                    @for (item of L.nameRows; track item.index) {
                                                        <ng-container
                                                            *ngTemplateOutlet="
                                                                postmanParamRow;
                                                                context: {
                                                                    $implicit: item,
                                                                    xOrOptionRow: true,
                                                                    xOrOptionMode: 'name',
                                                                }
                                                            "
                                                        ></ng-container>
                                                    }
                                                </div>
                                            </div>
                                            <div
                                                class="rounded-2xl border border-slate-200/90 bg-slate-50/50 p-4 dark:border-slate-700 dark:bg-slate-900/40"
                                            >
                                                <h5
                                                    class="mb-1 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                                                >
                                                    {{
                                                        'createBatch.searchModeOptionDocument'
                                                            | transloco
                                                    }}
                                                </h5>
                                                @if (
                                                    xorOptionRequiredSummary(
                                                        visibleXorDocumentRows(),
                                                        'document'
                                                    );
                                                    as requiredFields
                                                ) {
                                                    <p
                                                        class="mb-3 text-xs font-medium text-rose-700 dark:text-rose-300"
                                                    >
                                                        {{
                                                            'postman.requestEditor.params.xorOptionRequiredSummary'
                                                                | transloco
                                                                    : { fields: requiredFields }
                                                        }}
                                                    </p>
                                                }
                                                @if (documentTypeConditionalDobValues(); as dobVals) {
                                                    <p
                                                        class="mb-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400"
                                                    >
                                                        {{
                                                            'createBatch.dateOfBirthConditionalHint'
                                                                | transloco: { values: dobVals }
                                                        }}
                                                    </p>
                                                }
                                                <div
                                                    class="postman-param-grid-header mb-2 font-semibold text-xs uppercase text-slate-500 dark:text-slate-400"
                                                >
                                                    <div class="flex-1">
                                                        {{
                                                            'postman.requestEditor.params.key'
                                                                | transloco
                                                        }}
                                                    </div>
                                                    <div class="flex-1">
                                                        {{
                                                            'postman.requestEditor.params.value'
                                                                | transloco
                                                        }}
                                                    </div>
                                                    <div class="flex-1">
                                                        {{
                                                            'postman.requestEditor.params.description'
                                                                | transloco
                                                        }}
                                                    </div>
                                                    <div class="w-8"></div>
                                                </div>
                                                <div class="space-y-2">
                                                    @for (
                                                        item of visibleXorDocumentRows();
                                                        track item.index
                                                    ) {
                                                        <ng-container
                                                            *ngTemplateOutlet="
                                                                postmanParamRow;
                                                                context: {
                                                                    $implicit: item,
                                                                    xOrOptionRow: true,
                                                                    xOrOptionMode: 'document',
                                                                    showXorDocumentTypePlaceholder: true,
                                                                }
                                                            "
                                                        ></ng-container>
                                                    }
                                                </div>
                                            </div>
                                            @if (L.serialRows.length) {
                                                <div
                                                    class="rounded-2xl border border-slate-200/90 bg-slate-50/50 p-4 dark:border-slate-700 dark:bg-slate-900/40"
                                                >
                                                    <h5
                                                        class="mb-1 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                                                    >
                                                        {{
                                                            'createBatch.searchModeOptionSerial'
                                                                | transloco
                                                        }}
                                                    </h5>
                                                    @if (
                                                        xorOptionRequiredSummary(
                                                            L.serialRows,
                                                            'serial'
                                                        );
                                                        as requiredFields
                                                    ) {
                                                        <p
                                                            class="mb-3 text-xs font-medium text-rose-700 dark:text-rose-300"
                                                        >
                                                            {{
                                                                'postman.requestEditor.params.xorOptionRequiredSummary'
                                                                    | transloco
                                                                        : { fields: requiredFields }
                                                            }}
                                                        </p>
                                                    }
                                                    <div
                                                        class="postman-param-grid-header mb-2 font-semibold text-xs uppercase text-slate-500 dark:text-slate-400"
                                                    >
                                                        <div class="flex-1">
                                                            {{
                                                                'postman.requestEditor.params.key'
                                                                    | transloco
                                                            }}
                                                        </div>
                                                        <div class="flex-1">
                                                            {{
                                                                'postman.requestEditor.params.value'
                                                                    | transloco
                                                            }}
                                                        </div>
                                                        <div class="flex-1">
                                                            {{
                                                                'postman.requestEditor.params.description'
                                                                    | transloco
                                                            }}
                                                        </div>
                                                        <div class="w-8"></div>
                                                    </div>
                                                    <div class="space-y-2">
                                                        @for (
                                                            item of L.serialRows;
                                                            track item.index
                                                        ) {
                                                            <ng-container
                                                                *ngTemplateOutlet="
                                                                    postmanParamRow;
                                                                    context: {
                                                                        $implicit: item,
                                                                        xOrOptionRow: true,
                                                                        xOrOptionMode: 'serial',
                                                                    }
                                                                "
                                                            ></ng-container>
                                                        }
                                                    </div>
                                                </div>
                                            }
                                        </div>
                                        @if (L.otherRows.length) {
                                            <div class="space-y-2 pt-2">
                                                <h4
                                                    class="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400"
                                                >
                                                    {{
                                                        'postman.requestEditor.params.otherParameters'
                                                            | transloco
                                                    }}
                                                </h4>
                                                <div
                                                    class="postman-param-grid-header mb-2 font-semibold text-xs uppercase text-slate-500 dark:text-slate-400"
                                                >
                                                    <div class="flex-1">
                                                        {{
                                                            'postman.requestEditor.params.key'
                                                                | transloco
                                                        }}
                                                    </div>
                                                    <div class="flex-1">
                                                        {{
                                                            'postman.requestEditor.params.value'
                                                                | transloco
                                                        }}
                                                    </div>
                                                    <div class="flex-1">
                                                        {{
                                                            'postman.requestEditor.params.description'
                                                                | transloco
                                                        }}
                                                    </div>
                                                    <div class="w-8"></div>
                                                </div>
                                                <div class="space-y-2">
                                                    @for (item of L.otherRows; track item.index) {
                                                        <ng-container
                                                            *ngTemplateOutlet="
                                                                postmanParamRow;
                                                                context: { $implicit: item }
                                                            "
                                                        ></ng-container>
                                                    }
                                                </div>
                                            </div>
                                        }
                                    }
                                    @default {
                                        <div
                                            class="postman-param-grid-header mb-2 font-semibold text-xs uppercase text-slate-500 dark:text-slate-400"
                                        >
                                            <div class="flex-1">
                                                {{ 'postman.requestEditor.params.key' | transloco }}
                                            </div>
                                            <div class="flex-1">
                                                {{
                                                    'postman.requestEditor.params.value' | transloco
                                                }}
                                            </div>
                                            <div class="flex-1">
                                                {{
                                                    'postman.requestEditor.params.description'
                                                        | transloco
                                                }}
                                            </div>
                                            <div class="w-8"></div>
                                        </div>
                                        <div class="space-y-2">
                                            @for (item of L.allRows; track item.index) {
                                                <ng-container
                                                    *ngTemplateOutlet="
                                                        postmanParamRow;
                                                        context: { $implicit: item }
                                                    "
                                                ></ng-container>
                                            }
                                        </div>
                                    }
                                }
                            }

                            <div class="pt-3">
                                <button
                                    mat-stroked-button
                                    (click)="addParam()"
                                    class="!h-9 !rounded-lg !border-slate-200 !text-slate-700 hover:!bg-slate-100 dark:!border-slate-700 dark:!text-slate-200 dark:hover:!bg-slate-800"
                                >
                                    <mat-icon class="icon-size-4 mr-1">add</mat-icon>
                                    {{ 'postman.requestEditor.params.addParam' | transloco }}
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Headers Panel -->
                    <div
                        role="tabpanel"
                        aria-labelledby="postman-tab-headers"
                        class="postman-req-panel"
                        [attr.hidden]="activeRequestTab() === 'headers' ? null : 'until-found'"
                        (beforematch)="activeRequestTab.set('headers')"
                    >
                        <div class="postman-pane-scroll space-y-3.5 p-3.5 sm:p-4">
                            <div
                                class="postman-header-grid-header mb-2 font-semibold text-xs uppercase text-slate-500 dark:text-slate-400 tracking-wider"
                            >
                                <div class="flex-1 pl-1">
                                    {{ 'postman.requestEditor.headers.key' | transloco }}
                                </div>
                                <div class="flex-1 pl-1">
                                    {{ 'postman.requestEditor.headers.value' | transloco }}
                                </div>
                                <div class="w-8"></div>
                                <!-- Spacer for delete button -->
                            </div>
                            <div
                                *ngFor="let header of endpoint()?.headers; let i = index"
                                class="postman-header-row"
                            >
                                <input
                                    class="h-10 w-full min-w-0 px-3 bg-slate-50 border border-slate-200 rounded-lg dark:bg-slate-800 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                                    [(ngModel)]="header.key"
                                    [attr.aria-label]="'postman.requestEditor.headers.key' | transloco"
                                    [placeholder]="
                                        'postman.requestEditor.headers.keyPlaceholder' | transloco
                                    "
                                />
                                <input
                                    class="h-10 w-full min-w-0 px-3 bg-slate-50 border border-slate-200 rounded-lg dark:bg-slate-800 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                                    [(ngModel)]="header.value"
                                    [attr.aria-label]="'postman.requestEditor.headers.value' | transloco"
                                    [placeholder]="
                                        'postman.requestEditor.headers.valuePlaceholder' | transloco
                                    "
                                />
                                <button
                                    mat-icon-button
                                    type="button"
                                    (click)="removeHeader(i)"
                                    [matTooltip]="'postman.requestEditor.headers.removeHeader' | transloco"
                                    [attr.aria-label]="
                                        ('postman.requestEditor.headers.removeHeader' | transloco) +
                                        (header.key ? ' ' + header.key : '')
                                    "
                                    class="postman-row-delete-btn flex-shrink-0 !p-0 flex items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-rose-500/10 hover:text-rose-500"
                                >
                                    <mat-icon class="icon-size-4" aria-hidden="true">delete</mat-icon>
                                </button>
                            </div>
                            <div class="pt-3">
                                <button
                                    mat-stroked-button
                                    (click)="addHeader()"
                                    class="!h-9 !rounded-lg !border-slate-200 !text-slate-700 hover:!bg-slate-100 dark:!border-slate-700 dark:!text-slate-200 dark:hover:!bg-slate-800"
                                >
                                    <mat-icon class="icon-size-4 mr-1">add</mat-icon>
                                    {{ 'postman.requestEditor.headers.addHeader' | transloco }}
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Body Panel -->
                    @if (endpoint()?.method !== 'GET') {
                        <div
                            role="tabpanel"
                            aria-labelledby="postman-tab-body"
                            class="postman-req-panel"
                            [attr.hidden]="activeRequestTab() === 'body' ? null : 'until-found'"
                            (beforematch)="activeRequestTab.set('body')"
                        >
                            <div class="flex min-h-0 flex-1 flex-col gap-2 p-3.5 sm:p-4">
                                <div
                                    class="text-xs font-semibold uppercase tracking-wider text-slate-500"
                                >
                                    {{ 'postman.requestEditor.body.jsonBody' | transloco }}
                                </div>
                                @if (bodyLevelValidationIssues().length) {
                                    <ul
                                        class="flex-shrink-0 cursor-default select-text list-disc space-y-0.5 pl-4 text-xs text-rose-600 dark:text-rose-400"
                                    >
                                        @for (
                                            issue of bodyLevelValidationIssues();
                                            track issue.translationKey + (issue.field || '')
                                        ) {
                                            <li>
                                                {{
                                                    issue.translationKey
                                                        | transloco
                                                            : (issue.translationParams || {})
                                                }}
                                            </li>
                                        }
                                    </ul>
                                }
                                <textarea
                                    class="min-h-[200px] w-full flex-1 resize-none rounded-lg border bg-slate-50 p-3.5 font-mono text-xs transition-all focus:outline-none dark:border-slate-700 dark:bg-slate-950/60"
                                    [ngClass]="
                                        bodyLevelValidationIssues().length
                                            ? 'border-rose-400 ring-2 ring-rose-500/25'
                                            : 'border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                                    "
                                    [ngModel]="bodyDraft()"
                                    (ngModelChange)="updateBody($event)"
                                ></textarea>
                            </div>
                        </div>
                    }
                </div>
            </div>
        </div>

        <ng-template
            #mexicoLicenseFixedTypeRow
            let-typeValue="typeValue"
            let-descriptionKey="descriptionKey"
        >
            <div class="postman-param-row">
                <div
                    class="flex h-10 w-full min-w-0 items-center rounded-lg border border-slate-200 bg-slate-100/80 dark:border-slate-600 dark:bg-slate-800/80 opacity-90"
                >
                    <input
                        class="h-full min-w-0 flex-1 border-0 bg-transparent px-3 text-sm text-slate-600 outline-none dark:text-slate-300"
                        [attr.aria-label]="'postman.requestEditor.params.key' | transloco"
                        [value]="'documentType'"
                        readonly
                    />
                    <span
                        class="shrink-0 pr-2.5 text-base font-bold leading-none text-rose-500 dark:text-rose-400"
                        aria-hidden="true"
                        >*</span
                    >
                </div>
                <div class="flex w-full min-w-0 flex-col gap-1">
                    <input
                        class="w-full h-10 min-w-0 px-3 bg-slate-100 border border-slate-200 rounded-lg dark:bg-slate-800 dark:border-slate-600 text-sm text-slate-700 dark:text-slate-200"
                        [attr.aria-label]="'postman.requestEditor.params.value' | transloco"
                        [value]="typeValue"
                        readonly
                    />
                </div>
                <div class="flex min-w-0 flex-col items-start gap-1 pt-0.5">
                    <span
                        class="inline-flex shrink-0 items-center rounded-md border border-rose-200 bg-rose-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-rose-700 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-300"
                    >
                        {{ 'postman.requestEditor.validation.badgeRequired' | transloco }}
                    </span>
                    <p class="min-w-0 text-xs text-slate-500 dark:text-slate-400 leading-snug">
                        {{ descriptionKey | transloco }}
                    </p>
                </div>
                <div class="postman-param-row-spacer w-8 shrink-0"></div>
            </div>
        </ng-template>

        <ng-template
            #mexicoLicenseNumberRow
            let-mode="mode"
            let-value="value"
            let-descriptionKey="descriptionKey"
        >
            <div class="postman-param-row">
                <div
                    class="flex h-10 w-full min-w-0 items-center rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800"
                >
                    <input
                        class="h-full min-w-0 flex-1 border-0 bg-transparent px-3 text-sm text-slate-900 outline-none dark:text-slate-100"
                        [attr.aria-label]="'postman.requestEditor.params.key' | transloco"
                        [value]="'documentNumber'"
                        readonly
                    />
                    <span
                        class="shrink-0 pr-2.5 text-base font-bold leading-none text-rose-500 dark:text-rose-400"
                        aria-hidden="true"
                        >*</span
                    >
                </div>
                <div class="flex w-full min-w-0 flex-col gap-1">
                    <input
                        class="w-full h-10 min-w-0 px-3 bg-slate-50 border border-slate-200 rounded-lg dark:bg-slate-800 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                        [attr.aria-label]="'postman.requestEditor.params.value' | transloco"
                        [ngModel]="value"
                        (ngModelChange)="onMexicoLicenseDocumentNumberChange(mode, $event)"
                        [placeholder]="
                            'postman.requestEditor.params.valuePlaceholder' | transloco
                        "
                    />
                </div>
                <div class="flex min-w-0 flex-col items-start gap-1 pt-0.5">
                    <span
                        class="inline-flex shrink-0 items-center rounded-md border border-rose-200 bg-rose-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-rose-700 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-300"
                    >
                        {{ 'postman.requestEditor.validation.badgeRequired' | transloco }}
                    </span>
                    <p class="min-w-0 text-xs text-slate-500 dark:text-slate-400 leading-snug">
                        {{ descriptionKey | transloco }}
                    </p>
                </div>
                <button
                    mat-icon-button
                    type="button"
                    (click)="clearMexicoLicenseGroup(mode)"
                    [matTooltip]="'postman.requestEditor.params.removeParam' | transloco"
                    [attr.aria-label]="('postman.requestEditor.params.removeParam' | transloco) + ' documentNumber'"
                    class="postman-row-delete-btn flex-shrink-0 !p-0 flex items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-rose-500/10 hover:text-rose-500"
                >
                    <mat-icon class="icon-size-4" aria-hidden="true">delete</mat-icon>
                </button>
            </div>
        </ng-template>

        <ng-template #mexicoLicenseParamGroupHeader>
            <div
                class="postman-param-grid-header mb-2 font-semibold text-xs uppercase text-slate-500 dark:text-slate-400"
            >
                <div class="flex-1">
                    {{ 'postman.requestEditor.params.key' | transloco }}
                </div>
                <div class="flex-1">
                    {{ 'postman.requestEditor.params.value' | transloco }}
                </div>
                <div class="flex-1">
                    {{ 'postman.requestEditor.params.description' | transloco }}
                </div>
                <div class="w-8"></div>
            </div>
        </ng-template>

        <ng-template
            #postmanParamRow
            let-item
            let-xOrOptionRow="xOrOptionRow"
            let-xOrOptionMode="xOrOptionMode"
            let-showXorDocumentTypePlaceholder="showXorDocumentTypePlaceholder"
            let-mexicoLicenseMode="mexicoLicenseMode"
        >
            @let isReq = paramShowsRequiredKeyAsterisk(item.param, xOrOptionMode);
            @let fieldErr = firstIssueVisibleForField(item.param.key);
            <div class="postman-param-row">
                <div
                    class="flex h-10 w-full min-w-0 items-center rounded-lg border border-slate-200 bg-slate-50 transition-all focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800"
                    [class.opacity-70]="item.param.readonlyKey"
                >
                    <input
                        class="h-full min-w-0 flex-1 border-0 bg-transparent px-3 text-sm text-slate-900 outline-none dark:text-slate-100"
                        [ngModel]="item.param.key"
                        (ngModelChange)="item.param.key = $event; onRequestInputsChanged()"
                        [attr.aria-label]="'postman.requestEditor.params.key' | transloco"
                        [placeholder]="'postman.requestEditor.params.keyPlaceholder' | transloco"
                        [attr.readonly]="item.param.readonlyKey ? '' : null"
                    />
                    @if (isReq) {
                        <span
                            class="shrink-0 pr-2.5 text-base font-bold leading-none text-rose-500 dark:text-rose-400"
                            aria-hidden="true"
                            [matTooltip]="
                                'postman.requestEditor.validation.badgeRequired' | transloco
                            "
                            >*</span
                        >
                    }
                </div>
                <div class="flex w-full min-w-0 flex-col gap-1.5">
                    @if (item.param.enum?.length) {
                        <div class="relative flex h-10 w-full items-center">
                            <select
                                class="postman-param-value-select w-full h-full min-w-0 px-3 pr-8 bg-slate-50 border rounded-lg dark:bg-slate-800 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all cursor-pointer"
                                style="-webkit-appearance: none; -moz-appearance: none; appearance: none;"
                                [ngClass]="
                                    fieldErr
                                        ? 'border-rose-400 ring-2 ring-rose-500/30'
                                        : 'border-slate-200'
                                "
                                [attr.aria-label]="item.param.key || ('postman.requestEditor.params.value' | transloco)"
                                [attr.aria-required]="isReq && !xOrOptionRow ? 'true' : null"
                                [attr.aria-invalid]="fieldErr ? 'true' : 'false'"
                                [attr.aria-describedby]="paramDescribedById(item, xOrOptionMode)"
                                [ngModel]="item.param.value"
                                (ngModelChange)="
                                    onParamValueChange(
                                        item,
                                        coerceParamValue(item.param.key, $event),
                                        mexicoLicenseMode
                                    )
                                "
                            >
                                @if (
                                    (showXorDocumentTypePlaceholder &&
                                        item.param.key === 'documentType') ||
                                    (xOrOptionRow && item.param.key === 'sexo')
                                ) {
                                    <option value="">
                                        {{
                                            (item.param.key === 'sexo'
                                                ? 'postman.requestEditor.params.sexoPlaceholder'
                                                : 'postman.requestEditor.params.documentTypePlaceholder'
                                            ) | transloco
                                        }}
                                    </option>
                                }
                                @for (opt of paramValueOptions(item.param); track opt) {
                                    <option [value]="opt">{{ paramOptionDisplayLabel(item.param, opt) }}</option>
                                }
                            </select>
                            <span
                                class="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-slate-400 dark:text-slate-500"
                                aria-hidden="true"
                            >
                                <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                    <path
                                        fill-rule="evenodd"
                                        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                                        clip-rule="evenodd"
                                    />
                                </svg>
                            </span>
                        </div>
                    } @else if (isDateParam(item.param)) {
                        @let dateMaxIso = paramDateMaxIso(item.param);
                        <div
                            class="postman-param-date-field relative flex h-10 w-full min-w-0 items-center rounded-lg border bg-slate-50 transition-all focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 dark:bg-slate-800"
                            [ngClass]="
                                fieldErr
                                    ? 'border-rose-400 ring-2 ring-rose-500/30 dark:border-rose-500'
                                    : 'border-slate-200 dark:border-slate-700'
                            "
                        >
                            <input
                                type="text"
                                inputmode="numeric"
                                maxlength="10"
                                class="postman-param-date-input h-full min-w-0 flex-1 border-0 bg-transparent px-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
                                [attr.aria-label]="item.param.key || ('postman.requestEditor.params.value' | transloco)"
                                [attr.aria-required]="isReq && !xOrOptionRow ? 'true' : null"
                                [attr.aria-invalid]="fieldErr ? 'true' : 'false'"
                                [attr.aria-describedby]="paramDescribedById(item, xOrOptionMode)"
                                [placeholder]="paramDatePlaceholder(item.param)"
                                [ngModel]="item.param.value"
                                (ngModelChange)="onDateTextParamChange(item, $event, mexicoLicenseMode)"
                            />
                            <label
                                class="relative mr-1 inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-100"
                                [matTooltip]="'postman.requestEditor.params.openDatePicker' | transloco"
                                [attr.aria-label]="'postman.requestEditor.params.openDatePicker' | transloco"
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">calendar_today</mat-icon>
                                <input
                                    #nativeDateInput
                                    type="date"
                                    tabindex="-1"
                                    aria-hidden="true"
                                    class="postman-date-native-overlay dark:[color-scheme:dark]"
                                    [attr.max]="dateMaxIso"
                                    [ngModel]="paramDatePickerValue(item.param)"
                                    (ngModelChange)="onDateParamPickerChange(item, $event, mexicoLicenseMode)"
                                    (click)="openNativeDatePicker(nativeDateInput)"
                                />
                            </label>
                        </div>
                    } @else {
                        <input
                            class="w-full h-10 min-w-0 px-3 bg-slate-50 border rounded-lg dark:bg-slate-800 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                            [ngClass]="
                                fieldErr
                                    ? 'border-rose-400 ring-2 ring-rose-500/30'
                                    : 'border-slate-200 dark:border-slate-700'
                            "
                            [attr.aria-label]="item.param.key || ('postman.requestEditor.params.value' | transloco)"
                            [attr.aria-required]="isReq && !xOrOptionRow ? 'true' : null"
                            [attr.aria-invalid]="fieldErr ? 'true' : 'false'"
                            [attr.aria-describedby]="paramDescribedById(item, xOrOptionMode)"
                            [ngModel]="item.param.value"
                            (ngModelChange)="
                                onParamValueChange(
                                    item,
                                    coerceParamValue(item.param.key, $event),
                                    mexicoLicenseMode
                                )
                            "
                            [placeholder]="
                                'postman.requestEditor.params.valuePlaceholder' | transloco
                            "
                        />
                    }
                    @if (item.param.dateFormat) {
                        <p
                            [id]="paramHintId(item, xOrOptionMode)"
                            class="text-[11px] font-medium leading-snug text-slate-500 dark:text-slate-400"
                        >
                            {{
                                'postman.requestEditor.validation.dateFormatHint'
                                    | transloco: { format: item.param.dateFormat }
                            }}
                        </p>
                    }
                    @if (fieldErr) {
                        <p
                            [id]="paramErrorId(item, xOrOptionMode)"
                            class="flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400 leading-snug"
                        >
                            <span
                                class="inline-flex shrink-0 items-center text-rose-600 dark:text-rose-400"
                                role="img"
                                [attr.aria-label]="
                                    'postman.requestEditor.validation.errorLabel' | transloco
                                "
                            >
                                <svg
                                    class="h-3.5 w-3.5"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path
                                        fill-rule="evenodd"
                                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                                        clip-rule="evenodd"
                                    />
                                </svg>
                            </span>
                            <span>
                                @if (
                                    fieldErr.translationKey ===
                                    'postman.requestEditor.validation.fieldRequired'
                                ) {
                                    {{
                                        'postman.requestEditor.validation.inlineFieldRequired'
                                            | transloco
                                    }}
                                } @else {
                                    {{
                                        fieldErr.translationKey
                                            | transloco: (fieldErr.translationParams || {})
                                    }}
                                }
                            </span>
                        </p>
                    }
                </div>
                @if (item.param.system === 'includeCost') {
                    <p
                        class="postman-param-desc-text min-w-0 text-xs text-slate-500 dark:text-slate-400 leading-relaxed"
                    >
                        {{ 'postman.requestEditor.params.includeCostDescription' | transloco }}
                    </p>
                } @else if (xOrOptionRow || item.param.readonlyKey) {
                    <div class="flex min-w-0 flex-col items-start gap-1 pt-0.5">
                        @if (item.param.requiredWhen?.in?.length) {
                            <span
                                class="inline-flex shrink-0 items-center rounded-md border border-violet-200 bg-violet-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-violet-800 dark:border-violet-500/40 dark:bg-violet-500/15 dark:text-violet-200"
                            >
                                {{
                                    'postman.requestEditor.validation.badgeConditional' | transloco
                                }}
                            </span>
                        } @else if (isReq) {
                            <span
                                class="inline-flex shrink-0 items-center rounded-md border border-rose-200 bg-rose-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-rose-700 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-300"
                            >
                                {{ 'postman.requestEditor.validation.badgeRequired' | transloco }}
                            </span>
                        } @else {
                            <span
                                class="inline-flex shrink-0 items-center rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-600 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-400"
                            >
                                {{ 'postman.requestEditor.validation.badgeOptional' | transloco }}
                            </span>
                        }
                        <p class="min-w-0 text-xs text-slate-500 dark:text-slate-400 leading-snug">
                            @for (tok of paramDescriptionTokens(item.param, xOrOptionMode); track $index) {
                                @if (tok.kind === 'bold') {
                                    <strong class="font-semibold text-slate-700 dark:text-slate-200">{{ tok.text }}</strong>
                                } @else if (tok.kind === 'code') {
                                    <code class="rounded bg-slate-100 px-1 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-200">{{ tok.text }}</code>
                                } @else {
                                    {{ tok.text }}
                                }
                            }
                        </p>
                    </div>
                } @else if (isCatalogParam(item.param)) {
                    @if (paramDescriptionTokens(item.param, xOrOptionMode); as catalogTokens) {
                        @if (catalogTokens.length) {
                            <p
                                class="postman-param-desc-text min-w-0 text-xs text-slate-500 dark:text-slate-400 leading-relaxed select-text"
                            >
                                @for (tok of catalogTokens; track $index) {
                                    @if (tok.kind === 'bold') {
                                        <strong class="font-semibold text-slate-700 dark:text-slate-200">{{ tok.text }}</strong>
                                    } @else if (tok.kind === 'code') {
                                        <code class="rounded bg-slate-100 px-1 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-200">{{ tok.text }}</code>
                                    } @else {
                                        {{ tok.text }}
                                    }
                                }
                            </p>
                        } @else {
                            <div class="min-w-0" aria-hidden="true"></div>
                        }
                    } @else {
                        <div class="min-w-0" aria-hidden="true"></div>
                    }
                } @else {
                    <input
                        class="h-10 w-full min-w-0 px-3 bg-slate-50 border border-slate-200 rounded-lg dark:bg-slate-800 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                        [(ngModel)]="item.param.description"
                        [attr.aria-label]="'postman.requestEditor.params.description' | transloco"
                        [placeholder]="
                            'postman.requestEditor.params.descriptionPlaceholder' | transloco
                        "
                    />
                }
                @if (canDeleteParamRow(isReq, xOrOptionRow, mexicoLicenseMode)) {
                    <button
                        mat-icon-button
                        type="button"
                        (click)="onDeleteParamRow(item, xOrOptionRow, mexicoLicenseMode)"
                        [matTooltip]="'postman.requestEditor.params.removeParam' | transloco"
                        [attr.aria-label]="
                            ('postman.requestEditor.params.removeParam' | transloco) +
                            (item.param.key ? ' ' + item.param.key : '')
                        "
                        class="postman-row-delete-btn flex-shrink-0 !p-0 flex items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-rose-500/10 hover:text-rose-500"
                    >
                        <mat-icon class="icon-size-4" aria-hidden="true">delete</mat-icon>
                    </button>
                } @else {
                    <div class="postman-param-row-spacer w-8 shrink-0" aria-hidden="true"></div>
                }
            </div>
        </ng-template>

        <ng-template #noSelection>
            <!-- Product-Scoped Quick Start Launcher (SmartEnroll & HumanID) -->
            @if (explorerMode() !== 'smartcheck') {
                <div
                    class="flex h-full min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto bg-white p-5 sm:p-8 dark:bg-slate-900"
                >
                    <div class="w-full max-w-2xl space-y-5">
                        <div class="space-y-2">
                            <div
                                class="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-gradient-to-r from-indigo-50 via-blue-50 to-sky-50 px-3 py-1 text-[11px] font-semibold text-indigo-800 dark:border-indigo-800/60 dark:from-indigo-950/60 dark:via-blue-950/50 dark:to-sky-950/50 dark:text-sky-200"
                            >
                                <span class="h-1.5 w-1.5 rounded-full bg-indigo-600 dark:bg-sky-400"></span>
                                <span>
                                    {{
                                        explorerMode() === 'human-id'
                                            ? 'HumanID · Zero-Knowledge Biometrics'
                                            : 'SmartEnroll · HumanID · Document Liveness · OCR · Biometrics'
                                    }}
                                </span>
                            </div>
                            <h2 class="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                                {{
                                    explorerMode() === 'human-id'
                                        ? 'Test HumanID Zero-Knowledge APIs'
                                        : 'Test SmartEnroll, HumanID & Biometric APIs'
                                }}
                            </h2>
                            <p class="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                                Pick an endpoint from the left sidebar or launch a core flow below.
                                {{
                                    isSandboxActive()
                                        ? 'Sandbox Mode is active — test freely with $0.00 credit usage.'
                                        : 'All flows bill from your unified Verifik Credits wallet.'
                                }}
                            </p>
                        </div>

                        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            @for (card of scopedQuickStartCards(); track card.title) {
                                <button
                                    type="button"
                                    (click)="openScopedQuickStart(card)"
                                    class="group flex flex-col items-start gap-1.5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-left transition-all hover:border-indigo-400 hover:bg-white hover:shadow-sm dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-sky-500/70 dark:hover:bg-slate-900"
                                >
                                    <div class="flex w-full items-center justify-between gap-2">
                                        <span class="text-xs font-semibold text-slate-900 group-hover:text-indigo-700 dark:text-slate-100 dark:group-hover:text-sky-300">
                                            {{ card.title }}
                                        </span>
                                        @if (card.badge) {
                                            <span
                                                class="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700 dark:bg-indigo-950/80 dark:text-sky-300"
                                            >
                                                {{ card.badge }}
                                            </span>
                                        }
                                    </div>
                                    <p class="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                                        {{ card.subtitle }}
                                    </p>
                                </button>
                            }
                        </div>
                    </div>
                </div>
            } @else {
            <!-- Quick Start Guided Launcher (replaces blank empty state) -->
            <div
                class="flex h-full min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto bg-white p-5 sm:p-8 dark:bg-slate-900"
            >
                <div class="w-full max-w-2xl space-y-5">
                    <div class="flex flex-wrap items-start justify-between gap-3">
                        <div class="min-w-0">
                            @if (selectedCountryName(); as cName) {
                                @let cFlag = selectedCountryFlagUi();
                                <div
                                    class="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                                >
                                    @if (cFlag.k === 'img') {
                                        <img
                                            [src]="cFlag.src"
                                            alt=""
                                            width="14"
                                            height="14"
                                            class="h-3.5 w-3.5 rounded-full object-cover ring-1 ring-black/10"
                                        />
                                    } @else if (cFlag.k === 'globe') {
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" aria-hidden="true"
                                            >public</mat-icon
                                        >
                                    }
                                    <span>{{ cName }}</span>
                                    @if (countryEndpointTotal() > 0) {
                                        <span class="opacity-50">·</span>
                                        <span class="tabular-nums">
                                            {{
                                                'postman.quickStart.availableCount'
                                                    | transloco: { count: countryEndpointTotal() }
                                            }}
                                        </span>
                                    }
                                </div>
                            }
                            <h2
                                class="mt-2.5 text-base font-semibold tracking-tight text-slate-900 sm:text-lg dark:text-slate-100"
                            >
                                {{ 'postman.quickStart.title' | transloco }}
                            </h2>
                            <p
                                class="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400"
                            >
                                {{
                                    (isSandboxActive()
                                        ? 'postman.quickStart.subtitleSandbox'
                                        : 'postman.quickStart.subtitleLive'
                                    ) | transloco
                                }}
                            </p>
                        </div>

                        <button
                            type="button"
                            (click)="startTour.emit()"
                            class="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-400 hover:text-slate-900 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-white"
                        >
                            <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true"
                                >help_outline</mat-icon
                            >
                            <span>{{ 'postman.quickStart.tourButton' | transloco }}</span>
                        </button>
                    </div>

                    <!-- 3-Step Visual Summary -->
                    <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        <div
                            class="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50"
                        >
                            <div
                                class="font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400"
                            >
                                {{ 'postman.quickStart.step1Tag' | transloco }}
                            </div>
                            <div
                                class="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100"
                            >
                                {{ 'postman.quickStart.step1Title' | transloco }}
                            </div>
                            <p class="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                                {{ 'postman.quickStart.step1Body' | transloco }}
                            </p>
                        </div>
                        <div
                            class="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50"
                        >
                            <div
                                class="font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400"
                            >
                                {{ 'postman.quickStart.step2Tag' | transloco }}
                            </div>
                            <div
                                class="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100"
                            >
                                {{ 'postman.quickStart.step2Title' | transloco }}
                            </div>
                            <p class="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                                {{ 'postman.quickStart.step2Body' | transloco }}
                            </p>
                        </div>
                        <div
                            class="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50"
                        >
                            <div
                                class="font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400"
                            >
                                {{ 'postman.quickStart.step3Tag' | transloco }}
                            </div>
                            <div
                                class="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100"
                            >
                                {{ 'postman.quickStart.step3Title' | transloco }}
                            </div>
                            <p class="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                                {{ 'postman.quickStart.step3Body' | transloco }}
                            </p>
                        </div>
                    </div>

                    <!-- Popular Checks Grid -->
                    @if (quickStartEndpoints().length > 0) {
                        <div>
                            <div
                                class="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                            >
                                {{
                                    'postman.quickStart.popularInCountry'
                                        | transloco: { country: selectedCountryName() }
                                }}
                            </div>
                            <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                @for (ep of quickStartEndpoints(); track ep.id) {
                                    @let copy = endpointHeaderCopy(ep);
                                    <button
                                        type="button"
                                        (click)="selectQuickEndpoint(ep)"
                                        class="group flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 text-left transition-all hover:border-blue-400 hover:shadow-sm active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-slate-800 dark:bg-slate-950/50 dark:hover:border-blue-500"
                                    >
                                        <div
                                            class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-500 transition-colors group-hover:border-blue-200 group-hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:group-hover:border-blue-500/40 dark:group-hover:text-blue-400"
                                        >
                                            <mat-icon
                                                class="!h-4 !w-4 !text-[18px]"
                                                aria-hidden="true"
                                                >{{ quickEndpointIcon(ep) }}</mat-icon
                                            >
                                        </div>
                                        <div class="min-w-0 flex-1">
                                            <div class="flex items-center justify-between gap-2">
                                                <span
                                                    class="truncate text-xs font-semibold text-slate-900 dark:text-slate-100"
                                                    >{{ copy.title }}</span
                                                >
                                                <span
                                                    class="shrink-0 font-mono text-[10px] font-bold"
                                                    [ngClass]="{
                                                        'text-emerald-600 dark:text-emerald-400':
                                                            ep.method === 'GET',
                                                        'text-amber-600 dark:text-amber-400':
                                                            ep.method === 'POST',
                                                        'text-blue-600 dark:text-blue-400':
                                                            ep.method === 'PUT' ||
                                                            ep.method === 'PATCH',
                                                        'text-rose-600 dark:text-rose-400':
                                                            ep.method === 'DELETE',
                                                    }"
                                                    >{{ ep.method }}</span
                                                >
                                            </div>
                                            @if (copy.description) {
                                                <p
                                                    class="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400"
                                                >
                                                    {{ copy.description }}
                                                </p>
                                            }
                                        </div>
                                    </button>
                                }
                            </div>
                        </div>
                    }
                </div>
            </div>
            }
        </ng-template>

        <!-- x402 Payment Confirmation Modal -->
        @if (showPaymentModal()) {
            <div
                class="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                (click)="cancelPayment()"
            >
                <div
                    class="w-full max-w-sm mx-auto bg-white dark:bg-slate-900 rounded-2xl shadow-xl overflow-hidden"
                    (click)="$event.stopPropagation()"
                >
                    <!-- Header with Gradient -->
                    <div class="h-1 bg-gradient-to-r from-blue-500 to-indigo-600"></div>

                    <div class="p-6">
                        <!-- Icon & Title -->
                        <div class="text-center mb-6">
                            <div
                                class="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full mx-auto flex items-center justify-center mb-3 ring-4 ring-indigo-50 dark:ring-indigo-900/20"
                            >
                                <mat-icon>account_balance_wallet</mat-icon>
                            </div>
                            <h2 class="text-xl font-bold text-slate-900 dark:text-white">
                                Confirm Payment
                            </h2>
                            <p class="text-sm text-slate-500 dark:text-slate-400">
                                x402 Protocol • Avalanche Fuji
                            </p>
                        </div>

                        <!-- Checkout Summary Card -->
                        <div
                            class="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 mb-6 border border-slate-100 dark:border-slate-800"
                        >
                            <!-- Service Info -->
                            <div class="flex justify-between items-center mb-4 text-sm">
                                <span class="text-slate-500 dark:text-slate-400">Service</span>
                                <span class="font-medium text-slate-700 dark:text-slate-200">{{
                                    endpoint()?.label
                                }}</span>
                            </div>

                            <div class="h-px bg-slate-200 dark:bg-slate-700 my-3"></div>

                            <!-- Current Balance -->
                            <div class="flex justify-between items-center mb-2 text-sm">
                                <span class="text-slate-500 dark:text-slate-400"
                                    >Wallet Balance</span
                                >
                                <span class="font-mono text-slate-700 dark:text-slate-300"
                                    >{{ formatBalance(walletBalance()) }} AVAX</span
                                >
                            </div>

                            <!-- Payment Amount -->
                            <div class="flex justify-between items-center mb-2 text-sm">
                                <span class="text-slate-500 dark:text-slate-400">Total</span>
                                <span class="font-mono font-semibold text-red-500"
                                    >-{{ pendingPaymentAmount() }} AVAX</span
                                >
                            </div>

                            <div class="h-px bg-slate-200 dark:bg-slate-700 my-3"></div>

                            <!-- Remaining Balance -->
                            <div class="flex justify-between items-center">
                                <span class="font-semibold text-slate-700 dark:text-slate-200"
                                    >Balance After</span
                                >
                                <span
                                    class="font-mono font-bold text-indigo-600 dark:text-indigo-400"
                                    >{{ getRemainingBalance() }} AVAX</span
                                >
                            </div>
                        </div>

                        <!-- Action Buttons -->
                        <div class="space-y-3">
                            <button
                                mat-flat-button
                                color="primary"
                                class="w-full !h-12 !rounded-xl !text-base shadow-lg shadow-indigo-500/20"
                                [disabled]="isProcessingPayment() || !canAfford()"
                                (click)="executePayment()"
                            >
                                <span
                                    *ngIf="!isProcessingPayment() && canAfford()"
                                    class="font-medium"
                                    >Pay {{ pendingPaymentAmount() }} AVAX</span
                                >
                                <span *ngIf="!canAfford()" class="font-medium text-red-200"
                                    >Insufficient Balance</span
                                >
                                <div
                                    *ngIf="isProcessingPayment()"
                                    class="flex items-center justify-center gap-2"
                                >
                                    <mat-progress-spinner
                                        diameter="20"
                                        mode="indeterminate"
                                        class="!text-white"
                                    ></mat-progress-spinner>
                                    <span>Processing...</span>
                                </div>
                            </button>

                            <button
                                mat-stroked-button
                                class="w-full !h-12 !rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                                [disabled]="isProcessingPayment()"
                                (click)="cancelPayment()"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        }
    `,
})
export class RequestEditorComponent {
    private _postmanService = inject(PostmanService);
    readonly explorerMode = this._postmanService.explorerMode;
    readonly scopedQuickStartCards = computed(() => {
        const mode = this.explorerMode();
        if (mode === 'smartcheck') return [];
        return EXPLORER_QUICK_STARTS[mode] || [];
    });

    openScopedQuickStart(card: QuickStartCard): void {
        const match = findQuickStartEndpoint(this._postmanService.visibleEndpoints(), card);
        if (match) {
            this._postmanService.selectEndpoint(match);
            return;
        }
        const fallbackCode = card.codeCandidates[0];
        if (fallbackCode) {
            this._postmanService.openEndpointByCode(fallbackCode);
        }
    }
    private _httpClient = inject(HttpClient);
    private _walletService = inject(AgentWalletService);
    private _subscriptionService = inject(SubscriptionService);
    private _userService = inject(UserService);
    private _accountEnv = inject(AccountEnvironmentService);
    private _cdr = inject(ChangeDetectorRef);
    translocoService = inject(TranslocoService);

    private _activeLang = toSignal(this.translocoService.langChanges$, {
        initialValue: this.translocoService.getActiveLang(),
    });
    private _translationTick = signal(0);

    endpointHeaderCopy(ep: ApiEndpoint) {
        const catalogCopy = ep.code
            ? getAppFeatureCatalogCopy(this.translocoService, ep.code)
            : {};
        return resolvePostmanEndpointCopy({
            endpoint: ep,
            catalogTitle:
                catalogCopy.title ?? localizedCatalogFallbackTitle(ep, this._activeLang()),
            catalogDescription: catalogCopy.description ?? ep.description ?? '',
            locale: this._activeLang(),
        });
    }

    endpoint = this._postmanService.selectedEndpoint;
    detailLoading = this._postmanService.detailLoading;
    readonly demoCtaLink = computed(() => getHumanAuthnDemoRoute(this.endpoint()?.code));
    isLoading = this._postmanService.isLoading;
    documentationContent = signal<string>('');
    currentSubscription = signal<ClientSubscription | null>(null);

    // Payment method state - connected to service
    paymentMethod = this._postmanService.paymentMethod;
    showPaymentModal = signal(false);
    isProcessingPayment = signal(false);
    pendingPaymentAmount = signal<string>('0'); // String to preserve precision
    paymentReceiver = signal<string>(''); // Wallet address from backend
    walletBalance = signal<string>('0'); // Current wallet balance

    /** Draft JSON for POST/PATCH/PUT — drives validation and stays in sync with the textarea. */
    readonly bodyDraft = signal<string>('');

    private readonly _validationInputsTick = signal(0);
    private readonly _validationSummaryBanner =
        viewChild<ElementRef<HTMLElement>>('validationSummaryBanner');

    readonly activeRequestTab = signal<'about' | 'params' | 'headers' | 'body'>('params');
    readonly copiedUrl = signal(false);
    readonly sharePopoverId = 'postman-share-dev-popover';
    readonly shareCopiedKind = signal<'link' | 'curl' | null>(null);
    readonly sharePopoverEl = viewChild<ElementRef<HTMLElement>>('sharePopoverEl');
    readonly startTour = output<void>();
    readonly isSandboxActive = this._accountEnv.isSandboxModeActive;
    private _lastEndpointTabSyncKey: string | null = null;

    readonly selectedCountryName = computed(() => {
        this._activeLang();
        const country = this._postmanService.selectedCountry();
        if (!country) return '';
        const worldKey = 'postman.flags.world';
        const translatedWorld = this.translocoService.translate(worldKey);
        const worldLabel =
            translatedWorld && translatedWorld !== worldKey ? translatedWorld : 'Global';
        return formatPostmanCountryDisplayName(
            country,
            this.translocoService.getActiveLang(),
            worldLabel
        );
    });

    readonly selectedCountryFlagUi = computed(() =>
        postmanCountryFlagUi(this._postmanService.selectedCountry() || '')
    );

    readonly countryEndpointTotal = computed(() => {
        const country = this._postmanService.selectedCountry();
        return this._postmanService
            .visibleEndpoints()
            .filter((ep) => endpointMatchesCountryFilter(ep.country, country)).length;
    });

    readonly quickStartEndpoints = computed(() => {
        const country = this._postmanService.selectedCountry();
        const matching = this._postmanService
            .visibleEndpoints()
            .filter((ep) => endpointMatchesCountryFilter(ep.country, country));
        if (!matching.length) return [];

        const picked: ApiEndpoint[] = [];
        const seenCats = new Set<string>();
        for (const ep of matching) {
            const cat = (ep.category || 'other').toLowerCase();
            if (!seenCats.has(cat)) {
                seenCats.add(cat);
                picked.push(ep);
                if (picked.length >= 4) break;
            }
        }
        if (picked.length < 4) {
            for (const ep of matching) {
                if (!picked.some((p) => p.id === ep.id)) {
                    picked.push(ep);
                    if (picked.length >= 4) break;
                }
            }
        }
        return picked;
    });

    quickEndpointIcon(ep: ApiEndpoint): string {
        return resolvePostmanCategoryIcon(ep.category);
    }

    selectQuickEndpoint(ep: ApiEndpoint): void {
        this._postmanService.selectEndpoint(ep);
    }

    fillFirstSandboxSample(): void {
        const profiles = this.postmanSandboxProfiles();
        if (!profiles.length) return;
        const preferred = profiles.find((p) => p.responseType !== 'error') ?? profiles[0];
        this.onSandboxProfileSelect(getPostmanSandboxProfileKey(preferred));
    }

    copyShareLink(): void {
        const ep = this.endpoint();
        if (!ep || typeof window === 'undefined' || !navigator.clipboard) return;
        const url = new URL('/postman', window.location.origin);
        const iso = countryNameToIso(ep.country);
        if (iso) url.searchParams.set('country', iso);
        if (ep.code) url.searchParams.set('code', ep.code);
        void navigator.clipboard.writeText(url.toString()).then(() => {
            this.shareCopiedKind.set('link');
            setTimeout(() => {
                this.shareCopiedKind.set(null);
                this._hideSharePopover();
            }, 900);
        });
    }

    copySafeCurl(): void {
        const ep = this.endpoint();
        if (!ep || typeof navigator === 'undefined' || !navigator.clipboard) return;
        const snippet = buildSafePostmanCurl(ep, this.effectiveRequestUrl(), this.bodyDraft());
        void navigator.clipboard.writeText(snippet).then(() => {
            this.shareCopiedKind.set('curl');
            setTimeout(() => {
                this.shareCopiedKind.set(null);
                this._hideSharePopover();
            }, 900);
        });
    }

    private _hideSharePopover(): void {
        const el = this.sharePopoverEl()?.nativeElement as
            | (HTMLElement & { hidePopover?: () => void })
            | undefined;
        if (el && typeof el.hidePopover === 'function') {
            try {
                if (el.matches(':popover-open')) {
                    el.hidePopover();
                }
            } catch {
                // Ignore
            }
        }
    }

    private readonly _syncTabOnEndpointChange = effect(() => {
        const ep = this.endpoint();
        const key = ep?.code || ep?.id || null;
        if (!ep || key === this._lastEndpointTabSyncKey) return;
        this._lastEndpointTabSyncKey = key;
        untracked(() => {
            if (ep.method !== 'GET' && !(ep.params?.length)) {
                this.activeRequestTab.set('body');
            } else {
                this.activeRequestTab.set('params');
            }
        });
    });

    @HostListener('document:keydown', ['$event'])
    onSendShortcut(event: KeyboardEvent): void {
        if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
            if (!this.endpoint() || this.isLoading() || this.showPaymentModal() || this.subscriptionLocked()) {
                return;
            }
            event.preventDefault();
            this.sendRequest();
        }
    }

    onRequestTabKeydown(event: KeyboardEvent): void {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight' && event.key !== 'Home' && event.key !== 'End') {
            return;
        }
        const order: Array<'about' | 'params' | 'headers' | 'body'> = [];
        if (this.showAboutTab()) order.push('about');
        order.push('params', 'headers');
        if (this.endpoint()?.method !== 'GET') order.push('body');
        if (!order.length) return;

        const currentIdx = order.indexOf(this.activeRequestTab());
        let nextIdx = currentIdx < 0 ? 0 : currentIdx;
        if (event.key === 'ArrowRight') nextIdx = (nextIdx + 1) % order.length;
        else if (event.key === 'ArrowLeft') nextIdx = (nextIdx - 1 + order.length) % order.length;
        else if (event.key === 'Home') nextIdx = 0;
        else if (event.key === 'End') nextIdx = order.length - 1;

        event.preventDefault();
        const nextTab = order[nextIdx];
        this.activeRequestTab.set(nextTab);
        queueMicrotask(() => {
            document.getElementById(`postman-tab-${nextTab}`)?.focus();
        });
    }

    copyEffectiveUrl(): void {
        const url = this.effectiveRequestUrl();
        if (!url || typeof navigator === 'undefined' || !navigator.clipboard) return;
        void navigator.clipboard.writeText(url).then(() => {
            this.copiedUrl.set(true);
            setTimeout(() => this.copiedUrl.set(false), 1600);
        });
    }

    formatCategoryBadge(category: string): string {
        this._activeLang();
        this._translationTick();
        return formatPostmanCategoryLabel(this.translocoService, category, this._activeLang());
    }

    /**
     * When true, show the red "Fix issues" banner and per-field validation lines (after an invalid Send attempt).
     */
    validationUiAfterSendAttempt = signal(false);

    onRequestInputsChanged(): void {
        this._validationInputsTick.update((n) => n + 1);
    }

    readonly showPostmanSandboxProfilePicker = computed(() => {
        const ep = this.endpoint();
        if (!isPostmanSandboxEndpoint(ep?.code)) {
            return false;
        }
        return this._accountEnv.showSandboxStrip();
    });

    readonly postmanSandboxProfiles = computed(() =>
        getPostmanSandboxProfiles(this.endpoint()?.code)
    );

    readonly sandboxProfilePickerValue = computed(() => {
        this._validationInputsTick();
        const ep = this.endpoint();
        return getPostmanSandboxProfilePickerValue(ep?.code, ep?.params);
    });

    readonly selectedSandboxProfile = computed(() => {
        const value = this.sandboxProfilePickerValue();
        if (!value) {
            return null;
        }
        return (
            getPostmanSandboxProfiles(this.endpoint()?.code).find(
                (p) => getPostmanSandboxProfileKey(p) === value
            ) ?? null
        );
    });

    readonly showPostmanSandboxProfileMeta = computed(() =>
        getPostmanSandboxShowProfileMeta(this.endpoint()?.code)
    );

    postmanSandboxI18nKey(
        field: 'title' | 'description' | 'selectLabel' | 'profileMeta'
    ): string {
        const suffix = getPostmanSandboxI18nKey(this.endpoint()?.code);
        return `postman.requestEditor.${suffix}.${field}`;
    }

    onSandboxProfileSelect(profileKey: string): void {
        if (!profileKey) {
            return;
        }

        this._postmanService.selectedEndpoint.update((ep) => {
            if (!ep?.params?.length) {
                return ep;
            }

            const profile = getPostmanSandboxProfiles(ep.code).find(
                (p) => getPostmanSandboxProfileKey(p) === profileKey
            );
            if (!profile) {
                return ep;
            }

            const defaultDocumentType = getPostmanSandboxDefaultDocumentType(ep.code);
            const params = ep.params.map((param) => {
                if (profile.paramOverrides && param.key in profile.paramOverrides) {
                    return { ...param, value: profile.paramOverrides[param.key] ?? '' };
                }

                if (param.key === 'documentNumber') {
                    return { ...param, value: profile.documentNumber };
                }
                if (param.key === 'processNumber') {
                    return {
                        ...param,
                        value: profile.processNumber ?? profile.documentNumber,
                    };
                }
                if (param.key === 'plate') {
                    return {
                        ...param,
                        value: profile.plate ?? profile.documentNumber,
                    };
                }
                if (param.key === 'vin') {
                    return {
                        ...param,
                        value: profile.vin ?? profile.documentNumber,
                    };
                }
                if (param.key === 'folio') {
                    return {
                        ...param,
                        value: profile.folio ?? profile.documentNumber,
                    };
                }
                if (param.key === 'documentType' && defaultDocumentType) {
                    return { ...param, value: defaultDocumentType };
                }
                if (param.key === 'expeditionDate' && profile.expeditionDate) {
                    return { ...param, value: profile.expeditionDate };
                }
                if (param.key === 'city') {
                    const config = getPostmanSandboxConfig(ep.code);
                    if (config?.defaultCity) {
                        return { ...param, value: config.defaultCity };
                    }
                }
                if (param.key === 'quality') {
                    const config = getPostmanSandboxConfig(ep.code);
                    if (config?.defaultQuality) {
                        return { ...param, value: config.defaultQuality };
                    }
                }
                if (param.key === 'dateOfBirth') {
                    const config = getPostmanSandboxConfig(ep.code);
                    if (profile.birthDate) {
                        return { ...param, value: profile.birthDate };
                    }
                    if (config?.defaultDateOfBirth) {
                        return { ...param, value: config.defaultDateOfBirth };
                    }
                }
                if (param.key === 'expirationDate') {
                    const config = getPostmanSandboxConfig(ep.code);
                    if (config?.defaultExpirationDate) {
                        return { ...param, value: config.defaultExpirationDate };
                    }
                }
                return param;
            });

            return { ...ep, params };
        });
        this.onRequestInputsChanged();
    }

    formatSandboxProfileLabel = formatPostmanSandboxProfileLabel;

    trackSandboxProfileKey = getPostmanSandboxProfileKey;

    readonly showDependencyGuidanceBanner = computed(() =>
        endpointShowsGroupedRequestGuidance(this.endpoint())
    );

    readonly dependencyGuidanceKind = computed(() =>
        getPostmanDependencyGuidanceKind(this.endpoint())
    );

    readonly xorGuidanceHasSerial = computed(() => {
        const layout = getPostmanXorParamLayout(this.endpoint());

        return layout.kind === 'xor' && layout.serialRows.length > 0;
    });

    readonly endpointHasDateFormatDeps = computed(() =>
        (this.endpoint()?.dependencies ?? []).some((d) => !!d.dateFormat)
    );

    readonly primaryDependencyDateFormat = computed(() => {
        const d = (this.endpoint()?.dependencies ?? []).find((x) => x.dateFormat);
        return d?.dateFormat ?? 'dd/MM/yyyy';
    });

    readonly requestValidationIssues = computed(() => {
        this._validationInputsTick();
        const ep = this.endpoint();
        const draft =
            ep?.method === 'GET' || ep?.method === 'DELETE' ? null : this.bodyDraft();
        return getPostmanRequestValidationIssues(ep, draft, { lenientEmptyXor: true });
    });

    /** Issues shown in the top summary banner after a failed Send (covers completely blank XOR endpoints). */
    readonly displayedValidationIssues = computed<PostmanValidationIssue[]>(() => {
        const issues = this.requestValidationIssues();
        if (issues.length > 0 || !this.validationUiAfterSendAttempt() || this.canSendRequest()) {
            return issues;
        }
        const fallbackKey = this.xorGuidanceHasSerial()
            ? 'postman.requestEditor.validation.groupedModesBodyWithSerial'
            : 'postman.requestEditor.validation.groupedModesBody';
        return [{ field: '', translationKey: fallbackKey, translationParams: {} }];
    });

    readonly visibleXorDocumentRows = computed(() => {
        this._validationInputsTick();
        const ep = this.endpoint();
        const L = getPostmanXorParamLayout(ep);
        if (L.kind !== 'xor') {
            return [];
        }
        return filterVisibleXorDocumentRows(ep, L.documentRows);
    });

    /** Issues tied to JSON body (invalid JSON or dependency field keys). */
    readonly bodyLevelValidationIssues = computed(() => {
        const ep = this.endpoint();
        if (!ep || ep.method === 'GET' || ep.method === 'DELETE') return [];
        const depKeys = new Set((ep.dependencies ?? []).map((d) => d.field));
        return this.requestValidationIssues().filter(
            (i) =>
                !i.field ||
                i.translationKey === 'postman.requestEditor.validation.invalidJsonBody' ||
                depKeys.has(i.field)
        );
    });

    readonly postmanXorParamLayout = computed(() => getPostmanXorParamLayout(this.endpoint()));

    readonly mexicoLicenseCurpNumber = computed(() => {
        this._validationInputsTick();
        const ep = this.endpoint();
        return ep ? resolveMexicoLicenseUi(ep).curpDocumentNumber : '';
    });

    readonly mexicoLicenseCedulaNumber = computed(() => {
        this._validationInputsTick();
        const ep = this.endpoint();
        return ep ? resolveMexicoLicenseUi(ep).cedulaDocumentNumber : '';
    });

    readonly documentTypeConditionalDobValues = computed(() => {
        this._validationInputsTick();
        const ep = this.endpoint();
        const L = getPostmanXorParamLayout(ep);
        if (L.kind !== 'xor') {
            return null;
        }
        const visible = filterVisibleXorDocumentRows(ep, L.documentRows);
        const hasVisibleDob = visible.some((r) => r.param.key === 'dateOfBirth');
        if (!hasVisibleDob) {
            return null;
        }
        const deps = (ep?.dependencies ?? []).filter(
            (d) =>
                d &&
                typeof d.field === 'string' &&
                isClientVisibleBatchDependencyField(d.field)
        );
        const dob = deps.find(
            (d) => d.field === 'dateOfBirth' && (d.requiredWhen?.in?.length ?? 0) > 0
        );
        return dob?.requiredWhen?.in?.join(', ') ?? null;
    });

    /**
     * Key column shows a trailing * for unconditionally required, conditionally required,
     * or Option-mode-required params in XOR cards.
     */
    paramShowsRequiredKeyAsterisk(
        param: {
            key?: string;
            required?: boolean;
            requiredWhen?: { in?: string[] };
        },
        optionMode?: PostmanXorOptionMode | null
    ): boolean {
        return isParamRequiredInPostmanUi(this.endpoint(), param, optionMode);
    }

    requiredFieldLegendText(): string {
        return this.translocoService
            .translate('postman.requestEditor.params.requiredFieldLegend')
            .replace(/^\*\s*/, '');
    }

    xorOptionRequiredSummary(
        rows: readonly PostmanParamRowRef[],
        optionMode: PostmanXorOptionMode
    ): string {
        return getRequiredFieldKeysForXorOption(this.endpoint(), rows, optionMode).join(', ');
    }

    readonly catalogParamKeys = computed<Set<string>>(() => {
        const ep = this.endpoint();
        const keys = new Set<string>();
        if (!ep) return keys;
        for (const dep of ep.dependencies ?? []) {
            if (dep?.field?.trim()) keys.add(dep.field.trim());
        }
        for (const locale of Object.values(ep.docs ?? {})) {
            for (const row of locale?.params ?? []) {
                if (row?.field?.trim()) keys.add(row.field.trim());
            }
        }
        return keys;
    });

    isCatalogParam(param: NonNullable<ApiEndpoint['params']>[number]): boolean {
        if (param.readonlyKey || param.system === 'includeCost') return true;
        const key = param.key?.trim();
        return !!key && this.catalogParamKeys().has(key);
    }

    paramDescriptionTokens(
        param: NonNullable<ApiEndpoint['params']>[number],
        optionMode?: PostmanXorOptionMode | null
    ): ParamDescriptionToken[] {
        return parseInlineParamDescription(this.paramDescriptionText(param, optionMode));
    }

    paramDescriptionText(
        param: NonNullable<ApiEndpoint['params']>[number],
        optionMode?: PostmanXorOptionMode | null
    ): string {
        if (param.key === 'sexo') {
            if (optionMode === 'name') {
                return this.translocoService.translate(
                    'postman.requestEditor.params.xorSexoNameDescription'
                );
            }
            if (optionMode === 'document') {
                return this.translocoService.translate(
                    'postman.requestEditor.params.xorSexoDocumentDescription'
                );
            }
        }
        return param.description ?? '';
    }

    paramHintId(
        item: PostmanParamRowRef,
        optionMode?: PostmanXorOptionMode | null
    ): string {
        return `postman-param-hint-${optionMode || 'flat'}-${item.index}`;
    }

    paramErrorId(
        item: PostmanParamRowRef,
        optionMode?: PostmanXorOptionMode | null
    ): string {
        return `postman-param-err-${optionMode || 'flat'}-${item.index}`;
    }

    paramDescribedById(
        item: PostmanParamRowRef,
        optionMode?: PostmanXorOptionMode | null
    ): string | null {
        const ids: string[] = [];
        if (item.param.dateFormat) {
            ids.push(this.paramHintId(item, optionMode));
        }
        if (this.firstIssueVisibleForField(item.param.key)) {
            ids.push(this.paramErrorId(item, optionMode));
        }
        return ids.length ? ids.join(' ') : null;
    }

    firstIssueForField(field: string | null | undefined): PostmanValidationIssue | null {
        if (!field) return null;
        return this.requestValidationIssues().find((i) => i.field === field) ?? null;
    }

    /** Like firstIssueForField but surfaces date format / future-date errors immediately when non-empty. */
    firstIssueVisibleForField(field: string | null | undefined): PostmanValidationIssue | null {
        const issue = this.firstIssueForField(field);
        if (!issue) return null;
        if (this.validationUiAfterSendAttempt()) {
            return issue;
        }
        if (
            issue.translationKey === 'createBatch.invalidDateFormat' ||
            issue.translationKey === 'postman.requestEditor.validation.futureDateNotAllowed'
        ) {
            return issue;
        }
        return null;
    }

    /**
     * Options for enum-backed params; if current value is not in the enum (legacy state), prepend it so the select stays valid.
     */
    /**
     * URL bar: reflects path-param endpoints (e.g. Bogotá taxi `.../plate/:plate`)
     * once required segments are filled; otherwise the catalog base URL.
     */
    effectiveRequestUrl(): string {
        const ep = this.endpoint();
        if (!ep) {
            return '';
        }
        return buildPostmanEffectiveUrl(ep);
    }

    paramValueOptions(param: NonNullable<ApiEndpoint['params']>[number]): string[] {
        const list = param.enum;
        if (!list?.length) {
            return [];
        }
        const filtered = param.key === 'sexo' ? filterPostmanSexoEnumOptions(list) : [...list];
        const v = (param.value ?? '').trim();
        if (v && !filtered.includes(v)) {
            return [v, ...filtered];
        }
        return filtered;
    }

    /**
     * Coerces known aliases (e.g. Female → FEMENINO) before send/validation.
     */
    isDateParam = isPostmanDateParam;

    paramDatePlaceholder(param: NonNullable<ApiEndpoint['params']>[number]): string {
        const fmt = (param.dateFormat || 'dd/MM/yyyy').trim();
        return fmt.toUpperCase();
    }

    paramDateMaxIso(param: NonNullable<ApiEndpoint['params']>[number]): string | null {
        return isPostmanFutureDateRestricted(param) ? todayLocalIsoDate() : null;
    }

    paramDatePickerValue(param: NonNullable<ApiEndpoint['params']>[number]): string {
        if (!param.dateFormat) return '';
        return wireDateToPickerValue(param.value, param.dateFormat);
    }

    onDateTextParamChange(
        item: PostmanParamRowRef,
        rawValue: string,
        mexicoLicenseMode?: MexicoLicenseInputMode
    ): void {
        const format = item.param.dateFormat || 'dd/MM/yyyy';
        const cleaned = sanitizePostmanDateTextInput(String(rawValue ?? ''), format);
        this.onParamValueChange(item, cleaned, mexicoLicenseMode);
    }

    onDateParamPickerChange(
        item: PostmanParamRowRef,
        pickerValue: string,
        mexicoLicenseMode?: MexicoLicenseInputMode
    ): void {
        if (!item.param.dateFormat) return;
        const wireValue = pickerValueToWireDate(pickerValue, item.param.dateFormat);
        this.onParamValueChange(item, wireValue, mexicoLicenseMode);
    }

    openNativeDatePicker(inputEl: HTMLInputElement): void {
        const pickerInput = inputEl as HTMLInputElement & { showPicker?: () => void };
        if (typeof pickerInput.showPicker === 'function') {
            try {
                pickerInput.showPicker();
            } catch {
                inputEl.focus();
            }
        }
    }

    coerceParamValue(key: string, value: string): string {
        if (key === 'sexo') {
            return normalizePostmanSexoValue(value);
        }

        return value;
    }

    paramOptionDisplayLabel(
        param: NonNullable<ApiEndpoint['params']>[number],
        opt: string
    ): string {
        if (param.key === 'sexo') {
            const labelKey = getPostmanSexoLabelKey(opt);
            if (labelKey) {
                return this.translocoService.translate(labelKey);
            }
        }

        return opt;
    }

    priceDisplay = computed(() => {
        const ep = this.endpoint();
        const method = this.paymentMethod();
        if (!ep) return null;
        if (method === 'x402') {
            const cost = ep.estimatedCost ?? 0;
            return { type: 'avax' as const, value: formatPostmanPriceForDisplay(cost, 5) };
        }
        const basePrice = ep.estimatedCost ?? 0;
        const sub = this.currentSubscription();
        const plan = sub?.subscriptionPlan;
        const effective = this.getEffectivePrice(basePrice, plan);
        const premiumBase = ep.estimatedPremiumCost ?? basePrice;
        const effectivePremium = this.getEffectivePrice(premiumBase, plan);

        if (hasDynamicQueryPriceRange(ep)) {
            return {
                type: 'creditsRange' as const,
                standard: formatPostmanPriceForDisplay(effective),
                premium: formatPostmanPriceForDisplay(effectivePremium),
            };
        }

        return { type: 'credits' as const, value: formatPostmanPriceForDisplay(effective) };
    });

    readonly dynamicQuerySlaUrl = COLOMBIA_CEDULA_SLA_URL;

    dynamicQueryTooltip(ep?: ApiEndpoint | null): string {
        if (isSanctionsDocumentBilledEndpoint(ep)) {
            const lang = String(this.translocoService.getActiveLang() || 'en')
                .split('-')[0]
                .toLowerCase();
            if (lang === 'es') {
                return 'Consulta por nombre (fullName): tarifa estándar. Consulta por documento (documentType + documentNumber sin fullName): resuelve el nombre oficial primero y aplica la tarifa de documento.';
            }
            return 'Name screening (fullName provided): standard rate. Document lookup (documentType + documentNumber without fullName): resolves the official name first and bills the document lookup tier.';
        }
        return this.translocoService.translate('postman.dynamicQuery.preRequestHint');
    }

    /** About tab is visible when docs are loading, present, or legacy markdown exists. */
    showAboutTab = computed(() => {
        if (this.detailLoading()) return true;
        const ep = this.endpoint();
        if (ep?.docs && Object.keys(ep.docs).length) return true;
        return !!this.documentationContent();
    });

    private _syncWorkspaceSubscription(): void {
        if (!this._postmanService.canUseWorkspacePostmanApis()) {
            this.currentSubscription.set(null);
            return;
        }
        this._subscriptionService.getMySubscription().subscribe({
            next: (res) => this.currentSubscription.set(res?.data ?? null),
            error: () => this.currentSubscription.set(null),
        });
    }

    constructor() {
        this.translocoService.events$
            .pipe(
                filter((event) => event.type === 'translationLoadSuccess' || event.type === 'langChanged'),
                takeUntilDestroyed()
            )
            .subscribe(() => {
                this._translationTick.update((n) => n + 1);
                this._cdr.markForCheck();
            });

        this._syncWorkspaceSubscription();
        this._userService.user$
            .pipe(
                skip(1),
                map((user) => ({
                    identityKey: (user as any)?._id || (user as any)?.id || null,
                    workspacePostman: this._postmanService.canUseWorkspacePostmanApis(),
                })),
                distinctUntilChanged(
                    (a, b) => a.identityKey === b.identityKey && a.workspacePostman === b.workspacePostman
                )
            )
            .subscribe(() => this._syncWorkspaceSubscription());

        let lastValidationResetEndpointCode: string | null | undefined;
        effect(() => {
            const code = this.endpoint()?.code ?? null;
            if (lastValidationResetEndpointCode === code) {
                return;
            }
            lastValidationResetEndpointCode = code;
            this.validationUiAfterSendAttempt.set(false);
        });

        // Effect to handle 402 Payment Required errors from backend
        effect(() => {
            const error = this._postmanService.error();
            // Check if error is 402 Payment Required
            if (error && error.status === 402) {
                // Backend returns details in error.error object
                // { wallet: "0x...", amount: "0.001", price: "0.001 AVAX", ... }
                const details = error.error;
                if (details && details.wallet && details.amount) {
                    console.log('Payment Required:', details);

                    this.pendingPaymentAmount.set(details.amount);
                    this.paymentReceiver.set(details.wallet);

                    // Fetch current balance before showing modal
                    this.fetchBalance().then(() => {
                        this.showPaymentModal.set(true);
                    });
                }
            }
        });

        // Effect to clear payment header on successful response
        effect(() => {
            const res = this._postmanService.response();
            // If response is successful (2xx) and we are using x402
            if (res && res.status >= 200 && res.status < 300 && this.paymentMethod() === 'x402') {
                const ep = this.endpoint();
                if (ep && ep.headers) {
                    const header = ep.headers.find((h) => h.key === 'x-payment-tx');
                    if (header && header.value) {
                        console.log('Clearing used payment transaction header');
                        header.value = '';
                    }
                }
            }
        });

        // Effect: sync the includeCost system param row when payment method changes.
        let _lastPaymentMethodForCostSync: 'credits' | 'x402' | null = null;
        effect(() => {
            const method = this.paymentMethod();
            if (method === _lastPaymentMethodForCostSync) return;
            _lastPaymentMethodForCostSync = method;

            const ep = this.endpoint();
            if (!ep) return;

            const updated = syncPostmanIncludeCostParam(ep, method);
            if (updated !== ep) {
                this._postmanService.selectedEndpoint.set(updated);
            }
        });

        effect((onCleanup) => {
            const ep = this.endpoint();

            // Handle Body
            if (ep && ep.body) {
                this.bodyDraft.set(JSON.stringify(ep.body, null, 2));
            } else {
                this.bodyDraft.set('');
            }

            // Handle Documentation Fetching
            if (ep && ep.documentationUrl) {
                const loadDocs = (lang: string) => {
                    const url = ep.documentationUrl!;
                    // Assume url structure like: docs/path/to/file.md
                    // transform to: docs/path/to/{lang}/file.md
                    // We need to insert the lang code before the filename
                    const parts = url.split('/');
                    const filename = parts.pop();
                    const basePath = parts.join('/');

                    // Supported langs: en, es. Default to en if not es.
                    const targetLang = lang === 'es' ? 'es' : 'en';

                    const finalUrl = `${basePath}/${targetLang}/${filename}`;

                    this._httpClient.get(finalUrl, { responseType: 'text' }).subscribe({
                        next: (content) => this.documentationContent.set(content),
                        error: () => {
                            // Fallback to en if specific lang fails (though we default above)
                            // This double check helps if e.g. 'fr' is requested, it defaults to 'en', but if 'en' fails...
                            if (targetLang !== 'en') {
                                const fallbackUrl = `${basePath}/en/${filename}`;
                                this._httpClient
                                    .get(fallbackUrl, { responseType: 'text' })
                                    .subscribe({
                                        next: (c) => this.documentationContent.set(c),
                                        error: () => this.documentationContent.set(''),
                                    });
                            } else {
                                this.documentationContent.set('');
                            }
                        },
                    });
                };

                // Initial Load
                loadDocs(this.translocoService.getActiveLang());

                // Subscribe to lang changes
                const sub = this.translocoService.langChanges$.subscribe((lang) => {
                    loadDocs(lang);
                });

                onCleanup(() => {
                    sub.unsubscribe();
                });
            } else {
                this.documentationContent.set('');
            }
        });

        // Effect to update headers based on payment method
        effect(() => {
            const ep = this.endpoint();
            const method = this.paymentMethod();

            if (!ep || !ep.headers) return;

            if (method === 'x402') {
                // Remove Authorization header and add wallet headers
                ep.headers = ep.headers.filter((h) => h.key !== 'Authorization');

                // Add wallet address header if not present
                if (!ep.headers.find((h) => h.key === 'x-wallet-address')) {
                    ep.headers.push({
                        key: 'x-wallet-address',
                        value: this._walletService.getAddress(),
                    });
                }

                // Add payment tx header if not present (empty initially)
                if (!ep.headers.find((h) => h.key === 'x-payment-tx')) {
                    ep.headers.push({
                        key: 'x-payment-tx',
                        value: '',
                    });
                }
            } else {
                // JWT mode - remove wallet headers and add Authorization
                ep.headers = ep.headers.filter(
                    (h) => h.key !== 'x-wallet-address' && h.key !== 'x-payment-tx'
                );

                // Add Authorization header if not present
                if (!ep.headers.find((h) => h.key === 'Authorization')) {
                    const token = localStorage.getItem('accessToken');
                    ep.headers.push({
                        key: 'Authorization',
                        value: token ? `Bearer ${token}` : 'Bearer <token>',
                    });
                }
            }
        });
    }

    updateBody(value: string) {
        this.bodyDraft.set(value);
        this.onRequestInputsChanged();
        try {
            this.endpoint()!.body = JSON.parse(value);
        } catch {
            /* invalid JSON — validation surfaces issue; keep last parsed body if any */
        }
    }

    addParam() {
        this._postmanService.selectedEndpoint.update((ep) => {
            if (!ep) return ep;
            const params = [...(ep.params ?? [])];
            params.push({
                key: '',
                value: '',
                description: '',
                type: 'string',
                required: false,
            });
            return { ...ep, params };
        });
        this.onRequestInputsChanged();
    }

    /**
     * XOR Option A/B rows are catalog-defined: reset value only so dependency keys stay aligned.
     */
    clearXorParamRow(item: PostmanParamRowRef): void {
        this._postmanService.selectedEndpoint.update((ep) => {
            if (!ep?.params || item.index < 0 || item.index >= ep.params.length) return ep;
            if (ep.params[item.index] !== item.param) return ep;
            const params = ep.params.map((p, i) => (i === item.index ? { ...p, value: '' } : p));
            return { ...ep, params };
        });
        this.onRequestInputsChanged();
    }

    isMexicoLicenseGroupInactive(group: MexicoLicenseInputMode): boolean {
        return isMexicoLicenseGroupInactiveUtil(this.endpoint(), group);
    }

    onMexicoLicenseDocumentNumberChange(
        mode: 'curp' | 'cedula',
        value: string
    ): void {
        this._postmanService.selectedEndpoint.update((ep) => {
            if (!ep) return ep;
            return mode === 'curp'
                ? setMexicoLicenseCurpNumber(ep, value)
                : setMexicoLicenseCedulaNumber(ep, value);
        });
        this.onRequestInputsChanged();
    }

    clearMexicoLicenseGroup(mode: MexicoLicenseInputMode): void {
        if (mode === 'none') return;
        this._postmanService.selectedEndpoint.update((ep) => {
            if (!ep) return ep;
            return clearMexicoLicenseInputMode(ep, mode);
        });
        this.onRequestInputsChanged();
    }

    onParamValueChange(
        item: PostmanParamRowRef,
        value: string,
        mexicoLicenseMode?: MexicoLicenseInputMode
    ): void {
        this._postmanService.selectedEndpoint.update((ep) => {
            if (!ep?.params || item.index < 0 || item.index >= ep.params.length) return ep;
            if (ep.params[item.index] !== item.param) return ep;
            const params = ep.params.map((p, i) =>
                i === item.index ? { ...p, value } : p
            );
            let next: ApiEndpoint = { ...ep, params };
            if (mexicoLicenseMode === 'name') {
                next = prepareMexicoLicenseEndpoint({
                    ...next,
                    mexicoLicenseUi: {
                        curpDocumentNumber: '',
                        cedulaDocumentNumber: '',
                    },
                });
            }
            return next;
        });
        this.onRequestInputsChanged();
    }

    canDeleteParamRow(
        isRequired: boolean,
        xOrOptionRow?: boolean,
        mexicoLicenseMode?: MexicoLicenseInputMode
    ): boolean {
        return canDeletePostmanParamRow(isRequired, xOrOptionRow, mexicoLicenseMode);
    }

    onDeleteParamRow(
        item: PostmanParamRowRef,
        xOrOptionRow?: boolean,
        mexicoLicenseMode?: MexicoLicenseInputMode
    ): void {
        if (mexicoLicenseMode && mexicoLicenseMode !== 'none') {
            this._postmanService.selectedEndpoint.update((ep) => {
                if (!ep) return ep;
                const cleared = clearMexicoLicenseInputMode(ep, mexicoLicenseMode);
                return cleared;
            });
            this.onRequestInputsChanged();
            return;
        }
        if (xOrOptionRow) {
            this.clearXorParamRow(item);
            return;
        }
        if (isParamRequiredInPostmanUi(this.endpoint(), item.param, null)) {
            return;
        }
        this.removeParam(item.index);
    }

    removeParam(index: number) {
        this._postmanService.selectedEndpoint.update((ep) => {
            if (!ep?.params) return ep;
            if (index < 0 || index >= ep.params.length) return ep;
            const target = ep.params[index];
            if (target && isParamRequiredInPostmanUi(ep, target, null)) {
                return ep;
            }
            const params = ep.params.filter((_, i) => i !== index);
            return { ...ep, params };
        });
        this.onRequestInputsChanged();
    }

    addHeader() {
        if (!this.endpoint()!.headers) {
            this.endpoint()!.headers = [];
        }
        this.endpoint()!.headers!.push({ key: '', value: '' });
    }

    removeHeader(index: number) {
        this.endpoint()!.headers!.splice(index, 1);
    }

    readonly subscriptionLocked = computed(() => endpointNeedsSubscriptionUpgrade(this.endpoint()));

    readonly hasPaidSubscription = computed(() =>
        clientHasActivePaidSubscription(this.currentSubscription())
    );

    canSendRequest(): boolean {
        const ep = this.endpoint();
        if (!ep || this.subscriptionLocked()) return false;
        const draft =
            ep.method === 'GET' || ep.method === 'DELETE' ? null : this.bodyDraft();
        return isPostmanRequestValid(ep, draft);
    }

    sendRequest() {
        // Just send the request. If x402 is selected and no payment provided,
        // the backend will return 402, which we catch in the effect above.
        if (this.subscriptionLocked()) return;
        if (!this.canSendRequest()) {
            this.validationUiAfterSendAttempt.set(true);
            if (this.activeRequestTab() === 'about' || this.activeRequestTab() === 'headers') {
                const ep = this.endpoint();
                if (
                    ep?.method !== 'GET' &&
                    this.bodyLevelValidationIssues().length > 0 &&
                    !(ep?.params?.length)
                ) {
                    this.activeRequestTab.set('body');
                } else {
                    this.activeRequestTab.set('params');
                }
            }
            requestAnimationFrame(() => {
                const banner = this._validationSummaryBanner()?.nativeElement;
                if (banner) {
                    banner.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
                    banner.focus({ preventScroll: true });
                }
            });
            return;
        }
        this._postmanService.sendRequest(this.endpoint()!);
    }

    cancelPayment() {
        this.showPaymentModal.set(false);
        this.isProcessingPayment.set(false);
    }

    async executePayment() {
        const ep = this.endpoint();
        if (!ep) return;

        this.isProcessingPayment.set(true);

        try {
            // Execute payment via wallet service
            const amount = this.pendingPaymentAmount();
            const contractAddress = this.paymentReceiver(); // Address from backend 402 response

            if (!contractAddress) {
                throw new Error('No payment receiver address found');
            }

            // Use backend provided amount directly (it is already formatted as string)
            const serviceId = ep.code || 'api-call';
            const requestId = `req_${Date.now()}`;

            const { tx, signerAddress } = await this._walletService.payForService(
                contractAddress,
                serviceId,
                requestId,
                amount
            );

            console.log('Payment transaction sent:', tx.hash);

            // Wait for confirmation
            await tx.wait();
            console.log('Payment confirmed!');

            // Inject Payment Headers
            // Use the address that actually signed the transaction
            const walletAddress = signerAddress;

            if (!ep.headers) {
                ep.headers = [];
            }

            // Remove old payment headers
            ep.headers = ep.headers.filter(
                (h) => h.key !== 'x-payment-tx' && h.key !== 'x-wallet-address'
            );

            // Add new payment headers
            ep.headers.push({ key: 'x-payment-tx', value: tx.hash });
            ep.headers.push({ key: 'x-wallet-address', value: signerAddress });
            ep.headers.push({ key: 'x-payment-amount', value: amount });

            // Close modal
            this.showPaymentModal.set(false);
            this.isProcessingPayment.set(false);

            // Retry the request with the payment proof
            this._postmanService.sendRequest(ep);
        } catch (error: any) {
            console.error('Payment error:', error);

            this.isProcessingPayment.set(false);
            alert('Payment failed: ' + (error.message || 'Unknown error'));
        }
    }

    async fetchBalance() {
        try {
            const balance = await this._walletService.getBalance();
            this.walletBalance.set(balance);
        } catch (e) {
            console.error('Failed to fetch balance', e);
            this.walletBalance.set('0');
        }
    }

    getRemainingBalance(): string {
        const current = parseFloat(this.walletBalance());
        const cost = parseFloat(this.pendingPaymentAmount());
        const remaining = current - cost;
        return remaining > 0 ? remaining.toFixed(5) : '0.00000';
    }

    canAfford(): boolean {
        const current = parseFloat(this.walletBalance());
        const cost = parseFloat(this.pendingPaymentAmount());
        return current >= cost;
    }

    formatBalance(balance: string): string {
        return parseFloat(balance).toFixed(5);
    }

    getEffectivePrice(basePrice: number, plan: SubscriptionPlan | undefined): number {
        if (!basePrice || !plan?.discount) return basePrice;
        const d = plan.discount;
        const discount = d.discount ?? 0;
        if (!discount) return basePrice;
        if (d.type === 'amount') {
            return Math.max(0, basePrice - discount);
        }
        return Math.max(0, basePrice * (1 - discount / 100));
    }

    renderMarkdown(text: string): string {
        if (!text) return '';

        // 1. Placeholder for Code Blocks to prevent interference
        const codeBlocks: string[] = [];
        let processed = text.replace(/```([\s\S]*?)```/gim, (match, content) => {
            codeBlocks.push(content);
            return `__CODE_BLOCK_${codeBlocks.length - 1}__`;
        });

        // 2. Placeholder for Inline Code
        const inlineCodes: string[] = [];
        processed = processed.replace(/`([^`]+)`/gim, (match, content) => {
            inlineCodes.push(content);
            return `__INLINE_CODE_${inlineCodes.length - 1}__`;
        });

        // 3. Simple Table Parser
        // Remove separator rows like |---|---|
        processed = processed.replace(/^\|?(\s*:?-+:?\s*\|)+\s*$/gim, '');

        // Parse rows | cell | cell |
        processed = processed.replace(/^\|(.*)\|$/gim, (match, content) => {
            const cells = content
                .split('|')
                .map((c: string) => c.trim())
                .filter((c: string) => c !== ''); // simple filter
            // If it looks like a table row (has cells)
            if (cells.length > 0) {
                const rowHtml = cells
                    .map(
                        (c: string) =>
                            `<td class="border px-4 py-2 border-slate-200 dark:border-slate-700">${c}</td>`
                    )
                    .join('');
                return `<tr>${rowHtml}</tr>`;
            }
            return match;
        });

        // Wrap adjacent text rows that look like <tr> in a <table>
        // Grouping adjacent <tr>...</tr> lines
        // This is a naive implementation but works for simple blocks
        let inTable = false;
        const lines = processed.split('\n');
        let outputLines = [];

        for (let line of lines) {
            if (line.trim().startsWith('<tr>')) {
                if (!inTable) {
                    outputLines.push(
                        '<div class="overflow-x-auto my-4"><table class="border-collapse w-full text-sm">'
                    );
                    inTable = true;
                }
                outputLines.push(line);
            } else {
                if (inTable) {
                    outputLines.push('</table></div>');
                    inTable = false;
                }
                outputLines.push(line);
            }
        }
        if (inTable) outputLines.push('</table></div>');
        processed = outputLines.join('\n');

        // 4. Basic formatting
        processed = processed
            // Custom Tabs components (stripping for now)
            .replace(/<Tabs>/g, '')
            .replace(/<\/Tabs>/g, '')
            .replace(
                /<TabItem value="(.*?)" label="(.*?)">/g,
                '<div class="font-bold mt-4 mb-2 text-xs uppercase tracking-wider text-slate-500">$2</div>'
            )
            .replace(/<\/TabItem>/g, '')

            // Headers
            .replace(/^### (.*$)/gim, '<h3 class="text-lg font-bold mt-6 mb-2">$1</h3>')
            .replace(
                /^## (.*$)/gim,
                '<h2 class="text-xl font-bold mt-8 mb-4 border-b dark:border-slate-700 pb-2">$1</h2>'
            )
            .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mt-2 mb-6">$1</h1>')

            // Bold - Italic
            .replace(/\*\*(.*)\*\*/gim, '<b>$1</b>')
            .replace(/\*(.*)\*/gim, '<i>$1</i>')

            // Horizontal Rule
            .replace(/^---/gm, '<hr class="my-6 border-slate-200 dark:border-slate-700"/>')

            // Lists
            .replace(/^\- (.*$)/gim, '<ul class="list-disc pl-5 my-1"><li>$1</li></ul>');

        // Fix adjacent lists
        processed = processed.replace(/<\/ul>\s*<ul class="list-disc pl-5 my-1">/gim, '');

        // 5. Restore Placeholders
        // Restore Code Blocks
        processed = processed.replace(/__CODE_BLOCK_(\d+)__/g, (match, index) => {
            return `<pre class="bg-slate-100 dark:bg-slate-800 p-3 rounded-lg overflow-x-auto my-4 border dark:border-slate-700 text-sm font-mono text-slate-700 dark:text-slate-300"><code>${codeBlocks[parseInt(index)]}</code></pre>`;
        });

        // Restore Inline Code
        processed = processed.replace(/__INLINE_CODE_(\d+)__/g, (match, index) => {
            return `<code class="bg-slate-200 dark:bg-slate-700 rounded px-1.5 py-0.5 text-xs font-mono text-slate-700 dark:text-slate-200">${inlineCodes[parseInt(index)]}</code>`;
        });

        return processed;
    }
}
