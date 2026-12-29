import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    DestroyRef,
    Input,
    OnChanges,
    OnInit,
    SimpleChanges,
    inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormArray, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { RouterModule } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';
import { DocumentVerificationTypeListComponent } from 'app/modules/smart-enroll/projects/setup/steps/documents/document-verification-type/document-verification-type-list.component';
import { CompanyChecksComponent } from './company-checks/company-checks.component';

/**
 * Step 2 — Corporate documents & verification checks.
 *
 * Mirrors SmartEnroll's Documents step: accepted documents by country, collection
 * policy, then database screening with a country-driven SmartCheck catalog.
 * State lives in `projectFlow.business`; the host keeps the legacy
 * `corporateDocs.officialRegistryChecks` toggles in sync on save.
 */
@Component({
    selector: 'corporate-docs',
    standalone: true,
    imports: [
        CommonModule,
        CompanyChecksComponent,
        ReactiveFormsModule,
        RouterModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatSelectModule,
        TranslocoModule,
        DocumentVerificationTypeListComponent,
    ],
    templateUrl: './corporate-docs.component.html',
    styleUrl: '../_kyb-journey.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CorporateDocsComponent implements OnInit, OnChanges {
    @Input() form!: FormGroup;
    @Input() loading = false;
    @Input() saving = false;

    private _cdr = inject(ChangeDetectorRef);
    private _destroyRef = inject(DestroyRef);
    private _subBound = false;

    ngOnInit(): void {
        this._bindChanges();
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['form']) {
            this._subBound = false;
            this._bindChanges();
        }
    }

    private _bindChanges(): void {
        if (this._subBound || !this.form) return;
        this._subBound = true;
        this.form.valueChanges
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe(() => this._cdr.markForCheck());
    }

    get businessGroup(): FormGroup {
        return this.form.get('projectFlow.business') as FormGroup;
    }

    get businessDocumentTypes(): FormArray {
        return this.form.get('projectFlow.business.documentTypes') as FormArray;
    }

    get configuredCountriesCount(): number {
        return this.businessDocumentTypes?.controls.filter((c) => !!c.get('country')?.value).length || 0;
    }

    get selectedDocumentsCount(): number {
        return (
            this.businessDocumentTypes?.controls.reduce((total, doc) => {
                const configs = doc.get('configurations') as FormArray | null;
                if (!configs) return total;
                return (
                    total +
                    configs.controls.reduce((sum, cfg) => {
                        const tpls = cfg.get('documentTemplates') as FormArray | null;
                        return sum + (tpls?.controls.filter((t) => !!t.get('promptTemplate')?.value).length || 0);
                    }, 0)
                );
            }, 0) || 0
        );
    }

    get attemptLimit(): number {
        return Number(this.businessGroup?.get('attemptLimit')?.value || 3);
    }

    get screeningEnabled(): boolean {
        return !!this.businessGroup?.get('screening')?.value;
    }

    get screeningChecksCount(): number {
        return ['informationVerification', 'criminalHistoryVerification'].filter(
            (key) => !!this.businessGroup?.get(key)?.value
        ).length;
    }
}
