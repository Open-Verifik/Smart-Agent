import { HttpErrorResponse } from '@angular/common/http';
import {
  Component,
  ElementRef,
  HostListener,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DomSanitizer, SafeResourceUrl, SafeUrl } from '@angular/platform-browser';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslocoPipe } from '@jsverse/transloco';
import { readAccountAccessRefusal } from 'app/core/account/account-access';
import { AccountEnvironmentService } from 'app/core/account/account-environment.service';
import { AccountLimitCardComponent } from 'app/core/account/account-limit-card.component';
import { isSafePdfDataUrl, isSafeRasterImageDataUrl } from 'app/core/security/safe-url.util';
import { PostmanService } from '../postman.service';
import { JsonTableComponent } from './json-table.component';
import { extractRuesPrintSummary } from './postman-rues-print.util';
import { environment } from '../../../../environments/environment';
import {
    COLOMBIA_CEDULA_SLA_URL,
    formatCreditsForDisplay,
    parseBillingFromResponse,
} from '../postman-billing.util';
import {
    extractFirstAuditImageDeep,
    isTinyAuditPlaceholder,
    normalizeImageDataUrl,
    redactAuditImages,
} from '../postman-audit-image.util';
import { readSubscriptionRequiredError } from '../postman-subscription-access.util';
import { PostmanSubscriptionLockCardComponent } from '../subscription-lock/postman-subscription-lock-card.component';

/** Stable numeric string for endpoint price display (same idea as Postman request editor). */
function formatPostmanCreditsPrice(value: number, maxDecimals = 6): string {
  if (!Number.isFinite(value)) {
    return '0';
  }
  return parseFloat(value.toFixed(maxDecimals)).toString();
}

@Component({
  selector: 'postman-response-viewer',
  standalone: true,
  imports: [CommonModule, JsonTableComponent, RouterModule, MatButtonModule, MatIconModule, MatTooltipModule, TranslocoPipe, PostmanSubscriptionLockCardComponent, AccountLimitCardComponent],
  host: { class: 'flex h-full min-h-0 w-full min-w-0 flex-col overflow-hidden' },
  template: `
    <div
      data-tour-target="response"
      class="flex h-full min-h-0 flex-col overflow-hidden bg-white dark:bg-slate-900"
    >
      <!-- Crisp 44px Postman Response Status Strip -->
      <div
        class="flex h-11 flex-shrink-0 items-center justify-between gap-2 border-b border-slate-200 bg-white px-3.5 dark:border-slate-800 dark:bg-slate-900 sm:px-4"
      >
        <div class="flex min-w-0 items-center gap-2.5 text-xs">
          <span class="font-semibold text-slate-800 dark:text-slate-100">
            {{ 'postman.responseViewer.title' | transloco }}
          </span>
          @if (response(); as res) {
            <span
              class="inline-flex shrink-0 items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums"
              [ngClass]="{
                'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-400':
                  res.status >= 200 && res.status < 300,
                'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300':
                  res.status >= 300 && res.status < 400,
                'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-400':
                  res.status >= 400,
              }"
            >
              {{ res.status }} {{ res.statusText }}
            </span>
            <span class="shrink-0 font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
              {{ responseTime() ?? '--' }} ms
            </span>
            @if (responseSizeLabel(); as sizeLabel) {
              <span class="hidden shrink-0 font-mono text-[11px] tabular-nums text-slate-400 dark:text-slate-500 sm:inline">
                {{ sizeLabel }}
              </span>
            }
          }
        </div>

        <div class="flex shrink-0 items-center gap-1.5" *ngIf="response()">
          <!-- JSON | Table View Switcher -->
          <div
            class="flex items-center rounded-md border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700 dark:bg-slate-950"
            role="group"
            aria-label="Response view mode"
          >
            <button
              type="button"
              (click)="viewMode.set('json')"
              [attr.aria-pressed]="viewMode() === 'json'"
              class="rounded px-2.5 py-0.5 text-xs font-medium transition-all"
              [ngClass]="
                viewMode() === 'json'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              "
            >
              {{ 'postman.responseViewer.viewMode.json' | transloco }}
            </button>
            <button
              type="button"
              (click)="viewMode.set('table')"
              [attr.aria-pressed]="viewMode() === 'table'"
              class="rounded px-2.5 py-0.5 text-xs font-medium transition-all"
              [ngClass]="
                viewMode() === 'table'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              "
            >
              {{ 'postman.responseViewer.viewMode.table' | transloco }}
            </button>
          </div>

          <button
            type="button"
            class="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 transition-colors hover:border-slate-300 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-white"
            (click)="copyJson()"
            [matTooltip]="(copiedJson() ? 'postman.requestEditor.copiedUrl' : 'postman.responseViewer.copyJson') | transloco"
            [attr.aria-label]="'postman.responseViewer.copyJson' | transloco"
          >
            <mat-icon class="!h-4 !w-4 !text-[15px]" aria-hidden="true">{{ copiedJson() ? 'check' : 'content_copy' }}</mat-icon>
          </button>

          <!-- Direct Print / PDF Report Button -->
          <button
            type="button"
            class="hidden h-7 items-center gap-1 rounded-md border border-slate-200 bg-white px-2 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white sm:inline-flex"
            (click)="printFromToolbar()"
            [matTooltip]="'postman.responseViewer.printReportTooltip' | transloco"
          >
            <mat-icon class="!h-3.5 !w-3.5 !text-[15px]" aria-hidden="true">print</mat-icon>
            <span>{{ 'postman.responseViewer.print' | transloco }}</span>
          </button>

          <!-- Full Screen Dialog Trigger -->
          <button
            type="button"
            class="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 transition-colors hover:border-slate-300 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-white"
            (click)="openFullScreen()"
            [matTooltip]="'postman.responseViewer.fullScreen' | transloco"
            [attr.aria-label]="'postman.responseViewer.fullScreen' | transloco"
          >
            <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">open_in_full</mat-icon>
          </button>
        </div>
      </div>

      <div class="relative flex min-h-0 flex-1 flex-col overflow-hidden px-3.5 py-3 sm:px-4">
        <div
          *ngIf="isLoading()"
          class="absolute inset-0 z-10 flex items-center justify-center bg-white/60 backdrop-blur-[2px] dark:bg-slate-950/60"
        >
          <div class="h-7 w-7 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600 dark:border-slate-700 dark:border-t-blue-400"></div>
        </div>

        <div *ngIf="response(); else noResponse" class="flex min-h-0 flex-1 flex-col overflow-hidden">
          <div
            *ngIf="dynamicQueryBilling() as billingInfo"
            class="mb-3 rounded-lg border border-amber-200/90 bg-amber-50/80 p-3 dark:border-amber-900/40 dark:bg-amber-950/30"
          >
            <div class="flex items-start gap-2.5">
              <mat-icon class="!h-4 !w-4 !text-[16px] mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true">auto_awesome_motion</mat-icon>
              <div class="min-w-0 flex-1 text-xs">
                <div class="font-semibold text-amber-950 dark:text-amber-100">
                  {{ 'postman.dynamicQuery.postResponseTitle' | transloco }}
                </div>
                <p class="mt-0.5 leading-relaxed text-amber-900/90 dark:text-amber-100/85">
                  {{
                    'postman.dynamicQuery.postResponseBody'
                      | transloco
                        : {
                            standard: billingInfo.standard,
                            charged: billingInfo.charged,
                          }
                  }}
                </p>
                <div class="mt-1.5 flex flex-wrap items-center gap-3">
                  <span
                    *ngIf="billingInfo.featureCode"
                    class="font-mono text-[11px] text-amber-800/80 dark:text-amber-200/70"
                  >
                    {{ 'postman.dynamicQuery.billedFeatureCode' | transloco }}:
                    {{ billingInfo.featureCode }}
                  </span>
                  <a
                    [href]="dynamicQuerySlaUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="font-medium text-amber-900 underline-offset-2 hover:underline dark:text-amber-200"
                  >
                    {{ 'postman.dynamicQuery.slaLink' | transloco }}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- Compact ERC-8004 Proof Strip -->
          <div *ngIf="parsedBody()?._proof as proof" class="mb-3">
            <div
              class="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-200/80 bg-emerald-50/50 px-3 py-2 text-xs dark:border-emerald-900/50 dark:bg-emerald-950/25"
            >
              <div class="flex min-w-0 items-center gap-2">
                <mat-icon class="!h-4 !w-4 !text-[16px] shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true">verified_user</mat-icon>
                <span class="font-semibold text-slate-900 dark:text-slate-100">
                  {{ 'proofCard.title' | transloco }}
                </span>
                <span class="hidden text-slate-400 sm:inline">·</span>
                <span class="truncate font-mono text-[11px] text-slate-500 dark:text-slate-400 max-w-[200px] sm:max-w-[260px]">
                  {{ proof }}
                </span>
              </div>
              <a
                [href]="snowtraceUrl + '/tx/' + proof"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex shrink-0 items-center gap-1 font-medium text-emerald-700 hover:underline dark:text-emerald-400"
                title="View on Snowtrace"
              >
                <span>{{ 'proofCard.validated' | transloco }}</span>
                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" aria-hidden="true">open_in_new</mat-icon>
              </a>
            </div>
          </div>

          <!-- Scrollable Content Area (scroll-state shadows) -->
          <div class="postman-res-scroll min-h-0 flex-1 overflow-auto">
            <ng-container *ngIf="normalizedAuditImageUrl() as auditImageUrl">
              <div class="mb-4">
                <div
                  class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2"
                >
                  {{ 'postman.responseViewer.auditPreview' | transloco }}
                </div>

                <div
                  *ngIf="showSandboxAuditDemo(); else productionAuditPreview"
                  class="relative min-h-[220px] w-full rounded-xl border border-dashed border-amber-300/80 bg-gradient-to-b from-amber-50/80 to-white dark:from-amber-950/20 dark:to-slate-950 dark:border-amber-800/60 px-6 py-10 flex flex-col items-center justify-center text-center shadow-inner"
                  role="status"
                  [attr.aria-label]="'postman.responseViewer.sandboxAuditDemo.title' | transloco"
                >
                  <span
                    class="absolute top-3 right-3 rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:bg-amber-900/50 dark:text-amber-200"
                  >
                    {{ 'postman.responseViewer.sandboxAuditDemo.badge' | transloco }}
                  </span>
                  <div
                    class="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-amber-200/80 dark:bg-slate-900 dark:ring-amber-900/60"
                  >
                    <mat-icon class="!h-8 !w-8 text-amber-600 dark:text-amber-300">photo</mat-icon>
                  </div>
                  <h4 class="text-base font-semibold text-slate-900 dark:text-slate-100">
                    {{ 'postman.responseViewer.sandboxAuditDemo.title' | transloco }}
                  </h4>
                  <p class="mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {{ 'postman.responseViewer.sandboxAuditDemo.body' | transloco }}
                  </p>
                </div>

                <ng-template #productionAuditPreview>
                  <div
                    class="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950"
                  >
                    <img
                      [src]="sanitizeImageSrc(auditImageUrl)"
                      [alt]="'postman.responseViewer.auditPreview' | transloco"
                      class="mx-auto max-h-[520px] w-auto max-w-full object-contain"
                    />
                  </div>
                  <div class="mt-3 flex flex-wrap gap-2">
                    <button
                      mat-stroked-button
                      type="button"
                      class="!text-xs"
                      (click)="openImageInNewTab(auditImageUrl)"
                    >
                      <span class="inline-flex items-center gap-2">
                        <mat-icon class="!w-4 !h-4">open_in_new</mat-icon>
                        {{ 'postman.responseViewer.openAuditInNewTab' | transloco }}
                      </span>
                    </button>
                    <button
                      mat-stroked-button
                      type="button"
                      class="!text-xs"
                      (click)="downloadAuditImage(auditImageUrl)"
                    >
                      <span class="inline-flex items-center gap-2">
                        <mat-icon class="!w-4 !h-4">download</mat-icon>
                        {{ 'postman.responseViewer.downloadAudit' | transloco }}
                      </span>
                    </button>
                  </div>
                </ng-template>
              </div>
            </ng-container>

            <!-- JSON View -->
            <div *ngIf="viewMode() === 'json'" class="relative group">
              <button
                (click)="copyJson()"
                class="sticky top-2 right-2 float-right p-1.5 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity text-slate-600 dark:text-slate-300 flex items-center gap-1 z-10"
                [title]="'postman.responseViewer.copyJson' | transloco"
              >
                <span class="material-icons text-xs" style="font-size: 14px;">content_copy</span>
                {{ 'postman.responseViewer.copy' | transloco }}
              </button>
              <pre
                class="text-xs font-mono bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 overflow-x-auto select-text shadow-inner"
                >{{ displayBody() | json }}</pre
              >
            </div>

            <!-- Table View -->
            <div *ngIf="viewMode() === 'table'" class="h-full">
              <postman-json-table [data]="parsedBody()"></postman-json-table>
            </div>

            <div *ngIf="normalizedPdfDataUrlFromBody() as pdfUrl" class="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 shrink-0">
              <div
                class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2"
              >
                {{ 'postman.responseViewer.pdfPreview' | transloco }}
              </div>

              <div
                *ngIf="isSandboxModeActive(); else productionPdfPreview"
                class="relative min-h-[360px] w-full rounded-xl border border-dashed border-amber-300/80 bg-gradient-to-b from-amber-50/80 to-white dark:from-amber-950/20 dark:to-slate-950 dark:border-amber-800/60 px-6 py-10 flex flex-col items-center justify-center text-center shadow-inner"
                role="status"
                [attr.aria-label]="'postman.responseViewer.sandboxPdfDemo.title' | transloco"
              >
                <span
                  class="absolute top-3 right-3 rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:bg-amber-900/50 dark:text-amber-200"
                >
                  {{ 'postman.responseViewer.sandboxPdfDemo.badge' | transloco }}
                </span>
                <div
                  class="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-amber-200/80 dark:bg-slate-900 dark:ring-amber-900/60"
                >
                  <mat-icon class="!h-8 !w-8 text-amber-600 dark:text-amber-300">description</mat-icon>
                </div>
                <h4 class="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {{ 'postman.responseViewer.sandboxPdfDemo.title' | transloco }}
                </h4>
                <p class="mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {{ 'postman.responseViewer.sandboxPdfDemo.body' | transloco }}
                </p>
                <p class="mt-4 max-w-md text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {{ 'postman.responseViewer.sandboxPdfDemo.footnote' | transloco }}
                </p>
              </div>

              <ng-template #productionPdfPreview>
                <iframe
                  [title]="'postman.responseViewer.pdfPreview' | transloco"
                  sandbox="allow-downloads"
                  class="min-h-[360px] w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950"
                  [src]="sanitizePdfIframeSrc(pdfUrl)"
                ></iframe>
                <div class="flex flex-wrap gap-2 mt-3">
                  <button
                    mat-stroked-button
                    type="button"
                    class="!text-xs"
                    (click)="openPdfInNewTab(pdfUrl)"
                  >
                    <span class="inline-flex items-center gap-2">
                      <mat-icon class="!w-4 !h-4">open_in_new</mat-icon>
                      {{ 'postman.responseViewer.openPdfInNewTab' | transloco }}
                    </span>
                  </button>
                  <button
                    mat-stroked-button
                    type="button"
                    class="!text-xs"
                    (click)="downloadPdf(pdfUrl, postmanPdfDownloadFilename())"
                  >
                    <span class="inline-flex items-center gap-2">
                      <mat-icon class="!w-4 !h-4">download</mat-icon>
                      {{ 'postman.responseViewer.downloadPdf' | transloco }}
                    </span>
                  </button>
                </div>
              </ng-template>
            </div>
          </div>
        </div>

        <ng-template #noResponse>
          @if (accountRefusal()) {
            <account-limit-card [error]="error()" />
            <details class="mt-3 rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
              <summary class="cursor-pointer text-xs font-medium text-slate-600 dark:text-slate-300">
                {{ 'postman.responseViewer.errorTechnicalDetails' | transloco }}
                @if (httpError(); as httpErr) {
                  <span class="ml-1 font-mono">{{ httpErr.status }} {{ httpErr.statusText }}</span>
                }
              </summary>
              <pre class="mt-3 max-h-64 overflow-auto text-xs leading-relaxed text-slate-700 dark:text-slate-200 select-text">{{ errorDetailPayload() | json }}</pre>
            </details>
          }
          <ng-container *ngIf="error() && !accountRefusal()">
            <!-- Insufficient credits (credits mode + 403) -->
            <div
              *ngIf="insufficientCreditsError(); else endpointOutOfServiceOrGeneric"
              class="rounded-xl border border-stone-200/90 bg-stone-50/90 dark:border-gray-800 dark:bg-gray-950/90 p-4 max-w-full shadow-sm backdrop-blur-sm"
            >
              <div
                class="rounded-xl border border-stone-200/80 bg-white/95 dark:border-gray-800 dark:bg-gray-900/80 p-5"
              >
                <div class="flex flex-wrap items-start gap-4">
                  <div
                    class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300"
                  >
                    <mat-icon class="!h-7 !w-7">account_balance_wallet</mat-icon>
                  </div>
                  <div class="min-w-0 flex-1">
                    <h3
                      class="text-lg font-semibold tracking-tight text-stone-900 dark:text-white"
                    >
                      {{ 'postman.responseViewer.insufficientCreditsTitle' | transloco }}
                    </h3>
                    <p class="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                      {{ 'postman.responseViewer.insufficientCreditsBody' | transloco }}
                    </p>
                    <p
                      *ngIf="endpointCreditsCostFormatted() as costStr"
                      class="mt-2 text-xs text-stone-500 dark:text-stone-400"
                    >
                      {{
                        'postman.responseViewer.insufficientCreditsCostHint'
                          | transloco: { cost: costStr }
                      }}
                    </p>
                  </div>
                </div>
                <div class="mt-5">
                  <button
                    mat-flat-button
                    color="primary"
                    type="button"
                    routerLink="/add-credits"
                    class="!rounded-xl"
                  >
                    <span class="inline-flex items-center gap-2">
                      <mat-icon class="!h-5 !w-5">add_circle</mat-icon>
                      {{ 'postman.responseViewer.insufficientCreditsCta' | transloco }}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <ng-template #endpointOutOfServiceOrGeneric>
              <div *ngIf="subscriptionRequiredError(); else endpointOutOfServiceOnly" class="max-w-full">
                <postman-subscription-lock-card
                  [endpoint]="selectedEndpoint()"
                  [errorView]="subscriptionRequiredError()"
                />
              </div>

              <ng-template #endpointOutOfServiceOnly>
              <div
                *ngIf="endpointOutOfServiceError(); else genericExplorerError"
                class="rounded-xl border border-amber-200/90 bg-amber-50/90 dark:border-amber-900/50 dark:bg-amber-950/30 p-4 max-w-full shadow-sm"
              >
                <div class="flex flex-wrap items-start gap-4">
                  <div
                    class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                  >
                    <mat-icon class="!h-7 !w-7">cloud_off</mat-icon>
                  </div>
                  <div class="min-w-0 flex-1">
                    <h3 class="text-lg font-semibold tracking-tight text-stone-900 dark:text-white">
                      {{ 'postman.responseViewer.endpointOutOfServiceTitle' | transloco }}
                    </h3>
                    <p class="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                      {{ 'postman.responseViewer.endpointOutOfServiceBody' | transloco }}
                    </p>
                    <p
                      *ngIf="httpError() as httpErr"
                      class="mt-2 text-xs font-mono text-stone-500 dark:text-stone-400"
                    >
                      {{ httpErr.status }}
                      <span *ngIf="genericErrorBackendMessage() as msg"> · {{ msg }}</span>
                      <span *ngIf="endpointOutOfServiceCode() as code"> · {{ code }}</span>
                    </p>
                  </div>
                </div>
                <div class="mt-5 flex flex-wrap gap-2">
                  <button
                    mat-flat-button
                    color="primary"
                    type="button"
                    class="!rounded-xl"
                    [disabled]="isLoading() || !selectedEndpoint()"
                    (click)="retryLastRequest()"
                  >
                    <span class="inline-flex items-center gap-2">
                      <mat-icon class="!h-5 !w-5">refresh</mat-icon>
                      {{ 'postman.responseViewer.retryRequest' | transloco }}
                    </span>
                  </button>
                </div>
                <details
                  class="mt-4 rounded-lg border border-amber-200/80 bg-white/60 p-3 dark:border-amber-900/40 dark:bg-slate-900/40"
                >
                  <summary class="cursor-pointer text-xs font-medium text-amber-900 dark:text-amber-200">
                    {{ 'postman.responseViewer.errorTechnicalDetails' | transloco }}
                  </summary>
                  <pre
                    class="mt-3 max-h-64 overflow-auto text-xs leading-relaxed text-amber-950/90 dark:text-amber-100/90 select-text"
                    >{{ errorDetailPayload() | json }}</pre
                  >
                </details>
              </div>

              <ng-template #genericExplorerError>
                <div
                  class="text-red-700 dark:text-red-300 rounded-xl border border-red-200/90 bg-red-50/90 dark:border-red-900/50 dark:bg-red-950/30 p-4 max-w-full"
                >
                  <div class="mb-3 flex flex-wrap items-center gap-2 font-bold">
                    <span class="material-icons text-base">error_outline</span>
                    {{ 'postman.responseViewer.error' | transloco }}
                    <span
                      *ngIf="httpError() as httpErr"
                      class="rounded-md bg-white/70 px-2 py-0.5 text-xs font-mono font-semibold dark:bg-black/25"
                    >
                      {{ httpErr.status }} {{ httpErr.statusText }}
                    </span>
                  </div>
                  <p
                    *ngIf="genericErrorBackendMessage()"
                    class="mb-3 text-sm text-red-800/95 dark:text-red-100/95"
                  >
                    {{ genericErrorBackendMessage() }}
                  </p>
                  <details class="rounded-lg border border-red-200/80 bg-white/60 p-3 dark:border-red-900/40 dark:bg-slate-900/40">
                    <summary class="cursor-pointer text-xs font-medium text-red-800 dark:text-red-200">
                      {{ 'postman.responseViewer.errorTechnicalDetails' | transloco }}
                    </summary>
                    <pre
                      class="mt-3 max-h-64 overflow-auto text-xs leading-relaxed text-red-900/90 dark:text-red-100/90 select-text"
                      >{{ errorDetailPayload() | json }}</pre
                    >
                  </details>
                </div>
              </ng-template>
              </ng-template>
            </ng-template>
          </ng-container>

          <div
            *ngIf="!error() && !isLoading()"
            class="flex h-full flex-col items-center justify-center gap-2 text-center px-6 text-slate-400 dark:text-slate-500"
          >
            <div class="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-500">
              <mat-icon class="!h-5 !w-5 !text-[20px]" aria-hidden="true">terminal</mat-icon>
            </div>
            <div class="text-xs font-semibold text-slate-700 dark:text-slate-200">{{ 'postman.responseViewer.noResponse' | transloco }}</div>
            <p class="max-w-xs text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              {{ 'postman.responseViewer.noResponseHint' | transloco }}
            </p>
          </div>
        </ng-template>
      </div>

      <!-- Native Top-Layer Full Screen Response Dialog -->
      <dialog
        #fullscreenDialog
        class="postman-fs-dialog"
        (close)="onFullScreenDialogClosed()"
      >
        <div
          *ngIf="isFullScreen()"
          class="flex h-full max-h-[calc(100dvh-2rem)] flex-col bg-white dark:bg-slate-950"
        >
          <!-- Full Screen Header -->
          <div
            class="flex flex-shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-5 py-3 dark:border-slate-800 dark:bg-slate-900 print:hidden"
          >
            <div class="flex items-center gap-3">
              <h2 class="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {{ 'postman.responseViewer.fullScreenTitle' | transloco }}
              </h2>
              <span
                *ngIf="response() as res"
                class="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-xs font-semibold dark:border-slate-700 dark:bg-slate-800"
                [ngClass]="{
                  'text-emerald-600 dark:text-emerald-400': res.status >= 200 && res.status < 300,
                  'text-rose-600 dark:text-rose-400': res.status >= 400,
                }"
              >
                {{ res.status }} {{ res.statusText }} · {{ responseTime() ?? '--' }} ms
              </span>
            </div>
            <div class="flex items-center gap-2">
              <div
                *ngIf="parsedBody()"
                class="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 text-xs dark:border-slate-700 dark:bg-slate-800"
                role="group"
                aria-label="Print layout density"
              >
                <button
                  type="button"
                  (click)="compactPrintView.set(true)"
                  [attr.aria-pressed]="compactPrintView()"
                  class="rounded-md px-2.5 py-1 font-medium transition-colors"
                  [ngClass]="
                    compactPrintView()
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  "
                >
                  {{ 'postman.responseViewer.compactSummary' | transloco }}
                </button>
                <button
                  type="button"
                  (click)="compactPrintView.set(false)"
                  [attr.aria-pressed]="!compactPrintView()"
                  class="rounded-md px-2.5 py-1 font-medium transition-colors"
                  [ngClass]="
                    !compactPrintView()
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  "
                >
                  {{ 'postman.responseViewer.fullDetails' | transloco }}
                </button>
              </div>
              <button
                mat-stroked-button
                color="primary"
                type="button"
                (click)="print()"
                class="!flex !items-center !gap-1.5 !text-xs dark:!border-slate-700 dark:!text-blue-400"
              >
                <mat-icon class="!h-4 !w-4 !text-[16px]">print</mat-icon>
                {{ 'postman.responseViewer.print' | transloco }}
              </button>
              <button
                mat-icon-button
                type="button"
                (click)="closeFullScreen()"
                class="text-slate-600 dark:text-slate-300"
                aria-label="Close fullscreen inspector"
              >
                <mat-icon>close</mat-icon>
              </button>
            </div>
          </div>

          <!-- Full Screen Content -->
          <div
            class="postman-print-body mx-auto w-full max-w-5xl flex-1 overflow-auto p-6 text-slate-900 dark:text-slate-100 print:overflow-visible print:bg-white print:p-0 print:text-slate-900"
          >
            <!-- Request Info Section -->
            <div
              class="mb-6 rounded-lg border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900 print:mb-3 print:border-0 print:bg-white print:p-0"
            >
              <h3
                class="mb-4 border-b border-slate-200 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:text-slate-400 print:mb-2 print:border-slate-300 print:text-slate-700"
              >
                {{ 'postman.responseViewer.requestInfo' | transloco }}
              </h3>

              <div class="grid grid-cols-1 gap-4 md:grid-cols-2 print:grid-cols-2 print:gap-2" *ngIf="selectedEndpoint() as ep">
                <div>
                  <div class="mb-1 text-xs text-slate-500 dark:text-slate-400 print:text-slate-600">
                    {{ 'postman.responseViewer.endpoint' | transloco }}
                  </div>
                  <div class="break-all font-mono text-sm font-medium text-slate-900 dark:text-slate-100 print:text-xs print:text-slate-900">{{ ep.label }}</div>
                </div>
                <div>
                  <div class="mb-1 text-xs text-slate-500 dark:text-slate-400 print:text-slate-600">
                    {{ 'postman.responseViewer.method' | transloco }}
                  </div>
                  <div
                    class="font-mono text-sm font-bold print:text-xs"
                    [ngClass]="{
                      'text-emerald-600 dark:text-emerald-400 print:text-emerald-700': ep.method === 'GET',
                      'text-amber-600 dark:text-amber-400 print:text-amber-700': ep.method === 'POST',
                      'text-blue-600 dark:text-blue-400 print:text-blue-700': ep.method === 'PUT',
                      'text-rose-600 dark:text-rose-400 print:text-rose-700': ep.method === 'DELETE',
                    }"
                  >
                    {{ ep.method }}
                  </div>
                </div>
                <div class="col-span-1 md:col-span-2 print:col-span-2">
                  <div class="mb-1 text-xs text-slate-500 dark:text-slate-400 print:text-slate-600">
                    {{ 'postman.responseViewer.url' | transloco }}
                  </div>
                  <div
                    class="break-all rounded border border-slate-200 bg-white p-2 font-mono text-xs text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-400 print:border-slate-300 print:bg-slate-50 print:p-1.5 print:text-[11px] print:text-slate-800"
                  >
                    {{ ep.url }}
                  </div>
                </div>
              </div>
            </div>

            <!-- Response Section -->
            <div class="mb-6 print:mb-2">
              <h3
                class="mb-4 flex items-center justify-between border-b border-slate-200 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:text-slate-400 print:mb-2 print:border-slate-300 print:text-slate-700"
              >
                <span>{{ 'postman.responseViewer.responseBody' | transloco }}</span>
                <span class="text-xs font-normal normal-case text-slate-600 dark:text-slate-300 print:text-slate-700" *ngIf="response()">
                  {{ response().status }} {{ response().statusText }} ({{ responseTime() }}ms)
                </span>
              </h3>

              <div class="print:block">
                <ng-container *ngIf="normalizedAuditImageUrl() as auditImageUrl">
                  <div class="mb-6 print:mb-3" *ngIf="!showSandboxAuditDemo()">
                    <img
                      [src]="sanitizeImageSrc(auditImageUrl)"
                      [alt]="'postman.responseViewer.auditPreview' | transloco"
                      class="mx-auto max-w-full rounded-lg border border-slate-200 dark:border-slate-800"
                    />
                  </div>
                </ng-container>

                @if (compactPrintView() && ruesPrintSummary(); as rues) {
                  <div class="space-y-3 text-xs text-slate-900 dark:text-slate-100 print:space-y-2 print:text-[11px] print:text-slate-900">
                    @if (rues.registryFields.length) {
                      <div class="rounded-lg border border-slate-200 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-900/50 print:border-slate-300 print:bg-white print:p-2">
                        <div class="mb-2 border-b border-slate-200 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:text-slate-300 print:border-slate-300 print:text-slate-800">
                          {{ 'postman.responseViewer.rues.commercialRegistry' | transloco }}
                        </div>
                        <div class="grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-3 print:gap-y-1">
                          @for (f of rues.registryFields; track f.key) {
                            <div class="min-w-0">
                              <div class="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 print:text-slate-600">
                                {{ f.label }}
                              </div>
                              <div class="break-words font-medium text-slate-900 dark:text-slate-100 print:text-slate-900">
                                {{ f.value }}
                              </div>
                            </div>
                          }
                        </div>
                      </div>
                    }

                    @if (rues.legalFaculty || rues.legalRepresentatives.length) {
                      <div class="rounded-lg border border-slate-200 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-900/50 print:border-slate-300 print:bg-white print:p-2">
                        <div class="mb-2 border-b border-slate-200 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:text-slate-300 print:border-slate-300 print:text-slate-800">
                          {{ 'postman.responseViewer.rues.legalRepresentation' | transloco }}
                        </div>
                        @if (rues.legalFaculty) {
                          <div class="mb-2 print:mb-1.5">
                            <div class="mb-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 print:text-slate-600">
                              {{ 'postman.responseViewer.rues.faculty' | transloco }}
                            </div>
                            <p class="whitespace-pre-wrap break-words leading-relaxed text-slate-800 dark:text-slate-200 print:leading-snug print:text-slate-900">
                              {{ rues.legalFaculty }}
                            </p>
                          </div>
                        }
                        @if (rues.legalRepresentatives.length) {
                          <div class="space-y-1.5">
                            @for (rep of rues.legalRepresentatives; track $index) {
                              <div class="grid grid-cols-1 gap-x-4 gap-y-1 rounded border border-slate-200/80 bg-white p-2 sm:grid-cols-3 print:grid-cols-3 dark:border-slate-700 dark:bg-slate-900 print:border-slate-300 print:bg-slate-50/40 print:p-1.5">
                                @for (rf of rep.fields; track rf.key) {
                                  <div class="min-w-0">
                                    <span class="block text-[10px] font-semibold uppercase text-slate-500 dark:text-slate-400 print:text-slate-600">{{ rf.label }}</span>
                                    <span class="break-words text-slate-900 dark:text-slate-100 print:text-slate-900">{{ rf.value }}</span>
                                  </div>
                                }
                              </div>
                            }
                          </div>
                        }
                      </div>
                    }

                    @if (rues.economicActivities.length) {
                      <div class="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800 print:border-slate-300 break-inside-avoid">
                        <div class="border-b border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 print:border-slate-300 print:bg-slate-50 print:px-2 print:py-1 print:text-slate-800">
                          {{ 'postman.responseViewer.rues.economicActivities' | transloco }}
                        </div>
                        <table class="w-full border-collapse text-left text-xs print:text-[10.5px]">
                          <thead>
                            <tr class="border-b border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900/30 print:border-slate-300">
                              <th class="w-20 px-2.5 py-1.5 font-semibold text-slate-600 dark:text-slate-300 print:px-2 print:py-1 print:text-slate-800">CIIU</th>
                              <th class="w-36 px-2.5 py-1.5 font-semibold text-slate-600 dark:text-slate-300 print:px-2 print:py-1 print:text-slate-800">Type</th>
                              <th class="px-2.5 py-1.5 font-semibold text-slate-600 dark:text-slate-300 print:px-2 print:py-1 print:text-slate-800">Description</th>
                            </tr>
                          </thead>
                          <tbody>
                            @for (act of rues.economicActivities; track $index) {
                              <tr class="border-b border-slate-200 last:border-0 dark:border-slate-800 print:border-slate-200">
                                <td class="px-2.5 py-1.5 font-mono font-semibold text-slate-900 dark:text-slate-100 print:px-2 print:py-1 print:text-slate-900">{{ act.code }}</td>
                                <td class="px-2.5 py-1.5 font-mono text-[11px] text-slate-600 dark:text-slate-400 print:px-2 print:py-1 print:text-slate-700">{{ act.name }}</td>
                                <td class="px-2.5 py-1.5 text-slate-800 dark:text-slate-200 print:px-2 print:py-1 print:text-slate-900">{{ act.description }}</td>
                              </tr>
                            }
                          </tbody>
                        </table>
                      </div>
                    }

                    @if (rues.establishments.length) {
                      <div class="rounded-lg border border-slate-200 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-900/50 print:border-slate-300 print:bg-white print:p-2">
                        <div class="mb-2 border-b border-slate-200 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:text-slate-300 print:border-slate-300 print:text-slate-800">
                          {{ 'postman.responseViewer.rues.establishments' | transloco }} ({{ rues.establishments.length }})
                        </div>
                        <div class="space-y-2 print:space-y-1.5">
                          @for (estFields of rues.establishments; track $index) {
                            <div class="grid grid-cols-1 gap-x-4 gap-y-1 rounded border border-slate-200/80 bg-white p-2 sm:grid-cols-3 print:grid-cols-3 dark:border-slate-700 dark:bg-slate-900 print:border-slate-300 print:bg-white print:p-1.5 break-inside-avoid">
                              @for (ef of estFields; track ef.key) {
                                <div class="min-w-0">
                                  <span class="block text-[10px] font-semibold uppercase text-slate-500 dark:text-slate-400 print:text-slate-600">{{ ef.label }}</span>
                                  <span class="break-words text-slate-900 dark:text-slate-100 print:text-slate-900">{{ ef.value }}</span>
                                </div>
                              }
                            </div>
                          }
                        </div>
                      </div>
                    }

                    @if (rues.extraRootFields.length) {
                      <div class="grid grid-cols-1 gap-x-4 gap-y-1 rounded-lg border border-slate-200 p-2.5 sm:grid-cols-3 print:grid-cols-3 dark:border-slate-800 print:border-slate-300">
                        @for (ex of rues.extraRootFields; track ex.key) {
                          <div class="min-w-0">
                            <span class="block text-[10px] font-semibold uppercase text-slate-500 dark:text-slate-400 print:text-slate-600">{{ ex.label }}</span>
                            <span class="break-words text-slate-900 dark:text-slate-100 print:text-slate-900">{{ ex.value }}</span>
                          </div>
                        }
                      </div>
                    }

                    @if (rues.signatureText) {
                      <div class="text-right font-mono text-[10px] text-slate-500 dark:text-slate-400 print:text-slate-600">
                        {{ rues.signatureText }}
                      </div>
                    }
                  </div>
                } @else {
                  <ng-container *ngIf="displayBody() as body">
                    <div class="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800 print:border-slate-300">
                      <postman-json-table
                        [data]="body"
                        [expandAll]="isPrinting()"
                        [compactPrint]="compactPrintView()"
                      ></postman-json-table>
                    </div>
                  </ng-container>
                }

                <div
                  *ngIf="!parsedBody() && response()"
                  class="whitespace-pre-wrap rounded border border-slate-200 bg-slate-50 p-4 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 print:border-slate-300 print:bg-white print:text-slate-900"
                >
                  {{ response().body }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  `,
  styles: [
    `
      .postman-res-scroll {
        container-type: scroll-state;
        scrollbar-width: thin;
      }

      .postman-res-scroll::before,
      .postman-res-scroll::after {
        content: '';
        display: block;
        position: sticky;
        block-size: 0.75rem;
        z-index: 2;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.2s;
      }
      .postman-res-scroll::before {
        inset-block-start: 0;
        margin-block-end: -0.75rem;
        background: radial-gradient(farthest-side at 50% 0, rgb(15 23 42 / 0.1), transparent);
      }
      .postman-res-scroll::after {
        inset-block-end: 0;
        margin-block-start: -0.75rem;
        background: radial-gradient(farthest-side at 50% 100%, rgb(15 23 42 / 0.1), transparent);
      }
      @container scroll-state(scrollable: block-start) {
        .postman-res-scroll::before {
          opacity: 1;
        }
      }
      @container scroll-state(scrollable: block-end) {
        .postman-res-scroll::after {
          opacity: 1;
        }
      }

      dialog.postman-fs-dialog {
        width: min(68rem, calc(100vw - 2rem));
        max-width: none;
        max-height: calc(100dvh - 2rem);
        padding: 0;
        margin: auto;
        border: 1px solid rgb(226 232 240);
        border-radius: 0.875rem;
        background: transparent;
        overflow: hidden;
        box-shadow: 0 24px 60px -12px rgb(15 23 42 / 0.35);
      }

      :host-context(.dark) dialog.postman-fs-dialog {
        border-color: rgb(30 41 59);
      }

      dialog.postman-fs-dialog::backdrop {
        background: rgb(15 23 42 / 0.5);
        backdrop-filter: blur(4px);
      }

      @media print {
        @page {
          margin: 10mm;
        }
        dialog.postman-fs-dialog {
          position: static;
          width: 100%;
          max-height: none;
          border: none;
          box-shadow: none;
          overflow: visible;
          background: #ffffff !important;
          color: #0f172a !important;
          color-scheme: light;
        }
        .postman-print-body,
        .postman-print-body > * {
          background: #ffffff !important;
          color: #0f172a !important;
        }
        .print\\:hidden {
          display: none !important;
        }
        .print\\:block {
          display: block !important;
        }
        .print\\:p-0 {
          padding: 0 !important;
        }
        .print\\:overflow-visible {
          overflow: visible !important;
        }
        .print\\:border-0 {
          border: none !important;
        }
      }
    `,
  ],
})
export class ResponseViewerComponent {
  private _postmanService = inject(PostmanService);
  private _accountEnvironment = inject(AccountEnvironmentService);
  private _sanitizer = inject(DomSanitizer);
  response = this._postmanService.response;
  isSandboxModeActive = this._accountEnvironment.isSandboxModeActive;
  responseTime = this._postmanService.responseTime;
  isLoading = this._postmanService.isLoading;
  error = this._postmanService.error;
  selectedEndpoint = this._postmanService.selectedEndpoint;
  paymentMethod = this._postmanService.paymentMethod;
  readonly dynamicQuerySlaUrl = COLOMBIA_CEDULA_SLA_URL;
  compactPrintView = signal(true);

  ruesPrintSummary = computed(() =>
    extractRuesPrintSummary(this.displayBody(), this.selectedEndpoint()?.code)
  );

  dynamicQueryBilling = computed(() => {
    if (this.paymentMethod() !== 'credits') {
      return null;
    }

    const parsed = parseBillingFromResponse(this.parsedBody());
    const billing = parsed?.billing;

    if (!billing?.dynamicQueryApplied) {
      return null;
    }

    const standard = formatCreditsForDisplay(
      billing.standardCredits ?? parsed?.billing?.standardCredits
    );
    const charged = formatCreditsForDisplay(
      billing.chargedCredits ?? parsed?.creditsCharged ?? null
    );

    return {
      standard,
      charged,
      featureCode: parsed?.featureCode ?? billing.billedFeatureCode ?? null,
    };
  });

  httpError = computed(() => {
    const err = this.error();

    return err instanceof HttpErrorResponse ? err : null;
  });

  /**
   * True when Explorer is in credits mode and backend returned FORBIDDEN with a credit-shortage message.
   */
  /** Stopped by the limit of an account without identity verification. */
  accountRefusal = computed(() => readAccountAccessRefusal(this.error()));

  insufficientCreditsError = computed(() => {
    if (this.paymentMethod() !== 'credits') return false;

    const err = this.httpError();

    if (!err || err.status !== 403) return false;

    const body = err.error;

    if (typeof body !== 'object' || body === null) return false;

    const raw = body as { message?: string; code?: string };
    const msg = (raw.message ?? '').toLowerCase();
    const code = raw.code ?? '';
    const mentionsCreditsIssue =
      msg.includes('credit') || msg.includes('enought') || msg.includes('not enough');

    return code === 'FORBIDDEN' && mentionsCreditsIssue;
  });

  /** Premium-endpoint 403 (`subscription_required` or the legacy no-access message). */
  subscriptionRequiredError = computed(() => readSubscriptionRequiredError(this.error()));

  /**
   * True when the official source returned Endpoint_out_of_service.
   */
  endpointOutOfServiceError = computed(() => {
    const err = this.httpError();

    if (!err || err.status !== 409) return false;

    const body = err.error;

    if (typeof body !== 'object' || body === null) return false;

    const raw = body as { message?: string; code?: string };
    const message = String(raw.message ?? '');

    return message === 'Endpoint_out_of_service' || raw.code === 'Endpoint_out_of_service';
  });

  endpointOutOfServiceCode = computed(() => {
    const err = this.httpError();
    const body = err?.error;

    if (typeof body !== 'object' || body === null) return null;

    const code = (body as { code?: string }).code;

    return typeof code === 'string' && code.length ? code : null;
  });

  retryLastRequest(): void {
    const endpoint = this.selectedEndpoint();

    if (!endpoint || this.isLoading()) {
      return;
    }

    this._postmanService.sendRequest(endpoint);
  }

  endpointCreditsCostFormatted = computed(() => {
    const ep = this.selectedEndpoint();
    const cost = ep?.estimatedCost;

    if (cost == null || !Number.isFinite(Number(cost))) return null;

    return formatPostmanCreditsPrice(Number(cost));
  });

  genericErrorBackendMessage = computed(() => {
    const err = this.error();

    if (!(err instanceof HttpErrorResponse)) return null;

    const e = err.error;

    if (
      typeof e === 'object' &&
      e !== null &&
      typeof (e as { message?: unknown }).message === 'string'
    ) {
      return (e as { message: string }).message;
    }

    if (typeof e === 'string' && e.length) return e;

    return null;
  });

  /** Safe payload for the technical-details block (avoid dumping HttpErrorResponse quirks). */
  errorDetailPayload = computed(() => {
    const err = this.error();

    if (!(err instanceof HttpErrorResponse)) return err ?? null;

    return {
      status: err.status,
      statusText: err.statusText,
      url: err.url,
      message: err.message,
      error: err.error,
    };
  });

  readonly fullscreenDialog = viewChild<ElementRef<HTMLDialogElement>>('fullscreenDialog');

  viewMode = signal<'json' | 'table'>('json');
  isFullScreen = signal(false);
  isPrinting = signal(false);
  copiedJson = signal(false);

  responseSizeLabel = computed(() => {
    const res = this.response();
    if (!res?.body) return null;
    try {
      const str = typeof res.body === 'string' ? res.body : JSON.stringify(res.body);
      const bytes = new Blob([str]).size;
      if (bytes < 1024) return `${bytes} B`;
      return `${(bytes / 1024).toFixed(1)} KB`;
    } catch {
      return null;
    }
  });

  openFullScreen(): void {
    this.isFullScreen.set(true);
    queueMicrotask(() => {
      const dialog = this.fullscreenDialog()?.nativeElement;
      if (dialog && typeof dialog.showModal === 'function' && !dialog.open) {
        dialog.showModal();
      }
    });
  }

  closeFullScreen(): void {
    const dialog = this.fullscreenDialog()?.nativeElement;
    if (dialog?.open) {
      dialog.close();
    }
    this.isFullScreen.set(false);
  }

  onFullScreenDialogClosed(): void {
    this.isFullScreen.set(false);
  }

  printFromToolbar(): void {
    this.openFullScreen();
    setTimeout(() => this.print(), 120);
  }

  parsedBody = computed(() => {
    const res = this.response();
    if (!res || !res.body) return null;

    let body = res.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch {
        return body;
      }
    }
    return body;
  });

  /**
   * On-screen JSON without huge screenshot payloads. Copy still uses the original body.
   */
  displayBody = computed(() => {
    const body = this.parsedBody();

    if (body === null || body === undefined || typeof body !== 'object') return body;

    return redactAuditImages(body);
  });

  rawAuditImage = computed(() => {
    const body = this.parsedBody();

    if (body === null || body === undefined || typeof body !== 'object') return null;

    return extractFirstAuditImageDeep(body);
  });

  normalizedAuditImageUrl = computed(() => {
    const raw = this.rawAuditImage();

    return raw ? normalizeImageDataUrl(raw) : null;
  });

  showSandboxAuditDemo = computed(() => {
    const raw = this.rawAuditImage();

    if (!raw || !this.isSandboxModeActive()) return false;

    return isTinyAuditPlaceholder(raw);
  });

  /**
   * Normalized `data:application/pdf;base64,...` from nested response (e.g. `data.pdfBase64`), or null.
   */
  normalizedPdfDataUrlFromBody = computed(() => {
    const pb = this.parsedBody();
    if (pb === null || pb === undefined || typeof pb !== 'object') return null;
    const raw = this._extractFirstPdfDataUrlDeep(pb);
    return raw ? this._normalizePdfDataUrl(raw) : null;
  });

  copyJson() {
    const res = this.response();
    if (res && res.body) {
      const json = JSON.stringify(res.body, null, 2);
      navigator.clipboard.writeText(json).then(() => {
        this.copiedJson.set(true);
        setTimeout(() => this.copiedJson.set(false), 1600);
      });
    }
  }

  @HostListener('window:keydown.control.p', ['$event'])
  @HostListener('window:keydown.meta.p', ['$event'])
  onPrintShortcut(event: KeyboardEvent) {
    if (this.isFullScreen()) {
      event.preventDefault();
      this.print();
    }
  }

  print() {
    this.isPrinting.set(true);
    // Slight delay to allow Angular to render the expanded table
    setTimeout(() => {
      window.print();
      // Reset after print dialog closes (or immediately, browser print blocks execution usually)
      // Actually, in many browsers window.print() is blocking, so this runs after dialog closes.
      // But to be safe and responsive...
      this.isPrinting.set(false);
    }, 500);
  }

  sanitizePdfIframeSrc(dataUrl: string): SafeResourceUrl {
    const trimmed = String(dataUrl || '').trim();
    if (!isSafePdfDataUrl(trimmed)) {
      return this._sanitizer.bypassSecurityTrustResourceUrl('about:blank');
    }
    return this._sanitizer.bypassSecurityTrustResourceUrl(trimmed);
  }

  sanitizeImageSrc(dataUrl: string): SafeUrl {
    const trimmed = String(dataUrl || '').trim();
    if (!isSafeRasterImageDataUrl(trimmed)) {
      return this._sanitizer.bypassSecurityTrustUrl('');
    }
    return this._sanitizer.bypassSecurityTrustUrl(trimmed);
  }

  openImageInNewTab(dataUrl: string): void {
    const url = normalizeImageDataUrl(dataUrl);
    if (!isSafeRasterImageDataUrl(url)) return;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  downloadAuditImage(dataUrl: string): void {
    const normalized = normalizeImageDataUrl(dataUrl);
    let blobUrl: string;

    try {
      const comma = normalized.indexOf('base64,');
      const b64 = comma === -1 ? normalized : normalized.slice(comma + 7);
      const binary = atob(b64);
      const bytes = new Uint8Array(binary.length);

      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }

      const mime = normalized.startsWith('data:image/jpeg') ? 'image/jpeg' : 'image/png';
      blobUrl = URL.createObjectURL(new Blob([bytes], { type: mime }));
    } catch {
      return;
    }

    const anchor = document.createElement('a');
    anchor.href = blobUrl;
    anchor.download = 'audit-screenshot.png';
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
  }

  openPdfInNewTab(dataUrl: string): void {
    const url = this._normalizePdfDataUrl(dataUrl);
    if (!isSafePdfDataUrl(url)) return;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  downloadPdf(dataUrl: string, filename: string): void {
    const normalized = this._normalizePdfDataUrl(dataUrl);
    let blobUrl: string;
    try {
      const b64 = this._pdfBase64Payload(normalized);
      const binary = atob(b64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: 'application/pdf' });
      blobUrl = URL.createObjectURL(blob);
    } catch {
      return;
    }
    const anchor = document.createElement('a');
    anchor.href = blobUrl;
    anchor.download = filename || 'document.pdf';
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
  }

  /** Default download name for API Explorer PDF payloads. */
  postmanPdfDownloadFilename(): string {
    return 'api-response.pdf';
  }

  private _maybePdfPayload(key: string, v: string): boolean {
    const t = v.trim();
    if (!t) return false;
    if (key.toLowerCase() === 'pdfbase64') return true;
    return t.toLowerCase().startsWith('data:application/pdf;base64,');
  }

  private _normalizePdfDataUrl(raw: string): string {
    const t = raw.trim();
    return t.startsWith('data:') ? t : `data:application/pdf;base64,${t}`;
  }

  private _pdfBase64Payload(dataUrlOrBase64: string): string {
    const t = dataUrlOrBase64.trim();
    const ix = t.indexOf('base64,');
    if (ix !== -1) return t.slice(ix + 7);
    return t;
  }

  /** Walk nested objects and arrays; return first raw PDF string matched. */
  private _extractFirstPdfDataUrlDeep(value: unknown): string | null {
    if (value === null || typeof value !== 'object') return null;
    if (Array.isArray(value)) {
      for (const el of value) {
        const found = this._extractFirstPdfDataUrlDeep(el);
        if (found) return found;
      }
      return null;
    }
    const obj = value as Record<string, unknown>;
    for (const key of Object.keys(obj)) {
      const v = obj[key];
      if (typeof v === 'string' && this._maybePdfPayload(key, v)) {
        return v;
      }
      if (v !== null && typeof v === 'object') {
        const nested = this._extractFirstPdfDataUrlDeep(v);
        if (nested) return nested;
      }
    }
    return null;
  }

  /**
   * Get the appropriate Snowtrace URL based on environment
   */
  get snowtraceUrl(): string {
    if (environment.isTestnet !== undefined) {
      return environment.isTestnet ? 'https://testnet.snowtrace.io' : 'https://snowtrace.io';
    }
    if (environment.chainId) {
      return environment.chainId === 43113 ? 'https://testnet.snowtrace.io' : 'https://snowtrace.io';
    }
    const rpcUrl = environment.rpcUrl || '';
    const isTestnet = rpcUrl.includes('test') || rpcUrl.includes('fuji') || rpcUrl.includes('43113');
    return isTestnet ? 'https://testnet.snowtrace.io' : 'https://snowtrace.io';
  }
}
