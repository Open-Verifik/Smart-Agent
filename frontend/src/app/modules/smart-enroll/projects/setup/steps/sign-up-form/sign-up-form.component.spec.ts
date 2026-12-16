// @vitest-environment jsdom
import '@angular/compiler';
import 'zone.js';
import 'zone.js/testing';
import { ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TestBed, getTestBed } from '@angular/core/testing';
import {
    BrowserDynamicTestingModule,
    platformBrowserDynamicTesting,
} from '@angular/platform-browser-dynamic/testing';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { SetupFormFactory } from '../../setup-form.factory';
import { SetupSignUpFormComponent } from './sign-up-form.component';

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

describe('SetupSignUpFormComponent (Modernized Timeline & Interaction-Scoped Validation)', () => {
    let component: SetupSignUpFormComponent;
    let fb: FormBuilder;
    let signUpFormGroup: FormGroup;

    beforeEach(() => {
        TestBed.resetTestingModule();
        TestBed.configureTestingModule({
            providers: [
                FormBuilder,
                { provide: ChangeDetectorRef, useValue: { markForCheck: vi.fn(), detectChanges: vi.fn() } },
            ],
        });

        fb = new FormBuilder();
        signUpFormGroup = fb.group(
            {
                additionalFields: [[]],
                allowAdditionalFields: [false, [SetupFormFactory.validators.additionalFields()]],
                countryCode: ['+57'],
                email: [false],
                emailGateway: ['mailgun'],
                fullName: [true, [Validators.requiredTrue]],
                fullNameStyle: ['separate', [Validators.required]],
                phone: [false],
                phoneGateway: ['both'],
                showPrivacyNotice: [true],
                showTermsAndConditions: [true],
            },
            { validators: SetupFormFactory.validators.atLeastOneContactMethod() }
        );

        component = TestBed.runInInjectionContext(() => new SetupSignUpFormComponent());
        component.form = fb.group({
            privacyUrl: ['https://verifik.co/privacy'],
            termsAndConditionsUrl: ['https://verifik.co/terms'],
            projectFlow: fb.group({
                steps: fb.group({ legalRepresentative: ['skip'] }),
                signUpForm: signUpFormGroup,
            }),
        });
        component.formGroup = signUpFormGroup;
        component.ngOnInit();
    });

    it('defers aggressive contact-method error styling until interaction occurs', () => {
        expect(component.contactMethodMissing).toBe(true);
        expect(component.showContactMethodError).toBe(false);

        component.markContactInteracted();
        expect(component.showContactMethodError).toBe(true);

        signUpFormGroup.get('email')?.setValue(true);
        expect(component.contactMethodMissing).toBe(false);
        expect(component.showContactMethodError).toBe(false);
    });

    it('maps Phone & Email gateway checkboxes cleanly', () => {
        component.onPhoneChannelChange('sms', false);
        expect(signUpFormGroup.get('phoneGateway')?.value).toBe('whatsapp');

        component.onPhoneChannelChange('none', true);
        expect(signUpFormGroup.get('phoneGateway')?.value).toBe('none');
        expect(component.phoneDoNotValidateChecked).toBe(true);

        component.onEmailChannelChange('none', true);
        expect(signUpFormGroup.get('emailGateway')?.value).toBe('none');
        component.onEmailChannelChange('mailgun', true);
        expect(component.emailOtpChecked).toBe(true);
    });

    it('uses timeline journey markup, choice cards, and zero flat yellow/amber backgrounds', () => {
        const html = readFileSync(resolve(__dirname, 'sign-up-form.component.html'), 'utf8');
        const scss = readFileSync(resolve(__dirname, 'sign-up-form.component.scss'), 'utf8');

        expect(html).toContain('signup-journey');
        expect(html).toContain('signup-timeline');
        expect(html).toContain('choice-card');
        expect(html).toContain('legal-grid');
        expect(html).not.toMatch(/\b(?:bg|border|from|to)-(?:amber|yellow)-/);
        expect(scss).toContain(':has(input:checked)');
        expect(scss).toContain('.gradient-notice');
        expect(scss).toContain('color: currentColor !important');
    });
});
