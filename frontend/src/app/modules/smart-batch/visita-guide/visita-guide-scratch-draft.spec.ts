/** @vitest-environment jsdom */
import { beforeEach, describe, expect, it } from 'vitest';
import {
    readScratchDraft,
    ScratchLayoutDraft,
    writeScratchDraft,
} from './visita-guide-scratch-draft';

const STORAGE_KEY = 'smart-batch.visita-guide.scratch-draft';

const draft = (password?: string): ScratchLayoutDraft =>
    ({
        sections: [{ id: 's1', type: 'text', order: 0 }],
        reportTitle: 'Informe de visita',
        primaryColor: '#111111',
        identityColor: '#000000',
        pageBackgroundColor: '#ffffff',
        logoDataUrl: null,
        logoX: 0,
        logoY: 0,
        logoWidth: 40,
        logoHeight: 40,
        logoRotation: 0,
        sheetImages: [],
        legend: 'Leyenda',
        watermarkEnabled: false,
        watermarkType: 'text',
        watermarkText: '',
        watermarkOpacity: 0.15,
        watermarkPattern: 'single',
        watermarkX: 0,
        watermarkY: 0,
        watermarkWidth: 80,
        watermarkHeight: 40,
        watermarkRotation: 0,
        showPageNumbers: true,
        securityEnabled: true,
        ...(password ? { securityPassword: password } : {}),
        templateId: null,
        templateChoice: 'scratch',
    }) as ScratchLayoutDraft;

describe('visita guide scratch draft', () => {
    beforeEach(() => {
        sessionStorage.clear();
    });

    it('persists the layout and never the security password', () => {
        writeScratchDraft(draft('s3cret-password'));
        const raw = sessionStorage.getItem(STORAGE_KEY) ?? '';

        expect(raw).toContain('Informe de visita');
        expect(raw).toContain('"securityEnabled":true');
        expect(raw).not.toContain('s3cret-password');
        expect(raw).not.toContain('securityPassword');

        const restored = readScratchDraft();
        expect(restored?.reportTitle).toBe('Informe de visita');
        expect(restored?.legend).toBe('Leyenda');
        expect(restored?.securityEnabled).toBe(true);
        expect(restored?.securityPassword).toBeUndefined();
    });

    it('drops a password already stored by an older draft', () => {
        sessionStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({ ...draft(), securityPassword: 'legacy-secret' })
        );
        const restored = readScratchDraft();
        expect(restored?.reportTitle).toBe('Informe de visita');
        expect(restored?.securityPassword).toBeUndefined();
        expect(JSON.stringify(restored)).not.toContain('legacy-secret');
    });
});
