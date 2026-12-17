import {
  environment
} from "./chunk-E7WJJ6NH.js";

// src/app/core/docs/verifik-docs-urls.ts
var LOCAL_DOCS_BASE_URL = "http://localhost:3001";
var TOPIC_PATHS = {
  docsHome: { default: "/intro/" },
  documentLiveness: {
    default: "/resources/document-liveness",
    es: "/resources/vivacidad-documentos"
  },
  documentLivenessScoring: {
    default: "/resources/document-liveness/scoring-and-forensics",
    es: "/resources/vivacidad-documentos/puntuacion-y-analisis-forense"
  },
  documentLivenessCreate: {
    default: "/resources/create-a-document-liveness",
    es: "/resources/crear-una-vivacidad-documento"
  },
  smartScan: {
    default: "/smart-scan",
    es: "/escaneo-inteligente"
  },
  biometricsLiveness: {
    default: "/biometrics/liveness",
    es: "/deteccion-vitalidad"
  },
  biometricsCompare: {
    default: "/biometrics/compare-with-liveness",
    es: "/comparar-con-deteccion-vitalidad"
  },
  smartEnrollRecords: {
    default: "/smartenroll/resume",
    es: "/smartenroll/reanudar"
  },
  smartEnrollWebhooks: {
    default: "/resources/smart-enroll-kyc-webhooks"
  },
  smartEnrollSelfHosted: {
    default: "/smart-enroll-self-hosted",
    es: "/smart-enroll-auto-alojado"
  },
  smartFleetWebhooks: {
    default: "/resources/smart-fleet-webhooks"
  },
  plansAndPricing: {
    default: "/plans-and-pricing",
    es: "/planes-y-precios"
  }
};
var SUPPORTED_LANGS = /* @__PURE__ */ new Set(["en", "es", "fr", "pt", "ko", "ja", "zh"]);
var isLocalDevHost = (hostname) => {
  const h = (hostname ?? "").trim().toLowerCase();
  if (!h)
    return false;
  return h === "localhost" || h === "127.0.0.1" || h === "verifik.app" || h.endsWith(".verifik.app");
};
var resolveDocsBaseUrl = (hostname) => {
  const activeHost = hostname !== void 0 ? hostname : typeof window !== "undefined" ? window.location?.hostname : "";
  if (isLocalDevHost(activeHost)) {
    return LOCAL_DOCS_BASE_URL;
  }
  return environment.documentationBaseUrl.replace(/\/$/, "");
};
var docsPageUrl = (path, hostname) => {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${resolveDocsBaseUrl(hostname)}${normalized}`;
};
var ES_LEGAL_PATHS = {
  privacyPolicy: "/legal/politica-privacidad/",
  termsAndConditions: "/terminos-y-condiciones/",
  serviceLevelAgreement: "/acuerdo-de-niveles-de-servicio/",
  usageApi: "/resources/uso/",
  costCenters: "/resources/centros-de-costo/"
};
var EN_LEGAL_PATHS = {
  privacyPolicy: "/legal/privacy-policy/",
  termsAndConditions: "/legal/terms-and-conditions/",
  serviceLevelAgreement: "/legal/service-level-agreement/",
  usageApi: "/resources/usage/",
  costCenters: "/resources/cost-centers/"
};
var normalizeLang = (lang) => SUPPORTED_LANGS.has(lang) ? lang : "en";
var localePrefix = (lang) => lang === "en" ? "" : `/verifik-${lang}`;
var buildDocsHome = (locale, docsRoot) => {
  const base = locale === "en" ? docsRoot : `${docsRoot}/verifik-${locale}`;
  return `${base}/intro/`;
};
var getVerifikDocsUrls = (lang, hostname) => {
  const locale = normalizeLang(lang);
  const docsRoot = resolveDocsBaseUrl(hostname);
  if (locale === "es") {
    const prefix2 = `${docsRoot}/verifik-es`;
    return {
      docsHome: buildDocsHome(locale, docsRoot),
      privacyPolicy: `${prefix2}${ES_LEGAL_PATHS.privacyPolicy}`,
      termsAndConditions: `${prefix2}${ES_LEGAL_PATHS.termsAndConditions}`,
      serviceLevelAgreement: `${prefix2}${ES_LEGAL_PATHS.serviceLevelAgreement}`,
      usageApi: `${prefix2}${ES_LEGAL_PATHS.usageApi}`,
      costCenters: `${prefix2}${ES_LEGAL_PATHS.costCenters}`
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
    costCenters: `${docsRoot}${EN_LEGAL_PATHS.costCenters}`
  };
};
var getVerifikDocsTopicUrl = (topic, lang = "en", hostname) => {
  const locale = normalizeLang(lang);
  const entry = TOPIC_PATHS[topic] ?? TOPIC_PATHS.docsHome;
  const rawPath = locale === "es" && entry.es ? entry.es : entry.default;
  const prefix = localePrefix(locale);
  return `${resolveDocsBaseUrl(hostname)}${prefix}${rawPath}`;
};

export {
  resolveDocsBaseUrl,
  docsPageUrl,
  getVerifikDocsUrls,
  getVerifikDocsTopicUrl
};
//# sourceMappingURL=chunk-DCUT7NRX.js.map
