// @vitest-environment jsdom
import '@angular/compiler';
import 'zone.js';
import 'zone.js/testing';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { FuseConfirmationService } from '@fuse/services/confirmation';
import { TranslocoService } from '@jsverse/transloco';
import {
    BrowserDynamicTestingModule,
    platformBrowserDynamicTesting,
} from '@angular/platform-browser-dynamic/testing';
import { CountryService } from 'app/core/services/country.service';
import { UserService } from 'app/core/user/user.service';
import { environment } from 'environments/environment';
import { of } from 'rxjs';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { StaffPermissionService } from 'app/core/permissions';
import { SmartEnrollProjectsService } from '../smart-enroll-projects.service';
import { SetupFormFactory } from './setup-form.factory';
import { SetupHostComponent } from './setup-host.component';
import { SetupService } from './setup.service';
import { SetupLivenessComponent } from './steps/liveness/liveness.component';

beforeAll(() => {
    try {
        TestBed.initTestEnvironment(
            BrowserDynamicTestingModule,
            platformBrowserDynamicTesting()
        );
    } catch {
        // already initialized
    }
});

describe('SetupFormFactory HumanID presets & SetupLivenessComponent subForm gating', () => {
    const buildUnifiedWizardForm = (factory: SetupFormFactory): FormGroup => {
        const fb = new FormBuilder();
        return fb.group({
            dataRetention: [null],
            projectFlow: fb.group({
                type: ['onboarding'],
                steps: fb.group({
                    document: ['mandatory'],
                    liveness: ['mandatory'],
                }),
                signUpForm: fb.group({
                    fullName: [true],
                    email: [true],
                    phone: [false],
                }),
                liveness: fb.group({
                    attemptLimit: [3],
                    minScore: [0.65],
                    compareMinScore: [0.75],
                    searchMinScore: [0.85],
                    searchMode: ['FAST'],
                    kycType: ['traditional'],
                }),
                humanAuthn: factory.createHumanAuthnFormGroup(),
                storage: factory.createStorageFormGroup(),
            }),
        });
    };

    it('initializes onboarding humanAuthn (disabled by default) and storage (ipfs by default)', () => {
        const factory = new SetupFormFactory(new FormBuilder());
        const form = buildUnifiedWizardForm(factory);

        expect(form.get('projectFlow.humanAuthn.enabled')?.value).toBe(false);
        expect(form.get('projectFlow.humanAuthn.mode')?.value).toBe('standard');
        expect(form.get('projectFlow.humanAuthn.outputFormat')?.value).toBe('string');
        expect(form.get('projectFlow.humanAuthn.tolerance')?.value).toBe('REGULAR');
        expect(form.get('projectFlow.humanAuthn.publicDataKeys')?.value).toEqual([
            'fullName',
            'email',
            'phone',
            'documentNumber',
        ]);
        expect(form.get('projectFlow.storage.provider')?.value).toBe('ipfs');
        expect(factory.resolveStarterTemplate(form)).toBe('kyc_human_id');
    });

    it('preserves ipfs storage default and enables humanAuthn for legacy humanAuthn flows', () => {
        const factory = new SetupFormFactory(new FormBuilder());
        const haGroup = factory.createHumanAuthnFormGroup({ mode: 'active_user' }, 'humanAuthn');
        const storageGroup = factory.createStorageFormGroup(undefined, 'humanAuthn');

        expect(haGroup.get('enabled')?.value).toBe(true);
        expect(haGroup.get('tolerance')?.value).toBe('HARDENED');
        expect(storageGroup.get('provider')?.value).toBe('ipfs');
    });

    it('applies HumanID Biometric-Only starter template preset and toggles back to Full KYC', () => {
        const factory = new SetupFormFactory(new FormBuilder());
        const form = buildUnifiedWizardForm(factory);

        factory.applyStarterTemplatePreset(form, 'human_id_biometric');
        expect(form.get('projectFlow.steps.document')?.value).toBe('skip');
        expect(form.get('projectFlow.steps.liveness')?.value).toBe('mandatory');
        expect(form.get('projectFlow.humanAuthn.enabled')?.value).toBe(true);
        expect(form.get('projectFlow.humanAuthn.outputFormat')?.value).toBe('string');
        expect(form.get('projectFlow.humanAuthn.tolerance')?.value).toBe('REGULAR');
        expect(form.get('projectFlow.humanAuthn.livenessAtCreation')?.value).toBe(true);
        expect(form.get('projectFlow.humanAuthn.publicDataKeys')?.value).toEqual([
            'fullName',
            'email',
            'phone',
            'documentNumber',
        ]);
        expect(form.get('projectFlow.storage.provider')?.value).toBe('ipfs');
        expect(factory.resolveStarterTemplate(form)).toBe('human_id_biometric');

        factory.applyStarterTemplatePreset(form, 'kyc_human_id');
        expect(form.get('projectFlow.steps.document')?.value).toBe('mandatory');
        expect(form.get('projectFlow.steps.liveness')?.value).toBe('mandatory');
        expect(form.get('projectFlow.humanAuthn.enabled')?.value).toBe(false);
        expect(factory.resolveStarterTemplate(form)).toBe('kyc_human_id');
    });

    it('gates HumanID/storage/retention controls on !subForm in SetupLivenessComponent', () => {
        TestBed.resetTestingModule();
        TestBed.configureTestingModule({
            providers: [
                {
                    provide: ChangeDetectorRef,
                    useValue: { markForCheck: vi.fn(), detectChanges: vi.fn() },
                },
            ],
        });

        const factory = new SetupFormFactory(new FormBuilder());
        const fullForm = buildUnifiedWizardForm(factory);

        const fullComp = TestBed.runInInjectionContext(() => new SetupLivenessComponent());
        fullComp.form = fullForm;
        fullComp.formGroup = fullForm.get('projectFlow.liveness') as FormGroup;
        fullComp.subForm = false;
        fullComp.ngOnInit();

        expect(fullComp.hasHumanAuthnControls).toBe(true);
        expect(fullComp.humanIdDetailsOpen).toBe(false);

        fullComp.onHumanAuthnEnabledToggle(true);
        expect(fullComp.humanAuthnEnabled).toBe(true);
        expect(fullComp.humanIdDetailsOpen).toBe(true);

        fullComp.setStorageProvider('cloud');
        expect(fullForm.get('projectFlow.storage.provider')?.value).toBe('cloud');

        // SmartBusiness KYB representative subForm has no humanAuthn/storage and subForm=true
        const kybForm = new FormGroup({
            projectFlow: new FormGroup({
                steps: new FormGroup({
                    legalRepresentative: new FormControl('mandatory'),
                }),
            }),
        });
        const subComp = TestBed.runInInjectionContext(() => new SetupLivenessComponent());
        subComp.form = kybForm;
        subComp.formGroup = fullForm.get('projectFlow.liveness') as FormGroup;
        subComp.subForm = true;
        subComp.stepFormControlName = 'legalRepresentative';
        subComp.ngOnInit();

        expect(subComp.hasHumanAuthnControls).toBe(false);
    });

    it('rejects steps.liveness === skip when humanAuthn.enabled is true and prevents legacy humanAuthn skip', () => {
        TestBed.resetTestingModule();
        TestBed.configureTestingModule({
            providers: [
                {
                    provide: ChangeDetectorRef,
                    useValue: { markForCheck: vi.fn(), detectChanges: vi.fn() },
                },
            ],
        });

        const factory = new SetupFormFactory(new FormBuilder());
        const form = buildUnifiedWizardForm(factory);
        form.get('projectFlow.steps.liveness')?.setValue('skip');

        const comp = TestBed.runInInjectionContext(() => new SetupLivenessComponent());
        comp.form = form;
        comp.formGroup = form.get('projectFlow.liveness') as FormGroup;
        comp.subForm = false;
        comp.ngOnInit();

        // Toggling HumanID ON auto-switches liveness step from skip -> mandatory
        comp.onHumanAuthnEnabledToggle(true);
        expect(form.get('projectFlow.steps.liveness')?.value).toBe('mandatory');

        // Legacy humanAuthn project always reports mandatory in Stage 1
        form.addControl('dummy', new FormControl(null));
        form.get('projectFlow.type')?.setValue('humanAuthn');
        form.get('projectFlow.steps.liveness')?.setValue('optional');
        expect(comp.requirementValue).toBe('mandatory');
    });

    it('validates Step 3 strictly (forbids skip+humanAuthn, keeps verifierKey maxLength check) and saves Step 0 toggle-back on existing drafts', () => {
        const updateProjectMock = vi.fn().mockReturnValue(of({ data: { _id: 'proj-1' } }));
        const fb = new FormBuilder();
        const factory = new SetupFormFactory(fb);

        TestBed.resetTestingModule();
        TestBed.configureTestingModule({
            providers: [{ provide: HttpClient, useValue: {} }],
        });
        const setupService = TestBed.runInInjectionContext(() => new SetupService());

        TestBed.resetTestingModule();
        TestBed.configureTestingModule({
            providers: [
                FormBuilder,
                { provide: SetupFormFactory, useValue: factory },
                {
                    provide: SetupService,
                    useValue: {
                        personalSteps: setupService.personalSteps,
                        personalTargetFormKeys: setupService.personalTargetFormKeys,
                        livenessFormKeys: setupService.livenessFormKeys,
                        personalPreviewViews: setupService.personalPreviewViews,
                        defaultFormKeys: setupService.defaultFormKeys,
                        updateProject: updateProjectMock,
                        createProject: vi.fn(),
                    },
                },
                {
                    provide: ActivatedRoute,
                    useValue: {
                        snapshot: { params: { projectId: 'proj-1', step: '0' } },
                        params: of({ projectId: 'proj-1', step: '0' }),
                    },
                },
                { provide: Router, useValue: { navigate: vi.fn() } },
                { provide: ChangeDetectorRef, useValue: { markForCheck: vi.fn(), detectChanges: vi.fn() } },
                { provide: MatDialog, useValue: { open: vi.fn() } },
                { provide: MatSnackBar, useValue: { open: vi.fn() } },
                { provide: TranslocoService, useValue: { translate: (k: string) => k } },
                { provide: FuseConfirmationService, useValue: { open: vi.fn() } },
                { provide: CountryService, useValue: { ipCountries: [] } },
                { provide: UserService, useValue: { user$: of(null) } },
            ],
        });

        const host = TestBed.runInInjectionContext(() => new SetupHostComponent());
        const form = fb.group({
            name: ['Test Flow', Validators.required],
            contactEmail: ['ops@verifik.co', Validators.required],
            allowedCountries: [['Colombia']],
            defaultLanguage: ['en'],
            privacyUrl: ['https://verifik.co/privacy'],
            termsAndConditionsUrl: ['https://verifik.co/terms'],
            dataProtection: fb.group({
                name: ['Verifik'],
                email: ['dpo@verifik.co'],
                address: ['Calle 100'],
                address2: [''],
                country: ['Colombia'],
                postalCode: ['110111'],
                city: ['Bogota'],
            }),
            branding: fb.group({}),
            dataRetention: [null],
            projectFlow: fb.group({
                type: ['onboarding'],
                steps: fb.group({
                    document: ['skip'],
                    liveness: ['mandatory'],
                }),
                signUpForm: fb.group({ fullName: [true] }),
                liveness: fb.group({
                    attemptLimit: [3],
                    minScore: [0.65],
                    compareMinScore: [0.75],
                    searchMode: ['FAST'],
                }),
                humanAuthn: factory.createHumanAuthnFormGroup({ enabled: true }, 'onboarding'),
                storage: factory.createStorageFormGroup({ provider: 'none' }, 'onboarding'),
            }),
        });

        host.form = form;
        host.formKeys = setupService.personalTargetFormKeys;
        host.project = { _id: 'proj-1', name: 'Test Flow' } as any;
        host.projectId = 'proj-1';
        host.stepIndex = 3;

        // Invalid combination: humanAuthn.enabled=true + steps.liveness='skip'
        form.get('projectFlow.steps.liveness')?.setValue('skip');
        expect(host.isFormValidForStep(3)).toBe(false);

        // Even with humanAuthn.enabled=false and steps.liveness='skip', verifierKey > 128 chars fails Step 3 validation
        form.get('projectFlow.humanAuthn.enabled')?.setValue(false);
        form.get('projectFlow.humanAuthn.verifierKey')?.setValue('k'.repeat(129));
        expect(host.isFormValidForStep(3)).toBe(false);

        form.get('projectFlow.humanAuthn.verifierKey')?.setValue('valid-key');
        expect(host.isFormValidForStep(3)).toBe(true);

        // Step 0 preview shows biometric flow for human_id_biometric and signup flow for kyc_human_id
        host.stepIndex = 0;
        expect(host.previewViews()).toEqual(['liveness', 'human-id-result']);
        host.stepIndex = 2;
        expect(host.previewViews()).toEqual(['liveness', 'liveness-result']);
        host.stepIndex = 5;
        expect(host.previewViews()).toEqual(['signup', 'liveness', 'liveness-result']);

        // Step 0 toggle back from human_id_biometric -> kyc_human_id on an existing draft includes projectFlow
        host.stepIndex = 0;
        host.selectStarterTemplate('kyc_human_id');
        expect(host.previewViews()).toEqual(['signup']);
        host.saveProject().subscribe();
        expect(updateProjectMock).toHaveBeenCalledTimes(1);
        const savedPayload = updateProjectMock.mock.calls[0][1];
        expect(savedPayload.projectFlow).toBeDefined();
        expect(savedPayload.projectFlow.steps.document).toBe('mandatory');
        expect(savedPayload.projectFlow.humanAuthn.enabled).toBe(false);

        // A new project starts with the template shown as chosen, and sends it when it is created
        const newFlow = (host as any)._initProjectFlowForm('personal', {});
        expect(newFlow.get('steps')?.value).toMatchObject({ document: 'mandatory', liveness: 'mandatory' });
        expect((host as any)._initProjectFlowForm('personal', { _id: 'flow-1' }).get('steps.liveness')?.value).toBe('skip');

        host.project = {} as any;
        form.markAsPristine();
        form.get('projectFlow.steps')?.markAsPristine();
        form.get('projectFlow.humanAuthn')?.markAsPristine();
        const created = (host as any)._prepareProjectFlowData(form.getRawValue());
        expect(created.projectFlow.steps).toMatchObject({ document: 'mandatory', liveness: 'mandatory' });
    });

    it('routes SmartEnrollProjectsService.updateProjectFlow to /v3/project-flows/:id', () => {
        const putMock = vi.fn().mockReturnValue(of({ data: { _id: 'flow-1', status: 'active' } }));
        TestBed.resetTestingModule();
        TestBed.configureTestingModule({
            providers: [
                { provide: HttpClient, useValue: { put: putMock } },
                { provide: StaffPermissionService, useValue: { can: () => true } },
            ],
        });

        const svc = TestBed.runInInjectionContext(() => new SmartEnrollProjectsService());
        svc.updateProjectFlow('flow-1', { status: 'active' }).subscribe();

        expect(putMock).toHaveBeenCalledTimes(1);
        expect(putMock.mock.calls[0][0]).toBe(`${environment.apiUrl}/v3/project-flows/flow-1`);
        expect(putMock.mock.calls[0][1]).toEqual({ status: 'active' });
    });

    it('orders Step 3 storage providers IPFS -> Cloud -> None and syncs livenessAtCreation & compareMinScore automatically', () => {
        TestBed.resetTestingModule();
        TestBed.configureTestingModule({
            providers: [
                {
                    provide: ChangeDetectorRef,
                    useValue: { markForCheck: vi.fn(), detectChanges: vi.fn() },
                },
            ],
        });

        const factory = new SetupFormFactory(new FormBuilder());
        const form = buildUnifiedWizardForm(factory);
        form.get('projectFlow.steps.liveness')?.setValue('optional');
        form.get('projectFlow.humanAuthn.livenessAtCreation')?.setValue(false);
        form.get('projectFlow.liveness.compareMinScore')?.setValue(0.85);

        const comp = TestBed.runInInjectionContext(() => new SetupLivenessComponent());
        comp.form = form;
        comp.formGroup = form.get('projectFlow.liveness') as FormGroup;
        comp.subForm = false;
        comp.ngOnInit();

        expect(comp.storageProviders.map((p) => p.value)).toEqual(['ipfs', 'cloud', 'none']);
        expect(comp.storageProvider).toBe('ipfs');
        expect(form.get('projectFlow.humanAuthn.livenessAtCreation')?.value).toBe(true);
        expect(form.get('projectFlow.humanAuthn.compareMinScore')?.value).toBe(0.85);

        // Updating Stage 3 compare score mirrors into humanAuthn.compareMinScore
        comp.setCompareMinScorePreset(0.7);
        expect(form.get('projectFlow.liveness.compareMinScore')?.value).toBe(0.7);
        expect(form.get('projectFlow.humanAuthn.compareMinScore')?.value).toBe(0.7);

        // Switching liveness step to mandatory also keeps livenessAtCreation true
        form.get('projectFlow.humanAuthn.livenessAtCreation')?.setValue(false);
        form.get('projectFlow.steps.liveness')?.setValue('mandatory');
        expect(form.get('projectFlow.humanAuthn.livenessAtCreation')?.value).toBe(true);
    });
});
