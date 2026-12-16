import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    DestroyRef,
    ElementRef,
    Input,
    OnInit,
    ViewChild,
    inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { TranslocoModule } from '@jsverse/transloco';

import {
    DEFAULT_PHONE_COUNTRY_CODE,
    PHONE_COUNTRY_CODES,
    PhoneCountryCodeOption,
} from 'app/core/constants/phone-country-codes.constant';

type PhoneGateway = 'whatsapp' | 'sms' | 'both' | 'none';

/** Map checkbox channels to the `phoneGateway` enum the API accepts. */
const phoneGatewayFromChannels = (whatsapp: boolean, sms: boolean): PhoneGateway => {
    if (whatsapp && sms) return 'both';
    if (whatsapp) return 'whatsapp';
    if (sms) return 'sms';
    return 'none';
};

/** Optional personal sign-up fields (v3 `signUpForm.additionalFields`). */
const ADDITIONAL_FIELD_OPTIONS = [
    { value: 'gender', icon: 'wc', labelKey: 'smartEnrollProjects.setup.signupForm.additionalFields.gender' },
    { value: 'country', icon: 'public', labelKey: 'smartEnrollProjects.setup.signupForm.additionalFields.country' },
    { value: 'dateOfBirth', icon: 'cake', labelKey: 'smartEnrollProjects.setup.signupForm.additionalFields.dateOfBirth' },
    { value: 'address', icon: 'home', labelKey: 'smartEnrollProjects.setup.signupForm.additionalFields.address' },
    { value: 'age', icon: 'badge', labelKey: 'smartEnrollProjects.setup.signupForm.additionalFields.age' },
    {
        value: 'postalCode',
        icon: 'markunread_mailbox',
        labelKey: 'smartEnrollProjects.setup.signupForm.additionalFields.postalCode',
    },
] as const;

/**
 * Step 1 — Sign-up form fields.
 * Phone channels are checkboxes mapped to API `phoneGateway`: whatsapp | sms | both | none.
 */
@Component({
    selector: 'setup-sign-up-form',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatButtonModule,
        MatCheckboxModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatSelectModule,
        MatSlideToggleModule,
        TranslocoModule,
    ],
    templateUrl: './sign-up-form.component.html',
    styleUrls: ['./sign-up-form.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SetupSignUpFormComponent implements OnInit {
    @ViewChild('countryCodeSearchInput') countryCodeSearchInput?: ElementRef<HTMLInputElement>;

    @Input() form!: FormGroup;
    @Input() formGroup!: FormGroup;
    @Input() formType: 'personal' = 'personal';
    @Input() loading = false;
    @Input() saving = false;
    @Input() subForm = false;
    @Input() stepFormControlName: 'legalRepresentative' | '' = '';

    private _cdr = inject(ChangeDetectorRef);
    private _destroyRef = inject(DestroyRef);

    contactInteracted = false;

    ngOnInit(): void {
        for (const key of ['phone', 'email', 'phoneGateway', 'emailGateway', 'allowAdditionalFields', 'additionalFields', 'fullNameStyle']) {
            this.formGroup
                ?.get(key)
                ?.valueChanges.pipe(takeUntilDestroyed(this._destroyRef))
                .subscribe(() => this._cdr.markForCheck());
        }
    }

    readonly defaultPhoneCountryCode = DEFAULT_PHONE_COUNTRY_CODE;
    readonly allPhoneCountryCodes: PhoneCountryCodeOption[] = PHONE_COUNTRY_CODES;
    readonly additionalFieldOptions = ADDITIONAL_FIELD_OPTIONS;

    filteredPhoneCountryCodes: PhoneCountryCodeOption[] = PHONE_COUNTRY_CODES;
    countryCodeSearchTerm = '';

    /** Mirrors client-panel: `!loading && !!formGroup`. */
    get isFormReady(): boolean {
        return !this.loading && !!this.formGroup;
    }

    get isNotRequired(): boolean {
        if (this.stepFormControlName === 'legalRepresentative') {
            return this.stepFormGroup?.get('legalRepresentative')?.value === 'skip';
        }
        return false;
    }

    get stepFormGroup(): FormGroup | null {
        return (this.form?.get('projectFlow.steps') as FormGroup) || null;
    }

    get contactMethodMissing(): boolean {
        return Boolean(this.formGroup?.errors?.['atLeastOneContactMethodRequired']);
    }

    /** Defer aggressive red error chrome until after interaction (preserve guidance before user edits). */
    get showContactMethodError(): boolean {
        if (!this.contactMethodMissing) return false;
        const phoneCtrl = this.formGroup?.get('phone');
        const emailCtrl = this.formGroup?.get('email');
        return Boolean(
            this.contactInteracted ||
                phoneCtrl?.dirty ||
                phoneCtrl?.touched ||
                emailCtrl?.dirty ||
                emailCtrl?.touched
        );
    }

    get additionalFieldsCount(): number {
        const list = this.formGroup?.get('additionalFields')?.value as string[] | undefined;
        return Array.isArray(list) ? list.length : 0;
    }

    get legalDisclosuresCount(): number {
        const terms = Boolean(this.formGroup?.get('showTermsAndConditions')?.value);
        const privacy = Boolean(this.formGroup?.get('showPrivacyNotice')?.value);
        return Number(terms) + Number(privacy);
    }

    get fullNameStyleValue(): 'separate' | 'together' {
        return this.formGroup?.get('fullNameStyle')?.value === 'together' ? 'together' : 'separate';
    }

    get selectedCountryName(): string {
        const code = this.formGroup?.get('countryCode')?.value;
        if (!code) return '';
        return this.allPhoneCountryCodes.find((c) => c.code === code)?.name || '';
    }

    markContactInteracted(): void {
        this.contactInteracted = true;
        this._cdr.markForCheck();
    }

    trackByPhoneCountryCode(_index: number, country: PhoneCountryCodeOption): string {
        return country?.code;
    }

    onCountryCodeSearchChange(searchTerm: string): void {
        this.countryCodeSearchTerm = searchTerm;
        this._filterPhoneCountryCodes();
        this._cdr.markForCheck();
    }

    clearCountryCodeSearch(event?: Event): void {
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }
        this.countryCodeSearchTerm = '';
        this.filteredPhoneCountryCodes = this.allPhoneCountryCodes;
        this._cdr.detectChanges();
        setTimeout(() => this.countryCodeSearchInput?.nativeElement?.focus(), 0);
    }

    onCountryCodeSelectOpened(): void {
        this.countryCodeSearchTerm = '';
        this.filteredPhoneCountryCodes = this.allPhoneCountryCodes;
        this._cdr.markForCheck();
        setTimeout(() => this.countryCodeSearchInput?.nativeElement?.focus(), 100);
    }

    onCountryCodeSelectClosed(): void {
        this.countryCodeSearchTerm = '';
        this.filteredPhoneCountryCodes = this.allPhoneCountryCodes;
        this._cdr.markForCheck();
    }

    get phoneWhatsappChecked(): boolean {
        const gateway = this.formGroup?.get('phoneGateway')?.value;
        return gateway === 'whatsapp' || gateway === 'both';
    }

    get phoneSmsChecked(): boolean {
        const gateway = this.formGroup?.get('phoneGateway')?.value;
        return gateway === 'sms' || gateway === 'both';
    }

    get phoneDoNotValidateChecked(): boolean {
        return this.formGroup?.get('phoneGateway')?.value === 'none';
    }

    /**
     * WhatsApp / SMS / Do not validate → `whatsapp` | `sms` | `both` | `none`.
     * Selecting Do not validate clears the other two.
     */
    onPhoneChannelChange(channel: 'whatsapp' | 'sms' | 'none', checked: boolean): void {
        const ctrl = this.formGroup?.get('phoneGateway');
        if (!ctrl) return;
        if (channel === 'none') {
            if (checked) ctrl.setValue('none');
            this.formGroup.markAsDirty();
            this._cdr.markForCheck();
            return;
        }
        ctrl.setValue(
            phoneGatewayFromChannels(
                channel === 'whatsapp' ? checked : this.phoneWhatsappChecked,
                channel === 'sms' ? checked : this.phoneSmsChecked
            )
        );
        this.formGroup.markAsDirty();
        this._cdr.markForCheck();
    }

    get emailOtpChecked(): boolean {
        return this.formGroup?.get('emailGateway')?.value === 'mailgun';
    }

    get emailDoNotValidateChecked(): boolean {
        return this.formGroup?.get('emailGateway')?.value === 'none';
    }

    /**
     * Validate with OTP / Do not validate → `mailgun` | `none`.
     * Selecting Do not validate clears OTP, and vice versa.
     */
    onEmailChannelChange(channel: 'mailgun' | 'none', checked: boolean): void {
        const ctrl = this.formGroup?.get('emailGateway');
        if (!ctrl) return;
        if (channel === 'none') {
            if (checked) ctrl.setValue('none');
            this.formGroup.markAsDirty();
            this._cdr.markForCheck();
            return;
        }
        ctrl.setValue(checked ? 'mailgun' : 'none');
        this.formGroup.markAsDirty();
        this._cdr.markForCheck();
    }

    additionalFieldChecked(value: string): boolean {
        const v = this.formGroup?.get('additionalFields')?.value as string[] | undefined;
        return Array.isArray(v) && v.includes(value);
    }

    toggleAdditionalField(value: string, checked: boolean): void {
        const ctrl = this.formGroup?.get('additionalFields');
        if (!ctrl) return;
        const cur = [...((ctrl.value as string[]) || [])];
        if (checked && !cur.includes(value)) cur.push(value);
        if (!checked) {
            const i = cur.indexOf(value);
            if (i >= 0) cur.splice(i, 1);
        }
        ctrl.setValue(cur);
        this.formGroup.get('allowAdditionalFields')?.markAsTouched();
        this.formGroup.markAsDirty();
        this._cdr.markForCheck();
    }

    private _filterPhoneCountryCodes(): void {
        if (!this.countryCodeSearchTerm.trim()) {
            this.filteredPhoneCountryCodes = this.allPhoneCountryCodes;
            return;
        }
        const term = this.countryCodeSearchTerm.toLowerCase().trim();
        this.filteredPhoneCountryCodes = this.allPhoneCountryCodes.filter(
            (c) => c.code.toLowerCase().includes(term) || c.name.toLowerCase().includes(term)
        );
    }
}
