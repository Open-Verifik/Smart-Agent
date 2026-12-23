// @vitest-environment jsdom
import '@angular/compiler';
import 'zone.js';
import 'zone.js/testing';
import { ɵresolveComponentResources, Injectable } from '@angular/core';
import { TestBed, ComponentFixture, getTestBed } from '@angular/core/testing';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { BrowserDynamicTestingModule, platformBrowserDynamicTesting } from '@angular/platform-browser-dynamic/testing';
import { TranslocoLoader, provideTransloco } from '@jsverse/transloco';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { of } from 'rxjs';
import { provideRouter } from '@angular/router';
import { UserService } from 'app/core/user/user.service';

import { AccessLoginMethodsStepComponent } from './access-login-methods-step.component';
import template from './access-login-methods-step.component.html?raw';

@Injectable()
class MockTranslocoLoader implements TranslocoLoader {
    getTranslation() {
        return of({});
    }
}

beforeAll(async () => {
    try {
        getTestBed().initTestEnvironment(
            BrowserDynamicTestingModule,
            platformBrowserDynamicTesting()
        );
    } catch {
        // Environment already initialized
    }

    await ɵresolveComponentResources(async (url) => {
        if (url.includes('.html')) return template;
        if (url.includes('.scss')) return '';
        return '';
    });
});

describe('AccessLoginMethodsStepComponent - Legacy OpenCV Deprecation', () => {
    let component: AccessLoginMethodsStepComponent;
    let fixture: ComponentFixture<AccessLoginMethodsStepComponent>;
    let rootForm: FormGroup;
    let loginSettings: FormGroup;

    const createForm = (faceLiveness = true, livenessMinScore = 0.75) => {
        loginSettings = new FormGroup({
            phone: new FormControl(false),
            phoneGateway: new FormControl('none'),
            email: new FormControl(true),
            emailGateway: new FormControl('mailgun'),
            magicLink: new FormControl(false),
            magicLinkTtlSeconds: new FormControl(600),
            magicLinkSameBrowser: new FormControl(true),
            mfaPolicy: new FormControl('off'),
            mfaIssuer: new FormControl(''),
            faceLiveness: new FormControl(faceLiveness),
            livenessMinScore: new FormControl(livenessMinScore),
            showFaceLivenessRecommendation: new FormControl(true),
            allowPasskeys: new FormControl(false),
            allowDirectHumanIdInput: new FormControl(false),
        });

        return new FormGroup({
            projectFlow: new FormGroup({
                loginSettings,
            }),
        });
    };

    beforeEach(async () => {
        TestBed.resetTestingModule();
        rootForm = createForm();

        await TestBed.configureTestingModule({
            imports: [
                AccessLoginMethodsStepComponent,
                ReactiveFormsModule,
                NoopAnimationsModule,
            ],
            providers: [
                provideTransloco({
                    config: {
                        availableLangs: ['en', 'es'],
                        defaultLang: 'en',
                    },
                    loader: MockTranslocoLoader,
                }),
                provideRouter([]),
                { provide: UserService, useValue: { user$: of(null) } },
            ],
        }).compileComponents();

        fixture = TestBed.createComponent(AccessLoginMethodsStepComponent);
        component = fixture.componentInstance;
        component.form = rootForm;
        fixture.detectChanges();
    });

    it('should create the component successfully', () => {
        expect(component).toBeTruthy();
    });

    it('does NOT render legacy OpenCV searchMode select or searchMinScore slider', () => {
        const compiled = fixture.nativeElement as HTMLElement;

        // Verify searchMode select is completely removed from DOM
        const searchModeSelect = compiled.querySelector('[formControlName="searchMode"]');
        expect(searchModeSelect).toBeNull();

        // Verify searchMinScore slider is completely removed from DOM
        const searchMinScoreSlider = compiled.querySelector('[formControlName="searchMinScore"]');
        expect(searchMinScoreSlider).toBeNull();

        // Verify no searchPct text appears in the template
        expect(compiled.textContent).not.toContain('search_score');
        expect(compiled.textContent).not.toContain('search_mode');
    });

    it('renders HumanAuthn livenessMinScore slider when faceLiveness is enabled', () => {
        const compiled = fixture.nativeElement as HTMLElement;

        const livenessSlider = compiled.querySelector('[formControlName="livenessMinScore"]');
        expect(livenessSlider).not.toBeNull();
        expect(component.livenessPct()).toBe(75);
    });

    it('displays disabled-stage overlay when faceLiveness is disabled', () => {
        loginSettings.get('faceLiveness')?.setValue(false);
        fixture.detectChanges();

        const compiled = fixture.nativeElement as HTMLElement;
        const disabledStage = compiled.querySelector('.disabled-stage');
        expect(disabledStage).not.toBeNull();

        // livenessMinScore slider should not be rendered while disabled
        const livenessSlider = compiled.querySelector('[formControlName="livenessMinScore"]');
        expect(livenessSlider).toBeNull();
    });

    it('renders Magic Link TTL and same-browser controls when magicLink is enabled', () => {
        const compiled = fixture.nativeElement as HTMLElement;
        expect(compiled.querySelector('[formControlName="magicLinkTtlSeconds"]')).toBeNull();

        loginSettings.get('magicLink')?.setValue(true);
        fixture.detectChanges();

        expect(compiled.querySelector('[formControlName="magicLinkTtlSeconds"]')).not.toBeNull();
        expect(compiled.querySelector('[formControlName="magicLinkSameBrowser"]')).not.toBeNull();
    });

    it('renders unified login method toggles including HumanAuthn (Zero-Knowledge HumanID) and Passkeys', () => {
        const compiled = fixture.nativeElement as HTMLElement;

        expect(compiled.querySelector('[formControlName="phone"]')).not.toBeNull();
        expect(compiled.querySelector('[formControlName="email"]')).not.toBeNull();
        expect(compiled.querySelector('[formControlName="magicLink"]')).not.toBeNull();
        expect(compiled.querySelector('[formControlName="allowPasskeys"]')).not.toBeNull();
        expect(compiled.querySelector('[formControlName="faceLiveness"]')).not.toBeNull();
        expect(compiled.querySelector('[formControlName="allowDirectHumanIdInput"]')).not.toBeNull();
        expect(component.activeMethodsCount).toBe(2);

        loginSettings.get('allowDirectHumanIdInput')?.setValue(true);
        fixture.detectChanges();

        expect(component.humanAuthnOn).toBe(true);
        expect(component.activeMethodsCount).toBe(3);
    });

    describe('HumanID billing choice', () => {
        const tile = (mode: 'active-user' | 'per-check'): HTMLButtonElement | null =>
            (fixture.nativeElement as HTMLElement).querySelector(`[data-testid="human-id-billing-${mode}"]`);

        it('adds the setting with per active user as the default', () => {
            expect(loginSettings.get('humanIdBilling')?.value).toBe('active_user');
            expect(component.humanIdBilling).toBe('active_user');
        });

        it('shows the choice only when HumanID is on', () => {
            expect(tile('active-user')).toBeNull();

            loginSettings.get('allowDirectHumanIdInput')?.setValue(true);
            fixture.detectChanges();

            expect(tile('active-user')?.getAttribute('aria-checked')).toBe('true');
            expect(tile('per-check')?.getAttribute('aria-checked')).toBe('false');
        });

        it('saves per check on the form and marks it dirty so the wizard saves it', () => {
            loginSettings.get('allowDirectHumanIdInput')?.setValue(true);
            loginSettings.markAsPristine();
            fixture.detectChanges();

            tile('per-check')?.click();
            fixture.detectChanges();

            expect(loginSettings.get('humanIdBilling')?.value).toBe('per_check');
            expect(loginSettings.dirty).toBe(true);
            expect(tile('per-check')?.getAttribute('aria-checked')).toBe('true');
            expect(tile('active-user')?.getAttribute('aria-checked')).toBe('false');
        });

        it('moves between the options with the arrow keys', () => {
            loginSettings.get('allowDirectHumanIdInput')?.setValue(true);
            fixture.detectChanges();
            const group = (fixture.nativeElement as HTMLElement).querySelector('[data-testid="human-id-billing"]')!;

            group.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
            fixture.detectChanges();
            expect(loginSettings.get('humanIdBilling')?.value).toBe('per_check');

            group.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }));
            fixture.detectChanges();
            expect(loginSettings.get('humanIdBilling')?.value).toBe('active_user');
        });

        it('does not change while the wizard is saving', () => {
            loginSettings.get('allowDirectHumanIdInput')?.setValue(true);
            fixture.componentRef.setInput('saving', true);
            fixture.detectChanges();

            component.selectHumanIdBilling('per_check');

            expect(loginSettings.get('humanIdBilling')?.value).toBe('active_user');
        });

        it('renders the cost card', () => {
            expect(
                (fixture.nativeElement as HTMLElement).querySelector('[data-testid="access-cost-summary"]')
            ).not.toBeNull();
        });
    });
});
