import { DatePipe, NgClass } from '@angular/common';
import {
    Component,
    DestroyRef,
    ElementRef,
    NgZone,
    OnInit,
    ViewChild,
    computed,
    effect,
    inject,
    signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { NavigationEnd, Router } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { AttachmentService, type Attachment } from 'app/core/services/attachment.service';
import { SessionService } from 'app/core/services/session.service';
import {
    QuickChatOpenRequest,
    QuickChatService,
    type QuickChatTab,
} from 'app/layout/common/quick-chat/quick-chat.service';
import { filter } from 'rxjs';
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
    parseSmartAgentRouteContext,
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

export interface AskChatMessage {
    id: string;
    role: 'user' | 'assistant';
    text: string;
    html: string;
    createdAt: Date;
    citations?: SupportKbArticle[];
    liveEndpoints?: SupportLiveEndpoint[];
    livePlans?: SupportLivePlan[];
    quickActions?: SupportQuickAction[];
    suggestedCategory?: SupportTicketCategory;
    suggestTicketEscalation?: boolean;
    suggestUrgent?: boolean;
    confidence?: 'high' | 'medium' | 'low';
}

@Component({
    selector: 'app-floating-support-widget',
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
    templateUrl: './floating-support-widget.component.html',
    styleUrls: ['./floating-support-widget.component.scss'],
})
export class FloatingSupportWidgetComponent implements OnInit {
    private readonly _destroyRef = inject(DestroyRef);
    private readonly _zone = inject(NgZone);
    private readonly _router = inject(Router);
    private readonly _transloco = inject(TranslocoService);
    private readonly _quickChat = inject(QuickChatService);
    private readonly _session = inject(SessionService);
    private readonly _ragApi = inject(SupportRagService);
    private readonly _ticketsApi = inject(SupportTicketService);
    readonly canEscalate = this._ticketsApi.canEscalate;
    private readonly _attachments = inject(AttachmentService);

    @ViewChild('supportDialog') supportDialogRef?: ElementRef<HTMLDialogElement>;
    @ViewChild('askScroll') askScrollRef?: ElementRef<HTMLElement>;
    @ViewChild('threadScroll') threadScrollRef?: ElementRef<HTMLElement>;

    readonly opened = signal(false);
    readonly closing = signal(false);
    readonly activeTab = signal<QuickChatTab>('ask');
    readonly currentRoute = signal<string>('/');
    readonly hideLauncher = computed(() => /^\/(support|chat)(\/|\?|#|$)/.test(this.currentRoute()));

    /** True while the person scrolls down a page. Only phones hide the button for it (see the styles). */
    readonly launcherTucked = signal(false);
    private readonly _lastScrollTop = new WeakMap<Element, number>();

    readonly hasSession = computed(() => this._session.hasValidAuthentication());
    readonly canUseApi = signal(false);

    // Route-aware contextual suggestions
    readonly routeContext = computed(() => parseSmartAgentRouteContext(this.currentRoute()));
    readonly suggestedPrompts = computed(() => {
        const lang = this._transloco.getActiveLang();
        const ctx = this.routeContext();
        return lang === 'es' ? ctx.suggestedPromptsEs : ctx.suggestedPromptsEn;
    });

    // Tab 1: Ask AI (Mini-RAG)
    readonly askMessages = signal<AskChatMessage[]>([]);
    readonly askInput = signal('');
    readonly askBusy = signal(false);
    readonly askError = signal<string | null>(null);

    // Tab 2: Chat-First Tickets
    readonly tickets = signal<SupportTicket[]>([]);
    readonly ticketsLoading = signal(false);
    readonly ticketsError = signal<string | null>(null);
    readonly ticketFilter = signal<'all' | 'open' | 'closed'>('all');
    readonly ticketSearch = signal('');
    readonly openTicketCount = signal(0);

    readonly selectedTicket = signal<SupportTicket | null>(null);
    readonly detailLoading = signal(false);
    readonly replyDraft = signal('');
    readonly replyBusy = signal(false);
    readonly replyAttachments = signal<Attachment[]>([]);
    readonly replyUploading = signal(false);
    readonly escalating = signal(false);

    // Inline Chat-First Ticket Composer (no blocking MatDialog!)
    readonly composingTicket = signal(false);
    readonly newTicketCategory = signal<SupportTicketCategory>('other');
    readonly newTicketApi = signal('');
    readonly newTicketSubject = signal('');
    readonly newTicketTitle = signal('');
    readonly newTicketMessage = signal('');
    readonly newTicketUrgent = signal(false);
    readonly newTicketAttachments = signal<Attachment[]>([]);
    readonly newTicketUploading = signal(false);
    readonly newTicketBusy = signal(false);
    readonly newTicketError = signal<string | null>(null);

    /** Assistant asked for urgent wording. Applied to the toggle only once escalation is allowed. */
    private _urgentSuggested = false;

    private readonly _applySuggestedUrgent = effect(() => {
        if (!this.canEscalate() || !this.composingTicket() || !this._urgentSuggested) return;
        this.newTicketUrgent.set(true);
    });

    readonly showNewTicketApiPicker = computed(() => ticketCategoryUsesApiPicker(this.newTicketCategory()));

    // Tab 3: Help & KB
    readonly kbCategories = signal<SupportKbCategory[]>([]);
    readonly kbArticles = signal<SupportKbArticle[]>([]);
    readonly kbSelectedCategory = signal<string>('all');
    readonly kbSearch = signal('');
    readonly kbLoading = signal(false);
    readonly expandedKbId = signal<string | null>(null);
    readonly copiedEmail = signal(false);
    readonly supportEmail = 'support@mg.verifik.co';

    readonly topicOptions = SUPPORT_TICKET_TOPIC_OPTIONS;

    readonly filteredTickets = computed(() => {
        const list = this.tickets();
        const statusFilter = this.ticketFilter();
        const q = this.ticketSearch().trim().toLowerCase();

        return list.filter((t) => {
            if (statusFilter === 'open' && !['pending', 'progress'].includes(t.status)) return false;
            if (statusFilter === 'closed' && ['pending', 'progress'].includes(t.status)) return false;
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
        this.currentRoute.set(this._router.url || '/');
        this._syncSessionCapability();

        this._router.events
            .pipe(
                filter((event): event is NavigationEnd => event instanceof NavigationEnd),
                takeUntilDestroyed(this._destroyRef)
            )
            .subscribe((event) => {
                this.currentRoute.set(event.urlAfterRedirects || event.url || '/');
                this.launcherTucked.set(false);
                if (this.hideLauncher() && this.opened()) {
                    this.closePopover();
                }
            });

        // Pages scroll inside their own containers, so listen on the way down instead of on window.
        const onScroll = (event: Event): void => this._onPageScroll(event.target);
        this._zone.runOutsideAngular(() =>
            document.addEventListener('scroll', onScroll, { capture: true, passive: true })
        );
        this._destroyRef.onDestroy(() => document.removeEventListener('scroll', onScroll, { capture: true }));

        this._quickChat.openPanel$
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe((req: QuickChatOpenRequest) => {
                this._handleExternalOpenRequest(req);
            });

        if (this.canUseApi()) {
            this._loadTicketCountsQuietly();
        }
    }

    private _onPageScroll(target: EventTarget | null): void {
        const el = target instanceof Document ? target.scrollingElement : target;
        if (!(el instanceof Element) || this.hideLauncher()) return;
        // Only page-size scrollers count, not a menu, a text box or a side-scrolling table.
        if (el.clientHeight < window.innerHeight / 2) return;

        const top = el.scrollTop;
        const last = this._lastScrollTop.get(el) ?? 0;
        if (Math.abs(top - last) < 8) return;

        this._lastScrollTop.set(el, top);
        this.launcherTucked.set(top > last && top > 24);
    }

    togglePopover(): void {
        if (this.opened()) {
            this.closePopover();
        } else {
            this.openPopover();
        }
    }

    openPopover(tab?: QuickChatTab): void {
        this._syncSessionCapability();
        if (tab) this.activeTab.set(tab);

        const dialogEl = this.supportDialogRef?.nativeElement;
        if (dialogEl) {
            this.closing.set(false);
            if (typeof dialogEl.showPopover === 'function') {
                try {
                    if (!dialogEl.matches(':popover-open')) {
                        dialogEl.showPopover();
                    }
                } catch {
                    dialogEl.setAttribute('open', '');
                }
            } else {
                dialogEl.setAttribute('open', '');
            }
        }
        this.opened.set(true);

        if (this.activeTab() === 'tickets' && this.canUseApi()) {
            this.loadTickets();
        } else if (this.activeTab() === 'help' && this.kbArticles().length === 0) {
            this.loadKnowledgeBase();
        }
    }

    closePopover(): void {
        const dialogEl = this.supportDialogRef?.nativeElement;
        if (!dialogEl) {
            this.opened.set(false);
            return;
        }

        if (typeof dialogEl.hidePopover === 'function') {
            try {
                if (dialogEl.matches(':popover-open')) {
                    dialogEl.hidePopover();
                }
            } catch {
                dialogEl.removeAttribute('open');
            }
        } else {
            this.closing.set(true);
            setTimeout(() => {
                dialogEl.removeAttribute('open');
                this.closing.set(false);
            }, 150);
        }
        this.opened.set(false);
    }

    onPopoverToggle(event: Event): void {
        const toggleEvent = event as Event & { newState?: 'open' | 'closed' };
        if (toggleEvent.newState === 'open') {
            this.opened.set(true);
        } else if (toggleEvent.newState === 'closed') {
            this.opened.set(false);
        }
    }

    selectTab(tab: QuickChatTab): void {
        this.activeTab.set(tab);
        if (tab === 'tickets' && this.canUseApi() && this.tickets().length === 0) {
            this.loadTickets();
        }
        if (tab === 'help' && this.kbArticles().length === 0) {
            this.loadKnowledgeBase();
        }
    }

    expandToFullSupportPage(): void {
        const current = this.selectedTicket();
        this.closePopover();
        if (current?._id) {
            this._router.navigate(['/support', current._id]);
        } else {
            this._router.navigate(['/support']);
        }
    }

    navigateToQuickAction(route: string): void {
        if (!route) return;
        this.closePopover();
        this._router.navigateByUrl(route);
    }

    openGuidePage(articleId: string): void {
        if (!articleId) return;
        this.closePopover();
        this._router.navigate(['/support/guides', articleId]);
    }

    // ─── Tab 1: Ask AI (Mini-RAG) ────────────────────────────────────────────────

    sendPromptChip(prompt: string): void {
        this.askInput.set(prompt);
        this.submitAsk();
    }

    submitAsk(): void {
        const query = this.askInput().trim();
        if (!query || this.askBusy()) return;

        this.askError.set(null);
        const userMsg: AskChatMessage = {
            id: `u-${Date.now()}`,
            role: 'user',
            text: query,
            html: formatSupportMarkdown(query),
            createdAt: new Date(),
        };
        this.askMessages.update((prev) => [...prev, userMsg]);
        this.askInput.set('');
        this.askBusy.set(true);
        this._scrollContainerToBottom(this.askScrollRef);

        this._ragApi
            .askAssistant({
                query,
                lang: this._transloco.getActiveLang() || 'en',
                routePath: this.currentRoute(),
            })
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe({
                next: (res) => {
                    const assistantMsg: AskChatMessage = {
                        id: `a-${Date.now()}`,
                        role: 'assistant',
                        text: res.answer,
                        html: formatSupportMarkdown(res.answer),
                        createdAt: new Date(),
                        citations: res.citations || [],
                        liveEndpoints: res.liveEndpoints || [],
                        livePlans: res.livePlans || [],
                        quickActions: res.quickActions || [],
                        suggestedCategory: res.suggestedCategory,
                        suggestTicketEscalation: res.suggestTicketEscalation,
                        suggestUrgent: res.suggestUrgent,
                        confidence: res.confidence,
                    };
                    this.askMessages.update((prev) => [...prev, assistantMsg]);
                    this.askBusy.set(false);
                    this._scrollContainerToBottom(this.askScrollRef);
                },
                error: () => {
                    this.askBusy.set(false);
                    this.askError.set(
                        this._transloco.translate('supportHub.ask.error')
                    );
                },
            });
    }

    onAskKeydown(event: KeyboardEvent): void {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            this.submitAsk();
        }
    }

    handoffChatToTicket(fromMsg?: AskChatMessage): void {
        const messages = this.askMessages();
        const lastUser = [...messages].reverse().find((m) => m.role === 'user');
        const matchedApi = resolveSupportTicketEndpointPrefill(fromMsg?.liveEndpoints);
        const suggestedCat: SupportTicketCategory = matchedApi
            ? fromMsg?.suggestedCategory === 'integration'
                ? 'integration'
                : 'smartCheck'
            : fromMsg?.suggestedCategory || this.routeContext().ticketCategory || 'other';

        this.newTicketCategory.set(suggestedCat);
        this.newTicketApi.set(ticketCategoryUsesApiPicker(suggestedCat) ? matchedApi : '');
        this.newTicketSubject.set('');
        this.newTicketTitle.set((lastUser?.text || '').slice(0, 90));
        this.newTicketMessage.set(
            lastUser
                ? `${lastUser.text}\n\n(Context: ${this.currentRoute()})`
                : ''
        );
        this._urgentSuggested = Boolean(fromMsg?.suggestUrgent);
        this.newTicketUrgent.set(this.canEscalate() && this._urgentSuggested);
        this.newTicketError.set(null);
        this.selectedTicket.set(null);
        this.composingTicket.set(true);
        this.activeTab.set('tickets');
    }

    // ─── Tab 2: Chat-First Tickets ───────────────────────────────────────────────

    loadTickets(): void {
        if (!this.canUseApi()) return;
        this.ticketsLoading.set(true);
        this.ticketsError.set(null);

        this._ticketsApi
            .getSupportTickets({ page: 1, limit: 30, sortBy: 'updatedAt', sortOrder: 'desc' })
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe({
                next: (res) => {
                    const list = Array.isArray(res?.data) ? res.data : [];
                    this.tickets.set(list);
                    const openCount =
                        typeof res?.counts?.open === 'number'
                            ? res.counts.open
                            : list.filter((t) => ['pending', 'progress'].includes(t.status)).length;
                    this.openTicketCount.set(openCount);
                    this.ticketsLoading.set(false);
                },
                error: () => {
                    this.ticketsLoading.set(false);
                    this.ticketsError.set(
                        this._transloco.translate('supportHub.tickets.loadError')
                    );
                },
            });
    }

    showUrgentHandoff(msg: { suggestUrgent?: boolean } | null | undefined): boolean {
        return this.canEscalate() && Boolean(msg?.suggestUrgent);
    }

    startInlineTicketComposer(): void {
        const defaultCategory = this.routeContext().ticketCategory || 'other';
        this._urgentSuggested = false;
        this.selectedTicket.set(null);
        this.composingTicket.set(true);
        this.newTicketCategory.set(defaultCategory);
        this.newTicketApi.set('');
        this.newTicketSubject.set('');
        this.newTicketTitle.set('');
        this.newTicketMessage.set('');
        this.newTicketUrgent.set(false);
        this.newTicketAttachments.set([]);
        this.newTicketError.set(null);
    }

    selectNewTicketCategory(cat: SupportTicketCategory): void {
        this.newTicketCategory.set(cat);
        if (!ticketCategoryUsesApiPicker(cat)) {
            this.newTicketApi.set('');
            this.newTicketSubject.set('');
        }
        this.newTicketError.set(null);
    }

    onNewTicketApiChange(api: string | null): void {
        this.newTicketApi.set((api || '').trim());
        if (this.newTicketApi()) {
            this.newTicketError.set(null);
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

    cancelInlineTicketComposer(): void {
        this.composingTicket.set(false);
        this.newTicketError.set(null);
    }

    openTicket(ticket: SupportTicket): void {
        this.composingTicket.set(false);
        this.selectedTicket.set(ticket);
        this.detailLoading.set(true);

        this._ticketsApi
            .getSupportTicket(ticket._id)
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe({
                next: (res) => {
                    const hydrated = res?.data || ticket;
                    this.selectedTicket.set(hydrated);
                    this.detailLoading.set(false);
                    this._markUnreadSupportThreadsSeen(hydrated);
                    this._scrollContainerToBottom(this.threadScrollRef);
                },
                error: () => {
                    this.detailLoading.set(false);
                },
            });
    }

    backToTicketList(): void {
        this.selectedTicket.set(null);
        this.composingTicket.set(false);
    }

    onNewTicketFileSelected(event: Event): void {
        const input = event.target as HTMLInputElement;
        const files = input?.files ? Array.from(input.files) : [];
        if (!files.length) return;
        this._uploadFiles(files, 'create');
        input.value = '';
    }

    removeNewTicketAttachment(id: string): void {
        this.newTicketAttachments.update((list) => list.filter((a) => a._id !== id));
    }

    submitNewTicket(): void {
        const rawMessage = this.newTicketMessage().trim();
        if (!rawMessage || this.newTicketBusy()) return;

        const category = this.newTicketCategory();
        const selectedApi = this.newTicketApi().trim();
        if (category === 'smartCheck' && !selectedApi) {
            this.newTicketError.set(
                this._transloco.translate('supportTickets.quickChat.newTicket.apiRequired')
            );
            return;
        }

        const derivedTitle =
            this.newTicketTitle().trim() ||
            rawMessage.split('\n')[0].trim().slice(0, 80);
        const trimmedSubject = this.newTicketSubject().trim();

        this.newTicketBusy.set(true);
        this.newTicketError.set(null);

        const safeParagraphs = rawMessage
            .split('\n')
            .filter((line) => line.trim().length > 0)
            .map(
                (line) =>
                    `<p>${line
                        .replace(/&/g, '&amp;')
                        .replace(/</g, '&lt;')
                        .replace(/>/g, '&gt;')}</p>`
            )
            .join('');

        this._ticketsApi
            .createSupportTicket({
                title: derivedTitle,
                category,
                ...clientTicketPriority(this.canEscalate(), this.newTicketUrgent()),
                originApp: 'smart_agent',
                ...(ticketCategoryUsesApiPicker(category) && selectedApi ? { api: selectedApi } : {}),
                ...(ticketCategoryUsesApiPicker(category) && trimmedSubject ? { subject: trimmedSubject } : {}),
                threads: [
                    {
                        message: safeParagraphs || `<p>${rawMessage}</p>`,
                        attachments: this.newTicketAttachments().map((a) => a._id),
                    },
                ],
            })
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe({
                next: (res) => {
                    this.newTicketBusy.set(false);
                    this.composingTicket.set(false);
                    this.newTicketApi.set('');
                    this.newTicketSubject.set('');
                    this.newTicketTitle.set('');
                    this.newTicketMessage.set('');
                    this.newTicketUrgent.set(false);
                    this.newTicketAttachments.set([]);
                    this.loadTickets();
                    if (res?.data?._id) {
                        this.openTicket(res.data);
                    }
                },
                error: () => {
                    this.newTicketBusy.set(false);
                    this.newTicketError.set(
                        this._transloco.translate('supportHub.tickets.createError')
                    );
                },
            });
    }

    onNewTicketKeydown(event: KeyboardEvent): void {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            this.submitNewTicket();
        }
    }

    onReplyFileSelected(event: Event): void {
        const input = event.target as HTMLInputElement;
        const files = input?.files ? Array.from(input.files) : [];
        if (!files.length) return;
        this._uploadFiles(files, 'reply');
        input.value = '';
    }

    removeReplyAttachment(id: string): void {
        this.replyAttachments.update((list) => list.filter((a) => a._id !== id));
    }

    sendReply(): void {
        const ticket = this.selectedTicket();
        const rawText = this.replyDraft().trim();
        if (!ticket?._id || (!rawText && this.replyAttachments().length === 0) || this.replyBusy()) {
            return;
        }

        const safeHtml = rawText
            ? rawText
                  .split('\n')
                  .map(
                      (line) =>
                          `<p>${line
                              .replace(/&/g, '&amp;')
                              .replace(/</g, '&lt;')
                              .replace(/>/g, '&gt;')}</p>`
                  )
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
                        this._scrollContainerToBottom(this.threadScrollRef);
                    }
                },
                error: () => {
                    this.replyBusy.set(false);
                },
            });
    }

    onReplyKeydown(event: KeyboardEvent): void {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            this.sendReply();
        }
    }

    escalateSelectedTicket(): void {
        const ticket = this.selectedTicket();
        if (!this.canEscalate() || !ticket?._id || this.escalating() || ticket.priority === 'critical') return;

        this.escalating.set(true);
        this._ticketsApi
            .escalateTicket(ticket._id, 'Escalated to Urgent (1h SLA) from Smart Agent Support Widget')
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe({
                next: (res) => {
                    this.escalating.set(false);
                    if (res?.data) {
                        this.selectedTicket.set(res.data);
                        this.tickets.update((list) =>
                            list.map((t) => (t._id === res.data._id ? { ...t, ...res.data } : t))
                        );
                        this._scrollContainerToBottom(this.threadScrollRef);
                    }
                },
                error: () => {
                    this.escalating.set(false);
                },
            });
    }

    async downloadAttachment(att: string | Attachment): Promise<void> {
        if (!att || typeof att === 'string') return;
        try {
            await this._attachments.downloadAttachmentFromUrl(att);
        } catch {
            // Handled gracefully
        }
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

    // ─── Tab 3: Help & Knowledge Base ────────────────────────────────────────────

    loadKnowledgeBase(): void {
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
        this.loadKnowledgeBase();
    }

    toggleKbArticle(articleId: string): void {
        this.expandedKbId.update((cur) => (cur === articleId ? null : articleId));
    }

    formatArticleBody(body: string): string {
        return formatSupportMarkdown(body);
    }

    formatUsd(amount: number | undefined): string {
        const n = Number(amount ?? 0);
        if (!Number.isFinite(n)) return '$0';
        return Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`;
    }

    async copySupportEmail(): Promise<void> {
        try {
            await navigator.clipboard.writeText(this.supportEmail);
            this.copiedEmail.set(true);
            setTimeout(() => this.copiedEmail.set(false), 2000);
        } catch {
            // Clipboard unavailable
        }
    }

    // ─── Internal Helpers ────────────────────────────────────────────────────────

    private _handleExternalOpenRequest(req: QuickChatOpenRequest): void {
        const targetTab: QuickChatTab = req?.tab || 'ask';
        this.openPopover(targetTab);

        if (req?.prefillQuery) {
            this.activeTab.set('ask');
            this.askInput.set(req.prefillQuery);
        }

        if (req?.startNewTicket) {
            this.activeTab.set('tickets');
            this.startInlineTicketComposer();
            if (req.category) this.selectNewTicketCategory(req.category);
            if (req.api) {
                this.newTicketApi.set(resolveSupportTicketEndpointPrefill(null, req.api));
            }
            if (req.subject) this.newTicketSubject.set(req.subject);
            return;
        }

        if (req?.ticketId && this.canUseApi()) {
            this.activeTab.set('tickets');
            this.composingTicket.set(false);
            this.detailLoading.set(true);
            this._ticketsApi
                .getSupportTicket(req.ticketId)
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

    private _syncSessionCapability(): void {
        const token = localStorage.getItem('accessToken');
        if (!token) {
            this.canUseApi.set(false);
            return;
        }
        try {
            const parts = token.split('.');
            if (parts.length < 2) {
                this.canUseApi.set(false);
                return;
            }
            const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
            const payload = JSON.parse(atob(base64));
            this.canUseApi.set(Boolean(payload?.clientId || payload?.superAdminId));
        } catch {
            this.canUseApi.set(false);
        }
    }

    private _loadTicketCountsQuietly(): void {
        this._ticketsApi
            .getSupportTickets({ page: 1, limit: 1 })
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe({
                next: (res) => {
                    if (typeof res?.counts?.open === 'number') {
                        this.openTicketCount.set(res.counts.open);
                    }
                },
                error: () => {
                    /* silent background count */
                },
            });
    }

    private _uploadFiles(files: File[], target: 'create' | 'reply'): void {
        const maxFiles = 5;
        const current = target === 'create' ? this.newTicketAttachments() : this.replyAttachments();
        const allowed = files.slice(0, Math.max(0, maxFiles - current.length));
        if (!allowed.length) return;

        if (target === 'create') this.newTicketUploading.set(true);
        else this.replyUploading.set(true);

        let remaining = allowed.length;
        for (const file of allowed) {
            this._attachments
                .uploadAttachment(file, { source: 'support-ticket' })
                .pipe(takeUntilDestroyed(this._destroyRef))
                .subscribe({
                    next: (res) => {
                        if (res?.data) {
                            if (target === 'create') {
                                this.newTicketAttachments.update((list) => [...list, res.data]);
                            } else {
                                this.replyAttachments.update((list) => [...list, res.data]);
                            }
                        }
                    },
                    complete: () => {
                        remaining -= 1;
                        if (remaining <= 0) {
                            if (target === 'create') this.newTicketUploading.set(false);
                            else this.replyUploading.set(false);
                        }
                    },
                    error: () => {
                        remaining -= 1;
                        if (remaining <= 0) {
                            if (target === 'create') this.newTicketUploading.set(false);
                            else this.replyUploading.set(false);
                        }
                    },
                });
        }
    }

    private _markUnreadSupportThreadsSeen(ticket: SupportTicket): void {
        const unreadIds = (ticket.threads || [])
            .filter((t) => Boolean(t.superAdmin) && !t.seenAt)
            .map((t) => t._id);
        if (!unreadIds.length) return;
        this._ticketsApi
            .markThreadsAsSeen(unreadIds)
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe({ error: () => {} });
    }

    private _scrollContainerToBottom(ref?: ElementRef<HTMLElement>): void {
        setTimeout(() => {
            const el = ref?.nativeElement;
            if (el) el.scrollTop = el.scrollHeight;
        }, 40);
    }
}
