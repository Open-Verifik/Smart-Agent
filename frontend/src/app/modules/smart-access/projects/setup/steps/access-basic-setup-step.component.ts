import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    DestroyRef,
    EventEmitter,
    Input,
    OnChanges,
    OnInit,
    Output,
    SimpleChanges,
    inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';

import { CountryOption, CountryService } from 'app/core/services/country.service';
import { PROJECT_DEFAULT_LANGUAGES } from 'app/modules/smart-enroll/projects/setup/steps/basic-setup/basic-setup.component';

import { AccessPeopleChoiceComponent } from '../access-people-choice.component';

/**
 * Step 0 — Smart Access Basic project setup.
 * Keeps Project Identity, Allowed Countries, and Compliance URLs fast to complete (<30s),
 * while placing optional Data Protection Officer (DPO) fields inside a collapsible `<details>` section.
 */
@Component({
    selector: 'access-basic-setup-step',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatButtonModule,
        MatAutocompleteModule,
        MatChipsModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatSelectModule,
        TranslocoModule,
        AccessPeopleChoiceComponent,
    ],
    templateUrl: './access-basic-setup-step.component.html',
    styleUrls: ['./access-basic-setup-step.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccessBasicSetupStepComponent implements OnInit, OnChanges {
    @Input() form!: FormGroup;
    @Input() loading = false;
    @Input() saving = false;
    /** A project that does not exist yet can start with a shared list of people. */
    @Input() isNew = false;
    @Output() readonly peopleChoice = new EventEmitter<string>();

    private _countryService = inject(CountryService);
    private _transloco = inject(TranslocoService);
    private _cdr = inject(ChangeDetectorRef);
    private _destroyRef = inject(DestroyRef);
    private _formSubBound = false;
    private _dpoInitForForm: FormGroup | null = null;

    countries: CountryOption[] = this._countryService.countries;
    ipCountries: CountryOption[] = this._countryService.ipCountries;

    readonly defaultLanguages = PROJECT_DEFAULT_LANGUAGES;
    readonly allowedCountryFilterCtrl = new FormControl('', { nonNullable: true });
    readonly MAX_NAME_LENGTH = 60;

    dataProtectionCountrySearch = '';
    dpoExpanded = false;

    constructor() {
        this.allowedCountryFilterCtrl.valueChanges
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe(() => this._cdr.markForCheck());
    }

    ngOnInit(): void {
        this._bindFormChanges();
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['form']) {
            this._formSubBound = false;
            this._bindFormChanges();
        }
    }

    private _bindFormChanges(): void {
        if (!this.form) return;
        if (this._dpoInitForForm !== this.form) {
            this._dpoInitForForm = this.form;
            this.dpoExpanded = this.isDpoConfigured;
        }
        if (this._formSubBound) return;
        this._formSubBound = true;
        this.form.valueChanges
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe(() => this._cdr.markForCheck());
    }

    get nameLength(): number {
        return this.form?.get('name')?.value?.length || 0;
    }

    get nameLengthStatus(): 'safe' | 'warning' | 'danger' {
        const length = this.nameLength;
        if (length > this.MAX_NAME_LENGTH) return 'danger';
        if (length > this.MAX_NAME_LENGTH * 0.8) return 'warning';
        return 'safe';
    }

    get defaultLanguageLabel(): string {
        const code = this.form?.get('defaultLanguage')?.value || 'en';
        return this.defaultLanguages.find((l) => l.code === code)?.label || 'English';
    }

    get hasWorldAllowed(): boolean {
        return this.allowedCountries.includes('All');
    }

    get complianceUrlsCount(): number {
        const privacy = String(this.form?.get('privacyUrl')?.value || '').trim();
        const terms = String(this.form?.get('termsAndConditionsUrl')?.value || '').trim();
        return (privacy ? 1 : 0) + (terms ? 1 : 0);
    }

    get isDpoConfigured(): boolean {
        const dpo = (this.form?.get('dataProtection')?.value || {}) as Record<string, unknown>;
        return ['name', 'email', 'address', 'address2', 'city', 'postalCode', 'country'].some(
            (key) => String(dpo[key] ?? '').trim().length > 0
        );
    }

    onDpoToggle(event: Event): void {
        this.dpoExpanded = (event.target as HTMLDetailsElement).open;
        this._cdr.markForCheck();
    }

    allowWorld(): void {
        this._setAllowedCountries(['All']);
        this._cdr.markForCheck();
    }

    get filteredAllowedCountries(): CountryOption[] {
        const term = this.allowedCountryFilterCtrl.value.trim().toLowerCase();
        const selected = new Set(this.allowedCountries);
        return this.ipCountries.filter((c) => {
            if (selected.has(c.country)) return false;
            const label = this._transloco.translate(c.name).toLowerCase();
            const code = (c.code || '').toLowerCase();
            const countryKey = (c.country || '').toLowerCase();
            if (!term) return true;
            return label.includes(term) || code.includes(term) || countryKey.includes(term);
        });
    }

    get filteredDataProtectionCountries(): CountryOption[] {
        const term = this.dataProtectionCountrySearch.toLowerCase();
        return this.countries.filter(
            (c) =>
                c.country.toLowerCase() !== 'all' &&
                this._transloco.translate(c.name).toLowerCase().includes(term)
        );
    }

    get allowedCountries(): string[] {
        return (this.form?.get('allowedCountries')?.value as string[]) || [];
    }

    addCountry(country: CountryOption): void {
        const values = new Set(this.allowedCountries);
        if (country.country === 'All') {
            this._setAllowedCountries(['All']);
            return;
        }
        if (values.has('All')) values.delete('All');
        values.add(country.country);
        this._setAllowedCountries(Array.from(values));
    }

    onAllowedCountryPicked(event: MatAutocompleteSelectedEvent): void {
        const code = event.option.value as string;
        const option = this.ipCountries.find((c) => c.country === code);
        this.allowedCountryFilterCtrl.setValue('', { emitEvent: false });
        this._cdr.markForCheck();
        if (option) this.addCountry(option);
    }

    removeCountry(country: string): void {
        const values = new Set(this.allowedCountries);
        values.delete(country);
        this._setAllowedCountries(Array.from(values));
    }

    private _setAllowedCountries(countries: string[]): void {
        const control = this.form?.get('allowedCountries');
        control?.setValue(countries);
        control?.markAsDirty();
    }

    countryLabel(country: string): string {
        if (country === 'All') {
            return this._transloco.translate('country_name.world');
        }
        const found = this.countries.find((c) => c.country === country);
        return found ? this._transloco.translate(found.name) : country;
    }
}
