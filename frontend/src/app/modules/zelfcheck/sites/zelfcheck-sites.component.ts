import { Clipboard, ClipboardModule } from '@angular/cdk/clipboard';
import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { RouterLink } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';
import type { ZelfCheckPlan, ZelfCheckSite } from '../zelfcheck.models';
import { ZelfCheckService } from '../zelfcheck.service';
import { ZELFCHECK_PLANS, normalizeDomainInput } from '../zelfcheck.util';

@Component({
    selector: 'app-zelfcheck-sites',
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
        MatSelectModule,
    ],
    templateUrl: './zelfcheck-sites.component.html',
})
export class ZelfCheckSitesComponent implements OnInit {
    private _clipboard = inject(Clipboard);
    private _formBuilder = inject(FormBuilder);
    private _service = inject(ZelfCheckService);

    sites = signal<ZelfCheckSite[]>([]);
    loading = signal(true);
    error = signal<string | null>(null);
    showCreateForm = signal(false);
    creating = signal(false);
    createError = signal<string | null>(null);
    /** Raw secret from creation — shown once, never stored or re-fetched. */
    createdSecret = signal<string | null>(null);
    createdSiteName = signal<string | null>(null);
    secretCopied = signal(false);

    plans: { value: ZelfCheckPlan; included: number; priceUsd: number }[] = (
        Object.keys(ZELFCHECK_PLANS) as ZelfCheckPlan[]
    ).map((value) => ({ value, included: ZELFCHECK_PLANS[value].included, priceUsd: ZELFCHECK_PLANS[value].priceUsd }));

    createForm = this._formBuilder.group({
        name: ['', [Validators.required, Validators.maxLength(120)]],
        domains: [''],
        plan: ['free' as ZelfCheckPlan, [Validators.required]],
    });

    ngOnInit(): void {
        this._loadSites();
    }

    private _loadSites(): void {
        this.loading.set(true);
        this.error.set(null);
        this._service.listSites().subscribe({
            next: (rows) => {
                this.sites.set(rows);
                this.loading.set(false);
            },
            error: () => {
                this.error.set('zelfCheck.loadError');
                this.loading.set(false);
            },
        });
    }

    toggleCreateForm(): void {
        this.showCreateForm.update((value) => !value);
        this.createError.set(null);
    }

    createSite(): void {
        if (this.createForm.invalid) {
            this.createForm.markAllAsTouched();
            return;
        }
        this.creating.set(true);
        this.createError.set(null);
        const { name, domains, plan } = this.createForm.value;
        this._service
            .createSite({
                name: (name ?? '').trim(),
                domains: normalizeDomainInput(domains ?? ''),
                plan: plan ?? 'free',
            })
            .subscribe({
                next: ({ site, secret }) => {
                    this.creating.set(false);
                    this.sites.update((rows) => [site, ...rows]);
                    this.createdSecret.set(secret);
                    this.createdSiteName.set(site.name);
                    this.secretCopied.set(false);
                    this.showCreateForm.set(false);
                    this.createForm.reset({ name: '', domains: '', plan: 'free' });
                },
                error: (err) => {
                    this.creating.set(false);
                    this.createError.set(err?.error?.validationError ? 'zelfCheck.createValidationError' : 'zelfCheck.createError');
                },
            });
    }

    copySecret(): void {
        const secret = this.createdSecret();
        if (!secret) return;
        this._clipboard.copy(secret);
        this.secretCopied.set(true);
    }

    dismissSecret(): void {
        this.createdSecret.set(null);
        this.createdSiteName.set(null);
    }
}
