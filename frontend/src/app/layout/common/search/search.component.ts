import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    ElementRef,
    EventEmitter,
    HostListener,
    Input,
    OnDestroy,
    OnInit,
    Output,
    ViewChild,
    ViewEncapsulation,
    inject,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';
import { FuseConfigService } from '@fuse/services/config';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { StaffPermissionService, StaffResource } from 'app/core/permissions';
import { SessionService } from 'app/core/services/session.service';
import { environment } from 'environments/environment';
import {
    Observable,
    Subject,
    catchError,
    debounceTime,
    distinctUntilChanged,
    forkJoin,
    map,
    of,
    switchMap,
    take,
    takeUntil,
    tap,
} from 'rxjs';

export interface PaletteItem {
    id: string;
    group: 'actions' | 'pages' | 'projects' | 'records' | 'templates' | 'endpoints' | 'fleet' | 'tickets';
    title: string;
    subtitle?: string;
    badge?: string;
    mono?: boolean;
    icon: string;
    link?: string;
    queryParams?: Record<string, string>;
    action?: () => void;
    keywords?: string;
    resources?: StaffResource[];
}

@Component({
    selector: 'search',
    templateUrl: './search.component.html',
    styleUrls: ['./search.component.scss'],
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush,
    exportAs: 'fuseSearch',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatIconModule,
        MatProgressSpinnerModule,
        TranslocoPipe,
    ],
})
export class SearchComponent implements OnInit, OnDestroy {
    @Input() appearance: 'basic' | 'bar' = 'bar';
    @Input() debounce = 250;
    @Input() minLength = 2;
    @Output() search = new EventEmitter<PaletteItem[]>();

    @ViewChild('paletteInput') paletteInput?: ElementRef<HTMLInputElement>;

    private readonly _router = inject(Router);
    private readonly _cdr = inject(ChangeDetectorRef);
    private readonly _transloco = inject(TranslocoService);
    private readonly _permissions = inject(StaffPermissionService);
    private readonly _session = inject(SessionService);
    private readonly _fuseConfig = inject(FuseConfigService);
    private readonly _http = inject(HttpClient);
    private readonly _destroy$ = new Subject<void>();

    opened = false;
    loading = false;
    searching = false;
    activeIndex = 0;
    searchControl = new FormControl('', { nonNullable: true });
    liveItems: PaletteItem[] = [];

    readonly shortcutHint =
        typeof navigator !== 'undefined' && /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent)
            ? '⌘K'
            : 'Ctrl+K';

    private readonly _navEntries: PaletteItem[] = [
        { id: 'nav-pricing', group: 'pages', title: 'nav.pricing', subtitle: '/pricing', icon: 'payments', link: '/pricing', keywords: 'pricing prices plans rates table compare cost public discounts' },
        { id: 'nav-review-queue', group: 'pages', title: 'nav.review_queue', subtitle: '/smart-enroll/review-queue', icon: 'inbox', link: '/smart-enroll/review-queue', resources: ['smartEnrollRecords', 'smartEnrollProjects', 'humanAuthn'], keywords: 'kyc review queue manual sla pending' },
        { id: 'nav-home', group: 'pages', title: 'nav.home', subtitle: '/home', icon: 'home', link: '/home', resources: ['home'], keywords: 'dashboard overview' },
        { id: 'nav-enroll-projects', group: 'pages', title: 'nav.smart_enroll_projects', subtitle: '/smart-enroll/projects', icon: 'badge', link: '/smart-enroll/projects', resources: ['smartEnrollProjects', 'humanAuthn'], keywords: 'kyc onboarding projects flows' },
        { id: 'nav-business-projects', group: 'pages', title: 'nav.smart_business_projects', subtitle: '/smart-business/projects', icon: 'domain_verification', link: '/smart-business/projects', resources: ['smartBusinessProjects'], keywords: 'kyb business company' },
        { id: 'nav-reports-templates', group: 'pages', title: 'nav.pdf_templates', subtitle: '/smart-reports/templates', icon: 'description', link: '/smart-reports/templates', resources: ['smartReportsTemplates'], keywords: 'reports pdf templates studio' },
        { id: 'nav-reports-batch', group: 'pages', title: 'nav.smart_batch', subtitle: '/smart-reports/batch', icon: 'queue', link: '/smart-reports/batch', resources: ['smartReportsBatch'], keywords: 'batch bulk csv' },
        { id: 'nav-postman', group: 'pages', title: 'nav.postman', subtitle: '/postman', icon: 'terminal', link: '/postman', resources: ['smartCheckPlayground'], keywords: 'api playground endpoints docs' },
        { id: 'nav-chat', group: 'pages', title: 'nav.chat', subtitle: '/chat', icon: 'chat', link: '/chat', resources: ['smartCheckPlayground'], keywords: 'ai smart check' },
        { id: 'nav-fleet', group: 'pages', title: 'smartFleet.nav.assets', subtitle: '/smart-fleet/assets', icon: 'local_shipping', link: '/smart-fleet/assets', resources: ['smartFleetAssets'], keywords: 'fleet vehicles plates alerts' },
        { id: 'nav-access', group: 'pages', title: 'nav.smart_access_projects', subtitle: '/smart-access/projects', icon: 'key', link: '/smart-access/projects', resources: ['smartAccess'], keywords: 'passwordless biometric login' },
        { id: 'nav-links', group: 'pages', title: 'nav.smart_links_projects', subtitle: '/smart-links/projects', icon: 'link', link: '/smart-links/projects', resources: ['smartLinks'], keywords: 'links payment verification' },
        { id: 'nav-webhooks', group: 'pages', title: 'nav.webhooks', subtitle: '/smart-monitor/webhooks', icon: 'webhook', link: '/smart-monitor/webhooks', resources: ['smartMonitorWebhooks'], keywords: 'webhooks events monitor' },
        { id: 'nav-credits', group: 'pages', title: 'nav.purchase_credits', subtitle: '/add-credits', icon: 'account_balance_wallet', link: '/add-credits', resources: ['billingCredits'], keywords: 'credits billing top up' },
        { id: 'nav-analytics', group: 'pages', title: 'home.stage.analytics', subtitle: '/smart-check/analytics', icon: 'insights', link: '/smart-check/analytics', resources: ['billingUsage'], keywords: 'smartcheck analytics stats usage alerts status' },
        { id: 'nav-usage', group: 'pages', title: 'settings.panels.usage', subtitle: '/settings/usage', icon: 'receipt_long', link: '/settings/usage', resources: ['billingUsage'], keywords: 'usage logs history billing' },
        { id: 'nav-api-key', group: 'pages', title: 'settings.panels.api_key', subtitle: '/settings/api_key', icon: 'vpn_key', link: '/settings/api_key', resources: ['apiKeys'], keywords: 'api key token secret' },
        { id: 'nav-team', group: 'pages', title: 'settings.panels.team', subtitle: '/settings/team', icon: 'groups', link: '/settings/team', resources: ['team'], keywords: 'team staff roles permissions' },
        { id: 'nav-support', group: 'pages', title: 'nav.support_tickets', subtitle: '/support', icon: 'support_agent', link: '/support', resources: ['supportTickets'], keywords: 'support help tickets guides' },
    ];

    ngOnInit(): void {
        this.searchControl.valueChanges
            .pipe(
                map((raw) => (raw || '').trim()),
                tap((term) => {
                    if (term.length >= this.minLength) {
                        this.searching = true;
                        this._cdr.markForCheck();
                    } else {
                        this.searching = false;
                        this.loading = false;
                        this.liveItems = [];
                        this.activeIndex = 0;
                        this._cdr.markForCheck();
                    }
                }),
                debounceTime(this.debounce),
                distinctUntilChanged(),
                switchMap((term) => {
                    if (term.length < this.minLength) {
                        return of([] as PaletteItem[]);
                    }
                    this.loading = true;
                    this._cdr.markForCheck();
                    return this._queryEntities(term);
                }),
                takeUntil(this._destroy$)
            )
            .subscribe((items) => {
                this.liveItems = items;
                this.loading = false;
                this.searching = false;
                this.activeIndex = 0;
                this.search.emit(items);
                this._cdr.markForCheck();
            });
    }

    ngOnDestroy(): void {
        this._destroy$.next();
        this._destroy$.complete();
    }

    @HostListener('document:keydown', ['$event'])
    onGlobalKeydown(event: KeyboardEvent): void {
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
            event.preventDefault();
            if (this.opened) {
                this.close();
            } else {
                this.open();
            }
            return;
        }
        if (this.opened && event.key === 'Escape') {
            event.preventDefault();
            this.close();
        }
    }

    get isQueryActive(): boolean {
        return this.searchControl.value.trim().length >= this.minLength;
    }

    get visibleSections(): Array<{ key: PaletteItem['group']; labelKey: string; items: PaletteItem[] }> {
        const term = this.searchControl.value.trim().toLowerCase();
        const sections: Array<{ key: PaletteItem['group']; labelKey: string; items: PaletteItem[] }> = [];

        const allowedPages = this._navEntries
            .filter((entry) => {
                if (!entry.resources?.length) return true;
                return this._permissions.canAny(entry.resources.map((r) => [r, 'read']));
            })
            .filter((entry) => {
                if (!term) return true;
                const label = this._transloco.translate(entry.title).toLowerCase();
                return (
                    label.includes(term) ||
                    (entry.subtitle || '').toLowerCase().includes(term) ||
                    (entry.keywords || '').toLowerCase().includes(term)
                );
            })
            .slice(0, term ? 6 : 8)
            .map((entry) => ({
                ...entry,
                title: this._transloco.translate(entry.title),
            }));

        const quickActions: PaletteItem[] = [
            ...(this._permissions.canAny([
                ['smartEnrollRecords', 'read'],
                ['smartEnrollProjects', 'read'],
            ])
                ? [
                      {
                          id: 'act-review-queue',
                          group: 'actions' as const,
                          title: this._transloco.translate('commandPalette.openReviewQueue'),
                          subtitle: '/smart-enroll/review-queue',
                          icon: 'fact_check',
                          link: '/smart-enroll/review-queue',
                      },
                  ]
                : []),
            {
                id: 'act-theme',
                group: 'actions',
                title: this._transloco.translate('commandPalette.toggleTheme'),
                subtitle: this._transloco.translate('commandPalette.toggleThemeHint'),
                icon: 'contrast',
                action: () => this._toggleTheme(),
            },
        ];

        const groupOrder: Array<{ key: PaletteItem['group']; labelKey: string }> = [
            { key: 'projects', labelKey: 'commandPalette.groups.projects' },
            { key: 'records', labelKey: 'commandPalette.groups.records' },
            { key: 'templates', labelKey: 'commandPalette.groups.templates' },
            { key: 'endpoints', labelKey: 'commandPalette.groups.endpoints' },
            { key: 'fleet', labelKey: 'commandPalette.groups.fleet' },
            { key: 'tickets', labelKey: 'commandPalette.groups.tickets' },
            { key: 'pages', labelKey: 'commandPalette.groups.pages' },
            { key: 'actions', labelKey: 'commandPalette.groups.actions' },
        ];

        for (const group of groupOrder) {
            let items: PaletteItem[] = [];
            if (group.key === 'pages') {
                items = allowedPages;
            } else if (group.key === 'actions') {
                items = !term ? quickActions : quickActions.filter((a) => a.title.toLowerCase().includes(term));
            } else {
                items = this.liveItems.filter((item) => item.group === group.key);
            }
            if (items.length) {
                sections.push({ key: group.key, labelKey: group.labelKey, items });
            }
        }

        return sections;
    }

    get flatItems(): PaletteItem[] {
        return this.visibleSections.flatMap((section) => section.items);
    }

    indexOfItem(item: PaletteItem): number {
        return this.flatItems.findIndex((candidate) => candidate.id === item.id);
    }

    onInputKeydown(event: KeyboardEvent): void {
        const items = this.flatItems;
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            if (items.length) {
                this.activeIndex = (this.activeIndex + 1) % items.length;
                this._cdr.markForCheck();
            }
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            if (items.length) {
                this.activeIndex = (this.activeIndex - 1 + items.length) % items.length;
                this._cdr.markForCheck();
            }
        } else if (event.key === 'Enter') {
            event.preventDefault();
            const target = items[this.activeIndex];
            if (target) {
                this.selectItem(target);
            }
        }
    }

    selectItem(item: PaletteItem): void {
        this.close();
        if (item.action) {
            item.action();
            return;
        }
        if (item.link) {
            void this._router.navigate([item.link], {
                queryParams: item.queryParams,
            });
        }
    }

    open(): void {
        if (this.opened) return;
        this.opened = true;
        this.activeIndex = 0;
        this._cdr.markForCheck();
        setTimeout(() => this.paletteInput?.nativeElement?.focus(), 0);
    }

    close(): void {
        if (!this.opened) return;
        this.opened = false;
        this.loading = false;
        this.searching = false;
        this.liveItems = [];
        this.activeIndex = 0;
        this.searchControl.setValue('', { emitEvent: false });
        this._cdr.markForCheck();
    }

    trackById(_index: number, item: PaletteItem): string {
        return item.id;
    }

    private _toggleTheme(): void {
        this._fuseConfig.config$.pipe(take(1)).subscribe((cfg) => {
            const next = cfg?.scheme === 'dark' ? 'light' : 'dark';
            this._fuseConfig.config = { scheme: next };
        });
    }

    private _queryEntities(term: string): Observable<PaletteItem[]> {
        if (!this._session.hasValidAuthentication()) {
            return of([] as PaletteItem[]);
        }

        const token = typeof localStorage !== 'undefined' ? localStorage.getItem('accessToken') : null;
        const headers: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};
        const apiUrl = environment.apiUrl;
        const requests: Array<Observable<PaletteItem[]>> = [];

        if (this._permissions.canAny([['smartEnrollProjects', 'read'], ['smartBusinessProjects', 'read'], ['smartAccess', 'read']])) {
            requests.push(
                this._http
                    .get<{ data?: any[] }>(`${apiUrl}/v2/projects`, {
                        headers,
                        params: { like_name: term, perPage: '5', page: '1', sort: '-updatedAt' },
                    })
                    .pipe(
                        map((res) =>
                            (res?.data || []).slice(0, 5).map((p) => ({
                                id: `proj-${p._id}`,
                                group: 'projects' as const,
                                title: p.name || p._id,
                                subtitle: p.target === 'business' ? 'SmartBusiness' : 'SmartEnroll',
                                badge: p.demoMode ? 'SANDBOX' : p.status,
                                icon: p.target === 'business' ? 'domain_verification' : 'badge',
                                link:
                                    p.target === 'business'
                                        ? `/smart-business/projects/${p._id}`
                                        : `/smart-enroll/projects/${p._id}`,
                            }))
                        ),
                        catchError(() => of([] as PaletteItem[]))
                    )
            );
        }

        if (this._permissions.canAny([['smartEnrollRecords', 'read'], ['humanAuthn', 'read']])) {
            const params: Record<string, string> = {
                perPage: '5',
                page: '1',
                sort: '-createdAt',
            };
            if (term.includes('@')) {
                params['like_email'] = term;
            } else if (/^\+?\d+$/.test(term)) {
                params['like_phone'] = term;
            } else {
                params['like_name'] = term;
            }
            requests.push(
                this._http
                    .get<{ data?: any[] }>(`${apiUrl}/v2/app-registrations`, { headers, params })
                    .pipe(
                        map((res) =>
                            (res?.data || []).slice(0, 5).map((r) => {
                                const projId = typeof r.project === 'object' ? r.project?._id : r.project;
                                return {
                                    id: `rec-${r._id}`,
                                    group: 'records' as const,
                                    title: r.name || r.email || r._id,
                                    subtitle: [r.email, r.phone].filter(Boolean).join(' · '),
                                    badge: r.status,
                                    icon: 'person_search',
                                    link: projId
                                        ? `/smart-enroll/projects/${projId}/records/${r._id}`
                                        : '/smart-enroll/review-queue',
                                };
                            })
                        ),
                        catchError(() => of([] as PaletteItem[]))
                    )
            );
        }

        if (this._permissions.can('smartReportsTemplates', 'read')) {
            requests.push(
                this._http
                    .get<{ data?: any[] }>(`${apiUrl}/v2/smart-report-templates`, {
                        headers,
                        params: { like_name: term, perPage: '4', page: '1' },
                    })
                    .pipe(
                        map((res) =>
                            (res?.data || []).slice(0, 4).map((t) => ({
                                id: `tpl-${t._id}`,
                                group: 'templates' as const,
                                title: t.name || t._id,
                                subtitle: [t.country, t.category].filter(Boolean).join(' · '),
                                badge: t.tier || undefined,
                                icon: 'description',
                                link: '/smart-reports/templates',
                                queryParams: { search: t.name || term },
                            }))
                        ),
                        catchError(() => of([] as PaletteItem[]))
                    )
            );
        }

        if (this._permissions.can('smartCheckPlayground', 'read')) {
            requests.push(
                this._http
                    .get<{ data?: any[] }>(`${apiUrl}/v2/app-features/my-list`, {
                        headers,
                        params: { search: term, perPage: '4', page: '1' },
                    })
                    .pipe(
                        map((res) =>
                            (res?.data || []).slice(0, 4).map((f) => ({
                                id: `ep-${f._id || f.code}`,
                                group: 'endpoints' as const,
                                title: f.name || f.code,
                                subtitle: f.url || f.code,
                                mono: Boolean(f.url),
                                badge: f.country || undefined,
                                icon: 'terminal',
                                link: '/postman',
                                queryParams: f.code ? { endpoint: f.code } : undefined,
                            }))
                        ),
                        catchError(() => of([] as PaletteItem[]))
                    )
            );
        }

        if (this._permissions.can('smartFleetAssets', 'read')) {
            requests.push(
                this._http
                    .get<{ data?: any[] }>(`${apiUrl}/v2/fleet-assets`, {
                        headers,
                        params: { search: term, perPage: '4', page: '1' },
                    })
                    .pipe(
                        map((res) =>
                            (res?.data || []).slice(0, 4).map((a) => ({
                                id: `fleet-${a._id}`,
                                group: 'fleet' as const,
                                title: a.plate || a.label || a.identifier || a._id,
                                subtitle: [a.country, a.group?.name].filter(Boolean).join(' · '),
                                badge: a.status || undefined,
                                mono: true,
                                icon: 'local_shipping',
                                link: `/smart-fleet/assets/${a._id}`,
                            }))
                        ),
                        catchError(() => of([] as PaletteItem[]))
                    )
            );
        }

        if (this._permissions.can('supportTickets', 'read')) {
            const params: Record<string, string> = { limit: '4', page: '1' };
            if (/^\d+$/.test(term)) {
                params['like_number'] = term;
            } else {
                params['like_title'] = term;
            }
            requests.push(
                this._http
                    .get<{ data?: any[] }>(`${apiUrl}/v2/support-tickets`, { headers, params })
                    .pipe(
                        map((res) =>
                            (res?.data || []).slice(0, 4).map((t) => ({
                                id: `tkt-${t._id}`,
                                group: 'tickets' as const,
                                title: `#${t.number} ${t.title}`,
                                subtitle: t.category || '',
                                badge: t.status,
                                icon: 'support_agent',
                                link: `/support/${t._id}`,
                            }))
                        ),
                        catchError(() => of([] as PaletteItem[]))
                    )
            );
        }

        if (!requests.length) {
            return of([] as PaletteItem[]);
        }

        return forkJoin(requests).pipe(map((groups) => groups.flat()));
    }
}
