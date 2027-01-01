import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, DestroyRef, Input, OnChanges, inject } from '@angular/core';
import { FormArray, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { TranslocoModule } from '@jsverse/transloco';
import { loadPostmanEndpointsIo } from 'app/modules/postman/postman-endpoints-io.store';
import {
    buildCountryCheckSections,
    CountryCheckSection,
    CriminalCheckOption,
} from 'app/modules/smart-enroll/projects/setup/steps/documents/criminal-check-catalog.util';
import { CriminalCheckDetailDialogComponent } from 'app/modules/smart-enroll/projects/setup/steps/documents/criminal-check-detail-dialog/criminal-check-detail-dialog.component';
import { Subscription } from 'rxjs';
import { KYB_COUNTRY_CHECKS, KYB_INTERNATIONAL_CHECKS } from '../kyb-check-catalog.util';
import { KYB_COST_PEOPLE, KybLiveCost, KybLivePrice, kybLiveCost, kybLivePrice, runsLive } from '../kyb-cost.util';

const MOST_PEOPLE = 20;

const SEAL_SHAPE =
    'M43.8 24Q45.6 28.3 42.3 31.6Q42.3 36.2 38 38Q36.2 42.3 31.6 42.3Q28.3 45.6 24 43.8Q19.7 45.6 16.4 42.3Q11.8 42.3 10 38Q5.7 36.2 5.7 31.6Q2.4 28.3 4.2 24Q2.4 19.7 5.7 16.4Q5.7 11.8 10 10Q11.8 5.7 16.4 5.7Q19.7 2.4 24 4.2Q28.3 2.4 31.6 5.7Q36.2 5.7 38 10Q42.3 11.8 42.3 16.4Q45.6 19.7 43.8 24Z';

const SEAL_ICONS = {
    company: 'M5 21V5.5A1.5 1.5 0 0 1 6.5 4h7A1.5 1.5 0 0 1 15 5.5V21M15 10h3.5A1.5 1.5 0 0 1 20 11.5V21M3 21h18M8.5 8h3M8.5 12h3M8.5 16h3',
    lists: 'M6 3.5h8l4.5 4.5v12.5H6ZM14 3.5V8h4.5M9 12.5h6M9 16h6',
    people: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4.5 20.5c.6-4 3.4-6 7.5-6s6.9 2 7.5 6',
};

interface CostLine {
    /** null: a reviewer does it, so there is no price. */
    amount: number | null;
    detail: string;
    icon: string;
    label: string;
}

/** Which records each company is checked against, whether that happens on its own, and what it costs. */
@Component({
    selector: 'company-checks',
    standalone: true,
    imports: [MatDialogModule, NgTemplateOutlet, ReactiveFormsModule, TranslocoModule],
    templateUrl: './company-checks.component.html',
    styleUrl: './company-checks.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompanyChecksComponent implements OnChanges {
    @Input({ required: true }) form!: FormGroup;

    private _cdr = inject(ChangeDetectorRef);
    private _changes?: Subscription;
    private _chosenCountry = '';
    private _dialog = inject(MatDialog, { optional: true });
    /** The lists that stay in view while the rest are folded, so unticking one doesn't make it vanish. */
    private _unfolded: string[] = [];

    readonly mostPeople = MOST_PEOPLE;
    readonly sealShape = SEAL_SHAPE;
    people = KYB_COST_PEOPLE;
    showsAllLists = false;

    constructor() {
        // Warm the endpoint catalog in the background so the check details dialog opens filled in.
        void loadPostmanEndpointsIo();
        inject(DestroyRef).onDestroy(() => this._changes?.unsubscribe());
    }

    ngOnChanges(): void {
        this._unfolded = this.selectedEndpoints;
        this._changes?.unsubscribe();
        this._changes = this.form.valueChanges.subscribe(() => this._cdr.markForCheck());
    }

    get business(): FormGroup {
        return this.form.get('projectFlow.business') as FormGroup;
    }

    get corporateDocs(): FormGroup {
        return this.form.get('projectFlow.corporateDocs') as FormGroup;
    }

    get liveChecksOn(): boolean {
        return !!this.corporateDocs?.get('liveChecks')?.value;
    }

    get selectedEndpoints(): string[] {
        return (this.business.get('criminalHistoryVerificationEndpoints')?.value as string[]) || [];
    }

    get sections(): CountryCheckSection[] {
        const documentTypes = this.business.get('documentTypes') as FormArray | null;

        return buildCountryCheckSections(
            documentTypes?.controls.map((control) => String(control.get('country')?.value || '')) || [],
            KYB_COUNTRY_CHECKS
        );
    }

    /** The country on the file: the chosen one, or the first while the chosen one isn't accepted. */
    get section(): CountryCheckSection | undefined {
        const sections = this.sections;

        return sections.find(({ country }) => country === this._chosenCountry) || sections[0];
    }

    get cost(): KybLiveCost | null {
        return this.section ? kybLiveCost(this.selectedEndpoints, this.section.country, this.people) : null;
    }

    get lists(): CriminalCheckOption[] {
        return this.showsAllLists
            ? KYB_INTERNATIONAL_CHECKS
            : KYB_INTERNATIONAL_CHECKS.filter(({ value }) => this._unfolded.includes(value) || this.isSelected(value));
    }

    get listsCount(): number {
        return KYB_INTERNATIONAL_CHECKS.length;
    }

    /** Several registries are chosen, but only the first one that answers is charged. */
    get hasSpareRegistry(): boolean {
        const registries = (this.section?.checks || []).filter(
            ({ value }) => this.isSelected(value) && kybLivePrice(value)?.runsOn === 'registry'
        );

        return registries.length > 1;
    }

    linesOf(cost: KybLiveCost): CostLine[] {
        const { companyLists, personLists, registry } = cost;

        return [
            { amount: registry, detail: '', icon: SEAL_ICONS.company, label: registry === null ? 'noRegistry' : 'registryLine' },
            { amount: companyLists.amount, detail: `${companyLists.count}`, icon: SEAL_ICONS.lists, label: 'companyLine' },
            {
                amount: Math.round(personLists.amount * this.people * 100) / 100,
                detail: `${personLists.count} · ${personLists.amount} × ${this.people}`,
                icon: SEAL_ICONS.people,
                label: 'peopleLine',
            },
        ];
    }

    chooseCountry(country: string): void {
        this._chosenCountry = country;
    }

    changePeople(by: number): void {
        this.people = Math.min(MOST_PEOPLE, Math.max(1, this.people + by));
    }

    toggleAllLists(): void {
        this.showsAllLists = !this.showsAllLists;
        this._unfolded = this.selectedEndpoints;
    }

    isForReviewer(endpoint: string): boolean {
        return this.liveChecksOn && !runsLive(endpoint);
    }

    isSelected(endpoint: string): boolean {
        return this.selectedEndpoints.includes(endpoint);
    }

    priceOf(endpoint: string): KybLivePrice | null {
        return kybLivePrice(endpoint);
    }

    toggle(endpoint: string): void {
        const control = this.business.get('criminalHistoryVerificationEndpoints');
        const current = this.selectedEndpoints;

        control?.setValue(current.includes(endpoint) ? current.filter((code) => code !== endpoint) : [...current, endpoint]);
        control?.markAsDirty();
        this._cdr.markForCheck();
    }

    openDetails(check: CriminalCheckOption): void {
        this._dialog?.open(CriminalCheckDetailDialogComponent, {
            data: { check, isSelected: this.isSelected(check.value), onToggle: () => this.toggle(check.value) },
            width: '840px',
            maxWidth: '95vw',
            maxHeight: '92vh',
            panelClass: 'criminal-check-dialog-panel',
            autoFocus: false,
        });
    }
}
