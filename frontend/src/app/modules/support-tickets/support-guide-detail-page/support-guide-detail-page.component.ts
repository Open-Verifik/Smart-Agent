import { NgClass } from '@angular/common';
import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { QuickChatService } from 'app/layout/common/quick-chat/quick-chat.service';
import { environment } from 'environments/environment';
import { SafeHtmlDirective, formatSupportMarkdown } from '../safe-html.directive';
import {
    SupportInteractiveApi,
    SupportKbArticle,
    SupportLiveEndpoint,
    SupportRagService,
} from '../support-rag.service';

export type SnippetLanguage = 'curl' | 'javascript' | 'python';

/**
 * Pure helper to generate copyable cURL / JavaScript / Python snippets from an interactive API guide.
 * Never embeds the user's raw session JWT — uses `<YOUR_VERIFIK_TOKEN>` placeholder for safety.
 */
export function buildGuideCodeSnippet(
    lang: SnippetLanguage,
    api: SupportInteractiveApi,
    values: Record<string, string>,
    baseUrl = 'https://api.verifik.co'
): string {
    const cleanBase = baseUrl.replace(/\/+$/, '');
    const method = (api.method || 'GET').toUpperCase();
    const queryEntries: [string, string][] = [];
    const bodyObj: Record<string, string> = {};

    for (const param of api.params || []) {
        const val = (values[param.name] ?? param.defaultValue ?? '').trim();
        if (!val) continue;
        if (param.in === 'body') {
            bodyObj[param.name] = val;
        } else {
            queryEntries.push([param.name, val]);
        }
    }

    const qs =
        queryEntries.length > 0
            ? '?' +
              queryEntries
                  .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
                  .join('&')
            : '';
    const fullUrl = `${cleanBase}${api.path}${qs}`;
    const hasBody = method !== 'GET' && Object.keys(bodyObj).length > 0;

    if (lang === 'curl') {
        const lines = [
            `curl -X ${method} "${fullUrl}" \\`,
            `  -H "Authorization: Bearer <YOUR_VERIFIK_TOKEN>" \\`,
            `  -H "Accept: application/json"`,
        ];
        if (hasBody) {
            lines[lines.length - 1] += ' \\';
            lines.push(`  -H "Content-Type: application/json" \\`);
            lines.push(`  -d '${JSON.stringify(bodyObj)}'`);
        }
        return lines.join('\n');
    }

    if (lang === 'javascript') {
        const opts: string[] = [
            `  method: '${method}',`,
            `  headers: {`,
            `    Authorization: 'Bearer ' + process.env.VERIFIK_TOKEN,`,
            `    Accept: 'application/json',`,
            ...(hasBody ? [`    'Content-Type': 'application/json',`] : []),
            `  },`,
            ...(hasBody ? [`  body: JSON.stringify(${JSON.stringify(bodyObj, null, 2)}),`] : []),
        ];
        return [
            `const response = await fetch('${fullUrl}', {`,
            ...opts,
            `});`,
            `const data = await response.json();`,
            `console.log(response.status, data);`,
        ].join('\n');
    }

    // Python (requests)
    const pyLines = [
        `import os, requests`,
        ``,
        `response = requests.request(`,
        `    "${method}",`,
        `    "${cleanBase}${api.path}",`,
        `    headers={"Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}"},`,
    ];
    if (queryEntries.length > 0) {
        const dictPairs = queryEntries.map(([k, v]) => `"${k}": "${v}"`).join(', ');
        pyLines.push(`    params={${dictPairs}},`);
    }
    if (hasBody) {
        pyLines.push(`    json=${JSON.stringify(bodyObj)},`);
    }
    pyLines.push(`    timeout=30,`);
    pyLines.push(`)`);
    pyLines.push(`print(response.status_code, response.json())`);
    return pyLines.join('\n');
}

interface LiveCallResult {
    status: number;
    ok: boolean;
    durationMs: number;
    bodyPretty: string;
}

/**
 * Dedicated rich Support Guide page (`/support/guides/:articleId`).
 * Combines structured walkthrough steps, live AppFeature pricing links, and an
 * interactive API Call Helper (cURL / JS / Python builder + live test runner).
 */
@Component({
    selector: 'app-support-guide-detail-page',
    standalone: true,
    imports: [
        FormsModule,
        NgClass,
        MatIconModule,
        MatProgressSpinnerModule,
        TranslocoModule,
        SafeHtmlDirective,
    ],
    templateUrl: './support-guide-detail-page.component.html',
})
export class SupportGuideDetailPageComponent implements OnInit {
    private readonly _destroyRef = inject(DestroyRef);
    private readonly _route = inject(ActivatedRoute);
    private readonly _router = inject(Router);
    private readonly _transloco = inject(TranslocoService);
    private readonly _ragApi = inject(SupportRagService);
    private readonly _quickChat = inject(QuickChatService);
    private readonly _http = inject(HttpClient);

    readonly loading = signal(true);
    readonly notFound = signal(false);
    readonly article = signal<SupportKbArticle | null>(null);
    readonly categoryLabel = signal('');
    readonly liveEndpoints = signal<SupportLiveEndpoint[]>([]);
    readonly relatedArticles = signal<SupportKbArticle[]>([]);

    // Interactive API Call Builder state
    readonly paramValues = signal<Record<string, string>>({});
    readonly snippetLang = signal<SnippetLanguage>('curl');
    readonly copiedSnippet = signal(false);
    readonly runningCall = signal(false);
    readonly liveResult = signal<LiveCallResult | null>(null);
    readonly showingSample = signal(true);

    readonly formattedBodyHtml = computed(() =>
        formatSupportMarkdown(this.article()?.body || '')
    );

    readonly generatedSnippet = computed(() => {
        const api = this.article()?.interactiveApi;
        if (!api) return '';
        return buildGuideCodeSnippet(this.snippetLang(), api, this.paramValues());
    });

    readonly sampleResponsePretty = computed(() => {
        const sample = this.article()?.interactiveApi?.sampleResponse;
        if (!sample) return '';
        try {
            return JSON.stringify(sample, null, 2);
        } catch {
            return '';
        }
    });

    ngOnInit(): void {
        this._route.paramMap
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe((params) => {
                const articleId = params.get('articleId');
                if (articleId) {
                    this._loadArticle(articleId);
                }
            });
    }

    backToGuides(): void {
        this._router.navigate(['/support'], { queryParams: { section: 'kb' } });
    }

    openRelatedArticle(id: string): void {
        this._router.navigate(['/support/guides', id]);
    }

    navigateToRoute(route?: string | null): void {
        if (!route || !route.startsWith('/') || route.startsWith('//')) return;
        this._router.navigateByUrl(route);
    }

    openInPostman(featureCode?: string): void {
        if (featureCode) {
            this._router.navigate(['/postman'], { queryParams: { code: featureCode } });
        } else {
            this._router.navigate(['/postman']);
        }
    }

    updateParam(name: string, value: string): void {
        this.paramValues.update((prev) => ({ ...prev, [name]: value }));
    }

    async copySnippet(): Promise<void> {
        const code = this.generatedSnippet();
        if (!code) return;
        try {
            await navigator.clipboard.writeText(code);
            this.copiedSnippet.set(true);
            setTimeout(() => this.copiedSnippet.set(false), 2000);
        } catch {
            // Clipboard unavailable
        }
    }

    runInteractiveCall(): void {
        const api = this.article()?.interactiveApi;
        if (!api || !api.canExecuteLive || this.runningCall()) return;
        if (!api.path || !api.path.startsWith('/') || api.path.startsWith('//')) return;

        const token = localStorage.getItem('accessToken');
        let headers = new HttpHeaders({ Accept: 'application/json' });
        if (token) headers = headers.set('Authorization', `Bearer ${token}`);

        let httpParams = new HttpParams();
        const body: Record<string, string> = {};
        const values = this.paramValues();

        for (const p of api.params || []) {
            const val = (values[p.name] ?? p.defaultValue ?? '').trim();
            if (!val) continue;
            if (p.in === 'body') body[p.name] = val;
            else httpParams = httpParams.set(p.name, val);
        }

        const url = `${environment.apiUrl.replace(/\/+$/, '')}${api.path}`;
        const startedAt = performance.now();
        this.runningCall.set(true);
        this.showingSample.set(false);

        const req$ =
            api.method === 'POST'
                ? this._http.post(url, body, { headers, params: httpParams, observe: 'response' })
                : this._http.get(url, { headers, params: httpParams, observe: 'response' });

        req$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
            next: (res) => {
                const durationMs = Math.round(performance.now() - startedAt);
                this.liveResult.set({
                    status: res.status,
                    ok: res.status >= 200 && res.status < 300,
                    durationMs,
                    bodyPretty: JSON.stringify(res.body, null, 2),
                });
                this.runningCall.set(false);
            },
            error: (err: HttpErrorResponse) => {
                const durationMs = Math.round(performance.now() - startedAt);
                this.liveResult.set({
                    status: err.status || 0,
                    ok: false,
                    durationMs,
                    bodyPretty: JSON.stringify(
                        err.error || { message: err.message || 'Request failed' },
                        null,
                        2
                    ),
                });
                this.runningCall.set(false);
            },
        });
    }

    askAiAboutGuide(): void {
        const current = this.article();
        this._router.navigate(['/support'], {
            queryParams: {
                section: 'ask',
                q: current ? current.title : '',
            },
        });
    }

    openTicketFromGuide(): void {
        const current = this.article();
        this._quickChat.requestOpenPanel({
            tab: 'tickets',
            startNewTicket: true,
            category: current?.ticketCategory || 'other',
        });
        this._router.navigate(['/support'], {
            queryParams: {
                section: 'tickets',
                new: '1',
                category: current?.ticketCategory || 'other',
                title: current?.title || '',
            },
        });
    }

    private _loadArticle(articleId: string): void {
        this.loading.set(true);
        this.notFound.set(false);
        this.liveResult.set(null);
        this.showingSample.set(true);

        this._ragApi
            .getKnowledgeBaseArticle(articleId, this._transloco.getActiveLang() || 'en')
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe({
                next: (res) => {
                    this.article.set(res.article);
                    this.categoryLabel.set(res.categoryLabel || res.article.category);
                    this.liveEndpoints.set(res.liveEndpoints || []);
                    this.relatedArticles.set(res.relatedArticles || []);

                    // Seed default parameter values for interactive call helper
                    const defaults: Record<string, string> = {};
                    for (const p of res.article.interactiveApi?.params || []) {
                        defaults[p.name] = p.defaultValue || '';
                    }
                    this.paramValues.set(defaults);
                    this.loading.set(false);
                },
                error: () => {
                    this.notFound.set(true);
                    this.loading.set(false);
                },
            });
    }
}
