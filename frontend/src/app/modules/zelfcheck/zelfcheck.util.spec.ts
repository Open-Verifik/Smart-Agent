import { describe, expect, it } from 'vitest';
import {
    ZELFCHECK_PLANS,
    ZELFCHECK_WIDGET_HOST,
    buildWidgetSnippet,
    formatNullifier,
    normalizeDomainInput,
    overageAmountUsd,
    usagePercent,
} from './zelfcheck.util';

describe('ZelfCheck plans', () => {
    it('matches the backend included counts (Free 1k / Growth 5k / Scale 25k)', () => {
        expect(ZELFCHECK_PLANS.free.included).toBe(1000);
        expect(ZELFCHECK_PLANS.growth.included).toBe(5000);
        expect(ZELFCHECK_PLANS.scale.included).toBe(25000);
    });

    it('never charges overage on the Free plan', () => {
        expect(overageAmountUsd('free', 100000)).toBe(0);
        expect(overageAmountUsd('free', 999)).toBe(0);
    });

    it('bills overage in cents, never blocks', () => {
        expect(overageAmountUsd('growth', 5000)).toBe(0);
        expect(overageAmountUsd('growth', 5003)).toBe(0.15);
        expect(overageAmountUsd('scale', 25010)).toBe(0.3);
    });

    it('caps usage percent at 100', () => {
        expect(usagePercent(500, 1000)).toBe(50);
        expect(usagePercent(1500, 1000)).toBe(100);
        expect(usagePercent(0, 1000)).toBe(0);
    });
});

describe('normalizeDomainInput', () => {
    it('splits on commas, newlines and spaces, lowercases and dedupes', () => {
        expect(normalizeDomainInput('Example.COM, app.example.com\nexample.com  other.org')).toEqual([
            'example.com',
            'app.example.com',
            'other.org',
        ]);
    });

    it('strips schemes, paths, ports and trailing dots', () => {
        expect(normalizeDomainInput('https://app.example.com:443/path/.')).toEqual(['app.example.com']);
    });

    it('drops bare words without a dot', () => {
        expect(normalizeDomainInput('localhost, example.com')).toEqual(['example.com']);
    });

    it('returns an empty list for empty input', () => {
        expect(normalizeDomainInput('')).toEqual([]);
    });
});

describe('formatNullifier', () => {
    it('truncates long nullifiers and keeps short ones intact', () => {
        expect(formatNullifier('abcdef0123456789abcdef0123456789')).toBe('abcdef01…6789');
        expect(formatNullifier('abc123')).toBe('abc123');
        expect(formatNullifier('')).toBe('');
    });
});

describe('buildWidgetSnippet', () => {
    it('embeds the public site key only — never a secret', () => {
        const snippet = buildWidgetSnippet('zc_site_abc123', 'https://api.verifik.co');
        expect(snippet).toContain('zc_site_abc123');
        expect(snippet).toContain(`${ZELFCHECK_WIDGET_HOST}/widget.js`);
        expect(snippet).toContain('data-api="https://api.verifik.co"');
        expect(snippet).toContain('data-action="signup"');
        expect(snippet).not.toContain('secret');
    });
});
