// @vitest-environment jsdom
import '@angular/compiler';
import 'zone.js';
import 'zone.js/testing';
import { Injectable } from '@angular/core';
import { ComponentFixture, TestBed, getTestBed } from '@angular/core/testing';
import { FormControl, FormGroup } from '@angular/forms';
import { BrowserDynamicTestingModule, platformBrowserDynamicTesting } from '@angular/platform-browser-dynamic/testing';
import { provideRouter } from '@angular/router';
import { TranslocoLoader, provideTransloco } from '@jsverse/transloco';
import { UserService } from 'app/core/user/user.service';
import { BehaviorSubject, of } from 'rxjs';
import { beforeAll, beforeEach, describe, expect, it } from 'vitest';

import en from '../../../../../../public/i18n/patches/smart-access-billing-en.json';
import { AccessCostSummaryComponent } from './access-cost-summary.component';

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

describe('AccessCostSummaryComponent', () => {
    let fixture: ComponentFixture<AccessCostSummaryComponent>;
    let loginSettings: FormGroup;
    let user$: BehaviorSubject<unknown>;

    const el = (testId: string): HTMLElement | null =>
        (fixture.nativeElement as HTMLElement).querySelector(`[data-testid="${testId}"]`);
    const text = (testId: string): string => (el(testId)?.textContent ?? '').replace(/\s+/g, ' ').trim();
    const type = (testId: string, value: string): void => {
        const input = el(testId) as HTMLInputElement;
        input.value = value;
        input.dispatchEvent(new Event('input'));
        fixture.detectChanges();
    };

    const create = async (settings: Record<string, unknown> = {}, user: unknown = null) => {
        loginSettings = new FormGroup({
            allowDirectHumanIdInput: new FormControl(true),
            humanIdBilling: new FormControl('active_user'),
            allowPasskeys: new FormControl(true),
            email: new FormControl(false),
            phone: new FormControl(false),
        });
        loginSettings.patchValue(settings);
        user$ = new BehaviorSubject<unknown>(user);

        TestBed.resetTestingModule();
        await TestBed.configureTestingModule({
            imports: [AccessCostSummaryComponent],
            providers: [
                provideRouter([]),
                provideTransloco({
                    config: { availableLangs: ['en'], defaultLang: 'en' },
                    loader: EnglishLoader,
                }),
                { provide: UserService, useValue: { user$ } },
            ],
        }).compileComponents();

        fixture = TestBed.createComponent(AccessCostSummaryComponent);
        fixture.componentRef.setInput('form', new FormGroup({ projectFlow: new FormGroup({ loginSettings }) }));
        fixture.detectChanges();
        await fixture.whenStable();
        fixture.detectChanges();
    };

    beforeEach(async () => {
        await create();
    });

    it('starts with 1,000 people signing in 8 times: $200 per active user against $800 per check', () => {
        expect(text('access-cost-total')).toBe('$200.00');
        expect(text('access-cost-option-active_user')).toContain('$200.00');
        expect(text('access-cost-option-active_user')).toContain('1,000 people × $0.20');
        expect(text('access-cost-option-active_user')).toContain('Unlimited sign-ins.');
        expect(text('access-cost-option-per_check')).toContain('$800.00');
        expect(text('access-cost-option-per_check')).toContain('1,000 people × 8 sign-ins × $0.10');
        expect(text('access-cost-verdict')).toBe('Per active user saves $600.00 a month at 8 sign-ins per person.');
        expect(el('access-cost-option-active_user')?.querySelector('[data-testid="access-cost-cheaper"]')).not.toBeNull();
        expect(el('access-cost-switch')).toBeNull();
    });

    it('says passkeys are free up to 50,000 people', () => {
        expect(text('access-cost-passkeys')).toContain('Free for up to 50,000 people a month, on every plan.');
        expect(text('access-cost-passkeys')).toContain('$0.00');
    });

    it('says per check is cheaper below two sign-ins and offers the switch', () => {
        type('access-cost-sign-ins', '1');

        expect(text('access-cost-verdict')).toBe(
            'With fewer than 2 sign-ins per person a month, per check costs less. Here it saves $100.00 a month.'
        );
        expect(text('access-cost-switch')).toBe('Switch to per check');

        el('access-cost-switch')?.click();
        fixture.detectChanges();

        expect(loginSettings.get('humanIdBilling')?.value).toBe('per_check');
        expect(loginSettings.get('humanIdBilling')?.dirty).toBe(true);
        expect(text('access-cost-total')).toBe('$100.00');
        expect(el('access-cost-switch')).toBeNull();
    });

    it('offers per active user when per check was chosen and costs more', async () => {
        await create({ humanIdBilling: 'per_check' });

        expect(text('access-cost-total')).toBe('$800.00');
        expect(text('access-cost-switch')).toBe('Switch to per active user');
    });

    it('says both options cost the same at two sign-ins', () => {
        type('access-cost-sign-ins', '2');

        expect(text('access-cost-verdict')).toContain('both options cost the same');
        expect(el('access-cost-cheaper')).toBeNull();
        expect(el('access-cost-switch')).toBeNull();
    });

    it('follows the form when the billing option changes', () => {
        loginSettings.get('humanIdBilling')?.setValue('per_check');
        fixture.detectChanges();

        expect(text('access-cost-total')).toBe('$800.00');
        expect(text('access-cost-option-per_check')).toContain('Your choice');
    });

    it('shows only passkeys when HumanID is off', () => {
        loginSettings.get('allowDirectHumanIdInput')?.setValue(false);
        fixture.detectChanges();

        expect(el('access-cost-humanid')).toBeNull();
        expect(text('access-cost-humanid-off')).toContain('$0.20 per active user a month');
        expect(text('access-cost-total')).toBe('$0.00');
    });

    it('charges people above 50,000 only when they do not sign in with HumanID', () => {
        type('access-cost-people', '60000');
        expect(text('access-cost-extra-people')).toBe(
            'People who sign in with HumanID do not count toward the 50,000, so there is no extra charge.'
        );

        loginSettings.get('humanIdBilling')?.setValue('per_check');
        fixture.detectChanges();
        expect(text('access-cost-extra-people')).toContain('do not count toward the 50,000');
        expect(text('access-cost-passkeys')).toContain('$0.00');

        loginSettings.get('allowDirectHumanIdInput')?.setValue(false);
        fixture.detectChanges();
        expect(text('access-cost-extra-people')).toBe('10,000 people above 50,000, estimated at $0.02 each.');
        expect(text('access-cost-passkeys')).toContain('$200.00');
        expect(text('access-cost-total')).toBe('$200.00');
    });

    it('lists the discount of every plan and marks the current one', () => {
        const chip = (tier: string): string[] =>
            Array.from(el(`access-cost-plan-${tier}`)?.querySelectorAll('span') ?? []).map((s) =>
                (s.textContent ?? '').trim()
            );
        expect(chip('payg')).toEqual(['Pay-as-you-go', '$0.20']);
        expect(chip('basic')).toEqual(['SmartBasic', '$0.19', '5% off']);
        expect(chip('plus')).toEqual(['SmartPlus', '$0.17', '15% off']);
        expect(chip('business')).toEqual(['SmartBusiness', '$0.15', '25% off']);
        expect(chip('enterprise')).toEqual(['SmartEnterprise', '$0.14', '30% off']);
        expect(el('access-cost-plan-payg')?.getAttribute('aria-current')).toBe('true');
    });

    it('uses the prices of the account plan', async () => {
        await create({}, { clientSubscriptionPlan: { active: true, code: 'smart_plus', name: 'SmartPlus' } });

        expect(text('access-cost-total')).toBe('$170.00');
        expect(text('access-cost-option-per_check')).toContain('× $0.085');
        expect(el('access-cost-plan-plus')?.getAttribute('aria-current')).toBe('true');
    });

    it('shows $0.00 in Sandbox Mode', async () => {
        await create({}, { clientSettings: { sandboxMode: true } });

        expect(text('access-cost-total')).toBe('$0.00');
        expect((fixture.nativeElement as HTMLElement).textContent).toContain('$0.00 while in Sandbox Mode');
    });

    it('notes that codes are billed separately only when email or phone is on', () => {
        expect((fixture.nativeElement as HTMLElement).textContent).not.toContain('paid from your credits');

        loginSettings.get('email')?.setValue(true);
        fixture.detectChanges();

        expect((fixture.nativeElement as HTMLElement).textContent).toContain('paid from your credits');
    });
});
