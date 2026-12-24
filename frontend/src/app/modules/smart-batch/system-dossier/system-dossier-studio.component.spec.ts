import { describe, expect, it } from 'vitest';
import { defaultSystemBranding, TEMPLATE_WRITE_KEYS } from '../smart-report.service';

describe('System Dossier (Option A) contracts', () => {
    it('exports safe defaultSystemBranding with Verifik logo kept by default', () => {
        const branding = defaultSystemBranding();
        expect(branding.hideVerifikBranding).toBe(false);
        expect(branding.includeTrustScore).toBe(true);
        expect(branding.logoUrl).toBe('');
        expect(branding.brandColor).toBe('#0c0a08');
    });

    it('whitelists renderMode and systemBranding in TEMPLATE_WRITE_KEYS', () => {
        expect(TEMPLATE_WRITE_KEYS).toContain('renderMode');
        expect(TEMPLATE_WRITE_KEYS).toContain('systemBranding');
    });
});
