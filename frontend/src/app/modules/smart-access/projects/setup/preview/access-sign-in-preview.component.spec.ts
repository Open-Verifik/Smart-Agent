// @vitest-environment jsdom
import '@angular/compiler';
import 'zone.js';
import 'zone.js/testing';
import { ChangeDetectorRef } from '@angular/core';
import { TestBed, getTestBed } from '@angular/core/testing';
import { FormControl, FormGroup } from '@angular/forms';
import { BrowserDynamicTestingModule, platformBrowserDynamicTesting } from '@angular/platform-browser-dynamic/testing';
import { beforeAll, beforeEach, describe, expect, it } from 'vitest';

import { SmartAccessSetupService } from '../../smart-access-setup.service';
import { AccessSignInPreviewComponent } from './access-sign-in-preview.component';

beforeAll(() => {
    try {
        getTestBed().initTestEnvironment(BrowserDynamicTestingModule, platformBrowserDynamicTesting());
    } catch {
        // Environment already initialized
    }
});

describe('AccessSignInPreviewComponent steps', () => {
    let loginSettings: FormGroup;
    let preview: AccessSignInPreviewComponent;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: ChangeDetectorRef, useValue: { markForCheck: () => undefined } },
                { provide: SmartAccessSetupService, useValue: {} },
            ],
        });
        preview = TestBed.runInInjectionContext(() => new AccessSignInPreviewComponent());
        loginSettings = new FormGroup({
            email: new FormControl(true),
            magicLink: new FormControl(true),
            phone: new FormControl(true),
            signInDesign: new FormControl('door'),
        });
        preview.form = new FormGroup({ projectFlow: new FormGroup({ loginSettings }) });
    });

    it('goes through the way that was picked', () => {
        expect(preview.step).toBe('first');
        preview.pickWay('link');
        expect(preview.step).toBe('contact');
        preview.goTo(preview.stepNumber + 1);
        expect(preview.step).toBe('sent');
        preview.goTo(0);
        expect(preview.step).toBe('first');
    });

    it('starts again when the way is turned off or the design changes', () => {
        preview.pickWay('link');
        loginSettings.patchValue({ magicLink: false });
        expect(preview.step).toBe('contact');
        expect(preview.stepNumber).toBe(0);

        preview.goTo(1);
        expect(preview.step).toBe('code');
        loginSettings.patchValue({ signInDesign: 'classic' });
        expect(preview.step).toBe('first');
    });

    it('goes back to the form when its tab changes, and sends what that tab can send', () => {
        loginSettings.patchValue({ signInDesign: 'classic' });
        preview.pickWay('link');
        expect(preview.step).toBe('sent');
        preview.setContact('phone');
        expect(preview.step).toBe('first');
        preview.goTo(1);
        expect(preview.step).toBe('code');
    });
});
