import { environment } from 'environments/environment';

export type VerifikDocsTopic =
    | 'docsHome'
    | 'documentLiveness'
    | 'documentLivenessScoring'
    | 'documentLivenessCreate'
    | 'smartScan'
    | 'biometricsLiveness'
    | 'biometricsCompare'
    | 'smartEnrollRecords'
    | 'smartEnrollWebhooks'
    | 'smartEnrollSelfHosted'
    | 'smartFleetWebhooks'
    | 'plansAndPricing';

export interface VerifikDocsUrls {
    docsHome: string;
    privacyPolicy: string;
    termsAndConditions: string;
    serviceLevelAgreement: string;
    usageApi: string;
    costCenters: string;
}

const LOCAL_DOCS_BASE_URL = 'http://localhost:3001';

/**
 * Verified Docusaurus topic slugs per locale.
 * Spanish (`verifik-es`) uses translated slugs under `docs-es/`; all other locales
 * (`en`, `fr`, `pt`, `ko`, `ja`, `zh`) share the canonical English paths.
 */
const TOPIC_PATHS: Record<VerifikDocsTopic, { default: string; es?: string }> = {
    docsHome: { default: '/intro/' },
    documentLiveness: {
        default: '/resources/document-liveness',
        es: '/resources/vivacidad-documentos',
    },
    documentLivenessScoring: {
        default: '/resources/document-liveness/scoring-and-forensics',
        es: '/resources/vivacidad-documentos/puntuacion-y-analisis-forense',
    },
    documentLivenessCreate: {
        default: '/resources/create-a-document-liveness',
        es: '/resources/crear-una-vivacidad-documento',
    },
    smartScan: {
        default: '/smart-scan',
        es: '/escaneo-inteligente',
    },
    biometricsLiveness: {
        default: '/biometrics/liveness',
        es: '/deteccion-vitalidad',
    },
    biometricsCompare: {
        default: '/biometrics/compare-with-liveness',
        es: '/comparar-con-deteccion-vitalidad',
    },
    smartEnrollRecords: {
        default: '/smartenroll/resume',
        es: '/smartenroll/reanudar',
    },
    smartEnrollWebhooks: {
        default: '/resources/smart-enroll-kyc-webhooks',
    },
    smartEnrollSelfHosted: {
        default: '/smart-enroll-self-hosted',
        es: '/smart-enroll-auto-alojado',
    },
    smartFleetWebhooks: {
        default: '/resources/smart-fleet-webhooks',
    },
    plansAndPricing: {
        default: '/plans-and-pricing',
        es: '/planes-y-precios',
    },
};

const SUPPORTED_LANGS = new Set(['en', 'es', 'fr', 'pt', 'ko', 'ja', 'zh']);

export const isLocalDevHost = (hostname?: string | null): boolean => {
    const h = (hostname ?? '').trim().toLowerCase();
    if (!h) return false;
    return h === 'localhost' || h === '127.0.0.1' || h === 'verifik.app' || h.endsWith('.verifik.app');
};

export const resolveDocsBaseUrl = (hostname?: string | null): string => {
    const activeHost =
        hostname !== undefined
            ? hostname
            : typeof window !== 'undefined'
              ? window.location?.hostname
              : '';
    if (isLocalDevHost(activeHost)) {
        return LOCAL_DOCS_BASE_URL;
    }
    return environment.documentationBaseUrl.replace(/\/$/, '');
};

/**
 * Absolute docs URL for the current environment (`http://localhost:3001` on
 * `verifik.app` / `localhost`, `https://docs.verifik.co` in staging & prod).
 */
export const docsPageUrl = (path: string, hostname?: string | null): string => {
    const normalized = path.startsWith('/') ? path : `/${path}`;

    return `${resolveDocsBaseUrl(hostname)}${normalized}`;
};

/** Spanish legal pages use custom slugs under verifik-es. */
const ES_LEGAL_PATHS = {
    privacyPolicy: '/legal/politica-privacidad/',
    termsAndConditions: '/terminos-y-condiciones/',
    serviceLevelAgreement: '/acuerdo-de-niveles-de-servicio/',
    usageApi: '/resources/uso/',
    costCenters: '/resources/centros-de-costo/',
} as const;

const EN_LEGAL_PATHS = {
    privacyPolicy: '/legal/privacy-policy/',
    termsAndConditions: '/legal/terms-and-conditions/',
    serviceLevelAgreement: '/legal/service-level-agreement/',
    usageApi: '/resources/usage/',
    costCenters: '/resources/cost-centers/',
} as const;

const normalizeLang = (lang: string): string =>
    SUPPORTED_LANGS.has(lang) ? lang : 'en';

const localePrefix = (lang: string): string =>
    lang === 'en' ? '' : `/verifik-${lang}`;

const buildDocsHome = (locale: string, docsRoot: string): string => {
    const base =
        locale === 'en' ? docsRoot : `${docsRoot}/verifik-${locale}`;

    return `${base}/intro/`;
};

/**
 * Locale-aware absolute URLs for Verifik docs home and legal pages.
 * Paths align with verifik-documentation Docusaurus plugins per locale.
 */
export const getVerifikDocsUrls = (lang: string, hostname?: string | null): VerifikDocsUrls => {
    const locale = normalizeLang(lang);
    const docsRoot = resolveDocsBaseUrl(hostname);

    if (locale === 'es') {
        const prefix = `${docsRoot}/verifik-es`;
        return {
            docsHome: buildDocsHome(locale, docsRoot),
            privacyPolicy: `${prefix}${ES_LEGAL_PATHS.privacyPolicy}`,
            termsAndConditions: `${prefix}${ES_LEGAL_PATHS.termsAndConditions}`,
            serviceLevelAgreement: `${prefix}${ES_LEGAL_PATHS.serviceLevelAgreement}`,
            usageApi: `${prefix}${ES_LEGAL_PATHS.usageApi}`,
            costCenters: `${prefix}${ES_LEGAL_PATHS.costCenters}`,
        };
    }

    const prefix = localePrefix(locale);
    const base = prefix ? `${docsRoot}${prefix}` : docsRoot;

    return {
        docsHome: buildDocsHome(locale, docsRoot),
        privacyPolicy: `${base}${EN_LEGAL_PATHS.privacyPolicy}`,
        termsAndConditions: `${base}${EN_LEGAL_PATHS.termsAndConditions}`,
        serviceLevelAgreement: `${base}${EN_LEGAL_PATHS.serviceLevelAgreement}`,
        usageApi: `${docsRoot}${EN_LEGAL_PATHS.usageApi}`,
        costCenters: `${docsRoot}${EN_LEGAL_PATHS.costCenters}`,
    };
};

/**
 * Locale-aware documentation URL for a specific product or feature topic.
 * Routes to `http://localhost:3001` on `verifik.app` / `localhost` and
 * `https://docs.verifik.co` in staging & production.
 */
export const getVerifikDocsTopicUrl = (
    topic: VerifikDocsTopic,
    lang: string = 'en',
    hostname?: string | null
): string => {
    const locale = normalizeLang(lang);
    const entry = TOPIC_PATHS[topic] ?? TOPIC_PATHS.docsHome;
    const rawPath = locale === 'es' && entry.es ? entry.es : entry.default;
    const prefix = localePrefix(locale);
    return `${resolveDocsBaseUrl(hostname)}${prefix}${rawPath}`;
};
