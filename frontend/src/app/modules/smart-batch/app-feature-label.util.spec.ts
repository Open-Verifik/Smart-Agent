import { describe, expect, it } from 'vitest';

import { appFeatureLabel, isEnglishHelp } from './app-feature-label.util';

const transloco = (lang: string, appFeatures: Record<string, { title: string }> = {}) => ({
    getActiveLang: () => lang,
    getTranslation: () => ({ appFeatures }),
});
const police = { code: 'police_check', name: 'Colombian Police Record Check', nameES: 'Antecedentes policiales' };

describe('source names on the reports screens', () => {
    it('uses the translated catalogue of the active language', () => {
        const pt = transloco('pt', { police_check: { title: 'Antecedentes na Polícia Nacional' } });
        expect(appFeatureLabel(pt, police)).toBe('Antecedentes na Polícia Nacional');
    });

    it('falls back to the Spanish name only on Spanish screens', () => {
        expect(appFeatureLabel(transloco('es'), police)).toBe('Antecedentes policiales');
        expect(appFeatureLabel(transloco('en'), police)).toBe('Colombian Police Record Check');
    });

    it('says nothing for a feature that is not loaded', () => {
        expect(appFeatureLabel(transloco('es'), '665f0c0e')).toBe('');
        expect(appFeatureLabel(transloco('es'), undefined)).toBe('');
        expect(appFeatureLabel(transloco('es'), { code: 'only_code' })).toBe('only_code');
    });

    it('recognises English help texts', () => {
        expect(isEnglishHelp('City of judicial district (default: bogota). Supports all 25 Colombian JEPMS cities.')).toBe(true);
        expect(isEnglishHelp('Document number. Required with documentType when fullName is omitted.')).toBe(true);
        expect(isEnglishHelp('Número de documento a consultar, sin espacios ni puntos.')).toBe(false);
        expect(isEnglishHelp('Placa a consultar, sin espacios ni puntos.')).toBe(false);
    });
});
