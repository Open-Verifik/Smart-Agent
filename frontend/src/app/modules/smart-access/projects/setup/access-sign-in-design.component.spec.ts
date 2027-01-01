// @vitest-environment jsdom
import '@angular/compiler';
import 'zone.js';
import 'zone.js/testing';
import { Injectable } from '@angular/core';
import { ComponentFixture, TestBed, getTestBed } from '@angular/core/testing';
import { FormControl, FormGroup } from '@angular/forms';
import { BrowserDynamicTestingModule, platformBrowserDynamicTesting } from '@angular/platform-browser-dynamic/testing';
import { TranslocoLoader, provideTransloco } from '@jsverse/transloco';
import { of } from 'rxjs';
import { beforeAll, beforeEach, describe, expect, it } from 'vitest';

import en from '../../../../../../public/i18n/patches/smart-access-sign-in-en.json';
import es from '../../../../../../public/i18n/patches/smart-access-sign-in-es.json';
import fr from '../../../../../../public/i18n/patches/smart-access-sign-in-fr.json';
import ja from '../../../../../../public/i18n/patches/smart-access-sign-in-ja.json';
import ko from '../../../../../../public/i18n/patches/smart-access-sign-in-ko.json';
import pt from '../../../../../../public/i18n/patches/smart-access-sign-in-pt.json';
import zh from '../../../../../../public/i18n/patches/smart-access-sign-in-zh.json';
import { AccessSignInDesignComponent } from './access-sign-in-design.component';

@Injectable()
class EnglishLoader implements TranslocoLoader {
    getTranslation() {
        return of(en);
    }
}

beforeAll(() => {
    try {
        getTestBed().initTestEnvironment(BrowserDynamicTestingModule, platformBrowserDynamicTesting());
    } catch {
        // Environment already initialized
    }
});

const keys = (value: object, prefix = ''): string[] =>
    Object.entries(value).flatMap(([key, nested]) =>
        typeof nested === 'object' ? keys(nested, `${prefix}${key}.`) : [`${prefix}${key}`]
    );

describe('AccessSignInDesignComponent', () => {
    let fixture: ComponentFixture<AccessSignInDesignComponent>;
    let settings: FormGroup;

    const page = () => fixture.nativeElement as HTMLElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [AccessSignInDesignComponent],
            providers: [
                provideTransloco({ config: { availableLangs: ['en'], defaultLang: 'en' }, loader: EnglishLoader }),
            ],
        }).compileComponents();

        settings = new FormGroup({
            signInDesign: new FormControl('classic'),
            rememberLastSignIn: new FormControl(true),
            neutralSignInMessages: new FormControl(false),
        });
        fixture = TestBed.createComponent(AccessSignInDesignComponent);
        fixture.componentRef.setInput('settings', settings);
        fixture.detectChanges();
    });

    it('offers the new design first, as one group, and saves the one picked', () => {
        const radios = [...page().querySelectorAll<HTMLInputElement>('input[type="radio"]')];

        expect(radios).toHaveLength(2);
        expect(new Set(radios.map((radio) => radio.name)).size).toBe(1);
        expect(radios.map((radio) => radio.checked)).toEqual([false, true]);

        radios[0].click();
        fixture.detectChanges();
        expect(settings.value.signInDesign).toBe('door');
        expect(settings.get('signInDesign')?.dirty).toBe(true);
    });

    it('asks about greeting people only when the design greets them', () => {
        expect(page().querySelector('[data-testid="greeting"]')).toBeNull();
        expect(page().querySelector('[data-testid="neutral"]')).not.toBeNull();

        settings.patchValue({ signInDesign: 'door' });
        fixture.detectChanges();
        expect(page().querySelector('[data-testid="greeting"]')).not.toBeNull();
    });

    it('has every text in every language', () => {
        for (const texts of [es, fr, ja, ko, pt, zh]) expect(keys(texts)).toEqual(keys(en));
    });
});
