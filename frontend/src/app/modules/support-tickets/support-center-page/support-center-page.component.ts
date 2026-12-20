import { DatePipe, NgClass } from '@angular/common';
import { Component, DestroyRef, OnInit, computed, effect, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { AttachmentService, type Attachment } from 'app/core/services/attachment.service';
import { SafeHtmlDirective, formatSupportMarkdown } from '../safe-html.directive';
import { SupportTicketApiPickerComponent } from '../api-picker/support-ticket-api-picker.component';
import {
    resolveSmartCheckApiDisplayLabel,
    resolveSupportTicketEndpointPrefill,
    SUPPORT_TICKET_TOPIC_OPTIONS,
    ticketCategoryUsesApiPicker,
    ticketSubjectSubtitle,
} from '../support-ticket-smartcheck-api-display';
import {
    SupportKbArticle,
    SupportKbCategory,
    SupportLiveEndpoint,
    SupportLivePlan,
    SupportQuickAction,
    SupportRagService,
} from '../support-rag.service';
import { clientTicketPriority, SupportTicketService } from '../support-ticket.service';
import {
    supportTicketPriorityBadgeClass,
    supportTicketPriorityDotClass,
    supportTicketStatusBadgeClass,
    supportTicketStatusDotClass,
    type SupportTicket,
    type SupportTicketCategory,
    type SupportTicketStatus,
    type SupportTicketThread,
} from '../support-ticket.types';

interface FullPageAskMessage {
    id: string;
    role: 'user' | 'assistant';
    text: string;
    html: string;
    liveEndpoints?: SupportLiveEndpoint[];
    livePlans?: SupportLivePlan[];
    quickActions?: SupportQuickAction[];
    suggestedCategory?: SupportTicketCategory;
    suggestUrgent?: boolean;
}

/**
 * Full-page Support Center (`/support` and `/support/:ticketId`).
 * Combines the Smart Agent Mini-RAG Assistant & Knowledge Base with a split-pane Chat-First Ticket workspace.
 */
@Component({
    selector: 'app-support-center-page',
    standalone: true,
    imports: [
        FormsModule,
        NgClass,
        DatePipe,
        MatIconModule,
        MatProgressSpinnerModule,
        TranslocoModule,
        SafeHtmlDirective,
        SupportTicketApiPickerComponent,
    ],
    templateUrl: './support-center-page.component.html',
})
export class SupportCenterPageComponent implements OnInit {
    private readonly _destroyRef = inject(DestroyRef);
    private readonly _route = inject(ActivatedRoute);
    private readonly _router = inject(Router);
    private readonly _transloco = inject(TranslocoService);
    private readonly _ragApi = inject(SupportRagService);
    private readonly _ticketsApi = inject(SupportTicketService);
    readonly canEscalate = this._ticketsApi.canEscalate;
    private readonly _attachments = inject(AttachmentService);

    readonly activeSection = signal<'tickets' | 'ask' | 'kb'>('tickets');

    // Mini-RAG state
    readonly askMessages = signal<FullPageAskMessage[]>([]);
    readonly askInput = signal('');
    readonly askBusy = signal(false);

    // KB state
    readonly kbCategories = signal<SupportKbCategory[]>([]);
    readonly kbSelectedCategory = signal<string>('all');
    readonly kbArticles = signal<SupportKbArticle[]>([]);
    readonly kbSearch = signal('');
    readonly kbLoading = signal(false);
    readonly expandedKbId = signal<string | null>(null);

    // Tickets master-detail state
    readonly tickets = signal<SupportTicket[]>([]);
    readonly ticketsLoading = signal(false);
    readonly ticketFilter = signal<'all' | 'open' | 'closed'>('all');
    readonly ticketSearch = signal('');

    readonly selectedTicket = signal<SupportTicket | null>(null);
    readonly detailLoading = signal(false);
    readonly replyDraft = signal('');
    readonly replyBusy = signal(false);
    readonly replyAttachments = signal<Attachment[]>([]);
    readonly replyUploading = signal(false);
    readonly escalating = signal(false);

    // Inline composer
    readonly composing = signal(false);
    readonly newCategory = signal<SupportTicketCategory>('other');
    readonly newApi = signal('');
    readonly newSubject = signal('');
    readonly newTitle = signal('');
    readonly newMessage = signal('');
    readonly newUrgent = signal(false);
    readonly newAttachments = signal<Attachment[]>([]);
    readonly newBusy = signal(false);
    readonly newError = signal<string | null>(null);

    /** Assistant asked for urgent wording. Applied to the toggle only once escalation is allowed. */
    private _urgentSuggested = false;

    private readonly _applySuggestedUrgent = effect(() => {
        if (!this.canEscalate() || !this.composing() || !this._urgentSuggested) return;
        this.newUrgent.set(true);
    });

    readonly showNewApiPicker = computed(() => ticketCategoryUsesApiPicker(this.newCategory()));

    readonly topicOptions = SUPPORT_TICKET_TOPIC_OPTIONS;

    readonly filteredTickets = computed(() => {
        const list = this.tickets();
        const f = this.ticketFilter();
        const q = this.ticketSearch().trim().toLowerCase();
        return list.filter((t) => {
            if (f === 'open' && !['pending', 'progress'].includes(t.status)) return false;
            if (f === 'closed' && ['pending', 'progress'].includes(t.status)) return false;
            if (!q) return true;
            return (
                String(t.number).includes(q) ||
                (t.title || '').toLowerCase().includes(q) ||
                (t.subject || '').toLowerCase().includes(q) ||
                (t.category || '').toLowerCase().includes(q) ||
                this.apiDisplayLabelForTicket(t).toLowerCase().includes(q)
            );
        });
    });

    ngOnInit(): void {
        this.loadTickets();
        this.loadKb();

        this._route.paramMap
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe((params) => {
                const ticketId = params.get('ticketId');
                if (ticketId) {
                    this.activeSection.set('tickets');
                    this.composing.set(false);
                    this._loadTicketById(ticketId);
                }
            });

        this._route.queryParamMap
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe((qp) => {
                const section = qp.get('section');
                if (section === 'kb' || section === 'ask' || section === 'tickets') {
                    this.activeSection.set(section);
                }
                const prefillQ = qp.get('q');
                if (prefillQ && section === 'ask') {
                    this.askInput.set(prefillQ);
                    this.submitAsk();
                }
                if (qp.get('new') === '1') {
                    const paramApi = qp.get('api') || '';
                    const paramCat = qp.get('category') as SupportTicketCategory | null;
                    this.startNewTicket({
                        category: paramCat || (paramApi ? 'smartCheck' : 'other'),
                        api: paramApi,
                        subject: qp.get('subject') || '',
                        title: qp.get('title') || '',
                    });
                }
            });
    }

    loadTickets(): void {
        this.ticketsLoading.set(true);
        this._ticketsApi
            .getSupportTickets({ page: 1, limit: 50, sortBy: 'updatedAt', sortOrder: 'desc' })
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe({
                next: (res) => {
                    const list = Array.isArray(res?.data) ? res.data : [];
                    this.tickets.set(list);
                    this.ticketsLoading.set(false);
                    if (!this.selectedTicket() && !this.composing() && list.length > 0 && !this._route.snapshot.paramMap.get('ticketId')) {
                        this.selectTicket(list[0]);
                    }
                },
                error: () => {
                    this.ticketsLoading.set(false);
                },
            });
    }

    selectTicket(ticket: SupportTicket): void {
        this.composing.set(false);
        this.selectedTicket.set(ticket);
        this._router.navigate(['/support', ticket._id], { replaceUrl: true });
        this._loadTicketById(ticket._id);
    }

    startNewTicket(prefill?: {
        title?: string;
        message?: string;
        category?: SupportTicketCategory;
        api?: string;
        subject?: string;
        urgent?: boolean;
    }): void {
        const nextCategory = prefill?.category || 'other';
        this._urgentSuggested = Boolean(prefill?.urgent);
        this.newUrgent.set(this.canEscalate() && this._urgentSuggested);
        this.activeSection.set('tickets');
        this.selectedTicket.set(null);
        this.composing.set(true);
        this.newCategory.set(nextCategory);
        this.newApi.set(
            ticketCategoryUsesApiPicker(nextCategory)
                ? resolveSupportTicketEndpointPrefill(null, prefill?.api)
                : ''
        );
        this.newSubject.set(prefill?.subject || '');
        this.newTitle.set(prefill?.title || '');
        this.newMessage.set(prefill?.message || '');
        this.newAttachments.set([]);
        this.newError.set(null);
    }

    selectNewCategory(cat: SupportTicketCategory): void {
        this.newCategory.set(cat);
        if (!ticketCategoryUsesApiPicker(cat)) {
            this.newApi.set('');
            this.newSubject.set('');
        }
        this.newError.set(null);
    }

    onNewApiChange(api: string | null): void {
        this.newApi.set((api || '').trim());
        if (this.newApi()) {
            this.newError.set(null);
        }
    }

    apiDisplayLabelForTicket(ticket: SupportTicket | null): string {
        const lang = this._transloco.getActiveLang();
        const tr = this._transloco.getTranslation(lang) as unknown as Record<string, unknown>;
        return resolveSmartCheckApiDisplayLabel(tr, ticket?.api);
    }

    ticketRowSubject(ticket: SupportTicket | null): string | null {
        return ticketSubjectSubtitle(ticket);
    }

    submitNewTicket(): void {
        const text = this.newMessage().trim();
        if (!text || this.newBusy()) return;

        const category = this.newCategory();
        const selectedApi = this.newApi().trim();
        if (category === 'smartCheck' && !selectedApi) {
            this.newError.set(
                this._transloco.translate('supportTickets.quickChat.newTicket.apiRequired')
            );
            return;
        }

        const title = this.newTitle().trim() || text.split('\n')[0].trim().slice(0, 80);
        const trimmedSubject = this.newSubject().trim();
        const safeHtml = text
            .split('\n')
            .filter(Boolean)
            .map((line) => `<p>${line.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>`)
            .join('');

        this.newBusy.set(true);
        this.newError.set(null);
        this._ticketsApi
            .createSupportTicket({
                title,
                category,
                ...clientTicketPriority(this.canEscalate(), this.newUrgent()),
                originApp: 'smart_agent',
                ...(ticketCategoryUsesApiPicker(category) && selectedApi ? { api: selectedApi } : {}),
                ...(ticketCategoryUsesApiPicker(category) && trimmedSubject ? { subject: trimmedSubject } : {}),
                threads: [{ message: safeHtml, attachments: this.newAttachments().map((a) => a._id) }],
            })
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe({
                next: (res) => {
                    this.newBusy.set(false);
                    this.composing.set(false);
                    this.newApi.set('');
                    this.newSubject.set('');
                    this.newTitle.set('');
                    this.newMessage.set('');
                    this.newUrgent.set(false);
                    this.newAttachments.set([]);
                    this.loadTickets();
                    if (res?.data?._id) this.selectTicket(res.data);
                },
                error: () => {
                    this.newBusy.set(false);
                    this.newError.set(
                        this._transloco.translate('supportHub.tickets.createError')
                    );
                },
            });
    }

    sendReply(): void {
        const ticket = this.selectedTicket();
        const text = this.replyDraft().trim();
        if (!ticket?._id || (!text && this.replyAttachments().length === 0) || this.replyBusy()) return;

        const safeHtml = text
            ? text
                  .split('\n')
                  .map((line) => `<p>${line.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>`)
                  .join('')
            : '<p>Attachment</p>';

        this.replyBusy.set(true);
        this._ticketsApi
            .createThread(ticket._id, {
                message: safeHtml,
                attachments: this.replyAttachments().map((a) => a._id),
            })
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe({
                next: (res) => {
                    this.replyBusy.set(false);
                    this.replyDraft.set('');
                    this.replyAttachments.set([]);
                    if (res?.data) {
                        this.selectedTicket.update((cur) =>
                            cur ? { ...cur, threads: [...(cur.threads || []), res.data] } : cur
                        );
                    }
                },
                error: () => {
                    this.replyBusy.set(false);
                },
            });
    }

    escalateSelected(): void {
        const ticket = this.selectedTicket();
        if (!this.canEscalate() || !ticket?._id || this.escalating() || ticket.priority === 'critical') return;

        this.escalating.set(true);
        this._ticketsApi
            .escalateTicket(ticket._id, 'Escalated to Urgent (1h SLA) from Smart Agent Support Center')
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe({
                next: (res) => {
                    this.escalating.set(false);
                    if (res?.data) {
                        this.selectedTicket.set(res.data);
                        this.tickets.update((list) =>
                            list.map((t) => (t._id === res.data._id ? { ...t, ...res.data } : t))
                        );
                    }
                },
                error: () => {
                    this.escalating.set(false);
                },
            });
    }

    submitAsk(): void {
        const q = this.askInput().trim();
        if (!q || this.askBusy()) return;

        this.askMessages.update((prev) => [
            ...prev,
            { id: `u-${Date.now()}`, role: 'user', text: q, html: formatSupportMarkdown(q) },
        ]);
        this.askInput.set('');
        this.askBusy.set(true);

        this._ragApi
            .askAssistant({ query: q, lang: this._transloco.getActiveLang() || 'en', routePath: '/support' })
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe({
                next: (res) => {
                    this.askMessages.update((prev) => [
                        ...prev,
                        {
                            id: `a-${Date.now()}`,
                            role: 'assistant',
                            text: res.answer,
                            html: formatSupportMarkdown(res.answer),
                            liveEndpoints: res.liveEndpoints,
                            livePlans: res.livePlans || [],
                            quickActions: res.quickActions,
                            suggestedCategory: res.suggestedCategory,
                            suggestUrgent: res.suggestUrgent,
                        },
                    ]);
                    this.askBusy.set(false);
                },
                error: () => {
                    this.askBusy.set(false);
                },
            });
    }

    loadKb(): void {
        this.kbLoading.set(true);
        const cat = this.kbSelectedCategory();
        this._ragApi
            .getKnowledgeBase({
                query: this.kbSearch().trim() || undefined,
                category: cat === 'all' ? undefined : cat,
                lang: this._transloco.getActiveLang() || 'en',
                limit: 30,
            })
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe({
                next: (res) => {
                    this.kbCategories.set(res.categories || []);
                    this.kbArticles.set(res.articles || []);
                    this.kbLoading.set(false);
                },
                error: () => {
                    this.kbLoading.set(false);
                },
            });
    }

    selectKbCategory(categoryId: string): void {
        this.kbSelectedCategory.set(categoryId);
        this.loadKb();
    }

    openGuideDetail(articleId: string): void {
        this._router.navigate(['/support/guides', articleId]);
    }

    categoryLabelFor(categoryId: string): string {
        return this.kbCategories().find((c) => c.id === categoryId)?.label || categoryId;
    }

    formatUsd(amount: number | undefined): string {
        const n = Number(amount ?? 0);
        if (!Number.isFinite(n)) return '$0';
        return Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`;
    }

    handoffFromAsk(msg: FullPageAskMessage): void {
        const lastUser = [...this.askMessages()].reverse().find((m) => m.role === 'user');
        const matchedApi = resolveSupportTicketEndpointPrefill(msg.liveEndpoints);
        const category: SupportTicketCategory = matchedApi
            ? msg.suggestedCategory === 'integration'
                ? 'integration'
                : 'smartCheck'
            : msg.suggestedCategory || 'other';
        this.startNewTicket({
            title: (lastUser?.text || '').slice(0, 90),
            message: lastUser?.text || msg.text,
            category,
            api: matchedApi,
            urgent: msg.suggestUrgent,
        });
    }

    formatMarkdown(text: string): string {
        return formatSupportMarkdown(text);
    }

    navigateToRoute(route: string): void {
        this._router.navigateByUrl(route);
    }

    onFileUpload(event: Event, mode: 'create' | 'reply'): void {
        const input = event.target as HTMLInputElement;
        const files = input?.files ? Array.from(input.files) : [];
        if (!files.length) return;
        if (mode === 'reply') this.replyUploading.set(true);

        let left = files.length;
        for (const file of files.slice(0, 5)) {
            this._attachments
                .uploadAttachment(file, { source: 'support-ticket' })
                .pipe(takeUntilDestroyed(this._destroyRef))
                .subscribe({
                    next: (res) => {
                        if (res?.data) {
                            if (mode === 'create') this.newAttachments.update((l) => [...l, res.data]);
                            else this.replyAttachments.update((l) => [...l, res.data]);
                        }
                    },
                    complete: () => {
                        left -= 1;
                        if (left <= 0 && mode === 'reply') this.replyUploading.set(false);
                    },
                    error: () => {
                        left -= 1;
                        if (left <= 0 && mode === 'reply') this.replyUploading.set(false);
                    },
                });
        }
        input.value = '';
    }

    async downloadAttachment(att: string | Attachment): Promise<void> {
        if (!att || typeof att === 'string') return;
        await this._attachments.downloadAttachmentFromUrl(att);
    }

    getPopulatedAttachments(thread: SupportTicketThread): Attachment[] {
        if (!Array.isArray(thread?.attachments)) return [];
        return thread.attachments.filter((a): a is Attachment => typeof a === 'object' && a !== null && '_id' in a);
    }

    isSupportReply(thread: SupportTicketThread): boolean {
        return Boolean(thread?.superAdmin);
    }

    isTicketOpen(ticket: SupportTicket): boolean {
        return ticket.status === 'pending' || ticket.status === 'progress';
    }

    statusBadgeClass(status: SupportTicketStatus | string | undefined): string {
        return supportTicketStatusBadgeClass(status);
    }

    statusDotClass(status: SupportTicketStatus | string | undefined): string {
        return supportTicketStatusDotClass(status);
    }

    priorityBadgeClass(priority: string | undefined): string {
        return supportTicketPriorityBadgeClass(priority);
    }

    priorityDotClass(priority: string | undefined): string {
        return supportTicketPriorityDotClass(priority);
    }

    private _loadTicketById(id: string): void {
        this.detailLoading.set(true);
        this._ticketsApi
            .getSupportTicket(id)
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe({
                next: (res) => {
                    if (res?.data) this.selectedTicket.set(res.data);
                    this.detailLoading.set(false);
                },
                error: () => {
                    this.detailLoading.set(false);
                },
            });
    }
}
