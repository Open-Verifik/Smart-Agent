import { describe, expect, it } from 'vitest';

import { appFeatureLabel, isHelpInAnotherLanguage } from './app-feature-label.util';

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

    it('recognises help written in a language that is not the one on screen', () => {
        const english = 'City of judicial district (default: bogota). Supports all 25 Colombian JEPMS cities.';
        const spanish = 'Placa a consultar, sin espacios ni puntos.';
        expect(isHelpInAnotherLanguage(english, 'es')).toBe(true);
        expect(isHelpInAnotherLanguage(english, 'en')).toBe(false);
        expect(isHelpInAnotherLanguage(spanish, 'es')).toBe(false);
        expect(isHelpInAnotherLanguage(spanish, 'en')).toBe(true);
        expect(isHelpInAnotherLanguage(spanish, 'pt')).toBe(true);
        expect(isHelpInAnotherLanguage('VIN', 'es')).toBe(false);
    });
});
