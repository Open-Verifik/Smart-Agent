import { Injectable, inject } from '@angular/core';
import { HttpWrapperService } from 'app/core/services/http-wrapper.service';
import { environment } from 'environments/environment';
import { Observable, catchError, map, throwError } from 'rxjs';
import type { SupportTicketCategory } from './support-ticket.types';

export interface SupportKbCategory {
    id: string;
    label: string;
}

export interface SupportQuickAction {
    label: string;
    route: string;
}

export interface SupportKbStep {
    title: string;
    detail: string;
    actionRoute?: string | null;
    actionLabel?: string | null;
}

export interface SupportInteractiveApiParam {
    name: string;
    label: string;
    in: 'query' | 'body';
    defaultValue?: string;
    placeholder?: string;
    options?: string[];
    required?: boolean;
}

export interface SupportInteractiveApi {
    title: string;
    description: string;
    method: 'GET' | 'POST';
    path: string;
    canExecuteLive: boolean;
    params: SupportInteractiveApiParam[];
    sampleResponse?: unknown;
}

export interface SupportKbArticle {
    id: string;
    category: string;
    ticketCategory: SupportTicketCategory;
    readTimeMinutes?: number;
    difficulty?: 'beginner' | 'developer' | 'admin';
    hasInteractiveApi?: boolean;
    title: string;
    summary: string;
    body: string;
    keywords: string[];
    steps?: SupportKbStep[];
    proTips?: string[];
    interactiveApi?: SupportInteractiveApi | null;
    quickActions: SupportQuickAction[];
    score?: number;
}

export interface SupportKbArticleDetailResponse {
    article: SupportKbArticle;
    categoryLabel: string;
    liveEndpoints: SupportLiveEndpoint[];
    relatedArticles: SupportKbArticle[];
    supportEmail: string;
}

export interface SupportLiveEndpoint {
    code: string;
    name: string;
    method: string;
    url: string;
    priceUsd: number;
    country: string;
    baseCategory: string;
}

export interface SupportRagResponse {
    answer: string;
    citations: SupportKbArticle[];
    liveEndpoints: SupportLiveEndpoint[];
    quickActions: SupportQuickAction[];
    suggestedCategory: SupportTicketCategory;
    suggestTicketEscalation: boolean;
    suggestUrgent: boolean;
    confidence: 'high' | 'medium' | 'low';
    mode: 'hybrid_llm' | 'deterministic_bm25';
    supportEmail: string;
}

export interface SupportKbResponse {
    categories: SupportKbCategory[];
    articles: SupportKbArticle[];
    supportEmail: string;
}

export interface SmartAgentRouteContext {
    contextKey: string;
    ticketCategory: SupportTicketCategory;
    suggestedPromptsEn: string[];
    suggestedPromptsEs: string[];
}

/**
 * Map the active Smart Agent URL to contextual Mini-RAG prompt chips & default ticket category.
 */
export function parseSmartAgentRouteContext(rawUrl: string): SmartAgentRouteContext {
    const path = String(rawUrl || '').split('?')[0].toLowerCase();

    if (/^\/settings\/api_key/.test(path) || /^\/developers/.test(path)) {
        return {
            contextKey: 'api_keys',
            ticketCategory: 'integration',
            suggestedPromptsEn: [
                'How do I get my Bearer API token?',
                'Why am I getting 401 or 403?',
                'Sandbox vs Production mode?',
            ],
            suggestedPromptsEs: [
                '¿Cómo obtengo mi token Bearer?',
                '¿Por qué recibo error 401 o 403?',
                '¿Diferencia entre Sandbox y Producción?',
            ],
        };
    }

    if (/^\/(postman|chat|check-list|history)/.test(path)) {
        return {
            contextKey: 'smart_check',
            ticketCategory: 'smartCheck',
            suggestedPromptsEn: [
                'How much is the Colombia cédula endpoint?',
                'Where are RUNT & SIMIT vehicle endpoints?',
                'What do 404, 409, and 429 errors mean?',
            ],
            suggestedPromptsEs: [
                '¿Cuánto cuesta el endpoint de cédula Colombia?',
                '¿Dónde están los endpoints de RUNT y SIMIT?',
                '¿Qué significan los errores 404, 409 y 429?',
            ],
        };
    }

    if (
        /^\/(add-credits|subscription-plans|billing|settings\/(billing_details|payment_history|usage_history|usage_report|cost_centers))/.test(
            path
        )
    ) {
        return {
            contextKey: 'billing',
            ticketCategory: 'billing',
            suggestedPromptsEn: [
                'How do pricing and credits work?',
                'How do I add credits with Stripe or PSE?',
                'Where do I download my DIAN / fiscal invoices?',
            ],
            suggestedPromptsEs: [
                '¿Cómo funcionan los precios y créditos?',
                '¿Cómo recargo créditos con tarjeta o PSE?',
                '¿Dónde descargo mis facturas DIAN?',
            ],
        };
    }

    if (/^\/(smart-enroll|smart-business)/.test(path)) {
        return {
            contextKey: 'smart_enroll',
            ticketCategory: 'smartEnroll',
            suggestedPromptsEn: [
                'How do I set up a KYC flow in SmartEnroll?',
                'Why is facial liveness or camera failing?',
                'How do webhooks notify KYC completion?',
            ],
            suggestedPromptsEs: [
                '¿Cómo creo un flujo KYC en SmartEnroll?',
                '¿Por qué falla el liveness o la cámara?',
                '¿Cómo configuro webhooks de KYC?',
            ],
        };
    }

    if (/^\/(smart-access|human-authn|zelf-id)/.test(path)) {
        return {
            contextKey: 'smart_access',
            ticketCategory: 'smartAccess',
            suggestedPromptsEn: [
                'How do I set up passwordless OTP login?',
                'How do redirect URLs work in SmartAccess?',
                'How do I get my API token?',
            ],
            suggestedPromptsEs: [
                '¿Cómo configuro login sin contraseña (OTP)?',
                '¿Cómo funcionan las URLs de redirección?',
                '¿Cómo obtengo mi token de API?',
            ],
        };
    }

    if (/^\/settings\/team/.test(path)) {
        return {
            contextKey: 'team',
            ticketCategory: 'other',
            suggestedPromptsEn: [
                'How do staff roles and permissions (RBAC) work?',
                'Why can a teammate not see all tickets?',
                'How do I escalate a ticket to 1h SLA?',
            ],
            suggestedPromptsEs: [
                '¿Cómo funcionan los roles y permisos (RBAC)?',
                '¿Quién puede ver los tickets del equipo?',
                '¿Cómo escalo un ticket a Urgente (1h SLA)?',
            ],
        };
    }

    return {
        contextKey: 'general',
        ticketCategory: 'other',
        suggestedPromptsEn: [
            'How do I get my API token?',
            'Where are all the API endpoints & prices?',
            'How do I add credits and download invoices?',
            'How does Urgent 1h SLA escalation work?',
        ],
        suggestedPromptsEs: [
            '¿Cómo obtengo mi token de API?',
            '¿Dónde encuentro los endpoints y precios?',
            '¿Cómo recargo créditos y descargo facturas?',
            '¿Cómo funciona el SLA urgente de 1 hora?',
        ],
    };
}

@Injectable({ providedIn: 'root' })
export class SupportRagService {
    private readonly _http = inject(HttpWrapperService);

    private get _base(): string {
        return `${environment.apiUrl}/v2/support-tickets`;
    }

    getKnowledgeBase(params: {
        query?: string;
        category?: string;
        lang?: string;
        limit?: number;
    } = {}): Observable<SupportKbResponse> {
        const cleanParams: Record<string, string | number> = {};
        if (params.query?.trim()) cleanParams['query'] = params.query.trim();
        if (params.category?.trim() && params.category !== 'all') cleanParams['category'] = params.category.trim();
        if (params.lang?.trim()) cleanParams['lang'] = params.lang.trim();
        if (typeof params.limit === 'number' && params.limit > 0) cleanParams['limit'] = params.limit;

        return this._http.sendRequest('get', `${this._base}/kb`, cleanParams).pipe(
            map((res: { data?: SupportKbResponse } | SupportKbResponse) =>
                'data' in res && res.data ? res.data : (res as SupportKbResponse)
            ),
            catchError((err) => throwError(() => err))
        );
    }

    getKnowledgeBaseArticle(
        articleId: string,
        lang = 'en'
    ): Observable<SupportKbArticleDetailResponse> {
        return this._http
            .sendRequest('get', `${this._base}/kb/${encodeURIComponent(articleId)}`, { lang })
            .pipe(
                map((res: { data?: SupportKbArticleDetailResponse } | SupportKbArticleDetailResponse) =>
                    'data' in res && res.data
                        ? res.data
                        : (res as SupportKbArticleDetailResponse)
                ),
                catchError((err) => throwError(() => err))
            );
    }

    askAssistant(payload: {
        query: string;
        lang?: string;
        routePath?: string;
        category?: string;
        apiCode?: string;
    }): Observable<SupportRagResponse> {
        return this._http.sendRequest('post', `${this._base}/ask`, payload).pipe(
            map((res: { data?: SupportRagResponse } | SupportRagResponse) =>
                'data' in res && res.data ? res.data : (res as SupportRagResponse)
            ),
            catchError((err) => throwError(() => err))
        );
    }
}
