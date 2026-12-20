import { describe, expect, it, vi } from 'vitest';

vi.mock('environments/environment', () => ({
    environment: {
        documentationBaseUrl: 'https://docs.verifik.co',
    },
}));

import { docsPageUrl, getVerifikDocsTopicUrl, getVerifikDocsUrls } from './verifik-docs-urls';

describe('getVerifikDocsUrls', () => {
    it('should point docsHome to each locale intro page', () => {
        expect(getVerifikDocsUrls('en').docsHome).toBe(
            'https://docs.verifik.co/intro/'
        );
        expect(getVerifikDocsUrls('es').docsHome).toBe(
            'https://docs.verifik.co/verifik-es/intro/'
        );
        expect(getVerifikDocsUrls('fr').docsHome).toBe(
            'https://docs.verifik.co/verifik-fr/intro/'
        );
        expect(getVerifikDocsUrls('pt').docsHome).toBe(
            'https://docs.verifik.co/verifik-pt/intro/'
        );
        expect(getVerifikDocsUrls('ko').docsHome).toBe(
            'https://docs.verifik.co/verifik-ko/intro/'
        );
        expect(getVerifikDocsUrls('ja').docsHome).toBe(
            'https://docs.verifik.co/verifik-ja/intro/'
        );
        expect(getVerifikDocsUrls('zh').docsHome).toBe(
            'https://docs.verifik.co/verifik-zh/intro/'
        );
    });

    it('should fall back to English docs home for unsupported locales', () => {
        expect(getVerifikDocsUrls('xx').docsHome).toBe(
            'https://docs.verifik.co/intro/'
        );
    });

    it('should keep Spanish legal URLs unchanged', () => {
        const urls = getVerifikDocsUrls('es');

        expect(urls.privacyPolicy).toBe(
            'https://docs.verifik.co/verifik-es/legal/politica-privacidad/'
        );
        expect(urls.termsAndConditions).toBe(
            'https://docs.verifik.co/verifik-es/terminos-y-condiciones/'
        );
        expect(urls.serviceLevelAgreement).toBe(
            'https://docs.verifik.co/verifik-es/acuerdo-de-niveles-de-servicio/'
        );
    });

    it('should localize usage and cost center docs for English and Spanish', () => {
        expect(getVerifikDocsUrls('en').usageApi).toBe('https://docs.verifik.co/resources/usage/');
        expect(getVerifikDocsUrls('en').costCenters).toBe('https://docs.verifik.co/resources/cost-centers/');
        expect(getVerifikDocsUrls('es').usageApi).toBe('https://docs.verifik.co/verifik-es/resources/uso/');
        expect(getVerifikDocsUrls('es').costCenters).toBe('https://docs.verifik.co/verifik-es/resources/centros-de-costo/');
        expect(getVerifikDocsUrls('fr').usageApi).toBe('https://docs.verifik.co/resources/usage/');
    });

    it('should prefix docsPageUrl with the environment documentation base', () => {
        expect(docsPageUrl('/smartenroll/resume')).toBe(
            'https://docs.verifik.co/smartenroll/resume'
        );
    });

    it('should resolve locale-aware topic URLs for contextual Docs links', () => {
        expect(getVerifikDocsTopicUrl('documentLiveness', 'en', 'ai.verifik.co')).toBe(
            'https://docs.verifik.co/resources/document-liveness'
        );
        expect(getVerifikDocsTopicUrl('documentLiveness', 'es', 'ai.verifik.co')).toBe(
            'https://docs.verifik.co/verifik-es/resources/vivacidad-documentos'
        );
        expect(getVerifikDocsTopicUrl('documentLivenessScoring', 'en', 'ai.verifik.co')).toBe(
            'https://docs.verifik.co/resources/document-liveness/scoring-and-forensics'
        );
        expect(getVerifikDocsTopicUrl('documentLivenessScoring', 'es', 'ai.verifik.co')).toBe(
            'https://docs.verifik.co/verifik-es/resources/vivacidad-documentos/puntuacion-y-analisis-forense'
        );
        expect(getVerifikDocsTopicUrl('documentLivenessCreate', 'es', 'ai.verifik.co')).toBe(
            'https://docs.verifik.co/verifik-es/resources/crear-una-vivacidad-documento'
        );
        expect(getVerifikDocsTopicUrl('documentLiveness', 'fr', 'ai.verifik.co')).toBe(
            'https://docs.verifik.co/verifik-fr/resources/document-liveness'
        );
        expect(getVerifikDocsTopicUrl('smartScan', 'es', 'ai.verifik.co')).toBe(
            'https://docs.verifik.co/verifik-es/escaneo-inteligente'
        );
        expect(getVerifikDocsTopicUrl('biometricsLiveness', 'es', 'ai.verifik.co')).toBe(
            'https://docs.verifik.co/verifik-es/deteccion-vitalidad'
        );
        expect(getVerifikDocsTopicUrl('biometricsCompare', 'es', 'ai.verifik.co')).toBe(
            'https://docs.verifik.co/verifik-es/comparar-con-deteccion-vitalidad'
        );
        expect(getVerifikDocsTopicUrl('smartEnrollRecords', 'es', 'ai.verifik.co')).toBe(
            'https://docs.verifik.co/verifik-es/smartenroll/reanudar'
        );
        expect(getVerifikDocsTopicUrl('smartEnrollSelfHosted', 'en', 'ai.verifik.co')).toBe(
            'https://docs.verifik.co/smart-enroll-self-hosted'
        );
        expect(getVerifikDocsTopicUrl('smartEnrollSelfHosted', 'es', 'ai.verifik.co')).toBe(
            'https://docs.verifik.co/verifik-es/smart-enroll-auto-alojado'
        );
        expect(getVerifikDocsTopicUrl('smartFleetWebhooks', 'en', 'ai.verifik.co')).toBe(
            'https://docs.verifik.co/resources/smart-fleet-webhooks'
        );
        expect(getVerifikDocsTopicUrl('smartFleetWebhooks', 'es', 'ai.verifik.co')).toBe(
            'https://docs.verifik.co/verifik-es/resources/smart-fleet-webhooks'
        );
        expect(getVerifikDocsTopicUrl('plansAndPricing', 'en', 'ai.verifik.co')).toBe(
            'https://docs.verifik.co/plans-and-pricing'
        );
        expect(getVerifikDocsTopicUrl('plansAndPricing', 'es', 'ai.verifik.co')).toBe(
            'https://docs.verifik.co/verifik-es/planes-y-precios'
        );
        expect(getVerifikDocsTopicUrl('plansAndPricing', 'fr', 'ai.verifik.co')).toBe(
            'https://docs.verifik.co/verifik-fr/plans-and-pricing'
        );
        expect(getVerifikDocsTopicUrl('biometricsLiveness', 'unknown', 'ai.verifik.co')).toBe(
            'https://docs.verifik.co/biometrics/liveness'
        );
    });

    it('should route to local documentation (localhost:3001) when running on verifik.app or localhost', () => {
        expect(getVerifikDocsTopicUrl('documentLiveness', 'es', 'verifik.app')).toBe(
            'http://localhost:3001/verifik-es/resources/vivacidad-documentos'
        );
        expect(getVerifikDocsTopicUrl('documentLiveness', 'en', 'localhost')).toBe(
            'http://localhost:3001/resources/document-liveness'
        );
        expect(getVerifikDocsTopicUrl('smartScan', 'es', 'dev.verifik.app')).toBe(
            'http://localhost:3001/verifik-es/escaneo-inteligente'
        );
        expect(getVerifikDocsTopicUrl('smartFleetWebhooks', 'en', 'verifik.app')).toBe(
            'http://localhost:3001/resources/smart-fleet-webhooks'
        );
        expect(getVerifikDocsTopicUrl('smartFleetWebhooks', 'es', 'verifik.app')).toBe(
            'http://localhost:3001/verifik-es/resources/smart-fleet-webhooks'
        );
        expect(getVerifikDocsTopicUrl('plansAndPricing', 'en', 'verifik.app')).toBe(
            'http://localhost:3001/plans-and-pricing'
        );
        expect(getVerifikDocsTopicUrl('plansAndPricing', 'es', 'verifik.app')).toBe(
            'http://localhost:3001/verifik-es/planes-y-precios'
        );
        expect(getVerifikDocsUrls('es', 'verifik.app').docsHome).toBe(
            'http://localhost:3001/verifik-es/intro/'
        );
        expect(docsPageUrl('/smartenroll/resume', 'localhost')).toBe(
            'http://localhost:3001/smartenroll/resume'
        );
    });
});
