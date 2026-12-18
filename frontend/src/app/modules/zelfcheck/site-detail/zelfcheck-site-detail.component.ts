import { Clipboard, ClipboardModule } from '@angular/cdk/clipboard';
import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';
import { environment } from 'environments/environment';
import type { ZelfCheckDashboard } from '../zelfcheck.models';
import { ZelfCheckService } from '../zelfcheck.service';
import { buildWidgetSnippet, formatNullifier, normalizeDomainInput, usagePercent } from '../zelfcheck.util';

@Component({
    selector: 'app-zelfcheck-site-detail',
    standalone: true,
    imports: [
        ClipboardModule,
        CommonModule,
        ReactiveFormsModule,
        RouterLink,
        TranslocoModule,
        MatButtonModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatProgressSpinnerModule,
    ],
    templateUrl: './zelfcheck-site-detail.component.html',
})
export class ZelfCheckSiteDetailComponent implements OnInit {
    private _clipboard = inject(Clipboard);
    private _formBuilder = inject(FormBuilder);
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _service = inject(ZelfCheckService);

    dashboard = signal<ZelfCheckDashboard | null>(null);
    loading = signal(true);
    error = signal<string | null>(null);

    domainsForm = this._formBuilder.group({ domains: [''] });
    savingDomains = signal(false);
    domainsSaved = signal(false);
    domainsError = signal<string | null>(null);

    confirmRotate = signal(false);
    rotating = signal(false);
    /** Raw secret from rotation — shown once, never stored or re-fetched. */
    rotatedSecret = signal<string | null>(null);
    secretCopied = signal(false);

    snippetCopied = signal(false);
    siteKeyCopied = signal(false);

    ngOnInit(): void {
        const siteId = this._route.snapshot.paramMap.get('id');
        if (!siteId) {
            this._router.navigate(['/zelfcheck']);
            return;
        }
        this._loadDashboard(siteId);
    }

    private _loadDashboard(siteId: string): void {
        this.loading.set(true);
        this.error.set(null);
        this._service.getDashboard(siteId).subscribe({
            next: (data) => {
                if (!data) {
                    this._router.navigate(['/zelfcheck']);
                    return;
                }
                this.dashboard.set(data);
                this.domainsForm.setValue({ domains: data.site.domains.join('\n') });
                this.loading.set(false);
            },
            error: () => {
                this.error.set('zelfCheck.loadError');
                this.loading.set(false);
            },
        });
    }

    usagePercent(): number {
        const usage = this.dashboard()?.usage;
        if (!usage) return 0;
        return usagePercent(usage.verificationsThisPeriod, usage.included);
    }

    formatNullifier(nullifier: string): string {
        return formatNullifier(nullifier);
    }

    widgetSnippet(): string {
        const site = this.dashboard()?.site;
        if (!site) return '';
        return buildWidgetSnippet(site.siteKey, environment.apiUrl);
    }

    copyText(value: string, which: 'snippet' | 'siteKey' | 'secret'): void {
        this._clipboard.copy(value);
        if (which === 'snippet') this.snippetCopied.set(true);
        if (which === 'siteKey') this.siteKeyCopied.set(true);
        if (which === 'secret') this.secretCopied.set(true);
    }

    saveDomains(): void {
        const site = this.dashboard()?.site;
        if (!site) return;
        this.savingDomains.set(true);
        this.domainsSaved.set(false);
        this.domainsError.set(null);
        const domains = normalizeDomainInput(this.domainsForm.value.domains ?? '');
        this._service.updateDomains(site.siteId, domains).subscribe({
            next: (saved) => {
                this.savingDomains.set(false);
                this.domainsSaved.set(true);
                this.dashboard.update((data) =>
                    data ? { ...data, site: { ...data.site, domains: saved } } : data,
                );
            },
            error: () => {
                this.savingDomains.set(false);
                this.domainsError.set('zelfCheck.domainsSaveError');
            },
        });
    }

    rotateSecret(): void {
        const site = this.dashboard()?.site;
        if (!site) return;
        if (!this.confirmRotate()) {
            this.confirmRotate.set(true);
            return;
        }
        this.rotating.set(true);
        this._service.rotateSecret(site.siteId).subscribe({
            next: (secret) => {
                this.rotating.set(false);
                this.confirmRotate.set(false);
                this.rotatedSecret.set(secret);
                this.secretCopied.set(false);
            },
            error: () => {
                this.rotating.set(false);
                this.confirmRotate.set(false);
                this.error.set('zelfCheck.rotateError');
            },
        });
    }

    dismissRotatedSecret(): void {
        this.rotatedSecret.set(null);
    }
}
