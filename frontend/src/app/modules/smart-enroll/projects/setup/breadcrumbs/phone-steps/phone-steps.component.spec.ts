// @vitest-environment jsdom
import '@angular/compiler';
import 'zone.js';
import 'zone.js/testing';
import { Injectable } from '@angular/core';
import { ComponentFixture, TestBed, getTestBed } from '@angular/core/testing';
import { BrowserDynamicTestingModule, platformBrowserDynamicTesting } from '@angular/platform-browser-dynamic/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { TranslocoLoader, provideTransloco } from '@jsverse/transloco';
import { of } from 'rxjs';
import { beforeAll, beforeEach, describe, expect, it } from 'vitest';

import { PhoneStepsComponent } from './phone-steps.component';

@Injectable()
class EmptyLoader implements TranslocoLoader {
    getTranslation() {
        return of({});
    }
}

beforeAll(() => {
    try {
        getTestBed().initTestEnvironment(BrowserDynamicTestingModule, platformBrowserDynamicTesting());
    } catch {
        // Environment already initialized
    }
});

describe('PhoneStepsComponent', () => {
    let fixture: ComponentFixture<PhoneStepsComponent>;
    let opened: number[];
    /** Steps from this one on cannot be opened yet. */
    let locked: number;

    const button = (name: string): HTMLButtonElement =>
        fixture.nativeElement.querySelector(`[data-testid="phone-steps-${name}"]`);

    const show = (stepIndex: number): void => {
        fixture.componentRef.setInput('stepIndex', stepIndex);
        fixture.detectChanges();
    };

    beforeEach(async () => {
        TestBed.resetTestingModule();
        await TestBed.configureTestingModule({
            imports: [PhoneStepsComponent, NoopAnimationsModule],
            providers: [provideTransloco({ config: { availableLangs: ['en'], defaultLang: 'en' }, loader: EmptyLoader })],
        }).compileComponents();
        opened = [];
        locked = 3;
        fixture = TestBed.createComponent(PhoneStepsComponent);
        fixture.componentRef.setInput('steps', ['one', 'two', 'three']);
        fixture.componentRef.setInput('canOpen', (i: number) => i >= 0 && i < 3 && i < locked);
        fixture.componentInstance.stepSelected.subscribe((i) => opened.push(i));
        show(0);
    });

    it('stops the arrows at the first and last step', () => {
        expect(button('previous').disabled).toBe(true);
        expect(button('next').disabled).toBe(false);
        show(2);
        expect(button('previous').disabled).toBe(false);
        expect(button('next').disabled).toBe(true);
    });

    it('moves one step with each arrow', () => {
        show(1);
        button('previous').click();
        button('next').click();
        expect(opened).toEqual([0, 2]);
    });

    it('unlocks the next arrow when the form becomes valid, without new inputs', () => {
        locked = 1;
        fixture.detectChanges();
        expect(button('next').disabled).toBe(true);
        locked = 3;
        fixture.detectChanges();
        expect(button('next').disabled).toBe(false);
    });

    it('lists every step, opens the one tapped and blocks the ones not ready', () => {
        locked = 2;
        button('current').click();
        fixture.detectChanges();
        const items = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-testid="phone-steps-list"] button'));
        expect(items.map((i) => i.disabled)).toEqual([false, false, true]);
        expect(items[0].getAttribute('aria-current')).toBe('step');
        items[1].click();
        fixture.detectChanges();
        expect(opened).toEqual([1]);
        expect(document.querySelector('[data-testid="phone-steps-list"]')).toBeNull();
    });
});
