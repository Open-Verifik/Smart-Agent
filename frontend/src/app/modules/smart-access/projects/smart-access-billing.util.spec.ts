import { describe, expect, it } from 'vitest';

import {
    DEFAULT_HUMAN_ID_BILLING,
    SMART_ACCESS_FREE_PEOPLE,
    SMART_ACCESS_PRICES,
    breakEvenSignIns,
    estimateSmartAccessCost,
    normalizeHumanIdBilling,
    parseMatrixPrice,
    planDiscountPct,
    readHumanIdUsage,
    readPeopleUsage,
} from './smart-access-billing.util';

describe('smart-access-billing.util', () => {
    describe('prices read from the plan pricing matrix', () => {
        it('parses matrix cells', () => {
            expect(parseMatrixPrice('$0.200/mo')).toBe(0.2);
            expect(parseMatrixPrice('$0.095')).toBe(0.095);
            expect(parseMatrixPrice('Dynamic*')).toBe(0);
            expect(parseMatrixPrice(undefined)).toBe(0);
        });

        it('matches the shared price contract on every plan', () => {
            expect(SMART_ACCESS_PRICES.activeUser).toEqual({
                payg: 0.2,
                basic: 0.19,
                plus: 0.17,
                business: 0.15,
                enterprise: 0.14,
            });
            expect(SMART_ACCESS_PRICES.perCheck).toEqual({
                payg: 0.1,
                basic: 0.095,
                plus: 0.085,
                business: 0.075,
                enterprise: 0.07,
            });
            expect(SMART_ACCESS_PRICES.extraPerson).toEqual({
                payg: 0.02,
                basic: 0.015,
                plus: 0.012,
                business: 0.009,
                enterprise: 0.005,
            });
        });

        it('gives the HumanID discount of each plan', () => {
            const pct = (tier: Parameters<typeof planDiscountPct>[1]) =>
                planDiscountPct(SMART_ACCESS_PRICES.activeUser, tier);
            expect([pct('payg'), pct('basic'), pct('plus'), pct('business'), pct('enterprise')]).toEqual([
                0, 5, 15, 25, 30,
            ]);
            expect(planDiscountPct(SMART_ACCESS_PRICES.perCheck, 'enterprise')).toBe(30);
        });

        it('breaks even at two sign-ins on every plan', () => {
            for (const tier of ['payg', 'basic', 'plus', 'business', 'enterprise'] as const) {
                expect(breakEvenSignIns(tier)).toBe(2);
            }
        });
    });

    describe('normalizeHumanIdBilling', () => {
        it('defaults to per active user', () => {
            expect(DEFAULT_HUMAN_ID_BILLING).toBe('active_user');
            expect(normalizeHumanIdBilling(undefined)).toBe('active_user');
            expect(normalizeHumanIdBilling('anything')).toBe('active_user');
            expect(normalizeHumanIdBilling('per_check')).toBe('per_check');
        });
    });

    describe('estimateSmartAccessCost', () => {
        it('costs $200 per active user against $800 per check for 1,000 people signing in 8 times', () => {
            const e = estimateSmartAccessCost({ people: 1000, signInsPerPerson: 8, humanIdOn: true });
            expect(e.activeUser.total).toBe(200);
            expect(e.perCheck.total).toBe(800);
            expect(e.cheaper).toBe('active_user');
            expect(e.savings).toBe(600);
            expect(e.selected).toBe('active_user');
            expect(e.total).toBe(200);
        });

        it('says per check is cheaper below two sign-ins a month', () => {
            const e = estimateSmartAccessCost({ people: 1000, signInsPerPerson: 1, humanIdOn: true });
            expect(e.activeUser.total).toBe(200);
            expect(e.perCheck.total).toBe(100);
            expect(e.cheaper).toBe('per_check');
            expect(e.savings).toBe(100);
        });

        it('has no cheaper option at exactly two sign-ins', () => {
            const e = estimateSmartAccessCost({ people: 500, signInsPerPerson: 2, humanIdOn: true, tier: 'plus' });
            expect(e.activeUser.total).toBe(85);
            expect(e.perCheck.total).toBe(85);
            expect(e.cheaper).toBeNull();
            expect(e.savings).toBe(0);
        });

        it('uses the plan price of the account', () => {
            const e = estimateSmartAccessCost({
                people: 1000,
                signInsPerPerson: 8,
                humanIdOn: true,
                tier: 'enterprise',
                mode: 'per_check',
            });
            expect(e.activeUser.unitPrice).toBe(0.14);
            expect(e.perCheck.unitPrice).toBe(0.07);
            expect(e.activeUser.total).toBe(140);
            expect(e.perCheck.total).toBe(560);
            expect(e.total).toBe(560);
        });

        it('charges nothing for passkeys up to 50,000 people', () => {
            const e = estimateSmartAccessCost({ people: SMART_ACCESS_FREE_PEOPLE, humanIdOn: false });
            expect(e.extraPeople).toBe(0);
            expect(e.passkeysAmount).toBe(0);
            expect(e.total).toBe(0);
        });

        it('charges people above 50,000 at the plan price when HumanID is off', () => {
            const e = estimateSmartAccessCost({ people: 60_000, humanIdOn: false, tier: 'business' });
            expect(e.extraPeople).toBe(10_000);
            expect(e.passkeysAmount).toBe(90);
            expect(e.total).toBe(90);
        });

        it('does not charge people above 50,000 who sign in with HumanID, however it is billed', () => {
            const e = estimateSmartAccessCost({ people: 60_000, signInsPerPerson: 4, humanIdOn: true });
            expect(e.activeUser.extraPeopleAmount).toBe(0);
            expect(e.activeUser.total).toBe(12_000);
            expect(e.perCheck.extraPeopleAmount).toBe(0);
            expect(e.perCheck.total).toBe(24_000);

            const once = estimateSmartAccessCost({
                people: 100_000,
                signInsPerPerson: 1,
                humanIdOn: true,
                mode: 'per_check',
            });
            expect(once.perCheck.total).toBe(10_000);
            expect(once.total).toBe(10_000);
        });

        it('shows what the top plan would cost', () => {
            const e = estimateSmartAccessCost({ people: 1000, signInsPerPerson: 8, humanIdOn: true });
            expect(e.enterpriseTotal).toBe(140);
            expect(e.plans.map((p) => p.discountPct)).toEqual([0, 5, 15, 25, 30]);
        });

        it('survives empty and invalid input', () => {
            const e = estimateSmartAccessCost({
                people: Number.NaN,
                signInsPerPerson: -4,
                humanIdOn: true,
                tier: 'nope' as never,
            });
            expect(e.tier).toBe('payg');
            expect(e.people).toBe(0);
            expect(e.signInsPerPerson).toBe(1);
            expect(e.total).toBe(0);
            expect(e.activeUser.perPerson).toBe(0);
            expect(estimateSmartAccessCost().people).toBe(1000);
        });
    });

    describe('usage readers', () => {
        it('returns zeros when the API does not send HumanID usage', () => {
            expect(readHumanIdUsage(null)).toEqual({ activeUsers: 0, checks: 0, amount: 0 });
            expect(readHumanIdUsage({})).toEqual({ activeUsers: 0, checks: 0, amount: 0 });
            expect(readHumanIdUsage({ humanId: { checks: 3 } })).toEqual({ activeUsers: 0, checks: 3, amount: 0 });
        });

        it('reads HumanID usage', () => {
            expect(readHumanIdUsage({ humanId: { activeUsers: 12, checks: 40, amount: 2.4 } })).toEqual({
                activeUsers: 12,
                checks: 40,
                amount: 2.4,
            });
        });

        it('shows people against 50,000 even when the API still reports an older allowance', () => {
            const people = readPeopleUsage({ live: { uniqueMau: 250 }, plan: { mauIncluded: 500 } });
            expect(people).toEqual({
                signedIn: 250,
                humanIdPeople: 0,
                freePeople: 50_000,
                remaining: 49_750,
                usedPct: 0.5,
            });
        });

        it('leaves HumanID people out of the count when the API reports them', () => {
            const people = readPeopleUsage({
                live: { uniqueMau: 1840, billableUniqueMau: 1428, waivedByHumanIdMau: 412 },
                plan: { mauIncluded: 50_000 },
            });
            expect(people.signedIn).toBe(1428);
            expect(people.humanIdPeople).toBe(412);
            expect(people.remaining).toBe(48_572);
            expect(readPeopleUsage({ live: { uniqueMau: 30, billableUniqueMau: 0 } }).signedIn).toBe(0);
        });

        it('caps the bar at 100% above the free amount', () => {
            const people = readPeopleUsage({ live: { uniqueMau: 60_000 }, plan: { mauIncluded: 50_000 } });
            expect(people.usedPct).toBe(100);
            expect(people.remaining).toBe(0);
            expect(readPeopleUsage(null).signedIn).toBe(0);
        });
    });
});
