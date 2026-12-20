// @vitest-environment jsdom
import '@angular/compiler';
import 'zone.js';
import 'zone.js/testing';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TestBed, getTestBed } from '@angular/core/testing';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import {
    BrowserDynamicTestingModule,
    platformBrowserDynamicTesting,
} from '@angular/platform-browser-dynamic/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { of } from 'rxjs';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { FuseConfirmationService } from '@fuse/services/confirmation';
import { StaffPermissionService } from 'app/core/permissions';
import { CountryService } from 'app/core/services/country.service';
import { UserService } from 'app/core/user/user.service';
import { SetupFormFactory } from './setup/setup-form.factory';
import { SetupHostComponent } from './setup/setup-host.component';
import { SetupService } from './setup/setup.service';
import { SmartEnrollProjectsService } from './smart-enroll-projects.service';
import { SetupLivenessComponent } from './setup/steps/liveness/liveness.component';
import { extractBillingGuardError } from './unified-billing.util';

const frontendRoot = resolve(__dirname, '../../../../..');

beforeAll(() => {
    try {
        getTestBed().initTestEnvironment(
            BrowserDynamicTestingModule,
            platformBrowserDynamicTesting()
        );
    } catch {
        // already initialized
    }
});

describe('Gate 2 Challenger: Frontend Wizard, Legacy HumanAuthn, Billing & i18n Probes', () => {
    const createHost = (overrides?: {
        project?: any;
        httpPut?: ReturnType<typeof vi.fn>;
        httpPost?: ReturnType<typeof vi.fn>;
    }) => {
        const httpPut = overrides?.httpPut ?? vi.fn().mockReturnValue(of({ data: { _id: 'proj_1' } }));
        const httpPost = overrides?.httpPost ?? vi.fn().mockReturnValue(of({ data: { _id: 'proj_new' } }));
        const httpGet = vi.fn().mockReturnValue(
            overrides?.project ? of({ data: overrides.project }) : of({ data: null })
        );

        TestBed.resetTestingModule();
        TestBed.configureTestingModule({
            providers: [
                FormBuilder,
                { provide: SetupFormFactory, useFactory: () => new SetupFormFactory(new FormBuilder()) },
                SetupService,
                { provide: HttpClient, useValue: { get: httpGet, post: httpPost, put: httpPut } },
                {
                    provide: ActivatedRoute,
                    useValue: {
                        snapshot: { params: overrides?.project?._id ? { projectId: overrides.project._id } : {} },
                        params: of(overrides?.project?._id ? { projectId: overrides.project._id } : {}),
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

        // Inject SetupService inside DI context so HttpClient resolves cleanly
        const host = TestBed.runInInjectionContext(() => new SetupHostComponent());
        host.ngOnInit();
        return { host, httpPut, httpPost, httpGet };
    };

    const fillValidStep0 = (host: SetupHostComponent) => {
        host.form.patchValue({
            name: 'Challenger Test Project',
            allowedCountries: ['Colombia'],
            contactEmail: 'ops@verifik.co',
            defaultLanguage: 'en',
            privacyUrl: 'https://verifik.co/privacy',
            termsAndConditionsUrl: 'https://verifik.co/terms',
            dataProtection: {
                name: 'Jane Doe',
                email: 'dpo@verifik.co',
                address: '123 Main St',
                city: 'Bogota',
                country: 'Colombia',
                postalCode: '110111',
            },
        });
    };

    it('Step 0 -> draft save -> Step 3 save works for Full KYC + HumanID and HumanID Biometric-Only presets', () => {
        const httpPost = vi.fn().mockReturnValue(of({ data: { _id: 'proj_bio' } }));
        const httpPut = vi.fn().mockReturnValue(of({ data: { _id: 'proj_bio' } }));
        const { host } = createHost({ httpPost, httpPut });

        // 1. Select HumanID Biometric-Only preset on Step 0
        host.selectStarterTemplate('human_id_biometric');
        expect(host.previewFlavor()).toBe('humanAuthn');

        // 2. Save draft from Step 0 (even before required fields are filled)
        host.saveDraft({ currentStep: 0, lastStep: 0 }).subscribe();
        expect(httpPost).toHaveBeenCalledTimes(1);
        const draftPayload = httpPost.mock.calls[0][1];
        expect(draftPayload.projectFlowType).toBe('onboarding');
        expect(draftPayload.projectFlow.steps).toMatchObject({ document: 'skip', liveness: 'mandatory' });
        expect(draftPayload.projectFlow.humanAuthn.enabled).toBe(true);
        expect(draftPayload.projectFlow.storage.provider).toBe('ipfs');

        // 3. Complete Step 0, simulate saved project ID, advance to Step 3 and save
        host.saving.set(false);
        fillValidStep0(host);
        host.project = { _id: 'proj_bio', target: 'personal', version: 3 } as any;
        host.projectId = 'proj_bio';
        host.stepIndex = 3;
        host.form.get('projectFlow.humanAuthn.mode')?.setValue('active_user');
        host.form.get('projectFlow.storage.provider')?.setValue('cloud');

        expect(host.isFormValidForStep(3)).toBe(true);
        host.saveProject({ currentStep: 3, lastStep: 3 }).subscribe();
        expect(httpPut).toHaveBeenCalledTimes(1);
        const step3Payload = httpPut.mock.calls[0][1];
        expect(step3Payload.projectFlowType).toBe('onboarding');
        expect(step3Payload.projectFlow.humanAuthn.enabled).toBe(true);
        expect(step3Payload.projectFlow.humanAuthn.mode).toBe('active_user');
        expect(step3Payload.projectFlow.storage.provider).toBe('cloud');
    });

    it('preserves legacy type=humanAuthn steps.humanAuthn, ipfs default, and projectFlowType=humanAuthn on Step 0 & Step 3 save', () => {
        const legacyProject = {
            _id: 'proj_legacy_ha',
            name: 'Legacy HumanAuthn App',
            target: 'personal',
            status: 'active',
            version: 3,
            allowedCountries: ['Colombia'],
            contactEmail: 'legacy@verifik.co',
            defaultLanguage: 'en',
            privacyUrl: 'https://verifik.co/privacy',
            termsAndConditionsUrl: 'https://verifik.co/terms',
            dataProtection: {
                name: 'Jane Doe',
                email: 'dpo@verifik.co',
                address: '123 Main St',
                city: 'Bogota',
                country: 'Colombia',
                postalCode: '110111',
            },
            projectFlows: [
                {
                    _id: 'flow_legacy_ha',
                    type: 'humanAuthn',
                    target: 'personal',
                    status: 'active',
                    version: 3,
                    steps: { document: 'skip', humanAuthn: 'mandatory' },
                    humanAuthn: {
                        mode: 'active_user',
                        livenessAtCreation: false,
                        outputFormat: 'qrCode',
                        tolerance: 'HARDENED',
                        publicDataKeys: ['fullName'],
                    },
                    storage: { provider: 'ipfs' },
                },
            ],
        };

        const httpPut = vi.fn().mockReturnValue(of({ data: legacyProject }));
        const { host } = createHost({ project: legacyProject, httpPut });

        expect(host.showStarterTemplatePicker).toBe(false);
        expect(host.previewFlavor()).toBe('humanAuthn');
        expect(host.form.get('projectFlow.type')?.value).toBe('humanAuthn');
        expect(host.form.get('projectFlow.storage.provider')?.value).toBe('ipfs');

        // Step 0 save
        host.stepIndex = 0;
        expect(host.isFormValidForStep(0)).toBe(true);
        host.saveProject({ currentStep: 0, lastStep: 0 }).subscribe();
        const step0Body = httpPut.mock.calls[0][1];
        expect(step0Body.projectFlowType).toBe('humanAuthn');
        expect(step0Body.projectFlow.type).toBe('humanAuthn');
        expect(step0Body.projectFlow.steps).toEqual({ document: 'skip', humanAuthn: 'mandatory' });

        // Step 3 save (reset saving flag as SetupSaveGuard does)
        host.saving.set(false);
        host.stepIndex = 3;
        expect(host.isFormValidForStep(3)).toBe(true);
        host.saveProject({ currentStep: 3, lastStep: 3 }).subscribe();
        const step3Body = httpPut.mock.calls[1][1];
        expect(step3Body.projectFlowType).toBe('humanAuthn');
        expect(step3Body.projectFlow.type).toBe('humanAuthn');
        expect(step3Body.projectFlow.steps).toEqual({ document: 'skip', humanAuthn: 'mandatory' });
        expect(step3Body.projectFlow.liveness).toBeUndefined();
        expect(step3Body.projectFlow.storage).toEqual({ provider: 'ipfs' });
    });

    it('SmartEnrollProjectsService.updateProjectFlow targets guarded /v3/project-flows endpoint', () => {
        const putMock = vi.fn().mockReturnValue(of({ data: { _id: 'flow_1', status: 'active' } }));
        TestBed.resetTestingModule();
        TestBed.configureTestingModule({
            providers: [
                { provide: HttpClient, useValue: { get: vi.fn(), post: vi.fn(), put: putMock, delete: vi.fn() } },
                { provide: StaffPermissionService, useValue: { canViewAllTeams: () => true } },
            ],
        });

        const svc = TestBed.runInInjectionContext(() => new SmartEnrollProjectsService());
        svc.updateProjectFlow('flow_1', { status: 'active' }).subscribe();

        const calledUrl = putMock.mock.calls[0][0] as string;
        expect(calledUrl).toContain('/v3/project-flows/flow_1');
        expect(calledUrl).not.toContain('/v2/project-flows/');
    });

    it('SetupHostComponent.isFormValidForStep(3) rejects steps.liveness=skip when humanAuthn.enabled=true and preserves toggle-back draft state', () => {
        const httpPost = vi.fn().mockReturnValue(of({ data: { _id: 'proj_toggle' } }));
        const { host } = createHost({ httpPost });
        host.selectStarterTemplate('human_id_biometric');
        host.form.get('projectFlow.steps.liveness')?.setValue('skip');
        expect(host.form.get('projectFlow.humanAuthn.enabled')?.value).toBe(true);
        expect(host.isFormValidForStep(3)).toBe(false);

        // Toggle back to Full KYC + HumanID -> draft save persists humanAuthn.enabled = false
        host.selectStarterTemplate('kyc_human_id');
        host.saveDraft({ currentStep: 0, lastStep: 0 }).subscribe();
        const draftBody = httpPost.mock.calls[0][1];
        expect(draftBody.projectFlow.humanAuthn.enabled).toBe(false);

        // Billing guard error mapper recognizes backend 403 billing_required_to_publish
        expect(
            extractBillingGuardError({ status: 403, error: { message: 'billing_required_to_publish' } })
        ).toEqual({ code: 'SUBSCRIPTION_REQUIRED', message: 'billing_required_to_publish' });
    });

    it('SetupLivenessComponent with subForm=true does not crash or expose HumanID/storage when parent form omits them', () => {
        TestBed.resetTestingModule();
        TestBed.configureTestingModule({
            providers: [
                {
                    provide: ChangeDetectorRef,
                    useValue: { markForCheck: vi.fn(), detectChanges: vi.fn() },
                },
            ],
        });

        const kybParent = new FormGroup({
            projectFlow: new FormGroup({
                steps: new FormGroup({
                    legalRepresentative: new FormControl('mandatory'),
                }),
            }),
        });
        const livenessGroup = new FormGroup({
            attemptLimit: new FormControl(3),
            minScore: new FormControl(0.65),
            compareMinScore: new FormControl(0.75),
        });

        const comp = TestBed.runInInjectionContext(() => new SetupLivenessComponent());
        comp.form = kybParent;
        comp.formGroup = livenessGroup;
        comp.subForm = true;
        comp.stepFormControlName = 'legalRepresentative';

        expect(() => comp.ngOnInit()).not.toThrow();
        expect(comp.isFormReady).toBe(true);
        expect(comp.hasHumanAuthnControls).toBe(false);
        expect(comp.isNotRequired).toBe(false);
    });

    it('verifies all 7 i18n JSON files contain every static Transloco key in modified templates', () => {
        const locales = ['en', 'es', 'fr', 'ja', 'ko', 'pt', 'zh'];
        const files = [
            'src/app/modules/smart-enroll/projects/setup/setup-host.component.html',
            'src/app/modules/smart-enroll/projects/setup/steps/liveness/liveness.component.html',
            'src/app/modules/smart-enroll/projects/project-list/project-list.component.html',
            'src/app/modules/smart-enroll/projects/project-detail/project-detail.component.html',
            'src/app/modules/smart-enroll/projects/setup/preview/preview-verify-shell/preview-verify-shell.component.html',
            'src/app/modules/smart-enroll/projects/legacy-quota/usage-quota-preview.component.html',
            'src/app/modules/smart-links/setup/smart-link-setup.component.html',
        ];
        const keyRegexes = [
            /\bt\(\s*'([a-zA-Z0-9_.-]+)'/g,
            /'([a-zA-Z0-9_.-]+)'\s*\|\s*transloco/g,
        ];
        const keys = new Set<string>();
        for (const f of files) {
            const txt = readFileSync(resolve(frontendRoot, f), 'utf8');
            for (const rx of keyRegexes) {
                let m: RegExpExecArray | null;
                while ((m = rx.exec(txt)) !== null) {
                    if (m[1].includes('.') && !m[1].endsWith('.') && !m[1].endsWith('_')) {
                        keys.add(m[1]);
                    }
                }
            }
        }

        const hasKey = (obj: Record<string, any>, keyPath: string) => {
            let cur: any = obj;
            for (const part of keyPath.split('.')) {
                if (cur == null || typeof cur !== 'object' || !(part in cur)) return false;
                cur = cur[part];
            }
            return cur !== undefined && cur !== null;
        };

        for (const locale of locales) {
            const json = JSON.parse(
                readFileSync(resolve(frontendRoot, `public/i18n/${locale}.json`), 'utf8')
            );
            const missing = [...keys].filter((k) => !hasKey(json, k));
            expect(missing, `Missing keys in ${locale}.json`).toEqual([]);
        }
    });
});
