import { describe, expect, it } from 'vitest';
import { formatBenefitRowsFromChanges } from '../subscription-plan-benefits.util';
import type { AppFeature, SubscriptionPlan } from '../subscription-plan.types';
import { withLivePrices } from './live-pricing.util';
import { UNIFIED_PRICING_TABLES } from './unified-pricing-matrix.data';

const feature = (code: string, price: number, group = 'apiRequest'): AppFeature =>
    ({ _id: code, code, name: code, price, smartCheckPrice: price, group }) as AppFeature;

const plan = (code: string, changesInPrices: unknown[]): SubscriptionPlan =>
    ({ _id: code, code, name: code, isSmartcheck: true, interval: 'month', changesInPrices }) as SubscriptionPlan;

const general = (discount: number) => ({ group: 'apiRequest', discount, type: 'amount' });
const own = (code: string, price: number) => ({ code, price, smartCheckPrice: price });

const smartcheckRow = (rows: typeof UNIFIED_PRICING_TABLES.smartcheck, code: string) =>
    rows.find((row) => row.code === code);

describe('withLivePrices', () => {
    const rows = UNIFIED_PRICING_TABLES.smartcheck;

    it("shows the product's price and each plan's general discount", () => {
        const live = withLivePrices(
            rows,
            [feature('world_api_phone_lookup', 0.3)],
            [plan('smartBasic', [general(0.05)]), plan('smartEnterprise', [general(0.2)])]
        );
        const phone = smartcheckRow(live, 'world_api_phone_lookup');

        expect(phone?.payg).toBe('$0.300');
        expect(phone?.basic).toBe('$0.250');
        expect(phone?.enterprise).toBe('$0.100');
    });

    it("prefers the plan's own price for a product over the general discount", () => {
        const live = withLivePrices(
            rows,
            [feature('world_api_phone_lookup', 0.045)],
            [plan('smartPlus', [general(0.1), own('world_api_phone_lookup', 0.035)])]
        );

        expect(smartcheckRow(live, 'world_api_phone_lookup')?.plus).toBe('$0.035');
    });

    it('does not take Smart Starter for the column without a plan', () => {
        const live = withLivePrices(
            rows,
            [feature('world_api_phone_lookup', 0.045)],
            [plan('smartStarter', [own('world_api_phone_lookup', 0.01)])]
        );

        expect(smartcheckRow(live, 'world_api_phone_lookup')?.payg).toBe('$0.045');
    });

    it('adds up the products of a combined row and keeps the monthly suffix', () => {
        const stack = withLivePrices(
            UNIFIED_PRICING_TABLES.enroll,
            [
                feature('ocr_scan_gpt', 0.08, 'biometrics'),
                feature('human-id-liveness-one-time', 0.11, 'zelf'),
                feature('face_recognition_compare', 0.03, 'faceRecognition'),
            ],
            []
        ).find((row) => row.label.startsWith('Core KYC Stack'));
        const monthly = withLivePrices(
            UNIFIED_PRICING_TABLES.human,
            [feature('human-id-active-user', 0.21, 'zelf')],
            []
        ).find((row) => row.code === 'human-id-active-user');

        expect(stack?.payg).toBe('$0.220');
        expect(monthly?.payg).toBe('$0.210/mo');
    });

    it('keeps the written values while loading, and labels that are not a price', () => {
        expect(withLivePrices(rows, null, null)).toBe(rows);

        const sms = withLivePrices(
            UNIFIED_PRICING_TABLES.enroll,
            [feature('communication_messaging_sms', 0.1, 'communication')],
            []
        ).find((row) => row.code === 'communication_messaging_sms');

        expect(sms?.payg).toBe('Dynamic*');
    });
});

describe('formatBenefitRowsFromChanges', () => {
    it('leaves out what the plan has switched off', () => {
        const keys = formatBenefitRowsFromChanges([
            { addOn: 'support', active: true },
            { addOn: 'supportVIP', active: false },
        ] as never).map((row) => row.key);

        expect(keys).toEqual(['support']);
    });
});
