// @vitest-environment jsdom
import '@angular/compiler';
import 'zone.js';
import 'zone.js/testing';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { TestBed, getTestBed } from '@angular/core/testing';
import {
    BrowserDynamicTestingModule,
    platformBrowserDynamicTesting,
} from '@angular/platform-browser-dynamic/testing';
import { MatDialog } from '@angular/material/dialog';
import { TranslocoService } from '@jsverse/transloco';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { FuseConfirmationService } from '@fuse/services/confirmation';
import { SetupService } from '../../setup.service';
import { SetupDocumentsComponent } from './documents.component';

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

describe('SetupDocumentsComponent', () => {
    beforeEach(() => {
        TestBed.resetTestingModule();
        TestBed.configureTestingModule({
            providers: [
                { provide: ChangeDetectorRef, useValue: { markForCheck: vi.fn(), detectChanges: vi.fn() } },
                { provide: MatDialog, useValue: { open: vi.fn() } },
                { provide: FuseConfirmationService, useValue: { open: vi.fn() } },
                { provide: SetupService, useValue: { getAppFeatures: vi.fn() } },
                {
                    provide: TranslocoService,
                    useValue: { translate: (key: string) => key, getActiveLang: () => 'en' },
                },
            ],
        });
    });

    function buildComponent(initialCountries: string[], initialBarcode = false): SetupDocumentsComponent {
        const fb = new FormBuilder();
        const rootForm = fb.group({
            target: ['personal'],
            projectFlow: fb.group({
                steps: fb.group({
                    document: ['mandatory'],
                    liveness: ['skip'],
                }),
            }),
        });

        const docTypes = fb.array(
            initialCountries.map((country) => fb.group({ country: [country] }))
        );
        const documentsGroup = fb.group({
            attemptLimit: [3],
            colombianBarcodeValidation: [initialBarcode],
            criminalHistoryVerification: [false],
            criminalHistoryVerificationEndpoints: [[]],
            documentLiveness: [false],
            documentTypes: docTypes,
            informationVerification: [false],
            screening: [false],
            verificationMethods: [['upload', 'scan']],
        });

        const component = TestBed.runInInjectionContext(() => new SetupDocumentsComponent());
        component.form = rootForm;
        component.formGroup = documentsGroup;
        component.stepFormControlName = 'document';
        component.ngOnInit();
        return component;
    }

    it('removes Scan Studio / OCR engine picks from Step 2 Documents template & component', () => {
        const html = readFileSync(resolve(__dirname, 'documents.component.html'), 'utf8');
        const ts = readFileSync(resolve(__dirname, 'documents.component.ts'), 'utf8');
        expect(html).not.toContain('smart-enroll-ocr-engine-selector');
        expect(html).not.toContain('Scan Studio');
        expect(html).not.toContain('SCAN_STUDIO');
        expect(ts).not.toContain('selectedOcrEngine');
    });

    it('hides Colombian PDF417 barcode validation when Colombia is not selected', () => {
        const component = buildComponent(['Mexico', 'United States'], false);
        expect(component.hasColombiaSelected).toBe(false);
        expect(component.showColombianBarcodeValidation).toBe(false);
        expect(component.hasStage4ChecksEnabled).toBe(false);
        expect(component.screeningChecksCount).toBe(0);
    });

    it('shows Colombian PDF417 barcode validation when Colombia is selected and counts it when enabled', () => {
        const component = buildComponent(['Mexico', 'Colombia'], true);
        expect(component.hasColombiaSelected).toBe(true);
        expect(component.showColombianBarcodeValidation).toBe(true);
        expect(component.hasStage4ChecksEnabled).toBe(true);
        expect(component.screeningChecksCount).toBe(1);
    });

    it('clears colombianBarcodeValidation when Colombia is removed from document countries', () => {
        const component = buildComponent(['Colombia'], true);
        expect(component.showColombianBarcodeValidation).toBe(true);
        expect(component.formGroup.get('colombianBarcodeValidation')?.value).toBe(true);

        const docTypes = component.documentTypesFormArray!;
        (docTypes.at(0) as FormGroup).get('country')?.setValue('Mexico');

        expect(component.hasColombiaSelected).toBe(false);
        expect(component.showColombianBarcodeValidation).toBe(false);
        expect(component.formGroup.get('colombianBarcodeValidation')?.value).toBe(false);
    });

    it('reveals Colombian PDF417 barcode validation when Colombia is added later via documentTypes', () => {
        const component = buildComponent(['United States'], false);
        expect(component.showColombianBarcodeValidation).toBe(false);

        component.documentTypesFormArray!.push(
            new FormGroup({ country: new FormControl('Colombia') })
        );

        expect(component.hasColombiaSelected).toBe(true);
        expect(component.showColombianBarcodeValidation).toBe(true);
    });

    it('turns off the checks under Database screening when the person turns the switch off', () => {
        const html = readFileSync(resolve(__dirname, 'documents.component.html'), 'utf8');
        expect(html).toContain('formControlName="screening" (change)="onScreeningToggled($event.checked)"');

        const component = buildComponent(['Colombia'], true);
        const values = () => component.formGroup.getRawValue();
        component.formGroup.patchValue({
            criminalHistoryVerification: true,
            criminalHistoryVerificationEndpoints: ['world_api_ofac'],
            informationVerification: true,
            screening: true,
        });

        component.onScreeningToggled(true);
        expect(values()).toMatchObject({ criminalHistoryVerification: true, informationVerification: true });

        component.formGroup.get('screening')?.setValue(false);
        component.onScreeningToggled(false);
        expect(values()).toMatchObject({
            colombianBarcodeValidation: true,
            criminalHistoryVerification: false,
            criminalHistoryVerificationEndpoints: ['world_api_ofac'],
            informationVerification: false,
        });
    });

    it('leaves a project saved with the switch off and a check on as it is until the switch is used', () => {
        const component = buildComponent(['Colombia'], false);
        component.formGroup.patchValue({ informationVerification: true, screening: false });
        component.formGroup.get('screening')?.enable();

        expect(component.formGroup.getRawValue()).toMatchObject({ informationVerification: true, screening: false });
    });

    it('exposes Document Liveness toggle in Step 2 Stage 3 for personal flows and hides it for business verification', () => {
        const html = readFileSync(resolve(__dirname, 'documents.component.html'), 'utf8');
        expect(html).toContain('data-testid="document-liveness-option"');
        expect(html).toContain('formControlName="documentLiveness"');

        const component = buildComponent(['Colombia'], false);
        expect(component.showDocumentLiveness).toBe(true);
        expect(component.documentLivenessEnabled).toBe(false);

        component.formGroup.get('documentLiveness')?.setValue(true);
        expect(component.documentLivenessEnabled).toBe(true);

        component.stepFormControlName = 'businessVerification';
        expect(component.showDocumentLiveness).toBe(false);
    });
});
