// @vitest-environment jsdom
import '@angular/compiler';
import 'zone.js';
import 'zone.js/testing';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
    ChangeDetectorRef,
    Injectable,
    ɵresolveComponentResources,
} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TestBed, getTestBed } from '@angular/core/testing';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import {
    BrowserDynamicTestingModule,
    platformBrowserDynamicTesting,
} from '@angular/platform-browser-dynamic/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslocoLoader, TranslocoService, provideTransloco } from '@jsverse/transloco';
import { of } from 'rxjs';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { FuseConfirmationService } from '@fuse/services/confirmation';
import { CountryService } from 'app/core/services/country.service';
import { UserService } from 'app/core/user/user.service';
import { SetupFormFactory } from './setup/setup-form.factory';
import { SetupHostComponent } from './setup/setup-host.component';
import { SetupService } from './setup/setup.service';
import { SetupLivenessComponent } from './setup/steps/liveness/liveness.component';
import { HUMAN_AUTHN_FEATURE_CODES } from '../../human-authn/history/human-authn-history.constants';
import { SmartEnrollUsageHistoryService } from '../usage-history/usage-history.service';

@Injectable()
class AcceptanceTranslocoLoader implements TranslocoLoader {
    getTranslation() {
        return of({});
    }
}

const frontendRoot = resolve(__dirname, '../../../../..');
const modulesRoot = resolve(__dirname, '../..');
const livenessTemplateHtml = readFileSync(
    resolve(__dirname, 'setup/steps/liveness/liveness.component.html'),
    'utf8'
);

beforeAll(async () => {
    try {
        getTestBed().initTestEnvironment(
            BrowserDynamicTestingModule,
            platformBrowserDynamicTesting()
        );
    } catch {
        // already initialized
    }

    await ɵresolveComponentResources(async (url) => {
        if (url.includes('liveness.component.html')) return livenessTemplateHtml;
        return '';
    });
});

describe('Gate 1 Acceptance: Legacy Plans Removal & HumanAuthn -> SmartEnroll Unification', () => {
    it('confirms 0 legacy plan/project directories remain across all products including SmartFleet', () => {
        const deletedDirs = [
            'src/app/modules/human-authn/plans',
            'src/app/modules/smart-enroll/plans',
            'src/app/modules/smart-access/plans',
            'src/app/modules/smart-fleet/plans',
            'src/app/modules/human-authn/projects',
        ];
        for (const rel of deletedDirs) {
            expect(existsSync(resolve(frontendRoot, rel)), `${rel} must be deleted`).toBe(false);
        }

        const fleetNavTs = readFileSync(resolve(modulesRoot, 'smart-fleet/fleet-nav.component.ts'), 'utf8');
        expect(fleetNavTs).not.toContain('/smart-fleet/plans');
        expect(fleetNavTs).not.toContain('fleet-free-plan-banner');
        expect(fleetNavTs).not.toMatch(/\bbg-amber-50(?![0-9])/);
        expect(fleetNavTs).toContain('unified-credit-chip');

        const fleetDashHtml = readFileSync(
            resolve(modulesRoot, 'smart-fleet/dashboard/fleet-dashboard.component.html'),
            'utf8'
        );
        expect(fleetDashHtml).not.toContain('/smart-fleet/plans');

        const navDataTs = readFileSync(resolve(frontendRoot, 'src/app/mock-api/common/navigation/data.ts'), 'utf8');
        expect(navDataTs).not.toContain('/smart-fleet/plans');

        const appTs = readFileSync(resolve(frontendRoot, 'src/app/app.component.ts'), 'utf8');
        expect(appTs).not.toContain('/smart-enroll/plans');
        expect(appTs).not.toContain('/smart-access/plans');
        expect(appTs).not.toContain('/human-authn/plans');
        expect(appTs).not.toContain('/smart-fleet/plans');
    });

    it('confirms all 7 i18n JSON files parse cleanly with legacy plan keys pruned and legacy-quota usage preserved', () => {
        for (const lang of ['en', 'es', 'fr', 'ja', 'ko', 'pt', 'zh']) {
            const raw = readFileSync(resolve(frontendRoot, `public/i18n/${lang}.json`), 'utf8');
            const parsed = JSON.parse(raw) as Record<string, unknown>;
            expect('humanAuthnPlans' in parsed).toBe(false);
            expect('smartEnrollPlans' in parsed).toBe(false);

            const smartFleet = parsed['smartFleet'] as Record<string, unknown> | undefined;
            expect(smartFleet && 'plans' in smartFleet).toBe(false);
            expect(smartFleet && 'freePlanNotice' in smartFleet).toBe(false);

            const smartenroll = parsed['smartenroll'] as Record<string, unknown> | undefined;
            const smartenrollPlans = smartenroll?.['plans'] as Record<string, unknown> | undefined;
            expect(Object.keys(smartenrollPlans || {})).toEqual(['usage']);

            const smartaccess = parsed['smartaccess'] as Record<string, unknown> | undefined;
            expect(smartaccess?.['plans']).toBeUndefined();
        }
    });

    it('initializes both SmartEnroll presets on SetupHostComponent with valid state and dynamic previewFlavor()', () => {
        TestBed.resetTestingModule();
        TestBed.configureTestingModule({
            providers: [
                FormBuilder,
                { provide: SetupFormFactory, useFactory: () => new SetupFormFactory(new FormBuilder()) },
                { provide: SetupService, useFactory: () => new SetupService() },
                { provide: HttpClient, useValue: { get: vi.fn(), post: vi.fn(), put: vi.fn() } },
                { provide: ActivatedRoute, useValue: { snapshot: { params: {} }, params: of({}) } },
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
        host.ngOnInit();

        // Default preset: Full KYC + HumanID (HumanID toggle off by default -> enroll preview)
        expect(host.selectedStarterTemplate()).toBe('kyc_human_id');
        expect(host.previewFlavor()).toBe('enroll');
        expect(host.form.get('projectFlow.type')?.value).toBe('onboarding');

        // Explicitly select Full KYC + HumanID preset -> mandatory document & liveness, enroll preview
        host.selectStarterTemplate('kyc_human_id');
        expect(host.form.get('projectFlow.steps.document')?.value).toBe('mandatory');
        expect(host.form.get('projectFlow.steps.liveness')?.value).toBe('mandatory');
        expect(host.form.get('projectFlow.humanAuthn.enabled')?.value).toBe(false);
        expect(host.previewFlavor()).toBe('enroll');

        // Switch to HumanID Biometric-Only -> document=skip, liveness=mandatory, humanAuthn.enabled=true -> humanAuthn preview
        host.selectStarterTemplate('human_id_biometric');
        expect(host.selectedStarterTemplate()).toBe('human_id_biometric');
        expect(host.form.get('projectFlow.steps.document')?.value).toBe('skip');
        expect(host.form.get('projectFlow.steps.liveness')?.value).toBe('mandatory');
        expect(host.form.get('projectFlow.humanAuthn.enabled')?.value).toBe(true);
        expect(host.form.get('projectFlow.storage.provider')?.value).toBe('ipfs');
        expect(host.previewFlavor()).toBe('humanAuthn');
        expect(host.isFormValidForStep(2)).toBe(true);
        expect(host.isFormValidForStep(3)).toBe(true);

        // Toggle back to Full KYC + HumanID -> enroll preview restored
        host.selectStarterTemplate('kyc_human_id');
        expect(host.selectedStarterTemplate()).toBe('kyc_human_id');
        expect(host.previewFlavor()).toBe('enroll');
    });

    it('renders Step 3 HumanID <details> disclosure when subForm=false and omits it completely when subForm=true', async () => {
        TestBed.resetTestingModule();
        await TestBed.configureTestingModule({
            imports: [SetupLivenessComponent, NoopAnimationsModule],
            providers: [
                FormBuilder,
                { provide: SetupFormFactory, useFactory: () => new SetupFormFactory(new FormBuilder()) },
                provideTransloco({
                    config: { availableLangs: ['en'], defaultLang: 'en' },
                    loader: AcceptanceTranslocoLoader,
                }),
            ],
        }).compileComponents();

        const fb = TestBed.inject(FormBuilder);
        const factory = TestBed.inject(SetupFormFactory);

        const buildForm = () =>
            fb.group({
                dataRetention: [null],
                projectFlow: fb.group({
                    type: ['onboarding'],
                    steps: fb.group({
                        document: ['skip'],
                        liveness: ['mandatory'],
                        legalRepresentative: ['mandatory'],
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
                    humanAuthn: factory.createHumanAuthnFormGroup({ enabled: true }),
                    storage: factory.createStorageFormGroup(),
                }),
            });

        // 1. Personal onboarding (subForm=false) -> <details> section rendered and open
        const fullFixture = TestBed.createComponent(SetupLivenessComponent);
        const fullForm = buildForm();
        fullFixture.componentInstance.form = fullForm;
        fullFixture.componentInstance.formGroup = fullForm.get('projectFlow.liveness') as FormGroup;
        fullFixture.componentInstance.subForm = false;
        fullFixture.detectChanges();

        const fullEl = fullFixture.nativeElement as HTMLElement;
        const section = fullEl.querySelector(
            'ol.liveness-timeline > li.liveness-stage[data-testid="human-id-advanced-section"]'
        );
        const details = fullEl.querySelector('details.human-id-details') as HTMLDetailsElement | null;
        expect(section).not.toBeNull();
        expect(section?.querySelector('.liveness-stage__marker')?.textContent?.trim()).toBe('5');
        expect(details).not.toBeNull();
        expect(details?.open).toBe(true);

        // Simplified HumanID UI omits redundant controls and orders storage IPFS -> Cloud -> None
        expect(section?.querySelector('mat-radio-group')).toBeNull();
        expect(section?.querySelector('mat-checkbox')).toBeNull();
        expect(section?.querySelector('mat-button-toggle-group')).toBeNull();
        expect(section?.querySelector('mat-slider')).toBeNull();
        expect(section?.querySelector('mat-select')).not.toBeNull();
        const providerCards = Array.from(section?.querySelectorAll('[role="radiogroup"] [role="radio"]') || []);
        expect(providerCards).toHaveLength(3);
        expect(providerCards[0].textContent).toContain('ipfsTitle');
        expect(providerCards[0].textContent).toContain('storage.default');
        expect(providerCards[1].textContent).toContain('cloudTitle');
        expect(providerCards[2].textContent).toContain('noneTitle');

        // 2. SmartBusiness KYB representative (subForm=true) -> HumanID <details> completely hidden
        const subFixture = TestBed.createComponent(SetupLivenessComponent);
        const subForm = new FormGroup({
            projectFlow: new FormGroup({
                steps: new FormGroup({
                    legalRepresentative: new FormControl('mandatory'),
                }),
            }),
        });
        subFixture.componentInstance.form = subForm;
        subFixture.componentInstance.formGroup = fullForm.get('projectFlow.liveness') as FormGroup;
        subFixture.componentInstance.subForm = true;
        subFixture.componentInstance.stepFormControlName = 'legalRepresentative';
        subFixture.detectChanges();

        const subEl = subFixture.nativeElement as HTMLElement;
        expect(subEl.querySelector('[data-testid="human-id-advanced-section"]')).toBeNull();
        expect(subEl.querySelector('details.human-id-details')).toBeNull();
    });

    it('includes HumanID feature codes in consolidated SmartEnrollUsageHistoryService queries', () => {
        const sampleHumanIdCode = HUMAN_AUTHN_FEATURE_CODES[0];
        const getMock = vi.fn().mockReturnValue(
            of({
                data: [
                    { _id: sampleHumanIdCode, count: 3 },
                    { _id: 'face_recognition_compare', count: 5 },
                    { _id: 'unrelated_feature', count: 9 },
                ],
            })
        );

        TestBed.resetTestingModule();
        TestBed.configureTestingModule({
            providers: [
                SmartEnrollUsageHistoryService,
                { provide: HttpClient, useValue: { get: getMock } },
            ],
        });

        const service = TestBed.inject(SmartEnrollUsageHistoryService);
        service.listRequests().subscribe();
        const listParams = getMock.mock.calls[0][1].params;
        const inCode = listParams.getAll('in_code');
        for (const code of HUMAN_AUTHN_FEATURE_CODES) {
            expect(inCode).toContain(code);
        }
        expect(inCode).toContain('face_recognition_liveness');

        let topSalesIds: string[] = [];
        service.getTopSales().subscribe((rows) => {
            topSalesIds = rows.map((r) => r._id);
        });
        expect(topSalesIds).toEqual([sampleHumanIdCode, 'face_recognition_compare']);
    });
});
