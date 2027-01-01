import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    OnDestroy,
    OnInit,
    inject,
    signal,
} from '@angular/core';
import {
    AbstractControl,
    FormArray,
    FormBuilder,
    FormGroup,
    ReactiveFormsModule,
    ValidationErrors,
    Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { savedBackgroundOf } from 'app/shared/backdrop/backdrop';
import { Observable, Subject, of, takeUntil, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { FuseConfirmationService } from '@fuse/services/confirmation';

import { SmartAccessLeaveDialogComponent, type SmartAccessLeaveAction } from 'app/modules/smart-access/projects/setup/leave-dialog/smart-access-leave-dialog.component';
import { draftProjectName, type WizardProgress } from 'app/modules/smart-access/projects/setup/smart-access-setup-draft.util';

import { environment } from 'environments/environment';
import { calibrateSliderCompareThreshold } from '../app-registration-record.utils';
import { canChooseV4, enrollmentBlockers, enrollmentSegment, flowEnrollmentClient, savedVerifyStyle } from '../enrollment-client.util';
import {
    ADDRESS_PATTERN,
    CITY_NAME_PATTERN,
    PERSON_NAME_PATTERN,
    STRICT_URL_PATTERN,
} from 'app/shared/validators/validation-patterns';
import { DEFAULT_PHONE_COUNTRY_CODE } from 'app/core/constants/phone-country-codes.constant';
import { CountryService } from 'app/core/services/country.service';

import { SetupBreadcrumbsComponent } from './breadcrumbs/breadcrumbs.component';
import { FollowWindowDirective } from './preview/follow-window.directive';
import { SmartEnrollPreviewComponent } from './preview/smart-enroll-preview.component';
import { SetupFormFactory } from './setup-form.factory';
import { PreviewView, SetupService } from './setup.service';
import { SetupBasicSetupComponent } from './steps/basic-setup/basic-setup.component';
import { SetupDocumentsComponent } from './steps/documents/documents.component';
import { SetupIntegrationsComponent } from './steps/integrations/integrations.component';
import { SetupLivenessComponent } from './steps/liveness/liveness.component';
import { SetupSignUpFormComponent } from './steps/sign-up-form/sign-up-form.component';
import { SetupStepStubComponent } from './steps/setup-step-stub.component';
import { SetupUserInterfaceComponent } from './steps/user-interface/user-interface.component';
import { patchSmartEnrollSetupDevSample } from './smart-enroll-setup-dev-sample.util';
import {
    isProject,
    type Project,
    type SmartEnrollProjectFlow,
    type SmartEnrollStarterTemplate,
} from './setup.types';
import {
    extractBillingGuardError,
    hasDepletedUnifiedCredits,
    type BillingGuardError,
} from '../unified-billing.util';
import { UserService } from 'app/core/user/user.service';
import { FlowCostSummaryComponent } from './flow-cost-summary.component';
import { isScreeningOn } from './screening-state.util';
import { PROJECT_NOT_IN_ACCOUNT_KEY, openableProject } from 'app/core/projects/openable-project.util';

/** v3 smartEnrollKYCUpdateFields — signUpForm.* keys only (personal onboarding). */
const V3_SIGNUP_FORM_KEYS_PERSONAL = [
    'additionalFields',
    'allowAdditionalFields',
    'countryCode',
    'email',
    'emailGateway',
    'fullName',
    'fullNameStyle',
    'phone',
    'phoneGateway',
    'showPrivacyNotice',
    'showTermsAndConditions',
] as const;

/** v3 smartEnrollKYBUpdateFields — signUpForm.* keys only (business onboarding). */
const V3_SIGNUP_FORM_KEYS_BUSINESS = [
    'address',
    'businessBasicInfo',
    'businessBasicInfoStyle',
    'countryCode',
    'email',
    'emailGateway',
    'phone',
    'phoneGateway',
    'showPrivacyNotice',
    'showTermsAndConditions',
] as const;

/**
 * Host orchestrator for the Smart Enroll setup wizard.
 *
 * Verbatim logic port of verifik-client-panel `ProjectSmartEnrollComponent`:
 * builds a single mega-form covering every step, toggles validators based on
 * `target`/`steps.*` switches, and slices the payload per step in
 * {@link _prepareProjectFlowData} before hitting the v3 backend.
 *
 * UI is restyled to the Smart-Agent / Privy aesthetic; live preview pane is deferred.
 */
@Component({
    selector: 'setup-host',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        RouterModule,
        MatButtonModule,
        MatDialogModule,
        MatIconModule,
        MatProgressSpinnerModule,
        MatSnackBarModule,
        TranslocoModule,
        SetupBreadcrumbsComponent,
        SetupStepStubComponent,
        SetupBasicSetupComponent,
        SetupSignUpFormComponent,
        SetupDocumentsComponent,
        SetupLivenessComponent,
        SetupIntegrationsComponent,
        SetupUserInterfaceComponent,
        FollowWindowDirective,
        SmartEnrollPreviewComponent,
        FlowCostSummaryComponent,
    ],
    templateUrl: './setup-host.component.html',
    styleUrls: ['./setup-host.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SetupHostComponent implements OnInit, OnDestroy {
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _formBuilder = inject(FormBuilder);
    private _setup = inject(SetupService);
    private _factory = inject(SetupFormFactory);
    private _cdr = inject(ChangeDetectorRef);
    private _dialog = inject(MatDialog);
    private _snack = inject(MatSnackBar);
    private _transloco = inject(TranslocoService);
    private _confirm = inject(FuseConfirmationService);
    private _countryService = inject(CountryService);
    private _userService = inject(UserService);

    private _unsub$ = new Subject<void>();
    private _DEBUG = false;
    private _publicDataSeenKeys = new Set<string>();

    form!: FormGroup;
    formKeys: { [key: number]: string[] } = {};
    isPreviewExpanded = false;

    loading = signal(true);
    saving = signal(false);
    selectedStarterTemplate = signal<SmartEnrollStarterTemplate>('kyc_human_id');
    billingError = signal<BillingGuardError | null>(null);
    creditsDepleted = signal(false);
    project: Project = {} as Project;
    projectId = '';
    stepIndex = 0;

    /** Sample fill for `/new/setup`; never shown when `production` is true. */
    readonly devQuickFillEnabled = !environment.production;

    constructor() {
        const id = this._route.snapshot.params['projectId'] || 'new';
        const step = this._route.snapshot.params['step'] || 0;
        if (id) this._setup.projectId = id;
        this._setup.stepIndex = Number(step) || 0;
        this.formKeys = this._setup.defaultFormKeys;
    }

    ngOnInit(): void {
        this._initSubscribers();
    }

    ngOnDestroy(): void {
        this._unsub$.next();
        this._unsub$.complete();
    }

    get canNavigate(): boolean {
        return !this.loading() && !this.saving();
    }

    get steps(): string[] {
        return this._setup.personalSteps;
    }

    private _initSubscribers(): void {
        this._route.params.pipe(takeUntil(this._unsub$)).subscribe((params) => {
            const id = params['projectId'] || 'new';
            const step = params['step'] || 0;
            if (id) this._setup.projectId = id;
            this._setup.stepIndex = Number(step) || 0;
        });

        this._setup.projectId$.pipe(takeUntil(this._unsub$)).subscribe((id) => (this.projectId = id));

        this._setup.stepIndex$.pipe(takeUntil(this._unsub$)).subscribe((step) => {
            this.form?.get('currentStep')?.setValue(this.stepIndex + 1);
            this.stepIndex = step;
            this._cdr.markForCheck();
        });

        this._setup.project$.pipe(takeUntil(this._unsub$)).subscribe((project) => {
            this.project = !project ? (this._setup.getDefaultProject() as Project) : project;
            this._initForm();
        });

        this._userService.user$.pipe(takeUntil(this._unsub$)).subscribe((user) => {
            const sandbox = Boolean(
                user?.clientSettings?.sandboxMode ?? user?.settings?.sandboxMode ?? false
            );
            this.creditsDepleted.set(hasDepletedUnifiedCredits(user?.credits, sandbox));
            this._cdr.markForCheck();
        });

        if (this.projectId && this.projectId !== 'new') {
            this._loadProject(this.projectId);
        } else {
            this._setup.project = this._setup.getDefaultProject() as Project;
        }
    }

    private _loadProject(id: string): void {
        this.loading.set(true);
        this._setup.requestProject(id, { populates: ['projectFlows'] }).subscribe({
            next: (res) => {
                const project = openableProject(res?.data);
                if (project) {
                    const primaryFlow = this._pickEditableProjectFlow(project);
                    project.target =
                        (project.target as 'personal' | 'business' | '') ||
                        (primaryFlow?.target as 'personal' | 'business' | '') ||
                        '';
                    this._setup.project = project;
                } else {
                    this._leaveUnopened(PROJECT_NOT_IN_ACCOUNT_KEY);
                }
            },
            error: () => this._leaveUnopened('smartEnrollProjects.loadError'),
        });
    }

    /** A blank form here would look like the project and could not be saved to it. */
    private _leaveUnopened(key: string): void {
        this._snack.open(this._t(key), this._t('close'), { duration: 8000 });
        this.form?.markAsPristine();
        this.returnToProjects();
    }

    private _pickEditableProjectFlow(project: Project | null | undefined): any {
        const flows = project?.projectFlows ?? [];
        if (!flows.length) return {};
        return (
            flows.find((f) => f.type === 'onboarding' && f.status && f.status !== 'draft') ||
            flows.find((f) => f.type === 'onboarding') ||
            flows.find((f) => (f.type as string) === 'humanAuthn' && f.status && f.status !== 'draft') ||
            flows.find((f) => (f.type as string) === 'humanAuthn') ||
            flows[0]
        );
    }

    private _initForm(): void {
        const project = isProject(this.project) ? this.project : (this._setup.getDefaultProject() as Project);

        this.form = this._initProjectForm(project);

        this._updateFormValidationKeys(project?.target || 'personal');
        this._initFormChangeSubscriptions();

        this.selectedStarterTemplate.set(this._factory.resolveStarterTemplate(this.form));
        this._publicDataSeenKeys = new Set(
            this._availablePublicDataKeys(this.form.get('projectFlow')?.value)
        );

        const currentDocumentStepValue = this.form.get('projectFlow.steps.document')?.value;
        const currentLivenessStepValue = this.form.get('projectFlow.steps.liveness')?.value;
        const currentIntegrationsSourceValue = this.form.get('projectFlow.integrations.source')?.value;

        this._toggleDocumentControls(currentDocumentStepValue);
        this._toggleIntegrationsControls(currentIntegrationsSourceValue);
        this._toggleLivenessControls(currentLivenessStepValue);

        if (this.form.get('version')?.value !== 3 || this.form.get('projectFlow.version')?.value !== 3) {
            this.form.get('version')?.setValue(3);
            this.form.get('projectFlow.version')?.setValue(3);
            this.form.get('version')?.markAsDirty();
            this.form.get('version')?.markAsTouched();
            this.form.get('projectFlow.version')?.markAsDirty();
            this.form.get('projectFlow.version')?.markAsTouched();
        }

        setTimeout(() => {
            this._cdr.markForCheck();
            this._triggerFormValidation();
        }, 0);

        this.loading.set(false);
        this._cdr.markForCheck();
    }

    private _initFormChangeSubscriptions(): void {
        this._createFormSubscription('target', (target: string) => {
            this.form.get('projectFlow.target')?.setValue(target);
            this._updateFormValidationKeys(target);
        });

        this._createFormSubscription('projectFlow.signUpForm.additionalFields', () => {
            this.form.get('projectFlow.signUpForm.allowAdditionalFields')?.updateValueAndValidity({ emitEvent: false });
        });
        this._createFormSubscription('projectFlow.signUpForm.allowAdditionalFields', () => {
            this.form.get('projectFlow.signUpForm.additionalFields')?.updateValueAndValidity({ emitEvent: false });
        });

        this._createFormSubscription('projectFlow.signUpForm.email', () => {
            this.form.get('projectFlow.signUpForm')?.updateValueAndValidity({ emitEvent: false });
        });
        this._createFormSubscription('projectFlow.signUpForm.phone', () => {
            this.form.get('projectFlow.signUpForm')?.updateValueAndValidity({ emitEvent: false });
        });

        this._createFormSubscription('projectFlow.representatives.information.allowAdditionalFields', () => {
            this.form.get('projectFlow.representatives.information.additionalFields')?.updateValueAndValidity({ emitEvent: false });
        });
        this._createFormSubscription('projectFlow.representatives.information.additionalFields', () => {
            this.form.get('projectFlow.representatives.information.allowAdditionalFields')?.updateValueAndValidity({ emitEvent: false });
        });

        this._createFormSubscription('projectFlow.representatives.minRepresentatives', (minValue: number) => {
            const max = this.form.get('projectFlow.representatives.maxRepresentatives')?.value;
            if (!max) return;
            if (minValue <= max) return;
            this.form.get('projectFlow.representatives.maxRepresentatives')?.setValue(minValue);
            this.form.get('projectFlow.representatives.minRepresentatives')?.setValue(max);
        });
        this._createFormSubscription('projectFlow.representatives.maxRepresentatives', (maxValue: number) => {
            const min = this.form.get('projectFlow.representatives.minRepresentatives')?.value;
            if (!min) return;
            if (maxValue >= min) return;
            this.form.get('projectFlow.representatives.minRepresentatives')?.setValue(maxValue);
            this.form.get('projectFlow.representatives.maxRepresentatives')?.setValue(min);
        });

        this._createFormSubscription('projectFlow.steps.document', (v: string) => {
            this._toggleDocumentControls(v);
            this._syncPublicDataKeys();
        });
        this._createFormSubscription('projectFlow.signUpForm', () => this._syncPublicDataKeys());
        this._createFormSubscription('projectFlow.steps.businessVerification', (v: boolean) => this._toggleBusinessControls(v));
        this._createFormSubscription('projectFlow.steps.legalRepresentative', (v: string) => this._toggleLegalRepresentativeControls(v));
        this._createFormSubscription('projectFlow.steps.liveness', (v: string) => this._toggleLivenessControls(v));
        this._createFormSubscription('projectFlow.integrations.source', (v: string) => this._toggleIntegrationsControls(v));
    }

    private _createFormSubscription(path: string, callback: (value: any) => void): void {
        this.form
            .get(path)
            ?.valueChanges.pipe(takeUntil(this._unsub$))
            .subscribe((value) => {
                callback(value);
                setTimeout(() => this._cdr.markForCheck(), 0);
            });
    }

    private _initProjectForm(project: Project): FormGroup {
        const defaultBranding = this._setup.defaultBranding;
        const editableFlow = this._pickEditableProjectFlow(project);
        return this._formBuilder.group({
            allowedCountries: [project?.allowedCountries || [], [Validators.required]],
            contactEmail: [
                project?.contactEmail || '',
                [Validators.required, Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)],
            ],
            currentStep: [project?.currentStep || 0],
            dataRetention: [(project as { dataRetention?: unknown })?.dataRetention ?? null],
            defaultLanguage: [project?.defaultLanguage || 'en', [Validators.required]],
            lastStep: [project?.lastStep || 0],
            name: [project?.name || '', [Validators.required, Validators.maxLength(60)]],
            privacyUrl: [project?.privacyUrl || '', [Validators.required, Validators.pattern(STRICT_URL_PATTERN)]],
            target: [project?.target || 'personal', [Validators.required]],
            termsAndConditionsUrl: [project?.termsAndConditionsUrl || '', [Validators.required, Validators.pattern(STRICT_URL_PATTERN)]],
            projectFlow: this._initProjectFlowForm(project?.target || 'personal', editableFlow),
            version: [project?.version ?? 3, [Validators.required]],
            branding: this._formBuilder.group({
                backgroundColor: [project?.branding?.backgroundColor || defaultBranding.backgroundColor, [Validators.required]],
                backgroundStyle: [savedBackgroundOf(project?.branding?.backgroundStyle)],
                buttonColor: [project?.branding?.buttonColor || defaultBranding.buttonColor, [Validators.required]],
                buttonTextColor: [project?.branding?.buttonTextColor || defaultBranding.buttonTextColor, [Validators.required]],
                image: [project?.branding?.image || defaultBranding.image],
                imageBackgroundColor: [project?.branding?.imageBackgroundColor || defaultBranding.imageBackgroundColor, [Validators.required]],
                logo: [project?.branding?.logo || defaultBranding.logo, [Validators.required]],
                logoOnWhite: [project?.branding?.logoOnWhite || null],
                textColor: [project?.branding?.textColor || defaultBranding.textColor, [Validators.required]],
                titleColor: [project?.branding?.titleColor || defaultBranding.titleColor],
            }),
            dataProtection: this._formBuilder.group({
                address: [project?.dataProtection?.address || '', [Validators.required, Validators.pattern(ADDRESS_PATTERN)]],
                address2: [project?.dataProtection?.address2 || ''],
                city: [project?.dataProtection?.city || '', [Validators.required, Validators.pattern(CITY_NAME_PATTERN)]],
                country: [project?.dataProtection?.country || '', [Validators.required]],
                email: [
                    project?.dataProtection?.email || '',
                    [Validators.required, Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)],
                ],
                name: [project?.dataProtection?.name || '', [Validators.required, Validators.pattern(PERSON_NAME_PATTERN)]],
                postalCode: [project?.dataProtection?.postalCode || '', [Validators.required, Validators.pattern(/^[A-Za-z0-9\s\-]{3,12}$/)]],
            }),
        });
    }

    /**
     * Normalize `documents.verificationMethods` to v3/runtime values.
     *
     * The biometrics SDK and runtime only understand `"upload" | "scan"`.
     * Older data may contain `SCAN_AGENT` / `SCAN_STUDIO` / `SCAN_PROMPT` /
     * `SCAN_ZERO` which must be mapped to `scan`.
     */
    private _normalizeVerificationMethods(raw: unknown): ('upload' | 'scan')[] {
        if (!Array.isArray(raw)) return [];
        const out = new Set<'upload' | 'scan'>();
        for (const v of raw) {
            if (typeof v !== 'string') continue;
            if (v === 'upload') out.add('upload');
            else if (v === 'scan' || v.startsWith('SCAN_')) out.add('scan');
        }
        return Array.from(out);
    }

    private _savedEnrollmentClient = '';
    private _savedFlowOrder = '';

    private _initProjectFlowForm(target: string, currentData: any): FormGroup {
        const flowType: 'onboarding' | 'humanAuthn' =
            currentData?.type === 'humanAuthn' ? 'humanAuthn' : 'onboarding';
        const isNewPersonal = !currentData?._id && target !== 'business';
        const initialVerifyStyle =
            savedVerifyStyle(currentData?.onboardingSettings?.verifyStyle || currentData?.verifyStyle) ||
            (isNewPersonal ? 'a' : '');
        const savedClient = currentData?.onboardingSettings?.enrollmentClient;
        const styledClient = savedClient === 'v2' || Boolean(initialVerifyStyle) ? 'v2' : '';
        const initialEnrollmentClient = savedClient === 'v4' && canChooseV4(flowType, target) ? 'v4' : styledClient;
        this._savedEnrollmentClient = initialEnrollmentClient;
        this._savedFlowOrder = currentData?.onboardingSettings?.flowOrder === 'consent_first' ? 'consent_first' : '';
        const rawBizStyle = currentData?.signUpForm?.businessBasicInfoStyle;
        const businessBasicInfoStyleNormalized: 'name' | 'name_number' =
            rawBizStyle === 'name_number'
                ? 'name_number'
                : rawBizStyle === 'name' || rawBizStyle === 'separate'
                  ? 'name'
                  : 'name_number';
        // "Full KYC + HumanID" is the template shown as chosen on a new project, and it checks the selfie.
        const defaultLivenessStep =
            currentData?.steps?.liveness || (flowType === 'humanAuthn' || isNewPersonal ? 'mandatory' : 'skip');

        return this._formBuilder.group({
            _id: [currentData?._id || ''],
            status: [currentData?.status || 'draft'],
            target: [target, [Validators.required]],
            type: [flowType, [Validators.required]],
            version: [currentData?.version ?? 3, [Validators.required]],
            onboardingSettings: this._formBuilder.group({
                enrollmentClient: [initialEnrollmentClient],
                verifyStyle: [initialVerifyStyle],
                flowOrder: [currentData?.onboardingSettings?.flowOrder === 'consent_first' ? 'consent_first' : ''],
            }),
            humanAuthn: this._factory.createHumanAuthnFormGroup(currentData?.humanAuthn, flowType),
            storage: this._factory.createStorageFormGroup(currentData?.storage, flowType),
            business: this._formBuilder.group(
                {
                    attemptLimit: [currentData?.business?.attemptLimit || 3, [Validators.required, Validators.min(1), Validators.max(5)]],
                    criminalHistoryVerification: [currentData?.business?.criminalHistoryVerification || false],
                    criminalHistoryVerificationEndpoints: [currentData?.business?.criminalHistoryVerificationEndpoints || []],
                    documentTypes: this._factory.createDocumentTypesWithDefaults(currentData?.business?.documentTypes || [], 'business'),
                    informationVerification: [currentData?.business?.informationVerification || false],
                    screening: [isScreeningOn(currentData?.business)],
                },
                { validators: SetupFormFactory.validators.documentsScreening() }
            ),
            documents: this._formBuilder.group(
                {
                    attemptLimit: [currentData?.documents?.attemptLimit || 3, [Validators.required, Validators.min(1), Validators.max(5)]],
                    colombianBarcodeValidation: [currentData?.documents?.colombianBarcodeValidation || false],
                    criminalHistoryVerification: [currentData?.documents?.criminalHistoryVerification || false],
                    criminalHistoryVerificationEndpoints: [currentData?.documents?.criminalHistoryVerificationEndpoints || []],
                    documentLiveness: [currentData?.documents?.documentLiveness || false],
                    documentTypes: this._factory.createDocumentTypesWithDefaults(currentData?.documents?.documentTypes || [], 'personal'),
                    informationVerification: [currentData?.documents?.informationVerification || false],
                    screening: [isScreeningOn(currentData?.documents)],
                    verificationMethods: [
                        this._normalizeVerificationMethods(currentData?.documents?.verificationMethods),
                        [Validators.required],
                    ],
                },
                { validators: SetupFormFactory.validators.documentsScreening() }
            ),
            integrations: this._formBuilder.group({
                apiTestType: [currentData?.integrations?.apiTestType || 'email'],
                apiTestValue: [currentData?.integrations?.apiTestValue || ''],
                apiUrl: [currentData?.integrations?.apiUrl || '', [Validators.pattern(STRICT_URL_PATTERN)]],
                redirectUrl: [currentData?.integrations?.redirectUrl || '', [Validators.required, Validators.pattern(STRICT_URL_PATTERN)]],
                source: [currentData?.integrations?.source || 'NONE', [Validators.required, this._preventCsvSource]],
                strategy: [currentData?.integrations?.strategy || 'none'],
                webhook: [currentData?.integrations?.webhook || null],
            }),
            liveness: this._formBuilder.group({
                attemptLimit: [currentData?.liveness?.attemptLimit || 3, [Validators.required, Validators.min(1), Validators.max(5)]],
                minScore: [currentData?.liveness?.minScore || 0.65, [Validators.min(0.52), Validators.max(0.9)]],
                compareMinScore: [
                    calibrateSliderCompareThreshold(currentData?.liveness?.compareMinScore),
                    [Validators.min(0.6), Validators.max(0.95)],
                ],
                searchMinScore: [currentData?.liveness?.searchMinScore || 0.85, [Validators.min(0.7), Validators.max(1)]],
                searchMode: [currentData?.liveness?.searchMode || 'FAST'],
                kycType: ['traditional'],
            }),
            representatives: this._formBuilder.group({
                maxRepresentatives: [
                    currentData?.representatives?.maxRepresentatives || 3,
                    [Validators.required, Validators.min(1), Validators.max(10)],
                ],
                minRepresentatives: [
                    currentData?.representatives?.minRepresentatives || 1,
                    [Validators.required, Validators.min(1), Validators.max(10)],
                ],
                notificationType: [currentData?.representatives?.notificationType || 'whatsapp', [Validators.required]],
                documents: this._formBuilder.group(
                    {
                        attemptLimit: [currentData?.representatives?.documents?.attemptLimit || 3, [Validators.min(1), Validators.max(5)]],
                        criminalHistoryVerification: [currentData?.representatives?.documents?.criminalHistoryVerification || false],
                        criminalHistoryVerificationEndpoints: [currentData?.representatives?.documents?.criminalHistoryVerificationEndpoints || []],
                        documentTypes: this._factory.createDocumentTypesWithDefaults(
                            currentData?.representatives?.documents?.documentTypes || [],
                            'personal'
                        ),
                        informationVerification: [currentData?.representatives?.documents?.informationVerification || false],
                        screening: [isScreeningOn(currentData?.representatives?.documents)],
                        verificationMethods: [
                            this._normalizeVerificationMethods(currentData?.representatives?.documents?.verificationMethods),
                            [Validators.required],
                        ],
                    },
                    { validators: SetupFormFactory.validators.documentsScreening() }
                ),
                information: this._formBuilder.group({
                    additionalFields: [currentData?.representatives?.information?.additionalFields || []],
                    allowAdditionalFields: [
                        currentData?.representatives?.information?.allowAdditionalFields || false,
                        [SetupFormFactory.validators.additionalFields()],
                    ],
                    countryCode: [currentData?.representatives?.information?.countryCode || DEFAULT_PHONE_COUNTRY_CODE],
                    email: [currentData?.representatives?.information?.email || false],
                    emailGateway: [currentData?.representatives?.information?.emailGateway || 'none'],
                    fullName: [true, [Validators.requiredTrue]],
                    fullNameStyle: [currentData?.representatives?.information?.fullNameStyle || 'separate', [Validators.required]],
                    phone: [currentData?.representatives?.information?.phone || false],
                    phoneGateway: [currentData?.representatives?.information?.phoneGateway || 'whatsapp'],
                    showPrivacyNotice: [currentData?.representatives?.information?.showPrivacyNotice || true],
                    showTermsAndConditions: [currentData?.representatives?.information?.showTermsAndConditions || true],
                }),
                liveness: this._formBuilder.group({
                    attemptLimit: [
                        currentData?.representatives?.liveness?.attemptLimit || 3,
                        [Validators.required, Validators.min(1), Validators.max(5)],
                    ],
                    minScore: [currentData?.liveness?.minScore || 0.65, [Validators.min(0.52), Validators.max(0.9)]],
                    compareMinScore: [
                        calibrateSliderCompareThreshold(currentData?.representatives?.liveness?.compareMinScore),
                        [Validators.min(0.6), Validators.max(0.95)],
                    ],
                    searchMinScore: [
                        currentData?.representatives?.liveness?.searchMinScore || 0.85,
                        [Validators.min(0.7), Validators.max(1)],
                    ],
                    searchMode: [currentData?.representatives?.liveness?.searchMode || 'FAST'],
                    kycType: ['traditional'],
                }),
            }),
            signUpForm: this._formBuilder.group(
                {
                    additionalFields: [currentData?.signUpForm?.additionalFields || []],
                    address: [currentData?.signUpForm?.address || false],
                    allowAdditionalFields: [
                        currentData?.signUpForm?.allowAdditionalFields || false,
                        [SetupFormFactory.validators.additionalFields()],
                    ],
                    countryCode: [currentData?.signUpForm?.countryCode || DEFAULT_PHONE_COUNTRY_CODE],
                    email: [currentData?.signUpForm?.email || false],
                    emailGateway: [currentData?.signUpForm?.emailGateway || 'mailgun'],
                    businessBasicInfo: [currentData?.signUpForm?.businessBasicInfo || true, [Validators.requiredTrue]],
                    businessBasicInfoStyle: [businessBasicInfoStyleNormalized, [Validators.required]],
                    fullName: [true, [Validators.requiredTrue]],
                    fullNameStyle: [currentData?.signUpForm?.fullNameStyle || 'separate', [Validators.required]],
                    phone: [currentData?.signUpForm?.phone || false],
                    phoneGateway: [currentData?.signUpForm?.phoneGateway || 'both'],
                    showPrivacyNotice: [currentData?.signUpForm?.showPrivacyNotice || true],
                    showTermsAndConditions: [currentData?.signUpForm?.showTermsAndConditions || true],
                },
                { validators: SetupFormFactory.validators.atLeastOneContactMethod() }
            ),
            steps: this._formBuilder.group({
                businessVerification: [currentData?.steps?.businessVerification || false],
                document: [
                    currentData?.steps?.document || 'mandatory',
                    [Validators.required, SetupFormFactory.validators.requiredIfDocumentStep()],
                ],
                legalRepresentative: [currentData?.steps?.legalRepresentative || 'skip', [Validators.required]],
                liveness: [defaultLivenessStep, [Validators.required]],
            }),
        });
    }

    private _preventCsvSource = (control: AbstractControl): ValidationErrors | null => {
        if (control.value === 'CSV') return { csvNotSupported: true };
        return null;
    };

    private _enrollmentClientPayload(projectFlowData: any): any {
        if (!projectFlowData) return projectFlowData;

        const style = savedVerifyStyle(projectFlowData.onboardingSettings?.verifyStyle);
        const client = projectFlowData.onboardingSettings?.enrollmentClient;
        const isV4 = client === 'v4' && canChooseV4(projectFlowData.type, projectFlowData.target);
        const selected = isV4 ? 'v4' : client === 'v2' || Boolean(style) ? 'v2' : '';
        const rest = { ...projectFlowData };

        delete rest.onboardingSettings;

        const settings: Record<string, string> = {};

        if (selected) settings.enrollmentClient = selected;
        else if (this._savedEnrollmentClient) settings.enrollmentClient = 'legacy';
        if (style) settings.verifyStyle = style;
        if (projectFlowData.onboardingSettings?.flowOrder === 'consent_first') settings.flowOrder = 'consent_first';
        else if (projectFlowData.onboardingSettings?.flowOrder === '' && this._savedFlowOrder === 'consent_first') settings.flowOrder = 'contact_first';
        if (!Object.keys(settings).length) return rest;

        return { ...rest, onboardingSettings: settings };
    }

    private _pickV3SignUpFormPayload(
        signUpForm: Record<string, unknown> | null | undefined,
        target: string
    ): Record<string, unknown> {
        const keys = target === 'business' ? V3_SIGNUP_FORM_KEYS_BUSINESS : V3_SIGNUP_FORM_KEYS_PERSONAL;
        const out: Record<string, unknown> = {};
        for (const k of keys) {
            if (signUpForm != null && k in signUpForm && signUpForm[k] !== undefined) {
                out[k] = signUpForm[k];
            }
        }
        return out;
    }

    /**
     * Trim the form value down to only the slice relevant to the current step before
     * sending to the v3 backend (mirrors verifik-client-panel ProjectSmartEnrollComponent).
     */
    private _prepareProjectFlowData(data: any): Project<SmartEnrollProjectFlow> {
        const { dataProtection, branding, dataRetention, projectFlow: projectFlowData, ...restProject } = data;
        const {
            steps,
            business,
            documents,
            liveness,
            signUpForm,
            representatives,
            integrations,
            humanAuthn,
            storage,
            ...restProjectFlow
        } = this._enrollmentClientPayload(projectFlowData);
        const flowType: 'onboarding' | 'humanAuthn' =
            restProjectFlow?.type === 'humanAuthn' ? 'humanAuthn' : 'onboarding';

        const formData: any = restProject;

        if (this.stepIndex === 0) {
            formData.dataProtection = dataProtection;
            // A new project always sends its steps: without them the server saves document and liveness as "skip".
            const presetControlsDirty =
                !this.project?._id ||
                Boolean(this.form?.get('projectFlow.steps')?.dirty) ||
                Boolean(this.form?.get('projectFlow.humanAuthn')?.dirty) ||
                Boolean(this.form?.get('projectFlow.storage')?.dirty);
            if (flowType === 'humanAuthn' || humanAuthn?.enabled || steps?.document === 'skip' || presetControlsDirty) {
                formData.projectFlow = {
                    ...restProjectFlow,
                    type: flowType,
                    steps:
                        flowType === 'humanAuthn'
                            ? { document: steps?.document || 'skip', humanAuthn: 'mandatory' }
                            : steps,
                    humanAuthn: this._humanAuthnPayload(projectFlowData, flowType),
                    storage: {
                        provider: storage?.provider || 'ipfs',
                    },
                };
            }
            return formData;
        }

        if (this.stepIndex === 1) {
            const signUpFormV3 = this._pickV3SignUpFormPayload(signUpForm, 'personal');
            formData.projectFlow = { ...restProjectFlow, signUpForm: signUpFormV3 };
        } else if (this.stepIndex === 2) {
            formData.projectFlow = {
                ...restProjectFlow,
                steps:
                    flowType === 'humanAuthn'
                        ? { document: steps?.document || 'skip', humanAuthn: 'mandatory' }
                        : steps,
            };
            formData.projectFlow.documents = steps.document === 'skip' ? {} : documents;
        } else if (this.stepIndex === 3) {
            formData.projectFlow = {
                ...restProjectFlow,
                steps:
                    flowType === 'humanAuthn'
                        ? { document: steps?.document || 'skip', humanAuthn: 'mandatory' }
                        : steps,
            };
            if (flowType !== 'humanAuthn') {
                const livenessFormGroup = this.form.get('projectFlow.liveness') as FormGroup;
                const livenessRawValue = livenessFormGroup?.getRawValue
                    ? livenessFormGroup.getRawValue()
                    : liveness;

                if (steps.liveness === 'skip') {
                    formData.projectFlow.liveness = {
                        kycType: 'traditional',
                    };
                } else {
                    formData.projectFlow.liveness = {
                        ...livenessRawValue,
                        kycType: 'traditional',
                    };
                }
            }
            formData.projectFlow.humanAuthn = this._humanAuthnPayload(projectFlowData, flowType);
            formData.projectFlow.storage = {
                provider: storage?.provider || 'ipfs',
            };
            if (dataRetention !== undefined) {
                formData.dataRetention = dataRetention;
            }
        } else if (this.stepIndex === 4) {
            formData.projectFlow = { ...restProjectFlow, integrations };
        } else if (this.stepIndex === 5) {
            formData.branding = branding;
            if (restProjectFlow.onboardingSettings) {
                formData.projectFlow = {
                    ...restProjectFlow,
                    onboardingSettings: restProjectFlow.onboardingSettings,
                };
            }
        }

        return formData;
    }

    /**
     * Snapshot that can be stored before the current step is valid.
     * Preserves starter template `steps`, `humanAuthn`, and `storage` settings when saving a draft.
     */
    private _prepareDraftData(
        data: any,
        progress: WizardProgress
    ): Partial<Project> & {
        projectFlow: Record<string, unknown>;
        projectFlowType: 'onboarding' | 'humanAuthn';
    } {
        const target = data?.target === 'business' ? 'business' : 'personal';
        const pf = data?.projectFlow || {};
        const flowType: 'onboarding' | 'humanAuthn' =
            pf?.type === 'humanAuthn' ? 'humanAuthn' : 'onboarding';

        const draftFlow: Record<string, unknown> = {
            status: 'draft',
            target,
            type: flowType,
            version: 3,
        };

        if (pf?.steps) {
            draftFlow['steps'] =
                flowType === 'humanAuthn'
                    ? { document: pf.steps.document || 'skip', humanAuthn: 'mandatory' }
                    : pf.steps;
        }
        if (flowType === 'humanAuthn' || pf?.humanAuthn) {
            draftFlow['humanAuthn'] = this._humanAuthnPayload(pf, flowType);
        }
        if (pf?.storage?.provider) {
            draftFlow['storage'] = { provider: pf.storage.provider };
        }

        return {
            allowedCountries: Array.isArray(data?.allowedCountries) ? data.allowedCountries : [],
            branding: data?.branding,
            contactEmail: `${data?.contactEmail ?? ''}`,
            currentStep: progress.currentStep,
            dataProtection: data?.dataProtection,
            defaultLanguage: data?.defaultLanguage || 'en',
            lastStep: progress.lastStep,
            name: draftProjectName(data?.name, this._t('smartEnrollProjects.setup.draft_name')),
            privacyUrl: `${data?.privacyUrl ?? ''}`,
            projectFlow: draftFlow,
            projectFlowType: flowType,
            status: 'draft',
            target,
            termsAndConditionsUrl: `${data?.termsAndConditionsUrl ?? ''}`,
            version: 3,
        };
    }

    // ---------------------------------------------------------------------------
    // Toggle helpers — copied verbatim
    // ---------------------------------------------------------------------------

    private _toggleBusinessControls(businessVerificationStep: boolean | undefined): void {
        const businessFormGroup = this.form.get('projectFlow.business');
        if (!businessFormGroup) return;
        const shouldDisable = !businessVerificationStep;
        this._toggleDocumentGroupControls(businessFormGroup as FormGroup, shouldDisable);
        if (!shouldDisable) {
            this._refreshDocumentTypesValidatorsAfterGroupEnable(businessFormGroup);
        }
    }

    private _toggleDocumentControls(documentStep: string | undefined): void {
        const documentsFormGroup = this.form.get('projectFlow.documents');
        if (!documentsFormGroup) return;
        const shouldSkip = documentStep === 'skip';
        this._toggleDocumentGroupControls(documentsFormGroup as FormGroup, shouldSkip);
        if (!shouldSkip) {
            this._refreshDocumentTypesValidatorsAfterGroupEnable(documentsFormGroup);
        }
    }

    private _toggleLivenessControls(livenessStep: string | undefined): void {
        const livenessFormGroup = this.form.get('projectFlow.liveness');
        if (!livenessFormGroup) return;
        this._toggleLivenessGroupControls(livenessFormGroup as FormGroup, livenessStep === 'skip');
    }

    private _toggleDocumentGroupControls(formGroup: FormGroup, shouldDisable: boolean): void {
        const map: Record<string, any[]> = {
            attemptLimit: [Validators.required, Validators.min(1), Validators.max(5)],
            documentTypes: [SetupFormFactory.validators.documentVerificationTypes()],
            screening: [],
            verificationMethods: [Validators.required],
        };
        Object.keys(map).forEach((key) => {
            const control = formGroup.get(key);
            if (!control) return;
            if (shouldDisable) {
                control.clearValidators();
                control.updateValueAndValidity();
                control.disable();
            } else {
                control.enable();
                control.setValidators(map[key]);
                control.updateValueAndValidity();
            }
        });
        if (shouldDisable) {
            formGroup.clearValidators();
            formGroup.updateValueAndValidity();
            formGroup.disable();
        } else {
            formGroup.enable();
            formGroup.setValidators([SetupFormFactory.validators.documentsScreening()]);
            formGroup.updateValueAndValidity();
        }
    }

    private _toggleIntegrationsControls(source: string | undefined): void {
        if (!source) return;
        const strategyControl = this.form.get('projectFlow.integrations.strategy');
        const apiTestTypeControl = this.form.get('projectFlow.integrations.apiTestType');
        const apiTestValueControl = this.form.get('projectFlow.integrations.apiTestValue');
        const apiUrlControl = this.form.get('projectFlow.integrations.apiUrl');

        if (source !== 'NONE') {
            strategyControl?.setValue('blacklist');
            if (source === 'API') {
                apiTestTypeControl?.setValidators([Validators.required]);
                apiTestValueControl?.setValidators([Validators.required]);
                apiUrlControl?.setValidators([Validators.required, Validators.pattern(STRICT_URL_PATTERN)]);
            } else {
                apiTestTypeControl?.clearValidators();
                apiTestValueControl?.clearValidators();
                apiUrlControl?.clearValidators();
            }
        } else {
            strategyControl?.setValue('none');
            apiTestTypeControl?.clearValidators();
            apiTestValueControl?.clearValidators();
            apiUrlControl?.clearValidators();
        }
        apiUrlControl?.updateValueAndValidity();
        apiTestValueControl?.updateValueAndValidity();
        apiTestTypeControl?.updateValueAndValidity();
        strategyControl?.updateValueAndValidity();
    }

    private _toggleLegalRepresentativeControls(value: string | undefined): void {
        const representativesGroup = this.form.get('projectFlow.representatives');
        if (!representativesGroup) return;

        const map: Record<string, any[]> = {
            documents: [SetupFormFactory.validators.documentsScreening()],
            information: [],
            liveness: [],
            'documents.attemptLimit': [Validators.required],
            'documents.documentTypes': [SetupFormFactory.validators.documentVerificationTypes()],
            'documents.screening': [],
            'documents.verificationMethods': [Validators.required],
            'information.additionalFields': [],
            'information.allowAdditionalFields': [SetupFormFactory.validators.additionalFields()],
            'information.email': [],
            'information.emailGateway': [],
            'information.fullName': [Validators.required],
            'information.fullNameStyle': [Validators.required],
            'information.phone': [],
            'information.phoneGateway': [],
            'information.showPrivacyNotice': [],
            'information.showTermsAndConditions': [],
            'liveness.attemptLimit': [Validators.required],
            'liveness.minScore': [Validators.required, Validators.min(0.52), Validators.max(0.9)],
            'liveness.compareMinScore': [Validators.required, Validators.min(0.6), Validators.max(0.95)],
            'liveness.searchMinScore': [Validators.required, Validators.min(0.7), Validators.max(1)],
            'liveness.searchMode': [Validators.required],
        };
        Object.keys(map).forEach((key) => {
            const control = representativesGroup.get(key);
            if (!control) return;
            if (value === 'skip') {
                control.clearValidators();
                control.updateValueAndValidity();
                control.disable();
            } else {
                control.enable();
                control.setValidators(map[key]);
                control.updateValueAndValidity();
            }
        });
        if (value === 'skip') {
            representativesGroup.updateValueAndValidity();
            representativesGroup.disable();
        } else {
            representativesGroup.enable();
            representativesGroup.updateValueAndValidity();
        }

        if (value !== 'skip') {
            this._refreshDocumentTypesValidatorsAfterGroupEnable(representativesGroup.get('documents'));
        }
    }

    /**
     * After `documentTypes` is re-enabled from a skipped/disabled branch, inactive categories keep
     * template validators attached at creation time unless we strip them explicitly.
     */
    private _refreshDocumentTypesValidatorsAfterGroupEnable(container: AbstractControl | undefined | null): void {
        if (!container) return;
        const group = container as FormGroup;
        const documentTypesCtrl = group.get('documentTypes') as FormArray | null;
        if (!documentTypesCtrl?.length) return;
        this._factory.updateValidatorsForActiveState(documentTypesCtrl);
    }

    private _toggleLivenessGroupControls(livenessGroup: FormGroup, shouldDisable: boolean): void {
        const map: Record<string, any[]> = {
            attemptLimit: [Validators.required],
            minScore: [Validators.required, Validators.min(0.52), Validators.max(0.9)],
            compareMinScore: [Validators.required, Validators.min(0.6), Validators.max(0.95)],
            searchMinScore: [Validators.required, Validators.min(0.7), Validators.max(1)],
            searchMode: [Validators.required],
        };
        Object.keys(map).forEach((key) => {
            const control = livenessGroup.get(key);
            if (!control) return;
            if (shouldDisable) {
                control.clearValidators();
                control.updateValueAndValidity();
                control.disable();
            } else {
                control.enable();
                control.setValidators(map[key]);
                control.updateValueAndValidity();
            }
        });
        const kycTypeControl = livenessGroup.get('kycType');
        kycTypeControl?.setValue('traditional', { emitEvent: false });
        kycTypeControl?.enable({ emitEvent: false });

        if (shouldDisable) {
            livenessGroup.clearValidators();
            livenessGroup.updateValueAndValidity();
            livenessGroup.disable();
        } else {
            livenessGroup.enable();
            livenessGroup.setValidators([Validators.required]);
            livenessGroup.updateValueAndValidity();
        }
    }

    private _triggerFormValidation(): void {
        this.form.updateValueAndValidity({ emitEvent: false });
        this.form.get('projectFlow.signUpForm.allowAdditionalFields')?.updateValueAndValidity({ emitEvent: false });
        this.form.get('projectFlow.signUpForm.additionalFields')?.updateValueAndValidity({ emitEvent: false });
        this.form.get('projectFlow.representatives.information.allowAdditionalFields')?.updateValueAndValidity({ emitEvent: false });
        this.form.get('projectFlow.representatives.information.additionalFields')?.updateValueAndValidity({ emitEvent: false });

        const documentsArray = this.form.get('projectFlow.documents.documentTypes') as FormArray;
        const businessArray = this.form.get('projectFlow.business.documentTypes') as FormArray;
        const representativesArray = this.form.get('projectFlow.representatives.documents.documentTypes') as FormArray;

        if (documentsArray) this._factory.updateValidatorsForActiveState(documentsArray);
        if (businessArray) this._factory.updateValidatorsForActiveState(businessArray);
        if (representativesArray) this._factory.updateValidatorsForActiveState(representativesArray);
    }

    private _markControlTreeState(control: AbstractControl, state: 'dirty' | 'touched'): void {
        if (state === 'dirty') {
            control.markAsDirty({ onlySelf: true });
        } else {
            control.markAsTouched({ onlySelf: true });
        }
        if (control instanceof FormGroup) {
            Object.values(control.controls).forEach((c) => this._markControlTreeState(c, state));
            return;
        }
        if (control instanceof FormArray) {
            control.controls.forEach((c) => this._markControlTreeState(c, state));
        }
    }

    private _updateFormValidationKeys(_target?: string): void {
        this.formKeys = this._setup.personalTargetFormKeys;
    }

    // ---------------------------------------------------------------------------
    // Public API used by the template
    // ---------------------------------------------------------------------------

    isFormValidForStep = (stepIndex: number): boolean => {
        if (!this.form) return false;
        const keys = this.formKeys?.[stepIndex];
        if (!keys) return false;

        const flowType = this.form.get('projectFlow.type')?.value;
        const humanAuthnEnabled =
            flowType === 'humanAuthn' || Boolean(this.form.get('projectFlow.humanAuthn.enabled')?.value);

        const isSkippableStep = keys[0].includes('projectFlow.steps') && this.form.get(keys[0])?.value === 'skip';
        if (isSkippableStep) {
            if (keys[0] === 'projectFlow.steps.liveness') {
                if (humanAuthnEnabled) return false;
                const humanAuthnAndStorageKeys = keys.filter(
                    (key) =>
                        key.startsWith('projectFlow.humanAuthn.') ||
                        key.startsWith('projectFlow.storage.')
                );
                return humanAuthnAndStorageKeys.every((key) => !this.form.get(key)?.invalid);
            }
            return true;
        }

        const allValid = keys.every((key) => {
            if (this._DEBUG && this.form.get(key)?.invalid) {
                // eslint-disable-next-line no-console
                console.log(key, this.form.get(key)?.invalid, this.form.get(key)?.errors, this.form.get(key)?.value);
            }
            return !this.form.get(key)?.invalid;
        });
        if (!allValid) return false;

        if (stepIndex === 1) {
            const signUpFormGroup = this.form.get('projectFlow.signUpForm');
            if (signUpFormGroup && signUpFormGroup.invalid) return false;
        }

        return true;
    };

    confirmNavigation(): MatDialogRef<SmartAccessLeaveDialogComponent, SmartAccessLeaveAction> {
        return this._dialog.open(SmartAccessLeaveDialogComponent, {
            autoFocus: 'dialog',
            data: { i18nPrefix: 'smartEnrollProjects.setup.leave' },
            maxWidth: '96vw',
            panelClass: 'smart-access-leave-dialog-panel',
            width: 'min(920px, calc(100vw - 1.5rem))',
        });
    }

    savedLastStep(): number {
        const fromProject = Number(this.project?.lastStep ?? 0);
        const fromForm = Number(this.form?.get('lastStep')?.value ?? 0);
        const projectStep = Number.isFinite(fromProject) ? fromProject : 0;
        const formStep = Number.isFinite(fromForm) ? fromForm : 0;
        return Math.max(projectStep, formStep);
    }

    /** Keeps the in-memory project and form aligned with the step just stored. */
    rememberWizardProgress(progress: WizardProgress, status?: Project['status']): void {
        this.project = {
            ...this.project,
            currentStep: progress.currentStep,
            lastStep: progress.lastStep,
            ...(status ? { status } : {}),
        } as Project;
        this.form?.get('currentStep')?.setValue(progress.currentStep, { emitEvent: false });
        this.form?.get('lastStep')?.setValue(progress.lastStep, { emitEvent: false });
    }

    saveDraft(progress: WizardProgress): Observable<{ data: Project }> {
        if (this.saving() || !this.form) return of();
        this.saving.set(true);
        this.billingError.set(null);
        const formValue = this.form.getRawValue ? this.form.getRawValue() : this.form.value;
        const preparedData = this._prepareDraftData(formValue, progress);
        const observable = this.project?._id
            ? this._setup.updateProject(this.project._id, preparedData)
            : this._setup.createProject(preparedData);
        return observable.pipe(
            catchError((err) => {
                this._handleBillingError(err);
                return throwError(() => err);
            })
        );
    }

    nextStep(): void {
        if (!this.isFormValidForStep(this.stepIndex)) return;

        if (this.stepIndex === 2) {
            const documentStepValue = this.form.get('projectFlow.steps.document')?.value;
            const isDocumentSkipped = documentStepValue === 'skip';
            if (isDocumentSkipped && !this.isHumanIdBiometricPreset()) {
                this._showDocumentVerificationConfirmationBeforeNext();
                return;
            }
        }

        const isLast = this.stepIndex === this.steps.length - 1;
        if (isLast) {
            this._router.navigate(['/smart-enroll/projects', this.projectId]);
        } else {
            this._router.navigate(['/smart-enroll/projects', this.projectId, 'setup', this.stepIndex + 1]);
        }
    }

    previousStep(): void {
        if (this.stepIndex === 0) {
            this.returnToProjects();
            return;
        }
        this._router.navigate(['/smart-enroll/projects', this.projectId, 'setup', this.stepIndex - 1]);
    }

    saveProject(progress?: WizardProgress): Observable<{ data: Project }> {
        if (this.saving() || !this.isFormValidForStep(this.stepIndex)) return of();
        this.saving.set(true);
        this.billingError.set(null);

        const formValue = this.form.getRawValue ? this.form.getRawValue() : this.form.value;
        const flowType: 'onboarding' | 'humanAuthn' =
            formValue?.projectFlow?.type === 'humanAuthn' ? 'humanAuthn' : 'onboarding';
        const preparedData = {
            ...this._prepareProjectFlowData(formValue),
            projectFlowType: flowType,
            ...(progress ? { currentStep: progress.currentStep, lastStep: progress.lastStep } : {}),
        };

        const observable = this.project?._id
            ? this._setup.updateProject(this.project._id, preparedData)
            : this._setup.createProject(preparedData);

        return observable.pipe(
            catchError((err) => {
                this._handleBillingError(err);
                return throwError(() => err);
            })
        );
    }

    previewProject(): void {
        if (this.projectId === 'new') return;
        if (!Object.keys(this.formKeys).every((idx) => this.isFormValidForStep(Number(idx)))) {
            this._snack.open(this._t('smartEnrollProjects.setup.setup_invalid'), this._t('close'), { duration: 3000 });
            return;
        }
        const origin = window.location.origin;
        const baseUrl =
            (environment as any).production && (environment as any).kycBaseUrl
                ? (environment as any).kycBaseUrl
                : (environment as any).sandBoxKYCBaseUrl || (environment as any).kycBaseUrl || `${origin}`;
        const rawFlow = this.form.get('projectFlow')?.getRawValue?.() || this.form.get('projectFlow')?.value;
        const url = `${baseUrl}/${enrollmentSegment(flowEnrollmentClient(rawFlow))}/${this.projectId}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    }

    returnToProjects(): void {
        this._router.navigate(['/smart-enroll/projects']);
    }

    /**
     * Applies {@link patchSmartEnrollSetupDevSample} and re-syncs validators (documents/liveness skipped).
     */
    fillDevSampleWizard(): void {
        if (!this.devQuickFillEnabled || this.projectId !== 'new' || !this.form) return;
        if (this.loading() || this.saving()) return;

        const allowedCountryPool = this._countryService.ipCountries.map((c) => c.country).filter((c) => c !== 'All');
        patchSmartEnrollSetupDevSample(this.form, { redirectOrigin: environment.thisUrl, allowedCountryPool });

        const biz = this.form.get('projectFlow.steps.businessVerification')?.value as boolean | undefined;
        const documentStep = this.form.get('projectFlow.steps.document')?.value as string | undefined;
        const livenessStep = this.form.get('projectFlow.steps.liveness')?.value as string | undefined;
        const legalRep = this.form.get('projectFlow.steps.legalRepresentative')?.value as string | undefined;
        const intSource = this.form.get('projectFlow.integrations.source')?.value as string | undefined;

        this._updateFormValidationKeys(String(this.form.get('target')?.value || 'personal'));
        this._toggleBusinessControls(biz);
        this._toggleDocumentControls(documentStep);
        this._toggleLivenessControls(livenessStep);
        this._toggleLegalRepresentativeControls(legalRep);
        this._toggleIntegrationsControls(intSource);

        this._markControlTreeState(this.form, 'dirty');
        this._markControlTreeState(this.form, 'touched');
        this._triggerFormValidation();
        this._snack.open(this._t('smartEnrollProjects.setup.dev_quick_fill_applied'), this._t('close'), { duration: 3500 });
        this._cdr.markForCheck();
    }

    updateProjectId(newProjectId: string): void {
        this.projectId = newProjectId;
        if (this.project) this.project._id = newProjectId;
        this._setup.projectId = newProjectId;
    }

    closePreview(): void {
        this.isPreviewExpanded = false;
    }
    togglePreview(): void {
        this.isPreviewExpanded = !this.isPreviewExpanded;
    }

    /** Allow the host template to read the current target without poking the form group. */
    get currentTarget(): 'personal' {
        return 'personal';
    }

    /** FormGroup for the sign-up form step (mirrors the sub-tree the child expects). */
    signUpFormGroup(): FormGroup {
        return this.form.get('projectFlow.signUpForm') as FormGroup;
    }

    /** FormGroup for the documents step (personal target → documents). */
    documentsFormGroup(): FormGroup {
        return this.form.get('projectFlow.documents') as FormGroup;
    }

    /** Step control name passed to the documents step. */
    documentsStepFormControlName(): 'document' {
        return 'document';
    }

    /** FormGroup for the liveness step (only used by personal target on step 3). */
    livenessFormGroup(): FormGroup {
        return this.form.get('projectFlow.liveness') as FormGroup;
    }

    /** Live branding value for the preview pane. */
    brandingValue(): any {
        return this.form?.get('branding')?.value;
    }

    /** Preview views to render for the current step (empty array hides the pane). */
    previewViews(): PreviewView[] {
        const views = this._setup.personalPreviewViews[this.stepIndex] ?? [];
        const docSkipped = this.form?.get('projectFlow.steps.document')?.value === 'skip';
        if (this.stepIndex === 0) {
            return docSkipped ? ['liveness', 'human-id-result'] : ['signup'];
        }
        if (!docSkipped) return views;
        if (this.stepIndex === 2) {
            return ['liveness', 'liveness-result'];
        }
        return views.filter(
            (v) => v !== 'document-scan' && v !== 'document-upload' && v !== 'document-result'
        );
    }

    /** Dynamic preview flavor: `'humanAuthn'` when HumanID is enabled or editing a legacy HumanAuthn flow. */
    previewFlavor(): 'enroll' | 'humanAuthn' {
        const flowType = this.form?.get('projectFlow.type')?.value;
        const humanAuthnEnabled = Boolean(this.form?.get('projectFlow.humanAuthn.enabled')?.value);
        return flowType === 'humanAuthn' || humanAuthnEnabled ? 'humanAuthn' : 'enroll';
    }

    /** True when the Step 0 starter template picker should be rendered (new projects or editable onboarding flows). */
    get showStarterTemplatePicker(): boolean {
        return this.form?.get('projectFlow.type')?.value !== 'humanAuthn';
    }

    /** Applies a Step 0 starter template (`kyc_human_id` vs `human_id_biometric`) and refreshes step validators. */
    selectStarterTemplate(template: SmartEnrollStarterTemplate): void {
        if (!this.form || !this.showStarterTemplatePicker) return;
        this._factory.applyStarterTemplatePreset(this.form, template);
        this.selectedStarterTemplate.set(template);

        const documentStep = this.form.get('projectFlow.steps.document')?.value as string | undefined;
        const livenessStep = this.form.get('projectFlow.steps.liveness')?.value as string | undefined;
        this._toggleDocumentControls(documentStep);
        this._toggleLivenessControls(livenessStep);
        this._syncPublicDataKeys();
        this._triggerFormValidation();
        this._cdr.markForCheck();
    }

    isHumanIdBiometricPreset(): boolean {
        return this._factory.resolveStarterTemplate(this.form) === 'human_id_biometric';
    }

    private _availablePublicDataKeys(flow: any): string[] {
        const keys: string[] = [];
        if (flow?.signUpForm?.fullName !== false) keys.push('fullName');
        if (flow?.signUpForm?.email) keys.push('email');
        if (flow?.signUpForm?.phone) keys.push('phone');
        if (flow?.steps?.document && flow.steps.document !== 'skip') keys.push('documentNumber');
        return keys;
    }

    private _syncPublicDataKeys(): void {
        if (!this.form) return;
        const available = this._availablePublicDataKeys(this.form.get('projectFlow')?.value);
        const control = this.form.get('projectFlow.humanAuthn.publicDataKeys');
        const current = Array.isArray(control?.value) ? control!.value : [];
        const added = available.filter((key) => !this._publicDataSeenKeys.has(key));
        available.forEach((key) => this._publicDataSeenKeys.add(key));
        const next = [...new Set([...current.filter((key: string) => available.includes(key)), ...added])];
        if (JSON.stringify(next) !== JSON.stringify(current)) {
            control?.setValue(next, { emitEvent: false });
        }
    }

    private _humanAuthnPayload(
        projectFlow: any,
        flowType: 'onboarding' | 'humanAuthn' = 'onboarding'
    ): Record<string, unknown> {
        const humanAuthn = projectFlow?.humanAuthn || {};
        const mode = humanAuthn.mode === 'active_user' ? 'active_user' : 'standard';
        const enabled = flowType === 'humanAuthn' ? true : Boolean(humanAuthn.enabled);
        const livenessStep = projectFlow?.steps?.liveness;
        const livenessRequiredByStep =
            flowType === 'onboarding' &&
            (livenessStep === 'optional' || livenessStep === 'mandatory');
        const livenessCompareScore =
            flowType === 'onboarding' && livenessStep !== 'skip'
                ? (projectFlow?.liveness?.compareMinScore ??
                    this.form?.get('projectFlow.liveness.compareMinScore')?.value)
                : undefined;
        const compareMinScore =
            typeof livenessCompareScore === 'number' && !Number.isNaN(livenessCompareScore)
                ? livenessCompareScore
                : (humanAuthn.compareMinScore ?? 0.75);
        const available = this._availablePublicDataKeys(projectFlow);
        const defaultPublicKeys = ['fullName', 'email', 'phone', 'documentNumber'];
        const selectedKeys = Array.isArray(humanAuthn.publicDataKeys)
            ? humanAuthn.publicDataKeys
            : defaultPublicKeys;
        const filteredKeys = available.filter((key) => selectedKeys.includes(key));

        return {
            ...(flowType === 'onboarding' ? { enabled } : {}),
            mode,
            livenessAtCreation: livenessRequiredByStep
                ? true
                : humanAuthn.livenessAtCreation !== false,
            outputFormat: humanAuthn.outputFormat === 'qrCode' ? 'qrCode' : 'string',
            tolerance: humanAuthn.tolerance || (mode === 'active_user' ? 'HARDENED' : 'REGULAR'),
            compareMinScore,
            verifierKey: `${humanAuthn.verifierKey || ''}`.trim(),
            publicDataKeys: filteredKeys.length ? filteredKeys : available,
        };
    }

    private _handleBillingError(err: unknown): void {
        const parsed = extractBillingGuardError(err);
        if (parsed) {
            this.billingError.set(parsed);
            this._cdr.markForCheck();
        }
    }

    private _showDocumentVerificationConfirmationBeforeNext(): void {
        const dialogRef = this._confirm.open({
            title: this._t('smartEnrollProjects.setup.documents.confirm_skip_title'),
            message: this._t('smartEnrollProjects.setup.documents.confirm_skip_message'),
            actions: {
                confirm: {
                    show: true,
                    label: this._t('smartEnrollProjects.setup.documents.confirm_skip_yes'),
                    color: 'warn',
                },
                cancel: { show: true, label: this._t('smartEnrollProjects.setup.documents.confirm_skip_back') },
            },
        });

        dialogRef.afterClosed().subscribe((result) => {
            if (result === 'confirmed') {
                const isLast = this.stepIndex === this.steps.length - 1;
                if (isLast) {
                    this._router.navigate(['/smart-enroll/projects', this.projectId]);
                } else {
                    this._router.navigate(['/smart-enroll/projects', this.projectId, 'setup', this.stepIndex + 1]);
                }
            }
        });
    }

    private _t(key: string, params?: Record<string, unknown>): string {
        return this._transloco.translate(key, params) ?? key;
    }
}
