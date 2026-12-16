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
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSliderModule } from '@angular/material/slider';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { TranslocoModule } from '@jsverse/transloco';
import { VerifikDocsLinkComponent } from 'app/shared/components/docs-link/verifik-docs-link.component';
import { RetentionPolicyFormComponent } from 'app/core/data-retention/retention-policy-form.component';
import type { RetentionPolicy } from 'app/core/data-retention/retention.model';
import {
    buildProjectRetentionOverride,
    defaultRetentionPolicy,
    policyFromStored,
} from 'app/core/data-retention/retention.util';
import {
    calibrateArcFaceCompareThreshold,
    DEFAULT_ARCFACE_COMPARE_MIN_SCORE,
    FACE_COMPARE_THRESHOLD_PRESETS,
} from '../../../app-registration-record.utils';

let nextLivenessSliderId = 0;

export const HUMAN_AUTHN_TOLERANCES = [
    'SOFT',
    'REGULAR',
    'HARDENED',
    'REGULAR_HARD',
    'REGULAR_SOFT',
] as const;

export const HUMAN_AUTHN_PUBLIC_DATA_KEYS = [
    'fullName',
    'email',
    'phone',
    'documentNumber',
] as const;

export type HumanAuthnPublicDataKey = (typeof HUMAN_AUTHN_PUBLIC_DATA_KEYS)[number];
export type HumanIdStorageProvider = 'none' | 'cloud' | 'ipfs';

export interface StorageProviderOption {
    value: HumanIdStorageProvider;
    icon: string;
    titleKey: string;
    bodyKey: string;
    benefitKeys: string[];
}

/**
 * Step 3 — Liveness scoring + Zero-Knowledge HumanID + Encrypted Token Storage + Retention Policy.
 * When `[subForm]="true"` (SmartBusiness KYB representatives), HumanID / Storage / Retention controls stay hidden.
 */
@Component({
    selector: 'setup-liveness',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        MatButtonModule,
        MatButtonToggleModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatSelectModule,
        MatSliderModule,
        MatSlideToggleModule,
        TranslocoModule,
        RetentionPolicyFormComponent,
        VerifikDocsLinkComponent,
    ],
    templateUrl: './liveness.component.html',
    styleUrl: './liveness.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SetupLivenessComponent implements OnInit, OnChanges {
    @Input() form!: FormGroup;
    @Input() formGroup!: FormGroup;
    @Input() loading = false;
    @Input() saving = false;
    @Input() subForm = false;
    @Input() stepFormControlName: 'liveness' | 'legalRepresentative' = 'liveness';

    readonly attemptOptions: number[] = [1, 2, 3, 4, 5];
    readonly compareThresholdPresets = FACE_COMPARE_THRESHOLD_PRESETS;
    readonly compareSliderId = `liveness-compare-min-${nextLivenessSliderId++}`;
    readonly compareHelpId = `${this.compareSliderId}-help`;
    readonly tolerances = HUMAN_AUTHN_TOLERANCES;

    readonly storageProviders: StorageProviderOption[] = [
        {
            value: 'ipfs',
            icon: 'hub',
            titleKey: 'humanAuthnProjects.setup.storage.ipfsTitle',
            bodyKey: 'humanAuthnProjects.setup.storage.ipfsBody',
            benefitKeys: [
                'humanAuthnProjects.setup.storage.ipfsBenefitIndex',
                'humanAuthnProjects.setup.storage.ipfsBenefitGateway',
                'humanAuthnProjects.setup.storage.sameEncryptedPayload',
            ],
        },
        {
            value: 'cloud',
            icon: 'cloud_queue',
            titleKey: 'humanAuthnProjects.setup.storage.cloudTitle',
            bodyKey: 'humanAuthnProjects.setup.storage.cloudBody',
            benefitKeys: [
                'humanAuthnProjects.setup.storage.cloudBenefitManaged',
                'humanAuthnProjects.setup.storage.cloudBenefitHosted',
                'humanAuthnProjects.setup.storage.sameEncryptedPayload',
            ],
        },
        {
            value: 'none',
            icon: 'reply',
            titleKey: 'humanAuthnProjects.setup.storage.noneTitle',
            bodyKey: 'humanAuthnProjects.setup.storage.noneBody',
            benefitKeys: [
                'humanAuthnProjects.setup.storage.noneBenefitApi',
                'humanAuthnProjects.setup.storage.noneBenefitNoPersistence',
                'humanAuthnProjects.setup.storage.sameEncryptedPayload',
            ],
        },
    ];

    hideVerifierKey = true;
    humanIdDetailsOpen = false;
    retentionOverride = false;
    retentionPolicy: RetentionPolicy = defaultRetentionPolicy();

    private _cdr = inject(ChangeDetectorRef);
    private _destroyRef = inject(DestroyRef);
    private _kycEnsured = false;
    private _subscriptionsBound = false;

    ngOnInit(): void {
        if (this.isFormReady) {
            this._ensureKycTypeControl();
            this._bindFormSubscriptions();
            this._initHumanIdAndRetentionState();
        }
    }

    ngOnChanges(changes: SimpleChanges): void {
        if ((changes['form'] || changes['formGroup'] || changes['loading']) && this.isFormReady) {
            if (changes['form'] || changes['formGroup']) {
                this._kycEnsured = false;
                this._subscriptionsBound = false;
            }
            this._ensureKycTypeControl();
            this._bindFormSubscriptions();
            this._initHumanIdAndRetentionState();
        }
    }

    private _initHumanIdAndRetentionState(): void {
        if (this.subForm) return;
        if (this.isLegacyHumanAuthnFlow && this.livenessStepValue !== 'mandatory') {
            this.livenessStepFormGroup?.get(this.stepFormControlName)?.setValue('mandatory', { emitEvent: false });
        } else if (this.humanAuthnEnabled && this.livenessStepValue === 'skip') {
            this.livenessStepFormGroup?.get(this.stepFormControlName)?.setValue('mandatory', { emitEvent: false });
        }
        this.humanIdDetailsOpen = this.humanAuthnEnabled;
        this._syncHumanIdFromLivenessStep();
        this._syncHumanIdCompareScore();
        this._initRetentionFromForm();
    }

    private _syncHumanIdFromLivenessStep(): void {
        if (this.subForm || this.isLegacyHumanAuthnFlow) return;
        const livenessCtrl = this.humanAuthnGroup?.get('livenessAtCreation');
        if (!livenessCtrl) return;
        const shouldRequireLiveness = this.livenessStepValue === 'optional' || this.livenessStepValue === 'mandatory';
        if (shouldRequireLiveness && livenessCtrl.value !== true) {
            livenessCtrl.setValue(true, { emitEvent: false });
        }
    }

    private _syncHumanIdCompareScore(): void {
        if (this.subForm || this.isLegacyHumanAuthnFlow) return;
        const source = this.livenessFormGroup?.get('compareMinScore')?.value;
        const target = this.humanAuthnGroup?.get('compareMinScore');
        if (source != null && target && target.value !== source) {
            target.setValue(source, { emitEvent: false });
        }
    }

    private _bindFormSubscriptions(): void {
        if (this._subscriptionsBound) return;
        this._subscriptionsBound = true;
        this.livenessStepFormGroup?.valueChanges
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe(() => {
                this._syncHumanIdFromLivenessStep();
                this._cdr.markForCheck();
            });
        this.livenessFormGroup?.valueChanges
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe(() => {
                this._syncHumanIdCompareScore();
                this._cdr.markForCheck();
            });
        if (!this.subForm) {
            this.humanAuthnGroup?.get('enabled')?.valueChanges
                .pipe(takeUntilDestroyed(this._destroyRef))
                .subscribe((enabled) => {
                    if (enabled && this.livenessStepValue === 'skip') {
                        const stepCtrl = this.livenessStepFormGroup?.get(this.stepFormControlName);
                        stepCtrl?.setValue('mandatory');
                        stepCtrl?.markAsDirty();
                    }
                    this._cdr.markForCheck();
                });
            this.humanAuthnGroup?.valueChanges
                .pipe(takeUntilDestroyed(this._destroyRef))
                .subscribe(() => this._cdr.markForCheck());
            this.storageGroup?.valueChanges
                .pipe(takeUntilDestroyed(this._destroyRef))
                .subscribe(() => this._cdr.markForCheck());
        }
    }

    private _ensureKycTypeControl(): void {
        if (this._kycEnsured) return;
        const grp = this.livenessFormGroup;
        if (!grp) return;
        this._kycEnsured = true;

        const ctrl = grp.get('kycType') as FormControl | null;
        if (!ctrl) {
            grp.addControl('kycType', new FormControl('traditional'));
            return;
        }
        if (ctrl.value !== 'traditional') ctrl.setValue('traditional', { emitEvent: false });
    }

    get isFormReady(): boolean {
        return !this.loading && !!this.form && !!this.livenessFormGroup && !!this.livenessStepFormGroup;
    }

    get livenessFormGroup(): FormGroup | null {
        return (this.formGroup as FormGroup) || null;
    }

    get livenessStepFormGroup(): FormGroup | null {
        return (this.form?.get('projectFlow.steps') as FormGroup) || null;
    }

    get humanAuthnGroup(): FormGroup | null {
        return (this.form?.get('projectFlow.humanAuthn') as FormGroup) || null;
    }

    get storageGroup(): FormGroup | null {
        return (this.form?.get('projectFlow.storage') as FormGroup) || null;
    }

    get isLegacyHumanAuthnFlow(): boolean {
        return this.form?.get('projectFlow.type')?.value === 'humanAuthn';
    }

    get hasHumanAuthnControls(): boolean {
        return !this.subForm && !!this.humanAuthnGroup;
    }

    get humanAuthnEnabled(): boolean {
        if (this.isLegacyHumanAuthnFlow) return true;
        return Boolean(this.humanAuthnGroup?.get('enabled')?.value);
    }

    get livenessStepValue(): string | null {
        const v = this.livenessStepFormGroup?.get(this.stepFormControlName)?.value;
        return v != null && v !== '' ? String(v) : null;
    }

    get isLivenessEnabled(): boolean {
        return this.livenessStepValue !== null && this.livenessStepValue !== 'skip';
    }

    get isNotRequired(): boolean {
        return !this.subForm && this.livenessStepValue === 'skip';
    }

    get requirementValue(): string {
        if (this.isLegacyHumanAuthnFlow) return 'mandatory';
        return this.livenessStepValue || 'skip';
    }

    get attemptLimit(): number {
        return Number(this.livenessFormGroup?.get('attemptLimit')?.value || 1);
    }

    stageNumber(stage: number): number {
        return !this.subForm ? stage : stage - 1;
    }

    get isSearchMinScoreWarn(): boolean {
        const v = this.livenessFormGroup?.get('searchMinScore')?.value;
        return v != null && v < 0.8;
    }

    get minScoreDisplayValue(): string {
        return `${Math.round((this.livenessFormGroup?.get('minScore')?.value || 0) * 100)}%`;
    }

    get searchMinScoreDisplayValue(): string {
        return `${Math.round((this.livenessFormGroup?.get('searchMinScore')?.value || 0) * 100)}%`;
    }

    get compareMinScoreUnitValue(): number {
        const raw = this.livenessFormGroup?.get('compareMinScore')?.value;
        return Math.round(calibrateArcFaceCompareThreshold(raw, DEFAULT_ARCFACE_COMPARE_MIN_SCORE) * 100) / 100;
    }

    get compareMinScoreDisplayValue(): string {
        return `${Math.round(this.compareMinScoreUnitValue * 100)}%`;
    }

    get compareMinScoreProgressPercent(): number {
        return Math.max(0, Math.min(100, ((this.compareMinScoreUnitValue - 0.6) / 0.35) * 100));
    }

    isComparePresetActive(presetValue: number): boolean {
        return Math.abs(this.compareMinScoreUnitValue - presetValue) < 0.005;
    }

    setCompareMinScorePreset(value: number): void {
        const ctrl = this.livenessFormGroup?.get('compareMinScore');
        if (!ctrl) return;
        ctrl.setValue(value);
        ctrl.markAsDirty();
        ctrl.markAsTouched();
        this._cdr.markForCheck();
    }

    get selectedKycType(): string | null {
        return this.livenessFormGroup?.get('kycType')?.value || null;
    }

    get isTraditionalKyc(): boolean {
        return this.selectedKycType === 'traditional';
    }

    get isZeroKnowledgeKyc(): boolean {
        return this.selectedKycType === 'zero_knowledge';
    }

    // ---------------------------------------------------------------------------
    // Merged HumanID + Storage + Retention controls (only rendered when !subForm)
    // ---------------------------------------------------------------------------

    onHumanAuthnEnabledToggle(enabled: boolean): void {
        const ctrl = this.humanAuthnGroup?.get('enabled');
        if (ctrl) {
            ctrl.setValue(enabled);
            ctrl.markAsDirty();
        }
        if (enabled && this.livenessStepValue === 'skip') {
            const stepCtrl = this.livenessStepFormGroup?.get(this.stepFormControlName);
            stepCtrl?.setValue('mandatory');
            stepCtrl?.markAsDirty();
        }
        this._syncHumanIdFromLivenessStep();
        this._syncHumanIdCompareScore();
        this.humanIdDetailsOpen = enabled;
        this._cdr.markForCheck();
    }

    onHumanIdDetailsToggle(event: Event): void {
        const details = event.target as HTMLDetailsElement | null;
        if (details) {
            this.humanIdDetailsOpen = details.open;
        }
    }

    get humanAuthnTolerance(): string {
        return String(this.humanAuthnGroup?.get('tolerance')?.value || 'REGULAR');
    }

    get storageProvider(): HumanIdStorageProvider {
        const val = this.storageGroup?.get('provider')?.value as HumanIdStorageProvider | undefined;
        if (val === 'none' || val === 'cloud' || val === 'ipfs') return val;
        return 'ipfs';
    }

    get selectedStorageProvider(): StorageProviderOption {
        return (
            this.storageProviders.find((option) => option.value === this.storageProvider) ||
            this.storageProviders[0]
        );
    }

    setStorageProvider(provider: HumanIdStorageProvider): void {
        const control = this.storageGroup?.get('provider');
        control?.setValue(provider);
        control?.markAsDirty();
        this._cdr.markForCheck();
    }

    private _initRetentionFromForm(): void {
        const current = this.form?.get('dataRetention')?.value;
        const policy = policyFromStored(current);
        if (policy) {
            this.retentionOverride = true;
            this.retentionPolicy = policy;
            return;
        }
        this.retentionOverride = false;
        this.retentionPolicy = defaultRetentionPolicy();
    }

    onRetentionToggle(enabled: boolean): void {
        this.retentionOverride = enabled;
        this._syncRetentionToForm();
    }

    onRetentionPolicyChange(policy: RetentionPolicy): void {
        this.retentionPolicy = policy;
        this._syncRetentionToForm();
    }

    private _syncRetentionToForm(): void {
        const control = this.form?.get('dataRetention');
        if (!control) return;
        control.setValue(
            this.retentionOverride ? buildProjectRetentionOverride(this.retentionPolicy) : null
        );
        control.markAsDirty();
    }
}
