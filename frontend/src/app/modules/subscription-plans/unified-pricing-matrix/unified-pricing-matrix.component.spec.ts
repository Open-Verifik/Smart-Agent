import { describe, expect, it } from 'vitest';
import {
    UNIFIED_PRICING_TABLES,
    normalizeUnifiedPricingTab,
} from './unified-pricing-matrix.data';

describe('UnifiedPricingMatrixComponent data & helpers', () => {
    it('maps focus query params to the matching pricing tab', () => {
        expect(normalizeUnifiedPricingTab('smart-enroll')).toBe('enroll');
        expect(normalizeUnifiedPricingTab('smart-access')).toBe('access');
        expect(normalizeUnifiedPricingTab('ocr')).toBe('liveness');
        expect(normalizeUnifiedPricingTab('human-id')).toBe('human');
        expect(normalizeUnifiedPricingTab('smartcheck')).toBe('smartcheck');
        expect(normalizeUnifiedPricingTab(null)).toBe('smartcheck');
    });

    it('includes SmartCheck live apiRequest tier discounts and registry pricing', () => {
        const smartCheckRows = UNIFIED_PRICING_TABLES.smartcheck;
        expect(smartCheckRows.length).toBeGreaterThanOrEqual(7);
        const discountRow = smartCheckRows.find((r) => r.code === 'group: apiRequest');
        expect(discountRow?.basic).toBe('−$0.05 / req');
        expect(discountRow?.plus).toBe('−$0.10 / req');
        expect(discountRow?.business).toBe('−$0.15 / req');
        expect(discountRow?.enterprise).toBe('−$0.20 / req');
    });

    it('contains zero competitor mentions across all user-facing pricing tables', () => {
        const serialized = JSON.stringify(UNIFIED_PRICING_TABLES).toLowerCase();
        expect(serialized).not.toContain('didit');
        expect(serialized).not.toContain('zelf-proof');
    });

    it('enforces margin-protected Enterprise floors in UI copy', () => {
        const humanRows = UNIFIED_PRICING_TABLES.human;
        const staticRow = humanRows.find((r) => r.code === 'human-ids');
        const livenessRow = humanRows.find((r) => r.code === 'human-id-liveness-one-time');
        const activeRow = humanRows.find((r) => r.code === 'human-id-liveness-active-user');

        expect(staticRow?.payg).toBe('$0.080');
        expect(staticRow?.enterprise).toBe('$0.070');
        expect(livenessRow?.enterprise).toBe('$0.070');
        expect(activeRow?.enterprise).toBe('$0.140/mo');

        const ocrRows = UNIFIED_PRICING_TABLES.liveness;
        const scanAgent = ocrRows.find((r) => r.code === 'ocr_scan_agent');
        const scanStudio = ocrRows.find((r) => r.code === 'ocr_scan_studio');
        expect(scanAgent?.badge).toBe('Recommended');
        expect(scanStudio?.payg).toBe('$0.200');
        expect(scanStudio?.enterprise).toBe('$0.125');
    });
});
