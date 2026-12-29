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
        expect(compiled.querySelector('[formControlName="humanId"]')).not.toBeNull();
        expect(component.activeMethodsCount).toBe(2);

        loginSettings.get('humanId')?.setValue(true);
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

            loginSettings.get('humanId')?.setValue(true);
            fixture.detectChanges();

            expect(tile('active-user')?.getAttribute('aria-checked')).toBe('true');
            expect(tile('per-check')?.getAttribute('aria-checked')).toBe('false');
        });

        it('saves per check on the form and marks it dirty so the wizard saves it', () => {
            loginSettings.get('humanId')?.setValue(true);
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
            loginSettings.get('humanId')?.setValue(true);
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
            loginSettings.get('humanId')?.setValue(true);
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

    describe('HumanID source', () => {
        const el = (id: string): HTMLElement | null =>
            (fixture.nativeElement as HTMLElement).querySelector(`[data-testid="${id}"]`);

        const turnOn = (state: string, sourceId: string | null = null): void => {
            loginSettings.get('humanId')?.setValue(true);
            fixture.componentRef.setInput('humanIdSources', [
                { id: 'p1', name: 'Onboarding', active: true, humanIdOn: true, verifiesContact: true, demoMode: false },
                { id: 'p2', name: 'No HumanID', active: true, humanIdOn: false, verifiesContact: true, demoMode: false },
                { id: 'p3', name: 'No code', active: true, humanIdOn: true, verifiesContact: false, demoMode: false },
                { id: 'p4', name: 'Demo', active: true, humanIdOn: true, verifiesContact: true, demoMode: true },
            ]);
            fixture.componentRef.setInput('humanIdSourceId', sourceId);
            fixture.componentRef.setInput('humanIdSourceState', state);
            fixture.detectChanges();
        };

        it('is hidden while HumanID is off', () => {
            expect(el('human-id-source')).toBeNull();
        });

        it('keeps the older HumanID setting in step with the switch', () => {
            loginSettings.get('humanId')?.setValue(true);
            expect(loginSettings.get('allowDirectHumanIdInput')?.value).toBe(true);

            loginSettings.get('humanId')?.setValue(false);
            expect(loginSettings.get('allowDirectHumanIdInput')?.value).toBe(false);
        });

        it('asks for a project and blocks when none is chosen', () => {
            turnOn('missing');

            expect(el('human-id-source')).not.toBeNull();
            expect(el('human-id-source-select')).not.toBeNull();
            expect(el('human-id-source-missing')).not.toBeNull();
            expect(el('human-id-source-key-note')).toBeNull();
            expect(el('human-id-source-create')).not.toBeNull();
            expect(component.humanIdSourceBlocking).toBe(true);
        });

        it('confirms a project that issues HumanIDs', () => {
            turnOn('ready', 'p1');

            expect(el('human-id-source-ready')).not.toBeNull();
            expect(el('human-id-source-key-note')).not.toBeNull();
            expect(el('human-id-source-missing')).toBeNull();
            expect(component.humanIdSourceBlocking).toBe(false);
        });

        it('warns when the chosen project has HumanID off', () => {
            turnOn('human_id_off', 'p2');

            expect(el('human-id-source-off')).not.toBeNull();
            expect(component.humanIdSourceBlocking).toBe(true);
        });

        it('explains when the chosen project is in demo mode', () => {
            turnOn('demo_mode', 'p4');

            expect(el('human-id-source-demo')).not.toBeNull();
            expect(component.humanIdSourceBlocking).toBe(true);
        });

        it('explains when the chosen project sends no code at sign-up', () => {
            turnOn('contact_unverified', 'p3');

            expect(el('human-id-source-contact')).not.toBeNull();
            expect(component.humanIdSourceBlocking).toBe(true);
        });

        it('offers to create a project when there is none', () => {
            loginSettings.get('humanId')?.setValue(true);
            fixture.componentRef.setInput('humanIdSources', []);
            fixture.componentRef.setInput('humanIdSourceState', 'missing');
            fixture.detectChanges();

            expect(el('human-id-source-empty')).not.toBeNull();
            expect(el('human-id-source-create')).not.toBeNull();
        });

        it('passes the chosen project up to the wizard', () => {
            const picked: Array<string | null> = [];
            component.humanIdSourceChange.subscribe((id) => picked.push(id));

            component.onHumanIdSourceSelect('p1');
            component.onHumanIdSourceSelect('');

            expect(picked).toEqual(['p1', null]);
        });
    });

    describe('passkey and live face together', () => {
        const el = (id: string) =>
            (fixture.nativeElement as HTMLElement).querySelector(`[data-testid="${id}"]`) as HTMLElement | null;
        const button = (id: string) => el(id)?.querySelector('button') as HTMLButtonElement;
        const turnOnBoth = () => {
            loginSettings.get('allowPasskeys')?.setValue(true);
            loginSettings.get('humanId')?.setValue(true);
            fixture.detectChanges();
        };

        it('needs passkeys and HumanID, and says so', () => {
            expect(button('combined-toggle').disabled).toBe(true);
            expect(el('combined-needs')).not.toBeNull();
            component.setCombined(true);
            expect(component.combinedOn).toBe(false);

            turnOnBoth();
            expect(button('combined-toggle').disabled).toBe(false);
            expect(el('combined-needs')).toBeNull();
        });

        it('does not touch the setting until someone turns it on', () => {
            turnOnBoth();
            expect(loginSettings.get('combinedSignIn')).toBeNull();
        });

        it('turns on with the first passkey allowed, and marks the form for saving', () => {
            turnOnBoth();
            loginSettings.markAsPristine();
            button('combined-toggle').click();
            fixture.detectChanges();

            expect(loginSettings.value.combinedSignIn).toBe('passkey_and_humanid');
            expect(loginSettings.value.combinedSignInFirstPasskey).toBe(true);
            expect(loginSettings.dirty).toBe(true);
            expect(el('combined-only-way')?.textContent).toContain('others_hidden');

            button('combined-first-toggle').click();
            fixture.detectChanges();
            expect(loginSettings.value.combinedSignInFirstPasskey).toBe(false);
            expect(el('combined-first-note')?.textContent).toContain('first_passkey_off');
        });

        it.each(['allowPasskeys', 'humanId'])('turns off when %s is turned off', (method) => {
            turnOnBoth();
            component.setCombined(true);
            loginSettings.get(method)?.setValue(false);
            fixture.detectChanges();

            expect(loginSettings.value.combinedSignIn).toBe('off');
            expect(button('combined-toggle').disabled).toBe(true);
            expect(el('combined-first-toggle')).toBeNull();
        });
    });

    describe('face sign-in', () => {
        it('stays visible on a project that already has it on', () => {
            expect(component.showLegacyFaceLiveness).toBe(true);
            expect(
                (fixture.nativeElement as HTMLElement).querySelector('[data-testid="legacy-face-liveness"]')
            ).not.toBeNull();
        });

        it('is not offered on a project that does not use it', () => {
            const form = createForm(false);
            const other = TestBed.createComponent(AccessLoginMethodsStepComponent);
            other.componentInstance.form = form;
            other.detectChanges();
            const compiled = other.nativeElement as HTMLElement;

            expect(other.componentInstance.showLegacyFaceLiveness).toBe(false);
            expect(compiled.querySelector('[data-testid="legacy-face-liveness"]')).toBeNull();
            expect(compiled.querySelector('[formControlName="faceLiveness"]')).toBeNull();
            expect(compiled.querySelector('[formControlName="livenessMinScore"]')).toBeNull();
            expect(compiled.querySelector('[formControlName="humanId"]')).not.toBeNull();
        });
    });
});
