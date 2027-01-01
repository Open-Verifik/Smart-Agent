import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    OnDestroy,
    OnInit,
    ViewChild,
    inject,
    signal,
} from '@angular/core';
import {
    AbstractControl,
    FormArray,
    FormBuilder,
    FormControl,
    FormGroup,
    ReactiveFormsModule,
    ValidatorFn,
    Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { CountryService } from 'app/core/services/country.service';
import {
    ADDRESS_PATTERN,
    CITY_NAME_PATTERN,
    PERSON_NAME_PATTERN,
    STRICT_URL_PATTERN,
} from 'app/shared/validators/validation-patterns';
import { environment } from 'environments/environment';
import {
    Observable,
    Subject,
    catchError,
    finalize,
    of,
    map,
    switchMap,
    takeUntil,
    throwError,
} from 'rxjs';

import { SetupUserInterfaceComponent } from '../../../smart-enroll/projects/setup/steps/user-interface/user-interface.component';
import { SmartEnrollProjectsService } from '../../../smart-enroll/projects/smart-enroll-projects.service';
import {
    isHumanIdSourceBlocking,
    normalizeLinkedProjects,
    pickHumanIdSourceId,
    resolveHumanIdSourceState,
    toHumanIdSourceOptions,
    withHumanIdSource,
    type HumanIdSourceOption,
    type HumanIdSourceState,
} from '../human-id-source.util';
import { normalizeProjectFlows } from '../login-flow.util';
import { normalizeHumanIdBilling } from '../smart-access-billing.util';
import { SmartAccessProjectsService } from '../smart-access-projects.service';
import type { LinkedProjectMeta, SmartAccessLinkedProject, SmartAccessSecurity } from '../smart-access-projects.types';
import type { AccessProjectLike, SmartAccessSetupFlow } from '../smart-access-setup.service';
import { SmartAccessSetupService } from '../smart-access-setup.service';
import { savedBackgroundOf } from 'app/shared/backdrop/backdrop';
import { PhoneStepsComponent } from 'app/shared/phone-steps/phone-steps.component';
import { doorPalette } from './preview/door-palette.util';
import { AccessSignInDesignComponent, SIGN_IN_DESIGN_KEYS } from './access-sign-in-design.component';
import { FollowWindowDirective } from 'app/modules/smart-enroll/projects/setup/preview/follow-window.directive';
import { AccessSignInPreviewComponent } from './preview/access-sign-in-preview.component';
import {
    SmartAccessLeaveDialogComponent,
    type SmartAccessLeaveAction,
} from './leave-dialog/smart-access-leave-dialog.component';
import { patchSmartAccessSetupDevSample } from './smart-access-setup-dev-sample.util';
import {
    buildSmartAccessDraftPayload,
    type WizardProgress,
} from './smart-access-setup-draft.util';
import { AccessBasicSetupStepComponent } from './steps/access-basic-setup-step.component';
import { AccessLoginMethodsStepComponent } from './steps/access-login-methods-step.component';
import { AccessWhitelistStepComponent } from './steps/access-whitelist-step.component';
import { PROJECT_NOT_IN_ACCOUNT_KEY, openableProject } from 'app/core/projects/openable-project.util';

/** Step-local form control paths validated before save/navigate. */
const BASIC_KEYS = [
    'name',
    'allowedCountries',
    'contactEmail',
    'defaultLanguage',
    'privacyUrl',
    'termsAndConditionsUrl',
    'dataProtection.name',
    'dataProtection.email',
    'dataProtection.address',
    'dataProtection.city',
    'dataProtection.country',
    'dataProtection.postalCode',
];

/** Login-methods step: primitive toggles nested under loginSettings only. */
const LOGIN_SETTINGS_PREFIX = 'projectFlow.loginSettings';

const LOGIN_SETTINGS_KEYS = [
    `${LOGIN_SETTINGS_PREFIX}.email`,
    `${LOGIN_SETTINGS_PREFIX}.magicLink`,
    `${LOGIN_SETTINGS_PREFIX}.magicLinkTtlSeconds`,
    `${LOGIN_SETTINGS_PREFIX}.magicLinkSameBrowser`,
    `${LOGIN_SETTINGS_PREFIX}.mfaPolicy`,
    `${LOGIN_SETTINGS_PREFIX}.mfaIssuer`,
    `${LOGIN_SETTINGS_PREFIX}.phone`,
    `${LOGIN_SETTINGS_PREFIX}.phoneGateway`,
    `${LOGIN_SETTINGS_PREFIX}.faceLiveness`,
    `${LOGIN_SETTINGS_PREFIX}.showFaceLivenessRecommendation`,
    `${LOGIN_SETTINGS_PREFIX}.allowPasskeys`,
    `${LOGIN_SETTINGS_PREFIX}.allowDirectHumanIdInput`,
    `${LOGIN_SETTINGS_PREFIX}.humanId`,
    `${LOGIN_SETTINGS_PREFIX}.humanIdBilling`,
    `${LOGIN_SETTINGS_PREFIX}.searchMode`,
    `${LOGIN_SETTINGS_PREFIX}.livenessMinScore`,
    `${LOGIN_SETTINGS_PREFIX}.searchMinScore`,
];

/** At least one auth method enabled; phone requires a real gateway. */
const loginSettingsGroupValidator: ValidatorFn = (control) => {
    const g = control as FormGroup;
    if (!g?.controls) return null;
    const email = !!g.get('email')?.value;
    const magicLink = !!g.get('magicLink')?.value;
    const phone = !!g.get('phone')?.value;
    const faceLiveness = !!g.get('faceLiveness')?.value;
    const allowPasskeys = !!g.get('allowPasskeys')?.value;
    const humanId = !!g.get('humanId')?.value;
    const phoneGateway = `${g.get('phoneGateway')?.value ?? ''}`;
    const errors: Record<string, boolean> = {};
    if (!email && !magicLink && !phone && !faceLiveness && !allowPasskeys && !humanId)
        errors['atLeastOneMethod'] = true;
    if (phone && !['whatsapp', 'sms', 'both'].includes(phoneGateway))
        errors['phoneGatewayRequired'] = true;
    return Object.keys(errors).length ? errors : null;
};

const CONNECT_KEYS = [
    'projectFlow.integrations.redirectUrl',
    'projectFlow.integrations.webhook',
    'projectFlow.oauth.redirectUris',
    'projectFlow.security.source',
    'projectFlow.security.strategy',
    'projectFlow.security.apiUrl',
    'projectFlow.security.apiTestType',
    'projectFlow.security.apiTestValue',
];

const BRANDING_KEYS = [
    'branding.backgroundColor',
    'branding.buttonColor',
    'branding.buttonTextColor',
    'branding.logo',
    'branding.imageBackgroundColor',
    'branding.image',
    'branding.titleColor',
    'branding.textColor',
];

const optionalStrictUrlValidator: ValidatorFn = (control) => {
    const raw = `${control?.value ?? ''}`.trim();
    if (!raw) return null;
    return STRICT_URL_PATTERN.test(raw) ? null : { strictUrl: true };
};

const optionalUriArrayValidator: ValidatorFn = (control) => {
    const value = control?.value;
    if (!Array.isArray(value) || value.length === 0) return null;
    const invalid = value.some((item) => {
        const raw = `${item ?? ''}`.trim();
        if (!raw) return false;
        try {
            new URL(raw);
            return false;
        } catch {
            return true;
        }
    });
    return invalid ? { invalidRedirectUris: true } : null;
};

const DEFAULT_SMART_ACCESS_REDIRECT = '';

@Component({
    selector: 'smart-access-setup-host',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        RouterModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
        MatSnackBarModule,
        TranslocoModule,
        PhoneStepsComponent,
        AccessBasicSetupStepComponent,
        AccessLoginMethodsStepComponent,
        AccessWhitelistStepComponent,
        SetupUserInterfaceComponent,
        AccessSignInDesignComponent,
        AccessSignInPreviewComponent,
        FollowWindowDirective,
    ],
    templateUrl: './smart-access-setup-host.component.html',
    styleUrls: ['./smart-access-setup-host.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SmartAccessSetupHostComponent implements OnInit, OnDestroy {
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _fb = inject(FormBuilder);
    private _setup = inject(SmartAccessSetupService);
    private _projects = inject(SmartAccessProjectsService);
    private _enrollProjects = inject(SmartEnrollProjectsService);
    private _cdr = inject(ChangeDetectorRef);
    private _dialog = inject(MatDialog);
    private _transloco = inject(TranslocoService);
    private _snack = inject(MatSnackBar);
    private _countryService = inject(CountryService);

    private _unsub$ = new Subject<void>();

    /** Reference to the whitelist step when it is rendered (step 2 only). */
    @ViewChild(AccessWhitelistStepComponent)
    private _whitelistStep?: AccessWhitelistStepComponent;

    /** Login flow `_id` for shell row (from form or hydrated project). */
    get loginFlowShellId(): string {
        const fromForm = `${this.form?.get('projectFlow')?.get('_id')?.value ?? ''}`.trim();
        if (fromForm) return fromForm;
        const rawFlows = this.project?.projectFlows as unknown;
        if (typeof rawFlows === 'string') return rawFlows.trim();
        const flows = normalizeProjectFlows(rawFlows);
        const fromProject =
            `${flows.find((f) => f.type === 'login')?._id ?? ''}`.trim();
        return fromProject;
    }

    form!: FormGroup;
    readonly stepTitles = signal<string[]>([
        'smartAccessProjects.setup.steps.basic',
        'smartAccessProjects.setup.steps.login_methods',
        'smartAccessProjects.setup.steps.connect',
        'smartAccessProjects.setup.steps.customize',
    ]);

    /** Sample fill for `/new/setup`; never shown when `production` is true. */
    readonly devQuickFillEnabled = !environment.production;

    loading = signal(true);
    saving = signal(false);

    /** SmartEnroll projects for people: the projects that can issue the HumanIDs this project accepts. */
    readonly humanIdSources = signal<HumanIdSourceOption[]>([]);
    readonly humanIdSourcesLoading = signal(false);
    readonly humanIdSourcesLoaded = signal(false);

    projectId = '';
    /** Shared list of people a new project starts with; empty for its own. */
    sharedList = '';
    stepIndex = 0;
    project: AccessProjectLike = {} as AccessProjectLike;

    get stepsLength(): number {
        return 4;
    }

    get canNavigate(): boolean {
        return !this.loading() && !this.saving();
    }

    ngOnInit(): void {
        this._route.params.pipe(takeUntil(this._unsub$)).subscribe((params) => {
            const id = params['projectId'] || 'new';
            const step = params['step'] ?? '0';
            this.projectId = id;
            this.stepIndex = Number(step) || 0;
            this._setup.projectIdObs = id;
            this._setup.stepIndexObs = this.stepIndex;
            this._cdr.markForCheck();
        });

        const idSnap = this._route.snapshot.params['projectId'] || 'new';
        const stepSnap = this._route.snapshot.params['step'] ?? '0';
        this.projectId = idSnap;
        this.stepIndex = Number(stepSnap) || 0;

        this.loadHumanIdSources();

        if (idSnap !== 'new') {
            this._loadProject(idSnap);
        } else {
            const shell = this._setup.getDefaultProjectShell();
            this.project = shell as AccessProjectLike;
            this._initForm();
            this.loading.set(false);
            this._cdr.markForCheck();
        }
    }

    ngOnDestroy(): void {
        this._unsub$.next();
        this._unsub$.complete();
    }

    isFormValidForStep = (idx: number): boolean => {
        if (!this.form) return false;
        if (idx === 0) return BASIC_KEYS.every((k) => !this.form.get(k)?.invalid);
        if (idx === 1) {
            const fieldsOk = LOGIN_SETTINGS_KEYS.every((k) => !this.form.get(k)?.invalid);
            const group = this.form.get(LOGIN_SETTINGS_PREFIX);
            return fieldsOk && !group?.errors && !this.humanIdSourceBlocked;
        }
        if (idx === 2) return this._connectStepValid();
        // The last step is where the project goes live: not with HumanID sign-in on and no project issuing HumanIDs.
        if (idx === 3) return BRANDING_KEYS.every((k) => !this.form.get(k)?.invalid) && !this.humanIdSourceBlocked;
        return false;
    };

    /** Loads the SmartEnroll projects that can issue HumanIDs. Also used to refresh after one was created or changed. */
    loadHumanIdSources(): void {
        if (this.humanIdSourcesLoading()) return;
        this.humanIdSourcesLoading.set(true);
        this._enrollProjects
            .listProjects()
            .pipe(
                takeUntil(this._unsub$),
                finalize(() => {
                    this.humanIdSourcesLoading.set(false);
                    this._cdr.markForCheck();
                })
            )
            .subscribe({
                next: (projects) => {
                    this.humanIdSources.set(toHumanIdSourceOptions(projects));
                    this.humanIdSourcesLoaded.set(true);
                },
                error: () => this.humanIdSourcesLoaded.set(false),
            });
    }

    get linkedProjects(): SmartAccessLinkedProject[] {
        return normalizeLinkedProjects(this.form?.get('projectFlow.security.linkedProjects')?.value);
    }

    /** The linked SmartEnroll project that issues the HumanIDs, if one is chosen. */
    get humanIdSourceId(): string | null {
        const flow = this._loginFlow(this.project) as { linkedProjectsMeta?: LinkedProjectMeta[] } | undefined;
        return pickHumanIdSourceId(this.linkedProjects, this.humanIdSources(), flow?.linkedProjectsMeta);
    }

    get humanIdSourceState(): HumanIdSourceState {
        return resolveHumanIdSourceState(
            !!this.form?.get(`${LOGIN_SETTINGS_PREFIX}.humanId`)?.value,
            this.humanIdSourceId,
            this.humanIdSources(),
            this.humanIdSourcesLoaded()
        );
    }

    get humanIdSourceBlocked(): boolean {
        return isHumanIdSourceBlocking(this.humanIdSourceState);
    }

    /** Links the chosen SmartEnroll project as the issuer of this project's HumanIDs. */
    selectHumanIdSource(projectId: string | null): void {
        const control = this.form?.get('projectFlow.security.linkedProjects');
        if (!control || !this.canNavigate) return;
        control.setValue(withHumanIdSource(this.linkedProjects, this.humanIdSourceId, projectId));
        control.markAsDirty();
        this._cdr.markForCheck();
    }

    confirmNavigation(): MatDialogRef<SmartAccessLeaveDialogComponent, SmartAccessLeaveAction> {
        return this._dialog.open(SmartAccessLeaveDialogComponent, {
            autoFocus: 'dialog',
            panelClass: 'smart-access-leave-dialog-panel',
            width: 'min(920px, calc(100vw - 1.5rem))',
            maxWidth: '96vw',
        });
    }

    savedLastStep(): number {
        const value = Number(this.project?.lastStep ?? 0);
        return Number.isFinite(value) ? value : 0;
    }

    /** Keeps in-memory progress aligned with the payload just stored. */
    rememberWizardProgress(progress: WizardProgress, status?: string): void {
        const normalizedFlows = normalizeProjectFlows(this.project?.projectFlows);
        const updatedFlows =
            status === 'active' && normalizedFlows.length
                ? normalizedFlows.map((f) =>
                      f.type === 'login' && (!f.status || f.status === 'draft') ? { ...f, status: 'active' } : f
                  )
                : normalizedFlows;

        this.project = {
            ...this.project,
            currentStep: progress.currentStep,
            lastStep: progress.lastStep,
            ...(normalizedFlows.length ? { projectFlows: updatedFlows } : {}),
            ...(status ? { status } : {}),
        };

        if (status === 'active' && this.form?.get('projectFlow.status')?.value === 'draft') {
            this.form.get('projectFlow')?.patchValue({ status: 'active' }, { emitEvent: false });
        }
    }

    saveProject(progress?: WizardProgress): Observable<{ data: AccessProjectLike }> {
        if (this.saving() || !this.isFormValidForStep(this.stepIndex)) return of();
        this.saving.set(true);
        return this._persistProject(this._buildPayload(progress));
    }

    /**
     * Stores the fields entered so far without requiring the current step to be valid.
     * The project and its login flow stay in draft.
     */
    saveDraft(progress: WizardProgress): Observable<{ data: AccessProjectLike }> {
        if (this.saving() || !this.form) return of();
        this.saving.set(true);
        const raw = this.form.getRawValue() as Record<string, unknown>;
        const body = buildSmartAccessDraftPayload(
            raw,
            progress,
            this._t('smartAccessProjects.setup.draft_name')
        );
        return this._persistProject(body);
    }

    /**
     * Persists a v3 project body. On the connect step, a pending CSV whitelist
     * is written with the same v2 call the valid-step save already uses.
     */
    private _persistProject(body: Record<string, unknown>): Observable<{ data: AccessProjectLike }> {
        const projectId = `${this.project?._id ?? ''}`.trim();
        const v3Call = projectId
            ? this._setup.updateProject(projectId, body as Partial<AccessProjectLike> & { projectFlowType?: 'login' })
            : this._setup
                  .createProject(body as Partial<AccessProjectLike> & { projectFlowType?: 'login' })
                  .pipe(switchMap((created) => this._useSharedList(created)));
        return this._withPendingWhitelist(v3Call);
    }

    /** The project exists by now, so a list that can't be used leaves it with its own and says so. */
    private _useSharedList(created: { data: AccessProjectLike }): Observable<{ data: AccessProjectLike }> {
        const list = this.sharedList;
        const id = `${created?.data?._id ?? ''}`;
        if (!list || !id) return of(created);

        this.sharedList = '';
        return this._projects.addToDirectory(list, id).pipe(
            map(() => created),
            catchError(() => {
                this._snack.open(this._t('smartAccessPeople.setup.not_added'), this._t('close'), { duration: 8000 });
                return of(created);
            })
        );
    }

    private _withPendingWhitelist(
        v3Call: Observable<{ data: AccessProjectLike }>
    ): Observable<{ data: AccessProjectLike }> {
        const pending = this.stepIndex === 2 ? (this._whitelistStep?.pendingCsvPayload ?? null) : null;
        const flowId = this.loginFlowShellId;
        if (!pending || pending.whiteList.length === 0 || !flowId) {
            return v3Call.pipe(
                finalize(() => this.saving.set(false)),
                catchError((err) => throwError(() => err))
            );
        }

        const pf = (this.form.getRawValue() as Record<string, unknown>)['projectFlow'] as Record<string, unknown>;
        const security = (pf?.['security'] ?? {}) as Record<string, unknown>;
        const integrations = (pf?.['integrations'] ?? {}) as Record<string, unknown>;
        return v3Call.pipe(
            switchMap((v3Res) => {
                const v2Payload: Record<string, unknown> = {
                    security: { strategy: 'whitelist', source: 'CSV', ...security },
                    webhook: integrations['webhook'] ?? null,
                    redirectUrl: integrations['redirectUrl'] ?? '',
                    whiteList: pending.whiteList,
                    replaceList: pending.replaceList,
                };
                return this._projects.updateProjectFlow(flowId, v2Payload).pipe(switchMap(() => of(v3Res)));
            }),
            finalize(() => {
                this.saving.set(false);
                if (this._whitelistStep) {
                    this._whitelistStep.pendingCsvPayload = null;
                    this._whitelistStep['_loadWhitelist']();
                }
            }),
            catchError((err) => throwError(() => err))
        );
    }

    assignProjectAfterCreate(id: string, hydrated?: AccessProjectLike | null): void {
        this.projectId = id;
        if (this.project) this.project._id = id;
        if (hydrated) {
            const rawFlows = (hydrated as unknown as { projectFlows?: unknown }).projectFlows;
            const normalizedFlows = normalizeProjectFlows(rawFlows);
            this.project = {
                ...hydrated,
                ...(normalizedFlows.length ? { projectFlows: normalizedFlows } : {}),
            };
            const login = normalizedFlows.find((f) => f.type === 'login');
            const fid =
                `${login?._id ?? (typeof rawFlows === 'string' ? rawFlows : '')}`.trim();
            if (fid && this.form)
                this.form.get('projectFlow')?.patchValue({ _id: fid }, { emitEvent: false });
        }
        this._setup.projectIdObs = id;
    }

    returnToProjects(): void {
        this._router.navigate(['/smart-access/projects']);
    }

    /** Null on the classic page, which has its own looks and colors. */
    get doorColors(): Record<string, string> | null {
        if (this.signInSettings.get('signInDesign')?.value !== 'door') return null;

        return doorPalette(this.brandingValue()?.buttonColor);
    }

    get signInSettings(): FormGroup {
        return this.form.get(LOGIN_SETTINGS_PREFIX) as FormGroup;
    }

    /** Live branding object fed to the side preview. */
    brandingValue(): AccessProjectLike['branding'] {
        return this.form?.get('branding')?.value as AccessProjectLike['branding'];
    }

    /** Whether to mount the live sign-in preview aside for the current step. */
    showPreviewForStep(): boolean {
        return true;
    }

    previewProject(): void {
        const baseRaw =
            environment.production && environment.kycBaseUrl
                ? environment.kycBaseUrl
                : ((environment as { sandBoxKYCBaseUrl?: string }).sandBoxKYCBaseUrl ??
                  environment.kycBaseUrl ??
                  '');
        const baseUrl = `${baseRaw}`.replace(/\/+$/, '');
        if (!baseUrl || this.projectId === 'new') return;
        const isDoor = this.form?.get(`${LOGIN_SETTINGS_PREFIX}.signInDesign`)?.value === 'door';
        const style = isDoor ? 'door' : `${this.form?.get('projectFlow.onboardingSettings.verifyStyle')?.value ?? ''}`.trim();
        const query = style ? `?style=${encodeURIComponent(style)}` : '';
        window.open(`${baseUrl}/sign-in/${this.projectId}${query}`, '_blank', 'noopener,noreferrer');
    }

    previousStep(): void {
        if (this.stepIndex === 0) {
            this.returnToProjects();
            return;
        }
        this._router.navigate([
            '/smart-access/projects',
            this.projectId,
            'setup',
            this.stepIndex - 1,
        ]);
    }

    nextStep(): void {
        if (!this.isFormValidForStep(this.stepIndex)) return;
        const isLast = this.stepIndex >= this.stepsLength - 1;
        if (!isLast) {
            void this._router.navigate([
                '/smart-access/projects',
                this.projectId,
                'setup',
                this.stepIndex + 1,
            ]);
            return;
        }
        void this._router.navigate(['/smart-access/projects', this.projectId]);
    }

    /**
     * Applies {@link patchSmartAccessSetupDevSample} and re-syncs security validators.
     */
    fillDevSampleWizard(): void {
        if (!this.devQuickFillEnabled || this.projectId !== 'new' || !this.form) return;
        if (this.loading() || this.saving()) return;

        const allowedCountryPool = this._countryService.ipCountries
            .map((c) => c.country)
            .filter((c) => c !== 'All');
        patchSmartAccessSetupDevSample(this.form, {
            redirectOrigin: environment.thisUrl,
            allowedCountryPool,
        });

        const secSource = this.form.get('projectFlow.security')?.get('source')?.value ?? null;
        this._adjustSecurityValidators(secSource as string | null);

        this._markControlTreeState(this.form, 'dirty');
        this._markControlTreeState(this.form, 'touched');
        this._triggerFormValidation();

        this._snack.open(
            this._t('smartAccessProjects.setup.dev_quick_fill_applied'),
            this._t('close'),
            { duration: 3500 }
        );
        this._cdr.markForCheck();
    }

    private _connectStepValid(): boolean {
        const controlsOk = CONNECT_KEYS.every((k) => !this.form.get(k)?.invalid);
        const source = this.form.get('projectFlow.security.source')?.value as string | null;

        if (source === 'API') {
            const url = this.form.get('projectFlow.security.apiUrl')?.value?.trim?.() ?? '';
            const tester =
                this.form.get('projectFlow.security.apiTestValue')?.value?.trim?.() ?? '';
            return controlsOk && url.length > 0 && tester.length > 0;
        }

        if (source === 'CSV') {
            const hasExistingRows = (this._whitelistStep?.whitelistTotal ?? 0) > 0;
            const hasPendingRows =
                (this._whitelistStep?.pendingCsvPayload?.whiteList?.length ?? 0) > 0;
            return controlsOk && (hasExistingRows || hasPendingRows);
        }

        return controlsOk;
    }

    private _loadProject(id: string): void {
        this.loading.set(true);
        this._setup.requestProject(id).subscribe({
            next: (res) => {
                const proj = openableProject(res?.data);
                if (!proj) {
                    this._leaveUnopened(PROJECT_NOT_IN_ACCOUNT_KEY);
                    return;
                }
                this.project = proj;
                this._initForm();
                this.loading.set(false);
                this._cdr.markForCheck();
            },
            error: () => this._leaveUnopened('smartAccessProjects.loadError'),
        });
    }

    /** A blank form here would look like the project and could not be saved to it. */
    private _leaveUnopened(key: string): void {
        this._snack.open(this._t(key), this._t('close'), { duration: 8000 });
        this.form?.markAsPristine();
        this.returnToProjects();
    }

    private _loginFlow(raw: AccessProjectLike) {
        return normalizeProjectFlows(raw?.projectFlows).find((f) => f.type === 'login');
    }

    private _initForm(): void {
        const p = this.project ?? (this._setup.getDefaultProjectShell() as AccessProjectLike);
        const flow = (this._loginFlow(p) ?? this._setup.defaultLoginFlow()) as Partial<SmartAccessSetupFlow>;
        const flowLogin = flow.loginSettings;
        const flowOauth = flow.oauth;

        const defaultBranding = this._setup.defaultBranding;

        // Default Smart Access redirect URL when not yet set.
        const existingRedirect = (flow.integrations?.redirectUrl as string | undefined) || '';
        const redirectUrl = existingRedirect || DEFAULT_SMART_ACCESS_REDIRECT;

        this.form = this._fb.group({
            allowedCountries: [p?.allowedCountries || [], Validators.required],
            contactEmail: [
                p?.contactEmail || '',
                [
                    Validators.required,
                    Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ],
            ],
            defaultLanguage: [p?.defaultLanguage || 'en', Validators.required],
            name: [p?.name || '', [Validators.required, Validators.maxLength(60)]],
            privacyUrl: [
                p?.privacyUrl || '',
                [Validators.required, Validators.pattern(STRICT_URL_PATTERN)],
            ],
            target: [(p?.target || 'personal') as string],
            termsAndConditionsUrl: [
                p?.termsAndConditionsUrl || '',
                [Validators.required, Validators.pattern(STRICT_URL_PATTERN)],
            ],
            version: [p?.version ?? 3],
            branding: this._fb.group({
                backgroundColor: [
                    (p?.branding?.backgroundColor || defaultBranding.backgroundColor)!,
                    Validators.required,
                ],
                backgroundStyle: [savedBackgroundOf(p?.branding?.backgroundStyle)],
                buttonColor: [
                    (p?.branding?.buttonColor || defaultBranding.buttonColor)!,
                    Validators.required,
                ],
                buttonTextColor: [
                    (p?.branding?.buttonTextColor || defaultBranding.buttonTextColor)!,
                    Validators.required,
                ],
                image: [p?.branding?.image ?? defaultBranding.image],
                imageBackgroundColor: [
                    (p?.branding?.imageBackgroundColor || defaultBranding.imageBackgroundColor)!,
                    Validators.required,
                ],
                logo: [p?.branding?.logo ?? defaultBranding.logo, Validators.required],
                textColor: [
                    (p?.branding?.textColor || defaultBranding.textColor)!,
                    Validators.required,
                ],
                titleColor: [p?.branding?.titleColor || defaultBranding.titleColor],
            }),
            dataProtection: this._fb.group({
                address: [
                    (p?.dataProtection?.address || '')!,
                    [Validators.pattern(ADDRESS_PATTERN)],
                ],
                address2: [p?.dataProtection?.address2 || ''],
                city: [
                    (p?.dataProtection?.city || '')!,
                    [Validators.pattern(CITY_NAME_PATTERN)],
                ],
                country: [(p?.dataProtection?.country || '')!],
                email: [
                    (p?.dataProtection?.email || '')!,
                    [Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)],
                ],
                name: [
                    (p?.dataProtection?.name || '')!,
                    [Validators.pattern(PERSON_NAME_PATTERN)],
                ],
                postalCode: [
                    (p?.dataProtection?.postalCode || '')!,
                    [Validators.pattern(/^[A-Za-z0-9\s\-]{3,12}$/)],
                ],
            }),
            projectFlow: this._fb.group({
                _id: [(flow as { _id?: string })?._id || ''],
                status: [(flow.status as string) || 'draft'],
                type: ['login'],
                version: [(flow.version as number) || 3],
                loginSettings: this._fb.group(
                    {
                        email: [!!flow.loginSettings?.email],
                        emailGateway: [
                            flow.loginSettings?.email
                                ? (flow.loginSettings?.emailGateway ?? 'mailgun')
                                : 'none',
                        ],
                        magicLink: [!!flow.loginSettings?.magicLink],
                        magicLinkTtlSeconds: [
                            flow.loginSettings?.magicLinkTtlSeconds ?? 600,
                            [Validators.min(120), Validators.max(3600)],
                        ],
                        magicLinkSameBrowser: [flow.loginSettings?.magicLinkSameBrowser !== false],
                        mfaPolicy: [
                            flow.loginSettings?.mfaPolicy === 'required' ||
                            flow.loginSettings?.mfaPolicy === 'optional'
                                ? flow.loginSettings.mfaPolicy
                                : 'off',
                        ],
                        mfaIssuer: [flow.loginSettings?.mfaIssuer ?? ''],
                        faceLiveness: [!!flow.loginSettings?.faceLiveness],
                        phone: [!!flow.loginSettings?.phone],
                        phoneGateway: [flow.loginSettings?.phoneGateway ?? 'none'],
                        livenessMinScore: [
                            flow.loginSettings?.livenessMinScore ?? 0.65,
                            [Validators.min(0.52), Validators.max(0.89)],
                        ],
                        searchMinScore: [
                            flow.loginSettings?.searchMinScore ?? 0.85,
                            [Validators.min(0.71), Validators.max(0.95)],
                        ],
                        searchMode: [flow.loginSettings?.searchMode || 'FAST'],
                        showFaceLivenessRecommendation: [
                            !!flowLogin?.showFaceLivenessRecommendation,
                        ],
                        allowPasskeys: [!!flowLogin?.allowPasskeys],
                        allowDirectHumanIdInput: [flowLogin?.humanId === true],
                        humanId: [flowLogin?.humanId === true],
                        humanIdBilling: [normalizeHumanIdBilling(flowLogin?.humanIdBilling)],
                        // Only when the project has the setting. The sign-in step adds it when it is turned on.
                        ...(flowLogin?.combinedSignIn
                            ? {
                                  combinedSignIn: [flowLogin.combinedSignIn],
                                  combinedSignInFirstPasskey: [flowLogin.combinedSignInFirstPasskey === true],
                              }
                            : {}),
                        signInDesign: [flowLogin?.signInDesign === 'door' ? 'door' : 'classic'],
                        rememberLastSignIn: [flowLogin?.rememberLastSignIn !== false],
                        neutralSignInMessages: [flowLogin?.neutralSignInMessages === true],
                    },
                    { validators: loginSettingsGroupValidator }
                ),
                integrations: this._fb.group({
                    redirectUrl: [redirectUrl, [optionalStrictUrlValidator]],
                    webhook: [(flow.integrations?.webhook as string | null) ?? null],
                }),
                oauth: this._fb.group({
                    enabled: [!!flowOauth?.enabled],
                    redirectUris: [
                        Array.isArray(flowOauth?.redirectUris) ? [...flowOauth.redirectUris] : [],
                        [optionalUriArrayValidator],
                    ],
                    postLogoutRedirectUris: [
                        Array.isArray(flowOauth?.postLogoutRedirectUris)
                            ? [...flowOauth.postLogoutRedirectUris]
                            : [],
                    ],
                    allowedScopes: [
                        Array.isArray(flowOauth?.allowedScopes)
                            ? [...flowOauth.allowedScopes]
                            : ['openid', 'profile', 'email', 'phone', 'offline_access'],
                    ],
                    requirePkce: [flowOauth?.requirePkce !== false],
                    idTokenTtlSeconds: [
                        typeof flowOauth?.idTokenTtlSeconds === 'number'
                            ? flowOauth.idTokenTtlSeconds
                            : 3600,
                    ],
                    refreshTokenTtlSeconds: [
                        typeof flowOauth?.refreshTokenTtlSeconds === 'number'
                            ? flowOauth.refreshTokenTtlSeconds
                            : 2592000,
                    ],
                }),
                onboardingSettings: this._fb.group({
                    enrollmentClient: [
                        (
                            flow as {
                                onboardingSettings?: {
                                    enrollmentClient?: string;
                                    verifyStyle?: string;
                                    flowOrder?: string;
                                };
                            }
                        )?.onboardingSettings?.enrollmentClient || 'v2',
                    ],
                    verifyStyle: [
                        (
                            flow as {
                                onboardingSettings?: {
                                    enrollmentClient?: string;
                                    verifyStyle?: string;
                                    flowOrder?: string;
                                };
                            }
                        )?.onboardingSettings?.verifyStyle !== undefined
                            ? (
                                  flow as {
                                      onboardingSettings?: { verifyStyle?: string };
                                  }
                              ).onboardingSettings?.verifyStyle
                            : 'a',
                    ],
                    flowOrder: [
                        (
                            flow as {
                                onboardingSettings?: { flowOrder?: string };
                            }
                        )?.onboardingSettings?.flowOrder === 'consent_first'
                            ? 'consent_first'
                            : 'contact_first',
                    ],
                }),
                security: this._fb.group({
                    apiTestType: [(flow.security as SmartAccessSecurity)?.apiTestType || 'email'],
                    apiTestValue: [(flow.security as SmartAccessSecurity)?.apiTestValue || ''],
                    apiUrl: [
                        (flow.security as SmartAccessSecurity)?.apiUrl || '',
                        [Validators.pattern(STRICT_URL_PATTERN)],
                    ],
                    source: [(flow.security as SmartAccessSecurity)?.source ?? null],
                    strategy: [(flow.security as SmartAccessSecurity)?.strategy || 'whitelist'],
                    linkedProjects: [normalizeLinkedProjects((flow.security as SmartAccessSecurity)?.linkedProjects)],
                }),
            }),
        });

        const sec = this.form.get('projectFlow.security') as FormGroup;
        sec
            ?.get('source')
            ?.valueChanges.pipe(takeUntil(this._unsub$))
            .subscribe((src: string | null) => this._adjustSecurityValidators(src ?? null));
        this._adjustSecurityValidators(sec?.get('source')?.value ?? null);

        const login = this.form.get(LOGIN_SETTINGS_PREFIX) as FormGroup | null;
        login?.valueChanges.pipe(takeUntil(this._unsub$)).subscribe(() => {
            login.updateValueAndValidity({ onlySelf: true, emitEvent: false });
            this._cdr.markForCheck();
        });

        this.form
            .get('branding')
            ?.valueChanges.pipe(takeUntil(this._unsub$))
            .subscribe(() => this._cdr.markForCheck());

        this.form
            .get('projectFlow.onboardingSettings')
            ?.valueChanges.pipe(takeUntil(this._unsub$))
            .subscribe(() => this._cdr.markForCheck());
    }

    private _adjustSecurityValidators(source: string | null): void {
        const g = this.form.get('projectFlow.security') as FormGroup;
        const url = g.get('apiUrl');
        const tester = g.get('apiTestValue');

        const requireApi = source === 'API';

        if (requireApi) {
            url?.setValidators([Validators.required, Validators.pattern(STRICT_URL_PATTERN)]);
            tester?.setValidators([Validators.required]);
        } else {
            // CSV or null — API fields not required
            url?.setValidators([Validators.pattern(STRICT_URL_PATTERN)]);
            tester?.clearValidators();
        }

        url?.updateValueAndValidity({ emitEvent: false });
        tester?.updateValueAndValidity({ emitEvent: false });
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

    private _triggerFormValidation(): void {
        this.form.updateValueAndValidity({ emitEvent: false });
    }

    private _progressFields(progress?: WizardProgress): Record<string, number> {
        if (!progress) return {};
        return { currentStep: progress.currentStep, lastStep: progress.lastStep };
    }

    private _buildPayload(progress?: WizardProgress): Partial<AccessProjectLike> & {
        projectFlow?: Record<string, unknown>;
        projectFlowType: 'login';
    } {
        const raw = this.form.getRawValue() as Record<string, unknown>;
        const progressFields = this._progressFields(progress);

        const dataProtection = raw['dataProtection'] as Record<string, unknown>;
        const branding = raw['branding'] as Record<string, unknown>;

        const baseSlice: Record<string, unknown> = {
            target: 'personal',
            version: 3,
            name: raw['name'],
            allowedCountries: raw['allowedCountries'],
            contactEmail: raw['contactEmail'],
            defaultLanguage: raw['defaultLanguage'] || 'en',
            privacyUrl: raw['privacyUrl'],
            termsAndConditionsUrl: raw['termsAndConditionsUrl'],
            ...progressFields,
        };

        if (this.stepIndex === 0) {
            return {
                ...baseSlice,
                dataProtection: dataProtection as unknown as AccessProjectLike['dataProtection'],
                projectFlowType: 'login',
            };
        }

        const pf = raw['projectFlow'] as Record<string, unknown>;
        const loginSettings = pf['loginSettings'];
        const integrations = pf['integrations'];
        const oauth = pf['oauth'];
        const onboardingSettings = pf['onboardingSettings'];
        const security = pf['security'];

        const isFinishing = this.stepIndex === 3 && !!progress && progress.currentStep >= this.stepsLength;
        const resolvedFlowStatus =
            isFinishing && (!pf['status'] || pf['status'] === 'draft')
                ? 'active'
                : (pf['status'] as string) || 'draft';

        let projectFlow: Record<string, unknown> = {
            ...(pf['_id'] ? { _id: pf['_id'] } : {}),
            status: resolvedFlowStatus,
            type: 'login',
            version: 3,
        };

        if (this.stepIndex === 1) {
            // The HumanID source is chosen on this step and stored with the access settings.
            const sourceChanged = !!this.form.get('projectFlow.security.linkedProjects')?.dirty;
            projectFlow = { ...projectFlow, loginSettings, ...(sourceChanged ? { security } : {}) };
        } else if (this.stepIndex === 2) {
            projectFlow = { ...projectFlow, integrations, oauth, security };
        } else if (this.stepIndex === 3) {
            // The design of the sign-in page is chosen here. The rest goes with it, because the server fills gaps with defaults.
            const designChanged = SIGN_IN_DESIGN_KEYS.some((key) => this.form.get(`${LOGIN_SETTINGS_PREFIX}.${key}`)?.dirty);
            projectFlow = { ...projectFlow, onboardingSettings, ...(designChanged ? { loginSettings } : {}) };
            return {
                branding,
                projectFlow,
                projectFlowType: 'login',
                target: 'personal',
                ...(resolvedFlowStatus === 'active' ? { status: 'active' } : {}),
                ...progressFields,
            };
        }

        return { ...baseSlice, branding, projectFlow, projectFlowType: 'login' };
    }

    trackStep(_i: number, titleKey: string): string {
        return titleKey;
    }

    /** Same rules as the step chips. */
    canOpenStep = (i: number): boolean =>
        i >= 0 && i < this.stepsLength && this.canNavigate && (i < 2 || !!this.loginFlowShellId);

    isStepDone = (i: number): boolean => this.isFormValidForStep(i) && (i === 0 || !!this.loginFlowShellId);

    navigateToStep(i: number): void {
        if (i >= 2 && !this.loginFlowShellId && i > this.stepIndex) return;
        void this._router.navigate(['/smart-access/projects', this.projectId, 'setup', i]);
    }

    private _t(key: string): string {
        return this._transloco.translate(key) ?? key;
    }
}
