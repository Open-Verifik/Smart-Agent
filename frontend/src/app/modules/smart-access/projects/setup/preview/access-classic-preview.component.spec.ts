// @vitest-environment jsdom
import '@angular/compiler';
import 'zone.js';
import 'zone.js/testing';
import { ChangeDetectorRef } from '@angular/core';
import { TestBed, getTestBed } from '@angular/core/testing';
import { BrowserDynamicTestingModule, platformBrowserDynamicTesting } from '@angular/platform-browser-dynamic/testing';
import { TranslocoService } from '@jsverse/transloco';
import { beforeAll, beforeEach, describe, expect, it } from 'vitest';

import { AccessClassicPreviewComponent } from './access-classic-preview.component';

beforeAll(() => {
    try {
        getTestBed().initTestEnvironment(BrowserDynamicTestingModule, platformBrowserDynamicTesting());
    } catch {
        // Environment already initialized
    }
});

describe('AccessClassicPreviewComponent artwork', () => {
    let preview: AccessClassicPreviewComponent;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: ChangeDetectorRef, useValue: { markForCheck: () => undefined } },
                { provide: TranslocoService, useValue: { getActiveLang: () => 'en' } },
            ],
        });
        preview = TestBed.runInInjectionContext(() => new AccessClassicPreviewComponent());
        preview.methods = { email: true, face: true, humanId: false, magicLink: true, passkey: true, phone: 'both' };
    });

    it('draws what each step is about', () => {
        expect(preview.stageHero).toBe('access');
        preview.step = 'code';
        expect(preview.stageHero).toBe('mail');
        preview.contact = 'phone';
        expect(preview.stageHero).toBe('message');
        preview.step = 'sent';
        expect(preview.stageHero).toBe('link');
    });

    it('has no artwork on the face step, which is a page of its own', () => {
        expect(preview.hasStage).toBe(true);
        preview.step = 'face';
        expect(preview.hasStage).toBe(false);
    });

    it("puts the project's own picture or gradient where the artwork goes", () => {
        expect(preview.stageBackground).toBe('scene');
        preview.branding = { backgroundStyle: 'solid', rightImage: 'https://example.com/old.jpg' };
        expect(preview.stageBackground).toBe('picture');
        expect(preview.picture).toBe('https://example.com/old.jpg');
        preview.branding = { ...preview.branding, backgroundStyle: 'aurora' };
        expect(preview.stageBackground).toBe('aurora');
    });

    it('offers another way from the code only when there is one', () => {
        expect(preview.hasOtherWays).toBe(true);
        preview.methods = { email: true, face: false, humanId: false, magicLink: true, passkey: false, phone: null };
        expect(preview.hasOtherWays).toBe(false);
    });
});
