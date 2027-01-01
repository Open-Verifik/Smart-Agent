// @vitest-environment jsdom
import '@angular/compiler';
import 'zone.js';
import 'zone.js/testing';
import { ChangeDetectorRef, ElementRef } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import {
    BrowserDynamicTestingModule,
    platformBrowserDynamicTesting,
} from '@angular/platform-browser-dynamic/testing';
import { TranslocoService } from '@jsverse/transloco';
import { CountryService } from 'app/core/services/country.service';
import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { SetupFormFactory } from '../../../setup-form.factory';
import { SetupService } from '../../../setup.service';
import { DocumentVerificationTypeListComponent } from './document-verification-type-list.component';

beforeAll(() => {
    try {
        TestBed.initTestEnvironment(BrowserDynamicTestingModule, platformBrowserDynamicTesting());
    } catch {
        // already initialized
    }
});

describe('DocumentVerificationTypeListComponent category switches', () => {
    let component: DocumentVerificationTypeListComponent;
    let documentTypes: FormArray;

    const country = () => documentTypes.at(0) as FormGroup;
    const category = (name: string) =>
        (country().get('configurations') as FormArray).controls.find(
            (control) => control.get('documentCategory')?.value === name
        ) as FormGroup;

    const switchCategory = (name: string, on: boolean) => {
        category(name).get('active')?.setValue(on);
        component.onActiveToggleChange(country(), category(name), 'Colombia', name, on);
    };

    beforeEach(() => {
        TestBed.resetTestingModule();
        TestBed.configureTestingModule({
            providers: [
                { provide: SetupFormFactory, useFactory: () => new SetupFormFactory(new FormBuilder()) },
                { provide: ChangeDetectorRef, useValue: { markForCheck: () => undefined } },
                { provide: CountryService, useValue: { worldCountries: [] } },
                { provide: ElementRef, useValue: { nativeElement: null } },
                { provide: MatDialog, useValue: {} },
                { provide: SetupService, useValue: {} },
                { provide: TranslocoService, useValue: { translate: (key: string) => key } },
            ],
        });

        const factory = TestBed.inject(SetupFormFactory);
        documentTypes = factory.createDocumentTypesWithDefaults(
            [
                {
                    country: 'Colombia',
                    configurations: [
                        { active: true, documentCategory: 'license', documentTemplates: [{ promptTemplate: 'license-1' }] },
                        { active: true, documentCategory: 'passport', documentTemplates: [{ promptTemplate: 'passport-1' }] },
                    ],
                },
            ],
            'personal'
        );
        // The wizard enables the step before it settles the rules, which checks every control again.
        documentTypes.enable();
        factory.updateValidatorsForActiveState(documentTypes);
        component = TestBed.runInInjectionContext(() => new DocumentVerificationTypeListComponent());
        component.documentTypes = documentTypes;
    });

    it('keeps the step valid when a category is switched off', () => {
        expect(documentTypes.valid).toBe(true);
        switchCategory('license', false);
        expect(documentTypes.errors).toBeNull();
        expect(documentTypes.valid).toBe(true);
    });

    it('keeps the step valid when the last document of a category is unticked', () => {
        component.toggleTemplate(category('license'), { _id: 'license-1' } as never, false);
        expect(category('license').get('active')?.value).toBe(false);
        expect(documentTypes.valid).toBe(true);
    });

    it('still asks for a document when a category is on with none, and for one category per country', () => {
        switchCategory('government_id', true);
        expect(documentTypes.valid).toBe(false);
        component.toggleTemplate(category('government_id'), { _id: 'id-1' } as never, true);
        expect(documentTypes.valid).toBe(true);

        ['government_id', 'license', 'passport'].forEach((name) => switchCategory(name, false));
        expect(documentTypes.valid).toBe(false);
    });
});
