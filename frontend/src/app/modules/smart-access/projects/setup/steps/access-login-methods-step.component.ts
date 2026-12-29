import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    DestroyRef,
    EventEmitter,
    Input,
    OnInit,
    Output,
    inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSliderModule } from '@angular/material/slider';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { RouterModule } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { UserService } from 'app/core/user/user.service';
import {
    formatUsd,
    resolveUnifiedPlanTier,
    type UnifiedPlanTier,
} from 'app/modules/smart-enroll/projects/unified-billing.util';
import {
    ACTIVE_USER_INCLUDED_CHECKS,
    DEFAULT_HUMAN_ID_BILLING,
    SMART_ACCESS_PRICES,
    breakEvenSignIns,
    normalizeHumanIdBilling,
    type HumanIdBillingMode,
} from '../../smart-access-billing.util';
import { isHumanIdSourceBlocking } from '../../human-id-source.util';
import type { HumanIdSourceOption, HumanIdSourceState } from '../../human-id-source.util';
import { AccessCostSummaryComponent } from '../access-cost-summary.component';

/** External docs anchors keyed by section id, matching client-panel ProjectFlowLogin. */
const DOC_LINKS: Record<number, Record<'en' | 'es', string>> = {
    1: {
        en: 'https://docs.verifik.co/smartaccess',
        es: 'https://docs.verifik.co/verifik-es/acceso-inteligente',
    },
    2: {
        en: 'https://docs.verifik.co/smartaccess',
        es: 'https://docs.verifik.co/verifik-es/acceso-inteligente',
    },
    3: {
        en: 'https://docs.verifik.co/smartaccess',
        es: 'https://docs.verifik.co/verifik-es/acceso-inteligente',
    },
    4: {
        en: 'https://docs.verifik.co/smartaccess',
        es: 'https://docs.verifik.co/verifik-es/acceso-inteligente',
    },
    5: {
        en: 'https://docs.verifik.co/smartaccess',
        es: 'https://docs.verifik.co/verifik-es/acceso-inteligente',
    },
};

type PhoneGateway = 'whatsapp' | 'sms' | 'both' | 'none' | '' | null;

/** Resolve a phone gateway from independent WA/SMS toggles (client-panel parity). */
const computePhoneGateway = (wa: boolean, sms: boolean): PhoneGateway => {
    if (wa && sms) return 'both';
    if (wa) return 'whatsapp';
    if (sms) return 'sms';
    return 'none';
};

@Component({
    selector: 'access-login-methods-step',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatButtonModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatSelectModule,
        MatSliderModule,
        MatSlideToggleModule,
        RouterModule,
        TranslocoModule,
        AccessCostSummaryComponent,
    ],
    templateUrl: './access-login-methods-step.component.html',
    styleUrls: ['./access-login-methods-step.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccessLoginMethodsStepComponent implements OnInit {
    @Input({ required: true }) form!: FormGroup;
    @Input() loading = false;
    @Input() saving = false;

    /** SmartEnroll projects for people that can issue the HumanIDs this project accepts. */
    @Input() humanIdSources: HumanIdSourceOption[] = [];
    @Input() humanIdSourcesLoading = false;
    /** The linked project that issues the HumanIDs, if one is chosen. */
    @Input() humanIdSourceId: string | null = null;
    @Input() humanIdSourceState: HumanIdSourceState = 'off';
    @Output() humanIdSourceChange = new EventEmitter<string | null>();
    @Output() humanIdSourcesReload = new EventEmitter<void>();

    /**
     * Face sign-in without a HumanID is no longer offered. It only shows for a project that
     * already had it on when the page opened, so it can be switched off.
     */
    showLegacyFaceLiveness = false;

    private _cdr = inject(ChangeDetectorRef);
    private _destroyRef = inject(DestroyRef);
    private _transloco = inject(TranslocoService);
    private _userService = inject(UserService);

    /** Live tile selection state derived from `phoneGateway`. */
    whatsapp = false;
    sms = false;

    /** Plan of the account, for the prices on the HumanID billing tiles. */
    planTier: UnifiedPlanTier = 'payg';

    readonly humanIdIncludedChecks = ACTIVE_USER_INCLUDED_CHECKS;

    ngOnInit(): void {
        if (!this.loginSettings.get('allowDirectHumanIdInput')) {
            this.loginSettings.addControl('allowDirectHumanIdInput', new FormControl(false));
        }
        if (!this.loginSettings.get('humanId')) {
            this.loginSettings.addControl('humanId', new FormControl(false));
        }
        this.showLegacyFaceLiveness = this.faceLivenessOn;

        // A HumanID can be typed, pasted or scanned whenever HumanID sign-in is on.
        this.loginSettings
            .get('humanId')
            ?.valueChanges.pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe((on: boolean) => {
                this.loginSettings.get('allowDirectHumanIdInput')?.setValue(!!on, { emitEvent: false });
                this._cdr.markForCheck();
            });
        if (!this.loginSettings.get('humanIdBilling')) {
            this.loginSettings.addControl('humanIdBilling', new FormControl(DEFAULT_HUMAN_ID_BILLING));
        }

        this._userService.user$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((user) => {
            if (!user) return;
            this.planTier = resolveUnifiedPlanTier(user).tier;
            this._cdr.markForCheck();
        });

        this._syncEmailGatewayFromToggle(!!this.loginSettings.get('email')?.value);

        this.loginSettings
            .get('email')
            ?.valueChanges.pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe((on: boolean) => {
                this._syncEmailGatewayFromToggle(!!on);
                this._checkStepUpConstraint();
                this._cdr.markForCheck();
            });

        this._syncTilesFromGateway(this.loginSettings.get('phoneGateway')?.value);

        this.loginSettings
            .get('phone')
            ?.valueChanges.pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe((on: boolean) => {
                if (!on) {
                    this.whatsapp = false;
                    this.sms = false;
                    this._writeGateway('none');
                }
                this._checkStepUpConstraint();
                this._cdr.markForCheck();
            });

        this.loginSettings
            .get('phoneGateway')
            ?.valueChanges.pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe((g: PhoneGateway) => {
                this._syncTilesFromGateway(g);
                this._cdr.markForCheck();
            });

        this.loginSettings
            .get('faceLiveness')
            ?.valueChanges.pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe(() => {
                this._checkStepUpConstraint();
                this._cdr.markForCheck();
            });

        // Listen to security.source changes from Step 2 to update contextual warning
        this.form
            ?.get('projectFlow.security.source')
            ?.valueChanges.pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe(() => {
                this._cdr.markForCheck();
            });

        // The combined sign-in can't stay on without both of its methods.
        for (const method of ['allowPasskeys', 'humanId']) {
            this.loginSettings
                .get(method)
                ?.valueChanges.pipe(takeUntilDestroyed(this._destroyRef))
                .subscribe((on: boolean) => {
                    if (!on && this.combinedOn) this.setCombined(false);
                });
        }

        this.loginSettings.valueChanges
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe(() => this._cdr.markForCheck());
    }

    private _checkStepUpConstraint(): void {
        if (!this.canEnableStepUp && this.loginSettings.get('requireBiometricStepUp')?.value) {
            this.loginSettings.get('requireBiometricStepUp')?.setValue(false, { emitEvent: false });
            this.loginSettings.markAsDirty();
        }
    }

    get loginSettings(): FormGroup {
        return this.form.get('projectFlow.loginSettings') as FormGroup;
    }

    get emailOn(): boolean {
        return !!this.loginSettings.get('email')?.value;
    }

    get phoneOn(): boolean {
        return !!this.loginSettings.get('phone')?.value;
    }

    get magicLinkOn(): boolean {
        return !!this.loginSettings.get('magicLink')?.value;
    }

    get passkeysOn(): boolean {
        return !!this.loginSettings.get('allowPasskeys')?.value;
    }

    get faceLivenessOn(): boolean {
        return !!this.loginSettings.get('faceLiveness')?.value;
    }

    get canEnableStepUp(): boolean {
        return this.faceLivenessOn && (this.phoneOn || this.emailOn);
    }

    get requireBiometricStepUpOn(): boolean {
        return !!this.loginSettings.get('requireBiometricStepUp')?.value;
    }

    /** Contextual warning if Face Liveness is enabled without a linked biometric source */
    get showBiometricSourceWarning(): boolean {
        const src = this.form?.get('projectFlow.security.source')?.value;
        return this.faceLivenessOn && (src === 'CSV' || src === 'API' || src === 'NONE');
    }

    get humanAuthnOn(): boolean {
        return !!this.loginSettings.get('humanId')?.value;
    }

    /** The passkey and a live HumanID are asked for together, and nothing else opens the app. */
    get combinedOn(): boolean {
        return this.loginSettings.get('combinedSignIn')?.value === 'passkey_and_humanid';
    }

    get canCombine(): boolean {
        return this.passkeysOn && this.humanAuthnOn;
    }

    get firstPasskeyOn(): boolean {
        return this.loginSettings.get('combinedSignInFirstPasskey')?.value === true;
    }

    /** Other ways to sign in that are on, but not offered while the combined sign-in is on. */
    get combinedHidesMethods(): boolean {
        return this.phoneOn || this.emailOn || this.magicLinkOn || this.faceLivenessOn;
    }

    /** Saving a first passkey starts on, so nobody without a passkey is locked out by surprise. */
    setCombined(on: boolean): void {
        if (on && !this.canCombine) return;
        this._setLoginSetting('combinedSignIn', on ? 'passkey_and_humanid' : 'off');
        if (on) this._setLoginSetting('combinedSignInFirstPasskey', true);
    }

    setFirstPasskey(on: boolean): void {
        this._setLoginSetting('combinedSignInFirstPasskey', on);
    }

    private _setLoginSetting(name: string, value: unknown): void {
        if (!this.loginSettings.get(name)) this.loginSettings.addControl(name, new FormControl(value));
        const control = this.loginSettings.get(name);
        control?.setValue(value);
        control?.markAsDirty();
        this._cdr.markForCheck();
    }

    get selectedHumanIdSource(): HumanIdSourceOption | null {
        return this.humanIdSources.find((source) => source.id === this.humanIdSourceId) ?? null;
    }

    /** The chosen project is saved but could not be listed here, so its name is unknown. */
    get humanIdSourceUnlisted(): boolean {
        return !!this.humanIdSourceId && !this.selectedHumanIdSource;
    }

    get humanIdSourceBlocking(): boolean {
        return isHumanIdSourceBlocking(this.humanIdSourceState);
    }

    onHumanIdSourceSelect(projectId: string | null): void {
        if (this.loading || this.saving) return;
        this.humanIdSourceChange.emit(projectId || null);
    }

    reloadHumanIdSources(): void {
        if (this.humanIdSourcesLoading) return;
        this.humanIdSourcesReload.emit();
    }

    get humanIdBilling(): HumanIdBillingMode {
        return normalizeHumanIdBilling(this.loginSettings.get('humanIdBilling')?.value);
    }

    get humanIdActiveUserPrice(): string {
        return this._price(SMART_ACCESS_PRICES.activeUser[this.planTier]);
    }

    get humanIdPerCheckPrice(): string {
        return this._price(SMART_ACCESS_PRICES.perCheck[this.planTier]);
    }

    /** Checks a month that cost the same as one active user on the account's plan. */
    get humanIdBreakEven(): number {
        return breakEvenSignIns(this.planTier);
    }

    selectHumanIdBilling(mode: HumanIdBillingMode): void {
        if (this.loading || this.saving || this.humanIdBilling === mode) return;
        const control = this.loginSettings.get('humanIdBilling');
        control?.setValue(mode);
        control?.markAsDirty();
        this._cdr.markForCheck();
    }

    /** Arrow keys move between the two billing options, as in a radio group. */
    onHumanIdBillingKeydown(event: KeyboardEvent): void {
        const next: Record<string, HumanIdBillingMode> = {
            ArrowUp: 'active_user',
            ArrowLeft: 'active_user',
            ArrowDown: 'per_check',
            ArrowRight: 'per_check',
        };
        const mode = next[event.key];
        if (!mode) return;
        event.preventDefault();
        this.selectHumanIdBilling(mode);
        const group = event.currentTarget as HTMLElement | null;
        group?.querySelector<HTMLElement>(`[data-billing-mode="${mode}"]`)?.focus();
    }

    private _price(value: number): string {
        return formatUsd(value, Math.round(value * 1000) % 10 === 0 ? 2 : 3);
    }

    get activeMethodsCount(): number {
        return (
            (this.phoneOn ? 1 : 0) +
            (this.emailOn ? 1 : 0) +
            (this.magicLinkOn ? 1 : 0) +
            (this.passkeysOn ? 1 : 0) +
            (this.faceLivenessOn ? 1 : 0) +
            (this.humanAuthnOn ? 1 : 0)
        );
    }

    get livenessMinScore(): number {
        return Number(this.loginSettings.get('livenessMinScore')?.value ?? 0);
    }

    livenessPct(): number {
        return Math.round(this.livenessMinScore * 100);
    }

    /** True when phone is on and neither WhatsApp nor SMS is selected. */
    get phoneGatewayMissing(): boolean {
        return this.phoneOn && !this.whatsapp && !this.sms;
    }

    /** True when no auth method is enabled — group-level error from host validator. */
    get noMethodSelected(): boolean {
        return !!this.loginSettings.errors?.['atLeastOneMethod'];
    }

    togglePhoneTile(channel: 'whatsapp' | 'sms'): void {
        if (this.loading || this.saving) return;
        if (channel === 'whatsapp') this.whatsapp = !this.whatsapp;
        if (channel === 'sms') this.sms = !this.sms;

        if (!this.phoneOn && (this.whatsapp || this.sms)) {
            this.loginSettings.get('phone')?.setValue(true, { emitEvent: false });
            this.loginSettings.markAsDirty();
        }
        if (this.phoneOn && !this.whatsapp && !this.sms) {
            this.loginSettings.get('phone')?.setValue(false, { emitEvent: false });
            this.loginSettings.markAsDirty();
        }
        this._writeGateway(computePhoneGateway(this.whatsapp, this.sms));
        this._cdr.markForCheck();
    }

    docUrl(sectionId: number): string {
        const lang = this._transloco.getActiveLang?.() === 'es' ? 'es' : 'en';
        return DOC_LINKS[sectionId]?.[lang as 'en' | 'es'] ?? DOC_LINKS[sectionId]?.en ?? '#';
    }

    private _writeGateway(value: PhoneGateway): void {
        const ctl = this.loginSettings.get('phoneGateway');
        const normalized = value ?? 'none';
        if (!ctl) return;
        if (ctl.value === normalized) {
            this.loginSettings.updateValueAndValidity({ onlySelf: true, emitEvent: false });
            return;
        }
        ctl.setValue(normalized, { emitEvent: false });
        this.loginSettings.updateValueAndValidity({ onlySelf: true, emitEvent: false });
        /** Programmatic setValue stays pristine — SmartAccessSetupSaveGuard only saves when dirty. */
        this.loginSettings.markAsDirty();
    }

    /**
     * Matches client-panel: email off ⇒ `none`, email on ⇒ `mailgun` (no user-facing provider pick).
     */
    private _syncEmailGatewayFromToggle(emailEnabled: boolean): void {
        const ctl = this.loginSettings.get('emailGateway');
        const next = emailEnabled ? 'mailgun' : 'none';
        if (!ctl) return;
        if (ctl.value === next) {
            this.loginSettings.updateValueAndValidity({ onlySelf: true, emitEvent: false });
            return;
        }
        ctl.setValue(next, { emitEvent: false });
        this.loginSettings.updateValueAndValidity({ onlySelf: true, emitEvent: false });
        this.loginSettings.markAsDirty();
    }

    private _syncTilesFromGateway(g: PhoneGateway): void {
        switch (g) {
            case 'both':
                this.whatsapp = true;
                this.sms = true;
                return;
            case 'whatsapp':
                this.whatsapp = true;
                this.sms = false;
                return;
            case 'sms':
                this.whatsapp = false;
                this.sms = true;
                return;
            default:
                this.whatsapp = false;
                this.sms = false;
        }
    }
}
